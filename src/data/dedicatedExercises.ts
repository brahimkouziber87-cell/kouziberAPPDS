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
// 18. مبادئ في المنطق والاستدلالات (الأولى بكالوريا علوم — مطابق لنموذجي الأستاذ كوزيبر A و B)
// ---------------------------------------------------------------------------
const notionsLogique1Bac: DedicatedSpec = {
  id: "NOTIONS_LOGIQUE_1BAC",
  match: /^notions de logique$/i,
  build: (v) => {
    const P =
      v === 0
        ? {
            p1Ar: "$P : « (\\sqrt{5} \\in \\mathbb{N}) \\text{ و } (-5^2 = 25) »$ ؛ $Q : « (\\frac{-4}{2} \\in \\mathbb{Z}) \\text{ أو } (\\sqrt{2} = 4) »$ ؛ $S : « (\\exists x \\in \\mathbb{R}) : x^2 + 2x + 5 = 0 »$",
            p1Fr: "$P : « (\\sqrt{5} \\in \\mathbb{N}) \\text{ et } (-5^2 = 25) »$ ; $Q : « (\\frac{-4}{2} \\in \\mathbb{Z}) \\text{ ou } (\\sqrt{2} = 4) »$ ; $S : « (\\exists x \\in \\mathbb{R}) : x^2 + 2x + 5 = 0 »$",
            s1Ar: "$P$ خاطئة لأن $\\sqrt{5} \\notin \\mathbb{N}$. $Q$ صحيحة لأن $\\frac{-4}{2} = -2 \\in \\mathbb{Z}$. $S$ خاطئة لأن $\\Delta = 4 - 20 = -16 < 0$.",
            s1Fr: "$P$ est fausse ($\\sqrt{5} \\notin \\mathbb{N}$). $Q$ est vraie ($\\frac{-4}{2} = -2 \\in \\mathbb{Z}$). $S$ est fausse ($\\Delta = -16 < 0$).",
            contraQAr: "بين بالاستدلال بمقابل العكس (Contraposée) أن : $(\\forall x \\in \\mathbb{R} \\setminus \\{2\\}) : x \\neq 1 \\implies \\frac{5x - 8}{x - 2} - 1 \\neq 2$.",
            contraQFr: "Montrer par contraposée que : $(\\forall x \\in \\mathbb{R} \\setminus \\{2\\}) : x \\neq 1 \\implies \\frac{5x - 8}{x - 2} - 1 \\neq 2$.",
            contraSAr: "نبين أن $\\frac{5x - 8}{x - 2} - 1 = 2 \\implies x = 1$. لدينا $\\frac{5x - 8}{x - 2} = 3 \\iff 5x - 8 = 3x - 6 \\iff 2x = 2 \\iff x = 1$.",
            contraSFr: "Par contraposée : $\\frac{5x - 8}{x - 2} - 1 = 2 \\iff 5x - 8 = 3(x - 2) \\iff 2x = 2 \\iff x = 1$.",
            disjQAr: "باستعمال فصل الحالات، حل في $\\mathbb{R}$ المعادلة : $18 - 2|x - 2| = 5x + 2$.",
            disjQFr: "En utilisant le raisonnement par disjonction des cas, résoudre dans $\\mathbb{R}$ l'équation : $18 - 2|x - 2| = 5x + 2$.",
            disjSAr: "الحالة 1 ($x \\ge 2$): $18 - 2(x - 2) = 5x + 2 \\iff 7x = 20 \\iff x = \\frac{20}{7} \\ge 2$ (مقبول). الحالة 2 ($x < 2$): $18 + 2(x - 2) = 5x + 2 \\iff 3x = 12 \\iff x = 4 \\notin ]-\\infty, 2[$ (مرفوض). إذن $S = \\left\\{\\frac{20}{7}\\right\\}$.",
            disjSFr: "Cas $x \\ge 2$ : $22 - 2x = 5x + 2 \\iff x = \\frac{20}{7} \\ge 2$ (retenu). Cas $x < 2$ : $14 + 2x = 5x + 2 \\iff x = 4 \\ge 2$ (rejeté). Donc $\\mathcal{S} = \\left\\{\\frac{20}{7}\\right\\}$.",
            recQAr: "بين بالترجع أنه لكل $n \\in \\mathbb{N}$ : $1 + 3 + 3^2 + \\dots + 3^n = \\frac{3^{n+1} - 1}{2}$.",
            recQFr: "Montrer par récurrence que pour tout $n \\in \\mathbb{N}$ : $1 + 3 + 3^2 + \\dots + 3^n = \\frac{3^{n+1} - 1}{2}$.",
            recSAr: "من أجل $n = 0$: $1 = \\frac{3 - 1}{2}$ محققة. نفترض صحتها لـ $n$: $\\sum_{k=0}^{n+1} 3^k = \\frac{3^{n+1} - 1}{2} + 3^{n+1} = \\frac{3 \\cdot 3^{n+1} - 1}{2} = \\frac{3^{n+2} - 1}{2}$.",
            recSFr: "Initialisation ($n = 0$) : $1 = \\frac{3 - 1}{2}$. Hérédité : $\\frac{3^{n+1} - 1}{2} + 3^{n+1} = \\frac{3^{n+2} - 1}{2}$. Vraie pour tout $n \\in \\mathbb{N}$.",
          }
        : {
            p1Ar: "$P : « (\\sqrt{3} \\in \\mathbb{Q}) \\text{ و } (-4^2 = 16) »$ ؛ $Q : « (\\frac{-6}{3} \\in \\mathbb{Z}) \\text{ أو } (\\sqrt{9} = 9) »$ ؛ $S : « (\\exists x \\in \\mathbb{R}) : x^2 - 4x + 7 = 0 »$",
            p1Fr: "$P : « (\\sqrt{3} \\in \\mathbb{Q}) \\text{ et } (-4^2 = 16) »$ ; $Q : « (\\frac{-6}{3} \\in \\mathbb{Z}) \\text{ ou } (\\sqrt{9} = 9) »$ ; $S : « (\\exists x \\in \\mathbb{R}) : x^2 - 4x + 7 = 0 »$",
            s1Ar: "$P$ خاطئة لأن $\\sqrt{3} \\notin \\mathbb{Q}$. $Q$ صحيحة لأن $-2 \\in \\mathbb{Z}$. $S$ خاطئة لأن $\\Delta = 16 - 28 = -12 < 0$.",
            s1Fr: "$P$ est fausse ($\\sqrt{3} \\notin \\mathbb{Q}$). $Q$ est vraie ($-2 \\in \\mathbb{Z}$). $S$ est fausse ($\\Delta = -12 < 0$).",
            contraQAr: "بين بالاستدلال بمقابل العكس أن : $(\\forall x \\in \\mathbb{R} \\setminus \\{1\\}) : x \\neq 3 \\implies \\frac{4x - 6}{x - 1} - 1 \\neq 2$.",
            contraQFr: "Montrer par contraposée que : $(\\forall x \\in \\mathbb{R} \\setminus \\{1\\}) : x \\neq 3 \\implies \\frac{4x - 6}{x - 1} - 1 \\neq 2$.",
            contraSAr: "بمقابل العكس : $\\frac{4x - 6}{x - 1} - 1 = 2 \\iff 4x - 6 = 3(x - 1) \\iff x = 3$.",
            contraSFr: "Par contraposée : $\\frac{4x - 6}{x - 1} = 3 \\iff 4x - 6 = 3x - 3 \\iff x = 3$.",
            disjQAr: "باستعمال فصل الحالات، حل في $\\mathbb{R}$ المعادلة : $15 - 2|x - 1| = 5x + 4$.",
            disjQFr: "En utilisant le raisonnement par disjonction des cas, résoudre dans $\\mathbb{R}$ l'équation : $15 - 2|x - 1| = 5x + 4$.",
            disjSAr: "الحالة 1 ($x \\ge 1$): $17 - 2x = 5x + 4 \\iff x = \\frac{13}{7} \\ge 1$ (مقبول). الحالة 2 ($x < 1$): $13 + 2x = 5x + 4 \\iff x = 3 \\notin ]-\\infty, 1[$ (مرفوض). إذن $S = \\left\\{\\frac{13}{7}\\right\\}$.",
            disjSFr: "Cas $x \\ge 1$ : $17 - 2x = 5x + 4 \\iff x = \\frac{13}{7} \\ge 1$ (retenu). Cas $x < 1$ : $x = 3$ (rejeté). Donc $\\mathcal{S} = \\left\\{\\frac{13}{7}\\right\\}$.",
            recQAr: "بين بالترجع أنه لكل $n \\in \\mathbb{N}$ : $1 + 2 + 2^2 + \\dots + 2^n = 2^{n+1} - 1$.",
            recQFr: "Montrer par récurrence que pour tout $n \\in \\mathbb{N}$ : $1 + 2 + 2^2 + \\dots + 2^n = 2^{n+1} - 1$.",
            recSAr: "من أجل $n = 0$: $1 = 2^1 - 1$. بالافتراض لـ $n$: $(2^{n+1} - 1) + 2^{n+1} = 2 \\cdot 2^{n+1} - 1 = 2^{n+2} - 1$.",
            recSFr: "Initialisation ($n = 0$) : $1 = 2 - 1$. Hérédité : $(2^{n+1} - 1) + 2^{n+1} = 2^{n+2} - 1$.",
          };
    return [
      {
        q: L(`حدد مع التعليل قيمة حقيقة كل عبارة من العبارات التالية : ${P.p1Ar}.`, `Déterminer en justifiant la valeur de vérité des propositions : ${P.p1Fr}.`),
        s: L(P.s1Ar, P.s1Fr),
        c: [C(0.75, "قيم الحقيقة", "Valeurs de vérité"), C(0.75, "سلامة التعليل", "Justification")],
      },
      {
        q: L(P.contraQAr, P.contraQFr),
        s: L(P.contraSAr, P.contraSFr),
        c: [C(0.5, "صياغة مقابل العكس", "Formulation de la contraposée"), C(0.5, "الحل والاستنتاج", "Résolution et conclusion")],
      },
      {
        q: L(P.disjQAr, P.disjQFr),
        s: L(P.disjSAr, P.disjSFr),
        c: [C(0.75, "دراسة الحالتين", "Étude des deux cas"), C(0.75, "مجموعة الحلول", "Ensemble des solutions")],
      },
      {
        q: L(P.recQAr, P.recQFr),
        s: L(P.recSAr, P.recSFr),
        c: [C(0.5, "التحقق من الأساس", "Initialisation"), C(1.0, "الوراثة والاستنتاج", "Hérédité et conclusion")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 19. عموميات حول الدوال وتركيب شلجم وهذلول (الأولى بكالوريا — مطابق لنموذجي A و B)
// ---------------------------------------------------------------------------
const fonctionsComposition1Bac: DedicatedSpec = {
  id: "FONCTIONS_COMPOSITION_1BAC",
  match: /^généralités sur les fonctions numériques$/i,
  build: (v) => {
    const P =
      v === 0
        ? {
            f: "x^2 - 2x",
            g: "\\frac{x + 1}{x + 2}",
            sommet: "\\Omega(1; -1)",
            centre: "I(-2; 1)",
            asymp: "x = -2 \\text{ et } y = 1",
            hExpr: "\\frac{x^2 - 2x + 1}{x^2 - 2x + 2}",
            denomJust: "x^2 - 2x + 2 = (x - 1)^2 + 1 \\ge 1 > 0",
            a: 1,
            fMin: -1,
            gPivot: -2,
            minH: "0",
          }
        : {
            f: "x^2 - 4x + 3",
            g: "\\frac{x + 2}{x + 3}",
            sommet: "\\Omega(2; -1)",
            centre: "I(-3; 1)",
            asymp: "x = -3 \\text{ et } y = 1",
            hExpr: "\\frac{x^2 - 4x + 5}{x^2 - 4x + 6}",
            denomJust: "x^2 - 4x + 6 = (x - 2)^2 + 2 \\ge 2 > 0",
            a: 2,
            fMin: -1,
            gPivot: -3,
            minH: "\\frac{1}{2}",
          };
    return [
      {
        q: L(
          `نعتبر الدالتين $f(x) = ${P.f}$ و $g(x) = ${P.g}$. حدد طبيعة المنحنيين $(C_f)$ و $(C_g)$ وعناصرهما المميزة ثم ضع جدولي تغيرات $f$ و $g$.`,
          `On considère les fonctions $f(x) = ${P.f}$ et $g(x) = ${P.g}$. Donner la nature et les éléments caractéristiques de $(C_f)$ et $(C_g)$ puis dresser les tableaux de variations de $f$ et $g$.`
        ),
        s: L(
          `$(C_f)$ شلجم رأسه $${P.sommet}$ ($f$ تناقصية على $]-\\infty; ${P.a}]$ وتزايدية على $[${P.a}; +\\infty[$). $(C_g)$ هذلول مركزه $${P.centre}$ ومقارباه $${P.asymp}$ ($g$ تزايدية قطعا على $]${P.gPivot}; +\\infty[$).`,
          `$(C_f)$ est une parabole de sommet $${P.sommet}$ ; $(C_g)$ est une hyperbole de centre $${P.centre}$ ($g$ est strictement croissante sur $]${P.gPivot}; +\\infty[$).`
        ),
        c: [C(0.75, "عناصر الشلجم والهذلول", "Éléments de la parabole et de l'hyperbole"), C(0.75, "جدولا التغيرات", "Tableaux de variations")],
      },
      {
        q: L(
          `نضع $h(x) = (g \\circ f)(x)$. حدد مجموعة التعريف $D_h$ وبين أنه لكل $x \\in D_h$ : $h(x) = ${P.hExpr}$.`,
          `Soit $h(x) = (g \\circ f)(x)$. Déterminer l'ensemble de définition $D_h$ et vérifier que pour tout $x \\in D_h$ : $h(x) = ${P.hExpr}$.`
        ),
        s: L(
          `$x \\in D_h \\iff f(x) \\neq ${P.gPivot} \\iff ${P.denomJust}$ وهو محقق لكل $x \\in \\mathbb{R}$، إذن $D_h = \\mathbb{R}$، وبالتعويض نجد $h(x) = ${P.hExpr}$.`,
          `$x \\in D_h \\iff f(x) \\neq ${P.gPivot}$. Or $${P.denomJust}$, donc $D_h = \\mathbb{R}$ et $h(x) = ${P.hExpr}$.`
        ),
        c: [C(0.75, "تحديد $D_h = \\mathbb{R}$", "Détermination de $D_h = \\mathbb{R}$"), C(0.75, "حساب $h(x)$", "Expression de $h(x)$")],
      },
      {
        q: L(
          `باستعمال رتابة مركب دالتين، ادرس رتابة الدالة $h$ على كل من المجالين $[${P.a}; +\\infty[$ و $]-\\infty; ${P.a}]$ ثم ضع جدول تغيراتها.`,
          `En utilisant la monotonie de la composée de deux fonctions, étudier la monotonie de $h$ sur $[${P.a}; +\\infty[$ et sur $]-\\infty; ${P.a}]$, puis dresser son tableau de variations.`
        ),
        s: L(
          `لدينا $f([${P.a}; +\\infty[) = [${P.fMin}; +\\infty[ \\subset ]${P.gPivot}; +\\infty[$. بما أن $f$ و $g$ تزايديتان فإن $h$ تزايدية على $[${P.a}; +\\infty[$، وتناقصية على $]-\\infty; ${P.a}]$ لأن $f$ تناقصية و $g$ تزايدية.`,
          `$f(\\mathbb{R}) = [${P.fMin}; +\\infty[ \\subset ]${P.gPivot}; +\\infty[$ où $g$ est croissante. Donc $h$ a même monotonie que $f$ : décroissante sur $]-\\infty; ${P.a}]$ et croissante sur $[${P.a}; +\\infty[$.`
        ),
        c: [C(0.5, "شرط صورة المجال", "Image de l'intervalle"), C(1.0, "رتابة المركب وجدول التغيرات", "Monotonie de $g \\circ f$ et tableau")],
      },
      {
        q: L(
          `بين أنه لكل $x \\in \\mathbb{R}$ لدينا $${P.minH} \\le h(x) < 1$ وحدد القيمة الدنيا للدالة $h$.`,
          `Montrer que pour tout $x \\in \\mathbb{R}$, $${P.minH} \\le h(x) < 1$, et préciser la valeur minimale de $h$.`
        ),
        s: L(
          `$1 - h(x) = \\frac{1}{f(x) - (${P.gPivot})} > 0$ إذن $h(x) < 1$، ومن جدول التغيرات القيمة الدنيا لـ $h$ على $\\mathbb{R}$ هي $h(${P.a}) = ${P.minH}$.`,
          `$1 - h(x) = \\frac{1}{f(x) - (${P.gPivot})} > 0$ donc $h(x) < 1$, et le minimum global est $h(${P.a}) = ${P.minH}$.`
        ),
        c: [C(0.5, "التأطير بـ $1$", "Majoration par $1$"), C(0.5, "القيمة الدنيا", "Minimum global")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 20. المجموعات والقوى والجذور المركبة (الجذع المشترك العلمي — مطابق لـ CC2beta)
// ---------------------------------------------------------------------------
const ensemblesNombresTcs: DedicatedSpec = {
  id: "ENSEMBLES_NOMBRES_TCS",
  match: /^les ensembles de nombres/i,
  build: (v) => {
    const R =
      v === 0
        ? {
            a: 7,
            b: 10,
            sxy2: 14,
            xy: 3,
            sumSq: 20,
            sumSimp: "2\\sqrt{5}",
            nPow: "\\frac{(4^{n+2} + 4^n)^2}{(2^{2n} - 2^{2n+1})^2}",
            nVal: "289",
          }
        : {
            a: 8,
            b: 15,
            sxy2: 16,
            xy: 2,
            sumSq: 20,
            sumSimp: "2\\sqrt{5}",
            nPow: "\\frac{(9^{n+1} + 9^n)^2}{(3^{2n+1} - 3^{2n})^2}",
            nVal: "25",
          };
    return [
      {
        q: L(
          `بسط العدد $A = (5^2)^{-4} \\times 25^3 \\times \\left(\\frac{1}{10}\\right)^{12} \\times 8^6$ واكتبه على شكل قوى لعددين أوليين.`,
          `Simplifier $A = (5^2)^{-4} \\times 25^3 \\times \\left(\\frac{1}{10}\\right)^{12} \\times 8^6$ sous forme de puissances de nombres premiers.`
        ),
        s: L(
          `$A = 5^{-8} \\times 5^6 \\times 2^{-12} \\times 5^{-12} \\times 2^{18} = 2^{6} \\times 5^{-14} = \\frac{2^6}{5^{14}}$.`,
          `$A = 5^{-8+6-12} \\times 2^{-12+18} = \\frac{2^6}{5^{14}}$.`
        ),
        c: [C(0.5, "تفكيك الأساسات", "Décomposition des bases"), C(0.5, "قواعد القوى والنتيجة", "Règles de puissances")],
      },
      {
        q: L(
          `ليكن $n \\in \\mathbb{N}$، بين أن العدد $B = ${R.nPow}$ عدد صحيح طبيعي.`,
          `Soit $n \\in \\mathbb{N}$, montrer que le nombre $B = ${R.nPow}$ appartient à $\\mathbb{N}$.`
        ),
        s: L(
          `بالتعميل بالقوة المشتركة في البسط والمقام تختزل القوة كلياً فنجد $B = ${R.nVal} \\in \\mathbb{N}$.`,
          `En factorisant par la puissance commune au numérateur et au dénominateur, on obtient $B = ${R.nVal} \\in \\mathbb{N}$.`
        ),
        c: [C(0.5, "التعميل بالقوة المشتركة", "Factorisation"), C(0.5, "الاختزال والاستنتاج", "Simplification")],
      },
      {
        q: L(
          `عمل التعبير الجبري التالي : $E(x) = x^3 + 1 + 2(x^2 - 1) - (x + 1)$.`,
          `Factoriser l'expression : $E(x) = x^3 + 1 + 2(x^2 - 1) - (x + 1)$.`
        ),
        s: L(
          `$E(x) = (x + 1)(x^2 - x + 1) + 2(x + 1)(x - 1) - (x + 1) = (x + 1)(x^2 + x - 2) = (x + 1)(x - 1)(x + 2)$.`,
          `$E(x) = (x + 1)[(x^2 - x + 1) + 2(x - 1) - 1] = (x + 1)(x^2 + x - 2) = (x + 1)(x - 1)(x + 2)$.`
        ),
        c: [C(0.5, "المتطابقة $x^3+1$ والتعميل بـ $(x+1)$", "Identité $x^3+1$ et facteur $(x+1)$"), C(0.5, "التعميل النهائي", "Factorisation complète")],
      },
      {
        q: L(
          `نضع $x = \\sqrt{${R.a} - 2\\sqrt{${R.b}}}$ و $y = \\sqrt{${R.a} + 2\\sqrt{${R.b}}}$. احسب $x^2 + y^2$ و $xy$ ثم استنتج قيمة مبسطة للمجموع $x + y$.`,
          `On pose $x = \\sqrt{${R.a} - 2\\sqrt{${R.b}}}$ et $y = \\sqrt{${R.a} + 2\\sqrt{${R.b}}}$. Calculer $x^2 + y^2$ et $xy$, puis en déduire la valeur simplifiée de $x + y$.`
        ),
        s: L(
          `$x^2 + y^2 = ${R.sxy2}$ و $xy = \\sqrt{${R.a}^2 - 4 \\times ${R.b}} = ${R.xy}$. ومنه $(x + y)^2 = x^2 + y^2 + 2xy = ${R.sumSq}$، وبما أن $x + y > 0$ فإن $x + y = ${R.sumSimp}$.`,
          `$x^2 + y^2 = ${R.sxy2}$ et $xy = ${R.xy}$, d'où $(x + y)^2 = ${R.sumSq}$. Comme $x + y > 0$, $x + y = ${R.sumSimp}$.`
        ),
        c: [C(0.5, "حساب $x^2+y^2$ و $xy$", "Calcul de $x^2+y^2$ et $xy$"), C(0.5, "استنتاج $x+y$", "Déduction de $x+y$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 21. الترتيب والمجالات والتأطير في R (الجذع المشترك — مطابق لـ CC2beta)
// ---------------------------------------------------------------------------
const ordreDansRTcs: DedicatedSpec = {
  id: "ORDRE_DANS_R_TCS",
  match: /^l'ordre dans r$/i,
  build: (v) => {
    const O =
      v === 0
        ? {
            I: "[2; 6[",
            c: 1,
            r: 3,
            J: "[-2; 4]",
            inter: "[2; 4]",
            union: "[-2; 6[",
            eqA: 3,
            num: "2x + 5",
            k: 2,
            rem: 3,
            d1: "\\frac{7}{4} \\le A(x) \\le \\frac{11}{2}",
            amp1: "3,75",
            d2: "\\frac{11}{4} \\le A(x) \\le \\frac{7}{2}",
            amp2: "0,75",
          }
        : {
            I: "[1; 5[",
            c: 0,
            r: 3,
            J: "[-3; 3]",
            inter: "[1; 3]",
            union: "[-3; 5[",
            eqA: 2,
            num: "3x + 7",
            k: 3,
            rem: 4,
            d1: "\\frac{5}{2} \\le A(x) \\le 8",
            amp1: "5,5",
            d2: "4 \\le A(x) \\le 5",
            amp2: "1",
          };
    return [
      {
        q: L(
          `نعتبر المجال $I = ${O.I}$ والمجموعة $J = \\{x \\in \\mathbb{R} \\mid |x - ${O.c}| \\le ${O.r}\\}$. اكتب $J$ على شكل مجال محدداً مركزه وشعاعه، ثم حدد $I \\cap J$ و $I \\cup J$.`,
          `Soient $I = ${O.I}$ et $J = \\{x \\in \\mathbb{R} \\mid |x - ${O.c}| \\le ${O.r}\\}$. Écrire $J$ sous forme d'intervalle (préciser centre et rayon) puis déterminer $I \\cap J$ et $I \\cup J$.`
        ),
        s: L(
          `$J = ${O.J}$ (مركزه $${O.c}$ وشعاعه $${O.r}$). التقاطع $I \\cap J = ${O.inter}$ والاتحاد $I \\cup J = ${O.union}$.`,
          `$J = ${O.J}$ (centre $${O.c}$, rayon $${O.r}$). On obtient $I \\cap J = ${O.inter}$ et $I \\cup J = ${O.union}$.`
        ),
        c: [C(0.5, "كتابة $J$ وعناصره", "Intervalle $J$"), C(0.5, "التقاطع والاتحاد", "$I \\cap J$ et $I \\cup J$")],
      },
      {
        q: L(
          `حل في $\\mathbb{R}$ المعادلة : $|x - ${O.eqA}| = |${2 * O.eqA} - 2x|$.`,
          `Résoudre dans $\\mathbb{R}$ l'équation : $|x - ${O.eqA}| = |${2 * O.eqA} - 2x|$.`
        ),
        s: L(
          `$|x - ${O.eqA}| = 2|x - ${O.eqA}| \\iff |x - ${O.eqA}| = 0 \\iff x = ${O.eqA}$، إذن $S = \\{${O.eqA}\\}$.`,
          `$|x - ${O.eqA}| = 2|x - ${O.eqA}| \\iff |x - ${O.eqA}| = 0 \\iff x = ${O.eqA}$, donc $\\mathcal{S} = \\{${O.eqA}\\}$.`
        ),
        c: [C(0.5, "استعمال $|{-2}u| = 2|u|$", "Propriété de la valeur absolue"), C(0.25, "الحل", "Solution")],
      },
      {
        q: L(
          `ليكن $x \\in [1; 3]$ ونضع $A(x) = \\frac{${O.num}}{x + 1}$. أعط تأطيراً أولاً للعدد $A(x)$ بتأطير البسط والمقام مباشرة، واحسب سعته.`,
          `Soit $x \\in [1; 3]$ et $A(x) = \\frac{${O.num}}{x + 1}$. Donner un premier encadrement de $A(x)$ par encadrement direct du numérateur et du dénominateur, et calculer son amplitude.`
        ),
        s: L(
          `لدينا $2 \\le x + 1 \\le 4$ أي $\\frac{1}{4} \\le \\frac{1}{x+1} \\le \\frac{1}{2}$، وبالضرب في تأطير البسط الموجب نجد $${O.d1}$ وسعته $${O.amp1}$.`,
          `Avec $\\frac{1}{4} \\le \\frac{1}{x+1} \\le \\frac{1}{2}$, le produit donne $${O.d1}$ d'amplitude $${O.amp1}$.`
        ),
        c: [C(0.75, "تأطير البسط والمقلوب والجداء", "Encadrement direct"), C(0.25, "حساب السعة", "Amplitude")],
      },
      {
        q: L(
          `تحقق أن $A(x) = ${O.k} + \\frac{${O.rem}}{x + 1}$، واستنتج تأطيراً ثانياً لـ $A(x)$ ثم قارن دقة التأطيرين.`,
          `Vérifier que $A(x) = ${O.k} + \\frac{${O.rem}}{x + 1}$, en déduire un second encadrement de $A(x)$ et comparer la précision des deux encadrements.`
        ),
        s: L(
          `$${O.k} + \\frac{${O.rem}}{x + 1} = \\frac{${O.num}}{x + 1} = A(x)$. ومنه $${O.d2}$ وسعته $${O.amp2} < ${O.amp1}$، إذن التأطير الثاني أكثر دقة.`,
          `L'égalité est immédiate et donne $${O.d2}$ d'amplitude $${O.amp2} < ${O.amp1}$ : le second encadrement est plus précis.`
        ),
        c: [C(0.5, "التفكيك والتأطير الثاني", "Décomposition et 2e encadrement"), C(0.5, "مقارنة السعتين", "Comparaison des amplitudes")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 22. المستقيم في المستوى (الجذع المشترك العلمي — مطابق لـ CC2beta)
// ---------------------------------------------------------------------------
const droitePlanTcs: DedicatedSpec = {
  id: "DROITE_PLAN_TCS",
  match: /^la droite dans le plan/i,
  exclude: /lettres/i,
  build: (v) => {
    const G =
      v === 0
        ? {
            pts: "A(5; -2),\\; B(3; 1),\\; C(4; 2),\\; D(1; 4)",
            ab: "(-2; 3)",
            ad: "(-4; 6)",
            eqAB: "3x + 2y - 11 = 0",
            D: "2x - y + 5 = 0",
            Delta: "\\begin{cases} x = 4 + 3t \\\\ y = 3 + t \\end{cases}",
            Dp: "\\begin{cases} x = 4 + t \\\\ y = 2 + 2t \\end{cases}",
            tVal: "-2",
            I: "I(-2; 1)",
            T: "3x + my + 3 = 0",
            mVal: "-\\frac{3}{2}",
          }
        : {
            pts: "A(1; 2),\\; B(3; -1),\\; C(2; 3),\\; D(5; -4)",
            ab: "(2; -3)",
            ad: "(4; -6)",
            eqAB: "3x + 2y - 7 = 0",
            D: "x - 2y + 3 = 0",
            Delta: "\\begin{cases} x = 1 + t \\\\ y = -1 + 2t \\end{cases}",
            Dp: "\\begin{cases} x = 2 + 2t \\\\ y = 3 + t \\end{cases}",
            tVal: "2",
            I: "I(3; 3)",
            T: "mx + 4y - 1 = 0",
            mVal: "-2",
          };
    return [
      {
        q: L(
          `في معلم متعامد ممنظم $(O; \\vec{i}; \\vec{j})$ نعتبر النقط $${G.pts}$. احسب $\\det(\\overrightarrow{AB}, \\overrightarrow{AD})$ واستنتج استقامية $A, B, D$ ثم حدد معادلة ديكارتية للمستقيم $(AB)$.`,
          `Dans un repère orthonormé $(O; \\vec{i}; \\vec{j})$, on donne $${G.pts}$. Calculer $\\det(\\overrightarrow{AB}, \\overrightarrow{AD})$, conclure et déterminer une équation cartésienne de $(AB)$.`
        ),
        s: L(
          `$\\overrightarrow{AB}${G.ab}$ و $\\overrightarrow{AD}${G.ad}$، إذن $\\det(\\overrightarrow{AB}, \\overrightarrow{AD}) = 0$ فالنقط $A, B, D$ مستقيمية، ومعادلة $(AB)$ هي $${G.eqAB}$.`,
          `$\\overrightarrow{AB}${G.ab}$ et $\\overrightarrow{AD}${G.ad}$, $\\det = 0$ donc $A, B, D$ alignés, et $(AB) : ${G.eqAB}$.`
        ),
        c: [C(0.5, "المحددة والاستقامية", "Déterminant et alignement"), C(0.5, "معادلة $(AB)$", "Équation de $(AB)$")],
      },
      {
        q: L(
          `نعتبر المستقيمين $(D) : ${G.D}$ و $(\\Delta) : ${G.Delta}\\;(t \\in \\mathbb{R})$. حدد تمثيلاً بارامترياً للمستقيم $(D')$ المار من $C$ والموازي لـ $(D)$.`,
          `On considère $(D) : ${G.D}$ et $(\\Delta) : ${G.Delta}\\;(t \\in \\mathbb{R})$. Déterminer une représentation paramétrique de la droite $(D')$ passant par $C$ et parallèle à $(D)$.`
        ),
        s: L(
          `للمستقيمين $(D')$ و $(D)$ نفس المتجهة الموجهة، إذن $(D') : ${G.Dp}\\;(t \\in \\mathbb{R})$.`,
          `$(D')$ a même vecteur directeur que $(D)$ et passe par $C$, d'où $(D') : ${G.Dp}\\;(t \\in \\mathbb{R})$.`
        ),
        c: [C(0.25, "المتجهة الموجهة لـ $(D)$", "Vecteur directeur"), C(0.5, "التمثيل البارامتري لـ $(D')$", "Représentation paramétrique")],
      },
      {
        q: L(
          `بين أن المستقيمين $(D)$ و $(\\Delta)$ متقاطعان وحدد زوج إحداثيتي نقطة تقاطعهما $I$.`,
          `Montrer que $(D)$ et $(\\Delta)$ sont sécantes et déterminer les coordonnées de leur point d'intersection $I$.`
        ),
        s: L(
          `محددة متجهتيهما الموجهتين غير منعدمة فهما متقاطعان؛ وبالتعويض في معادلة $(D)$ نجد $t = ${G.tVal}$ ومنه $${G.I}$.`,
          `Les vecteurs directeurs ne sont pas colinéaires ; en reportant dans $(D)$ on trouve $t = ${G.tVal}$, soit $${G.I}$.`
        ),
        c: [C(0.5, "إثبات التقاطع", "Justification de l'intersection"), C(0.5, "إحداثيتا $I$", "Coordonnées de $I$")],
      },
      {
        q: L(
          `حدد قيمة الوسيط الحقيقي $m$ لكي يكون المستقيم $(T) : ${G.T}$ موازياً للمستقيم $(D)$.`,
          `Déterminer la valeur du réel $m$ pour laquelle la droite $(T) : ${G.T}$ est parallèle à $(D)$.`
        ),
        s: L(
          `التوازي يكافئ انعدام محددة معاملي المستقيمين، ومنه $m = ${G.mVal}$.`,
          `Le parallélisme équivaut à la colinéarité des vecteurs normaux, ce qui donne $m = ${G.mVal}$.`
        ),
        c: [C(0.5, "شرط التوازي", "Condition de parallélisme"), C(0.25, "قيمة $m$", "Valeur de $m$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 23. الإسقاط في المستوى (الجذع المشترك — مطابق لـ CC1alpha مع تمايز A و B)
// ---------------------------------------------------------------------------
const projectionPlanTcs: DedicatedSpec = {
  id: "PROJECTION_PLAN_TCS",
  match: /projection dans le plan/i,
  build: (v) => {
    const k = v === 0 ? "2" : "3";
    const den = v === 0 ? "3" : "4";
    return [
      {
        q: L(
          `ليكن $ABC$ مثلثاً و $M$ منتصف القطعة $[AB]$، وليكن $p$ الإسقاط على المستقيم $(BC)$ بتوازٍ مع المستقيم $(AC)$. أنشئ شكلاً مناسباً وحدد $p(A)$ و $p(B)$ و $p(C)$.`,
          `Soit $ABC$ un triangle, $M$ le milieu de $[AB]$, et $p$ la projection sur $(BC)$ parallèlement à $(AC)$. Construire une figure et déterminer $p(A)$, $p(B)$ et $p(C)$.`
        ),
        s: L(
          `بما أن $B, C \\in (BC)$ فإن $p(B) = B$ و $p(C) = C$، وبما أن $(AC)$ يوازي اتجاه الإسقاط و $C \\in (BC)$ فإن $p(A) = C$.`,
          `$B, C \\in (BC)$ donc $p(B) = B$ et $p(C) = C$ ; $(AC) \\parallel (AC)$ et $C \\in (BC)$ donc $p(A) = C$.`
        ),
        c: [C(0.25, "إنشاء الشكل", "Figure"), C(0.75, "صور $A, B, C$", "Images de $A, B, C$")],
      },
      {
        q: L(
          `حدد معللاً جوابك النقطة $M' = p(M)$.`,
          `Déterminer en justifiant le point $M' = p(M)$.`
        ),
        s: L(
          `بما أن $M$ منتصف $[AB]$ والإسقاط يحافظ على المنتصف، فإن $M' = p(M)$ هي منتصف $[p(A)p(B)]$ أي منتصف القطعة $[CB]$.`,
          `$M$ est le milieu de $[AB]$ et la projection conserve le milieu, donc $M'$ est le milieu de $[CB]$.`
        ),
        c: [C(0.5, "خاصية الحفاظ على المنتصف", "Conservation du milieu"), C(0.5, "تحديد $M'$", "Position de $M'$")],
      },
      {
        q: L(
          `نعتبر النقطة $N$ بحيث $\\overrightarrow{AN} = \\frac{${k}}{${den}}\\overrightarrow{AB}$ ونضع $N' = p(N)$. عبر عن $\\overrightarrow{CN'}$ بدلالة $\\overrightarrow{CB}$.`,
          `Soit $N$ le point défini par $\\overrightarrow{AN} = \\frac{${k}}{${den}}\\overrightarrow{AB}$ et $N' = p(N)$. Exprimer $\\overrightarrow{CN'}$ en fonction de $\\overrightarrow{CB}$.`
        ),
        s: L(
          `الإسقاط $p$ يحافظ على معامل الاستقامية، وبما أن $p(A)=C$ و $p(B)=B$ و $p(N)=N'$ فإن $\\overrightarrow{CN'} = \\frac{${k}}{${den}}\\overrightarrow{CB}$.`,
          `La projection conserve le coefficient de colinéarité : avec $p(A)=C$ et $p(B)=B$, on a $\\overrightarrow{CN'} = \\frac{${k}}{${den}}\\overrightarrow{CB}$.`
        ),
        c: [C(0.5, "الحفاظ على معامل الاستقامية", "Conservation du coefficient"), C(0.5, "العلاقة المتجهية", "Relation vectorielle")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 24. الحدوديات (الجذع المشترك العلمي — مطابق لـ CC3alpha)
// ---------------------------------------------------------------------------
const polynomesTcs: DedicatedSpec = {
  id: "POLYNOMES_TCS",
  match: /^les polynômes$/i,
  build: (v) => {
    const P =
      v === 0
        ? {
            expr: "2x^3 + 3x^2 - 3x - 2",
            x0: 2,
            rem: 20,
            Q: "2x^2 + 5x + 2",
            fact: "(x - 1)(x + 2)(2x + 1)",
            roots: "\\left\\{-2;\\; -\\frac{1}{2};\\; 1\\right\\}",
          }
        : {
            expr: "3x^3 + 7x^2 - 7x - 3",
            x0: 2,
            rem: 35,
            Q: "3x^2 + 10x + 3",
            fact: "(x - 1)(x + 3)(3x + 1)",
            roots: "\\left\\{-3;\\; -\\frac{1}{3};\\; 1\\right\\}",
          };
    return [
      {
        q: L(
          `نعتبر الحدودية $P(x) = ${P.expr}$. حدد باقي القسمة الإقليدية لـ $P(x)$ على $(x - ${P.x0})$ ثم تحقق أن $1$ جذر لـ $P(x)$.`,
          `Soit le polynôme $P(x) = ${P.expr}$. Déterminer le reste de la division euclidienne de $P(x)$ par $(x - ${P.x0})$ et vérifier que $1$ est racine de $P(x)$.`
        ),
        s: L(
          `الباقي هو $P(${P.x0}) = ${P.rem}$. ولدينا $P(1) = 0$ إذن $1$ جذر للحدودية $P(x)$.`,
          `Le reste vaut $P(${P.x0}) = ${P.rem}$. De plus $P(1) = 0$, donc $1$ est racine de $P(x)$.`
        ),
        c: [C(0.5, "حساب الباقي $P(${P.x0})$", "Calcul du reste"), C(0.5, "التحقق من الجذر $1$", "Racine $1$")],
      },
      {
        q: L(
          `بين أنه إذا كان العدد غير المنعدم $a$ جذراً للحدودية $P(x)$ فإن $\\frac{1}{a}$ جذر لها أيضاً.`,
          `Montrer que si un réel non nul $a$ est racine de $P(x)$, alors $\\frac{1}{a}$ est également racine de $P(x)$.`
        ),
        s: L(
          `بحساب $P\\left(\\frac{1}{a}\\right)$ وتوحيد المقام بـ $a^3$ نجد $P\\left(\\frac{1}{a}\\right) = -\\frac{P(a)}{a^3} = 0$، إذن $\\frac{1}{a}$ جذر لـ $P(x)$.`,
          `En calculant $P(1/a)$, on obtient $P\\left(\\frac{1}{a}\\right) = -\\frac{P(a)}{a^3} = 0$, donc $\\frac{1}{a}$ est racine de $P$.`
        ),
        c: [C(0.75, "حساب $P(1/a) = -P(a)/a^3$", "Relation $P(1/a) = -P(a)/a^3$"), C(0.25, "الاستنتاج", "Conclusion")],
      },
      {
        q: L(
          `أنجز القسمة الإقليدية لـ $P(x)$ على $(x - 1)$ ثم عمل $P(x)$ إلى جداء حدوديات من الدرجة الأولى.`,
          `Effectuer la division euclidienne de $P(x)$ par $(x - 1)$, puis factoriser $P(x)$ en produit de binômes du premier degré.`
        ),
        s: L(
          `$P(x) = (x - 1)(${P.Q}) = ${P.fact}$.`,
          `$P(x) = (x - 1)(${P.Q}) = ${P.fact}$.`
        ),
        c: [C(0.75, "خارج القسمة الإقليدية", "Quotient euclidien"), C(0.75, "التعميل التام", "Factorisation complète")],
      },
      {
        q: L(
          `حل في $\\mathbb{R}$ المعادلة $P(x) = 0$ ثم ضع جدول إشارة $P(x)$ على $\\mathbb{R}$.`,
          `Résoudre dans $\\mathbb{R}$ l'équation $P(x) = 0$ puis dresser le tableau de signe de $P(x)$.`
        ),
        s: L(
          `مجموعة حلول $P(x) = 0$ هي $S = ${P.roots}$، وتكون $P(x) \\ge 0$ عندما يكون عدد العوامل السالبة زوجياً.`,
          `$\\mathcal{S} = ${P.roots}$, et le tableau de signe s'obtient par produit des signes des trois facteurs.`
        ),
        c: [C(0.5, "مجموعة الحلول", "Solutions de $P(x)=0$"), C(0.5, "جدول الإشارة", "Tableau de signe")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 25. المعادلات والمتراجحات والنظمات (الجذع المشترك العلمي — مطابق لـ CC3alpha)
// ---------------------------------------------------------------------------
const equationsSystemesTcs: DedicatedSpec = {
  id: "EQUATIONS_SYSTEMES_TCS",
  match: /^équations, inéquations et systèmes$/i,
  build: (v) => {
    const E =
      v === 0
        ? {
            P: "x^4 + x^3 - 11x^2 - 9x + 18",
            f1: "x^2 - 9",
            Q: "x^2 + x - 2",
            delta: 9,
            qRoots: "1 \\text{ et } -2",
            posSet: "]-\\infty; -3[ \\cup ]-2; 1[ \\cup ]3; +\\infty[",
            sys1: "\\begin{cases} 3X + Y = 5 \\\\ X - 2Y = -3 \\end{cases}",
            XY: "(1; 2)",
            sys2: "\\begin{cases} \\frac{3}{x + 1} + \\frac{1}{y} = 5 \\\\ \\frac{1}{x + 1} - \\frac{2}{y} = -3 \\end{cases}",
            xy: "\\left(0;\\; \\frac{1}{2}\\right)",
          }
        : {
            P: "x^4 + x^3 - 7x^2 - x + 6",
            f1: "x^2 - 1",
            Q: "x^2 + x - 6",
            delta: 25,
            qRoots: "2 \\text{ et } -3",
            posSet: "]-\\infty; -3[ \\cup ]-1; 1[ \\cup ]2; +\\infty[",
            sys1: "\\begin{cases} 2X + Y = 7 \\\\ X - 3Y = -7 \\end{cases}",
            XY: "(2; 3)",
            sys2: "\\begin{cases} \\frac{2}{x - 1} + \\frac{1}{y} = 7 \\\\ \\frac{1}{x - 1} - \\frac{3}{y} = -7 \\end{cases}",
            xy: "\\left(\\frac{3}{2};\\; \\frac{1}{3}\\right)",
          };
    return [
      {
        q: L(
          `نعتبر الحدودية $P(x) = ${E.P}$. تحقق أن $P(x) = (${E.f1})(${E.Q})$ ثم حل في $\\mathbb{R}$ المعادلة $${E.Q} = 0$.`,
          `Soit $P(x) = ${E.P}$. Vérifier que $P(x) = (${E.f1})(${E.Q})$, puis résoudre dans $\\mathbb{R}$ l'équation $${E.Q} = 0$.`
        ),
        s: L(
          `بالنشر والتبسيط تتحقق المساواة. مميز $${E.Q}$ هو $\\Delta = ${E.delta} > 0$ وحلاها هما $${E.qRoots}$.`,
          `Le développement confirme l'égalité. $\\Delta = ${E.delta} > 0$, racines : $${E.qRoots}$.`
        ),
        c: [C(0.5, "التحقق بالنشر", "Vérification"), C(0.75, "حساب $\\Delta$ والجذرين", "Discriminant et racines")],
      },
      {
        q: L(
          `ضع جدول إشارة $P(x)$ على $\\mathbb{R}$ ثم استنتج مجموعة حلول المتراجحة $P(x) > 0$.`,
          `Dresser le tableau de signe de $P(x)$ sur $\\mathbb{R}$ et en déduire l'ensemble des solutions de $P(x) > 0$.`
        ),
        s: L(
          `جذور $P(x)$ الأربعة مرتبة، ومن جدول الإشارة نجد $S = ${E.posSet}$.`,
          `D'après le tableau de signe du produit, $\\mathcal{S} = ${E.posSet}$.`
        ),
        c: [C(0.75, "جدول الإشارة", "Tableau de signe"), C(0.5, "حل المتراجحة", "Ensemble des solutions")],
      },
      {
        q: L(
          `حل في $\\mathbb{R}^2$ النظمة الخطية : $${E.sys1}$.`,
          `Résoudre dans $\\mathbb{R}^2$ le système linéaire : $${E.sys1}$.`
        ),
        s: L(
          `محددة النظمة غير منعدمة، وبالتأليفة الخطية نجد الزوج الوحيد $(X; Y) = ${E.XY}$.`,
          `Le déterminant est non nul ; par combinaison linéaire on obtient l'unique couple $(X; Y) = ${E.XY}$.`
        ),
        c: [C(0.5, "المحددة أو التأليفة", "Déterminant / combinaison"), C(0.5, "الزوج $(X; Y)$", "Couple $(X; Y)$")],
      },
      {
        q: L(
          `استنتج في $\\mathbb{R}^2$ حلول النظمة : $${E.sys2}$.`,
          `En déduire dans $\\mathbb{R}^2$ les solutions du système : $${E.sys2}$.`
        ),
        s: L(
          `بوضع التغيير المناسب للمتغيرين ومطابقة الزوج $${E.XY}$ نجد الحل الوحيد $(x; y) = ${E.xy}$.`,
          `Par changement d'inconnues ramenant à $(X; Y) = ${E.XY}$, l'unique solution est $(x; y) = ${E.xy}$.`
        ),
        c: [C(0.5, "تغيير المتغير", "Changement de variable"), C(0.5, "استنتاج $(x; y)$", "Couple $(x; y)$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 26. عموميات حول الدوال والقراءة المبيانية لشلجم (الجذع المشترك — مطابق لـ CC5alpha)
// ---------------------------------------------------------------------------
const fonctionsLectureGraphiqueTcs: DedicatedSpec = {
  id: "FONCTIONS_LECTURE_GRAPHIQUE_TCS",
  match: /^généralités sur les fonctions numériques \(partie 1\)$/i,
  build: (v) => {
    const F =
      v === 0
        ? {
            c2: 4,
            c: 2,
            sommet: "\\Omega(1; -4)",
            pt0: "A(0; -3)",
            canon: "(x - 1)^2 - 4",
            dev: "x^2 - 2x - 3",
            abc: "a = 1,\\; b = -2,\\; c = -3",
          }
        : {
            c2: 9,
            c: 3,
            sommet: "\\Omega(1; 4)",
            pt0: "A(0; 3)",
            canon: "-(x - 1)^2 + 4",
            dev: "-x^2 + 2x + 3",
            abc: "a = -1,\\; b = 2,\\; c = 3",
          };
    return [
      {
        q: L(
          `نعتبر الدالة $f$ المعرفة بـ : $f(x) = x + \\frac{${F.c2}}{x}$. حدد $D_f$ وبين أن $f$ دالة فردية، ثم بين أنه لكل عددين غير منعدمين ومختلفين $a$ و $b$ : $\\frac{f(b) - f(a)}{b - a} = \\frac{ab - ${F.c2}}{ab}$.`,
          `Soit $f$ la fonction définie par : $f(x) = x + \\frac{${F.c2}}{x}$. Déterminer $D_f$, montrer que $f$ est impaire et vérifier que pour tous réels non nuls distincts $a$ et $b$ : $\\frac{f(b) - f(a)}{b - a} = \\frac{ab - ${F.c2}}{ab}$.`
        ),
        s: L(
          `$D_f = \\mathbb{R}^*$ متماثل بالنسبة لـ $0$ و $f(-x) = -f(x)$ فالدالة فردية. ومعدل التغير هو $1 - \\frac{${F.c2}}{ab} = \\frac{ab - ${F.c2}}{ab}$.`,
          `$D_f = \\mathbb{R}^*$, $f(-x) = -f(x)$ donc $f$ est impaire, et $\\frac{f(b) - f(a)}{b - a} = 1 - \\frac{${F.c2}}{ab} = \\frac{ab - ${F.c2}}{ab}$.`
        ),
        c: [C(0.5, "$D_f$ والفردية", "$D_f$ et imparité"), C(0.75, "حساب معدل التغير", "Taux de variation")],
      },
      {
        q: L(
          `ادرس تغيرات $f$ على كل من المجالين $]0; ${F.c}]$ و $[${F.c}; +\\infty[$، ثم استنتج تغيراتها على $[-${F.c}; 0[$ و $]-\\infty; -${F.c}]$ وضع جدول تغيراتها.`,
          `Étudier les variations de $f$ sur $]0; ${F.c}]$ et sur $[${F.c}; +\\infty[$, en déduire ses variations sur $[-${F.c}; 0[$ et $]-\\infty; -${F.c}]$, puis dresser son tableau de variations.`
        ),
        s: L(
          `على $[${F.c}; +\\infty[$ لدينا $ab > ${F.c2}$ فالدالة تزايدية، وعلى $]0; ${F.c}]$ لدينا $0 < ab < ${F.c2}$ فالدالة تناقصية؛ وبما أن $f$ فردية تحافظ على نفس الرتابة على المجالات المماثلة.`,
          `$f$ est décroissante sur $]0; ${F.c}]$ et croissante sur $[${F.c}; +\\infty[$ ; par imparité, elle garde le même sens sur $[-${F.c}; 0[$ et $]-\\infty; -${F.c}]$.`
        ),
        c: [C(0.75, "الرتابة على $\\mathbb{R}^{*+}$", "Variations sur $\\mathbb{R}^{*+}$"), C(0.75, "الاستنتاج بالفردية والجدول", "Imparité et tableau")],
      },
      {
        q: L(
          `قراءة مبيانية لشلجم $(C_g)$ : يمثل المنحنى $(C_g)$ دالة حدودية $g(x) = ax^2 + bx + c$ رأسها $${F.sommet}$ وتمر من النقطة $${F.pt0}$. حدد الشكل القانوني للدالة $g$ واستنتج الأعداد $a$ و $b$ و $c$ ثم حل مبيانياً $g(x) = 0$.`,
          `Lecture graphique de la parabole $(C_g)$ : la parabole $(C_g)$ d'une fonction $g(x) = ax^2 + bx + c$ a pour sommet $${F.sommet}$ et passe par $${F.pt0}$. Déterminer la forme canonique de $g$, les réels $a, b, c$ et les solutions de $g(x) = 0$.`
        ),
        s: L(
          `$g(x) = a(x - 1)^2 + (${v === 0 ? "-4" : "4"})$ وبالتعويض بـ $${F.pt0}$ نجد $g(x) = ${F.canon} = ${F.dev}$ أي $${F.abc}$، وحلا $g(x) = 0$ هما $-1$ و $3$.`,
          `Forme canonique : $g(x) = ${F.canon} = ${F.dev}$, soit $${F.abc}$, et $g(x) = 0$ a pour solutions $-1$ et $3$.`
        ),
        c: [C(0.75, "الشكل القانوني والمعاملات", "Forme canonique et $a,b,c$"), C(0.5, "حلول $g(x)=0$", "Solutions graphiques")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 27. الاتصال ومبرهنة القيم الوسطية والدالة العكسية (الثانية بكالوريا علوم الحياة والأرض والتقنية — مطابق لـ 01-a.tex و CC1alpha)
// ---------------------------------------------------------------------------
const continuiteTviReciproque2Bac: DedicatedSpec = {
  id: "CONTINUITE_TVI_RECIPROQUE_2BAC",
  match: /continuité.*fonction réciproque/i,
  build: (v) => {
    const K =
      v === 0
        ? {
            lim1: "\\lim_{x \\to 0} \\frac{\\sqrt[3]{x + 8} - 2}{x}",
            res1: "\\frac{1}{12}",
            lim2: "\\lim_{x \\to +\\infty} \\left(\\sqrt[3]{8x^3 + x^2 + 7} - 2x\\right)",
            res2: "\\frac{1}{12}",
            h: "x^3 + 2x - 2",
            iv: "]0; 1[",
            dich: "0,75 < \\alpha < 1",
            a: 1,
            piv: 2,
            jMin: 0,
            recip: "(\\sqrt{x} + 1)^2 + 1",
          }
        : {
            lim1: "\\lim_{x \\to 0} \\frac{\\sqrt[3]{x + 27} - 3}{x}",
            res1: "\\frac{1}{27}",
            lim2: "\\lim_{x \\to +\\infty} \\left(\\sqrt[3]{27x^3 + 9x^2 + 1} - 3x\\right)",
            res2: "\\frac{1}{3}",
            h: "x^3 + 3x - 5",
            iv: "]1; 2[",
            dich: "1 < \\alpha < 1,25",
            a: 2,
            piv: 3,
            jMin: 1,
            recip: "(\\sqrt{x - 1} + 1)^2 + 2",
          };
    return [
      {
        q: L(
          `احسب النهايتين التاليتين : $${K.lim1}$ و $${K.lim2}$.`,
          `Calculer les deux limites suivantes : $${K.lim1}$ et $${K.lim2}$.`
        ),
        s: L(
          `بالضرب في المرافق الثلاثي $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ نجد أن النهاية الأولى تساوي $${K.res1}$ والنهاية الثانية تساوي $${K.res2}$.`,
          `En multipliant par l'expression conjuguée cubique, la première limite vaut $${K.res1}$ et la seconde vaut $${K.res2}$.`
        ),
        c: [C(0.75, "النهاية الأولى في $0$", "Limite en $0$"), C(0.75, "النهاية الثانية عند $+\\infty$", "Limite en $+\\infty$")],
      },
      {
        q: L(
          `نعتبر الدالة $h$ المعرفة على $\\mathbb{R}$ بـ : $h(x) = ${K.h}$. بين أن المعادلة $h(x) = 0$ تقبل حلاً وحيداً $\\alpha$ في المجال $${K.iv}$ ثم أعط تأطيراً لـ $\\alpha$ سعته $0,25$ بالتفرع الثنائي.`,
          `Soit $h$ définie sur $\\mathbb{R}$ par : $h(x) = ${K.h}$. Montrer que $h(x) = 0$ admet une unique solution $\\alpha \\in ${K.iv}$, puis donner un encadrement de $\\alpha$ d'amplitude $0,25$ par dichotomie.`
        ),
        s: L(
          `$h$ متصلة وتزايدية قطعا على $\\mathbb{R}$ ($h'(x) > 0$) وجداء صورتي طرفي المجال سالب قطعا، إذن تقبل حلاً وحيداً $\\alpha$، وبالتفرع الثنائي نجد $${K.dich}$.`,
          `$h$ est continue et strictement croissante sur $\\mathbb{R}$ ; par le TVI il existe un unique $\\alpha \\in ${K.iv}$, et la dichotomie donne $${K.dich}$.`
        ),
        c: [C(0.75, "شروط مبرهنة القيم الوسطية", "Conditions du TVI"), C(0.5, "التفرع الثنائي سعة $0,25$", "Dichotomie")],
      },
      {
        q: L(
          `نعتبر الدالة $f$ المعرفة على $D_f = [${K.a}; +\\infty[$ بـ : $f(x) = x - 2\\sqrt{x - ${K.a}} + ${K.jMin}$. احسب $\\lim_{x \\to +\\infty} f(x)$ وبين أنه لكل $x > ${K.a}$ : $f'(x) = \\frac{x - ${K.piv}}{\\sqrt{x - ${K.a}}(\\sqrt{x - ${K.a}} + 1)}$ ثم ضع جدول تغيرات $f$.`,
          `On considère $f$ définie sur $D_f = [${K.a}; +\\infty[$ par : $f(x) = x - 2\\sqrt{x - ${K.a}} + ${K.jMin}$. Calculer $\\lim_{x \\to +\\infty} f(x)$, montrer que $f'(x) = \\frac{x - ${K.piv}}{\\sqrt{x - ${K.a}}(\\sqrt{x - ${K.a}} + 1)}$ pour $x > ${K.a}$ et dresser le tableau de variations de $f$.`
        ),
        s: L(
          `بالتعميل بـ $x$ نجد $\\lim_{x \\to +\\infty} f(x) = +\\infty$. وبالمرافق نتحقق من تعبير $f'(x)$: الدالة $f$ تناقصية على $[${K.a}; ${K.piv}]$ وتزايدية قطعا على $[${K.piv}; +\\infty[$ وقيمتها الدنيا $f(${K.piv}) = ${K.jMin}$.`,
          `$\\lim_{x \\to +\\infty} f(x) = +\\infty$. L'expression de $f'(x)$ montre que $f$ décroît sur $[${K.a}; ${K.piv}]$ et croît strictement sur $[${K.piv}; +\\infty[$ (minimum $f(${K.piv}) = ${K.jMin}$).`
        ),
        c: [C(0.5, "النهاية عند $+\\infty$", "Limite en $+\\infty$"), C(1.0, "المشتقة وجدول التغيرات", "Dérivée et variations")],
      },
      {
        q: L(
          `ليكن $g$ قصور الدالة $f$ على المجال $I = [${K.piv}; +\\infty[$. بين أن $g$ تقبل دالة عكسية $g^{-1}$ معرفة على مجال $J$ يجب تحديده، ثم حدد $g^{-1}(x)$ لكل $x \\in J$.`,
          `Soit $g$ la restriction de $f$ à $I = [${K.piv}; +\\infty[$. Montrer que $g$ admet une fonction réciproque $g^{-1}$ définie sur un intervalle $J$ à déterminer, puis calculer $g^{-1}(x)$ pour tout $x \\in J$.`
        ),
        s: L(
          `$g$ متصلة وتزايدية قطعا على $I$ إذن تقبل دالة عكسية على $J = g(I) = [${K.jMin}; +\\infty[$. ولدينا $g(x) = (\\sqrt{x - ${K.a}} - 1)^2 + ${K.jMin}$ ومنه $g^{-1}(x) = ${K.recip}$.`,
          `$g$ est continue et strictement croissante sur $I$, d'où $J = [${K.jMin}; +\\infty[$. Comme $g(x) = (\\sqrt{x - ${K.a}} - 1)^2 + ${K.jMin}$, on obtient $g^{-1}(x) = ${K.recip}$.`
        ),
        c: [C(0.5, "وجود $g^{-1}$ وتحديد $J$", "Bijection et intervalle $J$"), C(0.75, "تحديد تعبير $g^{-1}(x)$", "Expression de $g^{-1}(x)$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 28. الأعداد العقدية — الشطر 1 (الثانية بكالوريا — بدون ترميز أسي سابق لأوانه، مطابق لـ 01-a.tex)
// ---------------------------------------------------------------------------
const complexesPartie1_2Bac: DedicatedSpec = {
  id: "COMPLEXES_PARTIE1_2BAC",
  match: /^nombres complexes \(partie 1\)$/i,
  build: (v) => {
    const C1 =
      v === 0
        ? {
            eq: "z - 3\\bar{z} + 2 = 7 - 2i",
            eqSol: "-\\frac{5}{2} - \\frac{1}{2}i",
            zAExpr: "(1 - i)(3 + 2i)",
            zBExpr: "\\frac{13 - 21i}{1 - 2i}",
            zC: "2 - 2i",
            zA: "5 - i",
            zB: "11 + i",
            zC2: "-8i",
            zC2026: "-8^{1013}i \\in i\\mathbb{R}",
            affAB: "6 + 2i",
            zI: "8",
            AC: "\\sqrt{10}",
            quot: "2",
          }
        : {
            eq: "2z - \\bar{z} - 1 = 2 + 6i",
            eqSol: "3 + 2i",
            zAExpr: "(1 + i)(2 - i)",
            zBExpr: "\\frac{8 + 6i}{1 + i}",
            zC: "1 + 2i",
            zA: "3 + i",
            zB: "7 - i",
            zC2: "-3 + 4i",
            zC2026: "2^{1013}i \\in i\\mathbb{R}",
            affAB: "4 - 2i",
            zI: "5",
            AC: "\\sqrt{5}",
            quot: "2",
          };
    return [
      {
        q: L(
          `حل في المجموعة $\\mathbb{C}$ المعادلة ذات المجهول $z$ : $${C1.eq}$.`,
          `Résoudre dans $\\mathbb{C}$ l'équation d'inconnue $z$ : $${C1.eq}$.`
        ),
        s: L(
          `بوضع $z = x + iy$ ($x, y \\in \\mathbb{R}$) ومطابقة الجزأين الحقيقي والتخيلي نجد الحل الوحيد $z = ${C1.eqSol}$.`,
          `En posant $z = x + iy$ ($x, y \\in \\mathbb{R}$), l'identification des parties réelle et imaginaire donne $z = ${C1.eqSol}$.`
        ),
        c: [C(0.5, "وضع $z = x + iy$", "Forme algébrique"), C(0.5, "استنتاج الحل $z$", "Solution")],
      },
      {
        q: L(
          `نعتبر في المستوى العقدي النقط $A$ و $B$ و $C$ التي ألحاقها $z_A = ${C1.zAExpr}$ و $z_B = ${C1.zBExpr}$ و $z_C = ${C1.zC}$. بين أن $z_A = ${C1.zA}$ و $z_B = ${C1.zB}$.`,
          `Dans le plan complexe, on considère $A, B, C$ d'affixes $z_A = ${C1.zAExpr}$, $z_B = ${C1.zBExpr}$ et $z_C = ${C1.zC}$. Montrer que $z_A = ${C1.zA}$ et $z_B = ${C1.zB}$.`
        ),
        s: L(
          `بالنشر نجد $z_A = ${C1.zA}$، وبالضرب في مرافق المقام نجد $z_B = ${C1.zB}$.`,
          `Par développement $z_A = ${C1.zA}$, et en multipliant par le conjugué du dénominateur $z_B = ${C1.zB}$.`
        ),
        c: [C(0.5, "الشكل الجبري لـ $z_A$", "Calcul de $z_A$"), C(0.5, "الشكل الجبري لـ $z_B$", "Calcul de $z_B$")],
      },
      {
        q: L(
          v === 0
            ? `احسب $z_C^2$ ثم استنتج أن العدد $z_C^{2026}$ تخيلي صرف.`
            : `نضع $w = 1 + i$. احسب $w^2$ ثم استنتج أن العدد $w^{2026}$ تخيلي صرف.`,
          v === 0
            ? `Calculer $z_C^2$ puis en déduire que $z_C^{2026} \\in i\\mathbb{R}$.`
            : `On pose $w = 1 + i$. Calculer $w^2$ puis en déduire que $w^{2026} \\in i\\mathbb{R}$.`
        ),
        s: L(
          v === 0
            ? `$z_C^2 = (2 - 2i)^2 = -8i$، ومنه $z_C^{2026} = (-8i)^{1013} = ${C1.zC2026}$.`
            : `$w^2 = (1 + i)^2 = 2i$، ومنه $w^{2026} = (2i)^{1013} = ${C1.zC2026}$.`,
          v === 0
            ? `$z_C^2 = -8i$, donc $z_C^{2026} = (-8i)^{1013} = ${C1.zC2026}$.`
            : `$w^2 = 2i$, donc $w^{2026} = (2i)^{1013} = ${C1.zC2026}$.`
        ),
        c: [C(0.25, "حساب المربع", "Calcul du carré"), C(0.5, "استنتاج القوة $2026$", "Puissance $2026$")],
      },
      {
        q: L(
          `حدد لاحق المتجهة $\\overrightarrow{AB}$ ولاحق $I$ منتصف $[AB]$ والمسافة $AC$، ثم احسب $\\frac{z_B - z_A}{z_A - z_C}$ واستنتج أن النقط $A$ و $B$ و $C$ مستقيمية.`,
          `Déterminer l'affixe de $\\overrightarrow{AB}$, l'affixe de $I$ milieu de $[AB]$ et la distance $AC$, puis calculer $\\frac{z_B - z_A}{z_A - z_C}$ et conclure sur l'alignement de $A, B, C$.`
        ),
        s: L(
          `لاحق $\\overrightarrow{AB}$ هو $${C1.affAB}$، و $z_I = ${C1.zI}$، و $AC = |z_C - z_A| = ${C1.AC}$. ولدينا $\\frac{z_B - z_A}{z_A - z_C} = ${C1.quot} \\in \\mathbb{R}$ إذن $A, B, C$ مستقيمية.`,
          `$\\text{aff}(\\overrightarrow{AB}) = ${C1.affAB}$, $z_I = ${C1.zI}$, $AC = ${C1.AC}$, et $\\frac{z_B - z_A}{z_A - z_C} = ${C1.quot} \\in \\mathbb{R}$ donc $A, B, C$ sont alignés.`
        ),
        c: [C(0.75, "لاحق $\\overrightarrow{AB}$ و $z_I$ و $AC$", "Affixes et distance"), C(0.5, "النسبة والاستقامية", "Quotient réel et alignement")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 29. المتتاليات الحسابية والهندسية (الأولى بكالوريا آداب — مطابق للبرنامج الرسمي دون متتاليات ترجعية هوموغرافية)
// ---------------------------------------------------------------------------
const suitesArithGeomLettres: DedicatedSpec = {
  id: "SUITES_ARITH_GEOM_LETTRES",
  match: /^suites numériques \(arithmétiques et géométriques\)$/i,
  build: (v) => {
    const S =
      v === 0
        ? { u0: 5, r: 3, u10: 35, s10: 220, v0: 2, q: 3, v4: 162 }
        : { u0: 4, r: 5, u10: 54, s10: 319, v0: 3, q: 2, v4: 48 };
    return [
      {
        q: L(
          `لتكن $(u_n)_{n \\in \\mathbb{N}}$ متتالية حسابية حدها الأول $u_0 = ${S.u0}$ وأساسها $r = ${S.r}$. اكتب $u_n$ بدلالة $n$ ثم احسب الحد $u_{10}$.`,
          `Soit $(u_n)_{n \\in \\mathbb{N}}$ une suite arithmétique de premier terme $u_0 = ${S.u0}$ et de raison $r = ${S.r}$. Exprimer $u_n$ en fonction de $n$ et calculer $u_{10}$.`
        ),
        s: L(
          `$u_n = u_0 + nr = ${S.u0} + ${S.r}n$، ومنه $u_{10} = ${S.u0} + 10 \\times ${S.r} = ${S.u10}$.`,
          `$u_n = ${S.u0} + ${S.r}n$, d'où $u_{10} = ${S.u10}$.`
        ),
        c: [C(0.5, "صيغة الحد العام $u_n$", "Terme général $u_n$"), C(0.5, "حساب $u_{10}$", "Calcul de $u_{10}$")],
      },
      {
        q: L(
          `احسب المجموع $S = u_0 + u_1 + \\dots + u_{10}$.`,
          `Calculer la somme $S = u_0 + u_1 + \\dots + u_{10}$.`
        ),
        s: L(
          `عدد الحدود هو $11$، إذن $S = 11 \\times \\frac{u_0 + u_{10}}{2} = ${S.s10}$.`,
          `Il y a $11$ termes, donc $S = 11 \\times \\frac{${S.u0} + ${S.u10}}{2} = ${S.s10}$.`
        ),
        c: [C(0.5, "عدد الحدود وصيغة المجموع", "Formule de la somme"), C(0.5, "النتيجة العددية", "Valeur de $S$")],
      },
      {
        q: L(
          `لتكن $(v_n)_{n \\in \\mathbb{N}}$ متتالية هندسية حدها الأول $v_0 = ${S.v0}$ وأساسها $q = ${S.q}$. اكتب $v_n$ بدلالة $n$ واحسب $v_4$.`,
          `Soit $(v_n)_{n \\in \\mathbb{N}}$ une suite géométrique de premier terme $v_0 = ${S.v0}$ et de raison $q = ${S.q}$. Exprimer $v_n$ en fonction de $n$ et calculer $v_4$.`
        ),
        s: L(
          `$v_n = v_0 \\times q^n = ${S.v0} \\times ${S.q}^n$، ومنه $v_4 = ${S.v0} \\times ${S.q}^4 = ${S.v4}$.`,
          `$v_n = ${S.v0} \\times ${S.q}^n$, d'où $v_4 = ${S.v4}$.`
        ),
        c: [C(0.5, "صيغة الحد العام $v_n$", "Terme général $v_n$"), C(0.5, "حساب $v_4$", "Calcul de $v_4$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 30. مسألة الدوال اللوغاريتمية المترابطة (الجزء I والجزء II) — مطابق حرفياً لـ 01-a.tex (DS3 2BAC)
// ---------------------------------------------------------------------------
const fonctionsLogSynthese2Bac: DedicatedSpec = {
  id: "FONCTIONS_LOG_SYNTHESE_2BAC",
  match: /^fonctions logarithmiques$/i,
  build: (v) => {
    const k = v === 0 ? 1 : 2;
    const fExpr = k === 1 ? "\\frac{x^2 - \\ln(x)}{x}" : "\\frac{2x^2 - 2\\ln(x)}{x}";
    const lineY = k === 1 ? "x" : "2x";
    const fSplit = k === 1 ? "x - \\frac{\\ln(x)}{x}" : "2x - \\frac{2\\ln(x)}{x}";
    const fPrime = k === 1 ? "\\frac{g(x)}{x^2}" : "\\frac{2g(x)}{x^2}";
    const fMin = k === 1 ? "1" : "2";
    const fSecond = k === 1 ? "\\frac{3 - 2\\ln(x)}{x^3}" : "\\frac{2(3 - 2\\ln(x))}{x^3}";
    const primF =
      k === 1
        ? "\\frac{1}{2}x^2 - \\frac{1}{2}(\\ln x)^2 + \\frac{3}{2}"
        : "x^2 - (\\ln x)^2 + 1";

    return [
      {
        q: L(
          `الجزء الأول : نعتبر الدالة المساعدة $g$ المعرفة على $]0; +\\infty[$ بـ : $g(x) = x^2 - 1 + \\ln(x)$. احسب $\\lim_{x \\to 0^+} g(x)$ و $\\lim_{x \\to +\\infty} g(x)$، ثم بين أن $g'(x) = \\frac{2x^2 + 1}{x}$ واحسب $g(1)$ واستنتج جدول إشارة $g(x)$ على $]0; +\\infty[$.`,
          `Partie I : Soit $g$ la fonction définie sur $]0; +\\infty[$ par : $g(x) = x^2 - 1 + \\ln(x)$. Calculer $\\lim_{x \\to 0^+} g(x)$ et $\\lim_{x \\to +\\infty} g(x)$, montrer que $g'(x) = \\frac{2x^2 + 1}{x}$, calculer $g(1)$ et en déduire le signe de $g(x)$ sur $]0; +\\infty[$.`
        ),
        s: L(
          `$\\lim_{x \\to 0^+} g(x) = -\\infty$ و $\\lim_{x \\to +\\infty} g(x) = +\\infty$. لدينا $g'(x) = 2x + \\frac{1}{x} = \\frac{2x^2 + 1}{x} > 0$ فالدالة تزايدية قطعا؛ وبما أن $g(1) = 0$ فإن $g(x) \\le 0$ على $]0; 1]$ و $g(x) \\ge 0$ على $[1; +\\infty[$.`,
          `$\\lim_{0^+} g = -\\infty$, $\\lim_{+\\infty} g = +\\infty$, $g'(x) = \\frac{2x^2 + 1}{x} > 0$ et $g(1) = 0$. Donc $g(x) \\le 0$ sur $]0; 1]$ et $g(x) \\ge 0$ sur $[1; +\\infty[$.`
        ),
        c: [C(0.5, "النهايتان والمشتقة", "Limites et dérivée"), C(0.75, "حساب $g(1)$ وجدول الإشارة", "$g(1)$ et signe de $g$")],
      },
      {
        q: L(
          `الجزء الثاني : نعتبر الدالة $f$ المعرفة على $]0; +\\infty[$ بـ : $f(x) = ${fExpr}$. بين أن $\\lim_{x \\to 0^+} f(x) = +\\infty$ وأول النتيجة هندسياً، ثم احسب $\\lim_{x \\to +\\infty} f(x)$ و $\\lim_{x \\to +\\infty} (f(x) - ${lineY})$ وادرس الوضع النسبي للمنحنى $(C_f)$ والمقارب المائل $(\\Delta) : y = ${lineY}$.`,
          `Partie II : On considère $f$ définie sur $]0; +\\infty[$ par : $f(x) = ${fExpr}$. Montrer que $\\lim_{x \\to 0^+} f(x) = +\\infty$ (interpréter), calculer $\\lim_{x \\to +\\infty} f(x)$ et $\\lim_{x \\to +\\infty} (f(x) - ${lineY})$, puis étudier la position relative de $(C_f)$ et de l'asymptote $(\\Delta) : y = ${lineY}$.`
        ),
        s: L(
          `$\\lim_{0^+} f(x) = +\\infty$ إذن محور الأراتيب $x = 0$ مقارب عمودي. ولدينا $f(x) = ${fSplit}$ ومنه $\\lim_{+\\infty} f(x) = +\\infty$ و $\\lim_{+\\infty}(f(x) - ${lineY}) = 0$؛ إشارة الفرق هي عكس إشارة $\\ln x$: $(C_f)$ فوق $(\\Delta)$ على $]0; 1[$ وتحت $(\\Delta)$ على $]1; +\\infty[$ ويتقاطعان في $A(1; ${fMin})$.`,
          `$\\lim_{0^+} f = +\\infty$ ($x=0$ asymptote verticale). $f(x) - ${lineY} = -\\frac{${k === 1 ? "" : "2"}\\ln x}{x} \\to 0$ en $+\\infty$ : $(\\Delta) : y = ${lineY}$ est asymptote oblique ; $(C_f)$ est au-dessus de $(\\Delta)$ sur $]0; 1[$ et au-dessous sur $]1; +\\infty[$.`
        ),
        c: [C(0.75, "النهايات والمقاربان", "Limites et asymptotes"), C(0.75, "الوضع النسبي", "Position relative")],
      },
      {
        q: L(
          `بين أنه لكل $x \\in ]0; +\\infty[$ لدينا $f'(x) = ${fPrime}$ وضع جدول تغيرات $f$، ثم بين أن $f''(x) = ${fSecond}$ وادرس تقعر المنحنى $(C_f)$ محدداً أفصول نقطة الانعطاف.`,
          `Montrer que pour tout $x > 0$, $f'(x) = ${fPrime}$ et dresser le tableau de variations de $f$, puis vérifier que $f''(x) = ${fSecond}$ et étudier la concavité de $(C_f)$.`
        ),
        s: L(
          `باشتقاق $f(x) = ${fSplit}$ نجد $f'(x) = ${fPrime}$: $f$ تناقصية على $]0; 1]$ وتزايدية على $[1; +\\infty[$ وقيمتها الدنيا $f(1) = ${fMin}$. وبحساب $f''(x) = ${fSecond}$ تنعدم وتغير إشارتها في $x_I = e^{3/2}$ (نقطة انعطاف).`,
          `$f'(x) = ${fPrime}$ a le signe de $g(x)$ (minimum $f(1) = ${fMin}$). $f''(x) = ${fSecond}$ s'annule en changeant de signe en $x_I = e^{3/2}$ (point d'inflexion).`
        ),
        c: [C(0.75, "المشتقة الأولى وجدول التغيرات", "$f'(x)$ et variations"), C(0.75, "التقعر ونقطة الانعطاف", "Concavité et inflexion")],
      },
      {
        q: L(
          `أنشئ المستقيم $(\\Delta)$ والمنحنى $(C_f)$ في معلم متعامد ممنظم $(O; \\vec{i}; \\vec{j})$، ثم تحقق أن $h(x) = \\frac{1}{2}(\\ln x)^2$ دالة أصلية لـ $u(x) = \\frac{\\ln x}{x}$ واستنتج الدالة الأصلية $F$ لـ $f$ على $]0; +\\infty[$ التي تحقق $F(1) = 2$.`,
          `Construire $(\\Delta)$ et $(C_f)$ dans un repère orthonormé $(O; \\vec{i}; \\vec{j})$, puis montrer que $h(x) = \\frac{1}{2}(\\ln x)^2$ est une primitive de $u(x) = \\frac{\\ln x}{x}$ et en déduire la primitive $F$ de $f$ sur $]0; +\\infty[$ vérifiant $F(1) = 2$.`
        ),
        s: L(
          `$h'(x) = \\frac{1}{2} \\cdot 2\\frac{\\ln x}{x} = \\frac{\\ln x}{x}$. وبما أن $f(x) = ${fSplit}$ وبشرط $F(1) = 2$ نجد $F(x) = ${primF}$.`,
          `$h'(x) = \\frac{\\ln x}{x}$. En intégrant $f(x) = ${fSplit}$ avec $F(1) = 2$, on obtient $F(x) = ${primF}$.`
        ),
        c: [C(0.75, "إنشاء $(\\Delta)$ و $(C_f)$", "Construction de $(\\Delta)$ et $(C_f)$"), C(0.75, "الدالة الأصلية $F$", "Primitive $F$ avec $F(1)=2$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 31. المرجح في المستوى (الأولى بكالوريا علوم — الفرض المحروس 2 الدورة 1: التجميعية، تلاقي المستقيمات، الإحداثيات والمجموعات)
// ---------------------------------------------------------------------------
const barycentre1Bac: DedicatedSpec = {
  id: "BARYCENTRE_1BAC",
  match: /barycentre dans le plan/i,
  build: (v) => {
    const B =
      v === 0
        ? {
            aW: 2,
            bW: 3,
            cW: 1,
            sumAB: 5,
            sumAC: 3,
            sumAll: 6,
            agFrac: "\\frac{3}{5}",
            aiFrac: "\\frac{1}{3}",
            chFrac: "\\frac{5}{6}",
            pts: "A(1; -2),\\; B(6; 3) \\text{ et } C(-2; 7)",
            ptsAr: "A(1; -2) \\text{ و } B(6; 3) \\text{ و } C(-2; 7)",
            coordG: "G(4; 1)",
            coordH: "H(3; 2)",
            norm1: "\\|2\\overrightarrow{MA} + 3\\overrightarrow{MB}\\| = 15",
            r1: 3,
            norm2: "\\|2\\overrightarrow{MA} + 3\\overrightarrow{MB}\\| = \\frac{5}{3}\\|2\\overrightarrow{MA} + \\overrightarrow{MC}\\|",
          }
        : {
            aW: 1,
            bW: 3,
            cW: 2,
            sumAB: 4,
            sumAC: 3,
            sumAll: 6,
            agFrac: "\\frac{3}{4}",
            aiFrac: "\\frac{2}{3}",
            chFrac: "\\frac{2}{3}",
            pts: "A(2; -1),\\; B(6; 3) \\text{ et } C(-1; 5)",
            ptsAr: "A(2; -1) \\text{ و } B(6; 3) \\text{ و } C(-1; 5)",
            coordG: "G(5; 2)",
            coordH: "H(3; 3)",
            norm1: "\\|\\overrightarrow{MA} + 3\\overrightarrow{MB}\\| = 16",
            r1: 4,
            norm2: "\\|\\overrightarrow{MA} + 3\\overrightarrow{MB}\\| = \\frac{4}{3}\\|\\overrightarrow{MA} + 2\\overrightarrow{MC}\\|",
          };

    return [
      {
        q: L(
          `ليكن $ABC$ مثلثاً في المستوى. علل وجود النقطة $G$ مرجح النقطتين المتزنتين $(A, ${B.aW})$ و $(B, ${B.bW})$، ثم عبر عن $\\overrightarrow{AG}$ بدلالة $\\overrightarrow{AB}$ وأنشئ $G$.`,
          `Soit $ABC$ un triangle du plan. Justifier l'existence du barycentre $G$ des points pondérés $(A, ${B.aW})$ et $(B, ${B.bW})$, exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}$ puis construire $G$.`
        ),
        s: L(
          `مجموع المعاملين $${B.aW} + ${B.bW} = ${B.sumAB} \\neq 0$ إذن $G$ موجودة ووحيدة، ولدينا $\\overrightarrow{AG} = ${B.agFrac}\\overrightarrow{AB}$.`,
          `La somme des coefficients vaut $${B.aW} + ${B.bW} = ${B.sumAB} \\neq 0$, donc $G$ existe et est unique, avec $\\overrightarrow{AG} = ${B.agFrac}\\overrightarrow{AB}$.`
        ),
        c: [C(0.5, "شرط الوجود", "Condition d'existence"), C(1.0, "العلاقة المتجهية والإنشاء", "Relation vectorielle et construction")],
      },
      {
        q: L(
          `نعتبر النقطة $I$ المعرفة بـ $\\overrightarrow{AI} = ${B.aiFrac}\\overrightarrow{AC}$ والنقطة $H = \\mathrm{bar}\\{(A, ${B.aW}); (B, ${B.bW}); (C, ${B.cW})\\}$. بين أن $I = \\mathrm{bar}\\{(A, ${B.aW}); (C, ${B.cW})\\}$.`,
          `On considère le point $I$ défini par $\\overrightarrow{AI} = ${B.aiFrac}\\overrightarrow{AC}$ et le point $H = \\mathrm{bar}\\{(A, ${B.aW}); (B, ${B.bW}); (C, ${B.cW})\\}$. Montrer que $I = \\mathrm{bar}\\{(A, ${B.aW}); (C, ${B.cW})\\}$.`
        ),
        s: L(
          `لدينا $${B.sumAC}\\overrightarrow{AI} = ${B.cW}\\overrightarrow{AC} = ${B.cW}(\\overrightarrow{AI} + \\overrightarrow{IC}) \\iff ${B.aW}\\overrightarrow{IA} + ${B.cW}\\overrightarrow{IC} = \\vec{0}$ مع $${B.aW} + ${B.cW} = ${B.sumAC} \\neq 0$، إذن $I = \\mathrm{bar}\\{(A, ${B.aW}); (C, ${B.cW})\\}$.`,
          `$\\overrightarrow{AI} = ${B.aiFrac}\\overrightarrow{AC} \\iff ${B.aW}\\overrightarrow{IA} + ${B.cW}\\overrightarrow{IC} = \\vec{0}$ avec $${B.aW} + ${B.cW} = ${B.sumAC} \\neq 0$, donc $I = \\mathrm{bar}\\{(A, ${B.aW}); (C, ${B.cW})\\}$.`
        ),
        c: [C(0.75, "تحويل العلاقة المتجهية بعلاقة شال", "Relation de Chasles"), C(0.5, "استنتاج المرجح $I$", "Conclusion")],
      },
      {
        q: L(
          `باستعمال خاصية التجميعية، بين أن $H$ منتصف القطعة $[IB]$ وأن النقط $C$ و $G$ و $H$ مستقيمية، ثم استنتج طريقة لإنشاء $H$.`,
          `En utilisant l'associativité du barycentre, montrer que $H$ est le milieu du segment $[IB]$ et que les points $C$, $G$ et $H$ sont alignés, puis préciser la construction de $H$.`
        ),
        s: L(
          `بالتجميعية $H = \\mathrm{bar}\\{(I, 3); (B, 3)\\}$ إذن $H$ منتصف $[IB]$. كما أن $H = \\mathrm{bar}\\{(G, ${B.sumAB}); (C, ${B.cW})\\}$ أي $\\overrightarrow{CH} = ${B.chFrac}\\overrightarrow{CG}$ فالنقط $C, G, H$ مستقيمية، ومنه $H$ نقطة تقاطع $(IB)$ و $(CG)$.`,
          `Par associativité, $H = \\mathrm{bar}\\{(I, 3); (B, 3)\\}$ donc $H$ est le milieu de $[IB]$, et $H = \\mathrm{bar}\\{(G, ${B.sumAB}); (C, ${B.cW})\\}$ ($\\overrightarrow{CH} = ${B.chFrac}\\overrightarrow{CG}$) donc $C, G, H$ sont alignés : $H$ est l'intersection de $(IB)$ et $(CG)$.`
        ),
        c: [C(0.75, "$H$ منتصف $[IB]$", "$H$ milieu de $[IB]$"), C(0.75, "استقامية $C, G, H$ والإنشاء", "Alignement de $C, G, H$")],
      },
      {
        q: L(
          `في المستوى المنسوب إلى معلم $(O; \\vec{i}; \\vec{j})$ نعتبر النقط $${B.ptsAr}$. احسب زوج إحداثيتي كل من $G$ و $H$.`,
          `Dans le plan rapporté à un repère $(O; \\vec{i}; \\vec{j})$, on donne $${B.pts}$. Calculer les coordonnées des points $G$ et $H$.`
        ),
        s: L(
          `بتطبيق صيغة إحداثيات المرجح نجد $${B.coordG}$ و $${B.coordH}$.`,
          `Par les formules des coordonnées barycentriques ($x_G = \\frac{${B.aW}x_A + ${B.bW}x_B}{${B.sumAB}}$, $x_H = \\frac{${B.aW}x_A + ${B.bW}x_B + ${B.cW}x_C}{${B.sumAll}}$), on trouve $${B.coordG}$ et $${B.coordH}$.`
        ),
        c: [C(0.75, "إحداثيتا $G$", "Coordonnées de $G$"), C(0.75, "إحداثيتا $H$", "Coordonnées de $H$")],
      },
      {
        q: L(
          `حدد طبيعة وعناصر كل من المجموعة $(\\Gamma_1)$ للنقط $M$ التي تحقق $${B.norm1}$ والمجموعة $(\\Gamma_2)$ للنقط $M$ التي تحقق $${B.norm2}$.`,
          `Déterminer la nature et les éléments caractéristiques de l'ensemble $(\\Gamma_1)$ des points $M$ vérifiant $${B.norm1}$, puis de l'ensemble $(\\Gamma_2)$ des points $M$ vérifiant $${B.norm2}$.`
        ),
        s: L(
          `بالخاصية المميزة للمرجح: $(\\Gamma_1)$ تكافئ $${B.sumAB}MG = ${B.sumAB * B.r1}$ أي $MG = ${B.r1}$ وهي الدائرة التي مركزها $G$ وشعاعها $${B.r1}$. و $(\\Gamma_2)$ تكافئ $${B.sumAB}MG = \\frac{${B.sumAB}}{3}(3MI) \\iff MG = MI$ وهي واسط القطعة $[GI]$.`,
          `Par réduction barycentrique : $(\\Gamma_1) \\iff ${B.sumAB}MG = ${B.sumAB * B.r1} \\iff MG = ${B.r1}$ (cercle de centre $G$ et de rayon $R = ${B.r1}$) ; $(\\Gamma_2) \\iff MG = MI$ (médiatrice du segment $[GI]$).`
        ),
        c: [C(0.75, "تحديد الدائرة $(\\Gamma_1)$", "Cercle $(\\Gamma_1)$"), C(0.75, "تحديد الواسط $(\\Gamma_2)$", "Médiatrice $(\\Gamma_2)$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 32. الدراسة التحليلية للجداء السلمي والدائرة (الأولى بكالوريا علوم — الفرض المحروس 2 الدورة 1)
// ---------------------------------------------------------------------------
const produitScalaireAnalytique1Bac: DedicatedSpec = {
  id: "PRODUIT_SCALAIRE_ANALYTIQUE_1BAC",
  match: /(étude analytique du produit scalaire|produit scalaire.*applications)/i,
  build: (v) => {
    const P =
      v === 0
        ? {
            pts: "A(4; 6),\\; B(1; -3) \\text{ et } C(-4; 2)",
            ptsAr: "A(4; 6) \\text{ و } B(1; -3) \\text{ و } C(-4; 2)",
            vAB: "(-3; -9)",
            vAC: "(-8; -4)",
            AB: "3\\sqrt{10}",
            AC: "4\\sqrt{5}",
            dot: 60,
            detVal: -60,
            aire: 30,
            eqAlt: "x - y + 2 = 0",
            eqC: "x^2 + y^2 - 2x - 4y - 20 = 0",
            ineqC: "x^2 + y^2 - 2x - 4y - 20 \\le 0",
            omega: "\\Omega(1; 2)",
            R: 5,
            vOmA: "(3; 4)",
            eqTang: "3x + 4y - 36 = 0",
            eqD: "3x + 4y + 4 = 0",
            ineqD: "3x + 4y + 4 \\ge 0",
            distD: 3,
          }
        : {
            pts: "A(6; 2),\\; B(2; -6) \\text{ et } C(-3; -1)",
            ptsAr: "A(6; 2) \\text{ و } B(2; -6) \\text{ و } C(-3; -1)",
            vAB: "(-4; -8)",
            vAC: "(-9; -3)",
            AB: "4\\sqrt{5}",
            AC: "3\\sqrt{10}",
            dot: 60,
            detVal: -60,
            aire: 30,
            eqAlt: "x - y - 4 = 0",
            eqC: "x^2 + y^2 - 4x + 2y - 20 = 0",
            ineqC: "x^2 + y^2 - 4x + 2y - 20 \\le 0",
            omega: "\\Omega(2; -1)",
            R: 5,
            vOmA: "(4; 3)",
            eqTang: "4x + 3y - 30 = 0",
            eqD: "4x + 3y + 15 = 0",
            ineqD: "4x + 3y + 15 \\ge 0",
            distD: 4,
          };

    return [
      {
        q: L(
          `في المستوى المنسوب إلى معلم متعامد ممنظم مباشر $(O; \\vec{i}; \\vec{j})$، نعتبر النقط $${P.ptsAr}$. احسب الجداء السلمي $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ والمسافتين $AB$ و $AC$، ثم استنتج $\\cos(\\widehat{BAC})$ وقياس الزاوية $\\widehat{BAC}$.`,
          `Dans le plan muni d'un repère orthonormé direct $(O; \\vec{i}; \\vec{j})$, on considère les points $${P.pts}$. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ ainsi que les distances $AB$ et $AC$, puis en déduire $\\cos(\\widehat{BAC})$ et la mesure de l'angle $\\widehat{BAC}$.`
        ),
        s: L(
          `$\\overrightarrow{AB}${P.vAB}$ و $\\overrightarrow{AC}${P.vAC}$، ومنه $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${P.dot}$ و $AB = ${P.AB}$ و $AC = ${P.AC}$. إذن $\\cos(\\widehat{BAC}) = \\frac{${P.dot}}{60\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$ ومنه $\\widehat{BAC} = \\frac{\\pi}{4}$.`,
          `$\\overrightarrow{AB}${P.vAB}$, $\\overrightarrow{AC}${P.vAC}$, donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${P.dot}$, $AB = ${P.AB}$ et $AC = ${P.AC}$. Ainsi $\\cos(\\widehat{BAC}) = \\frac{${P.dot}}{60\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$, d'où $\\widehat{BAC} = \\frac{\\pi}{4}$.`
        ),
        c: [C(1.0, "حساب $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ و $AB$ و $AC$", "Produit scalaire et normes"), C(1.0, "استنتاج $\\cos(\\widehat{BAC})$ والزاوية", "Cosinus et angle")],
      },
      {
        q: L(
          `احسب $\\det(\\overrightarrow{AB}, \\overrightarrow{AC})$ واستنتج مساحة المثلث $ABC$، ثم حدد معادلة ديكارتية للارتفاع $(\\Delta)$ المار من $A$ في المثلث $ABC$.`,
          `Calculer $\\det(\\overrightarrow{AB}, \\overrightarrow{AC})$ et en déduire l'aire du triangle $ABC$, puis déterminer une équation cartésienne de la hauteur $(\\Delta)$ issue de $A$ dans le triangle $ABC$.`
        ),
        s: L(
          `$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${P.detVal}$، فمساحة المثلث هي $S_{ABC} = \\frac{1}{2}|${P.detVal}| = ${P.aire}$. المتجهة $\\overrightarrow{BC}(-5; 5)$ منظمية على $(\\Delta)$ المار من $A$، إذن معادلته $${P.eqAlt}$.`,
          `$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = ${P.detVal}$, donc $S_{ABC} = \\frac{1}{2}|${P.detVal}| = ${P.aire}$. $\\overrightarrow{BC}(-5; 5)$ est normal à $(\\Delta)$ passant par $A$, d'où $(\\Delta) : ${P.eqAlt}$.`
        ),
        c: [C(1.0, "المحددة ومساحة المثلث", "Déterminant et aire"), C(1.0, "معادلة الارتفاع $(\\Delta)$", "Équation de la hauteur $(\\Delta)$")],
      },
      {
        q: L(
          `نعتبر المجموعة $(\\mathcal{C})$ ذات المعادلة : $${P.eqC}$. بين أن $(\\mathcal{C})$ دائرة محدداً مركزها $\\Omega$ وشعاعها $R$، ثم تحقق أن النقطة $A$ تنتمي إلى $(\\mathcal{C})$.`,
          `On considère l'ensemble $(\\mathcal{C})$ d'équation : $${P.eqC}$. Montrer que $(\\mathcal{C})$ est un cercle dont on déterminera le centre $\\Omega$ et le rayon $R$, puis vérifier que $A \\in (\\mathcal{C})$.`
        ),
        s: L(
          `بالشكل القانوني نجد $(\\mathcal{C})$ دائرة مركزها $${P.omega}$ وشعاعها $R = ${P.R}$. وبالتعويض بإحداثيتي $A$ نجد $\\Omega A^2 = 25 = R^2$، إذن $A \\in (\\mathcal{C})$.`,
          `Sous forme canonique, $(\\mathcal{C})$ est le cercle de centre $${P.omega}$ et de rayon $R = ${P.R}$. En remplaçant les coordonnées de $A$, on vérifie $\\Omega A^2 = 25 = R^2$, donc $A \\in (\\mathcal{C})$.`
        ),
        c: [C(1.25, "المركز $\\Omega$ والشعاع $R$", "Centre $\\Omega$ et rayon $R$"), C(0.75, "التحقق من $A \\in (\\mathcal{C})$", "Vérification $A \\in (\\mathcal{C})$")],
      },
      {
        q: L(
          `حدد معادلة ديكارتية للمماس $(T)$ للدائرة $(\\mathcal{C})$ في النقطة $A$.`,
          `Déterminer une équation cartésienne de la tangente $(T)$ au cercle $(\\mathcal{C})$ au point $A$.`
        ),
        s: L(
          `المتجهة $\\overrightarrow{\\Omega A}${P.vOmA}$ منظمية على المماس $(T)$ في $A$، ومنه $\\overrightarrow{\\Omega A} \\cdot \\overrightarrow{AM} = 0 \\iff ${P.eqTang}$.`,
          `Le vecteur $\\overrightarrow{\\Omega A}${P.vOmA}$ est normal à $(T)$ en $A$ : $\\overrightarrow{\\Omega A} \\cdot \\overrightarrow{AM} = 0 \\iff (T) : ${P.eqTang}$.`
        ),
        c: [C(1.0, "شرط التعامد $\\overrightarrow{\\Omega A} \\cdot \\overrightarrow{AM} = 0$", "Orthogonalité"), C(1.0, "المعادلة الديكارتية لـ $(T)$", "Équation de $(T)$")],
      },
      {
        q: L(
          `احسب مسافة النقطة $\\Omega$ عن المستقيم $(D) : ${P.eqD}$، واستنتج الوضع النسبي للدائرة $(\\mathcal{C})$ والمستقيم $(D)$.`,
          `Calculer la distance du centre $\\Omega$ à la droite $(D) : ${P.eqD}$, puis en déduire la position relative du cercle $(\\mathcal{C})$ et de la droite $(D)$.`
        ),
        s: L(
          `$d(\\Omega, (D)) = \\frac{${5 * P.distD}}{5} = ${P.distD} < R = ${P.R}$، إذن المستقيم $(D)$ يقطع الدائرة $(\\mathcal{C})$ في نقطتين مختلفتين.`,
          `$d(\\Omega, (D)) = \\frac{${5 * P.distD}}{5} = ${P.distD} < R = ${P.R}$, donc la droite $(D)$ coupe le cercle $(\\mathcal{C})$ en deux points distincts.`
        ),
        c: [C(1.0, "حساب $d(\\Omega, (D))$", "Calcul de $d(\\Omega, (D))$"), C(1.0, "المقارنة مع $R$ والاستنتاج", "Comparaison avec $R$")],
      },
      {
        q: L(
          `حل مبيانياً في المستوى نظمة المتراجحتين : $\\begin{cases} ${P.ineqC} \\\\ ${P.ineqD} \\end{cases}$.`,
          `Résoudre graphiquement dans le plan le système d'inéquations : $\\begin{cases} ${P.ineqC} \\\\ ${P.ineqD} \\end{cases}$.`
        ),
        s: L(
          `مجموعة الحلول هي تقاطع القرص المغلق الذي مركزه $${P.omega}$ وشعاعه $R = ${P.R}$ مع نصف المستوى المغلق المحدد بالمستقيم $(D)$ والذي يتضمن النقطة $\\Omega$.`,
          `L'ensemble des solutions est l'intersection du disque fermé de centre $${P.omega}$ et de rayon $R = ${P.R}$ avec le demi-plan fermé de frontière $(D)$ contenant le point $\\Omega$.`
        ),
        c: [C(1.0, "تأويل القرص المغلق", "Disque fermé"), C(1.0, "تأويل نصف المستوى والتقاطع", "Demi-plan et intersection")],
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
  { ...fonctionsLogSynthese2Bac, cycles: ["2BAC"] },
  { ...continuiteTviReciproque2Bac, cycles: ["2BAC"] },
  { ...complexesPartie1_2Bac, cycles: ["2BAC"] },
  { ...notionsLogique1Bac, cycles: ["1BAC"] },
  { ...fonctionsComposition1Bac, cycles: ["1BAC"] },
  { ...barycentre1Bac, cycles: ["1BAC"] },
  { ...produitScalaireAnalytique1Bac, cycles: ["1BAC"] },
  { ...suitesArithGeomLettres, cycles: ["1BAC"] },
  { ...ensemblesNombresTcs, cycles: ["TC"] },
  { ...ordreDansRTcs, cycles: ["TC"] },
  { ...droitePlanTcs, cycles: ["TC"] },
  { ...projectionPlanTcs, cycles: ["TC"] },
  { ...polynomesTcs, cycles: ["TC"] },
  { ...equationsSystemesTcs, cycles: ["TC"] },
  { ...fonctionsLectureGraphiqueTcs, cycles: ["TC"] },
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
  context?: { hours?: string; seed?: number }
): DedicatedExercise | null {
  const title = (lessonFr || "").trim();
  // تقتصر هذه التمارين على دروس المنهاج الوطني (لا تمس دروس البعثة الفرنسية)
  const indexed = LESSON_TRACK_INDEX?.get(title);
  if (!indexed) return null;
  const baseV = model === "B" || model === "D" ? 1 : 0;
  const seedShift = Math.abs(Math.trunc(context?.seed || 0)) % 2;
  const v: 0 | 1 = ((baseV + seedShift) % 2) as 0 | 1;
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
    if (spec.id === "EQUATIONS_SYSTEMES_TCS" && context?.hours === "9h") continue;
    // في 1BAC الآداب عنوان عموميات الدوال له 10h أيضاً لكن نحتفظ بالتركيب للشعب العلمية والاقتصادية
    if (spec.id === "FONCTIONS_COMPOSITION_1BAC" && context?.hours === "10h" && !codes.includes("1BAC_ECO")) continue;
    return { id: spec.id, questions: spec.build(v) };
  }
  return null;
}
