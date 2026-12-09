/**
 * عناصر الإجابة البارامترية للتمارين النموذجية المولدة آلياً.
 *
 * كل دالة هنا تعيد عنصر إجابة واحداً لكل سطر من أسئلة التمرين (نفس الترتيب ونفس العدد)،
 * وتستخرج معاملات التمرين (النموذج A/B/C/D أو المتغير العددي) من نص الأسئلة نفسها،
 * حتى يطابق التصحيح دائماً المعطيات المطبوعة في ورقة التلميذ.
 */
import {
  findSpaceSphereVariantInText,
  SPACE_SPHERE_VARIANTS,
  type SpaceSphereVariant,
} from "../data/curriculum";
import type { QuestionSolution } from "./correctionGenerator";
import { getDedicatedExercise } from "../data/dedicatedExercises";

type Lang = { ar: string; fr: string };

function sol(
  index: number,
  questionText: string,
  solution: Lang,
  bareme: number,
  breakdown: Array<[number, Lang]>,
  note?: Lang
): QuestionSolution {
  return {
    questionNumber: `${index + 1}`,
    questionText,
    solutionTextAr: solution.ar,
    solutionTextFr: solution.fr,
    bareme: `${bareme.toFixed(2)} pt`,
    baremeBreakdownAr: breakdown.map(([pts, l]) => `${pts.toFixed(2)} ن : ${l.ar}`),
    baremeBreakdownFr: breakdown.map(([pts, l]) => `${pts.toFixed(2)} pt : ${l.fr}`),
    pedagogicalNoteAr: note?.ar,
    pedagogicalNoteFr: note?.fr,
  };
}

/** عنصر إجابة لسطر تمهيدي يعرض معطيات الجزء فقط */
function givenLine(index: number, questionText: string, content: Lang): QuestionSolution {
  const s = sol(index, questionText, content, 0.25, [
    [0.25, { ar: "قراءة المعطيات وتحديد المطلوب بدقة", fr: "Lecture des données et identification de la tâche" }],
  ]);
  GIVEN_LINES.add(s);
  return s;
}

// ---------------------------------------------------------------------------
// مطابقة عناصر الإجابة مع الأسئلة الفعلية (بعد دمج الجمل التمهيدية وبعد تبديل ترتيب الأسئلة)
// ---------------------------------------------------------------------------
const GIVEN_LINES = new WeakSet<QuestionSolution>();
const MATCH_KEYS = new WeakMap<QuestionSolution, RegExp>();

function keyed(keys: Array<RegExp | null>, list: QuestionSolution[]): QuestionSolution[] {
  list.forEach((s, i) => {
    const key = keys[i];
    if (key) MATCH_KEYS.set(s, key);
  });
  return list;
}

/**
 * يطابق عناصر الإجابة القانونية (canonical) مع الأسئلة كما ستطبع فعلاً:
 * - إذا دُمجت الجمل التمهيدية في السؤال الموالي، تُدمج عناصر المعطيات بنفس الطريقة؛
 * - إذا بُدّل ترتيب الأسئلة (النموذج B)، يُعاد ترتيب عناصر الإجابة حسب محتوى كل سؤال.
 * يعيد null إذا تعذرت المطابقة، فيلجأ المولد إلى التصحيح العام.
 */
export function alignParametricSolutions(
  canonical: QuestionSolution[],
  questionsFr: string[]
): QuestionSolution[] | null {
  const folded: QuestionSolution[] = [];
  let pending: { ar: string; fr: string } | null = null;
  for (const s of canonical) {
    if (GIVEN_LINES.has(s)) {
      pending = pending
        ? { ar: `${pending.ar}\n${s.solutionTextAr}`, fr: `${pending.fr}\n${s.solutionTextFr}` }
        : { ar: s.solutionTextAr, fr: s.solutionTextFr };
      continue;
    }
    if (pending) {
      const merged: QuestionSolution = {
        ...s,
        solutionTextAr: `${pending.ar}\n${s.solutionTextAr}`,
        solutionTextFr: `${pending.fr}\n${s.solutionTextFr}`,
      };
      const key = MATCH_KEYS.get(s);
      if (key) MATCH_KEYS.set(merged, key);
      folded.push(merged);
      pending = null;
    } else {
      folded.push(s);
    }
  }
  const list =
    questionsFr.length === canonical.length ? canonical : questionsFr.length === folded.length ? folded : null;
  if (!list) return null;

  const used = new Set<number>();
  const result: QuestionSolution[] = [];
  questionsFr.forEach((q, i) => {
    let idx = list.findIndex((s, j) => !used.has(j) && !GIVEN_LINES.has(s) && (MATCH_KEYS.get(s)?.test(q) ?? false));
    if (idx < 0) idx = !used.has(i) ? i : list.findIndex((_, j) => !used.has(j));
    if (idx < 0) return;
    used.add(idx);
    result.push({ ...list[idx], questionNumber: `${i + 1}`, questionText: q });
  });
  return result.length === questionsFr.length ? result : null;
}

