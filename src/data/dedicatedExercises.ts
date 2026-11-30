/**
 * تمارين مخصصة للدروس التي كان المولد العام يعطيها تمريناً من درس آخر
 * (مثل: «الدوال الأصلية» ← معادلات تفاضلية وتكامل، «الدوران» ← الجداء السلمي، «الحسابيات في Z» ← المنطق).
 *
 * كل تمرين:
 * - مطابق لمحتوى الدرس وحده ولا يستعمل مفاهيم لم تُدرَّس بعد في نفس المسلك؛
 * - له صيغتان عدديتان متكافئتان (النموذجان A/C والنموذجان B/D) تم التحقق من نتائجهما؛
 * - مرفق بعناصر إجابة وسلم تنقيط مفصل لكل سؤال (يُعاد توزيعه آلياً على نقطة السؤال الفعلية).
 */

type Lang = { ar: string; fr: string };
type Criterion = [number, Lang];

export interface DedicatedQuestion {
  q: Lang;
  /** عناصر الإجابة */
  s: Lang;
  /** معايير سلم التنقيط (تُعاد موازنتها على نقطة السؤال) */
  c: Criterion[];
}

export interface DedicatedExercise {
  id: string;
  questions: DedicatedQuestion[];
}

interface DedicatedSpec {
  id: string;
  /** يطابق عنوان الدرس بالفرنسية */
  match: RegExp;
  /** يستثني عناوين قريبة لا يخصها هذا التمرين */
  exclude?: RegExp;
  build: (v: 0 | 1) => DedicatedQuestion[];
}

const L = (ar: string, fr: string): Lang => ({ ar, fr });
const C = (pts: number, ar: string, fr: string): Criterion => [pts, { ar, fr }];

