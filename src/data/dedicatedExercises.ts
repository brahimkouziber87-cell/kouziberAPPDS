/**
 * تمارين مخصصة للدروس التي كان المولد العام يعطيها تمريناً من درس آخر
 * (مثل: «الدوال الأصلية» ← معادلات تفاضلية وتكامل، «الدوران» ← الجداء السلمي، «الحسابيات في Z» ← المنطق).
 *
 * كل تمرين:
 * - مطابق لمحتوى الدرس وحده ولا يستعمل مفاهيم لم تُدرَّس بعد في نفس المسلك؛
 * - له صيغتان عدديتان متكافئتان (النموذجان A/C والنموذجان B/D) تم التحقق من نتائجهما؛
 * - مرفق بعناصر إجابة وسلم تنقيط مفصل لكل سؤال (يُعاد توزيعه آلياً على نقطة السؤال الفعلية).
 */

import { getAefeDedicatedExercise } from "./aefeDedicatedExercises";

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
          `حدد الحل $f$ للمعادلة $(E_1)$ الذي يحقق $f(0) = ${eq + 1}$، ثم احسب $\\lim_{x \\to +\\infty} f(x)$.`,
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
          `احسب التكامل $I = \\int_0^1 (3x^2 + ${2 * r}x)\\,dx$.`,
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
          `باستعمال المكاملة بالأجزاء، احسب $J = \\int_0^1 (x + ${r})e^{-x}\\,dx$.`,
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
          `احسب التكامل $K = \\int_1^{e} \\frac{\\ln x}{x}\\,dx$.`,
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
          `نعتبر الدالة $f(x) = (x + ${r})e^{-x}$. احسب بـ $\\text{cm}^2$ مساحة الحيز المحصور بين منحنى $f$ ومحور الأفاصيل والمستقيمين $x = 0$ و $x = 1$ (مع $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$).`,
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
          `في الفضاء المنسوب إلى معلم $(O, \\vec{i}, \\vec{j}, \\vec{k})$ نعتبر النقط $A${P.A}$ و $B${P.B}$ و $C${P.C}$. احسب إحداثيات $\\overrightarrow{AB}$ و $\\overrightarrow{AC}$ وبين أن النقط $A$ و $B$ و $C$ غير مستقيمية.`,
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
        q: L(`نعتبر المصفوفة $A = ${P.A}$. احسب $2A - I$ و $A^2$.`, `Soit la matrice $A = ${P.A}$. Calculer $2A - I$ et $A^2$.`),
        s: L(`$2A - I = ${P.twoAmI}$ و $A^2 = ${P.A2}$.`, `$2A - I = ${P.twoAmI}$ et $A^2 = ${P.A2}$.`),
        c: [C(0.5, "العمليات على المصفوفات", "Opérations sur les matrices"), C(0.5, "جداء مصفوفتين", "Produit matriciel")],
      },
      {
        q: L(`تحقق أن $${P.rel}$، واستنتج أن $A$ قابلة للقلب وحدد $A^{-1}$.`, `Vérifier que $${P.rel}$, en déduire que $A$ est inversible et déterminer $A^{-1}$.`),
        s: L(`بالحساب نتحقق من العلاقة، ومنها $${P.deriv}$، إذن $A$ قابلة للقلب و $A^{-1} = ${P.inv}$.`, `La relation donne $${P.deriv}$, donc $A$ est inversible et $A^{-1} = ${P.inv}$.`),
        c: [C(0.5, "التحقق من العلاقة", "Vérification"), C(0.75, "استنتاج المقلوب", "Inverse")],
      },
      {
        q: L(`احسب محددة المصفوفة $A$ وتحقق من النتيجة السابقة.`, `Calculer le déterminant de $A$ et contrôler le résultat précédent.`),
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
        q: L(`نعتبر الدالة $f(x) = ${P.f}$ المعرفة على $\\mathbb{R}$. احسب نهايتي $f$ عند $-\\infty$ و $+\\infty$.`, `Soit $f(x) = ${P.f}$ définie sur $\\mathbb{R}$. Calculer les limites de $f$ en $-\\infty$ et en $+\\infty$.`),
        s: L(`نهاية دالة حدودية هي نهاية حدها الأعلى درجة: $\\lim_{-\\infty} f = -\\infty$ و $\\lim_{+\\infty} f = +\\infty$.`, `Limite du terme de plus haut degré : $\\lim_{-\\infty} f = -\\infty$, $\\lim_{+\\infty} f = +\\infty$.`),
        c: [C(0.25, "النهاية عند $-\\infty$", "Limite en $-\\infty$"), C(0.25, "النهاية عند $+\\infty$", "Limite en $+\\infty$")],
      },
      {
        q: L(`احسب $f'(x)$ وادرس إشارتها، ثم ضع جدول تغيرات $f$.`, `Calculer $f'(x)$, étudier son signe et dresser le tableau de variations de $f$.`),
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
        q: L(`في معلم متعامد ممنظم نعتبر النقطتين $${P.A}$ و $${P.B}$. احسب إحداثيات المتجهة $\\overrightarrow{AB}$ والمسافة $AB$ وإحداثيات المنتصف $I$ للقطعة $[AB]$.`, `Dans un repère orthonormé, on considère $${P.A}$ et $${P.B}$. Calculer les coordonnées de $\\overrightarrow{AB}$, la distance $AB$ et les coordonnées du milieu $I$ de $[AB]$.`),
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
        q: L(`فكك العددين $a = ${P.a}$ و $b = ${P.b}$ إلى جداء عوامل أولية، ثم استنتج القاسم المشترك الأكبر $a \\wedge b$ والمضاعف المشترك الأصغر $a \\vee b$.`, `Décomposer $a = ${P.a}$ et $b = ${P.b}$ en produit de facteurs premiers, puis en déduire $\\text{PGCD}(a, b)$ et $\\text{PPCM}(a, b)$.`),
        s: L(`$a = ${P.da}$ و $b = ${P.db}$. القاسم المشترك الأكبر $a \\wedge b = ${P.g}$ والمضاعف المشترك الأصغر $a \\vee b = ${P.l}$ (تحقق: $${P.g} \\times ${P.l} = a \\times b$).`, `$a = ${P.da}$, $b = ${P.db}$ ; $\\text{PGCD} = ${P.g}$, $\\text{PPCM} = ${P.l}$.`),
        c: [C(0.5, "التفكيك", "Décompositions"), C(0.25, "القاسم المشترك الأكبر", "PGCD"), C(0.25, "المضاعف المشترك الأصغر", "PPCM")],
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
// 18. مبادئ في المنطق والاستدلالات (الأولى بكالوريا علوم — مطابق لنموذجي الأستاذ قزيبر إبراهيم A و B)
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
            contraQAr: "بين بالاستدلال بالاستلزام المضاد للعكس أن : $(\\forall x \\in \\mathbb{R} \\setminus \\{2\\}) : x \\neq 1 \\implies \\frac{5x - 8}{x - 2} - 1 \\neq 2$.",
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
  match: /^nombres complexes \(partie 1/i,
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
  match: /^(fonctions? logarithmiques?(\s*\(népérien et décimal\))?|fonction logarithme népérien)$/i,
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
  match: /(étude analytique du produit scalaire|produit scalaire.*(applications|étude analytique))/i,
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
// 33. الحساب المثلثي (الجذع المشترك العلمي والتكنولوجي — مطابق لفرض الأستاذ قزيبر إبراهيم CC4alpha.tex)
// ---------------------------------------------------------------------------
const trigonometrieTc: DedicatedSpec = {
  id: "TRIGONOMETRIE_TC",
  match: /calcul trigonométrique/i,
  build: (v) => {
    const T =
      v === 0
        ? {
            pts: "A\\left(\\frac{3\\pi}{4}\\right),\\; B\\left(-\\frac{59\\pi}{3}\\right),\\; C\\left(\\frac{37\\pi}{6}\\right)",
            princ: "A : \\frac{3\\pi}{4},\\; B : \\frac{\\pi}{3} \\; (-20\\pi + \\frac{\\pi}{3}),\\; C : \\frac{\\pi}{6} \\; (6\\pi + \\frac{\\pi}{6})",
            angOCOB: "\\frac{\\pi}{6}",
            sumExpr: "\\cos\\left(\\frac{37\\pi}{6}\\right) + \\sin\\left(-\\frac{59\\pi}{3}\\right)",
            sumVal: "\\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{3}}{2} = \\sqrt{3}",
            simpExpr: "E(x) = \\sin(x + 5\\pi) + \\sin\\left(\\frac{9\\pi}{2} - x\\right) + \\sin(13\\pi - x) + \\sin\\left(\\frac{17\\pi}{2} + x\\right)",
            simpSteps: "-\\sin x + \\cos x + \\sin x + \\cos x = 2\\cos x",
            polyExpr: "P(x) = \\cos^4 x - \\sin^4 x",
            polyRed: "2\\cos^2 x - 1",
            polyFac: "(\\sqrt{2}\\cos x - 1)(\\sqrt{2}\\cos x + 1)",
            eqSol: "\\left\\{-\\frac{3\\pi}{4}; -\\frac{\\pi}{4}; \\frac{\\pi}{4}; \\frac{3\\pi}{4}\\right\\}",
            ineqSol: "\\left]-\\pi; -\\frac{3\\pi}{4}\\right] \\cup \\left[-\\frac{\\pi}{4}; \\frac{\\pi}{4}\\right] \\cup \\left[\\frac{3\\pi}{4}; \\pi\\right]",
            bc: "1",
            ab: "\\sqrt{3} - 1",
            ac: "\\frac{\\sqrt{6} - \\sqrt{2}}{2}",
            aire: "\\frac{\\sqrt{3} - 1}{4}",
          }
        : {
            pts: "A\\left(-\\frac{2\\pi}{3}\\right),\\; B\\left(\\frac{49\\pi}{4}\\right),\\; C\\left(-\\frac{35\\pi}{6}\\right)",
            princ: "A : -\\frac{2\\pi}{3},\\; B : \\frac{\\pi}{4} \\; (12\\pi + \\frac{\\pi}{4}),\\; C : \\frac{\\pi}{6} \\; (-6\\pi + \\frac{\\pi}{6})",
            angOCOB: "\\frac{\\pi}{12}",
            sumExpr: "\\cos\\left(-\\frac{35\\pi}{6}\\right) + \\sin\\left(\\frac{49\\pi}{4}\\right)",
            sumVal: "\\frac{\\sqrt{3} + \\sqrt{2}}{2}",
            simpExpr: "E(x) = \\cos(x + 7\\pi) + \\cos\\left(\\frac{9\\pi}{2} - x\\right) + \\cos(12\\pi - x) + \\sin(11\\pi - x)",
            simpSteps: "-\\cos x + \\sin x + \\cos x + \\sin x = 2\\sin x",
            polyExpr: "P(x) = \\sin^4 x - \\cos^4 x",
            polyRed: "2\\sin^2 x - 1",
            polyFac: "(\\sqrt{2}\\sin x - 1)(\\sqrt{2}\\sin x + 1)",
            eqSol: "\\left\\{-\\frac{3\\pi}{4}; -\\frac{\\pi}{4}; \\frac{\\pi}{4}; \\frac{3\\pi}{4}\\right\\}",
            ineqSol: "\\left[-\\frac{3\\pi}{4}; -\\frac{\\pi}{4}\\right] \\cup \\left[\\frac{\\pi}{4}; \\frac{3\\pi}{4}\\right]",
            bc: "2",
            ab: "2(\\sqrt{3} - 1)",
            ac: "\\sqrt{6} - \\sqrt{2}",
            aire: "\\sqrt{3} - 1",
          };
    return [
      {
        q: L(
          `لتكن $(\\mathcal{C})$ دائرة مثلثية مرتبطة بمعلم متعامد ممنظم مباشر $(O; \\overrightarrow{OI}; \\overrightarrow{OJ})$. حدد الأفصول المنحني الرئيسي لكل من النقط $${T.pts}$، ثم حدد القياس الرئيسي للزاوية الموجهة $(\\overrightarrow{OC}; \\overrightarrow{OB})$ واحسب $${T.sumExpr}$.`,
          `Soit $(\\mathcal{C})$ un cercle trigonométrique muni d'un repère orthonormé direct $(O; \\overrightarrow{OI}; \\overrightarrow{OJ})$. Déterminer l'abscisse curviligne principale des points $${T.pts}$, la mesure principale de $(\\overrightarrow{OC}; \\overrightarrow{OB})$ et calculer $${T.sumExpr}$.`
        ),
        s: L(
          `الأفاصيل الرئيسية في $]-\\pi; \\pi]$ هي $${T.princ}$. القياس الرئيسي لـ $(\\overrightarrow{OC}; \\overrightarrow{OB})$ هو $${T.angOCOB}$، و $${T.sumExpr} = ${T.sumVal}$.`,
          `Abscisses principales dans $]-\\pi; \\pi]$ : $${T.princ}$. Mesure principale de $(\\overrightarrow{OC}; \\overrightarrow{OB}) = ${T.angOCOB}$, et $${T.sumExpr} = ${T.sumVal}$.`
        ),
        c: [C(0.75, "الأفاصيل المنحنية الرئيسية", "Abscisses principales"), C(0.5, "الزاوية الموجهة والمجموع", "Angle orienté et somme")],
      },
      {
        q: L(
          `بسط لكل عدد حقيقي $x$ التعبير المثلثي : $${T.simpExpr}$.`,
          `Simplifier pour tout réel $x$ l'expression trigonométrique : $${T.simpExpr}$.`
        ),
        s: L(
          `باستعمال علاقات الزوايا المرتبطة والدورية نجد : $E(x) = ${T.simpSteps}$.`,
          `Par périodicité et angles associés : $E(x) = ${T.simpSteps}$.`
        ),
        c: [C(0.75, "تبسيط كل حد بالزوايا المرتبطة", "Angles associés"), C(0.25, "التبسيط النهائي", "Résultat simplifié")],
      },
      {
        q: L(
          `نضع لكل $x \\in \\mathbb{R}$ : $${T.polyExpr}$. بين أن $P(x) = ${T.polyRed} = ${T.polyFac}$، ثم حل في المجال $]-\\pi; \\pi]$ المعادلة $P(x) = 0$ والمتراجحة $P(x) \\ge 0$.`,
          `Pour tout $x \\in \\mathbb{R}$, on pose $${T.polyExpr}$. Montrer que $P(x) = ${T.polyRed} = ${T.polyFac}$, puis résoudre dans $]-\\pi; \\pi]$ l'équation $P(x) = 0$ et l'inéquation $P(x) \\ge 0$.`
        ),
        s: L(
          `بالتعميل واستعمال $\\cos^2 x + \\sin^2 x = 1$ نجد $P(x) = ${T.polyRed} = ${T.polyFac}$. على $]-\\pi; \\pi]$: مجموعة حلول $P(x) = 0$ هي $S_1 = ${T.eqSol}$، ومجموعة حلول $P(x) \\ge 0$ هي $S_2 = ${T.ineqSol}$.`,
          `En factorisant avec $\\cos^2 x + \\sin^2 x = 1$, $P(x) = ${T.polyRed} = ${T.polyFac}$. Sur $]-\\pi; \\pi]$ : $S_{P(x)=0} = ${T.eqSol}$ et $S_{P(x)\\ge 0} = ${T.ineqSol}$.`
        ),
        c: [C(0.5, "إثبات التعميل", "Factorisation"), C(0.75, "حل المعادلة $P(x)=0$", "Équation $P(x)=0$"), C(0.75, "حل المتراجحة $P(x)\\ge 0$", "Inéquation $P(x)\\ge 0$")],
      },
      {
        q: L(
          `ليكن $ABC$ مثلثاً بحيث $BC = ${T.bc}$ و $AB = ${T.ab}$ و $\\widehat{ACB} = \\frac{\\pi}{4}$ و $\\widehat{ABC} = \\frac{\\pi}{6}$. احسب الطول $AC$ ومساحة المثلث $ABC$ وقياس الزاوية $\\widehat{CAB}$، ثم استنتج القيمة المضبوطة لكل من $\\sin\\left(\\frac{7\\pi}{12}\\right)$ و $\\cos\\left(\\frac{7\\pi}{12}\\right)$.`,
          `Soit $ABC$ un triangle tel que $BC = ${T.bc}$, $AB = ${T.ab}$, $\\widehat{ACB} = \\frac{\\pi}{4}$ et $\\widehat{ABC} = \\frac{\\pi}{6}$. Calculer $AC$, l'aire $S$ du triangle et la mesure de $\\widehat{CAB}$, puis en déduire les valeurs exactes de $\\sin\\left(\\frac{7\\pi}{12}\\right)$ et $\\cos\\left(\\frac{7\\pi}{12}\\right)$.`
        ),
        s: L(
          `بمبرهنة الكاشي نجد $AC = ${T.ac}$، والمساحة $S = \\frac{1}{2} AB \\cdot BC \\sin\\frac{\\pi}{6} = ${T.aire}$. ولدينا $\\widehat{CAB} = \\pi - \\left(\\frac{\\pi}{4} + \\frac{\\pi}{6}\\right) = \\frac{7\\pi}{12}$؛ وبقانون الجيوب $\\frac{BC}{\\sin\\widehat{A}} = \\frac{AB}{\\sin\\widehat{C}}$ نستنتج $\\sin\\left(\\frac{7\\pi}{12}\\right) = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$ ثم $\\cos\\left(\\frac{7\\pi}{12}\\right) = -\\frac{\\sqrt{6} - \\sqrt{2}}{4}$.`,
          `Par Al-Kashi, $AC = ${T.ac}$ et $S = \\frac{1}{2} AB \\cdot BC \\sin\\frac{\\pi}{6} = ${T.aire}$. $\\widehat{CAB} = \\frac{7\\pi}{12}$, et la loi des sinus $\\frac{BC}{\\sin\\widehat{A}} = \\frac{AB}{\\sin\\widehat{C}}$ donne $\\sin\\left(\\frac{7\\pi}{12}\\right) = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$ puis $\\cos\\left(\\frac{7\\pi}{12}\\right) = -\\frac{\\sqrt{6} - \\sqrt{2}}{4}$.`
        ),
        c: [C(0.75, "حساب $AC$ والمساحة $S$", "Calcul de $AC$ et $S$"), C(0.75, "قانون الجيوب واستنتاج $\\sin(7\\pi/12)$ و $\\cos(7\\pi/12)$", "Loi des sinus et valeurs en $7\\pi/12$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 34. الإحصاء الوصفي (الجذوع المشتركة: TCS, TCT, TCLSH)
// ---------------------------------------------------------------------------
const statistiquesTc: DedicatedSpec = {
  id: "STATISTIQUES_TC",
  match: /^(statistiques?|statistique descriptive)$/i,
  build: (v) => {
    const S =
      v === 0
        ? { eff: "4, 7, 5, 4", ecc: "4,\\; 11,\\; 16,\\; 20", mode: 10, modeEff: 7, med: 10, medEcc: 11, sumX: 218, mean: "10{,}9", pct: "80\\%", sumX2: 2460, varVal: "4{,}19", stdVal: "2{,}05", newMean: "12{,}9" }
        : { eff: "3, 5, 8, 4", ecc: "3,\\; 8,\\; 16,\\; 20", mode: 12, modeEff: 8, med: 12, medEcc: 16, sumX: 226, mean: "11{,}3", pct: "85\\%", sumX2: 2628, varVal: "3{,}71", stdVal: "1{,}93", newMean: "13{,}3" };
    return [
      {
        q: L(
          `يمثل كشف نقط قسم في فرض للرياضيات القيم $x_i \\in \\{8, 10, 12, 14\\}$ بالحصيصات الموافقة $n_i \\in \\{${S.eff}\\}$. أنشئ جدول الحصيصات المتراكمة الصاعدة وحدد الحصيص الإجمالي $N$.`,
          `Le relevé des notes d'une classe donne les valeurs $x_i \\in \\{8, 10, 12, 14\\}$ d'effectifs respectifs $n_i \\in \\{${S.eff}\\}$. Dresser le tableau des effectifs cumulés croissants (ECC) et déterminer l'effectif total $N$.`
        ),
        s: L(
          `الحصيصات المتراكمة الصاعدة على التوالي هي $${S.ecc}$، والحصيص الإجمالي هو $N = 20$.`,
          `Les effectifs cumulés croissants sont respectivement $${S.ecc}$, et l'effectif total vaut $N = 20$.`
        ),
        c: [C(0.75, "جدول الحصيصات المتراكمة", "Tableau des ECC"), C(0.25, "الحصيص الإجمالي $N = 20$", "Effectif total $N = 20$")],
      },
      {
        q: L(
          `حدد منوال هذه المتسلسلة الإحصائية، ثم حدد القيمة الوسطية $M_e$ مع التعليل.`,
          `Déterminer le mode de cette série statistique, puis déterminer sa médiane $M_e$ en justifiant.`
        ),
        s: L(
          `المنوال هو $${S.mode}$ (أكبر حصيص $${S.modeEff}$). وبما أن $\\frac{N}{2} = 10$ وأصغر حصيص متراكم أكبر من أو يساوي $10$ هو $${S.medEcc}$ الموافق للقيمة $${S.med}$، فإن $M_e = ${S.med}$.`,
          `Le mode est $${S.mode}$ (effectif maximal $${S.modeEff}$). Comme $\\frac{N}{2} = 10$ et que le premier ECC $\\ge 10$ est $${S.medEcc}$ (associé à $${S.med}$), la médiane vaut $M_e = ${S.med}$.`
        ),
        c: [C(0.5, "تحديد المنوال", "Mode"), C(0.75, "تحديد القيمة الوسطية مع التعليل", "Médiane justifiée")],
      },
      {
        q: L(
          `احسب المعدل الحسابي $\\bar{x}$ لهذه المتسلسلة، ثم حدد النسبة المئوية للتلاميذ الذين حصلوا على نقطة أكبر من أو تساوي $10$.`,
          `Calculer la moyenne arithmétique $\\bar{x}$ de cette série, puis déterminer le pourcentage d'élèves ayant obtenu une note supérieure ou égale à $10$.`
        ),
        s: L(
          `$\\bar{x} = \\frac{\\sum n_i x_i}{N} = \\frac{${S.sumX}}{20} = ${S.mean}$، ونسبة التلاميذ الحاصلين على $x_i \\ge 10$ هي $${S.pct}$.`,
          `$\\bar{x} = \\frac{\\sum n_i x_i}{N} = \\frac{${S.sumX}}{20} = ${S.mean}$, et le pourcentage d'élèves ayant $x_i \\ge 10$ est de $${S.pct}$.`
        ),
        c: [C(0.75, "حساب المعدل الحسابي $\\bar{x}$", "Calcul de $\\bar{x}$"), C(0.5, "النسبة المئوية", "Pourcentage")],
      },
      {
        q: L(
          `احسب المغايرة $V$ والانحراف الطرازي $\\sigma$ لهذه المتسلسلة، ثم استنتج دون إعادة الحساب المعدل الجديد $\\bar{y}$ والانحراف الطرازي $\\sigma_y$ إذا أضفنا نقطتين لكل تلميذ ($y_i = x_i + 2$).`,
          `Calculer la variance $V$ et l'écart-type $\\sigma$ de cette série, puis en déduire sans tout recalculer la nouvelle moyenne $\\bar{y}$ et le nouvel écart-type $\\sigma_y$ si l'on ajoute $2$ points à chaque élève ($y_i = x_i + 2$).`
        ),
        s: L(
          `$V = \\frac{\\sum n_i x_i^2}{N} - \\bar{x}^2 = \\frac{${S.sumX2}}{20} - (${S.mean})^2 = ${S.varVal}$ ومنه $\\sigma = \\sqrt{V} \\approx ${S.stdVal}$. عند إضافة $2$ لكل قيمة: $\\bar{y} = \\bar{x} + 2 = ${S.newMean}$ بينما لا يتغير التشتت: $\\sigma_y = \\sigma \\approx ${S.stdVal}$.`,
          `$V = \\frac{${S.sumX2}}{20} - (${S.mean})^2 = ${S.varVal}$, d'où $\\sigma = \\sqrt{V} \\approx ${S.stdVal}$. Par translation $y_i = x_i + 2$ : $\\bar{y} = \\bar{x} + 2 = ${S.newMean}$ et $\\sigma_y = \\sigma \\approx ${S.stdVal}$.`
        ),
        c: [C(1.0, "حساب المغايرة $V$ والانحراف $\\sigma$", "Variance $V$ et écart-type $\\sigma$"), C(0.5, "تأثير الإزاحة على $\\bar{y}$ و $\\sigma_y$", "Effet de $y_i = x_i + 2$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 35. التحويلات الاعتيادية في المستوى (الجذع المشترك العلمي والتكنولوجي)
// ---------------------------------------------------------------------------
const transformationsPlanTc: DedicatedSpec = {
  id: "TRANSFORMATIONS_PLAN_TC",
  match: /^transformations usuelles dans le plan$/i,
  build: (v) => {
    const k = v === 0 ? 2 : 3;
    return [
      {
        q: L(
          `ليكن $ABCD$ متوازي أضلاع في المستوى و $t$ الإزاحة ذات المتجهة $\\overrightarrow{AB}$. حدد صورتي النقطتين $A$ و $D$ بالإزاحة $t$، ثم أنشئ النقطة $E = t(B)$ وبين أن $B$ منتصف القطعة $[AE]$.`,
          `Soit $ABCD$ un parallélogramme et $t$ la translation de vecteur $\\overrightarrow{AB}$. Déterminer $t(A)$ et $t(D)$, puis construire $E = t(B)$ et montrer que $B$ est le milieu de $[AE]$.`
        ),
        s: L(
          `$t(A) = B$ لأن $\\overrightarrow{AB} = \\overrightarrow{AB}$، و $t(D) = C$ لأن $ABCD$ متوازي أضلاع ($\\overrightarrow{DC} = \\overrightarrow{AB}$). كما أن $E = t(B) \\iff \\overrightarrow{BE} = \\overrightarrow{AB}$، إذن $B$ منتصف $[AE]$.`,
          `$t(A) = B$ et $t(D) = C$ car $\\overrightarrow{DC} = \\overrightarrow{AB}$. De plus, $E = t(B) \\iff \\overrightarrow{BE} = \\overrightarrow{AB}$, donc $B$ est le milieu de $[AE]$.`
        ),
        c: [C(0.75, "تحديد $t(A)$ و $t(D)$", "Images $t(A)$ et $t(D)$"), C(0.5, "تعليل أن $B$ منتصف $[AE]$", "$B$ milieu de $[AE]$")],
      },
      {
        q: L(
          `ليكن $h$ التحاكي الذي مركزه $A$ ونسبته $k = ${k}$. أنشئ النقطتين $B' = h(B)$ و $D' = h(D)$، ثم عبر عن المتجهة $\\overrightarrow{B'D'}$ بدلالة $\\overrightarrow{BD}$.`,
          `Soit $h$ l'homothétie de centre $A$ et de rapport $k = ${k}$. Construire $B' = h(B)$ et $D' = h(D)$, puis exprimer $\\overrightarrow{B'D'}$ en fonction de $\\overrightarrow{BD}$.`
        ),
        s: L(
          `لدينا $\\overrightarrow{AB'} = ${k}\\overrightarrow{AB}$ و $\\overrightarrow{AD'} = ${k}\\overrightarrow{AD}$، وبالخاصية المميزة للتحاكي $\\overrightarrow{B'D'} = ${k}\\overrightarrow{BD}$.`,
          `Par définition $\\overrightarrow{AB'} = ${k}\\overrightarrow{AB}$ et $\\overrightarrow{AD'} = ${k}\\overrightarrow{AD}$ ; par la propriété fondamentale de l'homothétie, $\\overrightarrow{B'D'} = ${k}\\overrightarrow{BD}$.`
        ),
        c: [C(0.5, "إنشاء $B'$ و $D'$", "Construction de $B'$ et $D'$"), C(0.75, "العلاقة $\\overrightarrow{B'D'} = ${k}\\overrightarrow{BD}$", "Relation vectorielle")],
      },
      {
        q: L(
          `بين أن المستقيمين $(B'D')$ و $(BD)$ متوازيان، واحسب النسبة $\\frac{B'D'}{BD}$.`,
          `Montrer que les droites $(B'D')$ et $(BD)$ sont parallèles et calculer le rapport $\\frac{B'D'}{BD}$.`
        ),
        s: L(
          `بما أن $\\overrightarrow{B'D'} = ${k}\\overrightarrow{BD}$ فالمتجهتان مستقيميتان ومنه $(B'D') \\parallel (BD)$، والمسافة تحقق $B'D' = ${k}\\,BD$ أي $\\frac{B'D'}{BD} = ${k}$.`,
          `Comme $\\overrightarrow{B'D'} = ${k}\\overrightarrow{BD}$, les droites $(B'D')$ et $(BD)$ sont parallèles et $B'D' = ${k}\\,BD$, d'où $\\frac{B'D'}{BD} = ${k}$.`
        ),
        c: [C(0.5, "التوازي", "Parallélisme"), C(0.5, "حساب النسبة", "Calcul du rapport")],
      },
      {
        q: L(
          `لتكن $I$ منتصف $[BD]$ و $I' = h(I)$. باستعمال خاصية الحفاظ على المنتصف، بين أن $I'$ منتصف $[B'D']$ وأن النقط $A$ و $I$ و $I'$ مستقيمية.`,
          `Soit $I$ le milieu de $[BD]$ et $I' = h(I)$. En utilisant la conservation du milieu, montrer que $I'$ est le milieu de $[B'D']$ et que les points $A$, $I$ et $I'$ sont alignés.`
        ),
        s: L(
          `التحاكي يحافظ على منتصف قطعة، وبما أن $h(B)=B'$ و $h(D)=D'$ و $I$ منتصف $[BD]$ فإن $I' = h(I)$ منتصف $[B'D']$. ولدينا $\\overrightarrow{AI'} = ${k}\\overrightarrow{AI}$ إذن $A, I, I'$ مستقيمية.`,
          `L'homothétie conserve le milieu : $I' = h(I)$ est le milieu de $[B'D']$. De plus $\\overrightarrow{AI'} = ${k}\\overrightarrow{AI}$, donc $A, I, I'$ sont alignés.`
        ),
        c: [C(0.75, "الحفاظ على المنتصف", "Conservation du milieu"), C(0.75, "استقامية $A, I, I'$", "Alignement de $A, I, I'$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 36. الجداء السلمي في المستوى — الدراسة الهندسية والمترية (الجذع المشترك العلمي والتكنولوجي)
// ---------------------------------------------------------------------------
const produitScalaireTc: DedicatedSpec = {
  id: "PRODUIT_SCALAIRE_TC",
  match: /^produit scalaire dans le plan$/i,
  build: (v) => {
    const P =
      v === 0
        ? { ab: 4, ac: 6, dot: 12, bc2: 28, bc: "2\\sqrt{7}", ai2: 19, ai: "\\sqrt{19}", kLoc: 50, mi2: 18, rLoc: "3\\sqrt{2}" }
        : { ab: 6, ac: 8, dot: 24, bc2: 52, bc: "2\\sqrt{13}", ai2: 37, ai: "\\sqrt{37}", kLoc: 76, mi2: 25, rLoc: "5" };
    return [
      {
        q: L(
          `ليكن $ABC$ مثلثاً بحيث $AB = ${P.ab}$ و $AC = ${P.ac}$ و $\\widehat{BAC} = \\frac{\\pi}{3}$. احسب الجداء السلمي $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`,
          `Soit $ABC$ un triangle tel que $AB = ${P.ab}$, $AC = ${P.ac}$ et $\\widehat{BAC} = \\frac{\\pi}{3}$. Calculer le produit scalaire $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.`
        ),
        s: L(
          `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\times \\cos\\left(\\frac{\\pi}{3}\\right) = ${P.ab} \\times ${P.ac} \\times \\frac{1}{2} = ${P.dot}$.`,
          `$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\times \\cos\\left(\\frac{\\pi}{3}\\right) = ${P.ab} \\times ${P.ac} \\times \\frac{1}{2} = ${P.dot}$.`
        ),
        c: [C(0.5, "الصيغة المثلثية للجداء السلمي", "Formule trigonométrique"), C(0.5, "النتيجة العددية", "Valeur numérique")],
      },
      {
        q: L(
          `بتطبيق مبرهنة الكاشي في المثلث $ABC$، احسب الطول $BC$.`,
          `En appliquant le théorème d'Al-Kashi dans le triangle $ABC$, calculer la longueur $BC$.`
        ),
        s: L(
          `$BC^2 = AB^2 + AC^2 - 2\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${P.ab * P.ab} + ${P.ac * P.ac} - ${2 * P.dot} = ${P.bc2}$، ومنه $BC = ${P.bc}$.`,
          `$BC^2 = AB^2 + AC^2 - 2\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = ${P.bc2}$, d'où $BC = ${P.bc}$.`
        ),
        c: [C(0.75, "تطبيق مبرهنة الكاشي", "Théorème d'Al-Kashi"), C(0.5, "استنتاج $BC$", "Calcul de $BC$")],
      },
      {
        q: L(
          `لتكن $I$ منتصف القطعة $[BC]$. باستعمال مبرهنة المتوسط، احسب طول المتوسط $AI$.`,
          `Soit $I$ le milieu du segment $[BC]$. À l'aide du théorème de la médiane, calculer la longueur $AI$.`
        ),
        s: L(
          `حسب مبرهنة المتوسط : $AB^2 + AC^2 = 2AI^2 + \\frac{1}{2}BC^2$، أي $${P.ab * P.ab + P.ac * P.ac} = 2AI^2 + ${P.bc2 / 2}$ ومنه $AI^2 = ${P.ai2}$ أي $AI = ${P.ai}$.`,
          `Par le théorème de la médiane : $AB^2 + AC^2 = 2AI^2 + \\frac{1}{2}BC^2$, d'où $2AI^2 = ${2 * P.ai2}$ et $AI = ${P.ai}$.`
        ),
        c: [C(0.75, "صيغة مبرهنة المتوسط", "Théorème de la médiane"), C(0.5, "حساب $AI$", "Valeur de $AI$")],
      },
      {
        q: L(
          `حدد طبيعة وعناصر المجموعة $(\\Gamma)$ للنقط $M$ من المستوى التي تحقق : $MB^2 + MC^2 = ${P.kLoc}$.`,
          `Déterminer la nature et les éléments caractéristiques de l'ensemble $(\\Gamma)$ des points $M$ du plan vérifiant : $MB^2 + MC^2 = ${P.kLoc}$.`
        ),
        s: L(
          `لدينا $MB^2 + MC^2 = 2MI^2 + \\frac{1}{2}BC^2 = 2MI^2 + ${P.bc2 / 2}$. إذن $MB^2 + MC^2 = ${P.kLoc} \\iff MI^2 = ${P.mi2} \\iff MI = ${P.rLoc}$، فالمجموعة $(\\Gamma)$ دائرة مركزها $I$ وشعاعها $R = ${P.rLoc}$.`,
          `$MB^2 + MC^2 = 2MI^2 + ${P.bc2 / 2} = ${P.kLoc} \\iff MI^2 = ${P.mi2} \\iff MI = ${P.rLoc}$ : $(\\Gamma)$ est le cercle de centre $I$ et de rayon $R = ${P.rLoc}$.`
        ),
        c: [C(0.75, "اختزال $MB^2 + MC^2$ بدلالة $MI$", "Réduction par la médiane"), C(0.75, "تحديد المركز والشعاع", "Centre et rayon du cercle")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 37. الهندسة الفضائية التركيبية (الجذع المشترك العلمي والتكنولوجي — التوازي والتعامد والحجوم)
// ---------------------------------------------------------------------------
const geometrieEspaceTc: DedicatedSpec = {
  id: "GEOMETRIE_ESPACE_TC",
  match: /^géométrie dans l'espace/i,
  build: (v) => {
    const E =
      v === 0
        ? { a: 4, h: 6, ac: "4\\sqrt{2}", sc2: 68, sc: "2\\sqrt{17}", vol: 32, volRed: 4 }
        : { a: 6, h: 8, ac: "6\\sqrt{2}", sc2: 136, sc: "2\\sqrt{34}", vol: 96, volRed: 12 };
    return [
      {
        q: L(
          `ليكن $SABCD$ هرماً قاعدته مربع $ABCD$ طول ضلعه $a = ${E.a}\\text{ cm}$، وارتفاعه $[SA]$ عمودي على المستوى $(ABCD)$ بحيث $SA = ${E.h}\\text{ cm}$. احسب الطولين $AC$ و $SC$.`,
          `Soit $SABCD$ une pyramide de base carrée $ABCD$ de côté $a = ${E.a}\\text{ cm}$ et de hauteur $[SA]$ orthogonale au plan $(ABCD)$ avec $SA = ${E.h}\\text{ cm}$. Calculer les longueurs $AC$ et $SC$.`
        ),
        s: L(
          `في المربع $ABCD$ لدينا $AC = a\\sqrt{2} = ${E.ac}\\text{ cm}$. وبما أن $(SA) \\perp (ABCD)$ فإن المثلث $SAC$ قائم الزاوية في $A$، ومنه $SC = \\sqrt{SA^2 + AC^2} = \\sqrt{${E.sc2}} = ${E.sc}\\text{ cm}$.`,
          `Dans le carré $ABCD$, $AC = ${E.ac}\\text{ cm}$. Comme $(SA) \\perp (ABCD)$, $SAC$ est rectangle en $A$, d'où $SC = \\sqrt{SA^2 + AC^2} = ${E.sc}\\text{ cm}$.`
        ),
        c: [C(0.5, "حساب القطر $AC$", "Calcul de $AC$"), C(0.75, "تعليل التعامد وحساب $SC$", "Pythagore dans $SAC$")],
      },
      {
        q: L(
          `بين أن المستقيم $(BC)$ عمودي على المستوى $(SAB)$، ثم استنتج طبيعة المثلث $SBC$.`,
          `Montrer que la droite $(BC)$ est orthogonale au plan $(SAB)$, puis en déduire la nature du triangle $SBC$.`
        ),
        s: L(
          `لدينا $(BC) \\perp (AB)$ ($ABCD$ مربع) و $(BC) \\perp (SA)$ لأن $(SA) \\perp (ABCD)$، والمستقيمان $(AB)$ و $(SA)$ متقاطعان في $A$ ضمن $(SAB)$؛ إذن $(BC) \\perp (SAB)$، ومنه $(BC) \\perp (SB)$ فالمثلث $SBC$ قائم الزاوية في $B$.`,
          `$(BC) \\perp (AB)$ et $(BC) \\perp (SA)$ (car $(SA) \\perp (ABCD)$), deux droites sécantes de $(SAB)$, donc $(BC) \\perp (SAB)$. Ainsi $(BC) \\perp (SB)$ et $SBC$ est rectangle en $B$.`
        ),
        c: [C(0.75, "تعامد $(BC)$ مع مستقيمين متقاطعين من $(SAB)$", "Orthogonalité droite-plan"), C(0.5, "استنتاج أن $SBC$ قائم في $B$", "Nature de $SBC$")],
      },
      {
        q: L(
          `لتكن $I$ و $J$ منتصفي القطعتين $[SA]$ و $[SB]$ على التوالي. بين أن $(IJ) \\parallel (CD)$ واستنتج أن المستقيم $(IJ)$ يوازي المستوى $(SCD)$.`,
          `Soient $I$ et $J$ les milieux respectifs de $[SA]$ et $[SB]$. Montrer que $(IJ) \\parallel (CD)$ et en déduire que la droite $(IJ)$ est parallèle au plan $(SCD)$.`
        ),
        s: L(
          `في المثلث $SAB$ يمر $(IJ)$ بمنتصفي ضلعين إذن $(IJ) \\parallel (AB)$، وبما أن $(AB) \\parallel (CD)$ فإن $(IJ) \\parallel (CD)$. وبما أن $(CD) \\subset (SCD)$ فإن $(IJ) \\parallel (SCD)$.`,
          `Par le théorème des milieux dans $SAB$, $(IJ) \\parallel (AB)$ ; or $(AB) \\parallel (CD)$, donc $(IJ) \\parallel (CD) \\subset (SCD)$, d'où $(IJ) \\parallel (SCD)$.`
        ),
        c: [C(0.75, "توازي $(IJ)$ و $(CD)$", "$(IJ) \\parallel (CD)$"), C(0.5, "توازي $(IJ)$ والمستوى $(SCD)$", "Parallélisme droite-plan")],
      },
      {
        q: L(
          `احسب حجم الهرم $SABCD$، ثم استنتج حجم الهرم المصغر المحصل عليه بقطع $SABCD$ بمستوى موازٍ للقاعدة يمر من $I$.`,
          `Calculer le volume $V$ de la pyramide $SABCD$, puis en déduire le volume $V'$ de la pyramide réduite obtenue par section par le plan parallèle à la base passant par $I$.`
        ),
        s: L(
          `$V = \\frac{1}{3} \\times a^2 \\times SA = \\frac{1}{3} \\times ${E.a * E.a} \\times ${E.h} = ${E.vol}\\text{ cm}^3$. نسبة التصغير هي $k = \\frac{SI}{SA} = \\frac{1}{2}$، إذن $V' = k^3 V = \\frac{1}{8} \\times ${E.vol} = ${E.volRed}\\text{ cm}^3$.`,
          `$V = \\frac{1}{3} \\times ${E.a}^2 \\times ${E.h} = ${E.vol}\\text{ cm}^3$. Le rapport de réduction vaut $k = \\frac{1}{2}$, donc $V' = k^3 V = \\frac{${E.vol}}{8} = ${E.volRed}\\text{ cm}^3$.`
        ),
        c: [C(0.75, "حساب الحجم $V$", "Calcul de $V$"), C(0.5, "توظيف نسبة التصغير $k^3$", "Volume réduit $k^3 V$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 38. المجموعات والترتيب في R (الجذع المشترك التكنولوجي — 12h)
// ---------------------------------------------------------------------------
const ensemblesOrdreTct: DedicatedSpec = {
  id: "ENSEMBLES_ORDRE_TCT",
  match: /^ensembles de nombres et ordre dans r$/i,
  build: (v) => {
    const base = ensemblesNombresTcs.build(v);
    const ord = ordreDansRTcs.build(v);
    return [base[0], base[2], ord[1], ord[2]];
  },
};

// ---------------------------------------------------------------------------
// 39. الحدوديات والمعادلات والمتراجحات والنظمات (الجذع المشترك التكنولوجي — 14h)
// ---------------------------------------------------------------------------
const polynomesEquationsTct: DedicatedSpec = {
  id: "POLYNOMES_EQUATIONS_TCT",
  match: /^polynômes, équations, inéquations et systèmes$/i,
  build: (v) => {
    const poly = polynomesTcs.build(v);
    const eq = equationsSystemesTcs.build(v);
    return [poly[0], poly[1], eq[0], eq[2]];
  },
};

// ---------------------------------------------------------------------------
// 40. الدوال العددية الاعتيادية (الجذع المشترك للآداب والعلوم الإنسانية — 12h)
// ---------------------------------------------------------------------------
const fonctionsUsuellesTclsh: DedicatedSpec = {
  id: "FONCTIONS_USUELLES_TCLSH",
  match: /^fonctions numériques usuelles$/i,
  build: (v) => {
    const F =
      v === 0
        ? { fExpr: "x^2 - 4x + 3", can: "(x - 2)^2 - 1", sx: 2, sy: -1, gExpr: "\\frac{2}{x - 1}", dg: "\\mathbb{R} \\setminus \\{1\\}", gImg: "g(2) = 2,\\; g(3) = 1" }
        : { fExpr: "x^2 - 6x + 5", can: "(x - 3)^2 - 4", sx: 3, sy: -4, gExpr: "\\frac{3}{x - 2}", dg: "\\mathbb{R} \\setminus \\{2\\}", gImg: "g(3) = 3,\\; g(5) = 1" };
    return [
      {
        q: L(
          `نعتبر الدالة العددية $f$ المعرفة على $\\mathbb{R}$ بـ : $f(x) = ${F.fExpr}$. تحقق أن $f(x) = ${F.can}$ لكل $x \\in \\mathbb{R}$، ثم حدد رأس الشلجم $(C_f)$ ومحور تماثله.`,
          `Soit $f$ la fonction définie sur $\\mathbb{R}$ par : $f(x) = ${F.fExpr}$. Vérifier que $f(x) = ${F.can}$, puis préciser le sommet et l'axe de symétrie de la parabole $(C_f)$.`
        ),
        s: L(
          `بالنشر نتحقق من $f(x) = ${F.can}$؛ المنحنى $(C_f)$ شلجم رأسه $S(${F.sx}; ${F.sy})$ ومحور تماثله المستقيم $x = ${F.sx}$.`,
          `Par développement $f(x) = ${F.can}$. $(C_f)$ est une parabole de sommet $S(${F.sx}; ${F.sy})$ et d'axe de symétrie $x = ${F.sx}$.`
        ),
        c: [C(0.5, "الشكل القانوني", "Forme canonique"), C(0.5, "الرأس ومحور التماثل", "Sommet et axe")],
      },
      {
        q: L(
          `ضع جدول تغيرات الدالة $f$ على $\\mathbb{R}$ واستنتج قيمتها الدنيا، ثم حل في $\\mathbb{R}$ المعادلة $f(x) = 0$.`,
          `Dresser le tableau de variations de $f$ sur $\\mathbb{R}$, préciser son minimum, puis résoudre dans $\\mathbb{R}$ l'équation $f(x) = 0$.`
        ),
        s: L(
          `بما أن $a = 1 > 0$ فإن $f$ تناقصية على $]-\\infty; ${F.sx}]$ وتزايدية على $[${F.sx}; +\\infty[$ وقيمتها الدنيا هي $f(${F.sx}) = ${F.sy}$. ولدينا $f(x) = 0 \\iff x = 1$ أو $x = ${2 * F.sx - 1}$.`,
          `Comme $a = 1 > 0$, $f$ décroît sur $]-\\infty; ${F.sx}]$ et croît sur $[${F.sx}; +\\infty[$ (minimum $${F.sy}$ en $x = ${F.sx}$). $f(x) = 0$ a pour solutions $1$ et $${2 * F.sx - 1}$.`
        ),
        c: [C(0.75, "جدول التغيرات والقيمة الدنيا", "Variations et minimum"), C(0.5, "حل المعادلة $f(x)=0$", "Solutions de $f(x)=0$")],
      },
      {
        q: L(
          `نعتبر الدالة $g$ المعرفة بـ : $g(x) = ${F.gExpr}$. حدد مجموعة تعريفها $D_g$، ضع جدول تغيراتها، واحسب صورتي العددين المناسبين لإنشاء الهذلول $(C_g)$ مع $(C_f)$ في معلم متعامد ممنظم.`,
          `On considère la fonction $g$ définie par $g(x) = ${F.gExpr}$. Déterminer son ensemble de définition $D_g$, dresser son tableau de variations et tracer l'hyperbole $(C_g)$ et la parabole $(C_f)$ dans un repère orthonormé.`
        ),
        s: L(
          `$D_g = ${F.dg}$؛ البسط موجب قطعا إذن $g$ تناقصية قطعا على كل من مجالي تعريفها ومقارباها $x = ${F.sx - 1}$ و $y = 0$ (مع $${F.gImg}$).`,
          `$D_g = ${F.dg}$ ; le numérateur étant strictement positif, $g$ est strictement décroissante sur chacun des deux intervalles de $D_g$, d'asymptotes $x = ${F.sx - 1}$ et $y = 0$ ($${F.gImg}$).`
        ),
        c: [C(0.5, "مجموعة التعريف والتغيرات", "Domaine et variations"), C(0.75, "المقاربان والتمثيل المبياني", "Asymptotes et tracé")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 41. المجموعات والتطبيقات (الأولى بكالوريا علوم رياضية — 12h)
// ---------------------------------------------------------------------------
const ensemblesApplications1BacSm: DedicatedSpec = {
  id: "ENSEMBLES_APPLICATIONS_1BAC_SM",
  match: /^ensembles et applications$/i,
  build: (v) => {
    const E =
      v === 0
        ? {
            ineqA: "|x - 1| \\le 2",
            ineqB: "x^2 - 4x + 3 \\le 0",
            intA: "[-1; 3]",
            intB: "[1; 3]",
            compA: "]-\\infty; -1[ \\cup ]3; +\\infty[",
            fExpr: "x^2 - 2x + 3",
            fCan: "(x - 1)^2 + 2",
            ce: "f(0) = f(2) = 3",
            minF: 2,
            piv: 1,
            recip: "1 + \\sqrt{y - 2}",
          }
        : {
            ineqA: "|x - 2| \\le 3",
            ineqB: "x^2 - 6x + 5 \\le 0",
            intA: "[-1; 5]",
            intB: "[1; 5]",
            compA: "]-\\infty; -1[ \\cup ]5; +\\infty[",
            fExpr: "x^2 - 4x + 5",
            fCan: "(x - 2)^2 + 1",
            ce: "f(1) = f(3) = 2",
            minF: 1,
            piv: 2,
            recip: "2 + \\sqrt{y - 1}",
          };
    return [
      {
        q: L(
          `نعتبر المجموعتين $A = \\{x \\in \\mathbb{R} \\mid ${E.ineqA}\\}$ و $B = \\{x \\in \\mathbb{R} \\mid ${E.ineqB}\\}$. اكتب $A$ و $B$ على شكل مجالين، ثم حدد $A \\cap B$ و $A \\cup B$ و $\\overline{A}$ في $\\mathbb{R}$.`,
          `On considère les ensembles $A = \\{x \\in \\mathbb{R} \\mid ${E.ineqA}\\}$ et $B = \\{x \\in \\mathbb{R} \\mid ${E.ineqB}\\}$. Écrire $A$ et $B$ sous forme d'intervalles, puis déterminer $A \\cap B$, $A \\cup B$ et le complémentaire $\\overline{A}$ dans $\\mathbb{R}$.`
        ),
        s: L(
          `$A = ${E.intA}$ و $B = ${E.intB}$. بما أن $B \\subset A$ فإن $A \\cap B = ${E.intB}$ و $A \\cup B = ${E.intA}$، ومتممة $A$ في $\\mathbb{R}$ هي $\\overline{A} = ${E.compA}$.`,
          `$A = ${E.intA}$ et $B = ${E.intB}$. Comme $B \\subset A$, $A \\cap B = ${E.intB}$, $A \\cup B = ${E.intA}$ et $\\overline{A} = ${E.compA}$.`
        ),
        c: [C(0.75, "كتابة $A$ و $B$ كمجالين", "Intervalles $A$ et $B$"), C(0.75, "التقاطع والاتحاد والمتممة", "$A\\cap B$, $A\\cup B$ et $\\overline{A}$")],
      },
      {
        q: L(
          `نعتبر التطبيق $f : \\mathbb{R} \\to \\mathbb{R}$ المعرف بـ $f(x) = ${E.fExpr}$. هل $f$ تبايني؟ هل هو شمولي؟ علل إجابتك.`,
          `Soit l'application $f : \\mathbb{R} \\to \\mathbb{R}$ définie par $f(x) = ${E.fExpr}$. L'application $f$ est-elle injective ? Est-elle surjective ? Justifier.`
        ),
        s: L(
          `لدينا $f(x) = ${E.fCan}$. التطبيق $f$ غير تبايني لأن $${E.ce}$ مع تباين السابقين، وغير شمولي لأن $f(x) \\ge ${E.minF}$ لكل $x \\in \\mathbb{R}$ فالعدد $0$ مثلاً ليس له سابق.`,
          `$f(x) = ${E.fCan}$ : $f$ n'est pas injective car $${E.ce}$, et n'est pas surjective car $f(x) \\ge ${E.minF}$ pour tout $x \\in \\mathbb{R}$ ($0$ n'a aucun antécédent).`
        ),
        c: [C(0.5, "نفي التباينية بمثال مضاد", "Non-injectivité"), C(0.5, "نفي الشمولية", "Non-surjectivité")],
      },
      {
        q: L(
          `ليكن $g$ التطبيق المعرف من $I = [${E.piv}; +\\infty[$ نحو $J = [${E.minF}; +\\infty[$ بـ $g(x) = ${E.fExpr}$. بين أن $g$ تقابل من $I$ نحو $J$ وحدد تطبيقه العكسي $g^{-1}$.`,
          `Soit $g$ l'application définie de $I = [${E.piv}; +\\infty[$ dans $J = [${E.minF}; +\\infty[$ par $g(x) = ${E.fExpr}$. Montrer que $g$ est bijective de $I$ sur $J$ et déterminer $g^{-1}(y)$ pour tout $y \\in J$.`
        ),
        s: L(
          `لكل $y \\in [${E.minF}; +\\infty[$ و $x \\in [${E.piv}; +\\infty[$ : $g(x) = y \\iff (x - ${E.piv})^2 = y - ${E.minF} \\iff x = ${E.recip} \\in I$ (حل وحيد). إذن $g$ تقابل وتطبيقه العكسي $g^{-1}(y) = ${E.recip}$.`,
          `Pour tout $y \\in J$ et $x \\in I$, $g(x) = y \\iff (x - ${E.piv})^2 = y - ${E.minF} \\iff x = ${E.recip} \\in I$ (unique) : $g$ est bijective et $g^{-1}(y) = ${E.recip}$.`
        ),
        c: [C(0.75, "إثبات التقابل بالمعادلة $g(x)=y$", "Preuve de la bijection"), C(0.75, "تعبير $g^{-1}(y)$", "Expression de $g^{-1}(y)$")],
      },
      {
        q: L(
          `تحقق حسابياً أنه لكل $x \\in I$ لدينا $(g^{-1} \\circ g)(x) = x$، ثم حدد الصورة المباشرة $g([${E.piv}; ${E.piv + 2}])$.`,
          `Vérifier par le calcul que $(g^{-1} \\circ g)(x) = x$ pour tout $x \\in I$, puis déterminer l'image directe $g([${E.piv}; ${E.piv + 2}])$.`
        ),
        s: L(
          `$(g^{-1} \\circ g)(x) = ${E.piv} + \\sqrt{(x - ${E.piv})^2} = ${E.piv} + |x - ${E.piv}| = x$ لأن $x \\ge ${E.piv}$. وبما أن $g$ تزايدية على $I$ فإن $g([${E.piv}; ${E.piv + 2}]) = [${E.minF}; ${E.minF + 4}]$.`,
          `$(g^{-1} \\circ g)(x) = ${E.piv} + |x - ${E.piv}| = x$ car $x \\ge ${E.piv}$. $g$ étant croissante sur $I$, $g([${E.piv}; ${E.piv + 2}]) = [${E.minF}; ${E.minF + 4}]$.`
        ),
        c: [C(0.5, "التحقق من $g^{-1} \\circ g = \\mathrm{id}_I$", "Vérification de $g^{-1} \\circ g$"), C(0.5, "الصورة المباشرة للمجال", "Image directe")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 42. الحساب المثلثي وصيغ التحويل (الأولى بكالوريا علوم رياضية وتجريبية وتكنولوجية)
// ---------------------------------------------------------------------------
const trigonometrie1Bac: DedicatedSpec = {
  id: "TRIGONOMETRIE_1BAC",
  match: /calcul trigonométrique/i,
  build: (v) => {
    const T =
      v === 0
        ? {
            ang: "\\frac{\\pi}{12}",
            decomp: "\\frac{\\pi}{3} - \\frac{\\pi}{4}",
            cosVal: "\\frac{\\sqrt{6} + \\sqrt{2}}{4}",
            sinVal: "\\frac{\\sqrt{6} - \\sqrt{2}}{4}",
            idDup: "\\frac{\\sin(2x)}{1 + \\cos(2x)} = \\tan x",
            condDup: "x \\neq \\frac{\\pi}{2} + k\\pi",
            tanAng: "\\frac{\\pi}{12}",
            tanVal: "2 - \\sqrt{3}",
            linExpr: "E(x) = \\sqrt{3}\\cos x + \\sin x",
            linRed: "2\\cos\\left(x - \\frac{\\pi}{6}\\right)",
            eqR: "x = \\frac{5\\pi}{12} + 2k\\pi \\text{ ou } x = -\\frac{\\pi}{12} + 2k\\pi \\; (k \\in \\mathbb{Z})",
            eqInt: "\\left\\{-\\frac{\\pi}{12}; \\frac{5\\pi}{12}\\right\\}",
            ineqRhs: "1",
            ineqSol: "\\left[0; \\frac{\\pi}{2}\\right] \\cup \\left[\\frac{11\\pi}{6}; 2\\pi\\right]",
          }
        : {
            ang: "\\frac{5\\pi}{12}",
            decomp: "\\frac{\\pi}{4} + \\frac{\\pi}{6}",
            cosVal: "\\frac{\\sqrt{6} - \\sqrt{2}}{4}",
            sinVal: "\\frac{\\sqrt{6} + \\sqrt{2}}{4}",
            idDup: "\\frac{1 - \\cos(2x)}{\\sin(2x)} = \\tan x",
            condDup: "x \\neq \\frac{k\\pi}{2}",
            tanAng: "\\frac{\\pi}{8}",
            tanVal: "\\sqrt{2} - 1",
            linExpr: "E(x) = \\cos x + \\sqrt{3}\\sin x",
            linRed: "2\\cos\\left(x - \\frac{\\pi}{3}\\right)",
            eqR: "x = \\frac{7\\pi}{12} + 2k\\pi \\text{ ou } x = \\frac{\\pi}{12} + 2k\\pi \\; (k \\in \\mathbb{Z})",
            eqInt: "\\left\\{\\frac{\\pi}{12}; \\frac{7\\pi}{12}\\right\\}",
            ineqRhs: "\\sqrt{3}",
            ineqSol: "\\left[\\frac{\\pi}{6}; \\frac{\\pi}{2}\\right]",
          };
    return [
      {
        q: L(
          `بملاحظة أن $${T.ang} = ${T.decomp}$، احسب باستعمال صيغ الجمع القيمة المضبوطة لكل من $\\cos\\left(${T.ang}\\right)$ و $\\sin\\left(${T.ang}\\right)$.`,
          `En remarquant que $${T.ang} = ${T.decomp}$, calculer à l'aide des formules d'addition les valeurs exactes de $\\cos\\left(${T.ang}\\right)$ et $\\sin\\left(${T.ang}\\right)$.`
        ),
        s: L(
          `بتطبيق صيغتي $\\cos(a \\pm b)$ و $\\sin(a \\pm b)$ نجد $\\cos\\left(${T.ang}\\right) = ${T.cosVal}$ و $\\sin\\left(${T.ang}\\right) = ${T.sinVal}$.`,
          `Par les formules d'addition : $\\cos\\left(${T.ang}\\right) = ${T.cosVal}$ et $\\sin\\left(${T.ang}\\right) = ${T.sinVal}$.`
        ),
        c: [C(0.5, "صيغة الجمع لـ $\\cos$", "Calcul de $\\cos$"), C(0.5, "صيغة الجمع لـ $\\sin$", "Calcul de $\\sin$")],
      },
      {
        q: L(
          `باستعمال صيغتي مضاعف الزاوية، بين أنه لكل $x$ يحقق $${T.condDup}$ لدينا $${T.idDup}$، ثم استنتج القيمة المضبوطة لـ $\\tan\\left(${T.tanAng}\\right)$.`,
          `À l'aide des formules de duplication, montrer que pour tout réel $x$ tel que $${T.condDup}$, on a $${T.idDup}$, puis en déduire la valeur exacte de $\\tan\\left(${T.tanAng}\\right)$.`
        ),
        s: L(
          `بتعويض $\\sin(2x) = 2\\sin x\\cos x$ و $\\cos(2x)$ نختزل فنحصل على $\\tan x$. وبالتعويض بـ $x = ${T.tanAng}$ والمرافق نجد $\\tan\\left(${T.tanAng}\\right) = ${T.tanVal}$.`,
          `Avec $\\sin(2x) = 2\\sin x\\cos x$ et les formules de $\\cos(2x)$, la fraction se simplifie en $\\tan x$. En posant $x = ${T.tanAng}$, on obtient $\\tan\\left(${T.tanAng}\\right) = ${T.tanVal}$.`
        ),
        c: [C(0.75, "إثبات المتطابقة بصيغ المضاعف", "Preuve par duplication"), C(0.5, "حساب $\\tan$", "Valeur exacte de $\\tan$")],
      },
      {
        q: L(
          `اكتب لكل $x \\in \\mathbb{R}$ التعبير $${T.linExpr}$ على الشكل $r\\cos(x - \\varphi)$ حيث $r > 0$، ثم حل في $\\mathbb{R}$ وفي المجال $]-\\pi; \\pi]$ المعادلة $E(x) = \\sqrt{2}$.`,
          `Écrire pour tout $x \\in \\mathbb{R}$ l'expression $${T.linExpr}$ sous la forme $r\\cos(x - \\varphi)$ ($r > 0$), puis résoudre dans $\\mathbb{R}$ et dans $]-\\pi; \\pi]$ l'équation $E(x) = \\sqrt{2}$.`
        ),
        s: L(
          `لدينا $r = 2$ ومنه $E(x) = ${T.linRed}$. المعادلة $E(x) = \\sqrt{2}$ تكافئ $\\cos(x - \\varphi) = \\frac{\\sqrt{2}}{2}$، أي $${T.eqR}$، وفي $]-\\pi; \\pi]$ نجد $S = ${T.eqInt}$.`,
          `$E(x) = ${T.linRed}$. $E(x) = \\sqrt{2} \\iff ${T.eqR}$, d'où sur $]-\\pi; \\pi]$ : $S = ${T.eqInt}$.`
        ),
        c: [C(0.5, "التحويل إلى $r\\cos(x-\\varphi)$", "Transformation $r\\cos(x-\\varphi)$"), C(1.0, "الحلول في $\\mathbb{R}$ وفي $]-\\pi; \\pi]$", "Solutions dans $\\mathbb{R}$ et $]-\\pi; \\pi]$")],
      },
      {
        q: L(
          `حل في المجال $[0; 2\\pi]$ المتراجحة المثلثية : $E(x) \\ge ${T.ineqRhs}$.`,
          `Résoudre dans l'intervalle $[0; 2\\pi]$ l'inéquation trigonométrique : $E(x) \\ge ${T.ineqRhs}$.`
        ),
        s: L(
          `بتأطير المتغير المساعد $X = x - \\varphi$ عندما يمسح $x$ المجال $[0; 2\\pi]$ وعلى الدائرة المثلثية نجد مجموعة الحلول $S = ${T.ineqSol}$.`,
          `En posant $X = x - \\varphi$ lorsque $x \\in [0; 2\\pi]$, la lecture sur le cercle trigonométrique donne $S = ${T.ineqSol}$.`
        ),
        c: [C(0.5, "تأطير الزاوية المساعدة", "Changement de variable"), C(0.75, "مجموعة الحلول على $[0; 2\\pi]$", "Ensemble des solutions")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 43. نهاية دالة عددية (الأولى بكالوريا علوم رياضية وتجريبية وتكنولوجية — 10h)
// ---------------------------------------------------------------------------
const limitesFonctions1BacSci: DedicatedSpec = {
  id: "LIMITES_FONCTIONS_1BAC_SCI",
  match: /^limite d'une fonction numérique$/i,
  build: (v) => {
    const L1 =
      v === 0
        ? {
            polyInf: "\\lim_{x \\to +\\infty} (2x^3 - 5x^2 + 1)",
            polyRes: "+\\infty",
            ratInf: "\\lim_{x \\to -\\infty} \\frac{3x^2 - 4x + 1}{x^2 + 2}",
            ratRes: "3",
            x0: 2,
            rat0: "\\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 - x - 2}",
            rat0Res: "\\frac{4}{3}",
            rad0: "\\lim_{x \\to 1} \\frac{\\sqrt{x + 3} - 2}{x - 1}",
            rad0Res: "\\frac{1}{4}",
            pole: 1,
            poleFn: "\\frac{2x + 1}{x - 1}",
            poleNum: 3,
            trig1: "\\lim_{x \\to 0} \\frac{\\sin(3x)}{2x}",
            trig1Res: "\\frac{3}{2}",
            trig2: "\\lim_{x \\to 0} \\frac{1 - \\cos(2x)}{x^2}",
            trig2Res: "2",
          }
        : {
            polyInf: "\\lim_{x \\to -\\infty} (3x^3 - 2x + 4)",
            polyRes: "-\\infty",
            ratInf: "\\lim_{x \\to +\\infty} \\frac{4x^2 + x - 3}{2x^2 + 1}",
            ratRes: "2",
            x0: 3,
            rat0: "\\lim_{x \\to 3} \\frac{x^2 - 9}{x^2 - 2x - 3}",
            rat0Res: "\\frac{3}{2}",
            rad0: "\\lim_{x \\to 2} \\frac{\\sqrt{x + 7} - 3}{x - 2}",
            rad0Res: "\\frac{1}{6}",
            pole: 2,
            poleFn: "\\frac{3x - 1}{x - 2}",
            poleNum: 5,
            trig1: "\\lim_{x \\to 0} \\frac{\\sin(4x)}{5x}",
            trig1Res: "\\frac{4}{5}",
            trig2: "\\lim_{x \\to 0} \\frac{1 - \\cos(3x)}{x^2}",
            trig2Res: "\\frac{9}{2}",
          };
    return [
      {
        q: L(
          `احسب النهايتين عند اللانهاية : $${L1.polyInf}$ و $${L1.ratInf}$.`,
          `Calculer les deux limites suivantes à l'infini : $${L1.polyInf}$ et $${L1.ratInf}$.`
        ),
        s: L(
          `بأخذ الحد الأعلى درجة نجد $${L1.polyInf} = ${L1.polyRes}$، و $${L1.ratInf} = ${L1.ratRes}$.`,
          `Par la règle des termes de plus haut degré : $${L1.polyInf} = ${L1.polyRes}$ et $${L1.ratInf} = ${L1.ratRes}$.`
        ),
        c: [C(0.5, "نهاية الحدودية", "Limite polynomiale"), C(0.5, "نهاية الدالة الجذرية", "Limite rationnelle")],
      },
      {
        q: L(
          `احسب النهايتين التاليتين (إزالة الشكل غير المحدد بالتعميل وبالمرافق) : $${L1.rat0}$ و $${L1.rad0}$.`,
          `Calculer les limites suivantes (factorisation et expression conjuguée) : $${L1.rat0}$ et $${L1.rad0}$.`
        ),
        s: L(
          `بالتعميل بـ $(x - ${L1.x0})$ والاختزال نجد $${L1.rat0} = ${L1.rat0Res}$. وبالضرب في المرافق نجد $${L1.rad0} = ${L1.rad0Res}$.`,
          `En factorisant par $(x - ${L1.x0})$, $${L1.rat0} = ${L1.rat0Res}$. En multipliant par le conjugué, $${L1.rad0} = ${L1.rad0Res}$.`
        ),
        c: [C(0.75, "التعميل والاختزال", "Factorisation"), C(0.75, "الضرب في المرافق", "Expression conjuguée")],
      },
      {
        q: L(
          `احسب النهايتين على اليمين وعلى اليسار في $x_0 = ${L1.pole}$ للدالة $f(x) = ${L1.poleFn}$.`,
          `Calculer les limites à droite et à gauche en $x_0 = ${L1.pole}$ de la fonction $f(x) = ${L1.poleFn}$.`
        ),
        s: L(
          `عند $x_0 = ${L1.pole}$ يؤول البسط إلى $${L1.poleNum} > 0$، بينما يؤول المقام إلى $0^+$ على اليمين وإلى $0^-$ على اليسار؛ إذن $\\lim_{x \\to ${L1.pole}^+} f(x) = +\\infty$ و $\\lim_{x \\to ${L1.pole}^-} f(x) = -\\infty$.`,
          `Le numérateur tend vers $${L1.poleNum} > 0$ et $x - ${L1.pole}$ tend vers $0^+$ à droite et $0^-$ à gauche : $\\lim_{x \\to ${L1.pole}^+} f(x) = +\\infty$ et $\\lim_{x \\to ${L1.pole}^-} f(x) = -\\infty$.`
        ),
        c: [C(0.5, "إشارة البسط والمقام", "Signe du dénominateur"), C(0.5, "النهايتان من اليمين واليسار", "Limites à droite et à gauche")],
      },
      {
        q: L(
          `احسب النهايتين المثلثيتين التاليتين : $${L1.trig1}$ و $${L1.trig2}$.`,
          `Calculer les deux limites trigonométriques suivantes : $${L1.trig1}$ et $${L1.trig2}$.`
        ),
        s: L(
          `باستعمال $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$ و $\\lim_{u \\to 0} \\frac{1 - \\cos u}{u^2} = \\frac{1}{2}$ نجد $${L1.trig1} = ${L1.trig1Res}$ و $${L1.trig2} = ${L1.trig2Res}$.`,
          `À l'aide des limites usuelles $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$ et $\\lim_{u \\to 0} \\frac{1 - \\cos u}{u^2} = \\frac{1}{2}$, on obtient $${L1.trig1} = ${L1.trig1Res}$ et $${L1.trig2} = ${L1.trig2Res}$.`
        ),
        c: [C(0.75, "نهاية $\\frac{\\sin(ax)}{bx}$", "Première limite trigonométrique"), C(0.75, "نهاية $\\frac{1-\\cos(ax)}{x^2}$", "Seconde limite trigonométrique")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 44. نهاية دالة عددية (الأولى بكالوريا علوم اقتصادية — 6h، بدون نهايات مثلثية)
// ---------------------------------------------------------------------------
const limitesFonctions1BacEco: DedicatedSpec = {
  id: "LIMITES_FONCTIONS_1BAC_ECO",
  match: /^limite d'une fonction numérique$/i,
  build: (v) => {
    const base = limitesFonctions1BacSci.build(v);
    const cUnit = v === 0 ? 4 : 6;
    const cFix = v === 0 ? 50 : 80;
    const cInv = v === 0 ? 100 : 120;
    return [
      base[0],
      base[1],
      base[2],
      {
        q: L(
          `تعطى الكلفة الإجمالية لإنتاج $x$ وحدة ($x > 0$) بـ $C(x) = ${cUnit}x + ${cFix} + \\frac{${cInv}}{x}$. احسب الكلفة المتوسطة $C_M(x) = \\frac{C(x)}{x}$ وحدد $\\lim_{x \\to +\\infty} C_M(x)$ مع تأويلها اقتصادياً.`,
          `Le coût total de production de $x$ unités ($x > 0$) est donné par $C(x) = ${cUnit}x + ${cFix} + \\frac{${cInv}}{x}$. Exprimer le coût moyen $C_M(x) = \\frac{C(x)}{x}$, calculer $\\lim_{x \\to +\\infty} C_M(x)$ et interpréter économiquement.`
        ),
        s: L(
          `$C_M(x) = ${cUnit} + \\frac{${cFix}}{x} + \\frac{${cInv}}{x^2}$، ومنه $\\lim_{x \\to +\\infty} C_M(x) = ${cUnit}$: عندما يكبر الإنتاج كثيراً تستقر الكلفة المتوسطة للوحدة في $${cUnit}$.`,
          `$C_M(x) = ${cUnit} + \\frac{${cFix}}{x} + \\frac{${cInv}}{x^2}$, d'où $\\lim_{x \\to +\\infty} C_M(x) = ${cUnit}$ : à très grande échelle, le coût moyen unitaire tend vers $${cUnit}$.`
        ),
        c: [C(0.5, "تعبير $C_M(x)$ وحساب النهاية", "Expression et limite de $C_M(x)$"), C(0.5, "التأويل الاقتصادي", "Interprétation économique")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 45. الاشتقاق / الاشتقاق (الشطر 1) (الأولى بكالوريا علوم رياضية وتجريبية وتكنولوجية)
// ---------------------------------------------------------------------------
const derivation1Bac: DedicatedSpec = {
  id: "DERIVATION_1BAC",
  match: /^la dérivation(\s*\(partie 1\))?$/i,
  build: (v) => {
    const D =
      v === 0
        ? {
            cRad: 3,
            dom: "[-3; +\\infty[",
            x0: 1,
            y0: 2,
            fp0: "\\frac{1}{4}",
            tang: "y = \\frac{1}{4}x + \\frac{7}{4}",
            x1: -3,
            gExpr: "x^3 - 3x + 2",
            gpFac: "3(x - 1)(x + 1)",
            r1: -1,
            r2: 1,
            gMax: 4,
            gMin: 0,
            xApp: "1{,}04",
            valApp: "2{,}01",
          }
        : {
            cRad: 7,
            dom: "[-7; +\\infty[",
            x0: 2,
            y0: 3,
            fp0: "\\frac{1}{6}",
            tang: "y = \\frac{1}{6}x + \\frac{8}{3}",
            x1: -7,
            gExpr: "x^3 - 12x + 5",
            gpFac: "3(x - 2)(x + 2)",
            r1: -2,
            r2: 2,
            gMax: 21,
            gMin: -11,
            xApp: "2{,}06",
            valApp: "3{,}01",
          };
    return [
      {
        q: L(
          `نعتبر الدالة $f$ المعرفة على $${D.dom}$ بـ $f(x) = \\sqrt{x + ${D.cRad}}$. باستعمال التعريف (نهاية معدل التغير)، ادرس قابلية اشتقاق $f$ في $x_0 = ${D.x0}$، ثم اكتب معادلة المماس $(T)$ للمنحنى $(C_f)$ في النقطة ذات الأفصول $${D.x0}$ وأعط تقريباً تآلفياً للعدد $f(${D.xApp})$.`,
          `Soit $f$ définie sur $${D.dom}$ par $f(x) = \\sqrt{x + ${D.cRad}}$. À l'aide du taux de variation, étudier la dérivabilité de $f$ en $x_0 = ${D.x0}$, donner l'équation de la tangente $(T)$ à $(C_f)$ en $${D.x0}$ et une approximation affine de $f(${D.xApp})$.`
        ),
        s: L(
          `$\\lim_{x \\to ${D.x0}} \\frac{\\sqrt{x + ${D.cRad}} - ${D.y0}}{x - ${D.x0}} = \\lim_{x \\to ${D.x0}} \\frac{1}{\\sqrt{x + ${D.cRad}} + ${D.y0}} = ${D.fp0} \\in \\mathbb{R}$، إذن $f$ قابلة للاشتقاق في $${D.x0}$ و $f'(${D.x0}) = ${D.fp0}$. المماس : $(T) : ${D.tang}$، و $f(${D.xApp}) \\approx ${D.valApp}$.`,
          `$\\lim_{x \\to ${D.x0}} \\frac{f(x) - f(${D.x0})}{x - ${D.x0}} = ${D.fp0} \\in \\mathbb{R}$ : $f$ est dérivable en $${D.x0}$ avec $f'(${D.x0}) = ${D.fp0}$. Tangente $(T) : ${D.tang}$ et $f(${D.xApp}) \\approx ${D.valApp}$.`
        ),
        c: [C(0.75, "العدد المشتق $f'(x_0)$", "Nombre dérivé"), C(0.75, "معادلة المماس والتقريب التآلفي", "Tangente et approximation affine")],
      },
      {
        q: L(
          `ادرس قابلية اشتقاق الدالة $f$ على اليمين في $x_1 = ${D.x1}$ وأول النتيجة هندسياً.`,
          `Étudier la dérivabilité de $f$ à droite en $x_1 = ${D.x1}$ et interpréter géométriquement le résultat.`
        ),
        s: L(
          `$\\lim_{x \\to (${D.x1})^+} \\frac{f(x) - f(${D.x1})}{x - (${D.x1})} = \\lim_{x \\to (${D.x1})^+} \\frac{1}{\\sqrt{x + ${D.cRad}}} = +\\infty$ : $f$ غير قابلة للاشتقاق على اليمين في $${D.x1}$، و $(C_f)$ يقبل نصف مماس عمودي موجه نحو الأعلى في النقطة $(${D.x1}; 0)$.`,
          `$\\lim_{x \\to (${D.x1})^+} \\frac{f(x) - 0}{x - (${D.x1})} = +\\infty$ : $f$ n'est pas dérivable à droite en $${D.x1}$, et $(C_f)$ admet une demi-tangente verticale dirigée vers le haut au point $(${D.x1}; 0)$.`
        ),
        c: [C(0.5, "حساب نهاية معدل التغير", "Limite du taux de variation"), C(0.5, "التأويل الهندسي (نصف مماس عمودي)", "Demi-tangente verticale")],
      },
      {
        q: L(
          `نعتبر الدالة $g$ المعرفة على $\\mathbb{R}$ بـ $g(x) = ${D.gExpr}$. احسب $g'(x)$ لكل $x \\in \\mathbb{R}$، ادرس إشارتها وضع جدول تغيرات $g$.`,
          `On considère la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = ${D.gExpr}$. Calculer $g'(x)$ pour tout $x \\in \\mathbb{R}$, étudier son signe et dresser le tableau de variations de $g$.`
        ),
        s: L(
          `$g'(x) = ${D.gpFac}$: موجبة على $]-\\infty; ${D.r1}]$ وعلى $[${D.r2}; +\\infty[$ وسالبة على $[${D.r1}; ${D.r2}]$؛ إذن $g$ تزايدية على $]-\\infty; ${D.r1}]$ و $[${D.r2}; +\\infty[$ وتناقصية على $[${D.r1}; ${D.r2}]$.`,
          `$g'(x) = ${D.gpFac}$ : $g$ est croissante sur $]-\\infty; ${D.r1}]$ et sur $[${D.r2}; +\\infty[$, et décroissante sur $[${D.r1}; ${D.r2}]$.`
        ),
        c: [C(0.5, "حساب وتعميل $g'(x)$", "Calcul et factorisation de $g'(x)$"), C(0.75, "إشارة $g'(x)$ وجدول التغيرات", "Signe et variations")],
      },
      {
        q: L(
          `استنتج مطاريف الدالة $g$ المحلية على $\\mathbb{R}$ محدداً قيمها وأفاصيلها.`,
          `En déduire les extremums locaux de la fonction $g$ sur $\\mathbb{R}$ en précisant leurs valeurs.`
        ),
        s: L(
          `تقبل $g$ قيمة قصوى محلية تساوي $g(${D.r1}) = ${D.gMax}$ عند $x = ${D.r1}$، وقيمة دنيا محلية تساوي $g(${D.r2}) = ${D.gMin}$ عند $x = ${D.r2}$.`,
          `$g$ admet un maximum local $g(${D.r1}) = ${D.gMax}$ en $x = ${D.r1}$ et un minimum local $g(${D.r2}) = ${D.gMin}$ en $x = ${D.r2}$.`
        ),
        c: [C(0.5, "القيمة القصوى المحلية", "Maximum local"), C(0.5, "القيمة الدنيا المحلية", "Minimum local")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 46. الاشتقاق وتطبيقاته الاقتصادية (الأولى بكالوريا علوم اقتصادية — 8h)
// ---------------------------------------------------------------------------
const derivationEco1Bac: DedicatedSpec = {
  id: "DERIVATION_ECO_1BAC",
  match: /dérivation et applications économiques/i,
  build: (v) => {
    const E =
      v === 0
        ? { cExpr: "q^2 - 6q + 25", pUnit: 10, cmExpr: "2q - 6", cm8: 10, real9: 11, cMExpr: "q - 6 + \\frac{25}{q}", qMin: 5, cMMin: 4, bExpr: "-q^2 + 16q - 25", bMax: 39 }
        : { cExpr: "q^2 - 4q + 16", pUnit: 12, cmExpr: "2q - 4", cm8: 12, real9: 13, cMExpr: "q - 4 + \\frac{16}{q}", qMin: 4, cMMin: 4, bExpr: "-q^2 + 16q - 16", bMax: 48 };
    return [
      {
        q: L(
          `تنتج مقاولة يومياً كمية $q \\in [1; 20]$ (بالمئات من الوحدات) بكلفة إجمالية $C(q) = ${E.cExpr}$ (بآلاف الدراهم). حدد دالة الكلفة الهامشية $C_m(q) = C'(q)$، واحسب $C_m(8)$ ثم قارنها بالكلفة الحقيقية لإنتاج المئة التاسعة $C(9) - C(8)$.`,
          `Une entreprise produit quotidiennement $q \\in [1; 20]$ centaines d'unités pour un coût total $C(q) = ${E.cExpr}$ (en milliers de DH). Déterminer le coût marginal $C_m(q) = C'(q)$, calculer $C_m(8)$ et le comparer au coût réel de la $9^{\\text{e}}$ centaine $C(9) - C(8)$.`
        ),
        s: L(
          `$C_m(q) = C'(q) = ${E.cmExpr}$، ومنه $C_m(8) = ${E.cm8}$ آلاف درهم، وهي قيمة قريبة جداً من الكلفة الحقيقية $C(9) - C(8) = ${E.real9}$ آلاف درهم.`,
          `$C_m(q) = C'(q) = ${E.cmExpr}$, donc $C_m(8) = ${E.cm8}$ milliers de DH, très proche du coût réel $C(9) - C(8) = ${E.real9}$ milliers de DH.`
        ),
        c: [C(0.5, "الكلفة الهامشية $C_m(q)$ و $C_m(8)$", "$C_m(q)$ et $C_m(8)$"), C(0.5, "حساب $C(9)-C(8)$ والمقارنة", "Comparaison avec $C(9)-C(8)$")],
      },
      {
        q: L(
          `عبر عن الكلفة المتوسطة $C_M(q) = \\frac{C(q)}{q}$ على $[1; 20]$، ثم احسب $C_M'(q)$ واستنتج الكمية $q_0$ التي تجعل الكلفة المتوسطة دنيا وتحقق أن $C_M(q_0) = C_m(q_0)$.`,
          `Exprimer le coût moyen $C_M(q) = \\frac{C(q)}{q}$ sur $[1; 20]$, calculer $C_M'(q)$, en déduire la quantité $q_0$ minimisant le coût moyen et vérifier que $C_M(q_0) = C_m(q_0)$.`
        ),
        s: L(
          `$C_M(q) = ${E.cMExpr}$ و $C_M'(q) = \\frac{(q - ${E.qMin})(q + ${E.qMin})}{q^2}$؛ تنعدم وتغير إشارتها في $q_0 = ${E.qMin}$ فتكون الكلفة المتوسطة الدنيا $C_M(${E.qMin}) = ${E.cMMin} = C_m(${E.qMin})$.`,
          `$C_M(q) = ${E.cMExpr}$ et $C_M'(q) = \\frac{(q - ${E.qMin})(q + ${E.qMin})}{q^2}$, minimale en $q_0 = ${E.qMin}$ avec $C_M(${E.qMin}) = C_m(${E.qMin}) = ${E.cMMin}$.`
        ),
        c: [C(0.75, "حساب $C_M'(q)$ وتحديد $q_0$", "Dérivée $C_M'(q)$ et minimum $q_0$"), C(0.5, "التحقق من $C_M(q_0) = C_m(q_0)$", "Égalité au minimum")],
      },
      {
        q: L(
          `تُباع كل مئة وحدة بثمن $${E.pUnit}$ آلاف درهم، أي أن المدخول هو $R(q) = ${E.pUnit}q$. بين أن الربح الصافي هو $B(q) = ${E.bExpr}$، ثم احسب $B'(q)$ وضع جدول تغيرات $B$ على $[1; 20]$.`,
          `Chaque centaine d'unités est vendue $${E.pUnit}$ milliers de DH ($R(q) = ${E.pUnit}q$). Montrer que le bénéfice net est $B(q) = ${E.bExpr}$, calculer $B'(q)$ et dresser le tableau de variations de $B$ sur $[1; 20]$.`
        ),
        s: L(
          `$B(q) = R(q) - C(q) = ${E.bExpr}$ و $B'(q) = -2q + 16 = -2(q - 8)$: الدالة $B$ تزايدية على $[1; 8]$ وتناقصية على $[8; 20]$.`,
          `$B(q) = R(q) - C(q) = ${E.bExpr}$ et $B'(q) = -2q + 16$ : $B$ est croissante sur $[1; 8]$ et décroissante sur $[8; 20]$.`
        ),
        c: [C(0.5, "تعبير الربح $B(q)$", "Expression de $B(q)$"), C(0.75, "المشتقة وجدول التغيرات", "$B'(q)$ et variations")],
      },
      {
        q: L(
          `حدد كمية الإنتاج اليومي التي تحقق أكبر ربح ممكن وقيمة هذا الربح الأقصى بالدرهم.`,
          `Déterminer la production journalière qui maximise le bénéfice ainsi que la valeur du bénéfice maximal.`
        ),
        s: L(
          `الربح الأقصى يُبلَغ عند إنتاج $q^* = 8$ مئات (أي $800$ وحدة) وقيمته $B(8) = ${E.bMax}$ ألف درهم ($${E.bMax}\\,000\\text{ DH}$).`,
          `Le bénéfice est maximal pour $q^* = 8$ centaines ($800$ unités) et vaut $B(8) = ${E.bMax}$ milliers de DH ($${E.bMax}\\,000\\text{ DH}$).`
        ),
        c: [C(0.5, "الكمية المثلى $q^* = 8$", "Quantité optimale $q^* = 8$"), C(0.5, "قيمة الربح الأقصى", "Bénéfice maximal")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 47. التعداد (الأولى بكالوريا علوم رياضية واقتصاد وآداب)
// ---------------------------------------------------------------------------
const denombrement1Bac: DedicatedSpec = {
  id: "DENOMBREMENT_1BAC",
  match: /^le dénombrement$/i,
  build: (v) => {
    const D =
      v === 0
        ? { tot: 10, r: 5, g: 3, b: 2, cTot: 120, cUni: 11, cNoB: 56, cAtLeastB: 64, aTot: 720, a3Col: 180, pTot: 1000, pOneR: 375 }
        : { tot: 9, r: 4, g: 3, b: 2, cTot: 84, cUni: 5, cNoB: 35, cAtLeastB: 49, aTot: 504, a3Col: 144, pTot: 729, pOneR: 300 };
    return [
      {
        q: L(
          `يحتوي كيس على $${D.tot}$ كرات لا يمكن التمييز بينها باللمس : $${D.r}$ حمراء و $${D.g}$ خضراء و $${D.b}$ بيضاء. نسحب آنياً $3$ كرات من الكيس. احسب عدد السحبات الممكنة، ثم عدد السحبات التي تضم $3$ كرات من نفس اللون.`,
          `Une urne contient $${D.tot}$ boules indiscernables au toucher : $${D.r}$ rouges, $${D.g}$ vertes et $${D.b}$ blanches. On tire simultanément $3$ boules. Calculer le nombre total de tirages possibles, puis le nombre de tirages unicolores.`
        ),
        s: L(
          `عدد السحبات الممكنة هو $C_{${D.tot}}^3 = ${D.cTot}$. وعدد السحبات أحادية اللون (حمراء كلها أو خضراء كلها، إذ لا توجد سوى كرتين بيضاوين) هو $C_${D.r}^3 + C_${D.g}^3 = ${D.cUni}$.`,
          `Nombre total de tirages : $C_{${D.tot}}^3 = ${D.cTot}$. Nombre de tirages unicolores : $C_${D.r}^3 + C_${D.g}^3 = ${D.cUni}$.`
        ),
        c: [C(0.5, "حساب $C_n^3$", "Cardinal total $C_n^3$"), C(0.5, "عدد السحبات أحادية اللون", "Tirages unicolores")],
      },
      {
        q: L(
          `في نفس السحب الآني لـ $3$ كرات، احسب عدد السحبات التي تضم كرة بيضاء واحدة على الأقل.`,
          `Dans ce même tirage simultané de $3$ boules, calculer le nombre de tirages contenant au moins une boule blanche.`
        ),
        s: L(
          `باستعمال الحدث المضاد (عدم سحب أي كرة بيضاء من بين الكرات الـ $${D.tot - D.b}$ غير البيضاء) : $C_{${D.tot}}^3 - C_{${D.tot - D.b}}^3 = ${D.cTot} - ${D.cNoB} = ${D.cAtLeastB}$.`,
          `Par passage au complémentaire (aucune boule blanche parmi les $${D.tot - D.b}$ non blanches) : $C_{${D.tot}}^3 - C_{${D.tot - D.b}}^3 = ${D.cTot} - ${D.cNoB} = ${D.cAtLeastB}$.`
        ),
        c: [C(0.5, "توظيف الحدث المضاد", "Passage au complémentaire"), C(0.5, "النتيجة العددية", "Résultat")],
      },
      {
        q: L(
          `نسحب الآن بالتتابع وبدون إحلال $3$ كرات من الكيس. احسب عدد السحبات الممكنة، وعدد السحبات التي تضم $3$ كرات مختلفة اللون مثنى مثنى.`,
          `On tire maintenant successivement et sans remise $3$ boules de l'urne. Calculer le nombre total de tirages et le nombre de tirages contenant $3$ boules de couleurs deux à deux distinctes.`
        ),
        s: L(
          `عدد السحبات هو $A_{${D.tot}}^3 = ${D.aTot}$. وعدد السحبات مختلفة اللون مثنى مثنى (مع مراعاة معامل الترتيب $3! = 6$) هو $6 \\times (${D.r} \\times ${D.g} \\times ${D.b}) = ${D.a3Col}$.`,
          `Nombre total : $A_{${D.tot}}^3 = ${D.aTot}$. Pour $3$ couleurs distinctes (ordre $3! = 6$) : $6 \\times (${D.r} \\times ${D.g} \\times ${D.b}) = ${D.a3Col}$.`
        ),
        c: [C(0.5, "حساب $A_n^3$", "Calcul de $A_n^3$"), C(0.75, "معامل الترتيب $3!$ والنتيجة", "Facteur d'ordre $3!$ et résultat")],
      },
      {
        q: L(
          `نسحب بالتتابع وبإحلال $3$ كرات من الكيس. احسب عدد السحبات الممكنة، وعدد السحبات التي تضم كرة حمراء واحدة بالضبط.`,
          `On tire successivement et avec remise $3$ boules de l'urne. Calculer le nombre total de tirages et le nombre de tirages contenant exactement une boule rouge.`
        ),
        s: L(
          `عدد السحبات الممكنة هو $${D.tot}^3 = ${D.pTot}$، وعدد السحبات التي تضم كرة حمراء واحدة بالضبط ($3$ مواضع ممكنة للكرة الحمراء) هو $3 \\times ${D.r}^1 \\times 5^2 = ${D.pOneR}$.`,
          `Nombre total : $${D.tot}^3 = ${D.pTot}$. Exactement une boule rouge ($3$ positions possibles) : $3 \\times ${D.r} \\times 5^2 = ${D.pOneR}$.`
        ),
        c: [C(0.5, "حساب $n^3$", "Tirages avec remise $n^3$"), C(0.75, "عدد السحبات بكرة حمراء وحيدة", "Exactement une rouge")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 48. المعادلات والمتراجحات والنظمات والبرمجة الخطية (الأولى بكالوريا علوم اقتصادية — 10h)
// ---------------------------------------------------------------------------
const progLineaire1BacEco: DedicatedSpec = {
  id: "PROG_LINEAIRE_1BAC_ECO",
  match: /programmation linéaire/i,
  build: (v) => {
    const P =
      v === 0
        ? {
            trin: "2x^2 - 7x + 3",
            delta: 25,
            roots: "\\frac{1}{2} \\text{ et } 3",
            rootsAr: "\\frac{1}{2} \\text{ و } 3",
            intSol: "\\left[\\frac{1}{2}; 3\\right]",
            sys: "\\begin{cases} x + 2y = 10 \\\\ 2x + y = 11 \\end{cases}",
            detS: -3,
            xS: 4,
            yS: 3,
            ineqSys: "\\begin{cases} x \\ge 0,\\; y \\ge 0 \\\\ x + 2y \\le 10 \\\\ 2x + y \\le 11 \\end{cases}",
            sommets: "O(0; 0),\\; A(5{,}5; 0),\\; B(4; 3),\\; C(0; 5)",
            zExpr: "Z = 300x + 200y",
            zMax: "1\\,800\\text{ DH}",
          }
        : {
            trin: "2x^2 - 5x + 2",
            delta: 9,
            roots: "\\frac{1}{2} \\text{ et } 2",
            rootsAr: "\\frac{1}{2} \\text{ و } 2",
            intSol: "\\left[\\frac{1}{2}; 2\\right]",
            sys: "\\begin{cases} x + 3y = 15 \\\\ 2x + y = 10 \\end{cases}",
            detS: -5,
            xS: 3,
            yS: 4,
            ineqSys: "\\begin{cases} x \\ge 0,\\; y \\ge 0 \\\\ x + 3y \\le 15 \\\\ 2x + y \\le 10 \\end{cases}",
            sommets: "O(0; 0),\\; A(5; 0),\\; B(3; 4),\\; C(0; 5)",
            zExpr: "Z = 400x + 300y",
            zMax: "2\\,400\\text{ DH}",
          };
    return [
      {
        q: L(
          `حل في $\\mathbb{R}$ المعادلة $${P.trin} = 0$ ثم استنتج مجموعة حلول المتراجحة $${P.trin} \\le 0$.`,
          `Résoudre dans $\\mathbb{R}$ l'équation $${P.trin} = 0$, puis en déduire l'ensemble des solutions de l'inéquation $${P.trin} \\le 0$.`
        ),
        s: L(
          `$\\Delta = ${P.delta} > 0$، الجذران هما $${P.rootsAr}$، وبما أن $a = 2 > 0$ فإن مجموعة حلول المتراجحة هي $S = ${P.intSol}$.`,
          `$\\Delta = ${P.delta} > 0$, racines $${P.roots}$ ; comme $a = 2 > 0$, l'inéquation a pour ensemble de solutions $S = ${P.intSol}$.`
        ),
        c: [C(0.75, "حل المعادلة بالمميز", "Équation du second degré"), C(0.5, "مجموعة حلول المتراجحة", "Inéquation")],
      },
      {
        q: L(
          `حل في $\\mathbb{R}^2$ باستعمال طريقة المحددات (كرامر) النظمة : $${P.sys}$.`,
          `Résoudre dans $\\mathbb{R}^2$ par la méthode des déterminants (Cramer) le système : $${P.sys}$.`
        ),
        s: L(
          `المحددة الرئيسية $\\Delta = ${P.detS} \\neq 0$، وبحساب $\\Delta_x$ و $\\Delta_y$ نجد الحل الوحيد $(x; y) = (${P.xS}; ${P.yS})$.`,
          `Le déterminant principal vaut $\\Delta = ${P.detS} \\neq 0$, et les formules de Cramer donnent l'unique couple solution $(${P.xS}; ${P.yS})$.`
        ),
        c: [C(0.5, "حساب المحددة $\\Delta$", "Déterminant principal"), C(0.75, "حساب $x$ و $y$", "Calcul de $(x; y)$")],
      },
      {
        q: L(
          `ينتج مشغل نوعين من المنتوجات بكميتين $x$ و $y$ تخضعان للإكراهات : $${P.ineqSys}$. مثل مبيانياً مضلع الإكراهات $(OABC)$ محدداً إحداثيات رؤوسه، ثم استنتج الزوج $(x; y)$ الذي يحقق أكبر ربح يومي $${P.zExpr}$.`,
          `Un atelier fabrique deux produits en quantités $x$ et $y$ soumises aux contraintes : $${P.ineqSys}$. Représenter le polygone des contraintes $(OABC)$, déterminer ses sommets et en déduire le couple $(x; y)$ maximisant le bénéfice $${P.zExpr}$.`
        ),
        s: L(
          `رؤوس مضلع الإكراهات هي $${P.sommets}$. بحساب قيمة دالة الهدف $Z$ عند الرؤوس نجد أن الربح الأقصى يُبلَغ في الرأس $B(${P.xS}; ${P.yS})$ وقيمته $Z_{\\max} = ${P.zMax}$.`,
          `Les sommets du polygone admissible sont $${P.sommets}$. L'évaluation de $Z$ aux sommets montre que le maximum est atteint en $B(${P.xS}; ${P.yS})$ avec $Z_{\\max} = ${P.zMax}$.`
        ),
        c: [C(1.0, "تمثيل مضلع الإكراهات وتحديد الرؤوس", "Polygone et sommets"), C(0.75, "تحديد الزوج الأمثل والربح الأقصى", "Optimum et $Z_{\\max}$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 49. دالة اللوغاريتم العشري (الأولى بكالوريا علوم اقتصادية — 6h)
// ---------------------------------------------------------------------------
const logarithmeDecimal1BacEco: DedicatedSpec = {
  id: "LOGARITHME_DECIMAL_1BAC_ECO",
  match: /^fonction logarithme décimal$/i,
  build: (v) => {
    const L10 =
      v === 0
        ? {
            aExpr: "\\log(200) + \\log(5) - \\log(10)",
            bExpr: "\\log(0{,}001) + 2\\log(100)",
            eqExpr: "\\log(x - 1) + \\log(x + 2) = 1",
            domEq: "]1; +\\infty[",
            quadEq: "x^2 + x - 12 = 0",
            solEq: "3",
            ineqExpr: "\\log(2x + 1) \\le 1",
            solIneq: "\\left]-\\frac{1}{2}; \\frac{9}{2}\\right]",
            cap0: "10\\,000",
            taux: "5\\%",
            baseQ: "1{,}05",
            logQ: "0{,}0212",
            ratio: "14{,}2",
            nAns: 15,
          }
        : {
            aExpr: "\\log(400) + \\log(25) - \\log(100)",
            bExpr: "\\log(0{,}01) + 3\\log(10)",
            eqExpr: "\\log(x - 2) + \\log(x + 1) = 1",
            domEq: "]2; +\\infty[",
            quadEq: "x^2 - x - 12 = 0",
            solEq: "4",
            ineqExpr: "\\log(3x - 2) \\le 1",
            solIneq: "\\left]\\frac{2}{3}; 4\\right]",
            cap0: "8\\,000",
            taux: "4\\%",
            baseQ: "1{,}04",
            logQ: "0{,}0170",
            ratio: "17{,}7",
            nAns: 18,
          };
    return [
      {
        q: L(
          `بسط العددين : $A = ${L10.aExpr}$ و $B = ${L10.bExpr}$.`,
          `Simplifier les nombres : $A = ${L10.aExpr}$ et $B = ${L10.bExpr}$.`
        ),
        s: L(
          `باستعمال خاصيات اللوغاريتم العشري $\\log(ab) = \\log a + \\log b$ و $\\log(10^n) = n$ نجد $A = 2$ و $B = 1$.`,
          `Par les propriétés $\\log(ab) = \\log a + \\log b$ et $\\log(10^n) = n$, on obtient $A = 2$ et $B = 1$.`
        ),
        c: [C(0.5, "تبسيط $A = 2$", "Calcul de $A$"), C(0.5, "تبسيط $B = 1$", "Calcul de $B$")],
      },
      {
        q: L(
          `حل في $\\mathbb{R}$ المعادلة : $${L10.eqExpr}$.`,
          `Résoudre dans $\\mathbb{R}$ l'équation : $${L10.eqExpr}$.`
        ),
        s: L(
          `مجموعة التعريف هي $D = ${L10.domEq}$. المعادلة تكافئ $\\log((x)(...)) = \\log(10)$ أي $${L10.quadEq}$، والحل الوحيد المنتمي إلى $D$ هو $x = ${L10.solEq}$، إذن $S = \\{${L10.solEq}\\}$.`,
          `Domaine $D = ${L10.domEq}$. L'équation équivaut à $${L10.quadEq}$, dont la seule racine dans $D$ est $${L10.solEq}$ : $S = \\{${L10.solEq}\\}$.`
        ),
        c: [C(0.5, "تحديد مجموعة التعريف", "Domaine de définition"), C(0.75, "التحويل الجبري ومجموعة الحلول", "Résolution et sélection")],
      },
      {
        q: L(
          `حل في $\\mathbb{R}$ المتراجحة : $${L10.ineqExpr}$.`,
          `Résoudre dans $\\mathbb{R}$ l'inéquation : $${L10.ineqExpr}$.`
        ),
        s: L(
          `بما أن دالة $\\log$ تزايدية قطعا على $]0; +\\infty[$ و $1 = \\log(10)$، فإن المتراجحة تكافئ حصر ما بداخل اللوغاريتم في $]0; 10]$، ومنه $S = ${L10.solIneq}$.`,
          `Par stricte croissance de $\\log$ sur $]0; +\\infty[$ ($1 = \\log 10$), l'argument doit appartenir à $]0; 10]$, d'où $S = ${L10.solIneq}$.`
        ),
        c: [C(0.5, "شرط الوجود $> 0$", "Condition de positivité"), C(0.5, "مجموعة الحلول", "Intervalle solution")],
      },
      {
        q: L(
          `يودع شخص رأسمال قدره $${L10.cap0}\\text{ DH}$ بفائدة مركبة سنوية نسبتها $${L10.taux}$. حدد أصغر عدد صحيح طبيعي $n$ من السنوات لكي يتضاعف هذا الرأسمال (نعطي $\\log(2) \\approx 0{,}301$ و $\\log(${L10.baseQ}) \\approx ${L10.logQ}$).`,
          `Un capital de $${L10.cap0}\\text{ DH}$ est placé à intérêts composés au taux annuel de $${L10.taux}$. Déterminer le plus petit entier naturel $n$ d'années pour que le capital double (on donne $\\log(2) \\approx 0{,}301$ et $\\log(${L10.baseQ}) \\approx ${L10.logQ}$).`
        ),
        s: L(
          `تضاعف الرأسمال يكافئ $(${L10.baseQ})^n \\ge 2 \\iff n\\log(${L10.baseQ}) \\ge \\log(2) \\iff n \\ge \\frac{0{,}301}{${L10.logQ}} \\approx ${L10.ratio}$؛ إذن أصغر عدد سنوات هو $n = ${L10.nAns}$.`,
          `Le doublement équivaut à $(${L10.baseQ})^n \\ge 2 \\iff n \\ge \\frac{\\log(2)}{\\log(${L10.baseQ})} \\approx ${L10.ratio}$, soit au minimum $n = ${L10.nAns}$ années.`
        ),
        c: [C(0.75, "ترجمة المسألة واستعمال $\\log$", "Mise en inéquation avec $\\log$"), C(0.5, "استنتاج أصغر عدد صحيح $n$", "Entier minimal $n$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 50. المتتاليات العددية وتطبيقاتها المالية / الاقتصادية (1BAC_ECO و 2BAC_ECO_TGC)
// ---------------------------------------------------------------------------
const suitesFinancieresEco: DedicatedSpec = {
  id: "SUITES_FINANCIERES_ECO",
  match: /suites numériques et applications (financières|économiques)/i,
  build: (v) => {
    const F =
      v === 0
        ? { u0: "10\\,000", taux: "5\\%", q: "1{,}05", dep: "1\\,000", u1: "11\\,500", u2: "13\\,075", shift: "20\\,000", v0: "30\\,000", q10: "1{,}6289", u10: "28\\,867" }
        : { u0: "20\\,000", taux: "4\\%", q: "1{,}04", dep: "1\\,200", u1: "22\\,000", u2: "24\\,080", shift: "30\\,000", v0: "50\\,000", q10: "1{,}4802", u10: "44\\,010" };
    return [
      {
        q: L(
          `يودع مدخر مبلغاً أولياً $u_0 = ${F.u0}\\text{ DH}$ بفائدة مركبة سنوية نسبتها $${F.taux}$، ويضيف في نهاية كل سنة مبلغاً ثابتاً قدره $${F.dep}\\text{ DH}$، فيكون رصيده بعد $n$ سنة محققاً للعلاقة $u_{n+1} = ${F.q}\\,u_n + ${F.dep}$. احسب $u_1$ و $u_2$، وبين أن $(u_n)$ ليست حسابية ولا هندسية.`,
          `Un épargnant place un capital initial $u_0 = ${F.u0}\\text{ DH}$ au taux annuel composé de $${F.taux}$ et verse $${F.dep}\\text{ DH}$ supplémentaires à la fin de chaque année, soit $u_{n+1} = ${F.q}\\,u_n + ${F.dep}$. Calculer $u_1$ et $u_2$, puis vérifier que $(u_n)$ n'est ni arithmétique ni géométrique.`
        ),
        s: L(
          `$u_1 = ${F.u1}\\text{ DH}$ و $u_2 = ${F.u2}\\text{ DH}$. بما أن $u_1 - u_0 \\neq u_2 - u_1$ و $\\frac{u_1}{u_0} \\neq \\frac{u_2}{u_1}$ فإن $(u_n)$ ليست حسابية ولا هندسية.`,
          `$u_1 = ${F.u1}\\text{ DH}$ et $u_2 = ${F.u2}\\text{ DH}$. Comme $u_1 - u_0 \\neq u_2 - u_1$ et $\\frac{u_1}{u_0} \\neq \\frac{u_2}{u_1}$, $(u_n)$ n'est ni arithmétique ni géométrique.`
        ),
        c: [C(0.5, "حساب $u_1$ و $u_2$", "Calcul de $u_1$ et $u_2$"), C(0.5, "نفي الطبيعة الحسابية والهندسية", "Ni arithmétique ni géométrique")],
      },
      {
        q: L(
          `نضع لكل $n \\in \\mathbb{N}$ : $v_n = u_n + ${F.shift}$. بين أن $(v_n)$ متتالية هندسية أساسها $q = ${F.q}$ وحدد حدها الأول $v_0$.`,
          `On pose pour tout $n \\in \\mathbb{N}$ : $v_n = u_n + ${F.shift}$. Montrer que $(v_n)$ est une suite géométrique de raison $q = ${F.q}$ et calculer son premier terme $v_0$.`
        ),
        s: L(
          `$v_{n+1} = ${F.q}\\,u_n + ${F.dep} + ${F.shift} = ${F.q}(u_n + ${F.shift}) = ${F.q}\\,v_n$، إذن $(v_n)$ هندسية أساسها $q = ${F.q}$ وحدها الأول $v_0 = ${F.v0}$.`,
          `$v_{n+1} = ${F.q}\\,u_n + ${F.dep} + ${F.shift} = ${F.q}(u_n + ${F.shift}) = ${F.q}\\,v_n$ : $(v_n)$ est géométrique de raison $q = ${F.q}$ et de premier terme $v_0 = ${F.v0}$.`
        ),
        c: [C(0.75, "إثبات العلاقة $v_{n+1} = q v_n$", "Relation $v_{n+1} = q v_n$"), C(0.25, "حساب $v_0$", "Premier terme $v_0$")],
      },
      {
        q: L(
          `عبر عن $v_n$ ثم $u_n$ بدلالة $n$، ثم ادرس رتابة المتتالية $(u_n)$.`,
          `Exprimer $v_n$ puis $u_n$ en fonction de $n$, puis étudier la monotonie de la suite $(u_n)$.`
        ),
        s: L(
          `$v_n = ${F.v0} \\times (${F.q})^n$ ومنه $u_n = ${F.v0} \\times (${F.q})^n - ${F.shift}$. وبما أن $v_0 > 0$ و $q = ${F.q} > 1$ فإن $u_{n+1} - u_n > 0$، فالمتتالية $(u_n)$ تزايدية قطعا.`,
          `$v_n = ${F.v0} \\times (${F.q})^n$, d'où $u_n = ${F.v0} \\times (${F.q})^n - ${F.shift}$. Comme $v_0 > 0$ et $q > 1$, $(u_n)$ est strictement croissante.`
        ),
        c: [C(0.75, "تعبير $v_n$ و $u_n$ بدلالة $n$", "Expressions de $v_n$ et $u_n$"), C(0.5, "تزايد المتتالية $(u_n)$", "Monotonie")],
      },
      {
        q: L(
          `احسب الرصيد المحصل عليه بعد $10$ سنوات (نعطي $(${F.q})^{10} \\approx ${F.q10}$).`,
          `Calculer le capital acquis au bout de $10$ années (on donne $(${F.q})^{10} \\approx ${F.q10}$).`
        ),
        s: L(
          `بالتعويض بـ $n = 10$ نجد $u_{10} \\approx ${F.v0} \\times ${F.q10} - ${F.shift} = ${F.u10}\\text{ DH}$.`,
          `Pour $n = 10$ : $u_{10} \\approx ${F.v0} \\times ${F.q10} - ${F.shift} = ${F.u10}\\text{ DH}$.`
        ),
        c: [C(0.5, "تعويض $n=10$", "Application numérique"), C(0.5, "الرصيد النهائي بالدرهم", "Valeur de $u_{10}$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 51. مبادئ في المنطق والحساب العددي التناسبي (الأولى بكالوريا آداب وعلوم إنسانية — 7h)
// ---------------------------------------------------------------------------
const logiqueProportion1BacLettres: DedicatedSpec = {
  id: "LOGIQUE_PROPORTION_1BAC_LETTRES",
  match: /notions de logique et calcul numérique proportionnel/i,
  build: (v) => {
    const L2 =
      v === 0
        ? {
            p1: "(\\forall x \\in \\mathbb{R}),\\; x^2 + 1 > 0",
            neg1: "(\\exists x \\in \\mathbb{R}),\\; x^2 + 1 \\le 0",
            val1Ar: "صحيحة",
            val1Fr: "vraie",
            p2: "(\\forall x \\in \\mathbb{R}),\\; (x^2 = 4 \\implies x = 2)",
            ce: "-2",
            kSq: 3,
            ineq: "x^2 + 9 \\ge 6x",
            p0: 400,
            evAr: "تخفيض بنسبة $20\\%$ ثم زيادة بنسبة $10\\%$",
            evFr: "une remise de $20\\%$ suivie d'une hausse de $10\\%$",
            pFin: 352,
            tauxGlobAr: "انخفاض إجمالي بنسبة $12\\%$",
            tauxGlobFr: "une baisse globale de $12\\%$ (coefficient $0{,}88$)",
            mises: "20\\,000\\text{ DH},\\; 30\\,000\\text{ DH},\\; 50\\,000\\text{ DH}",
            benef: "25\\,000\\text{ DH}",
            parts: "5\\,000\\text{ DH},\\; 7\\,500\\text{ DH},\\; 12\\,500\\text{ DH}",
          }
        : {
            p1: "(\\exists x \\in \\mathbb{R}),\\; x^2 + 4 = 0",
            neg1: "(\\forall x \\in \\mathbb{R}),\\; x^2 + 4 \\neq 0",
            val1Ar: "خاطئة",
            val1Fr: "fausse",
            p2: "(\\forall x \\in \\mathbb{R}),\\; (x^2 = 9 \\implies x = 3)",
            ce: "-3",
            kSq: 4,
            ineq: "x^2 + 16 \\ge 8x",
            p0: 500,
            evAr: "زيادة بنسبة $20\\%$ ثم تخفيض بنسبة $10\\%$",
            evFr: "une hausse de $20\\%$ suivie d'une remise de $10\\%$",
            pFin: 540,
            tauxGlobAr: "ارتفاع إجمالي بنسبة $8\\%$",
            tauxGlobFr: "une hausse globale de $8\\%$ (coefficient $1{,}08$)",
            mises: "15\\,000\\text{ DH},\\; 25\\,000\\text{ DH},\\; 40\\,000\\text{ DH}",
            benef: "16\\,000\\text{ DH}",
            parts: "3\\,000\\text{ DH},\\; 5\\,000\\text{ DH},\\; 8\\,000\\text{ DH}",
          };
    return [
      {
        q: L(
          `أعط نفي وحدد قيمة حقيقة كل من العبارتين : $P_1 : ${L2.p1}$ و $P_2 : ${L2.p2}$.`,
          `Donner la négation et la valeur de vérité des propositions : $P_1 : ${L2.p1}$ et $P_2 : ${L2.p2}$.`
        ),
        s: L(
          `نفي $P_1$ هو $\\overline{P_1} : ${L2.neg1}$، والعبارة $P_1$ ${L2.val1Ar}. العبارة $P_2$ خاطئة بمثال مضاد $x = ${L2.ce}$.`,
          `$\\overline{P_1} : ${L2.neg1}$ et $P_1$ est ${L2.val1Fr}. $P_2$ est fausse (contre-exemple $x = ${L2.ce}$).`
        ),
        c: [C(0.75, "نفي وحقيقة $P_1$", "Négation et vérité de $P_1$"), C(0.5, "مثال مضاد لـ $P_2$", "Contre-exemple pour $P_2$")],
      },
      {
        q: L(
          `باستعمال التكافؤات المتتالية، بين أنه لكل $x \\in \\mathbb{R}$ لدينا : $${L2.ineq}$.`,
          `À l'aide d'équivalences successives, montrer que pour tout réel $x$, on a : $${L2.ineq}$.`
        ),
        s: L(
          `$${L2.ineq} \\iff x^2 - ${2 * L2.kSq}x + ${L2.kSq * L2.kSq} \\ge 0 \\iff (x - ${L2.kSq})^2 \\ge 0$، وهي عبارة صحيحة لكل $x \\in \\mathbb{R}$.`,
          `$${L2.ineq} \\iff (x - ${L2.kSq})^2 \\ge 0$, ce qui est vrai pour tout $x \\in \\mathbb{R}$.`
        ),
        c: [C(0.75, "سلسلة التكافؤات والمتطابقة الهامة", "Équivalences et identité remarquable"), C(0.25, "الاستنتاج", "Conclusion")],
      },
      {
        q: L(
          `ثمن منتوج هو $${L2.p0}\\text{ DH}$، خضع لـ ${L2.evAr}. احسب ثمنه النهائي ونسبة التغير الإجمالية.`,
          `Un article coûte $${L2.p0}\\text{ DH}$ et subit ${L2.evFr}. Calculer son prix final ainsi que le taux global d'évolution.`
        ),
        s: L(
          `الثمن النهائي هو $${L2.pFin}\\text{ DH}$، وهو ما يوافق ${L2.tauxGlobAr}.`,
          `Le prix final est de $${L2.pFin}\\text{ DH}$, ce qui correspond à ${L2.tauxGlobFr}.`
        ),
        c: [C(0.75, "حساب الثمن النهائي", "Prix final"), C(0.5, "نسبة التغير الإجمالية", "Taux global")],
      },
      {
        q: L(
          `ساهم ثلاثة شركاء بالمبالغ $${L2.mises}$ وحققوا ربحاً صافياً قدره $${L2.benef}$. حدد حصة كل شريك تناسبياً مع مساهمته.`,
          `Trois associés investissent respectivement $${L2.mises}$ et réalisent un bénéfice de $${L2.benef}$. Calculer la part de chacun proportionnellement à son apport.`
        ),
        s: L(
          `بحساب معامل التناسب (نسبة الربح إلى مجموع المساهمات) نجد حصص الشركاء على التوالي : $${L2.parts}$.`,
          `Par proportionnalité par rapport au capital total investi, les parts respectives sont : $${L2.parts}$.`
        ),
        c: [C(0.5, "معامل التناسبية", "Coefficient de proportionnalité"), C(0.75, "حصة كل شريك", "Parts respectives")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 52. نهايات واشتقاق الدوال العددية (الأولى بكالوريا آداب وعلوم إنسانية — 6h)
// ---------------------------------------------------------------------------
const limitesDerivation1BacLettres: DedicatedSpec = {
  id: "LIMITES_DERIVATION_1BAC_LETTRES",
  match: /^limites et dérivation des fonctions numériques$/i,
  build: (v) => {
    const F =
      v === 0
        ? { fExpr: "x^3 - 3x + 1", x0Lim: 2, ratLim: "\\frac{x^2 - 4}{x - 2}", ratVal: 4, fpFac: "3(x - 1)(x + 1)", tang0: "y = -3x + 1", r1: -1, r2: 1, fMax: 3, fMin: -1, gExpr: "\\frac{2x + 1}{x - 1}", pole: 1, gInf: 2, gpNum: -3 }
        : { fExpr: "x^3 - 12x + 2", x0Lim: 3, ratLim: "\\frac{x^2 - 9}{x - 3}", ratVal: 6, fpFac: "3(x - 2)(x + 2)", tang0: "y = -12x + 2", r1: -2, r2: 2, fMax: 18, fMin: -14, gExpr: "\\frac{3x + 1}{x - 2}", pole: 2, gInf: 3, gpNum: -7 };
    return [
      {
        q: L(
          `نعتبر الدالة الحدودية $f(x) = ${F.fExpr}$. احسب $\\lim_{x \\to +\\infty} f(x)$ و $\\lim_{x \\to -\\infty} f(x)$، ثم احسب النهاية $\\lim_{x \\to ${F.x0Lim}} ${F.ratLim}$.`,
          `Soit la fonction polynôme $f(x) = ${F.fExpr}$. Calculer $\\lim_{x \\to +\\infty} f(x)$, $\\lim_{x \\to -\\infty} f(x)$, puis calculer $\\lim_{x \\to ${F.x0Lim}} ${F.ratLim}$.`
        ),
        s: L(
          `$\\lim_{x \\to +\\infty} f(x) = +\\infty$ و $\\lim_{x \\to -\\infty} f(x) = -\\infty$. وبالتعميل بالمتطابقة الهامة نجد $\\lim_{x \\to ${F.x0Lim}} ${F.ratLim} = ${F.ratVal}$.`,
          `$\\lim_{x \\to +\\infty} f(x) = +\\infty$, $\\lim_{x \\to -\\infty} f(x) = -\\infty$, et par factorisation $\\lim_{x \\to ${F.x0Lim}} ${F.ratLim} = ${F.ratVal}$.`
        ),
        c: [C(0.5, "النهايتان عند $\\pm\\infty$", "Limites en $\\pm\\infty$"), C(0.5, "النهاية عند نقطة بالتعميل", "Limite en $x_0$")],
      },
      {
        q: L(
          `بين أن $f'(x) = ${F.fpFac}$ لكل $x \\in \\mathbb{R}$، ثم حدد معادلة المماس $(T)$ للمنحنى $(C_f)$ في النقطة ذات الأفصول $x_0 = 0$.`,
          `Montrer que $f'(x) = ${F.fpFac}$ pour tout $x \\in \\mathbb{R}$, puis déterminer l'équation de la tangente $(T)$ à $(C_f)$ au point d'abscisse $x_0 = 0$.`
        ),
        s: L(
          `بالاشتقاق والتعميل بـ $3$ نحصل على $f'(x) = ${F.fpFac}$، ومعادلة المماس في $0$ هي $y = f'(0)x + f(0)$ أي $(T) : ${F.tang0}$.`,
          `En dérivant et en factorisant par $3$, $f'(x) = ${F.fpFac}$. La tangente en $0$ a pour équation $(T) : ${F.tang0}$.`
        ),
        c: [C(0.75, "حساب وتعميل $f'(x)$", "Dérivée $f'(x)$"), C(0.5, "معادلة المماس $(T)$", "Équation de $(T)$")],
      },
      {
        q: L(
          `ادرس إشارة $f'(x)$ وضع جدول تغيرات الدالة $f$ على $\\mathbb{R}$ محدداً قيمتيها القصوى والدنيا المحليتين.`,
          `Étudier le signe de $f'(x)$, dresser le tableau de variations de $f$ sur $\\mathbb{R}$ et préciser ses extremums locaux.`
        ),
        s: L(
          `$f$ تزايدية على $]-\\infty; ${F.r1}]$ و $[${F.r2}; +\\infty[$ وتناقصية على $[${F.r1}; ${F.r2}]$؛ قيمتها القصوى المحلية $f(${F.r1}) = ${F.fMax}$ والدنيا المحلية $f(${F.r2}) = ${F.fMin}$.`,
          `$f$ croît sur $]-\\infty; ${F.r1}]$ et $[${F.r2}; +\\infty[$ et décroît sur $[${F.r1}; ${F.r2}]$ ; maximum local $f(${F.r1}) = ${F.fMax}$, minimum local $f(${F.r2}) = ${F.fMin}$.`
        ),
        c: [C(0.75, "إشارة $f'(x)$ وجدول التغيرات", "Signe et variations"), C(0.5, "المطاريف المحلية", "Extremums locaux")],
      },
      {
        q: L(
          `نعتبر الدالة المتخاطة $g(x) = ${F.gExpr}$ على $\\mathbb{R} \\setminus \\{${F.pole}\\}$. احسب $\\lim_{x \\to +\\infty} g(x)$ وبين أن $g'(x) = \\frac{${F.gpNum}}{(x - ${F.pole})^2}$.`,
          `Soit la fonction homographique $g(x) = ${F.gExpr}$ sur $\\mathbb{R} \\setminus \\{${F.pole}\\}$. Calculer $\\lim_{x \\to +\\infty} g(x)$ et montrer que $g'(x) = \\frac{${F.gpNum}}{(x - ${F.pole})^2}$.`
        ),
        s: L(
          `$\\lim_{x \\to +\\infty} g(x) = ${F.gInf}$، وباشتقاق خارج دالتين نجد $g'(x) = \\frac{${F.gpNum}}{(x - ${F.pole})^2} < 0$.`,
          `$\\lim_{x \\to +\\infty} g(x) = ${F.gInf}$, et la dérivée du quotient donne $g'(x) = \\frac{${F.gpNum}}{(x - ${F.pole})^2} < 0$.`
        ),
        c: [C(0.5, "حساب النهاية عند $+\\infty$", "Limite en $+\\infty$"), C(0.5, "حساب مشتقة الدالة المتخاطة", "Dérivée de $g$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 53. الاتصال والاشتقاق ومبرهنة رول ومبرهنة التزايدات المنتهية (2BAC_SM — 18h)
// ---------------------------------------------------------------------------
const rolleTaf2BacSm: DedicatedSpec = {
  id: "ROLLE_TAF_2BAC_SM",
  match: /théorème de rolle et taf/i,
  build: (v) => {
    const R =
      v === 0
        ? {
            poly: "x^3 - 3x^2 + 2x",
            int1: "[0; 1]",
            int2: "[1; 2]",
            openFull: "]0; 2[",
            zeros: "P(0) = P(1) = P(2) = 0",
            pPrime: "3x^2 - 6x + 2",
            rootsP: "1 - \\frac{\\sqrt{3}}{3} \\text{ et } 1 + \\frac{\\sqrt{3}}{3}",
            rootsPAr: "1 - \\frac{\\sqrt{3}}{3} \\text{ و } 1 + \\frac{\\sqrt{3}}{3}",
            aTaf: 1,
            tafEnc: "1 + \\frac{x}{2\\sqrt{1 + x}} < \\sqrt{1 + x} < 1 + \\frac{x}{2}",
            cFix: 2,
            intFix: "[1; 2]",
            imgFix: "[\\sqrt{3}; 2]",
            alpha: 2,
            kMaj: "\\frac{1}{2\\sqrt{3}}",
            u0: 1,
          }
        : {
            poly: "x^3 - 6x^2 + 8x",
            int1: "[0; 2]",
            int2: "[2; 4]",
            openFull: "]0; 4[",
            zeros: "P(0) = P(2) = P(4) = 0",
            pPrime: "3x^2 - 12x + 8",
            rootsP: "2 - \\frac{2\\sqrt{3}}{3} \\text{ et } 2 + \\frac{2\\sqrt{3}}{3}",
            rootsPAr: "2 - \\frac{2\\sqrt{3}}{3} \\text{ و } 2 + \\frac{2\\sqrt{3}}{3}",
            aTaf: 4,
            tafEnc: "2 + \\frac{x}{2\\sqrt{4 + x}} < \\sqrt{4 + x} < 2 + \\frac{x}{4}",
            cFix: 6,
            intFix: "[2; 3]",
            imgFix: "[2\\sqrt{2}; 3]",
            alpha: 3,
            kMaj: "\\frac{1}{4\\sqrt{2}}",
            u0: 2,
          };
    const sqA = v === 0 ? 1 : 2;
    return [
      {
        q: L(
          `نعتبر الدالة الحدودية $P(x) = ${R.poly}$. بتطبيق مبرهنة رول على المجالين $${R.int1}$ و $${R.int2}$، بين أن المعادلة $P'(x) = 0$ تقبل حلين مختلفين في المجال $${R.openFull}$ ثم حددهما حسابياً.`,
          `Soit la fonction polynôme $P(x) = ${R.poly}$. En appliquant le théorème de Rolle sur $${R.int1}$ et sur $${R.int2}$, montrer que l'équation $P'(x) = 0$ admet deux solutions distinctes dans $${R.openFull}$ puis les calculer.`
        ),
        s: L(
          `$P$ متصلة وقابلة للاشتقاق على $\\mathbb{R}$ مع $${R.zeros}$؛ إذن بمبرهنة رول يوجد $c_1$ و $c_2$ مختلفان يحققان $P'(c_1) = P'(c_2) = 0$. وحسابياً $P'(x) = ${R.pPrime} = 0$ تعطي $${R.rootsPAr}$.`,
          `$P$ est continue et dérivable sur $\\mathbb{R}$ avec $${R.zeros}$ : Rolle donne $c_1$ et $c_2$ distincts où $P'$ s'annule. $P'(x) = ${R.pPrime} = 0$ donne $${R.rootsP}$.`
        ),
        c: [C(0.75, "تحقق شروط مبرهنة رول", "Hypothèses de Rolle"), C(0.5, "الحساب الصريح للحلين", "Calcul explicite")],
      },
      {
        q: L(
          `بتطبيق مبرهنة التزايدات المنتهية على الدالة $t \\mapsto \\sqrt{${R.aTaf} + t}$ على المجال $[0; x]$ حيث $x > 0$، بين أن : $${R.tafEnc}$.`,
          `En appliquant le théorème des accroissements finis (TAF) à la fonction $t \\mapsto \\sqrt{${R.aTaf} + t}$ sur $[0; x]$ ($x > 0$), montrer que : $${R.tafEnc}$.`
        ),
        s: L(
          `بمبرهنة التزايدات المنتهية يوجد $c \\in ]0; x[$ بحيث $\\frac{\\sqrt{${R.aTaf} + x} - ${sqA}}{x} = \\frac{1}{2\\sqrt{${R.aTaf} + c}}$. وبما أن $0 < c < x$ فإن $\\frac{1}{2\\sqrt{${R.aTaf} + x}} < \\frac{1}{2\\sqrt{${R.aTaf} + c}} < \\frac{1}{${2 * sqA}}$، وبالضرب في $x > 0$ نحصل على التأطير.`,
          `Par le TAF, $\\exists c \\in ]0; x[$ tel que $\\frac{\\sqrt{${R.aTaf} + x} - ${sqA}}{x} = \\frac{1}{2\\sqrt{${R.aTaf} + c}}$. Comme $0 < c < x$, l'encadrement de $\\frac{1}{2\\sqrt{${R.aTaf} + c}}$ multiplié par $x > 0$ donne le résultat.`
        ),
        c: [C(0.75, "تطبيق مبرهنة التزايدات المنتهية", "Application du TAF"), C(0.75, "تأطير $c$ واستنتاج المتفاوتة المزدوجة", "Encadrement")],
      },
      {
        q: L(
          `لتكن $f$ الدالة المعرفة على $I = ${R.intFix}$ بـ $f(x) = \\sqrt{x + ${R.cFix}}$. بين أن $f(I) \\subset I$، وأن $f(${R.alpha}) = ${R.alpha}$، وأنه لكل $x \\in I$ لدينا $|f'(x)| \\le ${R.kMaj}$.`,
          `Soit $f$ définie sur $I = ${R.intFix}$ par $f(x) = \\sqrt{x + ${R.cFix}}$. Montrer que $f(I) \\subset I$, vérifier que $f(${R.alpha}) = ${R.alpha}$ et établir que pour tout $x \\in I$, $|f'(x)| \\le ${R.kMaj}$.`
        ),
        s: L(
          `$f$ تزايدية على $I$ إذن $f(I) = ${R.imgFix} \\subset I$، و $f(${R.alpha}) = ${R.alpha}$. ولكل $x \\in I$ لدينا $0 < f'(x) = \\frac{1}{2\\sqrt{x + ${R.cFix}}} \\le ${R.kMaj}$.`,
          `$f$ croît sur $I$ donc $f(I) = ${R.imgFix} \\subset I$, et $f(${R.alpha}) = ${R.alpha}$. Sur $I$, $0 < f'(x) = \\frac{1}{2\\sqrt{x + ${R.cFix}}} \\le ${R.kMaj}$.`
        ),
        c: [C(0.5, "استقرار المجال $f(I) \\subset I$", "Stabilité $f(I) \\subset I$"), C(0.75, "تأطير $|f'(x)|$", "Majoration de $|f'(x)|$")],
      },
      {
        q: L(
          `نعتبر المتتالية $(u_n)$ المعرفة بـ $u_0 = ${R.u0}$ و $u_{n+1} = f(u_n)$ لكل $n \\in \\mathbb{N}$. باستعمال متفاوتة التزايدات المنتهية، بين أن $|u_{n+1} - ${R.alpha}| \\le ${R.kMaj}|u_n - ${R.alpha}|$، ثم استنتج $|u_n - ${R.alpha}| \\le \\left(${R.kMaj}\\right)^n$ وحدد $\\lim_{n \\to +\\infty} u_n$.`,
          `Soit $(u_n)$ définie par $u_0 = ${R.u0}$ et $u_{n+1} = f(u_n)$. Par l'inégalité des accroissements finis (IAF), montrer que $|u_{n+1} - ${R.alpha}| \\le ${R.kMaj}|u_n - ${R.alpha}|$, en déduire $|u_n - ${R.alpha}| \\le \\left(${R.kMaj}\\right)^n$ et déterminer $\\lim_{n \\to +\\infty} u_n$.`
        ),
        s: L(
          `بالترجع $u_n \\in I$، وبمتفاوتة التزايدات المنتهية بين $u_n$ و $${R.alpha}$ نجد $|u_{n+1} - ${R.alpha}| = |f(u_n) - f(${R.alpha})| \\le ${R.kMaj}|u_n - ${R.alpha}|$. بالترجع نحصل على $|u_n - ${R.alpha}| \\le \\left(${R.kMaj}\\right)^n$، وبما أن $0 < ${R.kMaj} < 1$ فإن $\\lim_{n \\to +\\infty} u_n = ${R.alpha}$.`,
          `Par récurrence $u_n \\in I$, puis l'IAF donne $|u_{n+1} - ${R.alpha}| \\le ${R.kMaj}|u_n - ${R.alpha}|$ et par récurrence $|u_n - ${R.alpha}| \\le \\left(${R.kMaj}\\right)^n$. Comme $0 < ${R.kMaj} < 1$, $\\lim_{n \\to +\\infty} u_n = ${R.alpha}$.`
        ),
        c: [C(0.75, "تطبيق متفاوتة التزايدات المنتهية", "Application de l'IAF"), C(0.75, "الاستدلال بالترجع وحساب النهاية", "Récurrence et limite")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 54. المتتاليات العددية ونهاية متتالية (2BAC_LETTRES — 12h، مطابق لـ 01-a.tex التمرين 3)
// ---------------------------------------------------------------------------
const suitesLimite2BacLettres: DedicatedSpec = {
  id: "SUITES_LIMITE_2BAC_LETTRES",
  match: /^suites numériques et limite d'une suite$/i,
  build: (v) => {
    const S =
      v === 0
        ? { u0: 2, q: "\\frac{1}{2}", b: 3, lim: 6, u1: 4, u2: 5, diff: "-\\frac{1}{2}(u_n - 6)", v0: -4 }
        : { u0: 1, q: "\\frac{1}{3}", b: 4, lim: 6, u1: "\\frac{13}{3}", u2: "\\frac{49}{9}", diff: "-\\frac{2}{3}(u_n - 6)", v0: -5 };
    return [
      {
        q: L(
          `نعتبر المتتالية $(u_n)_{n \\in \\mathbb{N}}$ المعرفة بـ $u_0 = ${S.u0}$ و $u_{n+1} = ${S.q}u_n + ${S.b}$. احسب $u_1$ و $u_2$، ثم بين بالترجع أنه لكل $n \\in \\mathbb{N}$ لدينا $u_n < ${S.lim}$.`,
          `Soit $(u_n)_{n \\in \\mathbb{N}}$ la suite définie par $u_0 = ${S.u0}$ et $u_{n+1} = ${S.q}u_n + ${S.b}$. Calculer $u_1$ et $u_2$, puis montrer par récurrence que pour tout $n \\in \\mathbb{N}$, $u_n < ${S.lim}$.`
        ),
        s: L(
          `$u_1 = ${S.u1}$ و $u_2 = ${S.u2}$. أساس الترجع: $u_0 = ${S.u0} < ${S.lim}$. الوراثة: إذا كان $u_n < ${S.lim}$ فإن $u_{n+1} < ${S.q} \\times ${S.lim} + ${S.b} = ${S.lim}$؛ إذن $u_n < ${S.lim}$ لكل $n \\in \\mathbb{N}$.`,
          `$u_1 = ${S.u1}$ et $u_2 = ${S.u2}$. Initialisation : $u_0 = ${S.u0} < ${S.lim}$. Hérédité : $u_n < ${S.lim} \\implies u_{n+1} < ${S.lim}$.`
        ),
        c: [C(0.5, "حساب $u_1$ و $u_2$", "Calcul de $u_1, u_2$"), C(0.75, "البرهان بالترجع", "Récurrence")],
      },
      {
        q: L(
          `بين أنه لكل $n \\in \\mathbb{N}$ لدينا $u_{n+1} - u_n = ${S.diff}$، ثم استنتج رتابة المتتالية $(u_n)$ وأنها متقاربة.`,
          `Montrer que pour tout $n \\in \\mathbb{N}$, $u_{n+1} - u_n = ${S.diff}$, puis en déduire la monotonie de $(u_n)$ et sa convergence.`
        ),
        s: L(
          `بما أن $u_n < ${S.lim}$ فإن $u_n - ${S.lim} < 0$ ومنه $u_{n+1} - u_n > 0$: المتتالية $(u_n)$ تزايدية قطعا ومكبورة بـ $${S.lim}$ فهي متقاربة.`,
          `Comme $u_n - ${S.lim} < 0$, on a $u_{n+1} - u_n > 0$ : $(u_n)$ est strictement croissante et majorée par $${S.lim}$, donc convergente.`
        ),
        c: [C(0.5, "إشارة الفرق والرتابة", "Monotonie"), C(0.5, "استنتاج التقارب", "Convergence")],
      },
      {
        q: L(
          `نضع لكل $n \\in \\mathbb{N}$ : $v_n = u_n - ${S.lim}$. بين أن $(v_n)$ متتالية هندسية أساسها $q = ${S.q}$ واحسب $v_0$.`,
          `On pose pour tout $n \\in \\mathbb{N}$ : $v_n = u_n - ${S.lim}$. Montrer que $(v_n)$ est une suite géométrique de raison $q = ${S.q}$ et calculer $v_0$.`
        ),
        s: L(
          `$v_{n+1} = ${S.q}u_n + ${S.b} - ${S.lim} = ${S.q}(u_n - ${S.lim}) = ${S.q}v_n$، وحدها الأول $v_0 = u_0 - ${S.lim} = ${S.v0}$.`,
          `$v_{n+1} = ${S.q}(u_n - ${S.lim}) = ${S.q}v_n$, et son premier terme vaut $v_0 = ${S.v0}$.`
        ),
        c: [C(0.75, "إثبات أن $(v_n)$ هندسية", "Nature géométrique"), C(0.25, "حساب $v_0$", "Calcul de $v_0$")],
      },
      {
        q: L(
          `اكتب $v_n$ ثم $u_n$ بدلالة $n$، واحسب نهاية المتتالية $(u_n)$.`,
          `Exprimer $v_n$ puis $u_n$ en fonction de $n$, et calculer $\\lim_{n \\to +\\infty} u_n$.`
        ),
        s: L(
          `$v_n = ${S.v0}\\left(${S.q}\\right)^n$ ومنه $u_n = ${S.lim} + ${S.v0}\\left(${S.q}\\right)^n$. وبما أن $-1 < ${S.q} < 1$ فإن $\\lim_{n \\to +\\infty} \\left(${S.q}\\right)^n = 0$ ومنه $\\lim_{n \\to +\\infty} u_n = ${S.lim}$.`,
          `$v_n = ${S.v0}\\left(${S.q}\\right)^n$ et $u_n = ${S.lim} + ${S.v0}\\left(${S.q}\\right)^n$. Comme $-1 < ${S.q} < 1$, $\\lim_{n \\to +\\infty} u_n = ${S.lim}$.`
        ),
        c: [C(0.75, "تعبير $v_n$ و $u_n$", "Expressions explicites"), C(0.5, "حساب النهاية مع التعليل", "Limite justifiée")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 55. المتتاليات العددية الترجعية وتقاربها (2BAC_SM, 2BAC_PC, 2BAC_SVT_AGRO, 2BAC_STE_STM)
// ---------------------------------------------------------------------------
const suitesRecurrentes2Bac: DedicatedSpec = {
  id: "SUITES_RECURRENTES_2BAC",
  match: /(^les suites numériques$|suites numériques.*(convergence|récurrentes))/i,
  build: (v) => {
    const S =
      v === 0
        ? {
            u0: 1,
            a: 3,
            b: 2,
            u1: "\\frac{5}{3}",
            u2: "\\frac{21}{11}",
            q: "\\frac{1}{4}",
            v0: "-\\frac{1}{2}",
            vn: "-\\frac{1}{2}\\left(\\frac{1}{4}\\right)^n",
            sn: "-\\frac{2}{3}\\left(1 - \\left(\\frac{1}{4}\\right)^{n+1}\\right)",
          }
        : {
            u0: 2,
            a: 4,
            b: 3,
            u1: "\\frac{11}{4}",
            u2: "\\frac{56}{19}",
            q: "\\frac{1}{5}",
            v0: "-\\frac{1}{3}",
            vn: "-\\frac{1}{3}\\left(\\frac{1}{5}\\right)^n",
            sn: "-\\frac{5}{12}\\left(1 - \\left(\\frac{1}{5}\\right)^{n+1}\\right)",
          };
    return [
      {
        q: L(
          `نعتبر المتتالية العددية $(u_n)_{n \\in \\mathbb{N}}$ المعرفة بـ $u_0 = ${S.u0}$ و $u_{n+1} = \\frac{${S.a}u_n + ${S.b}}{u_n + 2}$ لكل $n \\in \\mathbb{N}$. احسب $u_1$ و $u_2$، ثم بين بالترجع أنه لكل $n \\in \\mathbb{N}$ لدينا $0 < u_n < ${S.b}$.`,
          `Soit $(u_n)_{n \\in \\mathbb{N}}$ la suite définie par $u_0 = ${S.u0}$ et $u_{n+1} = \\frac{${S.a}u_n + ${S.b}}{u_n + 2}$ pour tout $n \\in \\mathbb{N}$. Calculer $u_1$ et $u_2$, puis montrer par récurrence que pour tout $n \\in \\mathbb{N}$, $0 < u_n < ${S.b}$.`
        ),
        s: L(
          `$u_1 = ${S.u1}$ و $u_2 = ${S.u2}$. أساس الترجع: $0 < u_0 = ${S.u0} < ${S.b}$. الوراثة: إذا كان $0 < u_n < ${S.b}$ فإن $u_{n+1} > 0$ و $u_{n+1} - ${S.b} = \\frac{u_n - ${S.b}}{u_n + 2} < 0$؛ إذن $0 < u_n < ${S.b}$ لكل $n \\in \\mathbb{N}$.`,
          `$u_1 = ${S.u1}$ et $u_2 = ${S.u2}$. Initialisation : $0 < u_0 = ${S.u0} < ${S.b}$. Hérédité : si $0 < u_n < ${S.b}$, alors $u_{n+1} > 0$ et $u_{n+1} - ${S.b} = \\frac{u_n - ${S.b}}{u_n + 2} < 0$.`
        ),
        c: [C(0.5, "حساب $u_1$ و $u_2$", "Calcul de $u_1, u_2$"), C(0.75, "البرهان بالترجع على التأطير", "Récurrence sur $0 < u_n < b$")],
      },
      {
        q: L(
          `بين أنه لكل $n \\in \\mathbb{N}$ لدينا $u_{n+1} - u_n = \\frac{-(u_n - ${S.b})(u_n + 1)}{u_n + 2}$، ثم ادرس رتابة المتتالية $(u_n)$ واستنتج أنها متقاربة.`,
          `Montrer que pour tout $n \\in \\mathbb{N}$, $u_{n+1} - u_n = \\frac{-(u_n - ${S.b})(u_n + 1)}{u_n + 2}$, puis étudier la monotonie de $(u_n)$ et en déduire qu'elle est convergente.`
        ),
        s: L(
          `بتوحيد المقام والتعميل نحصل على الصيغة. وبما أن $0 < u_n < ${S.b}$ فإن $u_n - ${S.b} < 0$ و $u_n + 1 > 0$، إذن $u_{n+1} - u_n > 0$: المتتالية تزايدية قطعا ومكبورة بـ $${S.b}$، فهي متقاربة.`,
          `En réduisant au même dénominateur, on obtient la factorisation. Comme $0 < u_n < ${S.b}$, $u_{n+1} - u_n > 0$ : $(u_n)$ est strictement croissante et majorée par $${S.b}$, donc convergente.`
        ),
        c: [C(0.5, "تعميل الفرق $u_{n+1} - u_n$", "Factorisation de $u_{n+1}-u_n$"), C(0.75, "الرتابة واستنتاج التقارب", "Monotonie et convergence")],
      },
      {
        q: L(
          `نعتبر المتتالية المساعدة $(v_n)$ المعرفة على $\\mathbb{N}$ بـ $v_n = \\frac{u_n - ${S.b}}{u_n + 1}$. بين أن $(v_n)$ متتالية هندسية أساسها $q = ${S.q}$ وحدد حدها الأول $v_0$.`,
          `On considère la suite auxiliaire $(v_n)$ définie sur $\\mathbb{N}$ par $v_n = \\frac{u_n - ${S.b}}{u_n + 1}$. Montrer que $(v_n)$ est une suite géométrique de raison $q = ${S.q}$ et calculer son premier terme $v_0$.`
        ),
        s: L(
          `$v_{n+1} = \\frac{u_{n+1} - ${S.b}}{u_{n+1} + 1} = \\frac{u_n - ${S.b}}{${S.a + 1}(u_n + 1)} = ${S.q}v_n$، وحدها الأول $v_0 = \\frac{${S.u0} - ${S.b}}{${S.u0} + 1} = ${S.v0}$.`,
          `$v_{n+1} = \\frac{u_n - ${S.b}}{${S.a + 1}(u_n + 1)} = ${S.q}v_n$, et son premier terme vaut $v_0 = ${S.v0}$.`
        ),
        c: [C(0.75, "إثبات العلاقة $v_{n+1} = q v_n$", "Preuve de $v_{n+1} = q v_n$"), C(0.25, "حساب $v_0$", "Calcul de $v_0$")],
      },
      {
        q: L(
          `اكتب $v_n$ ثم $u_n$ بدلالة $n$، ثم احسب $\\lim_{n \\to +\\infty} u_n$ والمجموع $S_n = v_0 + v_1 + \\dots + v_n$ بدلالة $n$.`,
          `Exprimer $v_n$ puis $u_n$ en fonction de $n$, calculer $\\lim_{n \\to +\\infty} u_n$ et exprimer la somme $S_n = v_0 + v_1 + \\dots + v_n$ en fonction de $n$.`
        ),
        s: L(
          `$v_n = ${S.vn}$ ومنه $u_n = \\frac{${S.b} + v_n}{1 - v_n}$. بما أن $0 < ${S.q} < 1$ فإن $\\lim_{n \\to +\\infty} v_n = 0$ ومنه $\\lim_{n \\to +\\infty} u_n = ${S.b}$. والمجموع $S_n = ${S.sn}$.`,
          `$v_n = ${S.vn}$ et $u_n = \\frac{${S.b} + v_n}{1 - v_n}$. Comme $0 < ${S.q} < 1$, $\\lim v_n = 0$ donc $\\lim_{n \\to +\\infty} u_n = ${S.b}$, et $S_n = ${S.sn}$.`
        ),
        c: [C(0.75, "تعبير $v_n$ و $u_n$ والنهاية", "Expressions et limite"), C(0.5, "حساب المجموع $S_n$", "Somme $S_n$")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 56. حساب الاحتمالات والمتغيرات العشوائية (الثانية بكالوريا — جميع المسالك)
// ---------------------------------------------------------------------------
const probabilites2Bac: DedicatedSpec = {
  id: "PROBABILITES_2BAC",
  match: /calcul des probabilités/i,
  build: (v) => {
    const P =
      v === 0
        ? {
            tot: 9,
            r: 4,
            g: 3,
            b: 2,
            card: 84,
            pA: "\\frac{5}{84}",
            pB: "\\frac{7}{12}",
            pC: "\\frac{2}{7}",
            pBC: "\\frac{24}{49}",
            law0: "\\frac{5}{12}",
            law1: "\\frac{1}{2}",
            law2: "\\frac{1}{12}",
            esp: "\\frac{2}{3}",
            pBinom: "\\frac{1\\,715}{5\\,184}",
            qB: "\\frac{5}{12}",
          }
        : {
            tot: 10,
            r: 5,
            g: 3,
            b: 2,
            card: 120,
            pA: "\\frac{11}{120}",
            pB: "\\frac{8}{15}",
            pC: "\\frac{1}{4}",
            pBC: "\\frac{15}{32}",
            law0: "\\frac{7}{15}",
            law1: "\\frac{7}{15}",
            law2: "\\frac{1}{15}",
            esp: "\\frac{3}{5}",
            pBinom: "\\frac{14\\,336}{50\\,625}",
            qB: "\\frac{7}{15}",
          };
    return [
      {
        q: L(
          `يحتوي كيس على $${P.tot}$ كرات لا يمكن التمييز بينها باللمس : $${P.r}$ حمراء و $${P.g}$ خضراء وكرتان بيضاوان. نسحب عشوائياً وفي آن واحد $3$ كرات من الكيس. بين أن $\\mathrm{Card}(\\Omega) = ${P.card}$، ثم احسب احتمال كل من الحدثين $A$ : «سحب $3$ كرات من نفس اللون» و $B$ : «سحب كرة بيضاء واحدة على الأقل».`,
          `Une urne contient $${P.tot}$ boules indiscernables au toucher : $${P.r}$ rouges, $${P.g}$ vertes et $2$ blanches. On tire simultanément $3$ boules de l'urne. Vérifier que $\\mathrm{Card}(\\Omega) = ${P.card}$, puis calculer la probabilité des événements $A$ : « Obtenir $3$ boules de même couleur » et $B$ : « Obtenir au moins une boule blanche ».`
        ),
        s: L(
          `$\\mathrm{Card}(\\Omega) = C_{${P.tot}}^3 = ${P.card}$. لدينا $P(A) = \\frac{C_${P.r}^3 + C_${P.g}^3}{${P.card}} = ${P.pA}$، وبالحدث المضاد $P(B) = 1 - \\frac{C_{${P.tot - 2}}^3}{${P.card}} = ${P.pB}$.`,
          `$\\mathrm{Card}(\\Omega) = C_{${P.tot}}^3 = ${P.card}$. $P(A) = \\frac{C_${P.r}^3 + C_${P.g}^3}{${P.card}} = ${P.pA}$ et $P(B) = 1 - P(\\overline{B}) = 1 - \\frac{C_{${P.tot - 2}}^3}{${P.card}} = ${P.pB}$.`
        ),
        c: [C(0.5, "حساب $\\mathrm{Card}(\\Omega)$ و $P(A)$", "$\\mathrm{Card}(\\Omega)$ et $P(A)$"), C(0.75, "حساب $P(B)$ بالحدث المضاد", "Calcul de $P(B)$")],
      },
      {
        q: L(
          `نعتبر الحدث $C$ : «سحب $3$ كرات مختلفة اللون مثنى مثنى». احسب $P(C)$ والاحتمال الشرطي $P_B(C)$، ثم بين هل الحدثان $B$ و $C$ مستقلان.`,
          `Soit l'événement $C$ : « Obtenir $3$ boules de couleurs deux à deux distinctes ». Calculer $P(C)$ ainsi que la probabilité conditionnelle $P_B(C)$, et préciser si $B$ et $C$ sont indépendants.`
        ),
        s: L(
          `$P(C) = \\frac{${P.r} \\times ${P.g} \\times 2}{${P.card}} = ${P.pC}$. بما أن كل سحبة ثلاثية الألوان تضم بالضرورة كرة بيضاء فإن $C \\subset B$ أي $B \\cap C = C$، ومنه $P_B(C) = \\frac{P(C)}{P(B)} = ${P.pBC} \\neq P(C)$: الحدثان $B$ و $C$ غير مستقلين.`,
          `$P(C) = \\frac{${P.r} \\times ${P.g} \\times 2}{${P.card}} = ${P.pC}$. Comme $C \\subset B$, on a $B \\cap C = C$, d'où $P_B(C) = \\frac{P(C)}{P(B)} = ${P.pBC} \\neq P(C)$ : $B$ et $C$ ne sont pas indépendants.`
        ),
        c: [C(0.5, "حساب $P(C)$", "Calcul de $P(C)$"), C(0.75, "حساب $P_B(C)$ ودراسة الاستقلالية", "$P_B(C)$ et indépendance")],
      },
      {
        q: L(
          `ليكن $X$ المتغير العشوائي الذي يربط كل سحبة بعدد الكرات البيضاء المسحوبة. حدد $X(\\Omega)$ وقانون احتمال $X$، ثم احسب الأمل الرياضي $E(X)$.`,
          `Soit $X$ la variable aléatoire égale au nombre de boules blanches tirées. Déterminer $X(\\Omega)$ et la loi de probabilité de $X$, puis calculer l'espérance mathématique $E(X)$.`
        ),
        s: L(
          `$X(\\Omega) = \\{0; 1; 2\\}$ مع $P(X = 0) = ${P.law0}$ و $P(X = 1) = ${P.law1}$ و $P(X = 2) = ${P.law2}$ (المجموع يساوي $1$). الأمل الرياضي : $E(X) = 0 \\times ${P.law0} + 1 \\times ${P.law1} + 2 \\times ${P.law2} = ${P.esp}$.`,
          `$X(\\Omega) = \\{0; 1; 2\\}$ avec $P(X = 0) = ${P.law0}$, $P(X = 1) = ${P.law1}$ et $P(X = 2) = ${P.law2}$. Espérance : $E(X) = ${P.esp}$.`
        ),
        c: [C(0.75, "قانون احتمال $X$", "Loi de probabilité de $X$"), C(0.5, "الأمل الرياضي $E(X)$", "Espérance $E(X)$")],
      },
      {
        q: L(
          `نعيد التجربة السابقة $4$ مرات متتالية ومستقلة مع إرجاع الكرات الثلاث إلى الكيس بعد كل سحبة. احسب احتمال تحقق الحدث $B$ ثلاث مرات بالضبط.`,
          `On répète l'épreuve précédente $4$ fois de manière indépendante en remettant les $3$ boules dans l'urne après chaque tirage. Calculer la probabilité que l'événement $B$ se réalise exactement $3$ fois.`
        ),
        s: L(
          `عدد مرات تحقق $B$ يتبع القانون الحداني $\\mathcal{B}\\left(4; ${P.pB}\\right)$، إذن الاحتمال المطلوب هو $C_4^3 \\left(${P.pB}\\right)^3 \\left(${P.qB}\\right)^1 = ${P.pBinom}$.`,
          `Par le schéma de Bernoulli $\\mathcal{B}\\left(4; ${P.pB}\\right)$, la probabilité vaut $C_4^3 \\left(${P.pB}\\right)^3 \\left(${P.qB}\\right)^1 = ${P.pBinom}$.`
        ),
        c: [C(0.5, "التعرف على القانون الحداني", "Loi binomiale"), C(0.75, "حساب الاحتمال", "Calcul de la probabilité")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 57. الاشتقاق ودراسة الدوال والتمثيل المبياني (2BAC_SVT_AGRO, 2BAC_STE_STM, 2BAC_ECO_TGC)
// ---------------------------------------------------------------------------
const etudeFonctions2BacSvtSteEco: DedicatedSpec = {
  id: "ETUDE_FONCTIONS_2BAC_SVT_STE_ECO",
  match: /(dérivation, étude des fonctions et représentation|continuité, dérivation et étude des fonctions|^dérivation et étude des fonctions$)/i,
  build: (v) => {
    const F =
      v === 0
        ? {
            pole: 2,
            fExpr: "x - 1 + \\frac{4}{x - 2}",
            lineY: "x - 1",
            fpFac: "\\frac{x(x - 4)}{(x - 2)^2}",
            r1: 0,
            r2: 4,
            fMax: -3,
            fMin: 5,
            xT: 3,
            tang: "y = -3x + 15",
            om: "\\Omega(2; 1)",
            symCheck: "f(4 - x) + f(x) = 2",
          }
        : {
            pole: 1,
            fExpr: "x + 1 + \\frac{9}{x - 1}",
            lineY: "x + 1",
            fpFac: "\\frac{(x + 2)(x - 4)}{(x - 1)^2}",
            r1: -2,
            r2: 4,
            fMax: -4,
            fMin: 8,
            xT: 2,
            tang: "y = -8x + 28",
            om: "\\Omega(1; 2)",
            symCheck: "f(2 - x) + f(x) = 4",
          };
    return [
      {
        q: L(
          `نعتبر الدالة $f$ المعرفة على $D_f = \\mathbb{R} \\setminus \\{${F.pole}\\}$ بـ : $f(x) = ${F.fExpr}$، وليكن $(C_f)$ منحناها في معلم متعامد ممنظم $(O; \\vec{i}; \\vec{j})$. احسب النهايات عند محدات $D_f$، وبين أن المستقيم $(\\Delta) : y = ${F.lineY}$ مقارب مائل لـ $(C_f)$ بجوار $\\pm\\infty$ وادرس الوضع النسبي لـ $(C_f)$ و $(\\Delta)$.`,
          `Soit $f$ définie sur $D_f = \\mathbb{R} \\setminus \\{${F.pole}\\}$ par : $f(x) = ${F.fExpr}$ et $(C_f)$ sa courbe dans un repère orthonormé $(O; \\vec{i}; \\vec{j})$. Calculer les limites aux bornes de $D_f$, montrer que $(\\Delta) : y = ${F.lineY}$ est asymptote oblique en $\\pm\\infty$ et étudier la position relative de $(C_f)$ et $(\\Delta)$.`
        ),
        s: L(
          `$\\lim_{x \\to ${F.pole}^-} f(x) = -\\infty$ و $\\lim_{x \\to ${F.pole}^+} f(x) = +\\infty$ ($x = ${F.pole}$ مقارب عمودي). $\\lim_{x \\to \\pm\\infty} [f(x) - (${F.lineY})] = 0$؛ المنحنى $(C_f)$ تحت $(\\Delta)$ على $]-\\infty; ${F.pole}[$ وفوقه على $]${F.pole}; +\\infty[$.`,
          `$\\lim_{${F.pole}^-} f = -\\infty$, $\\lim_{${F.pole}^+} f = +\\infty$ ($x = ${F.pole}$ asymptote verticale). $\\lim_{\\pm\\infty}[f(x) - (${F.lineY})] = 0$ : $(C_f)$ est au-dessous de $(\\Delta)$ sur $]-\\infty; ${F.pole}[$ et au-dessus sur $]${F.pole}; +\\infty[$.`
        ),
        c: [C(0.75, "النهايات والمقارب العمودي", "Limites et asymptote verticale"), C(0.75, "المقارب المائل والوضع النسبي", "Asymptote oblique et position")],
      },
      {
        q: L(
          `بين أنه لكل $x \\in D_f$ لدينا $f'(x) = ${F.fpFac}$، ثم ادرس إشارتها وضع جدول تغيرات الدالة $f$.`,
          `Montrer que pour tout $x \\in D_f$, $f'(x) = ${F.fpFac}$, puis étudier son signe et dresser le tableau de variations de $f$.`
        ),
        s: L(
          `بالاشتقاق وتوحيد المقام نحصل على $f'(x) = ${F.fpFac}$. الدالة $f$ تزايدية على $]-\\infty; ${F.r1}]$ و $[${F.r2}; +\\infty[$ وتناقصية على $[${F.r1}; ${F.pole}[$ و $]${F.pole}; ${F.r2}]$، مع قيمة قصوى محلية $f(${F.r1}) = ${F.fMax}$ ودنيا محلية $f(${F.r2}) = ${F.fMin}$.`,
          `En dérivant, $f'(x) = ${F.fpFac}$. $f$ croît sur $]-\\infty; ${F.r1}]$ et $[${F.r2}; +\\infty[$, décroît sur $[${F.r1}; ${F.pole}[$ et $]${F.pole}; ${F.r2}]$, avec maximum local $f(${F.r1}) = ${F.fMax}$ et minimum local $f(${F.r2}) = ${F.fMin}$.`
        ),
        c: [C(0.75, "حساب وتعميل $f'(x)$", "Dérivée $f'(x)$"), C(0.75, "جدول التغيرات والمطاريف", "Tableau de variations")],
      },
      {
        q: L(
          `اكتب معادلة المماس $(T)$ للمنحنى $(C_f)$ في النقطة ذات الأفصول $x_0 = ${F.xT}$، وبين أن نقطة تقاطع المقاربين $${F.om}$ مركز تماثل للمنحنى $(C_f)$.`,
          `Donner l'équation de la tangente $(T)$ à $(C_f)$ au point d'abscisse $x_0 = ${F.xT}$, puis montrer que le point d'intersection des asymptotes $${F.om}$ est centre de symétrie de $(C_f)$.`
        ),
        s: L(
          `معادلة المماس هي $(T) : ${F.tang}$. ولكل $x \\in D_f$ لدينا $2 \\times ${F.pole} - x \\in D_f$ و $${F.symCheck}$، إذن $${F.om}$ مركز تماثل لـ $(C_f)$.`,
          `La tangente a pour équation $(T) : ${F.tang}$. Pour tout $x \\in D_f$, $2 \\times ${F.pole} - x \\in D_f$ et $${F.symCheck}$, donc $${F.om}$ est centre de symétrie de $(C_f)$.`
        ),
        c: [C(0.5, "معادلة المماس $(T)$", "Tangente $(T)$"), C(0.75, "إثبات مركز التماثل $\\Omega$", "Centre de symétrie")],
      },
      {
        q: L(
          `أنشئ المقاربين والمنحنى $(C_f)$، ثم ناقش مبيانياً حسب قيم الوسيط الحقيقي $m$ عدد حلول المعادلة $f(x) = m$.`,
          `Construire les deux asymptotes et la courbe $(C_f)$, puis discuter graphiquement suivant les valeurs du paramètre réel $m$ le nombre de solutions de l'équation $f(x) = m$.`
        ),
        s: L(
          `بعد الإنشاء: المعادلة $f(x) = m$ تقبل حلين مختلفين إذا كان $m \\in ]-\\infty; ${F.fMax}[ \\cup ]${F.fMin}; +\\infty[$، وحلاً وحيداً مزدوجاً إذا كان $m \\in \\{${F.fMax}; ${F.fMin}\\}$، ولا تقبل أي حل إذا كان $m \\in ]${F.fMax}; ${F.fMin}[$.`,
          `Graphiquement : $f(x) = m$ admet $2$ solutions si $m \\in ]-\\infty; ${F.fMax}[ \\cup ]${F.fMin}; +\\infty[$, $1$ solution si $m \\in \\{${F.fMax}; ${F.fMin}\\}$, et $0$ solution si $m \\in ]${F.fMax}; ${F.fMin}[$.`
        ),
        c: [C(0.75, "إنشاء المقاربين و $(C_f)$", "Tracé de $(C_f)$"), C(0.75, "المناقشة المبيانية حسب $m$", "Discussion graphique")],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 57. الدوال الأسية ودراسة الدوال المترابطة (2BAC PC / SVT / SM / STE / ECO / Lettres)
// ---------------------------------------------------------------------------
const fonctionsExponentielles2Bac: DedicatedSpec = {
  id: "FONCTIONS_EXPONENTIELLES_2BAC",
  match: /^(fonctions? exponentielles?(\s+et\s+étude de fonctions|\s+népérienne)?|fonctions logarithmiques et exponentielles)$/i,
  build: (v) => {
    const P = v === 0
      ? {
          gExpr: "e^x - x - 1",
          gPrime: "e^x - 1",
          fExpr: "x + 1 + (x + 2)e^{-x}",
          expFactor: "e^{-x}",
          asymp: "y = x + 1",
          diffSign: "(x + 2)e^{-x}",
          crossPt: "A(-2; -1)",
          xCross: "-2",
          fZero: "3",
        }
      : {
          gExpr: "e^{2x} - 2x - 1",
          gPrime: "2(e^{2x} - 1)",
          fExpr: "x + 2 + (x + 1)e^{-2x}",
          expFactor: "e^{-2x}",
          asymp: "y = x + 2",
          diffSign: "(x + 1)e^{-2x}",
          crossPt: "A(-1; 1)",
          xCross: "-1",
          fZero: "3",
        };
    return [
      {
        q: L(
          `الجزء الأول : نعتبر الدالة المساعدة $g$ المعرفة على $\\mathbb{R}$ بـ : $g(x) = ${P.gExpr}$. احسب $g'(x)$ لكل $x \\in \\mathbb{R}$ ثم ضع جدول تغيرات الدالة $g$.`,
          `Partie I : On considère la fonction auxiliaire $g$ définie sur $\\mathbb{R}$ par : $g(x) = ${P.gExpr}$. Calculer $g'(x)$ pour tout $x \\in \\mathbb{R}$ puis dresser le tableau de variations de $g$.`
        ),
        s: L(
          `$g$ قابلة للاشتقاق على $\\mathbb{R}$ ولدينا $g'(x) = ${P.gPrime}$. تنعدم المشتقة في $0$، وهي سالبة على $]-\\infty; 0]$ وموجبة على $[0; +\\infty[$. إذن $g$ تناقصية على $]-\\infty; 0]$ وتزايدية على $[0; +\\infty[$ مع قيمة دنيا مطلقة $g(0) = 0$.`,
          `$g$ est dérivable sur $\\mathbb{R}$ et $g'(x) = ${P.gPrime}$, qui s'annule en $0$, négative sur $]-\\infty; 0]$ et positive sur $[0; +\\infty[$. Le minimum absolu est $g(0) = 0$.`
        ),
        c: [
          C(0.5, "حساب g'(x) ودراسة إشارتها", "Calcul et signe de g'(x)"),
          C(0.5, "جدول التغيرات والقيمة الدنيا g(0)=0", "Tableau de variations et minimum g(0)=0"),
        ],
      },
      {
        q: L(
          `احسب $g(0)$، ثم استنتج أنه لكل $x \\in \\mathbb{R}$ لدينا : $g(x) \\ge 0$.`,
          `Calculer $g(0)$, puis en déduire que pour tout $x \\in \\mathbb{R}$ : $g(x) \\ge 0$.`
        ),
        s: L(
          `لدينا $g(0) = 1 - 0 - 1 = 0$. وبما أن $0$ قيمة دنيا مطلقة للدالة $g$ على $\\mathbb{R}$، فإن $g(x) \\ge 0$ لكل $x \\in \\mathbb{R}$.`,
          `On a $g(0) = 0$. Comme $g(0)$ est le minimum global de $g$ sur $\\mathbb{R}$, on en déduit que $g(x) \\ge 0$ pour tout $x \\in \\mathbb{R}$.`
        ),
        c: [
          C(0.5, "حساب g(0)=0", "Calcul de g(0)=0"),
          C(0.5, "استنتاج الإشارة على R", "Déduction du signe sur R"),
        ],
      },
      {
        q: L(
          `الجزء الثاني : نعتبر الدالة العددية $f$ المعرفة على $\\mathbb{R}$ بـ : $f(x) = ${P.fExpr}$، وليكن $(C_f)$ منحناها في معلم متعامد ممنظم $(O; \\vec{i}; \\vec{j})$. احسب $\\lim_{x \\to -\\infty} f(x)$ و $\\lim_{x \\to +\\infty} f(x)$، ثم بين أن المستقيم $(\\Delta) : ${P.asymp}$ مقارب مائل للمنحنى $(C_f)$ بجوار $+\\infty$ وحدد الوضع النسبي لـ $(C_f)$ و $(\\Delta)$.`,
          `Partie II : On considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x) = ${P.fExpr}$, et $(C_f)$ sa courbe dans un repère orthonormé $(O; \\vec{i}; \\vec{j})$. Calculer $\\lim_{x \\to -\\infty} f(x)$ et $\\lim_{x \\to +\\infty} f(x)$, montrer que $(\\Delta) : ${P.asymp}$ est asymptote oblique à $(C_f)$ en $+\\infty$ et étudier la position relative de $(C_f)$ et $(\\Delta)$.`
        ),
        s: L(
          `بجوار $-\\infty$، بتعميل ${P.expFactor} نجد $\\lim_{x \\to -\\infty} f(x) = -\\infty$. وبجوار $+\\infty$ لدينا $\\lim_{x \\to +\\infty} ${P.diffSign} = 0$ ومنه $\\lim_{x \\to +\\infty} f(x) = +\\infty$ والمستقيم $(\\Delta) : ${P.asymp}$ مقارب مائل. إشارة $f(x) - (${P.asymp.replace("y = ", "")}) = ${P.diffSign}$ هي إشارة $x - (${P.xCross})$ : المنحنى تحت $(\\Delta)$ على $]-\\infty; ${P.xCross}[$ وفوقه على $]${P.xCross}; +\\infty[$ ويتقاطعان في ${P.crossPt}.`,
          `En $-\\infty$, $\\lim_{x \\to -\\infty} f(x) = -\\infty$. En $+\\infty$, $\\lim_{x \\to +\\infty} ${P.diffSign} = 0$, donc $\\lim_{+\\infty} f = +\\infty$ et $(\\Delta) : ${P.asymp}$ est asymptote oblique. $(C_f)$ est sous $(\\Delta)$ sur $]-\\infty; ${P.xCross}[$, au-dessus sur $]${P.xCross}; +\\infty[$ et le coupe en ${P.crossPt}.`
        ),
        c: [
          C(0.5, "حساب النهايتين عند -∞ و +∞", "Calcul des deux limites"),
          C(0.5, "المقارب المائل والوضع النسبي", "Asymptote oblique et position relative"),
        ],
      },
      {
        q: L(
          `بين أنه لكل $x \\in \\mathbb{R}$ لدينا $f'(x) = ${P.expFactor} g(x)$ وضع جدول تغيرات الدالة $f$، ثم حدد معادلة المماس $(T)$ عند $x_0 = 0$ وأنشئ $(\\Delta)$ و $(T)$ و $(C_f)$ في المعلم $(O; \\vec{i}; \\vec{j})$.`,
          `Montrer que pour tout $x \\in \\mathbb{R}$, $f'(x) = ${P.expFactor} g(x)$ et dresser le tableau de variations de $f$, puis donner l'équation de la tangente $(T)$ en $x_0 = 0$ et tracer $(\\Delta)$, $(T)$ et $(C_f)$ dans $(O; \\vec{i}; \\vec{j})$.`
        ),
        s: L(
          `بتطبيق مشتقة الجداء نجد $f'(x) = ${P.expFactor}(${P.gExpr}) = ${P.expFactor}g(x) \\ge 0$، إذن $f$ تزايدية قطعا على $\\mathbb{R}$. عند $0$ لدينا $f(0) = ${P.fZero}$ و $f'(0) = 0$، إذن $(T) : y = ${P.fZero}$ مماس أفقي، ثم ننشئ $(\\Delta)$ و $(T)$ والمنحنى $(C_f)$.`,
          `Par dérivation du produit, $f'(x) = ${P.expFactor}g(x) \\ge 0$, donc $f$ est strictement croissante sur $\\mathbb{R}$. En $0$, $f(0) = ${P.fZero}$ et $f'(0) = 0$, d'où la tangente horizontale $(T) : y = ${P.fZero}$ et le tracé de $(C_f)$.`
        ),
        c: [
          C(0.5, "برهان تعبير f'(x) وجدول التغيرات", "Expression de f'(x) et variations"),
          C(0.5, "معادلة المماس الأفقي وإنشاء (C_f)", "Tangente en 0 et tracé de (C_f)"),
        ],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 58. الأعداد العقدية (الشطر الثاني: الشكل الأسي والتحويلات الهندسية — 2BAC)
// ---------------------------------------------------------------------------
const complexesPartie2_2Bac: DedicatedSpec = {
  id: "COMPLEXES_PARTIE2_2BAC",
  match: /^(nombres complexes \(partie 2|les nombres complexes$)/i,
  build: (v) => {
    const P = v === 0
      ? {
          a: "1 + i\\sqrt{3}",
          aExp: "2e^{i\\frac{\\pi}{3}}",
          b: "\\sqrt{3} + i",
          bExp: "2e^{i\\frac{\\pi}{6}}",
          c: "2i",
          cExp: "2e^{i\\frac{\\pi}{2}}",
          powTarget: "a^6",
          rotAngle: "\\frac{\\pi}{3}",
          rotExpr: "e^{i\\frac{\\pi}{3}}z",
          rotSrc: "B",
          rotSrcAff: "b",
          tri: "OBC",
          dAff: "a + c",
          quad: "OADC",
          seg: "[AC]",
          otherAff: "a",
        }
      : {
          a: "\\sqrt{3} - i",
          aExp: "2e^{-i\\frac{\\pi}{6}}",
          b: "1 - i\\sqrt{3}",
          bExp: "2e^{-i\\frac{\\pi}{3}}",
          c: "-2i",
          cExp: "2e^{-i\\frac{\\pi}{2}}",
          powTarget: "b^6",
          rotAngle: "-\\frac{\\pi}{3}",
          rotExpr: "e^{-i\\frac{\\pi}{3}}z",
          rotSrc: "A",
          rotSrcAff: "a",
          tri: "OAC",
          dAff: "b + c",
          quad: "OBDC",
          seg: "[BC]",
          otherAff: "b",
        };
    return [
      {
        q: L(
          `في المستوى العقدي المنسوب إلى معلم متعامد ممنظم مباشر $(O; \\vec{u}; \\vec{v})$، نعتبر النقط $A$ و $B$ و $C$ التي ألحاقها على التوالي : $a = ${P.a}$ و $b = ${P.b}$ و $c = ${P.c}$. اكتب العددين $a$ و $b$ على الشكل الأسي، ثم استنتج أن $${P.powTarget} = 64$.`,
          `Dans le plan complexe rapporté à un repère orthonormé direct $(O; \\vec{u}; \\vec{v})$, on considère les points $A$, $B$ et $C$ d'affixes respectives : $a = ${P.a}$, $b = ${P.b}$ et $c = ${P.c}$. Écrire $a$ et $b$ sous forme exponentielle, puis en déduire que $${P.powTarget} = 64$.`
        ),
        s: L(
          `لدينا $|a| = |b| = 2$ ومنه $a = ${P.aExp}$ و $b = ${P.bExp}$. وبتطبيق صيغة موافر نجد $${P.powTarget} = 2^6 e^{\\pm 2i\\pi} = 64$.`,
          `On a $|a| = |b| = 2$, d'où $a = ${P.aExp}$ et $b = ${P.bExp}$. Par Moivre, $${P.powTarget} = 2^6 e^{\\pm 2i\\pi} = 64$.`
        ),
        c: [
          C(0.5, "الشكل الأسي لكل من a و b", "Formes exponentielles de a et b"),
          C(0.5, "استنتاج القوة السادسة = 64", "Calcul de la puissance 6ème = 64"),
        ],
      },
      {
        q: L(
          `ليكن $R$ الدوران الذي مركزه $O$ وزاويته $${P.rotAngle}$. حدد التمثيل العقدي للدوران $R$، ثم تحقق أن $R(${P.rotSrc}) = C$ واستنتج طبيعة المثلث $${P.tri}$.`,
          `Soit $R$ la rotation de centre $O$ et d'angle $${P.rotAngle}$. Donner l'écriture complexe de $R$, vérifier que $R(${P.rotSrc}) = C$ et en déduire la nature du triangle $${P.tri}$.`
        ),
        s: L(
          `التمثيل العقدي للدوران $R$ هو $z' = ${P.rotExpr}$. لدينا $e^{i(${P.rotAngle})}${P.rotSrcAff} = ${P.cExp} = c$، إذن $R(${P.rotSrc}) = C$. ومنه $O${P.rotSrc} = OC$ و $(\\overrightarrow{O${P.rotSrc}}, \\overrightarrow{OC}) \\equiv ${P.rotAngle}\\,[2\\pi]$، فالمثلث $${P.tri}$ متساوي الأضلاع.`,
          `Écriture complexe : $z' = ${P.rotExpr}$. On vérifie $e^{i(${P.rotAngle})}${P.rotSrcAff} = ${P.cExp} = c$, donc $R(${P.rotSrc}) = C$, ce qui prouve que $${P.tri}$ est équilatéral.`
        ),
        c: [
          C(0.5, "التمثيل العقدي والتحقق من الصورة C", "Écriture complexe et image C"),
          C(0.5, "استنتاج أن المثلث متساوي الأضلاع", "Conclusion : triangle équilatéral"),
        ],
      },
      {
        q: L(
          `نعتبر النقطة $D$ ذات اللحق $d = ${P.dAff}$. بين أن الرباعي $${P.quad}$ معين.`,
          `On considère le point $D$ d'affixe $d = ${P.dAff}$. Montrer que le quadrilatère $${P.quad}$ est un losange.`
        ),
        s: L(
          `بما أن $d = ${P.dAff}$ فإن $\\overrightarrow{OD} = \\overrightarrow{O${P.otherAff.toUpperCase()}} + \\overrightarrow{OC}$، إذن $${P.quad}$ متوازي أضلاع. وبما أن $O${P.otherAff.toUpperCase()} = |${P.otherAff}| = 2 = |c| = OC$، فإن $${P.quad}$ معين.`,
          `Comme $d = ${P.dAff}$, $\\overrightarrow{OD} = \\overrightarrow{O${P.otherAff.toUpperCase()}} + \\overrightarrow{OC}$, donc $${P.quad}$ est un parallélogramme. De plus $|${P.otherAff}| = |c| = 2$, d'où $${P.quad}$ est un losange.`
        ),
        c: [
          C(0.5, "إثبات متوازي الأضلاع", "Parallélogramme via affixes"),
          C(0.5, "تساوي ضلعين متتابعين واستنتاج المعين", "Égalité de deux côtés consécutifs (losange)"),
        ],
      },
      {
        q: L(
          `حدد مجموعة النقط $M(z)$ من المستوى التي تحقق $|z - ${P.otherAff}| = |z - c|$، وتحقق أن النقطتين $O$ و $D$ تنتميان إلى هذه المجموعة.`,
          `Déterminer l'ensemble des points $M(z)$ du plan tels que $|z - ${P.otherAff}| = |z - c|$, puis vérifier que $O$ et $D$ appartiennent à cet ensemble.`
        ),
        s: L(
          `المساواة تكافئ $M${P.otherAff.toUpperCase()} = MC$، إذن المجموعة المطلوبة هي واسط القطعة $${P.seg}$. ولما كان $O${P.otherAff.toUpperCase()} = OC = 2$ و $D${P.otherAff.toUpperCase()} = |c| = 2 = |${P.otherAff}| = DC$، فإن $O$ و $D$ تنتميان إلى واسط $${P.seg}$.`,
          `La relation équivaut à $M${P.otherAff.toUpperCase()} = MC$ : c'est la médiatrice de $${P.seg}$. Comme $O${P.otherAff.toUpperCase()} = OC = 2$ et $D${P.otherAff.toUpperCase()} = DC = 2$, les points $O$ et $D$ appartiennent à cette médiatrice.`
        ),
        c: [
          C(0.5, "تحديد الواسط هندسياً", "Identification de la médiatrice"),
          C(0.5, "التحقق من انتماء O و D", "Vérification de l'appartenance de O et D"),
        ],
      },
    ];
  },
};

// ---------------------------------------------------------------------------
// 59. الهندسة الفضائية: الجداء السلمي، الفلكة والجداء المتجهي (2BAC / 1BAC SM)
// ---------------------------------------------------------------------------
const geometrieEspace2Bac: DedicatedSpec = {
  id: "GEOMETRIE_ESPACE_2BAC",
  match: /^(produit scalaire et produit vectoriel dans l'espace|géométrie dans l'espace \(produit scalaire)/i,
  build: (v) => {
    const P = v === 0
      ? {
          A: "(1; 0; 2)",
          B: "(3; -1; 2)",
          C: "(1; 1; 1)",
          ab: "(2; -1; 0)",
          ac: "(0; 1; -1)",
          nVec: "(1; 2; 2)",
          planeEq: "x + 2y + 2z - 5 = 0",
          sphereEq: "x^2 + y^2 + z^2 - 4x - 4y - 8z - 1 = 0",
          omega: "(2; 2; 4)",
          R: "5",
          dVal: "3",
          rVal: "4",
          param: "\\begin{cases} x = 2 + t \\\\ y = 2 + 2t \\\\ z = 4 + 2t \\end{cases}",
          H: "(1; 0; 2)",
        }
      : {
          A: "(1; 2; 0)",
          B: "(2; 4; 0)",
          C: "(1; 4; 1)",
          ab: "(1; 2; 0)",
          ac: "(0; 2; 1)",
          nVec: "(2; -1; 2)",
          planeEq: "2x - y + 2z = 0",
          sphereEq: "x^2 + y^2 + z^2 - 6x - 2y - 4z - 11 = 0",
          omega: "(3; 1; 2)",
          R: "5",
          dVal: "3",
          rVal: "4",
          param: "\\begin{cases} x = 3 + 2t \\\\ y = 1 - t \\\\ z = 2 + 2t \\end{cases}",
          H: "(1; 2; 0)",
        };
    return [
      {
        q: L(
          `في الفضاء المنسوب إلى معلم متعامد ممنظم مباشر $(O; \\vec{i}; \\vec{j}; \\vec{k})$، نعتبر النقط $A${P.A}$ و $B${P.B}$ و $C${P.C}$. احسب إحداثيات المتجهة $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$، ثم استنتج مساحة المثلث $ABC$.`,
          `Dans l'espace rapporté à un repère orthonormé direct $(O; \\vec{i}; \\vec{j}; \\vec{k})$, on considère $A${P.A}$, $B${P.B}$ et $C${P.C}$. Calculer les coordonnées du vecteur $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ et en déduire l'aire du triangle $ABC$.`
        ),
        s: L(
          `$\\overrightarrow{AB}${P.ab}$ و $\\overrightarrow{AC}${P.ac}$، ومنه $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}${P.nVec}$. منظمها هو $\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\| = \\sqrt{9} = 3$، إذن مساحة المثلث هي $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\| = \\frac{3}{2}$.`,
          `$\\overrightarrow{AB}${P.ab}$ et $\\overrightarrow{AC}${P.ac}$, donc $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}${P.nVec}$ de norme $3$, d'où $\\mathcal{A}_{ABC} = \\frac{3}{2}$.`
        ),
        c: [
          C(0.5, "حساب الجداء المتجهي الصحيح", "Calcul exact du produit vectoriel"),
          C(0.5, "استنتاج مساحة المثلث 3/2", "Aire du triangle égale à 3/2"),
        ],
      },
      {
        q: L(
          `استنتج أن $${P.planeEq}$ معادلة ديكارتية للمستوى $(ABC)$.`,
          `En déduire que $${P.planeEq}$ est une équation cartésienne du plan $(ABC)$.`
        ),
        s: L(
          `المتجهة $\\vec{n}${P.nVec}$ منظمية على $(ABC)$ الذي يمر من $A${P.A}$، بالتعويض نجد المعادلة الديكارتية $${P.planeEq}$.`,
          `Le vecteur $\\vec{n}${P.nVec}$ est normal à $(ABC)$ qui passe par $A${P.A}$, d'où l'équation $${P.planeEq}$.`
        ),
        c: [
          C(0.5, "استثمار المتجهة المنظمية n", "Utilisation du vecteur normal n"),
          C(0.5, "تحديد الثابت عبر النقطة A", "Détermination de d via le point A"),
        ],
      },
      {
        q: L(
          `نعتبر الفلكة $(S)$ التي معادلتها الديكارتية : $${P.sphereEq}$. حدد مركزها $\\Omega$ وشعاعها $R$.`,
          `On considère la sphère $(S)$ d'équation cartésienne : $${P.sphereEq}$. Déterminer son centre $\\Omega$ et son rayon $R$.`
        ),
        s: L(
          `بإتمام المربعات نجد أن $(S)$ فلكة مركزها $\\Omega${P.omega}$ وشعاعها $R = \\sqrt{25} = ${P.R}$.`,
          `En complétant les carrés, $(S)$ est la sphère de centre $\\Omega${P.omega}$ et de rayon $R = ${P.R}$.`
        ),
        c: [
          C(0.5, "تحديد إحداثيات المركز Ω", "Coordonnées exactes du centre Ω"),
          C(0.5, "تحديد الشعاع R = 5", "Rayon exact R = 5"),
        ],
      },
      {
        q: L(
          `احسب المسافة $d(\\Omega; (ABC))$، ثم بين أن المستوى $(ABC)$ يقطع الفلكة $(S)$ وفق دائرة $(\\mathscr{C})$ يطلب تحديد شعاعها $r$ وإحداثيات مركزها $H$.`,
          `Calculer la distance $d(\\Omega; (ABC))$, puis montrer que $(ABC)$ coupe $(S)$ suivant un cercle $(\\mathscr{C})$ dont on déterminera le rayon $r$ et les coordonnées du centre $H$.`
        ),
        s: L(
          `لدينا $d(\\Omega; (ABC)) = \\frac{9}{3} = ${P.dVal} < ${P.R} = R$، إذن التقاطع دائرة $(\\mathscr{C})$ شعاعها $r = \\sqrt{R^2 - d^2} = \\sqrt{25 - 9} = ${P.rVal}$. مركزها $H$ هو تقاطع $(ABC)$ والمستقيم المار من $\\Omega$ والموجه بـ $\\vec{n}$ ($${P.param}\\; (t \\in \\mathbb{R})$)؛ التعويض يعطي $t = -1$ ومنه $H${P.H}$.`,
          `$d(\\Omega; (ABC)) = \\frac{9}{3} = ${P.dVal} < R$, donc l'intersection est un cercle $(\\mathscr{C})$ de rayon $r = \\sqrt{25 - 9} = ${P.rVal}$. Son centre $H$, intersection de $(ABC)$ avec la droite orthogonale passant par $\\Omega$, correspond à $t = -1$, soit $H${P.H}$.`
        ),
        c: [
          C(0.5, "حساب d = 3 واستنتاج التقاطع والشعاع r = 4", "Distance d = 3 et rayon r = 4"),
          C(0.5, "تحديد إحداثيات المركز H", "Détermination exacte du centre H"),
        ],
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
  { ...fonctionsExponentielles2Bac, cycles: ["2BAC"] },
  { ...complexesPartie2_2Bac, cycles: ["2BAC"] },
  { ...geometrieEspace2Bac, cycles: ["2BAC", "1BAC"] },
  { ...continuiteTviReciproque2Bac, cycles: ["2BAC"] },
  { ...rolleTaf2BacSm, cycles: ["2BAC"] },
  { ...suitesLimite2BacLettres, cycles: ["2BAC"] },
  { ...suitesRecurrentes2Bac, cycles: ["2BAC"] },
  { ...probabilites2Bac, cycles: ["2BAC"] },
  { ...etudeFonctions2BacSvtSteEco, cycles: ["2BAC"] },
  { ...complexesPartie1_2Bac, cycles: ["2BAC"] },
  { ...notionsLogique1Bac, cycles: ["1BAC"] },
  { ...logiqueProportion1BacLettres, cycles: ["1BAC"] },
  { ...ensemblesApplications1BacSm, cycles: ["1BAC"] },
  { ...fonctionsComposition1Bac, cycles: ["1BAC"] },
  { ...barycentre1Bac, cycles: ["1BAC"] },
  { ...produitScalaireAnalytique1Bac, cycles: ["1BAC"] },
  { ...trigonometrie1Bac, cycles: ["1BAC"] },
  { ...limitesFonctions1BacEco, cycles: ["1BAC"] },
  { ...limitesFonctions1BacSci, cycles: ["1BAC"] },
  { ...derivation1Bac, cycles: ["1BAC"] },
  { ...derivationEco1Bac, cycles: ["1BAC"] },
  { ...denombrement1Bac, cycles: ["1BAC"] },
  { ...progLineaire1BacEco, cycles: ["1BAC"] },
  { ...logarithmeDecimal1BacEco, cycles: ["1BAC"] },
  { ...suitesFinancieresEco, cycles: ["1BAC", "2BAC"] },
  { ...limitesDerivation1BacLettres, cycles: ["1BAC"] },
  { ...suitesArithGeomLettres, cycles: ["1BAC"] },
  { ...ensemblesNombresTcs, cycles: ["TC"] },
  { ...ordreDansRTcs, cycles: ["TC"] },
  { ...ensemblesOrdreTct, cycles: ["TC"] },
  { ...droitePlanTcs, cycles: ["TC"] },
  { ...projectionPlanTcs, cycles: ["TC"] },
  { ...polynomesTcs, cycles: ["TC"] },
  { ...polynomesEquationsTct, cycles: ["TC"] },
  { ...equationsSystemesTcs, cycles: ["TC"] },
  { ...fonctionsLectureGraphiqueTcs, cycles: ["TC"] },
  { ...trigonometrieTc, cycles: ["TC"] },
  { ...statistiquesTc, cycles: ["TC"] },
  { ...transformationsPlanTc, cycles: ["TC"] },
  { ...produitScalaireTc, cycles: ["TC"] },
  { ...geometrieEspaceTc, cycles: ["TC"] },
  { ...fonctionsUsuellesTclsh, cycles: ["TC"] },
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

/** فهرس سريع: عنوان الدرس ← المسلك (لتمييز الدروس المشتركة بين المستويات) */
let LESSON_TRACK_INDEX: Map<string, { cycle: string; code: string }> | null = null;
let AEFE_LESSON_SET: Set<string> | null = null;

export function registerDedicatedLessonTracks(
  db: Record<string, { cycle: string; code: string; system?: string; semesters: { S1: Record<string, Array<{ lessonFr: string }>>; S2: Record<string, Array<{ lessonFr: string }>> } }>
): void {
  LESSON_TRACK_INDEX = new Map();
  AEFE_LESSON_SET = new Set();
  for (const track of Object.values(db)) {
    if (track.system === "MISSION_FRANCAISE") {
      for (const sem of [track.semesters.S1, track.semesters.S2]) {
        for (const lessons of Object.values(sem)) {
          for (const l of lessons) AEFE_LESSON_SET.add(l.lessonFr);
        }
      }
      continue;
    }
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
  if (AEFE_LESSON_SET?.has(title) && !LESSON_TRACK_INDEX?.has(title)) {
    return getAefeDedicatedExercise(title, model, context?.seed || 0);
  }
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
    // نهاية دالة عددية في 1BAC_ECO (6h) بدون نهايات مثلثية، وفي الشعب العلمية/التقنية (10h) بالنهايات المثلثية
    if (spec.id === "LIMITES_FONCTIONS_1BAC_ECO" && context?.hours !== "6h") continue;
    if (spec.id === "LIMITES_FONCTIONS_1BAC_SCI" && context?.hours === "6h") continue;
    // في 2BAC_PC درس «الاشتقاق ودراسة الدوال» (14h) له تمرينه الخاص g(x) = x - 2√x + 2 المحمي في الاختبارات
    if (spec.id === "ETUDE_FONCTIONS_2BAC_SVT_STE_ECO" && context?.hours === "14h" && /^dérivation et étude des fonctions$/i.test(title)) continue;
    return { id: spec.id, questions: spec.build(v) };
  }
  return null;
}