const KEYS_ARITH = [/parité/i, /PGCD|Décomposer/i, /divise/i, /x² - y²/];
const KEYS_VECTOR = [/Construire/i, /Chasles/i, /colinéaires/i];
const KEYS_SUITES_SHORT = [/récurrence/i, /monotonie/i, /géométrique/i, /Exprimer v_n/i];
const KEYS_SUITES_LIMIT = [null, /récurrence/i, /monotonie/i, null, /géométrique/i, /Exprimer v_n/i];
const KEYS_COMPLEX = [null, /discriminant/i, /trigonométrique et exponentielle/i, null, /quotient/i, /rotation/i];
const KEYS_LN = [null, /g'\(x\)/, /Calculer\s+\$?g\(/, null, /limites/i, /f'\(x\)\s*=\s*(?:g|\\frac\{g)/];
const KEYS_EXP = [null, /g'\(x\)/, /Calculer\s+\$?g\(0\)/, null, /limites/i, /f'\(x\)\s*=\s*e/];
const KEYS_INTEGRAL = [null, /caractéristique/i, /particulière/i, null, /tan\(x\)/, /intégration par parties/i];
const KEYS_SPACE = [null, /produit vectoriel/i, /équation cartésienne du plan/i, /distance/i, /coupe la sphère/i, /paramétrique/i];

// ---------------------------------------------------------------------------
// أدوات حساب الكسور الجذرية (لحساب الحدود u_1 و u_2 بدقة)
// ---------------------------------------------------------------------------
function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a || 1;
}
class Frac {
  constructor(public n: number, public d: number = 1) {
    if (d < 0) {
      this.n = -n;
      this.d = -d;
    }
    const g = gcd(this.n, this.d);
    this.n /= g;
    this.d /= g;
  }
  add(o: Frac) {
    return new Frac(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  mulInt(k: number) {
    return new Frac(this.n * k, this.d);
  }
  div(o: Frac) {
    return new Frac(this.n * o.d, this.d * o.n);
  }
  tex() {
    return this.d === 1 ? `${this.n}` : `${this.n < 0 ? "-" : ""}\\frac{${Math.abs(this.n)}}{${this.d}}`;
  }
}

// ---------------------------------------------------------------------------
// 1. الحسابيات في N (الجذع المشترك العلمي) — النماذج A / B / C / D
// ---------------------------------------------------------------------------
const ARITH_PARAMS: Record<string, {
  poly: string; factor: string; alwaysEven: boolean;
  a: number; b: number; decA: string; decB: string; pgcd: number; pgcdTex: string; ppcm: number; ppcmTex: string; sqrtCoeff: number;
  k: number; c: number;
}> = {
  A: { poly: "n^2 + 3n + 4", factor: "n(n+3) + 4", alwaysEven: true, a: 540, b: 378, decA: "2^2 \\times 3^3 \\times 5", decB: "2 \\times 3^3 \\times 7", pgcd: 54, pgcdTex: "2 \\times 3^3", ppcm: 3780, ppcmTex: "2^2 \\times 3^3 \\times 5 \\times 7", sqrtCoeff: 54, k: 11, c: 30 },
  B: { poly: "n^2 + 5n + 6", factor: "(n+2)(n+3)", alwaysEven: true, a: 720, b: 504, decA: "2^4 \\times 3^2 \\times 5", decB: "2^3 \\times 3^2 \\times 7", pgcd: 72, pgcdTex: "2^3 \\times 3^2", ppcm: 5040, ppcmTex: "2^4 \\times 3^2 \\times 5 \\times 7", sqrtCoeff: 72, k: 9, c: 26 },
  C: { poly: "n^2 + 7n + 12", factor: "(n+3)(n+4)", alwaysEven: true, a: 1080, b: 756, decA: "2^3 \\times 3^3 \\times 5", decB: "2^2 \\times 3^3 \\times 7", pgcd: 108, pgcdTex: "2^2 \\times 3^3", ppcm: 7560, ppcmTex: "2^3 \\times 3^3 \\times 5 \\times 7", sqrtCoeff: 108, k: 13, c: 34 },
  D: { poly: "n^2 + 4n + 3", factor: "(n+1)(n+3)", alwaysEven: false, a: 360, b: 252, decA: "2^3 \\times 3^2 \\times 5", decB: "2^2 \\times 3^2 \\times 7", pgcd: 36, pgcdTex: "2^2 \\times 3^2", ppcm: 2520, ppcmTex: "2^3 \\times 3^2 \\times 5 \\times 7", sqrtCoeff: 36, k: 7, c: 22 },
};

export function buildArithmeticCorrection(model: string, questionsFr: string[]): QuestionSolution[] {
  const p = ARITH_PARAMS[model] || ARITH_PARAMS.A;
  const q = (i: number, fb: string) => questionsFr[i] || fb;
  const parityAr = p.alwaysEven
    ? model === "A"
      ? `نكتب $A = n(n+3) + 4$. العددان $n$ و $n+3$ مختلفا الزوجية، إذن أحدهما زوجي والجداء $n(n+3)$ زوجي. وبما أن $4$ زوجي فإن $A$ زوجي لكل $n \\in \\mathbb{N}$.`
      : `نلاحظ أن $A = ${p.factor}$ جداء عددين صحيحين طبيعيين متتابعين، إذن أحدهما زوجي، ومنه $A$ زوجي لكل $n \\in \\mathbb{N}$.`
    : `نلاحظ أن $A = ${p.factor}$. إذا كان $n$ زوجياً فإن $n+1$ و $n+3$ فرديان و $A$ فردي؛ وإذا كان $n$ فردياً فإن $n+1$ زوجي و $A$ زوجي. إذن زوجية $A$ عكس زوجية $n$.`;
  const parityFr = p.alwaysEven
    ? model === "A"
      ? `On écrit $A = n(n+3) + 4$. Les entiers $n$ et $n+3$ sont de parités différentes, donc $n(n+3)$ est pair ; comme $4$ est pair, $A$ est pair pour tout $n \\in \\mathbb{N}$.`
      : `On remarque que $A = ${p.factor}$ est le produit de deux entiers consécutifs : l'un d'eux est pair, donc $A$ est pair pour tout $n \\in \\mathbb{N}$.`
    : `On remarque que $A = ${p.factor}$. Si $n$ est pair, $n+1$ et $n+3$ sont impairs et $A$ est impair ; si $n$ est impair, $n+1$ est pair et $A$ est pair. La parité de $A$ est donc contraire à celle de $n$.`;
  const sixAr = `$B = n(n+1)(n+2)$ جداء ثلاثة أعداد متتابعة: أحدها على الأقل زوجي وأحدها مضاعف للعدد 3، وبما أن $2 \\wedge 3 = 1$ فإن $B$ مضاعف للعدد $6$.`;
  const sixFr = `$B = n(n+1)(n+2)$ est le produit de trois entiers consécutifs : l'un est pair et l'un est multiple de 3 ; comme $2$ et $3$ sont premiers entre eux, $B$ est multiple de $6$.`;
  return keyed(KEYS_ARITH, [
    sol(0, q(0, "Parité"), { ar: `${parityAr}\n${sixAr}`, fr: `${parityFr}\n${sixFr}` }, 1.25, [
      [0.5, { ar: "دراسة زوجية $A$ بالتعميل أو بفصل الحالات", fr: "Parité de $A$ (factorisation ou disjonction des cas)" }],
      [0.5, { ar: "تعليل أن $B$ مضاعف لـ 2 ولـ 3", fr: "Justification : $B$ multiple de 2 et de 3" }],
      [0.25, { ar: "استنتاج أن $B$ مضاعف للعدد 6", fr: "Conclusion : $B$ multiple de 6" }],
    ]),
    sol(1, q(1, "PGCD / PPCM"), {
      ar: `$a = ${p.a} = ${p.decA}$ و $b = ${p.b} = ${p.decB}$.\nالقاسم المشترك الأكبر $a \\wedge b = ${p.pgcdTex} = ${p.pgcd}$ والمضاعف المشترك الأصغر $a \\vee b = ${p.ppcmTex} = ${p.ppcm}$ (تحقق: $${p.pgcd} \\times ${p.ppcm} = ${p.a} \\times ${p.b}$).\n$\\frac{${p.a}}{${p.b}} = \\frac{${p.a} \\div ${p.pgcd}}{${p.b} \\div ${p.pgcd}} = \\frac{10}{7}$ و $\\sqrt{${p.a} \\times ${p.b}} = ${p.sqrtCoeff}\\sqrt{70}$.`,
      fr: `$a = ${p.a} = ${p.decA}$ et $b = ${p.b} = ${p.decB}$.\n$\\text{PGCD}(a,b) = ${p.pgcdTex} = ${p.pgcd}$ et $\\text{PPCM}(a,b) = ${p.ppcmTex} = ${p.ppcm}$ (contrôle : $${p.pgcd} \\times ${p.ppcm} = ${p.a} \\times ${p.b}$).\n$\\frac{${p.a}}{${p.b}} = \\frac{10}{7}$ et $\\sqrt{${p.a} \\times ${p.b}} = ${p.sqrtCoeff}\\sqrt{70}$.`,
    }, 1.25, [
      [0.5, { ar: "التفكيك إلى جداء عوامل أولية", fr: "Décompositions en facteurs premiers" }],
      [0.25, { ar: "حساب القاسم المشترك الأكبر", fr: "Calcul du PGCD" }],
      [0.25, { ar: "حساب المضاعف المشترك الأصغر", fr: "Calcul du PPCM" }],
      [0.25, { ar: "اختزال الكسر وتبسيط الجذر", fr: "Simplification de la fraction et de la racine" }],
    ]),
    sol(2, q(2, "Divisibilité"), {
      ar: `$(n+${p.k})$ يقسم $2(n+${p.k}) = 2n+${2 * p.k}$، إذن يقسم الفرق $(2n+${p.c}) - (2n+${2 * p.k}) = 8$، أي $n+${p.k} \\in \\{1, 2, 4, 8\\}$.\nلكن $n \\in \\mathbb{N}$ يعطي $n+${p.k} \\ge ${p.k} > 8$، إذن لا يوجد أي حل: $S = \\emptyset$.`,
      fr: `$(n+${p.k})$ divise $2(n+${p.k}) = 2n+${2 * p.k}$, donc divise la différence $(2n+${p.c}) - (2n+${2 * p.k}) = 8$ : $n+${p.k} \\in \\{1, 2, 4, 8\\}$.\nOr $n \\in \\mathbb{N}$ donne $n+${p.k} \\ge ${p.k} > 8$ : aucune solution, $\\mathcal{S} = \\emptyset$.`,
    }, 1.25, [
      [0.5, { ar: "التخلص من $n$ بتركيبة خطية", fr: "Élimination de $n$ par combinaison linéaire" }],
      [0.5, { ar: "حصر قواسم 8 ومقارنتها", fr: "Diviseurs de 8 et comparaison" }],
      [0.25, { ar: "استنتاج مجموعة الحلول", fr: "Ensemble des solutions" }],
    ], {
      ar: "ملاحظة للمصحح: النتيجة $S = \\emptyset$ مقصودة وتختبر قدرة التلميذ على مراقبة الشروط.",
      fr: "Remarque : le résultat $\\mathcal{S} = \\emptyset$ est voulu ; il évalue le contrôle des conditions.",
    }),
    sol(3, q(3, "x² - y² = 28"), {
      ar: `$(x-y)(x+y) = 28$ مع $0 < x-y < x+y$ ولهما نفس الزوجية (مجموعهما $2x$ زوجي).\nالتفكيكات: $1 \\times 28$ ، $2 \\times 14$ ، $4 \\times 7$؛ الوحيد ذو نفس الزوجية هو $2 \\times 14$.\n$\\begin{cases} x-y=2 \\\\ x+y=14 \\end{cases} \\iff (x, y) = (8, 6)$. إذن $S = \\{(8, 6)\\}$.`,
      fr: `$(x-y)(x+y) = 28$ avec $0 < x-y < x+y$ de même parité (leur somme $2x$ est paire).\nDécompositions : $1 \\times 28$, $2 \\times 14$, $4 \\times 7$ ; seule $2 \\times 14$ convient.\n$\\begin{cases} x-y=2 \\\\ x+y=14 \\end{cases} \\iff (x, y) = (8, 6)$, d'où $\\mathcal{S} = \\{(8, 6)\\}$.`,
    }, 1.5, [
      [0.5, { ar: "التعميل ومقارنة العاملين", fr: "Factorisation et ordre des facteurs" }],
      [0.5, { ar: "توظيف شرط نفس الزوجية", fr: "Argument de même parité" }],
      [0.5, { ar: "حل النظمة والتحقق", fr: "Résolution du système et vérification" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 2. الحساب المتجهي (الجذع المشترك) — النماذج A / B / C / D
//    AM = a·AB ، AN = c·AC − b·AB ، AP = p·AB + q·AC ، MN = λ·MP
// ---------------------------------------------------------------------------
const VECTOR_PARAMS: Record<string, { a: string; aNum: number; an: string; mn: string; ap: string; mp: string; lambda: string; mpExpr: string }> = {
  A: { a: "\\frac{3}{2}", aNum: 1.5, an: "3\\vec{AC} - \\vec{AB}", mn: "-\\frac{5}{2}\\vec{AB} + 3\\vec{AC}", ap: "\\frac{1}{2}\\vec{AB} + \\frac{6}{5}\\vec{AC}", mp: "-\\vec{AB} + \\frac{6}{5}\\vec{AC}", lambda: "\\frac{5}{2}", mpExpr: "-\\frac{3}{2}\\vec{AB} + \\frac{1}{2}\\vec{AB} + \\frac{6}{5}\\vec{AC}" },
  B: { a: "2", aNum: 2, an: "3\\vec{AC} - 2\\vec{AB}", mn: "-4\\vec{AB} + 3\\vec{AC}", ap: "\\frac{3}{2}\\vec{AC}", mp: "-2\\vec{AB} + \\frac{3}{2}\\vec{AC}", lambda: "2", mpExpr: "-2\\vec{AB} + \\frac{3}{2}\\vec{AC}" },
  C: { a: "3", aNum: 3, an: "2\\vec{AC} - \\vec{AB}", mn: "-4\\vec{AB} + 2\\vec{AC}", ap: "\\vec{AB} + \\vec{AC}", mp: "-2\\vec{AB} + \\vec{AC}", lambda: "2", mpExpr: "-3\\vec{AB} + \\vec{AB} + \\vec{AC}" },
  D: { a: "\\frac{1}{2}", aNum: 0.5, an: "4\\vec{AC} - \\frac{1}{2}\\vec{AB}", mn: "-\\vec{AB} + 4\\vec{AC}", ap: "2\\vec{AC}", mp: "-\\frac{1}{2}\\vec{AB} + 2\\vec{AC}", lambda: "2", mpExpr: "-\\frac{1}{2}\\vec{AB} + 2\\vec{AC}" },
};

export function buildVectorCorrection(model: string, questionsFr: string[]): QuestionSolution[] {
  const p = VECTOR_PARAMS[model] || VECTOR_PARAMS.A;
  const placeAr =
    p.aNum > 1
      ? `$M$ على نصف المستقيم $[AB)$ خارج القطعة $[AB]$ بحيث $AM = ${p.a}\\,AB$`
      : `$M$ منتصف القطعة $[AB]$`;
  const placeFr =
    p.aNum > 1
      ? `$M$ sur la demi-droite $[AB)$ au-delà de $B$ avec $AM = ${p.a}\\,AB$`
      : `$M$ est le milieu du segment $[AB]$`;
  return keyed(KEYS_VECTOR, [
    sol(0, questionsFr[0] || "Construction", {
      ar: `${placeAr}.\nننشئ $N$ بحيث $\\vec{AN} = ${p.an}$ بقاعدة متوازي الأضلاع انطلاقاً من $A$.`,
      fr: `${placeFr}.\nOn construit $N$ tel que $\\vec{AN} = ${p.an}$ par la règle du parallélogramme à partir de $A$.`,
    }, 1.5, [
      [0.75, { ar: "إنشاء دقيق للنقطة $M$", fr: "Construction exacte de $M$" }],
      [0.75, { ar: "إنشاء دقيق للنقطة $N$", fr: "Construction exacte de $N$" }],
    ]),
    sol(1, questionsFr[1] || "Chasles", {
      ar: `$\\vec{MN} = \\vec{MA} + \\vec{AN} = -${p.a}\\vec{AB} + ${p.an} = ${p.mn}$.\n$\\vec{MP} = \\vec{MA} + \\vec{AP} = ${p.mpExpr} = ${p.mp}$.`,
      fr: `$\\vec{MN} = \\vec{MA} + \\vec{AN} = -${p.a}\\vec{AB} + ${p.an} = ${p.mn}$.\n$\\vec{MP} = \\vec{MA} + \\vec{AP} = ${p.mpExpr} = ${p.mp}$.`,
    }, 2, [
      [1, { ar: "علاقة شال وتعبير $\\vec{MN}$", fr: "Relation de Chasles et expression de $\\vec{MN}$" }],
      [1, { ar: "تعبير $\\vec{MP}$ بدلالة $\\vec{AB}$ و $\\vec{AC}$", fr: "Expression de $\\vec{MP}$ dans la base $(\\vec{AB}, \\vec{AC})$" }],
    ]),
    sol(2, questionsFr[2] || "Colinéarité", {
      ar: `نلاحظ أن $\\vec{MN} = ${p.lambda}\\left(${p.mp}\\right) = ${p.lambda}\\,\\vec{MP}$.\nإذن المتجهتان مستقيميتان، ولهما النقطة $M$ مشتركة، ومنه النقط $M$ و $N$ و $P$ مستقيمية.`,
      fr: `On a $\\vec{MN} = ${p.lambda}\\left(${p.mp}\\right) = ${p.lambda}\\,\\vec{MP}$.\nLes vecteurs sont colinéaires et ont l'origine $M$ commune : les points $M$, $N$ et $P$ sont alignés.`,
    }, 1.5, [
      [1, { ar: "إيجاد معامل الاستقامية", fr: "Coefficient de colinéarité" }],
      [0.5, { ar: "استنتاج استقامية النقط", fr: "Conclusion sur l'alignement" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 3. المتتاليات: u_{n+1} = (a·u_n + b)/(u_n + 2) مع b = a − 1 و u_0 = b − 1
// ---------------------------------------------------------------------------
export function buildSuitesCorrection(questionsAr: string[], questionsFr: string[]): QuestionSolution[] | null {
  const text = `${questionsFr.join(" ")} ${questionsAr.join(" ")}`;
  const m = text.match(/\\frac\{(\d+)u_n \+ (\d+)\}\{u_n \+ 2\}|\((\d+)u_n \+ (\d+)\)\/\(u_n \+ 2\)/);
  if (!m) return null;
  const a = Number(m[1] || m[3]);
  const b = Number(m[2] || m[4]);
  if (b !== a - 1) return null;
  const u0 = b - 1;
  const f = (u: Frac) => u.mulInt(a).add(new Frac(b)).div(u.add(new Frac(2)));
  const u1 = f(new Frac(u0));
  const u2 = f(u1);
  const q = `\\frac{1}{${a + 1}}`;
  const v0 = `-\\frac{1}{${b}}`;
  const vn = `-\\frac{1}{${b}}\\left(\\frac{1}{${a + 1}}\\right)^n`;
  const sn = `-\\frac{${a + 1}}{${a * b}}\\left(1 - \\left(\\frac{1}{${a + 1}}\\right)^{n+1}\\right)`;
  const recAr = `أساس الترجع: $u_0 = ${u0}$ و $0 < ${u0} < ${b}$.\nالوراثة: نفترض $0 < u_n < ${b}$. لدينا $u_{n+1} > 0$ (خارج عددين موجبين قطعاً)، و $u_{n+1} - ${b} = \\frac{u_n - ${b}}{u_n + 2} < 0$.\nإذن $0 < u_n < ${b}$ لكل $n \\in \\mathbb{N}$.`;
  const recFr = `Initialisation : $u_0 = ${u0}$ et $0 < ${u0} < ${b}$.\nHérédité : si $0 < u_n < ${b}$, alors $u_{n+1} > 0$ (quotient de réels strictement positifs) et $u_{n+1} - ${b} = \\frac{u_n - ${b}}{u_n + 2} < 0$.\nConclusion : $0 < u_n < ${b}$ pour tout $n \\in \\mathbb{N}$.`;
  const terms = `$u_1 = ${u1.tex()}$ ، $u_2 = ${u2.tex()}$`;
  const termsFr = `$u_1 = ${u1.tex()}$, $u_2 = ${u2.tex()}$`;
  const monoAr = `$u_{n+1} - u_n = \\frac{-u_n^2 + ${a - 2 === 1 ? "u_n + " : `${a - 2}u_n + `}${b}}{u_n + 2} = \\frac{-(u_n - ${b})(u_n + 1)}{u_n + 2}$.\nبما أن $0 < u_n < ${b}$ فإن $u_n - ${b} < 0$ و $u_n + 1 > 0$، إذن $u_{n+1} - u_n > 0$: المتتالية $(u_n)$ تزايدية قطعاً ومكبورة بالعدد $${b}$، فهي متقاربة.`;
  const monoFr = `$u_{n+1} - u_n = \\frac{-(u_n - ${b})(u_n + 1)}{u_n + 2}$.\nComme $0 < u_n < ${b}$ : $u_n - ${b} < 0$ et $u_n + 1 > 0$, donc $u_{n+1} - u_n > 0$ : $(u_n)$ est strictement croissante et majorée par $${b}$, donc convergente.`;
  const geoAr = `$v_{n+1} = \\frac{u_{n+1} - ${b}}{u_{n+1} + 1} = \\frac{\\frac{u_n - ${b}}{u_n + 2}}{\\frac{${a + 1}(u_n + 1)}{u_n + 2}} = ${q}\\,v_n$.\nإذن $(v_n)$ هندسية أساسها $q = ${q}$ وحدها الأول $v_0 = \\frac{${u0} - ${b}}{${u0} + 1} = ${v0}$.`;
  const geoFr = `$v_{n+1} = \\frac{u_{n+1} - ${b}}{u_{n+1} + 1} = \\frac{u_n - ${b}}{${a + 1}(u_n + 1)} = ${q}\\,v_n$.\n$(v_n)$ est géométrique de raison $q = ${q}$ et de premier terme $v_0 = ${v0}$.`;
  const explicitAr = `$v_n = ${vn}$، ومن $v_n = \\frac{u_n - ${b}}{u_n + 1}$ نستنتج $u_n = \\frac{${b} + v_n}{1 - v_n}$.\nبما أن $0 < ${q} < 1$ فإن $\\lim v_n = 0$ ومنه $\\lim u_n = ${b}$.\n$S_n = v_0 \\frac{1 - q^{n+1}}{1 - q} = ${sn}$.`;
  const explicitFr = `$v_n = ${vn}$ et $u_n = \\frac{${b} + v_n}{1 - v_n}$.\nComme $0 < ${q} < 1$, $\\lim v_n = 0$ donc $\\lim u_n = ${b}$.\n$S_n = v_0 \\frac{1 - q^{n+1}}{1 - q} = ${sn}$.`;

  const recBreak: Array<[number, Lang]> = [
    [0.25, { ar: "حساب $u_1$ و $u_2$", fr: "Calcul de $u_1$ et $u_2$" }],
    [0.25, { ar: "أساس الترجع", fr: "Initialisation" }],
    [0.5, { ar: "مرحلة الوراثة", fr: "Hérédité" }],
    [0.25, { ar: "خلاصة الترجع", fr: "Conclusion" }],
  ];
  const monoBreak: Array<[number, Lang]> = [
    [0.5, { ar: "التحقق من تعبير الفرق", fr: "Vérification de l'expression de la différence" }],
    [0.25, { ar: "دراسة الإشارة والرتابة", fr: "Signe et monotonie" }],
    [0.25, { ar: "استنتاج التقارب", fr: "Convergence" }],
  ];
  const geoBreak: Array<[number, Lang]> = [
    [0.75, { ar: "حساب $v_{n+1}$ بدلالة $v_n$", fr: "Calcul de $v_{n+1}$ en fonction de $v_n$" }],
    [0.25, { ar: "الأساس والحد الأول", fr: "Raison et premier terme" }],
  ];
  const expBreak: Array<[number, Lang]> = [
    [0.5, { ar: "تعبير $v_n$ ثم $u_n$", fr: "Expressions de $v_n$ et $u_n$" }],
    [0.25, { ar: "النهاية مع التعليل", fr: "Limite justifiée" }],
    [0.5, { ar: "حساب المجموع $S_n$", fr: "Calcul de $S_n$" }],
  ];
  const isLimitLayout = /convergente|lim u_n/.test(questionsFr.join(" "));
  if (!isLimitLayout) {
    return keyed(KEYS_SUITES_SHORT, [
      sol(0, questionsFr[0] || "", { ar: `${terms}.\n${recAr}`, fr: `${termsFr}.\n${recFr}` }, 1.25, recBreak),
      sol(1, questionsFr[1] || "", { ar: monoAr, fr: monoFr }, 1, monoBreak),
      sol(2, questionsFr[2] || "", { ar: geoAr, fr: geoFr }, 1, geoBreak),
      sol(3, questionsFr[3] || "", { ar: explicitAr, fr: explicitFr }, 1.25, expBreak),
    ]);
  }
  return keyed(KEYS_SUITES_LIMIT, [
    givenLine(0, questionsFr[0] || "", { ar: `المتتالية معرفة بـ $u_0 = ${u0}$ و $u_{n+1} = \\frac{${a}u_n + ${b}}{u_n + 2}$.`, fr: `Suite définie par $u_0 = ${u0}$ et $u_{n+1} = \\frac{${a}u_n + ${b}}{u_n + 2}$.` }),
    sol(1, questionsFr[1] || "", { ar: `${terms}.\n${recAr}`, fr: `${termsFr}.\n${recFr}` }, 1.25, recBreak),
    sol(2, questionsFr[2] || "", { ar: monoAr, fr: monoFr }, 1, monoBreak),
    givenLine(3, questionsFr[3] || "", { ar: `$v_n = \\frac{u_n - ${b}}{u_n + 1}$ معرفة لأن $u_n > 0$.`, fr: `$v_n = \\frac{u_n - ${b}}{u_n + 1}$ est bien définie car $u_n > 0$.` }),
    sol(4, questionsFr[4] || "", { ar: geoAr, fr: geoFr }, 1, geoBreak),
    sol(5, questionsFr[5] || "", { ar: explicitAr, fr: explicitFr }, 1.25, expBreak),
  ]);
}

// ---------------------------------------------------------------------------
// 4. الأعداد العقدية: z² − 2k√3 z + 4k² = 0 ، a = k√3 + ki ، c = 2ki
// ---------------------------------------------------------------------------
export function buildComplexCorrection(questionsAr: string[], questionsFr: string[]): QuestionSolution[] | null {
  const text = `${questionsFr.join(" ")} ${questionsAr.join(" ")}`;
  const m = text.match(/c = (\d*)i\b/);
  if (!m) return null;
  const twoK = Number(m[1] || "1");
  const k = twoK / 2;
  if (!Number.isInteger(k) || k < 1) return null;
  const ks = k === 1 ? "" : `${k}`;
  const a = `${ks}\\sqrt{3} + ${ks}i`;
  const b = `${ks}\\sqrt{3} - ${ks}i`;
  const mod = `${2 * k}`;
  const twelve = `${2 * k}^{12}`;
  return keyed(KEYS_COMPLEX, [
    givenLine(0, questionsFr[0] || "", { ar: `المعادلة $(E) : z^2 - ${2 * k}\\sqrt{3}\\,z + ${4 * k * k} = 0$.`, fr: `Équation $(E) : z^2 - ${2 * k}\\sqrt{3}\\,z + ${4 * k * k} = 0$.` }),
    sol(1, questionsFr[1] || "", {
      ar: `$\\Delta = (${2 * k}\\sqrt{3})^2 - 4 \\times ${4 * k * k} = ${12 * k * k} - ${16 * k * k} = -${4 * k * k} = (${2 * k}i)^2$.\nالحلان: $z_1 = ${a}$ و $z_2 = \\overline{z_1} = ${b}$.`,
      fr: `$\\Delta = ${12 * k * k} - ${16 * k * k} = -${4 * k * k} = (${2 * k}i)^2$.\nSolutions : $z_1 = ${a}$ et $z_2 = \\overline{z_1} = ${b}$.`,
    }, 1, [
      [0.5, { ar: "حساب $\\Delta$", fr: "Calcul de $\\Delta$" }],
      [0.5, { ar: "الحلان المترافقان", fr: "Les deux solutions conjuguées" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: `$|a| = ${mod}$ و $a = ${mod}\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right) = ${mod}e^{i\\frac{\\pi}{6}}$ ، $b = \\bar a = ${mod}e^{-i\\frac{\\pi}{6}}$.\n$a^{12} = ${twelve}\\,e^{2i\\pi} = ${twelve} \\in \\mathbb{R}$.`,
      fr: `$|a| = ${mod}$, $a = ${mod}e^{i\\frac{\\pi}{6}}$ et $b = \\bar a = ${mod}e^{-i\\frac{\\pi}{6}}$.\n$a^{12} = ${twelve}\\,e^{2i\\pi} = ${twelve} \\in \\mathbb{R}$.`,
    }, 1.25, [
      [0.25, { ar: "المعيار", fr: "Module" }],
      [0.5, { ar: "الشكلان المثلثي والأسي", fr: "Formes trigonométrique et exponentielle" }],
      [0.5, { ar: "إثبات أن $a^{12}$ حقيقي", fr: "$a^{12}$ est réel" }],
    ]),
    givenLine(3, questionsFr[3] || "", { ar: `$A(${a})$ ، $B(${b})$ ، $C(${2 * k}i)$.`, fr: `$A(${a})$, $B(${b})$, $C(${2 * k}i)$.` }),
    sol(4, questionsFr[4] || "", {
      ar: `$\\frac{c - a}{b - a} = \\frac{-${ks}\\sqrt{3} + ${ks}i}{-${2 * k}i} = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i = e^{-i\\frac{2\\pi}{3}}$.\nإذن $AC = AB$ و $(\\vec{AB}, \\vec{AC}) \\equiv -\\frac{2\\pi}{3}\\,[2\\pi]$: المثلث $ABC$ متساوي الساقين في $A$ وزاويته الرأسية $\\frac{2\\pi}{3}$.`,
      fr: `$\\frac{c - a}{b - a} = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i = e^{-i\\frac{2\\pi}{3}}$.\nDonc $AC = AB$ et $(\\vec{AB}, \\vec{AC}) \\equiv -\\frac{2\\pi}{3}\\,[2\\pi]$ : $ABC$ est isocèle en $A$ d'angle au sommet $\\frac{2\\pi}{3}$.`,
    }, 1.25, [
      [0.5, { ar: "الشكل الجبري للخارج", fr: "Forme algébrique du quotient" }],
      [0.25, { ar: "الشكل المثلثي", fr: "Forme trigonométrique" }],
      [0.5, { ar: "طبيعة المثلث", fr: "Nature du triangle" }],
    ]),
    sol(5, questionsFr[5] || "", {
      ar: `الكتابة العقدية للدوران: $z' = e^{i\\frac{\\pi}{3}}z$.\n$d = e^{i\\frac{\\pi}{3}} \\times ${mod}e^{i\\frac{\\pi}{6}} = ${mod}e^{i\\frac{\\pi}{2}} = ${2 * k}i = c$، إذن $D = C$.\n$|z - a| = |z - b| \\iff MA = MB$: المجموعة هي واسط القطعة $[AB]$، وهو محور الأفاصيل لأن $A$ و $B$ متماثلتان بالنسبة له.`,
      fr: `Écriture complexe : $z' = e^{i\\frac{\\pi}{3}}z$.\n$d = ${mod}e^{i\\frac{\\pi}{2}} = ${2 * k}i = c$, donc $D = C$.\n$|z - a| = |z - b| \\iff MA = MB$ : c'est la médiatrice de $[AB]$, c'est-à-dire l'axe des réels ($A$ et $B$ sont symétriques par rapport à cet axe).`,
    }, 1.25, [
      [0.25, { ar: "الكتابة العقدية للدوران", fr: "Écriture complexe de la rotation" }],
      [0.5, { ar: "لحق النقطة $D$", fr: "Affixe de $D$" }],
      [0.5, { ar: "مجموعة النقط $M$", fr: "Ensemble des points $M$" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 5. الدالة اللوغاريتمية: f(x) = kx − 1 + ln(x)/x ، g(x) = kx² + 1 − ln(x)
// ---------------------------------------------------------------------------
export function buildLogarithmCorrection(questionsAr: string[], questionsFr: string[]): QuestionSolution[] | null {
  const text = `${questionsFr.join(" ")}`;
  const m = text.match(/f\(x\)\s*=\s*(\d*)x\s*-\s*1\s*\+\s*(?:ln\(x\)\/x|\\frac\{\\ln\(x\)\}\{x\}|\\frac\{\\ln x\}\{x\})/);
  if (!m) return null;
  const k = Number(m[1] || "1");
  const ks = k === 1 ? "" : `${k}`;
  const x0 = k === 2 ? "\\frac{1}{2}" : `\\frac{1}{\\sqrt{${2 * k}}}`;
  const gMin = `\\frac{3}{2} + \\frac{1}{2}\\ln(${2 * k})`;
  return keyed(KEYS_LN, [
    givenLine(0, questionsFr[0] || "", { ar: `$g(x) = ${ks}x^2 + 1 - \\ln x$ على $]0, +\\infty[$.`, fr: `$g(x) = ${ks}x^2 + 1 - \\ln x$ sur $]0, +\\infty[$.` }),
    sol(1, questionsFr[1] || "", {
      ar: `$g'(x) = ${2 * k}x - \\frac{1}{x} = \\frac{${2 * k}x^2 - 1}{x}$، تنعدم في $x_0 = ${x0}$.\n$g$ تناقصية على $]0, x_0]$ وتزايدية على $[x_0, +\\infty[$.`,
      fr: `$g'(x) = \\frac{${2 * k}x^2 - 1}{x}$, nulle en $x_0 = ${x0}$ : $g$ est décroissante sur $]0, x_0]$ et croissante sur $[x_0, +\\infty[$.`,
    }, 1, [
      [0.5, { ar: "حساب $g'(x)$", fr: "Calcul de $g'(x)$" }],
      [0.5, { ar: "جدول التغيرات", fr: "Tableau de variations" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: `$g(x_0) = \\frac{1}{2} + 1 + \\frac{1}{2}\\ln(${2 * k}) = ${gMin} > 0$ وهي القيمة الدنيا لـ $g$، إذن $g(x) > 0$ لكل $x > 0$.`,
      fr: `$g(x_0) = ${gMin} > 0$ est le minimum de $g$, donc $g(x) > 0$ pour tout $x > 0$.`,
    }, 0.75, [
      [0.5, { ar: "حساب القيمة الدنيا", fr: "Calcul du minimum" }],
      [0.25, { ar: "استنتاج الإشارة", fr: "Conclusion sur le signe" }],
    ]),
    givenLine(3, questionsFr[3] || "", { ar: `$f(x) = ${ks}x - 1 + \\frac{\\ln x}{x}$ على $]0, +\\infty[$.`, fr: `$f(x) = ${ks}x - 1 + \\frac{\\ln x}{x}$ sur $]0, +\\infty[$.` }),
    sol(4, questionsFr[4] || "", {
      ar: `$\\lim_{x \\to 0^+} \\frac{\\ln x}{x} = -\\infty$ إذن $\\lim_{x \\to 0^+} f(x) = -\\infty$ (المستقيم $x = 0$ مقارب عمودي).\n$\\lim_{x \\to +\\infty} f(x) = +\\infty$ و $\\lim_{x \\to +\\infty} [f(x) - (${ks}x - 1)] = \\lim \\frac{\\ln x}{x} = 0$: $(\\Delta) : y = ${ks}x - 1$ مقارب مائل.\nإشارة $f(x) - (${ks}x - 1) = \\frac{\\ln x}{x}$: $(C_f)$ تحت $(\\Delta)$ على $]0, 1[$ وفوقه على $]1, +\\infty[$ ويقطعه في $(1, ${k - 1})$.`,
      fr: `$\\lim_{x \\to 0^+} f(x) = -\\infty$ (asymptote verticale $x = 0$) ; $\\lim_{x \\to +\\infty} f(x) = +\\infty$ et $f(x) - (${ks}x - 1) = \\frac{\\ln x}{x} \\to 0$ : $(\\Delta) : y = ${ks}x - 1$ est asymptote oblique.\n$(C_f)$ est en dessous de $(\\Delta)$ sur $]0, 1[$, au-dessus sur $]1, +\\infty[$, et le coupe en $(1, ${k - 1})$.`,
    }, 1.5, [
      [0.5, { ar: "النهايتان والمقارب العمودي", fr: "Limites et asymptote verticale" }],
      [0.5, { ar: "المقارب المائل", fr: "Asymptote oblique" }],
      [0.5, { ar: "الوضع النسبي", fr: "Position relative" }],
    ]),
    sol(5, questionsFr[5] || "", {
      ar: `$f'(x) = ${k} + \\frac{1 - \\ln x}{x^2} = \\frac{${ks}x^2 + 1 - \\ln x}{x^2} = \\frac{g(x)}{x^2} > 0$: $f$ تزايدية قطعاً على $]0, +\\infty[$.\nالمساحة: $\\int_1^e \\frac{\\ln x}{x}\\,dx = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^e = \\frac{1}{2}$ وحدة مساحة.`,
      fr: `$f'(x) = \\frac{${ks}x^2 + 1 - \\ln x}{x^2} = \\frac{g(x)}{x^2} > 0$ : $f$ est strictement croissante.\nAire : $\\int_1^e \\frac{\\ln x}{x}\\,dx = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^e = \\frac{1}{2}$ u.a.`,
    }, 1.75, [
      [0.5, { ar: "حساب $f'(x)$", fr: "Calcul de $f'(x)$" }],
      [0.25, { ar: "جدول التغيرات", fr: "Tableau de variations" }],
      [0.5, { ar: "الإنشاء", fr: "Tracé" }],
      [0.5, { ar: "حساب المساحة", fr: "Calcul de l'aire" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 6. الدالة الأسية: f(x) = x + k − x·e^{−x} ، g(x) = e^x − x − 1
// ---------------------------------------------------------------------------
export function buildExponentialCorrection(questionsAr: string[], questionsFr: string[]): QuestionSolution[] | null {
  const m = questionsFr.join(" ").match(/f\(x\)\s*=\s*x\s*\+\s*(\d+)\s*-\s*x\s*e\^\{-x\}/);
  if (!m) return null;
  const k = Number(m[1]);
  const withArea = /intégration par parties|aire/.test(questionsFr[5] || "");
  return keyed(KEYS_EXP, [
    givenLine(0, questionsFr[0] || "", { ar: "$g(x) = e^x - x - 1$ على $\\mathbb{R}$.", fr: "$g(x) = e^x - x - 1$ sur $\\mathbb{R}$." }),
    sol(1, questionsFr[1] || "", {
      ar: "$g'(x) = e^x - 1$: سالبة على $]-\\infty, 0]$ وموجبة على $[0, +\\infty[$، إذن $g$ تناقصية ثم تزايدية.",
      fr: "$g'(x) = e^x - 1$ : $g$ est décroissante sur $]-\\infty, 0]$ et croissante sur $[0, +\\infty[$.",
    }, 0.75, [
      [0.25, { ar: "حساب $g'(x)$", fr: "Calcul de $g'(x)$" }],
      [0.5, { ar: "جدول التغيرات", fr: "Tableau de variations" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: "$g(0) = 0$ هي القيمة الدنيا للدالة $g$، إذن $g(x) \\ge 0$ لكل $x \\in \\mathbb{R}$.",
      fr: "$g(0) = 0$ est le minimum de $g$, donc $g(x) \\ge 0$ pour tout $x \\in \\mathbb{R}$.",
    }, 0.5, [
      [0.5, { ar: "القيمة الدنيا واستنتاج الإشارة", fr: "Minimum et signe" }],
    ]),
    givenLine(3, questionsFr[3] || "", { ar: `$f(x) = x + ${k} - xe^{-x}$ على $\\mathbb{R}$.`, fr: `$f(x) = x + ${k} - xe^{-x}$ sur $\\mathbb{R}$.` }),
    sol(4, questionsFr[4] || "", {
      ar: `$f(x) = x(1 - e^{-x}) + ${k}$ و $\\lim_{x \\to -\\infty} x(1 - e^{-x}) = +\\infty$ إذن $\\lim_{x \\to -\\infty} f(x) = +\\infty$؛ و $\\lim_{x \\to +\\infty} f(x) = +\\infty$.\n$f(x) - (x + ${k}) = -xe^{-x} \\to 0$ عند $+\\infty$: $(\\Delta) : y = x + ${k}$ مقارب مائل.\n$(C_f)$ فوق $(\\Delta)$ على $]-\\infty, 0[$ وتحته على $]0, +\\infty[$ ويقطعه في $(0, ${k})$.`,
      fr: `$f(x) = x(1 - e^{-x}) + ${k}$ donc $\\lim_{-\\infty} f = +\\infty$ ; $\\lim_{+\\infty} f = +\\infty$.\n$f(x) - (x + ${k}) = -xe^{-x} \\to 0$ en $+\\infty$ : $(\\Delta) : y = x + ${k}$ est asymptote oblique.\n$(C_f)$ est au-dessus de $(\\Delta)$ sur $]-\\infty, 0[$, en dessous sur $]0, +\\infty[$ ; intersection en $(0, ${k})$.`,
    }, 1.5, [
      [0.5, { ar: "النهايتان", fr: "Limites" }],
      [0.5, { ar: "المقارب المائل", fr: "Asymptote oblique" }],
      [0.5, { ar: "الوضع النسبي", fr: "Position relative" }],
    ]),
    sol(5, questionsFr[5] || "", {
      ar: `$f'(x) = 1 - e^{-x} + xe^{-x} = e^{-x}(e^x + x - 1)$. الدالة $x \\mapsto e^x + x - 1$ تزايدية وتنعدم في $0$، إذن إشارة $f'(x)$ هي إشارة $x$: $f$ تناقصية على $]-\\infty, 0]$ وتزايدية على $[0, +\\infty[$ وقيمتها الدنيا $f(0) = ${k}$.\n${withArea ? `المساحة: $\\int_0^1 xe^{-x}\\,dx = \\left[-(x+1)e^{-x}\\right]_0^1 = 1 - \\frac{2}{e}$ وحدة مساحة.` : `المماس عند $0$: $f'(0) = 0$ إذن $y = ${k}$.`}`,
      fr: `$f'(x) = e^{-x}(e^x + x - 1)$ est du signe de $x$ : $f$ décroît sur $]-\\infty, 0]$, croît sur $[0, +\\infty[$, minimum $f(0) = ${k}$.\n${withArea ? "Aire : $\\int_0^1 xe^{-x}\\,dx = \\left[-(x+1)e^{-x}\\right]_0^1 = 1 - \\frac{2}{e}$ u.a." : `Tangente en $0$ : $f'(0) = 0$, d'où $y = ${k}$.`}`,
    }, 1.75, [
      [0.5, { ar: "حساب $f'(x)$", fr: "Calcul de $f'(x)$" }],
      [0.5, { ar: "الإشارة وجدول التغيرات", fr: "Signe et tableau de variations" }],
      [0.75, { ar: withArea ? "حساب المساحة بالمكاملة بالأجزاء" : "المماس والإنشاء", fr: withArea ? "Aire par IPP" : "Tangente et tracé" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 7. المعادلات التفاضلية والتكامل: y'' − 2r·y' + r²·y = 0 و I = ∫₀¹ (x + r)e^{−x} dx
// ---------------------------------------------------------------------------
export function buildIntegralCorrection(questionsAr: string[], questionsFr: string[]): QuestionSolution[] | null {
  const m = questionsFr.join(" ").match(/y'' - (\d+)y' \+ (\d*)y = 0/);
  if (!m) return null;
  const r = Number(m[1]) / 2;
  if (!Number.isInteger(r) || r * r !== Number(m[2] || "1")) return null;
  const rs = r === 1 ? "" : `${r}`;
  return keyed(KEYS_INTEGRAL, [
    givenLine(0, questionsFr[0] || "", { ar: `$(E) : y'' - ${2 * r}y' + ${r * r}y = 0$.`, fr: `$(E) : y'' - ${2 * r}y' + ${r * r}y = 0$.` }),
    sol(1, questionsFr[1] || "", {
      ar: `المعادلة المميزة: $t^2 - ${2 * r}t + ${r * r} = (t - ${r})^2 = 0$، لها جذر مزدوج $t = ${r}$.\nالحل العام: $y(x) = (\\alpha x + \\beta)e^{${rs}x}$ مع $\\alpha, \\beta \\in \\mathbb{R}$.`,
      fr: `Équation caractéristique : $t^2 - ${2 * r}t + ${r * r} = (t - ${r})^2 = 0$, racine double $t = ${r}$.\nSolution générale : $y(x) = (\\alpha x + \\beta)e^{${rs}x}$, $\\alpha, \\beta \\in \\mathbb{R}$.`,
    }, 1, [
      [0.5, { ar: "حل المعادلة المميزة", fr: "Équation caractéristique" }],
      [0.5, { ar: "الحل العام", fr: "Solution générale" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: `$h(0) = \\beta = 1$ و $h'(x) = (\\alpha + ${r}(\\alpha x + \\beta))e^{${rs}x}$ إذن $h'(0) = \\alpha + ${r} = 0$.\n$h(x) = (1 - ${rs}x)e^{${rs}x}$.`,
      fr: `$h(0) = \\beta = 1$ et $h'(0) = \\alpha + ${r} = 0$, d'où $h(x) = (1 - ${rs}x)e^{${rs}x}$.`,
    }, 0.75, [
      [0.5, { ar: "توظيف الشرطين البدئيين", fr: "Conditions initiales" }],
      [0.25, { ar: "الحل الخاص", fr: "Solution particulière" }],
    ]),
    givenLine(3, questionsFr[3] || "", { ar: `$I = \\int_0^1 (x + ${r})e^{-x}dx$ و $J = \\int_0^{\\pi/4} \\tan x\\,dx$.`, fr: `$I = \\int_0^1 (x + ${r})e^{-x}dx$ et $J = \\int_0^{\\pi/4} \\tan x\\,dx$.` }),
    sol(4, questionsFr[4] || "", {
      ar: "$\\tan x = \\frac{\\sin x}{\\cos x} = -\\frac{(\\cos x)'}{\\cos x}$، إذن $x \\mapsto -\\ln(\\cos x)$ دالة أصلية على $[0, \\frac{\\pi}{4}]$.\n$J = -\\ln\\left(\\frac{\\sqrt{2}}{2}\\right) + \\ln 1 = \\frac{\\ln 2}{2}$.",
      fr: "Une primitive de $\\tan$ sur $[0, \\frac{\\pi}{4}]$ est $x \\mapsto -\\ln(\\cos x)$.\n$J = -\\ln\\left(\\frac{\\sqrt{2}}{2}\\right) = \\frac{\\ln 2}{2}$.",
    }, 1, [
      [0.5, { ar: "الدالة الأصلية", fr: "Primitive" }],
      [0.5, { ar: "حساب $J$", fr: "Calcul de $J$" }],
    ]),
    sol(5, questionsFr[5] || "", {
      ar: `نضع $u(x) = x + ${r}$ و $v'(x) = e^{-x}$: $I = \\left[-(x + ${r})e^{-x}\\right]_0^1 + \\int_0^1 e^{-x}dx = ${r} - \\frac{${r + 1}}{e} + 1 - \\frac{1}{e} = ${r + 1} - \\frac{${r + 2}}{e}$.\nبما أن $f(x) > 0$ على $[0, 1]$ فإن المساحة هي $I \\times 4\\,\\text{cm}^2 = \\left(${4 * (r + 1)} - \\frac{${4 * (r + 2)}}{e}\\right)\\text{cm}^2$.`,
      fr: `IPP avec $u(x) = x + ${r}$, $v'(x) = e^{-x}$ : $I = ${r + 1} - \\frac{${r + 2}}{e}$.\nComme $f > 0$ sur $[0, 1]$, l'aire vaut $I \\times 4\\,\\text{cm}^2 = \\left(${4 * (r + 1)} - \\frac{${4 * (r + 2)}}{e}\\right)\\text{cm}^2$.`,
    }, 1.5, [
      [0.5, { ar: "وضع عناصر المكاملة بالأجزاء", fr: "Mise en place de l'IPP" }],
      [0.5, { ar: "حساب $I$", fr: "Calcul de $I$" }],
      [0.5, { ar: "المساحة بـ cm²", fr: "Aire en cm²" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 8. الهندسة الفضائية: A(1,0,2) ، B(1,2,0) ، C(3,1,0) ، (ABC) : x + 2y + 2z − 5 = 0
// ---------------------------------------------------------------------------
export function buildSpaceCorrection(questionsAr: string[], questionsFr: string[]): QuestionSolution[] | null {
  if (!/C\(3, 1, 0\)/.test(questionsFr[0] || "")) return null;
  const v: SpaceSphereVariant = findSpaceSphereVariantInText(questionsFr[0]) || SPACE_SPHERE_VARIANTS.A[0];
  const [xo, yo, zo] = v.center.replace(/[^\d,-]/g, "").split(",");
  const sq = (name: string, n: string) =>
    n === "0" ? `${name}^2` : `(${name} ${n.startsWith("-") ? `+ ${n.slice(1)}` : `- ${n}`})^2`;
  const param = (n: string, coef: string) => (n === "0" ? `${coef}t` : `${n} + ${coef}t`);
  const sphereEq = `${sq("x", xo)} + ${sq("y", yo)} + ${sq("z", zo)} = (${v.R})^2`;
  const t = new Frac(-v.planValue, 9).tex();
  return keyed(KEYS_SPACE, [
    givenLine(0, questionsFr[0] || "", { ar: `$A(1, 0, 2)$ ، $B(1, 2, 0)$ ، $C(3, 1, 0)$ و $(S)$ مركزها $${v.center}$ وشعاعها $R = ${v.R}$.`, fr: `$A(1, 0, 2)$, $B(1, 2, 0)$, $C(3, 1, 0)$ et $(S)$ de centre $${v.center}$ et de rayon $R = ${v.R}$.` }),
    sol(1, questionsFr[1] || "", {
      ar: "$\\vec{AB}(0, 2, -2)$ و $\\vec{AC}(2, 1, -2)$.\n$\\vec{AB} \\wedge \\vec{AC} = (2 \\times (-2) - (-2) \\times 1)\\vec{i} - (0 \\times (-2) - (-2) \\times 2)\\vec{j} + (0 \\times 1 - 2 \\times 2)\\vec{k} = -2\\vec{i} - 4\\vec{j} - 4\\vec{k} \\neq \\vec{0}$.\nإذن النقط $A$ و $B$ و $C$ غير مستقيمية.",
      fr: "$\\vec{AB}(0, 2, -2)$ et $\\vec{AC}(2, 1, -2)$.\n$\\vec{AB} \\wedge \\vec{AC} = -2\\vec{i} - 4\\vec{j} - 4\\vec{k} \\neq \\vec{0}$ : $A$, $B$, $C$ ne sont pas alignés.",
    }, 1, [
      [0.25, { ar: "إحداثيات المتجهتين", fr: "Coordonnées des vecteurs" }],
      [0.5, { ar: "حساب الجداء المتجهي", fr: "Produit vectoriel" }],
      [0.25, { ar: "استنتاج عدم الاستقامية", fr: "Non-alignement" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: "$\\vec{n}(1, 2, 2) = -\\frac{1}{2}\\vec{AB} \\wedge \\vec{AC}$ منظمية على $(ABC)$، إذن $(ABC) : x + 2y + 2z + d = 0$ و $A \\in (ABC)$ يعطي $1 + 4 + d = 0$ أي $d = -5$.\nتحقق: $B : 1 + 4 + 0 - 5 = 0$ و $C : 3 + 2 + 0 - 5 = 0$.",
      fr: "$\\vec{n}(1, 2, 2)$ est normal à $(ABC)$ : $x + 2y + 2z + d = 0$, et $A \\in (ABC)$ donne $d = -5$ (vérification avec $B$ et $C$).",
    }, 0.75, [
      [0.5, { ar: "المتجهة المنظمية والمعادلة", fr: "Vecteur normal et équation" }],
      [0.25, { ar: "التحقق", fr: "Vérification" }],
    ]),
    sol(3, questionsFr[3] || "", {
      ar: `$(S) : ${sphereEq}$.\n$d(\\Omega, (ABC)) = \\frac{|${v.planValue}|}{\\sqrt{1 + 4 + 4}} = ${v.d}$.`,
      fr: `$(S) : ${sphereEq}$.\n$d(\\Omega, (ABC)) = \\frac{|${v.planValue}|}{3} = ${v.d}$.`,
    }, 1, [
      [0.5, { ar: "معادلة الفلكة", fr: "Équation de la sphère" }],
      [0.5, { ar: "حساب المسافة", fr: "Calcul de la distance" }],
    ]),
    sol(4, questionsFr[4] || "", {
      ar: `بما أن $d = ${v.d} < R = ${v.R}$ فإن $(ABC)$ يقطع $(S)$ وفق دائرة $(\\Gamma)$ شعاعها $r = \\sqrt{R^2 - d^2} = ${v.r}$.`,
      fr: `Comme $d = ${v.d} < R = ${v.R}$, $(ABC)$ coupe $(S)$ suivant un cercle $(\\Gamma)$ de rayon $r = \\sqrt{R^2 - d^2} = ${v.r}$.`,
    }, 0.75, [
      [0.25, { ar: "مقارنة $d$ و $R$", fr: "Comparaison de $d$ et $R$" }],
      [0.5, { ar: "حساب الشعاع $r$", fr: "Calcul du rayon $r$" }],
    ]),
    sol(5, questionsFr[5] || "", {
      ar: `$(\\Delta) : \\begin{cases} x = ${param(xo, "")} \\\\ y = ${param(yo, "2")} \\\\ z = ${param(zo, "2")} \\end{cases} (t \\in \\mathbb{R})$.\nبالتعويض في معادلة $(ABC)$: $${v.planValue} + 9t = 0$ أي $t = ${t}$، ومنه $${v.H}$.`,
      fr: `$(\\Delta) : x = ${param(xo, "")},\\; y = ${param(yo, "2")},\\; z = ${param(zo, "2")}$.\nEn reportant dans l'équation de $(ABC)$ : $${v.planValue} + 9t = 0$, $t = ${t}$, d'où $${v.H}$.`,
    }, 1, [
      [0.5, { ar: "التمثيل البارامتري", fr: "Représentation paramétrique" }],
      [0.5, { ar: "إحداثيات $H$", fr: "Coordonnées de $H$" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 9-أ. الاتصال (2BAC_PC): f(x) = x² - 2ax + (a²+2) على [a, +∞[ والمعادلة x³ + px - q = 0
// ---------------------------------------------------------------------------
export function buildContinuite2BacPcCorrection(
  questionsAr: string[],
  questionsFr: string[]
): QuestionSolution[] | null {
  const text = questionsFr.join(" ");
  const mF = text.match(/f\(x\)\s*=\s*x(?:²|\^2)\s*-\s*(\d+)x\s*\+\s*(\d+)/);
  const mC = text.match(/x(?:³|\^3)\s*\+\s*(\d*)x\s*-\s*(\d+)\s*=\s*0/);
  if (!mF || !mC) return null;
  const twoA = Number(mF[1]);
  const cVal = Number(mF[2]);
  const a = twoA / 2;
  if (!Number.isInteger(a) || cVal !== a * a + 2) return null;
  const p = Number(mC[1] || "1");
  const q = Number(mC[2]);
  const h1 = 1 + p - q;
  const h2 = 8 + 2 * p - q;
  const pTex = p === 1 ? "x" : `${p}x`;
  const keys: Array<RegExp | null> = [/continue.*croissante/i, /réciproque/i, /unique solution/i];
  const list: QuestionSolution[] = [
    sol(0, questionsFr[0] || "", {
      ar: `$f$ دالة حدودية فهي متصلة وقابلة للاشتقاق على $I = [${a}; +\\infty[$. ولكل $x > ${a}$ لدينا $f'(x) = 2x - ${twoA} = 2(x - ${a}) > 0$، إذن $f$ تزايدية قطعا على $I = [${a}; +\\infty[$.`,
      fr: `$f$ est polynomiale donc continue et dérivable sur $I = [${a}; +\\infty[$. Pour tout $x > ${a}$, $f'(x) = 2(x - ${a}) > 0$, donc $f$ est strictement croissante sur $I = [${a}; +\\infty[$.`,
    }, 1.25, [
      [0.5, { ar: "اتصال الدالة $f$ على $I$", fr: "Continuité de $f$ sur $I$" }],
      [0.75, { ar: "التزايد القطعي على $I$", fr: "Croissance stricte sur $I$" }],
    ]),
    sol(1, questionsFr[1] || "", {
      ar: `$f$ متصلة وتزايدية قطعا على $I = [${a}; +\\infty[$، إذن تقبل دالة عكسية $f^{-1}$ معرفة على $J = f(I) = [f(${a}); \\lim_{+\\infty} f[ = [2; +\\infty[$.\nولكل $y \\in [2; +\\infty[$ و $x \\ge ${a}$ : $f(x) = y \\iff (x - ${a})^2 + 2 = y \\iff x = ${a} + \\sqrt{y - 2}$، إذن $f^{-1}(x) = ${a} + \\sqrt{x - 2}$ لكل $x \\in [2; +\\infty[$.`,
      fr: `$f$ réalise une bijection de $I = [${a}; +\\infty[$ sur $J = f(I) = [2; +\\infty[$.\nPour $x \\in I$ et $y \\in J$, $(x - ${a})^2 + 2 = y \\iff x = ${a} + \\sqrt{y - 2}$, d'où $f^{-1}(x) = ${a} + \\sqrt{x - 2}$ pour tout $x \\in [2; +\\infty[$.`,
    }, 1.75, [
      [0.75, { ar: "وجود $f^{-1}$ وتحديد المجال $J = [2; +\\infty[$", fr: "Existence de $f^{-1}$ et $J = [2; +\\infty[$" }],
      [1.0, { ar: "حساب $f^{-1}(x)$ لكل $x \\in J$", fr: "Expression de $f^{-1}(x)$ sur $J$" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: `نضع $h(x) = x^3 + ${pTex} - ${q}$. الدالة $h$ حدودية متصلة على $[1; 2]$ وتزايدية قطعا على $\\mathbb{R}$ لأن $h'(x) = 3x^2 + ${p} > 0$. ولدينا $h(1) = ${h1} < 0$ و $h(2) = ${h2} > 0$ أي $h(1) \\times h(2) < 0$؛ إذن بمبرهنة القيم الوسيطية تقبل المعادلة $h(x) = 0$ حلاً وحيداً $\\alpha \\in ]1; 2[$.`,
      fr: `Posons $h(x) = x^3 + ${pTex} - ${q}$. $h$ est continue sur $[1; 2]$ et strictement croissante ($h'(x) = 3x^2 + ${p} > 0$), avec $h(1) = ${h1} < 0$ et $h(2) = ${h2} > 0$. Par le TVI, l'équation $h(x) = 0$ admet une unique solution $\\alpha \\in ]1; 2[$.`,
    }, 1.5, [
      [0.75, { ar: "الاتصال والرتابة القطعية للدالة $h$", fr: "Continuité et stricte monotonie de $h$" }],
      [0.75, { ar: "حساب $h(1)$ و $h(2)$ وتطبيق TVI", fr: "$h(1) \\times h(2) < 0$ et conclusion TVI" }],
    ]),
  ];
  if (questionsFr.length >= 4) {
    keys.push(/symétrie|réciproque/i);
    list.push(
      sol(3, questionsFr[3] || "", {
        ar: `ينشأ المنحنى $(C_{f^{-1}})$ انطلاقاً من $(C_f)$ بالتماثل المحوري بالنسبة للمنصف الأول ذي المعادلة $y = x$ في المعلم المتعامد الممنظم.`,
        fr: `La courbe $(C_{f^{-1}})$ se déduit de $(C_f)$ par symétrie orthogonale par rapport à la première bissectrice d'équation $y = x$ dans le repère orthonormé.`,
      }, 0.75, [
        [0.75, { ar: "التماثل بالنسبة لـ $y = x$ والإنشاء", fr: "Symétrie par rapport à $y = x$ et tracé" }],
      ])
    );
  }
  if (questionsFr.length >= 5) {
    keys.push(/suite|monotonie/i);
    list.push(
      sol(4, questionsFr[4] || "", {
        ar: `لكل $x \\in I$ لدينا $f(x) - x = x^2 - ${twoA + 1}x + ${cVal} = \\left(x - \\frac{${twoA + 1}}{2}\\right)^2 + \\frac{${4 * cVal - (twoA + 1) * (twoA + 1)}}{4} > 0$ (لأن $\\Delta = ${(twoA + 1) * (twoA + 1) - 4 * cVal} < 0$)، إذن $u_{n+1} - u_n = f(u_n) - u_n > 0$ فالمتتالية $(u_n)$ تزايدية قطعا وغير مكبورة ($\lim u_n = +\\infty$).`,
        fr: `Pour tout $x \\in I$, $f(x) - x = x^2 - ${twoA + 1}x + ${cVal} > 0$ ($\\Delta = ${(twoA + 1) * (twoA + 1) - 4 * cVal} < 0$), donc $u_{n+1} - u_n > 0$ : $(u_n)$ est strictement croissante et diverge vers $+\\infty$ (aucun point fixe réel).`,
      }, 1.0, [
        [0.5, { ar: "إشارة $f(x) - x$ والرتابة", fr: "Signe de $f(x) - x$ et monotonie" }],
        [0.5, { ar: "دراسة التقارب", fr: "Étude de la convergence" }],
      ])
    );
  }
  return keyed(keys, list);
}

// ---------------------------------------------------------------------------
// 9-ب. الاشتقاق ودراسة الدوال (2BAC_PC): g(x) = x - 2a√x + (a²+1) على [0, +∞[
// ---------------------------------------------------------------------------
export function buildDerivation2BacPcCorrection(
  questionsAr: string[],
  questionsFr: string[]
): QuestionSolution[] | null {
  const text = questionsFr.join(" ");
  const mG = text.match(/g\(x\)\s*=\s*x\s*-\s*(\d+)(?:√x|\\sqrt\{x\})\s*\+\s*(\d+)/);
  if (!mG) return null;
  const twoA = Number(mG[1]);
  const cVal = Number(mG[2]);
  const a = twoA / 2;
  if (!Number.isInteger(a) || cVal !== a * a + 1) return null;
  const a2 = a * a;
  const keys: Array<RegExp | null> = [/dérivabilité.*droite/i, /g'\(x\)/i, /branche infinie/i];
  const list: QuestionSolution[] = [
    sol(0, questionsFr[0] || "", {
      ar: `$\\lim_{x \\to 0^+} \\frac{g(x) - g(0)}{x} = \\lim_{x \\to 0^+} \\left(1 - \\frac{${twoA}}{\\sqrt{x}}\\right) = -\\infty$ : الدالة $g$ غير قابلة للاشتقاق على اليمين في $0$، والمنحنى $(C_g)$ يقبل في النقطة $(0; ${cVal})$ نصف مماس عمودي موجه نحو الأسفل.`,
      fr: `$\\lim_{x \\to 0^+} \\frac{g(x) - g(0)}{x} = \\lim_{x \\to 0^+} \\left(1 - \\frac{${twoA}}{\\sqrt{x}}\\right) = -\\infty$ : $g$ n'est pas dérivable à droite en $0$, et $(C_g)$ admet au point $(0; ${cVal})$ une demi-tangente verticale dirigée vers le bas.`,
    }, 1.5, [
      [0.75, { ar: "حساب نهاية معدل التغير في $0^+$", fr: "Limite du taux de variation en $0^+$" }],
      [0.75, { ar: "التأويل الهندسي (نصف مماس عمودي)", fr: "Demi-tangente verticale" }],
    ]),
    sol(1, questionsFr[1] || "", {
      ar: `لكل $x > 0$ : $g'(x) = 1 - \\frac{${a}}{\\sqrt{x}} = \\frac{\\sqrt{x} - ${a}}{\\sqrt{x}}$. تنعدم $g'(x)$ في $x_0 = ${a2}$ وتكون سالبة على $]0; ${a2}[$ وموجبة على $]${a2}; +\\infty[$؛ إذن $g$ تناقصية على $[0; ${a2}]$ وتزايدية على $[${a2}; +\\infty[$ وقيمتها الدنيا $g(${a2}) = 1$.`,
      fr: `Pour tout $x > 0$, $g'(x) = \\frac{\\sqrt{x} - ${a}}{\\sqrt{x}}$, nulle en $x_0 = ${a2}$ : $g$ décroît sur $[0; ${a2}]$ et croît sur $[${a2}; +\\infty[$, avec un minimum $g(${a2}) = 1$.`,
    }, 1.75, [
      [0.75, { ar: "حساب $g'(x)$ وإشارتها", fr: "Calcul et signe de $g'(x)$" }],
      [1.0, { ar: "جدول التغيرات والقيمة الدنيا $g(${a2}) = 1$", fr: "Tableau de variations et minimum" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: `$\\lim_{x \\to +\\infty} g(x) = +\\infty$ و $\\lim_{x \\to +\\infty} \\frac{g(x)}{x} = \\lim_{x \\to +\\infty} \\left(1 - \\frac{${twoA}}{\\sqrt{x}} + \\frac{${cVal}}{x}\\right) = 1$ و $\\lim_{x \\to +\\infty} (g(x) - x) = -\\infty$ : يقبل $(C_g)$ فرعاً شلجمياً اتجاهه المستقيم ذو المعادلة $y = x$ بجوار $+\\infty$.`,
      fr: `$\\lim_{x \\to +\\infty} g(x) = +\\infty$, $\\lim_{x \\to +\\infty} \\frac{g(x)}{x} = 1$ et $\\lim_{x \\to +\\infty} (g(x) - x) = -\\infty$ : $(C_g)$ admet une branche parabolique de direction la droite $y = x$ en $+\\infty$.`,
    }, 1.75, [
      [1.0, { ar: "دراسة الفرع الشلجمي اتجاه $y = x$", fr: "Branche parabolique de direction $y = x$" }],
      [0.75, { ar: "إنشاء المنحنى $(C_g)$", fr: "Construction de $(C_g)$" }],
    ]),
  ];
  if (questionsFr.length >= 4) {
    keys.push(/g\(x\)\s*=\s*m/i);
    list.push(
      sol(3, questionsFr[3] || "", {
        ar: `مبيانياً (مع $g(0) = ${cVal}$ والقيمة الدنيا $g(${a2}) = 1$): إذا كان $m < 1$ فلا يوجد حل؛ وإذا كان $m = 1$ أو $m > ${cVal}$ فللمعادلة $g(x) = m$ حل وحيد؛ وإذا كان $1 < m \\le ${cVal}$ فللمعادلة حلان مختلفان.`,
        fr: `Graphiquement ($g(0) = ${cVal}$, minimum $g(${a2}) = 1$) : $0$ solution si $m < 1$ ; $1$ solution si $m = 1$ ou $m > ${cVal}$ ; $2$ solutions distinctes si $1 < m \\le ${cVal}$.`,
      }, 1.0, [
        [1.0, { ar: "المناقشة المبيانية الكاملة حسب $m$", fr: "Discussion graphique complète selon $m$" }],
      ])
    );
  }
  return keyed(keys, list);
}

// ---------------------------------------------------------------------------
// 9. مسافة نقطة عن مستوى ومسقطها العمودي (Terminale Spécialité — AEFE)
//    (P) : 2x − y + 2z − 5 = 0 و A(1; 3; −2)
// ---------------------------------------------------------------------------
const KEYS_PLANE = [/vecteur normal|distance/i, /paramétrique/i, /projeté/i];

export function buildPlaneDistanceCorrection(questionsAr: string[], questionsFr: string[]): QuestionSolution[] | null {
  if (!/2x - y \+ 2z - 5 = 0/.test(questionsFr[0] || "") || !/A\(1; 3; -2\)/.test(questionsFr[0] || "")) return null;
  return keyed(KEYS_PLANE, [
    sol(0, questionsFr[0] || "", {
      ar: "$\\vec{n}(2, -1, 2)$ منظمية على $(P)$.\n$d(A, (P)) = \\frac{|2 \\times 1 - 3 + 2 \\times (-2) - 5|}{\\sqrt{4 + 1 + 4}} = \\frac{10}{3}$.",
      fr: "$\\vec{n}(2, -1, 2)$ est normal à $(P)$.\n$d(A, (P)) = \\frac{|2 \\times 1 - 3 + 2 \\times (-2) - 5|}{\\sqrt{4 + 1 + 4}} = \\frac{10}{3}$.",
    }, 1, [
      [0.25, { ar: "المتجهة المنظمية", fr: "Vecteur normal" }],
      [0.75, { ar: "صيغة المسافة وحسابها", fr: "Formule et calcul de la distance" }],
    ]),
    sol(1, questionsFr[1] || "", {
      ar: "$(d) : \\begin{cases} x = 1 + 2t \\\\ y = 3 - t \\\\ z = -2 + 2t \\end{cases} (t \\in \\mathbb{R})$ لأن $\\vec{n}$ موجهة لـ $(d)$ و $A \\in (d)$.",
      fr: "$(d) : x = 1 + 2t,\\; y = 3 - t,\\; z = -2 + 2t \\; (t \\in \\mathbb{R})$, car $\\vec{n}$ dirige $(d)$ et $A \\in (d)$.",
    }, 0.75, [
      [0.25, { ar: "متجهة موجهة", fr: "Vecteur directeur" }],
      [0.5, { ar: "التمثيل البارامتري", fr: "Représentation paramétrique" }],
    ]),
    sol(2, questionsFr[2] || "", {
      ar: "بالتعويض في معادلة $(P)$: $2(1 + 2t) - (3 - t) + 2(-2 + 2t) - 5 = 9t - 10 = 0$ أي $t = \\frac{10}{9}$.\nإذن $H\\left(\\frac{29}{9}, \\frac{17}{9}, \\frac{2}{9}\\right)$ (تحقق: $AH = \\frac{10}{9}\\|\\vec{n}\\| = \\frac{10}{3}$).",
      fr: "En reportant dans $(P)$ : $9t - 10 = 0$, soit $t = \\frac{10}{9}$.\nDonc $H\\left(\\frac{29}{9}, \\frac{17}{9}, \\frac{2}{9}\\right)$ (contrôle : $AH = \\frac{10}{9}\\|\\vec{n}\\| = \\frac{10}{3}$).",
    }, 1, [
      [0.5, { ar: "حل المعادلة في $t$", fr: "Résolution en $t$" }],
      [0.5, { ar: "إحداثيات $H$", fr: "Coordonnées de $H$" }],
    ]),
  ]);
}

// ---------------------------------------------------------------------------
// 10. التمارين المخصصة (dedicatedExercises.ts): مطابقة كل سؤال مطبوع بعنصر إجابته
// ---------------------------------------------------------------------------
export function buildDedicatedCorrection(
  lessonFr: string,
  hours: string | undefined,
  model: string,
  questionsFr: string[]
): QuestionSolution[] | null {
  if (questionsFr.length === 0) return null;
  for (const candidateModel of [model, model === "B" || model === "D" ? "A" : "B"]) {
    const ded = getDedicatedExercise(lessonFr, candidateModel, { hours, seed: 0 });
    if (!ded) continue;
    const used = new Set<number>();
    const out: QuestionSolution[] = [];
    let allMatched = true;
    for (let i = 0; i < questionsFr.length; i++) {
      const j = ded.questions.findIndex((dq, idx) => !used.has(idx) && dq.q.fr === questionsFr[i]);
      if (j < 0) {
        allMatched = false;
        break;
      }
      used.add(j);
      const dq = ded.questions[j];
      const total = dq.c.reduce((a, [p]) => a + p, 0);
      out.push(sol(i, questionsFr[i], dq.s, total, dq.c));
    }
    if (allMatched) return out;
  }
  return null;
}

// ---------------------------------------------------------------------------
// مواءمة سلم التنقيط المفصل مع النقطة المخصصة فعلياً للسؤال في ورقة الفرض
// ---------------------------------------------------------------------------
function formatPts(n: number): string {
  return n.toFixed(2);
}

/**
 * يعيد توزيع تفصيل سلم التنقيط (بمضاعفات 0.25 ن) بحيث يساوي مجموعه النقطة الفعلية للسؤال.
 */
export function rescaleBreakdown(lines: string[], newTotal: number): string[] {
  const parsed = lines.map((l) => {
    const m = l.match(/^\s*(\d+(?:\.\d+)?)\s*(ن|pt|pts)\s*:\s*(.*)$/);
    return m ? { pts: Number(m[1]), unit: m[2], label: m[3] } : null;
  });
  if (parsed.length === 0 || parsed.some((p) => !p)) return lines;
  const items = parsed as Array<{ pts: number; unit: string; label: string }>;
  const unit = items[0].unit;
  const step = 0.25;
  const steps = Math.round(newTotal / step);
  if (Math.abs(steps * step - newTotal) > 1e-9 || steps < items.length) {
    return [`${formatPts(newTotal)} ${unit} : ${items.map((i) => i.label).join(" + ")}`];
  }
  const oldTotal = items.reduce((s, i) => s + i.pts, 0) || 1;
  const alloc = items.map((i) => Math.max(1, Math.floor(((i.pts / oldTotal) * steps))));
  let diff = steps - alloc.reduce((a, b) => a + b, 0);
  // توزيع الباقي على البنود الأكبر وزناً أولاً
  const order = items.map((_, idx) => idx).sort((a, b) => items[b].pts - items[a].pts);
  let guard = 0;
  while (diff !== 0 && guard++ < 1000) {
    for (const idx of order) {
      if (diff === 0) break;
      if (diff > 0) {
        alloc[idx]++;
        diff--;
      } else if (alloc[idx] > 1) {
        alloc[idx]--;
        diff++;
      }
    }
  }
  return items.map((i, idx) => `${formatPts(alloc[idx] * step)} ${unit} : ${i.label}`);
}