// ---------------------------------------------------------------------------
// 1. الدوال الأصلية (الثانية باكالوريا — قبل الحساب التكاملي والمعادلات التفاضلية)
// ---------------------------------------------------------------------------
const primitives: DedicatedSpec = {
  id: "PRIMITIVES",
  match: /^fonctions primitives/i,
  exclude: /différentielle/i,
  build: (v) => {
    const k = v === 0 ? 1 : 2;
    const p = v === 0 ? 2 : 3;
    return [
      {
        q: L(
          `حدد الدوال الأصلية على $\\mathbb{R}$ للدالة $f(x) = 3x^2 - ${2 * k}x + 1$.`,
          `Déterminer les primitives sur $\\mathbb{R}$ de la fonction $f(x) = 3x^2 - ${2 * k}x + 1$.`
        ),
        s: L(
          `$f$ متصلة على $\\mathbb{R}$، ودوالها الأصلية هي $F(x) = x^3 - ${k === 1 ? "" : k}x^2 + x + c$ مع $c \\in \\mathbb{R}$.`,
          `$f$ est continue sur $\\mathbb{R}$ ; ses primitives sont $F(x) = x^3 - ${k === 1 ? "" : k}x^2 + x + c$, $c \\in \\mathbb{R}$.`
        ),
        c: [C(0.5, "الدوال الأصلية للدوال الحدودية", "Primitives des monômes"), C(0.25, "ذكر الثابتة $c$", "Constante $c$")],
      },
      {
        q: L(
          `حدد الدالة الأصلية $G$ على $\\mathbb{R}$ للدالة $g(x) = \\frac{2x}{(x^2 + ${k})^2}$ التي تنعدم في $0$.`,
          `Déterminer la primitive $G$ sur $\\mathbb{R}$ de $g(x) = \\frac{2x}{(x^2 + ${k})^2}$ qui s'annule en $0$.`
        ),
        s: L(
          `$g = \\frac{u'}{u^2}$ مع $u(x) = x^2 + ${k} > 0$، إذن $G(x) = -\\frac{1}{x^2 + ${k}} + c$.\n$G(0) = 0 \\iff c = \\frac{1}{${k}}$، ومنه $G(x) = \\frac{1}{${k}} - \\frac{1}{x^2 + ${k}}$.`,
          `$g = \\frac{u'}{u^2}$ avec $u(x) = x^2 + ${k} > 0$, donc $G(x) = -\\frac{1}{x^2 + ${k}} + c$.\n$G(0) = 0 \\iff c = \\frac{1}{${k}}$, d'où $G(x) = \\frac{1}{${k}} - \\frac{1}{x^2 + ${k}}$.`
        ),
        c: [C(0.5, "التعرف على الشكل $u'/u^2$", "Reconnaître $u'/u^2$"), C(0.5, "تحديد الثابتة بالشرط", "Constante par la condition")],
      },
      {
        q: L(
          `حدد دالة أصلية على $\\mathbb{R}$ للدالة $h(x) = (2x + 1)\\sqrt{x^2 + x + ${k}}$.`,
          `Déterminer une primitive sur $\\mathbb{R}$ de $h(x) = (2x + 1)\\sqrt{x^2 + x + ${k}}$.`
        ),
        s: L(
          `$u(x) = x^2 + x + ${k} > 0$ (مميزه $1 - ${4 * k} < 0$) و $h = u'\\sqrt{u} = u' u^{\\frac{1}{2}}$.\nإذن $H(x) = \\frac{2}{3}(x^2 + x + ${k})\\sqrt{x^2 + x + ${k}}$.`,
          `$u(x) = x^2 + x + ${k} > 0$ (discriminant $1 - ${4 * k} < 0$) et $h = u' u^{\\frac{1}{2}}$.\nDonc $H(x) = \\frac{2}{3}(x^2 + x + ${k})\\sqrt{x^2 + x + ${k}}$.`
        ),
        c: [C(0.25, "إثبات أن $u > 0$", "Justifier $u > 0$"), C(0.75, "تطبيق صيغة $u'u^r$", "Formule $u'u^r$")],
      },
      {
        q: L(
          `حدد دالة أصلية على $\\mathbb{R}$ للدالة $\\varphi(x) = \\cos(x)\\sin^{${p}}(x)$، ثم الدالة الأصلية التي تأخذ القيمة $1$ في $\\frac{\\pi}{2}$.`,
          `Déterminer une primitive sur $\\mathbb{R}$ de $\\varphi(x) = \\cos(x)\\sin^{${p}}(x)$, puis celle qui vaut $1$ en $\\frac{\\pi}{2}$.`
        ),
        s: L(
          `$\\varphi = u' u^{${p}}$ مع $u = \\sin$، إذن $\\Phi(x) = \\frac{\\sin^{${p + 1}}(x)}{${p + 1}} + c$.\n$\\Phi(\\frac{\\pi}{2}) = \\frac{1}{${p + 1}} + c = 1 \\iff c = \\frac{${p}}{${p + 1}}$.`,
          `$\\varphi = u' u^{${p}}$ avec $u = \\sin$, donc $\\Phi(x) = \\frac{\\sin^{${p + 1}}(x)}{${p + 1}} + c$.\n$\\Phi(\\frac{\\pi}{2}) = 1 \\iff c = \\frac{${p}}{${p + 1}}$.`
        ),
        c: [C(0.5, "الشكل $u'u^n$", "Forme $u'u^n$"), C(0.5, "الدالة الأصلية بالشرط", "Primitive avec condition")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 2. الدوال الأصلية والمعادلات التفاضلية (الثانية باكالوريا علوم رياضية — بدون تكامل)
// ---------------------------------------------------------------------------
const primitivesAndOde: DedicatedSpec = {
  id: "PRIMITIVES_ODE",
  match: /^fonctions primitives et équations différentielles/i,
  build: (v) => {
    const base = primitives.build(v);
    const ode = differentialEquations.build(v);
    return [base[1], base[2], ode[0], ode[2]];
  },
};

// ---------------------------------------------------------------------------
// 3. المعادلات التفاضلية (الثانية باكالوريا — بدون تكامل)
// ---------------------------------------------------------------------------
const differentialEquations: DedicatedSpec = {
  id: "ODE",
  match: /^équations différentielles/i,
  build: (v) => {
    const a = v === 0 ? 2 : 3;
    const b = v === 0 ? 4 : 6;
    const eq = b / a;
    const r = v === 0 ? 1 : 2;
    const rs = r === 1 ? "" : `${r}`;
    return [
      {
        q: L(
          `حل في $\\mathbb{R}$ المعادلة التفاضلية $(E_1) : y' + ${a}y = ${b}$.`,
          `Résoudre dans $\\mathbb{R}$ l'équation différentielle $(E_1) : y' + ${a}y = ${b}$.`
        ),
        s: L(
          `$(E_1) \\iff y' = -${a}y + ${b}$، حلولها $y(x) = \\alpha e^{-${a}x} + ${eq}$ مع $\\alpha \\in \\mathbb{R}$.`,
          `$(E_1) \\iff y' = -${a}y + ${b}$ ; solutions $y(x) = \\alpha e^{-${a}x} + ${eq}$, $\\alpha \\in \\mathbb{R}$.`
        ),
        c: [C(0.5, "كتابة المعادلة على الشكل $y' = ay + b$", "Forme $y' = ay + b$"), C(0.5, "الحل العام", "Solution générale")],
      },
      {
        q: L(
          `حدد الحل $f$ للمعادلة $(E_1)$ الذي يحقق $f(0) = ${eq + 1}$، ثم أحسب $\\lim_{x \\to +\\infty} f(x)$.`,
          `Déterminer la solution $f$ de $(E_1)$ vérifiant $f(0) = ${eq + 1}$, puis calculer $\\lim_{x \\to +\\infty} f(x)$.`
        ),
        s: L(
          `$f(0) = \\alpha + ${eq} = ${eq + 1}$ إذن $\\alpha = 1$ و $f(x) = e^{-${a}x} + ${eq}$.\n$\\lim_{x \\to +\\infty} e^{-${a}x} = 0$ إذن $\\lim_{x \\to +\\infty} f(x) = ${eq}$.`,
          `$f(0) = \\alpha + ${eq} = ${eq + 1}$ donc $\\alpha = 1$ et $f(x) = e^{-${a}x} + ${eq}$.\n$\\lim_{x \\to +\\infty} f(x) = ${eq}$.`
        ),
        c: [C(0.5, "تحديد الثابتة", "Calcul de la constante"), C(0.25, "حساب النهاية", "Limite")],
      },
      {
        q: L(
          `حل في $\\mathbb{R}$ المعادلة التفاضلية $(E_2) : y'' - ${2 * r}y' + ${r === 1 ? "" : r * r}y = 0$.`,
          `Résoudre dans $\\mathbb{R}$ l'équation différentielle $(E_2) : y'' - ${2 * r}y' + ${r === 1 ? "" : r * r}y = 0$.`
        ),
        s: L(
          `المعادلة المميزة $t^2 - ${2 * r}t + ${r * r} = (t - ${r})^2 = 0$ لها جذر مزدوج $t = ${r}$.\nالحل العام: $y(x) = (\\alpha x + \\beta)e^{${rs}x}$ مع $\\alpha, \\beta \\in \\mathbb{R}$.`,
          `Équation caractéristique $t^2 - ${2 * r}t + ${r * r} = (t - ${r})^2 = 0$ : racine double $t = ${r}$.\nSolution générale : $y(x) = (\\alpha x + \\beta)e^{${rs}x}$, $\\alpha, \\beta \\in \\mathbb{R}$.`
        ),
        c: [C(0.5, "المعادلة المميزة وجذرها", "Équation caractéristique"), C(0.5, "الحل العام", "Solution générale")],
      },
      {
        q: L(
          `حدد الحل $h$ للمعادلة $(E_2)$ الذي يحقق $h(0) = 1$ و $h'(0) = 0$.`,
          `Déterminer la solution $h$ de $(E_2)$ vérifiant $h(0) = 1$ et $h'(0) = 0$.`
        ),
        s: L(
          `$h(0) = \\beta = 1$ و $h'(x) = (\\alpha + ${r}(\\alpha x + \\beta))e^{${rs}x}$ إذن $h'(0) = \\alpha + ${r} = 0$.\n$h(x) = (1 - ${rs}x)e^{${rs}x}$.`,
          `$h(0) = \\beta = 1$ et $h'(0) = \\alpha + ${r} = 0$, d'où $h(x) = (1 - ${rs}x)e^{${rs}x}$.`
        ),
        c: [C(0.5, "توظيف الشرطين البدئيين", "Conditions initiales"), C(0.25, "الحل الخاص", "Solution particulière")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 4. الحساب التكاملي (الثانية باكالوريا — بعد الدوال الأسية واللوغاريتمية)
// ---------------------------------------------------------------------------
const integralCalculus: DedicatedSpec = {
  id: "INTEGRAL",
  match: /^calcul intégral/i,
  build: (v) => {
    const r = v === 0 ? 1 : 2;
    return [
      {
        q: L(
          `أحسب التكامل $I = \\int_0^1 (3x^2 + ${2 * r}x)\\,dx$.`,
          `Calculer l'intégrale $I = \\int_0^1 (3x^2 + ${2 * r}x)\\,dx$.`
        ),
        s: L(
          `$I = \\left[x^3 + ${r === 1 ? "" : r}x^2\\right]_0^1 = 1 + ${r} = ${1 + r}$.`,
          `$I = \\left[x^3 + ${r === 1 ? "" : r}x^2\\right]_0^1 = ${1 + r}$.`
        ),
        c: [C(0.5, "الدالة الأصلية", "Primitive"), C(0.25, "التعويض بالمحدين", "Calcul aux bornes")],
      },
      {
        q: L(
          `باستعمال المكاملة بالأجزاء، أحسب $J = \\int_0^1 (x + ${r})e^{-x}\\,dx$.`,
          `À l'aide d'une intégration par parties, calculer $J = \\int_0^1 (x + ${r})e^{-x}\\,dx$.`
        ),
        s: L(
          `نضع $u(x) = x + ${r}$ و $v'(x) = e^{-x}$، إذن $u'(x) = 1$ و $v(x) = -e^{-x}$.\n$J = \\left[-(x + ${r})e^{-x}\\right]_0^1 + \\int_0^1 e^{-x}dx = ${r} - \\frac{${r + 1}}{e} + 1 - \\frac{1}{e} = ${r + 1} - \\frac{${r + 2}}{e}$.`,
          `Intégration par parties (IPP) avec $u(x) = x + ${r}$, $v'(x) = e^{-x}$ : $J = \\left[-(x + ${r})e^{-x}\\right]_0^1 + \\int_0^1 e^{-x}dx = ${r + 1} - \\frac{${r + 2}}{e}$.`
        ),
        c: [C(0.5, "وضع عناصر المكاملة بالأجزاء", "Mise en place de l'IPP"), C(0.75, "حساب $J$", "Calcul de $J$")],
      },
      {
        q: L(
          `أحسب التكامل $K = \\int_1^{e} \\frac{\\ln x}{x}\\,dx$.`,
          `Calculer l'intégrale $K = \\int_1^{e} \\frac{\\ln x}{x}\\,dx$.`
        ),
        s: L(
          `$\\frac{\\ln x}{x} = u'u$ مع $u = \\ln$، إذن $K = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^e = \\frac{1}{2}$.`,
          `$\\frac{\\ln x}{x} = u'u$ avec $u = \\ln$ : $K = \\left[\\frac{(\\ln x)^2}{2}\\right]_1^e = \\frac{1}{2}$.`
        ),
        c: [C(0.5, "التعرف على الشكل $u'u$", "Forme $u'u$"), C(0.25, "النتيجة", "Résultat")],
      },
      {
        q: L(
          `نعتبر الدالة $f(x) = (x + ${r})e^{-x}$. أحسب بـ $\\text{cm}^2$ مساحة الحيز المحصور بين منحنى $f$ ومحور الأفاصيل والمستقيمين $x = 0$ و $x = 1$ (مع $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$).`,
          `Soit $f(x) = (x + ${r})e^{-x}$. Calculer en $\\text{cm}^2$ l'aire du domaine limité par la courbe de $f$, l'axe des abscisses et les droites $x = 0$ et $x = 1$ (unité : $2\\text{ cm}$).`
        ),
        s: L(
          `$f(x) > 0$ على $[0, 1]$، إذن المساحة $\\mathcal{A} = J \\times 4\\,\\text{cm}^2 = \\left(${4 * (r + 1)} - \\frac{${4 * (r + 2)}}{e}\\right)\\text{cm}^2$.`,
          `$f > 0$ sur $[0, 1]$, donc $\\mathcal{A} = J \\times 4\\,\\text{cm}^2 = \\left(${4 * (r + 1)} - \\frac{${4 * (r + 2)}}{e}\\right)\\text{cm}^2$.`
        ),
        c: [C(0.25, "إشارة $f$", "Signe de $f$"), C(0.5, "المساحة بوحدة $\\text{cm}^2$", "Aire en $\\text{cm}^2$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 5. الدوران في المستوى (الأولى باكالوريا)
// ---------------------------------------------------------------------------
const rotation: DedicatedSpec = {
  id: "ROTATION",
  match: /^la rotation dans le plan/i,
  build: (v) => {
    const direct = v === 0;
    const ang = direct ? "\\frac{\\pi}{2}" : "-\\frac{\\pi}{2}";
    const imgs = direct ? ["B", "C", "D", "A"] : ["D", "A", "B", "C"];
    const midJ = direct ? "[BC]" : "[DA]";
    return [
      {
        q: L(
          `ليكن $ABC$ مثلثاً متساوي الأضلاع مباشراً، و $R_1$ الدوران الذي مركزه $A$ وزاويته $${direct ? "\\frac{\\pi}{3}" : "-\\frac{\\pi}{3}"}$. حدد $${direct ? "R_1(B)" : "R_1(C)"}$ مع التعليل.`,
          `Soit $ABC$ un triangle équilatéral direct et $R_1$ la rotation de centre $A$ et d'angle $${direct ? "\\frac{\\pi}{3}" : "-\\frac{\\pi}{3}"}$. Déterminer $${direct ? "R_1(B)" : "R_1(C)"}$ en justifiant.`
        ),
        s: L(
          direct
            ? `$AB = AC$ و $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\frac{\\pi}{3}\\,[2\\pi]$، إذن $R_1(B) = C$.`
            : `$AC = AB$ و $(\\overrightarrow{AC}, \\overrightarrow{AB}) \\equiv -\\frac{\\pi}{3}\\,[2\\pi]$، إذن $R_1(C) = B$.`,
          direct
            ? `$AB = AC$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\frac{\\pi}{3}\\,[2\\pi]$, donc $R_1(B) = C$.`
            : `$AC = AB$ et $(\\overrightarrow{AC}, \\overrightarrow{AB}) \\equiv -\\frac{\\pi}{3}\\,[2\\pi]$, donc $R_1(C) = B$.`
        ),
        c: [C(0.5, "تساوي المسافتين", "Égalité des distances"), C(0.5, "قياس الزاوية الموجهة", "Mesure de l'angle orienté")],
      },
      {
        q: L(
          `ليكن $ABCD$ مربعاً مباشراً مركزه $O$، و $R$ الدوران الذي مركزه $O$ وزاويته $${ang}$. حدد صور النقط $A$ و $B$ و $C$ و $D$ بالدوران $R$.`,
          `Soit $ABCD$ un carré direct de centre $O$ et $R$ la rotation de centre $O$ et d'angle $${ang}$. Déterminer les images de $A$, $B$, $C$ et $D$ par $R$.`
        ),
        s: L(
          `$OA = OB = OC = OD$ وقطرا المربع متعامدان، إذن $R(A) = ${imgs[0]}$ ، $R(B) = ${imgs[1]}$ ، $R(C) = ${imgs[2]}$ ، $R(D) = ${imgs[3]}$.`,
          `$OA = OB = OC = OD$ et les diagonales sont perpendiculaires : $R(A) = ${imgs[0]}$, $R(B) = ${imgs[1]}$, $R(C) = ${imgs[2]}$, $R(D) = ${imgs[3]}$.`
        ),
        c: [C(0.5, "التعليل (المسافات والزوايا)", "Justification"), C(0.5, "الصور الأربع", "Les quatre images")],
      },
      {
        q: L(
          `استنتج صورة القطعة $[AC]$ بالدوران $R$، ثم بين أن $AC = BD$ وأن $(AC) \\perp (BD)$.`,
          `En déduire l'image du segment $[AC]$ par $R$, puis montrer que $AC = BD$ et $(AC) \\perp (BD)$.`
        ),
        s: L(
          `$R([AC]) = [${imgs[0]}${imgs[2]}]$. الدوران يحافظ على المسافات، إذن $AC = BD$، وزاويته $${ang}$ إذن $(AC) \\perp (BD)$.`,
          `$R([AC]) = [${imgs[0]}${imgs[2]}]$. La rotation conserve les distances, donc $AC = BD$ ; son angle est $${ang}$, donc $(AC) \\perp (BD)$.`
        ),
        c: [C(0.5, "صورة القطعة", "Image du segment"), C(0.5, "الاستنتاج", "Conclusion")],
      },
      {
        q: L(
          `لتكن $I$ منتصف $[AB]$ و $J = R(I)$. بين أن $J$ منتصف $${midJ}$ وأن المثلث $OIJ$ قائم الزاوية ومتساوي الساقين في $O$.`,
          `Soit $I$ le milieu de $[AB]$ et $J = R(I)$. Montrer que $J$ est le milieu de $${midJ}$ et que le triangle $OIJ$ est rectangle isocèle en $O$.`
        ),
        s: L(
          `الدوران يحافظ على المنتصف: $R(A) = ${imgs[0]}$ و $R(B) = ${imgs[1]}$ إذن $J$ منتصف $${midJ}$.\n$OI = OJ$ و $(\\overrightarrow{OI}, \\overrightarrow{OJ}) \\equiv ${ang}\\,[2\\pi]$، إذن $OIJ$ قائم الزاوية ومتساوي الساقين في $O$.`,
          `La rotation conserve le milieu : $J$ est le milieu de $${midJ}$.\n$OI = OJ$ et $(\\overrightarrow{OI}, \\overrightarrow{OJ}) \\equiv ${ang}\\,[2\\pi]$ : $OIJ$ est rectangle isocèle en $O$.`
        ),
        c: [C(0.5, "الحفاظ على المنتصف", "Conservation du milieu"), C(0.5, "طبيعة المثلث", "Nature du triangle")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 6. الحسابيات في Z (الأولى باكالوريا علوم رياضية)
// ---------------------------------------------------------------------------
const arithmeticZ1: DedicatedSpec = {
  id: "ARITH_Z_1BAC",
  match: /^arithmétique dans z/i,
  build: (v) => {
    const P = v === 0
      ? { base: 2, mod: 7, per: 3, rest: 2, a: 3, b: 2, m: 7, inv: 5, x: 3, k: 3, c: 1, n0: 2 }
      : { base: 3, mod: 7, per: 6, rest: 4, a: 4, b: 3, m: 9, inv: 7, x: 3, k: 2, c: 1, n0: 3 };
    const q = Math.floor(2026 / P.per), rr = 2026 % P.per;
    const gcdA = v === 0 ? "n + 3" : "n + 2";
    const gcdB = v === 0 ? "2n + 1" : "3n + 1";
    const comb = v === 0 ? "2(n + 3) - (2n + 1) = 5" : "3(n + 2) - (3n + 1) = 5";
    return [
      {
        q: L(
          `بين أنه لكل $n \\in \\mathbb{Z}$ العدد $n^3 - n$ يقبل القسمة على $6$.`,
          `Montrer que pour tout $n \\in \\mathbb{Z}$, l'entier $n^3 - n$ est divisible par $6$.`
        ),
        s: L(
          `$n^3 - n = (n - 1)n(n + 1)$ جداء ثلاثة أعداد صحيحة متتابعة، فهو يقبل القسمة على $2$ وعلى $3$، وبما أن $2 \\wedge 3 = 1$ فهو يقبل القسمة على $6$.`,
          `$n^3 - n = (n - 1)n(n + 1)$ est le produit de trois entiers consécutifs : divisible par $2$ et par $3$, premiers entre eux, donc par $6$.`
        ),
        c: [C(0.5, "التعميل", "Factorisation"), C(0.5, "التعليل بالقسمة على 2 و 3", "Divisibilité par 2 et 3")],
      },
      {
        q: L(
          `حدد باقي القسمة الأقليدية للعدد $${P.base}^{2026}$ على $${P.mod}$.`,
          `Déterminer le reste de la division euclidienne de $${P.base}^{2026}$ par $${P.mod}$.`
        ),
        s: L(
          `$${P.base}^{${P.per}} \\equiv 1\\,[${P.mod}]$ و $2026 = ${P.per} \\times ${q} + ${rr}$، إذن $${P.base}^{2026} \\equiv ${P.base}^{${rr}} \\equiv ${P.rest}\\,[${P.mod}]$. الباقي هو $${P.rest}$.`,
          `$${P.base}^{${P.per}} \\equiv 1\\,[${P.mod}]$ et $2026 = ${P.per} \\times ${q} + ${rr}$, donc $${P.base}^{2026} \\equiv ${P.rest}\\,[${P.mod}]$ : le reste est $${P.rest}$.`
        ),
        c: [C(0.5, "إيجاد الدورية", "Période des restes"), C(0.5, "الاستنتاج", "Conclusion")],
      },
      {
        q: L(
          `حل في $\\mathbb{Z}$ الموافقة $${P.a}x \\equiv ${P.b}\\,[${P.m}]$.`,
          `Résoudre dans $\\mathbb{Z}$ la congruence $${P.a}x \\equiv ${P.b}\\,[${P.m}]$.`
        ),
        s: L(
          `$${P.a} \\times ${P.inv} = ${P.a * P.inv} \\equiv 1\\,[${P.m}]$، بضرب الطرفين في $${P.inv}$: $x \\equiv ${P.b * P.inv} \\equiv ${P.x}\\,[${P.m}]$.\nمجموعة الحلول: $\\{${P.x} + ${P.m}k \\mid k \\in \\mathbb{Z}\\}$.`,
          `$${P.a} \\times ${P.inv} \\equiv 1\\,[${P.m}]$ ; en multipliant par $${P.inv}$ : $x \\equiv ${P.x}\\,[${P.m}]$, soit $\\mathcal{S} = \\{${P.x} + ${P.m}k \\mid k \\in \\mathbb{Z}\\}$.`
        ),
        c: [C(0.5, "إيجاد مقلوب المعامل", "Inverse modulo"), C(0.5, "مجموعة الحلول", "Ensemble des solutions")],
      },
      {
        q: L(
          `ليكن $n \\in \\mathbb{N}$ و $d = PGCD(${gcdA}, ${gcdB})$. بين أن $d \\in \\{1, 5\\}$، ثم حدد قيم $n$ التي يكون من أجلها $d = 5$.`,
          `Soit $n \\in \\mathbb{N}$ et $d = \\text{PGCD}(${gcdA}, ${gcdB})$. Montrer que $d \\in \\{1, 5\\}$, puis déterminer les $n$ pour lesquels $d = 5$.`
        ),
        s: L(
          `$d$ يقسم $${comb}$، إذن $d \\in \\{1, 5\\}$.\n$d = 5 \\iff 5 \\mid ${gcdA} \\iff n \\equiv ${P.n0}\\,[5]$ (وعندها $5 \\mid ${gcdB}$ أيضاً).`,
          `$d$ divise $${comb}$, donc $d \\in \\{1, 5\\}$.\n$d = 5 \\iff n \\equiv ${P.n0}\\,[5]$ (alors $5$ divise aussi $${gcdB}$).`
        ),
        c: [C(0.5, "تركيبة خطية", "Combinaison linéaire"), C(0.5, "شرط $d = 5$", "Condition $d = 5$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 7. الحسابيات في Z (الثانية باكالوريا علوم رياضية: بوزو، غوص، فيرما)
// ---------------------------------------------------------------------------
const arithmeticZ2: DedicatedSpec = {
  id: "ARITH_Z_2BAC",
  match: /^arithmétique dans z/i,
  build: (v) => {
    const P = v === 0
      ? { a: 13, b: 7, x0: 6, y0: 11, p: 7, base: 2, mod: 13, per: 12, rest: 10 }
      : { a: 11, b: 8, x0: 3, y0: 4, p: 11, base: 3, mod: 11, per: 5, rest: 3 };
    const q = Math.floor(2026 / P.per), rr = 2026 % P.per;
    return [
      {
        q: L(
          `حل في $\\mathbb{Z}^2$ المعادلة $(E) : ${P.a}x - ${P.b}y = 1$.`,
          `Résoudre dans $\\mathbb{Z}^2$ l'équation $(E) : ${P.a}x - ${P.b}y = 1$.`
        ),
        s: L(
          `$${P.a} \\wedge ${P.b} = 1$، و $(${P.x0}, ${P.y0})$ حل خاص لأن $${P.a * P.x0} - ${P.b * P.y0} = 1$.\nبالطرح: $${P.a}(x - ${P.x0}) = ${P.b}(y - ${P.y0})$، وحسب مبرهنة غوص $${P.b} \\mid x - ${P.x0}$.\n$S = \\{(${P.x0} + ${P.b}k,\\; ${P.y0} + ${P.a}k) \\mid k \\in \\mathbb{Z}\\}$.`,
          `$(${P.x0}, ${P.y0})$ est solution particulière ; par soustraction et le théorème de Gauss : $\\mathcal{S} = \\{(${P.x0} + ${P.b}k,\\; ${P.y0} + ${P.a}k) \\mid k \\in \\mathbb{Z}\\}$.`
        ),
        c: [C(0.5, "الحل الخاص", "Solution particulière"), C(0.5, "مبرهنة غوص", "Théorème de Gauss"), C(0.25, "مجموعة الحلول", "Ensemble des solutions")],
      },
      {
        q: L(
          `بين أنه لكل $n \\in \\mathbb{Z}$: $n^{${P.p}} \\equiv n\\,[${P.p}]$.`,
          `Montrer que pour tout $n \\in \\mathbb{Z}$ : $n^{${P.p}} \\equiv n\\,[${P.p}]$.`
        ),
        s: L(
          `$${P.p}$ عدد أولي. إذا كان $${P.p} \\mid n$ فالخاصية بديهية؛ وإلا فحسب مبرهنة فيرما $n^{${P.p - 1}} \\equiv 1\\,[${P.p}]$، وبالضرب في $n$ نحصل على $n^{${P.p}} \\equiv n\\,[${P.p}]$.`,
          `$${P.p}$ est premier. Si $${P.p} \\mid n$ c'est immédiat ; sinon, par Fermat, $n^{${P.p - 1}} \\equiv 1\\,[${P.p}]$ et on multiplie par $n$.`
        ),
        c: [C(0.5, "فصل الحالتين", "Disjonction des cas"), C(0.5, "مبرهنة فيرما", "Petit théorème de Fermat")],
      },
      {
        q: L(
          `حدد باقي القسمة الأقليدية للعدد $${P.base}^{2026}$ على $${P.mod}$.`,
          `Déterminer le reste de la division euclidienne de $${P.base}^{2026}$ par $${P.mod}$.`
        ),
        s: L(
          `$${P.base}^{${P.per}} \\equiv 1\\,[${P.mod}]$ و $2026 = ${P.per} \\times ${q} + ${rr}$، إذن $${P.base}^{2026} \\equiv ${P.base}^{${rr}} \\equiv ${P.rest}\\,[${P.mod}]$.`,
          `$${P.base}^{${P.per}} \\equiv 1\\,[${P.mod}]$ et $2026 = ${P.per} \\times ${q} + ${rr}$, donc $${P.base}^{2026} \\equiv ${P.rest}\\,[${P.mod}]$.`
        ),
        c: [C(0.5, "توظيف الدورية", "Période"), C(0.5, "الباقي", "Reste")],
      },
      {
        q: L(
          `استنتج من السؤال 1 الأعداد الصحيحة $x$ التي تحقق $${P.a}x \\equiv 1\\,[${P.b}]$.`,
          `En déduire, à l'aide de la question 1, les entiers $x$ tels que $${P.a}x \\equiv 1\\,[${P.b}]$.`
        ),
        s: L(
          `$${P.a}x \\equiv 1\\,[${P.b}] \\iff \\exists y \\in \\mathbb{Z},\\; ${P.a}x - ${P.b}y = 1$، إذن $x \\equiv ${P.x0}\\,[${P.b}]$.`,
          `$${P.a}x \\equiv 1\\,[${P.b}] \\iff \\exists y,\\; ${P.a}x - ${P.b}y = 1$, donc $x \\equiv ${P.x0}\\,[${P.b}]$.`
        ),
        c: [C(0.5, "الربط بالمعادلة $(E)$", "Lien avec $(E)$"), C(0.25, "النتيجة", "Résultat")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 8. البنيات الجبرية (الثانية باكالوريا علوم رياضية)
// ---------------------------------------------------------------------------
const algebraicStructures: DedicatedSpec = {
  id: "STRUCTURES",
  match: /^structures algébriques/i,
  build: (v) => {
    const c = v === 0 ? -1 : 2;
    const cs = c < 0 ? `- ${-c}` : `+ ${c}`;
    const e = -c;
    const sym = v === 0 ? "2 - x" : "-4 - x";
    const fShift = v === 0 ? "+ 1" : "- 2";
    const mod = v === 0 ? 7 : 11;
    const eqZ = v === 0 ? "\\bar{3}x + \\bar{5} = \\bar{1}" : "\\bar{4}x + \\bar{3} = \\bar{0}";
    const solZ = v === 0 ? "\\bar{1}" : "\\bar{2}";
    return [
      {
        q: L(
          `نعرف على $\\mathbb{R}$ القانون $x * y = x + y ${cs}$. بين أن $(\\mathbb{R}, *)$ زمرة تبادلية.`,
          `On définit sur $\\mathbb{R}$ la loi $x * y = x + y ${cs}$. Montrer que $(\\mathbb{R}, *)$ est un groupe commutatif.`
        ),
        s: L(
          `القانون داخلي وتبادلي وتجميعي: $(x * y) * z = x + y + z ${c < 0 ? `- ${-2 * c}` : `+ ${2 * c}`} = x * (y * z)$.\nالعنصر المحايد $e = ${e}$ لأن $x * ${e} = x$، ومماثل $x$ هو $x' = ${sym}$ لأن $x * x' = ${e}$.`,
          `Loi interne, commutative et associative ; élément neutre $e = ${e}$ ; symétrique de $x$ : $x' = ${sym}$.`
        ),
        c: [C(0.5, "التجميعية والتبادلية", "Associativité et commutativité"), C(0.5, "العنصر المحايد", "Élément neutre"), C(0.5, "المماثل", "Symétrique")],
      },
      {
        q: L(
          `بين أن التطبيق $f : x \\mapsto x ${fShift}$ تشاكل تقابلي من $(\\mathbb{R}, +)$ نحو $(\\mathbb{R}, *)$.`,
          `Montrer que $f : x \\mapsto x ${fShift}$ est un isomorphisme de $(\\mathbb{R}, +)$ vers $(\\mathbb{R}, *)$.`
        ),
        s: L(
          `$f(x) * f(y) = (x ${fShift}) + (y ${fShift}) ${cs} = x + y ${fShift} = f(x + y)$، و $f$ تقابل (تقابله العكسي $x \\mapsto x ${v === 0 ? "- 1" : "+ 2"}$).`,
          `$f(x) * f(y) = x + y ${fShift} = f(x + y)$ et $f$ est bijective, d'où l'isomorphisme.`
        ),
        c: [C(0.5, "خاصية التشاكل", "Morphisme"), C(0.25, "التقابل", "Bijection")],
      },
      {
        q: L(
          `نضع $M(a) = \\begin{pmatrix} 1 & ${v === 0 ? "a" : "0"} \\\\ ${v === 0 ? "0" : "a"} & 1 \\end{pmatrix}$ و $E = \\{M(a) \\mid a \\in \\mathbb{R}\\}$. بين أن $M(a)M(b) = M(a + b)$، واستنتج أن $(E, \\times)$ زمرة تبادلية.`,
          `On pose $M(a) = \\begin{pmatrix} 1 & ${v === 0 ? "a" : "0"} \\\\ ${v === 0 ? "0" : "a"} & 1 \\end{pmatrix}$ et $E = \\{M(a) \\mid a \\in \\mathbb{R}\\}$. Montrer que $M(a)M(b) = M(a + b)$ et en déduire que $(E, \\times)$ est un groupe commutatif.`
        ),
        s: L(
          `بالحساب المباشر $M(a)M(b) = M(a + b)$. إذن $\\varphi : a \\mapsto M(a)$ تشاكل تقابلي من $(\\mathbb{R}, +)$ نحو $(E, \\times)$، فـ $(E, \\times)$ زمرة تبادلية محايدها $M(0) = I$ ومماثل $M(a)$ هو $M(-a)$.`,
          `Le calcul donne $M(a)M(b) = M(a + b)$ ; $a \\mapsto M(a)$ est un isomorphisme de $(\\mathbb{R}, +)$ sur $(E, \\times)$, donc $(E, \\times)$ est un groupe commutatif (neutre $I$, symétrique $M(-a)$).`
        ),
        c: [C(0.5, "حساب الجداء", "Calcul du produit"), C(0.5, "نقل البنية", "Transport de structure")],
      },
      {
        q: L(
          `حل في الجسم $(\\mathbb{Z}/${mod}\\mathbb{Z}, +, \\times)$ المعادلة $${eqZ}$.`,
          `Résoudre dans le corps $(\\mathbb{Z}/${mod}\\mathbb{Z}, +, \\times)$ l'équation $${eqZ}$.`
        ),
        s: L(
          v === 0
            ? `$\\bar{3}x = \\bar{1} - \\bar{5} = \\bar{3}$، و $\\bar{3}$ قابل للقلب في $\\mathbb{Z}/7\\mathbb{Z}$، إذن $x = \\bar{1}$.`
            : `$\\bar{4}x = -\\bar{3} = \\bar{8}$، و $\\bar{4}$ قابل للقلب في $\\mathbb{Z}/11\\mathbb{Z}$، إذن $x = \\bar{2}$.`,
          `Dans le corps $\\mathbb{Z}/${mod}\\mathbb{Z}$, on isole $x$ : $x = ${solZ}$.`
        ),
        c: [C(0.5, "الحساب في $\\mathbb{Z}/n\\mathbb{Z}$", "Calcul dans $\\mathbb{Z}/n\\mathbb{Z}$"), C(0.25, "الحل", "Solution")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 9. الفضاءات المتجهية الحقيقية (الثانية باكالوريا علوم رياضية)
// ---------------------------------------------------------------------------
const vectorSpaces: DedicatedSpec = {
  id: "VECTOR_SPACES",
  match: /^espaces vectoriels/i,
  build: (v) => {
    const eq = v === 0 ? "x + 2y - z = 0" : "2x - y + z = 0";
    const zExpr = v === 0 ? "x + 2y" : "y - 2x";
    const e1 = v === 0 ? "(1, 0, 1)" : "(1, 0, -2)";
    const e2 = v === 0 ? "(0, 1, 2)" : "(0, 1, 1)";
    const u = v === 0 ? "(1, 1, 3)" : "(1, 1, -1)";
    const uChk = v === 0 ? "1 + 2 - 3 = 0" : "2 - 1 - 1 = 0";
    const vChk = v === 0 ? "1 \\neq 0" : "2 \\neq 0";
    return [
      {
        q: L(
          `نعتبر $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${eq}\\}$. بين أن $F$ فضاء متجهي جزئي من $\\mathbb{R}^3$.`,
          `Soit $F = \\{(x, y, z) \\in \\mathbb{R}^3 \\mid ${eq}\\}$. Montrer que $F$ est un sous-espace vectoriel de $\\mathbb{R}^3$.`
        ),
        s: L(
          `$(0, 0, 0) \\in F$، ولكل $u, u' \\in F$ و $\\alpha \\in \\mathbb{R}$ لدينا $\\alpha u + u' \\in F$ لأن المعادلة خطية. إذن $F$ فضاء متجهي جزئي.`,
          `$0 \\in F$ et, l'équation étant linéaire, $\\alpha u + u' \\in F$ pour tous $u, u' \\in F$, $\\alpha \\in \\mathbb{R}$.`
        ),
        c: [C(0.25, "المتجهة المنعدمة", "Vecteur nul"), C(0.5, "الاستقرار بالتركيبة الخطية", "Stabilité par combinaison linéaire")],
      },
      {
        q: L(`حدد أساساً للفضاء $F$ واستنتج بعده.`, `Déterminer une base de $F$ et en déduire sa dimension.`),
        s: L(
          `$(x, y, z) \\in F \\iff z = ${zExpr}$، إذن $(x, y, z) = x${e1} + y${e2}$.\nالمتجهتان $e_1 = ${e1}$ و $e_2 = ${e2}$ مولدتان ومستقلتان خطياً، فهما أساس لـ $F$ و $\\dim F = 2$.`,
          `$(x, y, z) \\in F \\iff z = ${zExpr}$, donc $F = \\text{Vect}(e_1, e_2)$ avec $e_1 = ${e1}$, $e_2 = ${e2}$ libres : $\\dim F = 2$.`
        ),
        c: [C(0.5, "التعبير البارامتري", "Paramétrage"), C(0.5, "الأساس والبعد", "Base et dimension")],
      },
      {
        q: L(
          `بين أن $u = ${u}$ ينتمي إلى $F$ وحدد إحداثيتيه في الأساس $(e_1, e_2)$.`,
          `Montrer que $u = ${u}$ appartient à $F$ et donner ses coordonnées dans la base $(e_1, e_2)$.`
        ),
        s: L(`$${uChk}$ إذن $u \\in F$، و $u = e_1 + e_2$: إحداثيتاه $(1, 1)$.`, `$${uChk}$ donc $u \\in F$, et $u = e_1 + e_2$ : coordonnées $(1, 1)$.`),
        c: [C(0.25, "الانتماء", "Appartenance"), C(0.5, "الإحداثيتان", "Coordonnées")],
      },
      {
        q: L(
          `لتكن $w = (1, 0, 0)$. بين أن $w \\notin F$، واستنتج أن $\\mathbb{R}^3 = F \\oplus \\text{Vect}(w)$.`,
          `Soit $w = (1, 0, 0)$. Montrer que $w \\notin F$ et en déduire que $\\mathbb{R}^3 = F \\oplus \\text{Vect}(w)$.`
        ),
        s: L(
          `بالتعويض نجد $${vChk}$ إذن $w \\notin F$ و $F \\cap \\text{Vect}(w) = \\{0\\}$.\nوبما أن $\\dim F + \\dim \\text{Vect}(w) = 3 = \\dim \\mathbb{R}^3$ فإن $\\mathbb{R}^3 = F \\oplus \\text{Vect}(w)$.`,
          `$${vChk}$ donc $w \\notin F$ et $F \\cap \\text{Vect}(w) = \\{0\\}$ ; avec $2 + 1 = 3$, on obtient $\\mathbb{R}^3 = F \\oplus \\text{Vect}(w)$.`
        ),
        c: [C(0.25, "عدم الانتماء", "Non-appartenance"), C(0.5, "المجموع المباشر بالأبعاد", "Somme directe par les dimensions")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 10. متجهات الفضاء والهندسة التحليلية (الأولى باكالوريا — بدون جداء سلمي أو متجهي)
// ---------------------------------------------------------------------------
const analyticSpace1Bac: DedicatedSpec = {
  id: "ANALYTIC_SPACE_1BAC",
  match: /^(géométrie analytique dans l'espace|vecteurs de l'espace)/i,
  build: (v) => {
    const P = v === 0
      ? { A: "(1, 2, -1)", B: "(2, 0, 1)", C: "(0, 1, 3)", D: "(1, -1, 5)", a: [1, 2, -1], d: 5 }
      : { A: "(2, 2, -2)", B: "(3, 0, 0)", C: "(1, 1, 2)", D: "(2, -1, 4)", a: [2, 2, -2], d: 6 };
    const [ax, ay, az] = P.a;
    const lin = (c: number, coef: string) => (c === 0 ? coef : `${c} ${coef.startsWith("-") ? "- " + coef.slice(1) : "+ " + coef}`);
    return [
      {
        q: L(
          `في الفضاء المنسوب إلى معلم $(O, \\vec{i}, \\vec{j}, \\vec{k})$ نعتبر النقط $A${P.A}$ و $B${P.B}$ و $C${P.C}$. أحسب إحداثيات $\\overrightarrow{AB}$ و $\\overrightarrow{AC}$ وبين أن النقط $A$ و $B$ و $C$ غير مستقيمية.`,
          `Dans l'espace muni d'un repère $(O, \\vec{i}, \\vec{j}, \\vec{k})$, on considère $A${P.A}$, $B${P.B}$ et $C${P.C}$. Calculer les coordonnées de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ et montrer que $A$, $B$, $C$ ne sont pas alignés.`
        ),
        s: L(
          `$\\overrightarrow{AB}(1, -2, 2)$ و $\\overrightarrow{AC}(-1, -1, 4)$. إحداثياتهما غير متناسبة ($\\frac{1}{-1} \\neq \\frac{-2}{-1}$)، إذن المتجهتان غير مستقيميتين والنقط غير مستقيمية.`,
          `$\\overrightarrow{AB}(1, -2, 2)$ et $\\overrightarrow{AC}(-1, -1, 4)$ ne sont pas colinéaires ($\\frac{1}{-1} \\neq \\frac{-2}{-1}$) : $A, B, C$ ne sont pas alignés.`
        ),
        c: [C(0.5, "إحداثيات المتجهتين", "Coordonnées des vecteurs"), C(0.5, "عدم الاستقامية", "Non-colinéarité")],
      },
      {
        q: L(`حدد تمثيلاً بارامترياً للمستقيم $(AB)$.`, `Déterminer une représentation paramétrique de la droite $(AB)$.`),
        s: L(
          `$(AB) : \\begin{cases} x = ${lin(ax, "t")} \\\\ y = ${lin(ay, "-2t")} \\\\ z = ${lin(az, "2t")} \\end{cases} \\quad (t \\in \\mathbb{R})$.`,
          `$(AB) : x = ${lin(ax, "t")},\\; y = ${lin(ay, "-2t")},\\; z = ${lin(az, "2t")} \\quad (t \\in \\mathbb{R})$.`
        ),
        c: [C(0.5, "النقطة والمتجهة الموجهة", "Point et vecteur directeur"), C(0.25, "التمثيل البارامتري", "Représentation paramétrique")],
      },
      {
        q: L(
          `لتكن $D${P.D}$. بين أن $\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$، واستنتج أن النقط $A$ و $B$ و $C$ و $D$ مستوائية.`,
          `Soit $D${P.D}$. Montrer que $\\overrightarrow{AD} = \\overrightarrow{AB} + \\overrightarrow{AC}$ et en déduire que $A$, $B$, $C$, $D$ sont coplanaires.`
        ),
        s: L(
          `$\\overrightarrow{AD}(0, -3, 6) = (1 - 1, -2 - 1, 2 + 4) = \\overrightarrow{AB} + \\overrightarrow{AC}$، إذن المتجهات $\\overrightarrow{AB}$ و $\\overrightarrow{AC}$ و $\\overrightarrow{AD}$ مستوائية، والنقط الأربع مستوائية.`,
          `$\\overrightarrow{AD}(0, -3, 6) = \\overrightarrow{AB} + \\overrightarrow{AC}$ : les vecteurs sont coplanaires, donc $A, B, C, D$ aussi.`
        ),
        c: [C(0.5, "حساب $\\overrightarrow{AD}$ والتحقق", "Calcul et vérification"), C(0.5, "الاستنتاج", "Conclusion")],
      },
      {
        q: L(
          `باستعمال تمثيل بارامتري للمستوى $(ABC)$، بين أن $2x + 2y + z - ${P.d} = 0$ معادلة ديكارتية له.`,
          `À l'aide d'une représentation paramétrique du plan $(ABC)$, montrer que $2x + 2y + z - ${P.d} = 0$ en est une équation cartésienne.`
        ),
        s: L(
          `$M(x, y, z) \\in (ABC) \\iff \\overrightarrow{AM} = \\alpha\\overrightarrow{AB} + \\beta\\overrightarrow{AC}$، أي $x = ${lin(ax, "\\alpha - \\beta")}$ ، $y = ${lin(ay, "-2\\alpha - \\beta")}$ ، $z = ${lin(az, "2\\alpha + 4\\beta")}$.\nبحساب $2x + 2y + z$ يختفي $\\alpha$ و $\\beta$ ونجد $2x + 2y + z = ${P.d}$.`,
          `$\\overrightarrow{AM} = \\alpha\\overrightarrow{AB} + \\beta\\overrightarrow{AC}$ ; en calculant $2x + 2y + z$, les paramètres s'éliminent : $2x + 2y + z = ${P.d}$.`
        ),
        c: [C(0.5, "التمثيل البارامتري للمستوى", "Représentation paramétrique du plan"), C(0.75, "حذف البارامترين", "Élimination des paramètres")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 11. المصفوفات والنظمات الخطية (الأولى باكالوريا علوم اقتصادية)
// ---------------------------------------------------------------------------
const matrices: DedicatedSpec = {
  id: "MATRICES",
  match: /^matrices/i,
  build: (v) => {
    const P = v === 0
      ? { A: "\\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}", twoAmI: "\\begin{pmatrix} 3 & 2 \\\\ 2 & -3 \\end{pmatrix}", A2: "\\begin{pmatrix} 5 & 1 \\\\ 1 & 2 \\end{pmatrix}", det: -3, rel: "A^2 - A - 3I = 0", inv: "\\frac{1}{3}(A - I) = \\begin{pmatrix} \\frac{1}{3} & \\frac{1}{3} \\\\ \\frac{1}{3} & -\\frac{2}{3} \\end{pmatrix}", sys: "\\begin{cases} 2x + y = 7 \\\\ x - y = 2 \\end{cases}", sol: "(3, 1)", deriv: "A(A - I) = 3I" }
      : { A: "\\begin{pmatrix} 3 & 1 \\\\ 2 & 1 \\end{pmatrix}", twoAmI: "\\begin{pmatrix} 5 & 2 \\\\ 4 & 1 \\end{pmatrix}", A2: "\\begin{pmatrix} 11 & 4 \\\\ 8 & 3 \\end{pmatrix}", det: 1, rel: "A^2 - 4A + I = 0", inv: "4I - A = \\begin{pmatrix} 1 & -1 \\\\ -2 & 3 \\end{pmatrix}", sys: "\\begin{cases} 3x + y = 5 \\\\ 2x + y = 4 \\end{cases}", sol: "(1, 2)", deriv: "A(4I - A) = I" };
    return [
      {
        q: L(`نعتبر المصفوفة $A = ${P.A}$. أحسب $2A - I$ و $A^2$.`, `Soit la matrice $A = ${P.A}$. Calculer $2A - I$ et $A^2$.`),
        s: L(`$2A - I = ${P.twoAmI}$ و $A^2 = ${P.A2}$.`, `$2A - I = ${P.twoAmI}$ et $A^2 = ${P.A2}$.`),
        c: [C(0.5, "العمليات على المصفوفات", "Opérations sur les matrices"), C(0.5, "جداء مصفوفتين", "Produit matriciel")],
      },
      {
        q: L(`تحقق أن $${P.rel}$، واستنتج أن $A$ قابلة للقلب وحدد $A^{-1}$.`, `Vérifier que $${P.rel}$, en déduire que $A$ est inversible et déterminer $A^{-1}$.`),
        s: L(`بالحساب نتحقق من العلاقة، ومنها $${P.deriv}$، إذن $A$ قابلة للقلب و $A^{-1} = ${P.inv}$.`, `La relation donne $${P.deriv}$, donc $A$ est inversible et $A^{-1} = ${P.inv}$.`),
        c: [C(0.5, "التحقق من العلاقة", "Vérification"), C(0.75, "استنتاج المقلوب", "Inverse")],
      },
      {
        q: L(`أحسب محددة المصفوفة $A$ وتحقق من النتيجة السابقة.`, `Calculer le déterminant de $A$ et contrôler le résultat précédent.`),
        s: L(`$\\det A = ${P.det} \\neq 0$، والمقلوب $\\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ يعطي نفس النتيجة.`, `$\\det A = ${P.det} \\neq 0$ ; la formule $\\frac{1}{\\det A}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ redonne $A^{-1}$.`),
        c: [C(0.5, "حساب المحددة", "Déterminant"), C(0.25, "التحقق", "Contrôle")],
      },
      {
        q: L(`اكتب النظمة $${P.sys}$ على الشكل $AX = B$ وحلها باستعمال $A^{-1}$.`, `Écrire le système $${P.sys}$ sous la forme $AX = B$ et le résoudre à l'aide de $A^{-1}$.`),
        s: L(`$X = A^{-1}B$ يعطي $(x, y) = ${P.sol}$ (نتحقق بالتعويض في النظمة).`, `$X = A^{-1}B$ donne $(x, y) = ${P.sol}$ (vérification dans le système).`),
        c: [C(0.5, "الكتابة المصفوفية", "Écriture matricielle"), C(0.5, "الحل", "Résolution")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 12. الدوال المرجعية: الشلجم والهذلول (الجذع المشترك — الشطر الثاني)
// ---------------------------------------------------------------------------
const referenceFunctions: DedicatedSpec = {
  id: "REFERENCE_FUNCTIONS",
  match: /fonctions de référence/i,
  build: (v) => {
    const P = v === 0
      ? { f: "x^2 - 4x + 3", can: "(x - 2)^2 - 1", S: "S(2, -1)", dec: "]-\\infty, 2]", inc: "[2, +\\infty[", neg: "[1, 3]", g: "\\frac{2x - 1}{x - 1}", gc: "2 + \\frac{1}{x - 1}", Om: "\\Omega(1, 2)", va: "x = 1", ha: "y = 2", gvar: "تناقصية", gvarFr: "décroissante", I: "[2, 4]", img: "[-1, 3]", imgW: "f(2) = -1 و f(4) = 3", imgWFr: "f(2) = -1, f(4) = 3" }
      : { f: "x^2 + 2x - 3", can: "(x + 1)^2 - 4", S: "S(-1, -4)", dec: "]-\\infty, -1]", inc: "[-1, +\\infty[", neg: "[-3, 1]", g: "\\frac{3x + 1}{x + 1}", gc: "3 - \\frac{2}{x + 1}", Om: "\\Omega(-1, 3)", va: "x = -1", ha: "y = 3", gvar: "تزايدية", gvarFr: "croissante", I: "[-1, 1]", img: "[-4, 0]", imgW: "f(-1) = -4 و f(1) = 0", imgWFr: "f(-1) = -4, f(1) = 0" };
    return [
      {
        q: L(`نعتبر الدالة $f(x) = ${P.f}$. اكتب $f(x)$ على الشكل النموذجي واستنتج رأس الشلجم $(C_f)$ وجدول تغيرات $f$.`, `Soit $f(x) = ${P.f}$. Écrire $f(x)$ sous forme canonique, en déduire le sommet de la parabole $(C_f)$ et le tableau de variations de $f$.`),
        s: L(`$f(x) = ${P.can}$، رأس الشلجم $${P.S}$، و $f$ تناقصية على $${P.dec}$ وتزايدية على $${P.inc}$.`, `$f(x) = ${P.can}$ ; sommet $${P.S}$ ; $f$ décroissante sur $${P.dec}$ et croissante sur $${P.inc}$.`),
        c: [C(0.5, "الشكل النموذجي", "Forme canonique"), C(0.25, "الرأس", "Sommet"), C(0.5, "جدول التغيرات", "Tableau de variations")],
      },
      {
        q: L(`نعتبر الدالة $g(x) = ${P.g}$. تحقق أن $g(x) = ${P.gc}$، ثم حدد مركز تماثل الهذلول $(C_g)$ ومقاربيه ورتابة $g$.`, `Soit $g(x) = ${P.g}$. Vérifier que $g(x) = ${P.gc}$, puis donner le centre de symétrie de l'hyperbole $(C_g)$, ses asymptotes et les variations de $g$.`),
        s: L(`بتوحيد المقامات نتحقق من الكتابة. مركز التماثل $${P.Om}$، والمقاربان $${P.va}$ و $${P.ha}$، و $g$ ${P.gvar} على كل من مجالي تعريفها.`, `Vérification par réduction au même dénominateur ; centre $${P.Om}$, asymptotes $${P.va}$ et $${P.ha}$ ; $g$ est ${P.gvarFr} sur chacun de ses intervalles.`),
        c: [C(0.25, "التحقق من الكتابة", "Vérification"), C(0.5, "المركز والمقاربان", "Centre et asymptotes"), C(0.5, "الرتابة", "Variations")],
      },
      {
        q: L(`أنشئ $(C_f)$ و $(C_g)$ في نفس المعلم، ثم حل مبيانياً المتراجحة $f(x) \\le 0$.`, `Tracer $(C_f)$ et $(C_g)$ dans un même repère, puis résoudre graphiquement $f(x) \\le 0$.`),
        s: L(`$(C_f)$ يوجد تحت محور الأفاصيل بين نقطتي تقاطعه معه، إذن $S = ${P.neg}$.`, `$(C_f)$ est sous l'axe des abscisses entre ses points d'intersection : $\\mathcal{S} = ${P.neg}$.`),
        c: [C(0.5, "الإنشاء", "Tracé"), C(0.5, "الحل المبياني", "Résolution graphique")],
      },
      {
        q: L(`حدد صورة المجال $${P.I}$ بالدالة $f$.`, `Déterminer l'image de l'intervalle $${P.I}$ par $f$.`),
        s: L(`$f$ تزايدية على $${P.I}$ و $${P.imgW}$، إذن $f(${P.I}) = ${P.img}$.`, `$f$ est croissante sur $${P.I}$ avec $${P.imgWFr}$ : $f(${P.I}) = ${P.img}$.`),
        c: [C(0.25, "الرتابة على المجال", "Monotonie"), C(0.5, "الصورة", "Image")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 13. دراسة الدوال وتمثيلها المبياني (الأولى باكالوريا — دالة حدودية من الدرجة الثالثة)
// ---------------------------------------------------------------------------
const functionStudy1Bac: DedicatedSpec = {
  id: "FUNCTION_STUDY_1BAC",
  match: /^(étude et représentation|dérivation, étude et représentation)/i,
  build: (v) => {
    const P = v === 0
      ? { f: "x^3 - 3x + 1", fp: "3x^2 - 3 = 3(x - 1)(x + 1)", x1: -1, x2: 1, f1: 3, f2: -1, I: "I(0, 1)", fpp: "6x", tan: "y = -3x + 1", sym: "f(-x) + f(x) = 2", nsol: 3 }
      : { f: "x^3 - 3x^2 + 2", fp: "3x^2 - 6x = 3x(x - 2)", x1: 0, x2: 2, f1: 2, f2: -2, I: "I(1, 0)", fpp: "6x - 6", tan: "y = -3x + 3", sym: "f(2 - x) + f(x) = 0", nsol: 3 };
    return [
      {
        q: L(`نعتبر الدالة $f(x) = ${P.f}$ المعرفة على $\\mathbb{R}$. أحسب نهايتي $f$ عند $-\\infty$ و $+\\infty$.`, `Soit $f(x) = ${P.f}$ définie sur $\\mathbb{R}$. Calculer les limites de $f$ en $-\\infty$ et en $+\\infty$.`),
        s: L(`نهاية دالة حدودية هي نهاية حدها الأعلى درجة: $\\lim_{-\\infty} f = -\\infty$ و $\\lim_{+\\infty} f = +\\infty$.`, `Limite du terme de plus haut degré : $\\lim_{-\\infty} f = -\\infty$, $\\lim_{+\\infty} f = +\\infty$.`),
        c: [C(0.25, "النهاية عند $-\\infty$", "Limite en $-\\infty$"), C(0.25, "النهاية عند $+\\infty$", "Limite en $+\\infty$")],
      },
      {
        q: L(`أحسب $f'(x)$ وادرس إشارتها، ثم ضع جدول تغيرات $f$.`, `Calculer $f'(x)$, étudier son signe et dresser le tableau de variations de $f$.`),
        s: L(`$f'(x) = ${P.fp}$. $f$ تزايدية على $]-\\infty, ${P.x1}]$ وعلى $[${P.x2}, +\\infty[$، وتناقصية على $[${P.x1}, ${P.x2}]$، مع $f(${P.x1}) = ${P.f1}$ (قيمة قصوى محلية) و $f(${P.x2}) = ${P.f2}$ (قيمة دنيا محلية).`, `$f'(x) = ${P.fp}$ ; $f$ croissante sur $]-\\infty, ${P.x1}]$ et $[${P.x2}, +\\infty[$, décroissante sur $[${P.x1}, ${P.x2}]$ ; $f(${P.x1}) = ${P.f1}$, $f(${P.x2}) = ${P.f2}$.`),
        c: [C(0.5, "حساب المشتقة وتعميلها", "Dérivée factorisée"), C(0.5, "الإشارة وجدول التغيرات", "Signe et tableau"), C(0.25, "القيم القصوى", "Extremums")],
      },
      {
        q: L(`بين أن النقطة $${P.I}$ نقطة انعطاف للمنحنى $(C_f)$ وحدد معادلة المماس عندها، ثم تحقق أن $${P.sym}$.`, `Montrer que $${P.I}$ est un point d'inflexion de $(C_f)$, donner l'équation de la tangente en ce point et vérifier que $${P.sym}$.`),
        s: L(`$f''(x) = ${P.fpp}$ تنعدم وتتغير إشارتها في أفصول $I$، إذن $I$ نقطة انعطاف. المماس: $${P.tan}$. والعلاقة $${P.sym}$ تعني أن $I$ مركز تماثل لـ $(C_f)$.`, `$f''(x) = ${P.fpp}$ s'annule en changeant de signe : point d'inflexion ; tangente $${P.tan}$ ; la relation montre que $I$ est centre de symétrie.`),
        c: [C(0.5, "نقطة الانعطاف", "Point d'inflexion"), C(0.5, "معادلة المماس", "Tangente"), C(0.25, "مركز التماثل", "Centre de symétrie")],
      },
      {
        q: L(`أنشئ $(C_f)$، ثم حدد مبيانياً عدد حلول المعادلة $f(x) = 0$.`, `Tracer $(C_f)$ puis déterminer graphiquement le nombre de solutions de $f(x) = 0$.`),
        s: L(`القيمة القصوى المحلية موجبة ($${P.f1} > 0$) والدنيا سالبة ($${P.f2} < 0$)، فالمنحنى يقطع محور الأفاصيل في ${P.nsol} نقط: للمعادلة ${P.nsol} حلول.`, `Le maximum local est positif et le minimum local négatif : $(C_f)$ coupe l'axe des abscisses en ${P.nsol} points, d'où ${P.nsol} solutions.`),
        c: [C(0.5, "الإنشاء", "Tracé"), C(0.5, "عدد الحلول مع التعليل", "Nombre de solutions justifié")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 14. المعلم في المستوى ومعادلة مستقيم (الجذع المشترك للآداب — بدون جداء سلمي)
// ---------------------------------------------------------------------------
const lineInPlaneLettres: DedicatedSpec = {
  id: "LINE_LETTRES",
  match: /^repère dans le plan et équation d'une droite/i,
  build: (v) => {
    const P = v === 0
      ? { A: "A(1, 2)", B: "B(3, 6)", AB: "(2, 4)", len: "2\\sqrt{5}", I: "I(2, 4)", m: 2, eq: "y = 2x", C: "C(0, 3)", par: "y = 2x + 3", perp: "y = -\\frac{1}{2}x + 3", inter: "\\left(\\frac{6}{5}, \\frac{12}{5}\\right)" }
      : { A: "A(2, 1)", B: "B(4, 7)", AB: "(2, 6)", len: "2\\sqrt{10}", I: "I(3, 4)", m: 3, eq: "y = 3x - 5", C: "C(0, 2)", par: "y = 3x + 2", perp: "y = -\\frac{1}{3}x + 2", inter: "\\left(\\frac{21}{10}, \\frac{13}{10}\\right)" };
    return [
      {
        q: L(`في معلم متعامد ممنظم نعتبر النقطتين $${P.A}$ و $${P.B}$. أحسب إحداثيات المتجهة $\\overrightarrow{AB}$ والمسافة $AB$ وإحداثيات المنتصف $I$ للقطعة $[AB]$.`, `Dans un repère orthonormé, on considère $${P.A}$ et $${P.B}$. Calculer les coordonnées de $\\overrightarrow{AB}$, la distance $AB$ et les coordonnées du milieu $I$ de $[AB]$.`),
        s: L(`$\\overrightarrow{AB}${P.AB}$ ، $AB = ${P.len}$ ، $${P.I}$.`, `$\\overrightarrow{AB}${P.AB}$, $AB = ${P.len}$, $${P.I}$.`),
        c: [C(0.25, "إحداثيات المتجهة", "Coordonnées du vecteur"), C(0.5, "المسافة", "Distance"), C(0.25, "المنتصف", "Milieu")],
      },
      {
        q: L(`حدد المعامل الموجه للمستقيم $(AB)$ ومعادلته المختصرة.`, `Déterminer le coefficient directeur de $(AB)$ et son équation réduite.`),
        s: L(`المعامل الموجه $m = ${P.m}$، والمعادلة $(AB) : ${P.eq}$.`, `$m = ${P.m}$ et $(AB) : ${P.eq}$.`),
        c: [C(0.5, "المعامل الموجه", "Coefficient directeur"), C(0.5, "المعادلة", "Équation")],
      },
      {
        q: L(`لتكن $${P.C}$. حدد معادلة المستقيم $(D)$ المار من $C$ والموازي لـ $(AB)$، ومعادلة المستقيم $(\\Delta)$ المار من $C$ والعمودي على $(AB)$.`, `Soit $${P.C}$. Déterminer l'équation de la droite $(D)$ passant par $C$ et parallèle à $(AB)$, puis celle de $(\\Delta)$ passant par $C$ et perpendiculaire à $(AB)$.`),
        s: L(`$(D) : ${P.par}$ (نفس المعامل الموجه)، و $(\\Delta) : ${P.perp}$ (جداء المعاملين يساوي $-1$).`, `$(D) : ${P.par}$ (même coefficient) et $(\\Delta) : ${P.perp}$ (produit des coefficients égal à $-1$).`),
        c: [C(0.5, "المستقيم الموازي", "Droite parallèle"), C(0.5, "المستقيم العمودي", "Droite perpendiculaire")],
      },
      {
        q: L(`حدد إحداثيات نقطة تقاطع المستقيمين $(AB)$ و $(\\Delta)$.`, `Déterminer les coordonnées du point d'intersection de $(AB)$ et $(\\Delta)$.`),
        s: L(`بحل النظمة المكونة من معادلتي المستقيمين نجد نقطة التقاطع $${P.inter}$.`, `La résolution du système formé par les deux équations donne le point $${P.inter}$.`),
        c: [C(0.5, "حل النظمة", "Résolution du système"), C(0.25, "النتيجة", "Résultat")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 15. مبادئ في الحسابيات (الجذع المشترك التكنولوجي)
// ---------------------------------------------------------------------------
const arithmeticTct: DedicatedSpec = {
  id: "ARITH_TCT",
  match: /^notions d'arithmétique dans n$/i,
  build: (v) => {
    const P = v === 0
      ? { A: "n^2 + 5n + 6", F: "(n + 2)(n + 3)", a: 360, b: 252, da: "2^3 \\times 3^2 \\times 5", db: "2^2 \\times 3^2 \\times 7", g: 36, l: 2520, k: 10, sq: "3600 = 60^2" }
      : { A: "n^2 + 7n + 12", F: "(n + 3)(n + 4)", a: 540, b: 378, da: "2^2 \\times 3^3 \\times 5", db: "2 \\times 3^3 \\times 7", g: 54, l: 3780, k: 15, sq: "8100 = 90^2" };
    return [
      {
        q: L(`ليكن $n \\in \\mathbb{N}$. بين أن العدد $A = ${P.A}$ زوجي.`, `Soit $n \\in \\mathbb{N}$. Montrer que l'entier $A = ${P.A}$ est pair.`),
        s: L(`$A = ${P.F}$ جداء عددين متتابعين، أحدهما زوجي، إذن $A$ زوجي.`, `$A = ${P.F}$ est le produit de deux entiers consécutifs, donc pair.`),
        c: [C(0.5, "التعميل", "Factorisation"), C(0.5, "التعليل", "Justification")],
      },
      {
        q: L(`فكك العددين $a = ${P.a}$ و $b = ${P.b}$ إلى جداء عوامل أولية، ثم استنتج $PGCD(a, b)$ و $PPCM(a, b)$.`, `Décomposer $a = ${P.a}$ et $b = ${P.b}$ en produit de facteurs premiers, puis en déduire $\\text{PGCD}(a, b)$ et $\\text{PPCM}(a, b)$.`),
        s: L(`$a = ${P.da}$ و $b = ${P.db}$. $PGCD(a, b) = ${P.g}$ و $PPCM(a, b) = ${P.l}$ (تحقق: $${P.g} \\times ${P.l} = a \\times b$).`, `$a = ${P.da}$, $b = ${P.db}$ ; $\\text{PGCD} = ${P.g}$, $\\text{PPCM} = ${P.l}$.`),
        c: [C(0.5, "التفكيك", "Décompositions"), C(0.25, "PGCD", "PGCD"), C(0.25, "PPCM", "PPCM")],
      },
      {
        q: L(`بين أنه إذا كان $n$ عدداً فردياً فإن $n^2 - 1$ مضاعف للعدد $8$.`, `Montrer que si $n$ est impair, alors $n^2 - 1$ est un multiple de $8$.`),
        s: L(`نضع $n = 2k + 1$، فنجد $n^2 - 1 = 4k(k + 1)$، و $k(k + 1)$ زوجي، إذن $n^2 - 1$ مضاعف لـ $8$.`, `Avec $n = 2k + 1$ : $n^2 - 1 = 4k(k + 1)$ et $k(k + 1)$ est pair, d'où un multiple de $8$.`),
        c: [C(0.5, "الكتابة $n = 2k + 1$ والنشر", "Écriture et développement"), C(0.5, "الاستنتاج", "Conclusion")],
      },
      {
        q: L(`حدد أصغر عدد صحيح طبيعي $k$ غير منعدم بحيث يكون $${P.a}k$ مربعاً كاملاً.`, `Déterminer le plus petit entier naturel non nul $k$ tel que $${P.a}k$ soit un carré parfait.`),
        s: L(`$${P.a} = ${P.da}$؛ لتصبح كل الأسس زوجية يجب الضرب في $k = ${P.k}$، ونحصل على $${P.sq}$.`, `$${P.a} = ${P.da}$ ; il faut rendre tous les exposants pairs : $k = ${P.k}$, et $${P.sq}$.`),
        c: [C(0.5, "توظيف التفكيك", "Utiliser la décomposition"), C(0.25, "قيمة $k$", "Valeur de $k$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 16. الحساب العددي والتناسبية والنسب المئوية (الجذع المشترك للآداب)
// ---------------------------------------------------------------------------
const percentagesLettres: DedicatedSpec = {
  id: "PERCENT_LETTRES",
  match: /^calcul numérique, proportionnalité et pourcentages/i,
  build: (v) => {
    const P = v === 0
      ? { p0: 120, r: 15, p1: 102, up: "\\frac{18}{102} \\approx 17{,}6\\%", sal: 4000, t1: "5\\%", t2: "10\\%", m1: "1{,}05", m2: "1{,}10", sal2: 4620, glob: "+15{,}5\\%", kg: 3, pers: 12, pers2: 20, kg2: "5", scale: "50\\,000", cm: 6, km: "3" }
      : { p0: 200, r: 20, p1: 160, up: "\\frac{40}{160} = 25\\%", sal: 5000, t1: "10\\%", t2: "-10\\%", m1: "1{,}10", m2: "0{,}90", sal2: 4950, glob: "-1\\%", kg: 2, pers: 8, pers2: 14, kg2: "3{,}5", scale: "25\\,000", cm: 8, km: "2" };
    return [
      {
        q: L(`بلغ ثمن كتاب $${P.p0}\\text{ DH}$. احسب ثمنه بعد تخفيض بنسبة $${P.r}\\%$، ثم النسبة المئوية للزيادة اللازمة للعودة إلى الثمن الأصلي.`, `Un livre coûte $${P.p0}\\text{ DH}$. Calculer son prix après une réduction de $${P.r}\\%$, puis le pourcentage de hausse nécessaire pour revenir au prix initial.`),
        s: L(`الثمن الجديد: $${P.p0} \\times (1 - \\frac{${P.r}}{100}) = ${P.p1}\\text{ DH}$. الزيادة اللازمة: $${P.up}$.`, `Nouveau prix : $${P.p1}\\text{ DH}$ ; hausse nécessaire : $${P.up}$.`),
        c: [C(0.5, "حساب الثمن بعد التخفيض", "Prix après réduction"), C(0.5, "نسبة الزيادة", "Taux de hausse")],
      },
      {
        q: L(`أجر شهري قدره $${P.sal}\\text{ DH}$ عرف تغيراً بنسبة $${P.t1}$ ثم تغيراً بنسبة $${P.t2}$. احسب الأجر النهائي ونسبة التغير الإجمالية.`, `Un salaire de $${P.sal}\\text{ DH}$ varie de $${P.t1}$ puis de $${P.t2}$. Calculer le salaire final et le taux d'évolution global.`),
        s: L(`الأجر النهائي: $${P.sal} \\times ${P.m1} \\times ${P.m2} = ${P.sal2}\\text{ DH}$، ونسبة التغير الإجمالية $${P.glob}$ (وليست مجموع النسبتين).`, `Salaire final : $${P.sal} \\times ${P.m1} \\times ${P.m2} = ${P.sal2}\\text{ DH}$ ; évolution globale $${P.glob}$ (ce n'est pas la somme des taux).`),
        c: [C(0.5, "معاملات التغير المتتالية", "Coefficients multiplicateurs"), C(0.5, "النسبة الإجمالية", "Taux global")],
      },
      {
        q: L(`تتطلب وصفة $${P.kg}\\text{ kg}$ من الدقيق لـ $${P.pers}$ شخصاً. ما كمية الدقيق اللازمة لـ $${P.pers2}$ شخصاً؟`, `Une recette demande $${P.kg}\\text{ kg}$ de farine pour $${P.pers}$ personnes. Quelle quantité faut-il pour $${P.pers2}$ personnes ?`),
        s: L(`الكمية متناسبة مع عدد الأشخاص: $\\frac{${P.kg} \\times ${P.pers2}}{${P.pers}} = ${P.kg2}\\text{ kg}$.`, `Proportionnalité : $\\frac{${P.kg} \\times ${P.pers2}}{${P.pers}} = ${P.kg2}\\text{ kg}$.`),
        c: [C(0.5, "الجدول أو الرابع المتناسب", "Quatrième proportionnelle"), C(0.25, "النتيجة", "Résultat")],
      },
      {
        q: L(`على خريطة سلمها $\\frac{1}{${P.scale}}$، المسافة بين مدينتين $${P.cm}\\text{ cm}$. احسب المسافة الحقيقية بالكيلومتر.`, `Sur une carte à l'échelle $\\frac{1}{${P.scale}}$, deux villes sont distantes de $${P.cm}\\text{ cm}$. Calculer la distance réelle en kilomètres.`),
        s: L(`المسافة الحقيقية: $${P.cm} \\times ${P.scale}\\text{ cm} = ${P.km}\\text{ km}$.`, `Distance réelle : $${P.cm} \\times ${P.scale}\\text{ cm} = ${P.km}\\text{ km}$.`),
        c: [C(0.5, "توظيف السلم", "Utiliser l'échelle"), C(0.25, "تحويل الوحدات", "Conversion")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 17. المعادلات والمتراجحات والنظمات (مسالك الآداب: TCLSH و 1BAC_LETTRES، 9 ساعات)
// ---------------------------------------------------------------------------
const equationsLettres: DedicatedSpec = {
  id: "EQUATIONS_LETTRES",
  match: /^équations, inéquations et systèmes$/i,
  build: (v) => {
    const P = v === 0
      ? { e1: "3x - 5 = 2x + 1", s1: "x = 6", i1: "2x - 3 \\le 5", si: "x \\le 4", is: "]-\\infty, 4]", q2: "x^2 - 5x + 6 = 0", d: "1", r: "\\{2, 3\\}", sys: "\\begin{cases} x + y = 10 \\\\ 2x + 3y = 26 \\end{cases}", ss: "(4, 6)", step: "بالتعويض $y = 10 - x$ نجد $2x + 30 - 3x = 26$ أي $x = 4$ و $y = 6$", stepFr: "Avec $y = 10 - x$ : $2x + 30 - 3x = 26$, donc $x = 4$ et $y = 6$" }
      : { e1: "5x + 2 = 3x - 6", s1: "x = -4", i1: "3x + 1 > 7", si: "x > 2", is: "]2, +\\infty[", q2: "x^2 - x - 6 = 0", d: "25", r: "\\{-2, 3\\}", sys: "\\begin{cases} x + y = 12 \\\\ 3x + 2y = 29 \\end{cases}", ss: "(5, 7)", step: "بالتعويض $y = 12 - x$ نجد $3x + 24 - 2x = 29$ أي $x = 5$ و $y = 7$", stepFr: "Avec $y = 12 - x$ : $3x + 24 - 2x = 29$, donc $x = 5$ et $y = 7$" };
    return [
      {
        q: L(`حل في $\\mathbb{R}$ المعادلة $${P.e1}$.`, `Résoudre dans $\\mathbb{R}$ l'équation $${P.e1}$.`),
        s: L(`بتجميع الحدود: $${P.s1}$.`, `En regroupant les termes : $${P.s1}$.`),
        c: [C(0.5, "التحويلات", "Transformations"), C(0.25, "الحل", "Solution")],
      },
      {
        q: L(`حل في $\\mathbb{R}$ المتراجحة $${P.i1}$ ومثل مجموعة حلولها على مستقيم عددي.`, `Résoudre dans $\\mathbb{R}$ l'inéquation $${P.i1}$ et représenter ses solutions sur une droite graduée.`),
        s: L(`$${P.si}$، إذن $S = ${P.is}$.`, `$${P.si}$, donc $\\mathcal{S} = ${P.is}$.`),
        c: [C(0.5, "حل المتراجحة", "Résolution"), C(0.25, "التمثيل", "Représentation")],
      },
      {
        q: L(`حل في $\\mathbb{R}$ المعادلة $${P.q2}$ باستعمال المميز $\\Delta$.`, `Résoudre dans $\\mathbb{R}$ l'équation $${P.q2}$ à l'aide du discriminant $\\Delta$.`),
        s: L(`$\\Delta = ${P.d} > 0$، للمعادلة حلان: $S = ${P.r}$.`, `$\\Delta = ${P.d} > 0$ : deux solutions, $\\mathcal{S} = ${P.r}$.`),
        c: [C(0.25, "حساب $\\Delta$", "Calcul de $\\Delta$"), C(0.5, "الحلان", "Les deux solutions")],
      },
      {
        q: L(`حل النظمة $${P.sys}$.`, `Résoudre le système $${P.sys}$.`),
        s: L(`${P.step}. الحل: $${P.ss}$.`, `${P.stepFr}. Solution : $${P.ss}$.`),
        c: [C(0.5, "طريقة الحل (التعويض أو التأليفة الخطية)", "Méthode (substitution ou combinaison)"), C(0.5, "الحل والتحقق", "Solution et vérification")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// السجل: ترتيب البحث مهم (الأكثر تخصيصاً أولاً)
// ---------------------------------------------------------------------------
const SPECS: Array<DedicatedSpec & { cycles?: string[] }> = [
  { ...primitivesAndOde },
  { ...primitives },
  { ...differentialEquations },
  { ...integralCalculus },
  { ...rotation },
  { ...arithmeticZ2 },
  { ...arithmeticZ1, cycles: ["1BAC"] },
  { ...algebraicStructures },
  { ...vectorSpaces },
  { ...analyticSpace1Bac, cycles: ["1BAC"] },
  { ...matrices },
  { ...referenceFunctions, cycles: ["TC"] },
  { ...functionStudy1Bac, cycles: ["1BAC"] },
  { ...lineInPlaneLettres },
  { ...arithmeticTct, cycles: ["TC"] },
  { ...percentagesLettres, cycles: ["TC"] },
  { ...equationsLettres },
];

/** فهرس سريع: عنوان الدرس ← المسلك (لتمييز «الحسابيات في Z» بين الأولى والثانية باكالوريا) */
let LESSON_TRACK_INDEX: Map<string, { cycle: string; code: string }> | null = null;

export function registerDedicatedLessonTracks(
  db: Record<string, { cycle: string; code: string; system?: string; semesters: { S1: Record<string, Array<{ lessonFr: string }>>; S2: Record<string, Array<{ lessonFr: string }>> } }>
): void {
  LESSON_TRACK_INDEX = new Map();
  for (const track of Object.values(db)) {
    if (track.system === "MISSION_FRANCAISE") continue;
    for (const sem of [track.semesters.S1, track.semesters.S2]) {
      for (const lessons of Object.values(sem)) {
        for (const l of lessons) {
          const key = l.lessonFr;
          // أول مسلك يُصادف هو المرجع؛ «الحسابيات في Z» موجودة في 1BAC_SM و 2BAC_SM بعنوان متطابق،
          // لذا نحفظ كل المسالك مفصولة بـ «|» ونختار حسب سياق الاستدعاء.
          const prev = LESSON_TRACK_INDEX.get(key);
          LESSON_TRACK_INDEX.set(key, prev ? { cycle: `${prev.cycle}|${track.cycle}`, code: `${prev.code}|${track.code}` } : { cycle: track.cycle, code: track.code });
        }
      }
    }
  }
}

/**
 * يعيد التمرين المخصص للدرس إن وُجد.
 * @param lessonFr عنوان الدرس بالفرنسية
 * @param model النموذج (A/C ← الصيغة 0، B/D ← الصيغة 1)
 * @param context مسلك الدرس عند معرفته (لتمييز الدروس ذات العنوان المشترك بين المستويات)
 */
export function getDedicatedExercise(
  lessonFr: string,
  model: string,
  context?: { hours?: string }
): DedicatedExercise | null {
  const title = (lessonFr || "").trim();
  // تقتصر هذه التمارين على دروس المنهاج الوطني (لا تمس دروس البعثة الفرنسية)
  const indexed = LESSON_TRACK_INDEX?.get(title);
  if (!indexed) return null;
  const v: 0 | 1 = model === "B" || model === "D" ? 1 : 0;
  const cycles = indexed.cycle.split("|");
  const codes = indexed.code.split("|");
  for (const spec of SPECS) {
    if (!spec.match.test(title) || spec.exclude?.test(title)) continue;
    if (spec.cycles && !spec.cycles.some((c) => cycles.includes(c))) continue;
    // «الحسابيات في Z» بنفس العنوان في 1BAC_SM (14h) و 2BAC_SM (20h): نميز بعدد الساعات
    if (spec.id === "ARITH_Z_2BAC" && (!codes.includes("2BAC_SM") || context?.hours !== "20h")) continue;
    if (spec.id === "ARITH_Z_1BAC" && context?.hours === "20h") continue;
    // نفس العنوان في TCS (10h) وفي مسلكي الآداب (9h): التمرين المبسط لمسالك الآداب فقط
    if (spec.id === "EQUATIONS_LETTRES" && context?.hours !== "9h") continue;
    return { id: spec.id, questions: spec.build(v) };
  }
  return null;
}
