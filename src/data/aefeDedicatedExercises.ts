/**
 * تمارين مخصصة لمسالك البعثة الفرنسية (AEFE / Éduscol) الخمسة:
 * 2NDE_FR, 1ERE_SPE_FR, TERM_SPE_FR, TERM_EXP_FR, TERM_COMPL_FR.
 *
 * كل تمرين مزدوج الصيغة (Modèle A/C ← v=0 و Modèle B/D ← v=1 + تجديد عبر seed)،
 * مكتوب بالكامل بصيغ رياضية $...$ ومرفق بعناصر إجابة مضبوطة حسابياً وسلم تنقيط بمضاعفات 0.25.
 */
import type { DedicatedExercise, DedicatedQuestion } from "./dedicatedExercises";

type Lang = { ar: string; fr: string };
type Criterion = [number, Lang];

export interface AefeDedicatedSpec {
  id: string;
  match: RegExp;
  build: (v: 0 | 1) => DedicatedQuestion[];
}

const L = (ar: string, fr: string): Lang => ({ ar, fr });
const C = (pts: number, ar: string, fr: string): Criterion => [pts, { ar, fr }];

export const AEFE_SPECS_2NDE_1ERE: AefeDedicatedSpec[] = [
  // =========================================================================
  // 2NDE_FR (Seconde Générale & Technologique — 11 chapitres)
  // =========================================================================
  {
    id: "AEFE_2NDE_NOMBRES",
    match: /^nombres, calculs, ensembles et intervalles$/i,
    build: (v) => {
      const N =
        v === 0
          ? { aExpr: "\\sqrt{18} + \\sqrt{50} - \\sqrt{8}", aVal: "6\\sqrt{2}", bExpr: "\\frac{10^{-2} \\times 3^4 \\times 2^5}{6^3 \\times 10^{-3}}", bVal: "120", intI: "[-3; 4]", intJ: "]1; 7[", inter: "]1; 4]", union: "[-3; 7[", cAbs: 2, rAbs: 5, sEq: "\\{-3; 7\\}", sIneq: "[-3; 7]" }
          : { aExpr: "\\sqrt{27} + \\sqrt{75} - \\sqrt{12}", aVal: "6\\sqrt{3}", bExpr: "\\frac{10^{-3} \\times 5^3 \\times 2^4}{20 \\times 10^{-2}}", bVal: "10", intI: "[-4; 3]", intJ: "]0; 6[", inter: "]0; 3]", union: "[-4; 6[", cAbs: 1, rAbs: 4, sEq: "\\{-3; 5\\}", sIneq: "[-3; 5]" };
      return [
        {
          q: L(
            `بسط العددين $A = ${N.aExpr}$ و $B = ${N.bExpr}$، ثم حدد أصغر مجموعة من بين $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ ينتمي إليها كل عدد.`,
            `Simplifier les réels $A = ${N.aExpr}$ et $B = ${N.bExpr}$, puis indiquer le plus petit ensemble parmi $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ contenant chacun d'eux.`
          ),
          s: L(
            `$A = ${N.aVal} \\in \\mathbb{R}$ (عدد أصم)، و $B = ${N.bVal} \\in \\mathbb{N}$.`,
            `$A = ${N.aVal} \\in \\mathbb{R}$ (irrationnel) et $B = ${N.bVal} \\in \\mathbb{N}$.`
          ),
          c: [C(0.5, "تبسيط $A$ و $B$", "Simplification de $A$ et $B$"), C(0.5, "أصغر مجموعة انتماء", "Plus petit ensemble")],
        },
        {
          q: L(
            `نعتبر المجالين $I = ${N.intI}$ و $J = ${N.intJ}$. حدد التقاطع $I \\cap J$ والاتحاد $I \\cup J$.`,
            `On donne les intervalles $I = ${N.intI}$ et $J = ${N.intJ}$. Déterminer $I \\cap J$ et $I \\cup J$.`
          ),
          s: L(
            `على المستقيم العددي نجد $I \\cap J = ${N.inter}$ و $I \\cup J = ${N.union}$.`,
            `La représentation sur la droite réelle donne $I \\cap J = ${N.inter}$ et $I \\cup J = ${N.union}$.`
          ),
          c: [C(0.5, "تحديد $I \\cap J$", "Calcul de $I \\cap J$"), C(0.5, "تحديد $I \\cup J$", "Calcul de $I \\cup J$")],
        },
        {
          q: L(
            `حل في $\\mathbb{R}$ المعادلة $|x - ${N.cAbs}| = ${N.rAbs}$ ثم المتراجحة $|x - ${N.cAbs}| \\le ${N.rAbs}$ باستعمال المسافة على المستقيم العددي.`,
            `Résoudre dans $\\mathbb{R}$ l'équation $|x - ${N.cAbs}| = ${N.rAbs}$ puis l'inéquation $|x - ${N.cAbs}| \\le ${N.rAbs}$ en interprétant en termes de distance.`
          ),
          s: L(
            `المسافة إلى $${N.cAbs}$ تساوي $${N.rAbs}$ تعطي $S_1 = ${N.sEq}$، والمسافة أصغر من أو تساوي $${N.rAbs}$ تعطي $S_2 = ${N.sIneq}$.`,
            `La distance à $${N.cAbs}$ égale à $${N.rAbs}$ donne $S_1 = ${N.sEq}$, et inférieure ou égale à $${N.rAbs}$ donne $S_2 = ${N.sIneq}$.`
          ),
          c: [C(0.5, "حل المعادلة", "Équation"), C(0.5, "حل المتراجحة", "Inéquation")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_VECTEURS_REPERAGE",
    match: /^vecteurs du plan, colinéarité et repérage$/i,
    build: (v) => {
      const V =
        v === 0
          ? { pts: "A(-2; 3),\\; B(4; 1),\\; C(1; -2)", vAB: "(6; -2)", vAC: "(3; -5)", mil: "I(1; 2)", ab: "2\\sqrt{10}", ptD: "D(-5; 0)", ptE: "E(7; 0)", vAE: "(9; -3)" }
          : { pts: "A(1; -1),\\; B(5; 3),\\; C(0; 4)", vAB: "(4; 4)", vAC: "(-1; 5)", mil: "I(3; 1)", ab: "4\\sqrt{2}", ptD: "D(-4; 0)", ptE: "E(7; 5)", vAE: "(6; 6)" };
      return [
        {
          q: L(
            `في معلم متعامد ممنظم $(O; \\vec{i}, \\vec{j})$ نعتبر النقط $${V.pts}$. احسب إحداثيتي $\\overrightarrow{AB}$ و $\\overrightarrow{AC}$ وإحداثيتي $I$ منتصف $[AB]$ والمسافة $AB$.`,
            `Dans un repère orthonormé $(O; \\vec{i}, \\vec{j})$, on donne $${V.pts}$. Calculer les coordonnées de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$, celles du milieu $I$ de $[AB]$ et la distance $AB$.`
          ),
          s: L(
            `$\\overrightarrow{AB}${V.vAB}$ و $\\overrightarrow{AC}${V.vAC}$، ومنتصف $[AB]$ هو $${V.mil}$، والمسافة $AB = ${V.ab}$.`,
            `$\\overrightarrow{AB}${V.vAB}$, $\\overrightarrow{AC}${V.vAC}$, milieu $${V.mil}$ et $AB = ${V.ab}$.`
          ),
          c: [C(0.75, "إحداثيات المتجهتين والمنتصف", "Vecteurs et milieu"), C(0.5, "حساب المسافة $AB$", "Distance $AB$")],
        },
        {
          q: L(
            `حدد إحداثيتي النقطة $D$ بحيث يكون الرباعي $ABCD$ متوازي أضلاع.`,
            `Déterminer les coordonnées du point $D$ tel que le quadrilatère $ABCD$ soit un parallélogramme.`
          ),
          s: L(
            `$ABCD$ متوازي أضلاع يكافئ $\\overrightarrow{AD} = \\overrightarrow{BC}$، ومنه نحصل على $${V.ptD}$.`,
            `$ABCD$ est un parallélogramme ssi $\\overrightarrow{AD} = \\overrightarrow{BC}$, ce qui donne $${V.ptD}$.`
          ),
          c: [C(0.5, "المتساوية المتجهية $\\overrightarrow{AD}=\\overrightarrow{BC}$", "Égalité vectorielle"), C(0.5, "إحداثيتا $D$", "Coordonnées de $D$")],
        },
        {
          q: L(
            `نعتبر النقطة $${V.ptE}$. احسب $\\det(\\overrightarrow{AB}, \\overrightarrow{AE})$ واستنتج أن النقط $A$ و $B$ و $E$ مستقيمية.`,
            `Soit le point $${V.ptE}$. Calculer $\\det(\\overrightarrow{AB}, \\overrightarrow{AE})$ et en déduire que les points $A$, $B$ et $E$ sont alignés.`
          ),
          s: L(
            `لدينا $\\overrightarrow{AE}${V.vAE}$ و $\\det(\\overrightarrow{AB}, \\overrightarrow{AE}) = 0$؛ إذن المتجهتان مرتبطتان خطياً والنقط $A, B, E$ مستقيمية.`,
            `$\\overrightarrow{AE}${V.vAE}$ et $\\det(\\overrightarrow{AB}, \\overrightarrow{AE}) = 0$ : les vecteurs sont colinéaires, donc $A$, $B$ et $E$ sont alignés.`
          ),
          c: [C(0.5, "حساب المحددة", "Déterminant"), C(0.5, "استنتاج الاستقامية", "Alignement")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_FONCTIONS_VARIATIONS",
    match: /^généralités sur les fonctions et variations$/i,
    build: (v) => {
      const F =
        v === 0
          ? { dom: "[-1; 5]", expr: "x^2 - 4x + 1", can: "(x - 2)^2 - 3", y0: 1, sx: 2, sy: -3, ants: "0 \\text{ et } 4", antsAr: "0 \\text{ و } 4", maxV: 6 }
          : { dom: "[0; 6]", expr: "x^2 - 6x + 4", can: "(x - 3)^2 - 5", y0: 4, sx: 3, sy: -5, ants: "0 \\text{ et } 6", antsAr: "0 \\text{ و } 6", maxV: 4 };
      return [
        {
          q: L(
            `نعتبر الدالة $f$ المعرفة على $${F.dom}$ بـ $f(x) = ${F.expr}$. احسب $f(0)$ و $f(${F.sx})$، ثم حدد سوابق العدد $${F.y0}$ بالدالة $f$.`,
            `Soit $f$ la fonction définie sur $${F.dom}$ par $f(x) = ${F.expr}$. Calculer $f(0)$ et $f(${F.sx})$, puis déterminer les antécédents de $${F.y0}$ par $f$.`
          ),
          s: L(
            `$f(0) = ${F.y0}$ و $f(${F.sx}) = ${F.sy}$. حل المعادلة $f(x) = ${F.y0}$ يعطي السابقين $${F.antsAr}$.`,
            `$f(0) = ${F.y0}$, $f(${F.sx}) = ${F.sy}$, et $f(x) = ${F.y0}$ donne les antécédents $${F.ants}$.`
          ),
          c: [C(0.5, "حساب الصور", "Images"), C(0.5, "تحديد السوابق", "Antécédents")],
        },
        {
          q: L(
            `تحقق أنه لكل $x \\in ${F.dom}$ لدينا $f(x) = ${F.can}$، ثم ادرس زوجية الدالة $g(x) = f(x + ${F.sx})$ على $\\mathbb{R}$.`,
            `Vérifier que pour tout $x \\in ${F.dom}$, $f(x) = ${F.can}$, puis étudier la parité sur $\\mathbb{R}$ de la fonction $g(x) = f(x + ${F.sx})$.`
          ),
          s: L(
            `بالنشر نجد $f(x) = ${F.can}$. ولدينا $g(x) = x^2 + (${F.sy})$ على $\\mathbb{R}$ وتحقق $g(-x) = g(x)$ فهي دالة زوجية.`,
            `Par développement $f(x) = ${F.can}$. Pour tout $x \\in \\mathbb{R}$, $g(x) = x^2 ${F.sy}$ vérifie $g(-x) = g(x)$, donc $g$ est paire.`
          ),
          c: [C(0.5, "الشكل القانوني", "Forme canonique"), C(0.5, "زوجية الدالة $g$", "Parité de $g$")],
        },
        {
          q: L(
            `ضع جدول تغيرات الدالة $f$ على المجال $${F.dom}$ وحدد قيمتها الدنيا وقيمتها القصوى على هذا المجال.`,
            `Dresser le tableau de variations de $f$ sur $${F.dom}$ et préciser son minimum et son maximum sur cet intervalle.`
          ),
          s: L(
            `$f$ تناقصية على الجزء الأيسر من $${F.dom}$ إلى $${F.sx}$ وتزايدية من $${F.sx}$ إلى الطرف الأيمن؛ قيمتها الدنيا هي $${F.sy}$ عند $x = ${F.sx}$ وقيمتها القصوى على $${F.dom}$ هي $${F.maxV}$.`,
            `$f$ décroît jusqu'à $x = ${F.sx}$ puis croît : son minimum sur $${F.dom}$ vaut $${F.sy}$ (en $x = ${F.sx}$) et son maximum vaut $${F.maxV}$.`
          ),
          c: [C(0.75, "جدول التغيرات", "Tableau de variations"), C(0.5, "القيمتان القصوى والدنيا", "Extremums")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_FONCTIONS_REFERENCE",
    match: /^fonctions de référence \(carré, inverse, racine\)$/i,
    build: (v) => {
      const R =
        v === 0
          ? { intX: "[-3; 2]", maxSq: 9, kInv: 2, invSol: "\\left]0; \\frac{1}{2}\\right]", kRad: 3, radSol: "[0; 9[", aComp: 5, bComp: 7, cAdd: 1 }
          : { intX: "[-2; 4]", maxSq: 16, kInv: 4, invSol: "\\left]0; \\frac{1}{4}\\right]", kRad: 5, radSol: "[0; 25[", aComp: 6, bComp: 10, cAdd: 2 };
      return [
        {
          q: L(
            `أطر $x^2$ عندما ينتمي $x$ إلى المجال $${R.intX}$ مع تعليل النتيجة بجدول تغيرات دالة المربع.`,
            `Encadrer $x^2$ lorsque $x \\in ${R.intX}$ en justifiant à l'aide des variations de la fonction carré.`
          ),
          s: L(
            `بما أن $0 \\in ${R.intX}$ ودالة المربع تناقصية على $\\mathbb{R}_-$ وتزايدية على $\\mathbb{R}_+$، فإن $0 \\le x^2 \\le ${R.maxSq}$.`,
            `Comme $0 \\in ${R.intX}$, le minimum de $x \\mapsto x^2$ sur $${R.intX}$ est $0$ et son maximum est $${R.maxSq}$ : $0 \\le x^2 \\le ${R.maxSq}$.`
          ),
          c: [C(0.5, "مراعاة وجود $0$ في المجال", "Présence de $0$"), C(0.5, "التأطير الصحيح", "Encadrement exact")],
        },
        {
          q: L(
            `حل في $\\mathbb{R}^*$ المتراجحة $\\frac{1}{x} \\ge ${R.kInv}$، ثم حل في $[0; +\\infty[$ المتراجحة $\\sqrt{x} < ${R.kRad}$.`,
            `Résoudre dans $\\mathbb{R}^*$ l'inéquation $\\frac{1}{x} \\ge ${R.kInv}$, puis dans $[0; +\\infty[$ l'inéquation $\\sqrt{x} < ${R.kRad}$.`
          ),
          s: L(
            `بتناقص دالة المقلوب على $]0; +\\infty[$ نجد $S_1 = ${R.invSol}$؛ وبتزايد دالة الجذر المربع على $[0; +\\infty[$ نجد $S_2 = ${R.radSol}$.`,
            `Par décroissance de $x \\mapsto \\frac{1}{x}$ sur $]0; +\\infty[$, $S_1 = ${R.invSol}$ ; par croissance de $x \\mapsto \\sqrt{x}$, $S_2 = ${R.radSol}$.`
          ),
          c: [C(0.5, "متراجحة المقلوب", "Inéquation inverse"), C(0.5, "متراجحة الجذر المربع", "Inéquation racine")],
        },
        {
          q: L(
            `قارن دون آلة حاسبة العددين $\\frac{1}{\\sqrt{${R.aComp}} + ${R.cAdd}}$ و $\\frac{1}{\\sqrt{${R.bComp}} + ${R.cAdd}}$.`,
            `Comparer sans calculatrice les réels $\\frac{1}{\\sqrt{${R.aComp}} + ${R.cAdd}}$ et $\\frac{1}{\\sqrt{${R.bComp}} + ${R.cAdd}}$ en justifiant.`
          ),
          s: L(
            `$0 < ${R.aComp} < ${R.bComp} \\implies 0 < \\sqrt{${R.aComp}} + ${R.cAdd} < \\sqrt{${R.bComp}} + ${R.cAdd}$، وبما أن دالة المقلوب تناقصية قطعا على $]0; +\\infty[$ فإن $\\frac{1}{\\sqrt{${R.aComp}} + ${R.cAdd}} > \\frac{1}{\\sqrt{${R.bComp}} + ${R.cAdd}}$.`,
            `$${R.aComp} < ${R.bComp} \\implies 0 < \\sqrt{${R.aComp}} + ${R.cAdd} < \\sqrt{${R.bComp}} + ${R.cAdd}$, puis par stricte décroissance de l'inverse sur $]0; +\\infty[$, $\\frac{1}{\\sqrt{${R.aComp}} + ${R.cAdd}} > \\frac{1}{\\sqrt{${R.bComp}} + ${R.cAdd}}$.`
          ),
          c: [C(0.5, "استعمال رتابة الجذر", "Croissance de la racine"), C(0.5, "قلب الترتيب بدالة المقلوب", "Décroissance de l'inverse")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_STATS_PROBA",
    match: /^statistiques descriptives et probabilités élémentaires$/i,
    build: (v) => {
      const S =
        v === 0
          ? { vals: "\\{10, 12, 15, 18\\}", eff: "\\{5, 8, 4, 3\\}", mean: "13", med: "12", q1: 10, q3: 15, iqr: 5, evAAr: "«الحصول على رقم زوجي»", evAFr: "« obtenir un nombre pair »", evBAr: "«الحصول على مضاعف لـ $3$»", evBFr: "« obtenir un multiple de $3$ »", pA: "\\frac{1}{2}", pB: "\\frac{1}{3}", pAB: "\\frac{1}{6}", pUnion: "\\frac{2}{3}", tPct: 20, baisse: "4\\%" }
          : { vals: "\\{8, 11, 14, 16\\}", eff: "\\{6, 7, 4, 3\\}", mean: "11{,}45", med: "11", q1: 8, q3: 14, iqr: 6, evAAr: "«الحصول على رقم أصغر من أو يساوي $4$»", evAFr: "« obtenir un résultat $\\le 4$ »", evBAr: "«الحصول على رقم فردي»", evBFr: "« obtenir un résultat impair »", pA: "\\frac{2}{3}", pB: "\\frac{1}{2}", pAB: "\\frac{1}{3}", pUnion: "\\frac{5}{6}", tPct: 10, baisse: "1\\%" };
      return [
        {
          q: L(
            `نعتبر المتسلسلة الإحصائية ذات القيم $x_i \\in ${S.vals}$ والحصيصات $n_i \\in ${S.eff}$ ($N = 20$). احسب المعدل $\\bar{x}$ والقيمة الوسطية $M_e$ والربيعين $Q_1, Q_3$ والمدى بين الربيعي $Q_3 - Q_1$.`,
            `On considère la série statistique de valeurs $x_i \\in ${S.vals}$ et d'effectifs $n_i \\in ${S.eff}$ ($N = 20$). Calculer la moyenne $\\bar{x}$, la médiane $M_e$, les quartiles $Q_1, Q_3$ et l'écart interquartile $Q_3 - Q_1$.`
          ),
          s: L(
            `$\\bar{x} = ${S.mean}$، و $M_e = ${S.med}$، و $Q_1 = ${S.q1}$ و $Q_3 = ${S.q3}$ ومنه $Q_3 - Q_1 = ${S.iqr}$.`,
            `$\\bar{x} = ${S.mean}$, $M_e = ${S.med}$, $Q_1 = ${S.q1}$ et $Q_3 = ${S.q3}$, d'où $Q_3 - Q_1 = ${S.iqr}$.`
          ),
          c: [C(0.5, "المعدل والقيمة الوسطية", "Moyenne et médiane"), C(0.75, "الربيعان والمدى بين الربيعي", "Quartiles et écart interquartile")],
        },
        {
          q: L(
            `نرمي نرداً متوازناً ذا $6$ أوجه. نعتبر الحدث $A$ : ${S.evAAr} والحدث $B$ : ${S.evBAr}. احسب $P(A)$ و $P(B)$ و $P(A \\cap B)$ ثم استنتج $P(A \\cup B)$.`,
            `On lance un dé équilibré à $6$ faces. On note $A$ : ${S.evAFr} et $B$ : ${S.evBFr}. Calculer $P(A)$, $P(B)$, $P(A \\cap B)$ et en déduire $P(A \\cup B)$.`
          ),
          s: L(
            `$P(A) = ${S.pA}$ و $P(B) = ${S.pB}$ و $P(A \\cap B) = ${S.pAB}$، ومنه $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${S.pUnion}$.`,
            `$P(A) = ${S.pA}$, $P(B) = ${S.pB}$, $P(A \\cap B) = ${S.pAB}$, d'où $P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${S.pUnion}$.`
          ),
          c: [C(0.5, "حساب $P(A), P(B), P(A\\cap B)$", "Probabilités élémentaires"), C(0.5, "صيغة $P(A\\cup B)$", "Calcul de $P(A\\cup B)$")],
        },
        {
          q: L(
            `يرتفع ثمن منتوج بنسبة $${S.tPct}\\%$ ثم ينخفض بنسبة $${S.tPct}\\%$. حدد نسبة التغير الإجمالية.`,
            `Le prix d'un article augmente de $${S.tPct}\\%$ puis diminue de $${S.tPct}\\%$. Déterminer le taux d'évolution global.`
          ),
          s: L(
            `جداء المعاملين الضربيين يعطي انخفاضاً إجمالياً بنسبة $${S.baisse}$.`,
            `Le produit des coefficients multiplicateurs donne une baisse globale de $${S.baisse}$.`
          ),
          c: [C(0.5, "المعامل الضربي الإجمالي", "Coefficient global"), C(0.25, "نسبة الانخفاض", "Taux global")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_DROITES_PYTHON",
    match: /^équations de droites et algorithmique en python$/i,
    build: (v) => {
      const D =
        v === 0
          ? { pts: "A(1; 4) \\text{ et } B(-1; -2)", ptsAr: "A(1; 4) \\text{ و } B(-1; -2)", eqAB: "y = 3x + 1", ptC: "C(2; -1)", eqD: "x + y - 1 = 0", ptK: "K(0; 1)" }
          : { pts: "A(2; 5) \\text{ et } B(0; 1)", ptsAr: "A(2; 5) \\text{ و } B(0; 1)", eqAB: "y = 2x + 1", ptC: "C(3; 1)", eqD: "x + y - 4 = 0", ptK: "K(1; 3)" };
      return [
        {
          q: L(
            `حدد المعادلة المختصرة للمستقيم $(AB)$ حيث $${D.ptsAr}$.`,
            `Déterminer l'équation réduite de la droite $(AB)$ avec $${D.pts}$.`
          ),
          s: L(
            `بحساب المعامل الموجه والأرتوب عند الأصل نحصل على $(AB) : ${D.eqAB}$.`,
            `Le calcul du coefficient directeur et de l'ordonnée à l'origine donne $(AB) : ${D.eqAB}$.`
          ),
          c: [C(0.5, "المعامل الموجه", "Coefficient directeur"), C(0.5, "المعادلة المختصرة", "Équation réduite")],
        },
        {
          q: L(
            `حدد معادلة ديكارتية للمستقيم $(d)$ المار من $${D.ptC}$ والموجه بالمتجهة $\\vec{u}(1; -1)$، ثم حدد إحداثيتي نقطة تقاطع $(AB)$ و $(d)$.`,
            `Déterminer une équation cartésienne de la droite $(d)$ passant par $${D.ptC}$ et de vecteur directeur $\\vec{u}(1; -1)$, puis calculer les coordonnées du point d'intersection $K$ de $(AB)$ et $(d)$.`
          ),
          s: L(
            `معادلة المستقيم هي $(d) : ${D.eqD}$، وحل نظمة معادلتي $(AB)$ و $(d)$ يعطي نقطة التقاطع $${D.ptK}$.`,
            `On obtient $(d) : ${D.eqD}$, et la résolution du système avec $(AB)$ donne l'unique point d'intersection $${D.ptK}$.`
          ),
          c: [C(0.5, "المعادلة الديكارتية لـ $(d)$", "Équation de $(d)$"), C(0.75, "نقطة التقاطع $K$", "Intersection $K$")],
        },
        {
          q: L(
            `اكتب بلغة Python دالة \`sont_alignes(xA, yA, xB, yB, xC, yC)\` تعيد \`True\` إذا كانت النقط الثلاث مستقيمية و \`False\` في الحالة المعاكسة.`,
            `Écrire en Python une fonction \`sont_alignes(xA, yA, xB, yB, xC, yC)\` qui renvoie \`True\` si les points $A, B, C$ sont alignés et \`False\` sinon.`
          ),
          s: L(
            `نختبر انعدام المحددة : \`return (xB - xA) * (yC - yA) - (yB - yA) * (xC - xA) == 0\`.`,
            `On teste la nullité du déterminant : \`return (xB - xA) * (yC - yA) - (yB - yA) * (xC - xA) == 0\`.`
          ),
          c: [C(0.5, "صيغة المحددة في Python", "Formule du déterminant"), C(0.25, "إرجاع القيمة المنطقية", "Valeur booléenne")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_GEOMETRIE_CONFIG",
    match: /^géométrie et configurations du plan$/i,
    build: (v) => {
      const G =
        v === 0
          ? { ab: 6, ac: 8, bc: 10, aire: 24, ah: "4{,}8", bh: "3{,}6", mn: 4 }
          : { ab: 9, ac: 12, bc: 15, aire: 54, ah: "7{,}2", bh: "5{,}4", mn: 6 };
      return [
        {
          q: L(
            `ليكن $ABC$ مثلثاً قائم الزاوية في $A$ بحيث $AB = ${G.ab}\\text{ cm}$ و $AC = ${G.ac}\\text{ cm}$، و $H$ المسقط العمودي لـ $A$ على $(BC)$. احسب $BC$ ثم عبر عن مساحة $ABC$ بطريقتين لاستنتاج الارتفاع $AH$.`,
            `Soit $ABC$ un triangle rectangle en $A$ tel que $AB = ${G.ab}\\text{ cm}$ et $AC = ${G.ac}\\text{ cm}$, et $H$ le projeté orthogonal de $A$ sur $(BC)$. Calculer $BC$ puis exprimer l'aire de $ABC$ de deux façons pour en déduire $AH$.`
          ),
          s: L(
            `بفيتاغورس $BC = ${G.bc}\\text{ cm}$. المساحة $S = \\frac{1}{2}AB \\cdot AC = ${G.aire}\\text{ cm}^2 = \\frac{1}{2}BC \\cdot AH$، ومنه $AH = ${G.ah}\\text{ cm}$.`,
            `Par Pythagore, $BC = ${G.bc}\\text{ cm}$. L'aire vaut $S = ${G.aire}\\text{ cm}^2 = \\frac{1}{2}BC \\times AH$, d'où $AH = ${G.ah}\\text{ cm}$.`
          ),
          c: [C(0.5, "حساب $BC$", "Calcul de $BC$"), C(0.75, "استنتاج الارتفاع $AH$", "Calcul de $AH$")],
        },
        {
          q: L(
            `احسب $\\cos(\\widehat{ABC})$ و $\\sin(\\widehat{ABC})$، ثم استنتج الطول $BH$.`,
            `Calculer $\\cos(\\widehat{ABC})$ et $\\sin(\\widehat{ABC})$, puis en déduire la longueur $BH$.`
          ),
          s: L(
            `$\\cos(\\widehat{ABC}) = \\frac{3}{5}$ و $\\sin(\\widehat{ABC}) = \\frac{4}{5}$. في المثلث $ABH$ القائم في $H$ نجد $BH = AB\\cos(\\widehat{ABC}) = ${G.bh}\\text{ cm}$.`,
            `$\\cos(\\widehat{ABC}) = \\frac{3}{5}$, $\\sin(\\widehat{ABC}) = \\frac{4}{5}$, et dans $ABH$ rectangle en $H$, $BH = AB\\cos(\\widehat{ABC}) = ${G.bh}\\text{ cm}$.`
          ),
          c: [C(0.5, "نسبتا جيب التمام والجيب", "Cosinus et sinus"), C(0.5, "حساب $BH$", "Calcul de $BH$")],
        },
        {
          q: L(
            `المستقيم المار من $M$ منتصف $[BC]$ والموازي لـ $(AC)$ يقطع $[AB]$ في $N$. احسب الطول $MN$.`,
            `La parallèle à $(AC)$ passant par le milieu $M$ de $[BC]$ coupe $[AB]$ en $N$. Calculer la longueur $MN$.`
          ),
          s: L(
            `بتطبيق مبرهنة طاليس في المثلث $BCA$ نجد $\\frac{MN}{AC} = \\frac{BM}{BC} = \\frac{1}{2}$، إذن $MN = ${G.mn}\\text{ cm}$.`,
            `Par le théorème de Thalès dans $BCA$, $\\frac{MN}{AC} = \\frac{BM}{BC} = \\frac{1}{2}$, donc $MN = ${G.mn}\\text{ cm}$.`
          ),
          c: [C(0.5, "تطبيق مبرهنة طاليس", "Théorème de Thalès"), C(0.25, "قيمة $MN$", "Valeur de $MN$")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_FONCTIONS_EQUATIONS",
    match: /^fonctions et résolutions d'équations$/i,
    build: (v) => {
      const E =
        v === 0
          ? { init: "(2x - 3)(x + 1) - (x + 1)^2", dev: "x^2 - 3x - 4", fac: "(x + 1)(x - 4)", r1: -1, r2: 4, c0: -4, rSum: 3 }
          : { init: "(2x - 5)(x + 2) - (x + 2)^2", dev: "x^2 - 5x - 14", fac: "(x + 2)(x - 7)", r1: -2, r2: 7, c0: -14, rSum: 5 };
      return [
        {
          q: L(
            `نعتبر الدالة $f$ المعرفة على $\\mathbb{R}$ بـ $f(x) = ${E.init}$. انشر وبسط $f(x)$، ثم عمل $f(x)$ إلى جداء عاملين.`,
            `Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${E.init}$. Développer et réduire $f(x)$, puis factoriser $f(x)$.`
          ),
          s: L(
            `الشكل المنشور : $f(x) = ${E.dev}$، والشكل المعمل : $f(x) = ${E.fac}$.`,
            `Forme développée : $f(x) = ${E.dev}$ ; forme factorisée : $f(x) = ${E.fac}$.`
          ),
          c: [C(0.5, "النشر والتبسيط", "Développement"), C(0.5, "التعميل", "Factorisation")],
        },
        {
          q: L(
            `باختيار الصيغة الأنسب، حل في $\\mathbb{R}$ المعادلة $f(x) = 0$ ثم المعادلة $f(x) = ${E.c0}$.`,
            `En choisissant la forme la plus adaptée, résoudre dans $\\mathbb{R}$ l'équation $f(x) = 0$ puis l'équation $f(x) = ${E.c0}$.`
          ),
          s: L(
            `بالصيغة المعملة : $f(x) = 0 \\iff S_1 = \\{${E.r1}; ${E.r2}\\}$. وبالصيغة المنشورة : $f(x) = ${E.c0} \\iff x(x - ${E.rSum}) = 0 \\iff S_2 = \\{0; ${E.rSum}\\}$.`,
            `Avec la forme factorisée : $f(x) = 0 \\iff S_1 = \\{${E.r1}; ${E.r2}\\}$. Avec la forme développée : $f(x) = ${E.c0} \\iff x(x - ${E.rSum}) = 0 \\iff S_2 = \\{0; ${E.rSum}\\}$.`
          ),
          c: [C(0.5, "حل $f(x) = 0$", "Équation $f(x)=0$"), C(0.5, "حل $f(x) = c$", "Seconde équation")],
        },
        {
          q: L(
            `ضع جدول إشارة $f(x)$ على $\\mathbb{R}$ واستنتج حلول المتراجحة $f(x) \\le 0$ وحلول المتراجحة الكسرية $\\frac{x - ${E.r2}}{x - (${E.r1})} \\ge 0$.`,
            `Dresser le tableau de signes de $f(x)$ sur $\\mathbb{R}$, puis résoudre $f(x) \\le 0$ et l'inéquation quotient $\\frac{x - ${E.r2}}{x - (${E.r1})} \\ge 0$.`
          ),
          s: L(
            `$f(x) \\le 0 \\iff x \\in [${E.r1}; ${E.r2}]$؛ والمتراجحة الكسرية (مع إقصاء القيمة الممنوعة $${E.r1}$) تقبل المجموعة $S = ]-\\infty; ${E.r1}[ \\cup [${E.r2}; +\\infty[$.`,
            `$f(x) \\le 0 \\iff x \\in [${E.r1}; ${E.r2}]$, et l'inéquation quotient (valeur interdite $${E.r1}$) a pour solutions $S = ]-\\infty; ${E.r1}[ \\cup [${E.r2}; +\\infty[$.`
          ),
          c: [C(0.5, "جدول الإشارة وحل $f(x)\\le 0$", "Tableau de signes"), C(0.75, "المتراجحة الكسرية والقيمة الممنوعة", "Inéquation quotient")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_TRIGO",
    match: /^trigonométrie et enroulement de la droite$/i,
    build: (v) => {
      const T =
        v === 0
          ? { a1: "\\frac{13\\pi}{6}", p1: "\\frac{\\pi}{6}", cs1: "\\left(\\frac{\\sqrt{3}}{2}; \\frac{1}{2}\\right)", a2: "-\\frac{11\\pi}{4}", p2: "-\\frac{3\\pi}{4}", cs2: "\\left(-\\frac{\\sqrt{2}}{2}; -\\frac{\\sqrt{2}}{2}\\right)", intX: "\\left[\\frac{\\pi}{2}; \\pi\\right]", giv: "\\sin x = \\frac{3}{5}", unk: "\\cos x = -\\frac{4}{5}" }
          : { a1: "\\frac{17\\pi}{4}", p1: "\\frac{\\pi}{4}", cs1: "\\left(\\frac{\\sqrt{2}}{2}; \\frac{\\sqrt{2}}{2}\\right)", a2: "-\\frac{11\\pi}{6}", p2: "\\frac{\\pi}{6}", cs2: "\\left(\\frac{\\sqrt{3}}{2}; \\frac{1}{2}\\right)", intX: "\\left[-\\frac{\\pi}{2}; 0\\right]", giv: "\\cos x = \\frac{5}{13}", unk: "\\sin x = -\\frac{12}{13}" };
      return [
        {
          q: L(
            `على الدائرة المثلثية، حدد القياس الرئيسي في $]-\\pi; \\pi]$ وإحداثيتي النقطتين الموافقتين للعددين $${T.a1}$ و $${T.a2}$.`,
            `Sur le cercle trigonométrique, déterminer la mesure dans $]-\\pi; \\pi]$ ainsi que le cosinus et le sinus associés aux réels $${T.a1}$ et $${T.a2}$.`
          ),
          s: L(
            `القياسان في $]-\\pi; \\pi]$ هما $${T.p1}$ بإحداثيات $${T.cs1}$، و $${T.p2}$ بإحداثيات $${T.cs2}$.`,
            `Les mesures principales sont $${T.p1}$ de coordonnées $${T.cs1}$, et $${T.p2}$ de coordonnées $${T.cs2}$.`
          ),
          c: [C(0.5, "القياسان الرئيسيان", "Mesures principales"), C(0.5, "قيمتا $\\cos$ و $\\sin$", "Cosinus et sinus")],
        },
        {
          q: L(
            `علماً أن $x \\in ${T.intX}$ وأن $${T.giv}$، احسب القيمة المضبوطة للنسبة المثلثية الثانية.`,
            `Sachant que $x \\in ${T.intX}$ et que $${T.giv}$, calculer la valeur exacte de l'autre ligne trigonométrique.`
          ),
          s: L(
            `باستعمال العلاقة $\\cos^2 x + \\sin^2 x = 1$ ومراعاة إشارة الربع الموافق للمجال $${T.intX}$ نجد $${T.unk}$.`,
            `Par la relation $\\cos^2 x + \\sin^2 x = 1$ et le signe sur $${T.intX}$, on obtient $${T.unk}$.`
          ),
          c: [C(0.5, "العلاقة $\\cos^2 x + \\sin^2 x = 1$", "Identité fondamentale"), C(0.5, "تحديد الإشارة الصحيحة", "Choix du signe")],
        },
        {
          q: L(
            `بين أنه لكل عدد حقيقي $x$ لدينا : $(\\cos x + \\sin x)^2 + (\\cos x - \\sin x)^2 = 2$.`,
            `Démontrer que pour tout nombre réel $x$, on a : $(\\cos x + \\sin x)^2 + (\\cos x - \\sin x)^2 = 2$.`
          ),
          s: L(
            `بالنشر يختزل الحدان $\\pm 2\\cos x\\sin x$ فيبقى $2(\\cos^2 x + \\sin^2 x) = 2 \\times 1 = 2$.`,
            `En développant, les doubles produits $\\pm 2\\cos x\\sin x$ s'annulent et il reste $2(\\cos^2 x + \\sin^2 x) = 2$.`
          ),
          c: [C(0.5, "النشر والاختزال", "Développement"), C(0.25, "استعمال $\\cos^2 x + \\sin^2 x = 1$", "Conclusion")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_VECTEURS_ALIGNEMENT",
    match: /^vecteurs et alignement dans le plan$/i,
    build: (v) => {
      const k = v === 0 ? 3 : 4;
      const P =
        v === 0
          ? { pts: "A(-2; 1),\\; B(4; 3),\\; K(1; 2)" }
          : { pts: "A(1; -3),\\; B(5; 1),\\; K(3; -1)" };
      return [
        {
          q: L(
            `ليكن $ABC$ مثلثاً، و $M$ و $N$ نقطتين معرفتين بـ $\\overrightarrow{AM} = \\frac{1}{${k}}\\overrightarrow{AB}$ و $\\overrightarrow{AN} = ${k}\\overrightarrow{AC}$. عبر عن المتجهتين $\\overrightarrow{MC}$ و $\\overrightarrow{BN}$ بدلالة $\\overrightarrow{AB}$ و $\\overrightarrow{AC}$.`,
            `Soit $ABC$ un triangle, et $M, N$ définis par $\\overrightarrow{AM} = \\frac{1}{${k}}\\overrightarrow{AB}$ et $\\overrightarrow{AN} = ${k}\\overrightarrow{AC}$. Exprimer $\\overrightarrow{MC}$ et $\\overrightarrow{BN}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$.`
          ),
          s: L(
            `بعلاقة شال : $\\overrightarrow{MC} = -\\frac{1}{${k}}\\overrightarrow{AB} + \\overrightarrow{AC}$ و $\\overrightarrow{BN} = -\\overrightarrow{AB} + ${k}\\overrightarrow{AC}$.`,
            `Par la relation de Chasles : $\\overrightarrow{MC} = -\\frac{1}{${k}}\\overrightarrow{AB} + \\overrightarrow{AC}$ et $\\overrightarrow{BN} = -\\overrightarrow{AB} + ${k}\\overrightarrow{AC}$.`
          ),
          c: [C(0.5, "تعبير $\\overrightarrow{MC}$", "Expression de $\\overrightarrow{MC}$"), C(0.5, "تعبير $\\overrightarrow{BN}$", "Expression de $\\overrightarrow{BN}$")],
        },
        {
          q: L(
            `بين أن $\\overrightarrow{BN} = ${k}\\overrightarrow{MC}$، وماذا تستنتج بالنسبة للمستقيمين $(MC)$ و $(BN)$؟`,
            `Montrer que $\\overrightarrow{BN} = ${k}\\overrightarrow{MC}$ et en déduire la position relative des droites $(MC)$ et $(BN)$.`
          ),
          s: L(
            `بالتعميل بـ $${k}$ نجد $\\overrightarrow{BN} = ${k}\\overrightarrow{MC}$، فالمتجهتان مرتبطتان خطياً ومنه المستقيمان $(MC)$ و $(BN)$ متوازيان.`,
            `On vérifie immédiatement $\\overrightarrow{BN} = ${k}\\overrightarrow{MC}$ : les vecteurs sont colinéaires, donc les droites $(MC)$ et $(BN)$ sont parallèles.`
          ),
          c: [C(0.5, "إثبات الارتباط الخطي", "Colinéarité"), C(0.5, "استنتاج التوازي", "Parallélisme")],
        },
        {
          q: L(
            `في معلم $(O; \\vec{i}, \\vec{j})$ نعتبر النقط $${P.pts}$. بين بالحساب المتجهي أن النقط $A, B, K$ مستقيمية وأن $K$ منتصف $[AB]$.`,
            `Dans un repère $(O; \\vec{i}, \\vec{j})$, on donne $${P.pts}$. Démontrer vectoriellement que $A, B, K$ sont alignés et que $K$ est le milieu de $[AB]$.`
          ),
          s: L(
            `بحساب الإحداثيات نجد $\\overrightarrow{AB} = 2\\overrightarrow{AK}$، إذن النقط $A, B, K$ مستقيمية و $K$ منتصف $[AB]$.`,
            `Le calcul des coordonnées donne $\\overrightarrow{AB} = 2\\overrightarrow{AK}$, donc $A, B, K$ sont alignés et $K$ est le milieu de $[AB]$.`
          ),
          c: [C(0.5, "إحداثيات $\\overrightarrow{AB}$ و $\\overrightarrow{AK}$", "Coordonnées"), C(0.5, "استنتاج المنتصف", "Milieu")],
        },
      ];
    },
  },
  {
    id: "AEFE_2NDE_ECHANTILLONNAGE",
    match: /^échantillonnage et simulation probabiliste$/i,
    build: (v) => {
      const E =
        v === 0
          ? { p: "0{,}20", pPy: "0.20", n: 100, intF: "[0{,}10; 0{,}30]", obs: 27, fObs: "0{,}27", conclAr: "بما أن $0{,}27 \\in [0{,}10; 0{,}30]$ فلا نرفض الفرضية $p = 0{,}20$ بعتبة $95\\%$.", conclFr: "Comme $0{,}27 \\in [0{,}10; 0{,}30]$, l'échantillon est compatible avec $p = 0{,}20$ au seuil de $95\\%$." }
          : { p: "0{,}35", pPy: "0.35", n: 400, intF: "[0{,}30; 0{,}40]", obs: 172, fObs: "0{,}43", conclAr: "بما أن $0{,}43 \\notin [0{,}30; 0{,}40]$ فإننا نعيد النظر في الفرضية $p = 0{,}35$ بعتبة $95\\%$.", conclFr: "Comme $0{,}43 \\notin [0{,}30; 0{,}40]$, on remet en cause la proportion annoncée $p = 0{,}35$ au seuil de $95\\%$." };
      return [
        {
          q: L(
            `ينتج مصنع قطعاً بنسبة معيبة نظرية $p = ${E.p}$. نأخذ عينة عشوائية حجمها $n = ${E.n}$. حدد مجال التذبذب عند عتبة $95\\%$ : $I_n = \\left[p - \\frac{1}{\\sqrt{n}}; p + \\frac{1}{\\sqrt{n}}\\right]$.`,
            `Une usine produit des pièces avec une proportion théorique de défauts $p = ${E.p}$. Pour un échantillon aléatoire de taille $n = ${E.n}$, déterminer l'intervalle de fluctuation au seuil de $95\\%$ : $I_n = \\left[p - \\frac{1}{\\sqrt{n}}; p + \\frac{1}{\\sqrt{n}}\\right]$.`
          ),
          s: L(
            `بحساب $\\frac{1}{\\sqrt{${E.n}}}$ نجد مجال التذبذب $I_{${E.n}} = ${E.intF}$.`,
            `En calculant $\\frac{1}{\\sqrt{${E.n}}}$, l'intervalle de fluctuation est $I_{${E.n}} = ${E.intF}$.`
          ),
          c: [C(0.5, "حساب نصف السعة $1/\\sqrt{n}$", "Demi-amplitude"), C(0.5, "مجال التذبذب", "Intervalle $I_n$")],
        },
        {
          q: L(
            `في عينة من $${E.n}$ قطعة، لوحظت $${E.obs}$ قطعة معيبة. احسب التردد الملاحظ $f$ واتخذ قراراً إحصائياً بعتبة $95\\%$.`,
            `Dans un lot prélevé de $${E.n}$ pièces, on compte $${E.obs}$ pièces défectueuses. Calculer la fréquence observée $f$ et conclure au seuil de $95\\%$.`
          ),
          s: L(
            `التردد الملاحظ هو $f = ${E.fObs}$. ${E.conclAr}`,
            `La fréquence observée vaut $f = ${E.fObs}$. ${E.conclFr}`
          ),
          c: [C(0.5, "حساب التردد $f$", "Fréquence observée"), C(0.5, "قاعدة القرار والاستنتاج", "Règle de décision")],
        },
        {
          q: L(
            `اكتب بلغة Python دالة \`simuler_frequence(n)\` باستعمال \`random()\` لمحاكاة تردد القطع المعيبة في عينة حجمها \`n\`.`,
            `Écrire en Python une fonction \`simuler_frequence(n)\` utilisant \`random()\` pour simuler la fréquence de pièces défectueuses sur un échantillon de taille \`n\`.`
          ),
          s: L(
            `نعد مرات تحقق \`random() < ${E.pPy}\` ضمن حلقة \`for\` من $n$ تكرار، ونعيد \`compteur / n\`.`,
            `Dans une boucle de \`n\` itérations, on incrémente \`c\` lorsque \`random() < ${E.pPy}\` et on renvoie \`c / n\`.`
          ),
          c: [C(0.5, "بنية الحلقة وشرط المحاكاة", "Boucle et test random()"), C(0.25, "حساب التردد المرجع", "Retour c / n")],
        },
      ];
    },
  },

  // =========================================================================
  // 1ERE_SPE_FR (Première Spécialité Mathématiques — 10 chapitres dédiés)
  // =========================================================================
  {
    id: "AEFE_1ERE_SECOND_DEGRE",
    match: /^polynômes du second degré et forme canonique$/i,
    build: (v) => {
      const P =
        v === 0
          ? { expr: "2x^2 - 8x + 6", can: "2(x - 2)^2 - 2", som: "S(2; -2)", delta: 16, r1: 1, r2: 3, sum: 4, prod: 3, fac: "2(x - 1)(x - 3)", ineq: "]1; 3[" }
          : { expr: "2x^2 - 12x + 10", can: "2(x - 3)^2 - 8", som: "S(3; -8)", delta: 64, r1: 1, r2: 5, sum: 6, prod: 5, fac: "2(x - 1)(x - 5)", ineq: "]1; 5[" };
      return [
        {
          q: L(
            `نعتبر ثلاثية الحدود $P(x) = ${P.expr}$. حدد الشكل القانوني لـ $P(x)$ وإحداثيتي رأس الشلجم الممثل لها.`,
            `Soit le trinôme $P(x) = ${P.expr}$. Déterminer la forme canonique de $P(x)$ ainsi que les coordonnées du sommet $S$ de sa parabole.`
          ),
          s: L(
            `بإتمام المربع نجد $P(x) = ${P.can}$، ورأس الشلجم هو $${P.som}$.`,
            `Par mise sous forme canonique, $P(x) = ${P.can}$ et le sommet est $${P.som}$.`
          ),
          c: [C(0.75, "الشكل القانوني", "Forme canonique"), C(0.25, "إحداثيتا الرأس $S$", "Sommet $S$")],
        },
        {
          q: L(
            `احسب المميز $\\Delta$، حل في $\\mathbb{R}$ المعادلة $P(x) = 0$ وتحقق من النتيجة بعلاقتي مجموع وجداء الجذرين.`,
            `Calculer le discriminant $\\Delta$, résoudre dans $\\mathbb{R}$ l'équation $P(x) = 0$ et contrôler les solutions par les relations somme-produit.`
          ),
          s: L(
            `$\\Delta = ${P.delta} > 0$، الجذران هما $x_1 = ${P.r1}$ و $x_2 = ${P.r2}$ (تحقق : $x_1 + x_2 = ${P.sum} = -\\frac{b}{a}$ و $x_1 x_2 = ${P.prod} = \\frac{c}{a}$).`,
            `$\\Delta = ${P.delta} > 0$, racines $x_1 = ${P.r1}$ et $x_2 = ${P.r2}$ (contrôle : $x_1 + x_2 = ${P.sum}$ et $x_1 x_2 = ${P.prod}$).`
          ),
          c: [C(0.75, "المميز والجذران", "Discriminant et racines"), C(0.25, "التحقق بالمجموع والجداء", "Somme et produit")],
        },
        {
          q: L(
            `اعط التعميل الكامل لـ $P(x)$ وحل في $\\mathbb{R}$ المتراجحة $P(x) < 0$.`,
            `Factoriser $P(x)$ sur $\\mathbb{R}$ et résoudre l'inéquation $P(x) < 0$.`
          ),
          s: L(
            `$P(x) = ${P.fac}$، وبما أن $a = 2 > 0$ فإن $P(x) < 0 \\iff x \\in ${P.ineq}$.`,
            `$P(x) = ${P.fac}$ ; comme $a = 2 > 0$, $P(x) < 0 \\iff x \\in ${P.ineq}$.`
          ),
          c: [C(0.5, "تعميل ثلاثية الحدود", "Factorisation"), C(0.5, "حل المتراجحة", "Inéquation")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_DERIVATION",
    match: /^dérivation : nombre dérivé, fonction dérivée et tangentes$/i,
    build: (v) => {
      const D =
        v === 0
          ? { expr: "x^3 - 3x^2 + 2", fp: "3x(x - 2)", x0: 1, y0: 0, tang: "y = -3x + 3", r1: 0, r2: 2, fMax: 2, fMin: -2, diff: "(x - 1)^3" }
          : { expr: "x^3 - 6x^2 + 9x", fp: "3(x - 1)(x - 3)", x0: 2, y0: 2, tang: "y = -3x + 8", r1: 1, r2: 3, fMax: 4, fMin: 0, diff: "(x - 2)^3" };
      return [
        {
          q: L(
            `نعتبر الدالة $f$ المعرفة على $\\mathbb{R}$ بـ $f(x) = ${D.expr}$. احسب $f'(x)$ وحدد المعادلة المختصرة للمماس $(T)$ للمنحنى $(C_f)$ عند الأفصول $x_0 = ${D.x0}$.`,
            `Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${D.expr}$. Calculer $f'(x)$ et déterminer l'équation réduite de la tangente $(T)$ à $(C_f)$ au point d'abscisse $x_0 = ${D.x0}$.`
          ),
          s: L(
            `$f'(x) = ${D.fp}$، ومعادلة المماس في $x_0 = ${D.x0}$ هي $(T) : ${D.tang}$.`,
            `$f'(x) = ${D.fp}$, et la tangente en $x_0 = ${D.x0}$ a pour équation $(T) : ${D.tang}$.`
          ),
          c: [C(0.5, "حساب $f'(x)$", "Dérivée $f'(x)$"), C(0.5, "معادلة المماس $(T)$", "Tangente $(T)$")],
        },
        {
          q: L(
            `ادرس إشارة $f'(x)$ وضع جدول تغيرات الدالة $f$ محدداً مطاريفها المحلية.`,
            `Étudier le signe de $f'(x)$, dresser le tableau de variations de $f$ et préciser ses extremums locaux.`
          ),
          s: L(
            `$f$ تزايدية على $]-\\infty; ${D.r1}]$ و $[${D.r2}; +\\infty[$ وتناقصية على $[${D.r1}; ${D.r2}]$؛ قيمة قصوى محلية $f(${D.r1}) = ${D.fMax}$ وقيمة دنيا محلية $f(${D.r2}) = ${D.fMin}$.`,
            `$f$ croît sur $]-\\infty; ${D.r1}]$ et $[${D.r2}; +\\infty[$ et décroît sur $[${D.r1}; ${D.r2}]$ (maximum local $${D.fMax}$ en $${D.r1}$, minimum local $${D.fMin}$ en $${D.r2}$).`
          ),
          c: [C(0.75, "جدول التغيرات", "Variations"), C(0.5, "المطاريف المحلية", "Extremums locaux")],
        },
        {
          q: L(
            `تحقق أن الفرق بين $f(x)$ ومعادلة $(T)$ يساوي $${D.diff}$، ثم استنتج الوضع النسبي لـ $(C_f)$ والمماس $(T)$.`,
            `Vérifier que l'écart entre $f(x)$ et l'ordonnée de $(T)$ vaut $${D.diff}$, puis étudier la position relative de $(C_f)$ et $(T)$.`
          ),
          s: L(
            `الفرق يساوي $${D.diff}$: سالب على $]-\\infty; ${D.x0}[$ وموجب على $]${D.x0}; +\\infty[$، إذن $(C_f)$ تحت $(T)$ على اليسار وفوقه على اليمين ويخترقه في $(${D.x0}; ${D.y0})$.`,
            `La différence vaut $${D.diff}$ : $(C_f)$ est au-dessous de $(T)$ sur $]-\\infty; ${D.x0}[$, au-dessus sur $]${D.x0}; +\\infty[$, et traverse sa tangente en $(${D.x0}; ${D.y0})$.`
          ),
          c: [C(0.5, "التحقق من الفرق", "Factorisation de l'écart"), C(0.5, "الوضع النسبي", "Position relative")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_PRODUIT_SCALAIRE",
    match: /^produit scalaire dans le plan et trigonométrie$/i,
    build: (v) => {
      const P =
        v === 0
          ? { pts: "A(1; 2),\\; B(4; 3),\\; C(2; -1)", vAB: "(3; 1)", vAC: "(1; -3)", norm: "\\sqrt{10}", ef: 5, eg: 8, fg: 7, ei: "\\frac{\\sqrt{129}}{2}" }
          : { pts: "A(2; 1),\\; B(6; 3),\\; C(4; -3)", vAB: "(4; 2)", vAC: "(2; -4)", norm: "2\\sqrt{5}", ef: 3, eg: 8, fg: 7, ei: "\\frac{\\sqrt{97}}{2}" };
      return [
        {
          q: L(
            `في معلم متعامد ممنظم نعتبر النقط $${P.pts}$. احسب $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ والمسافتين $AB$ و $AC$ واستنتج طبيعة المثلث $ABC$.`,
            `Dans un repère orthonormé, on considère $${P.pts}$. Calculer $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, les longueurs $AB$ et $AC$, et en déduire la nature exacte du triangle $ABC$.`
          ),
          s: L(
            `$\\overrightarrow{AB}${P.vAB}$ و $\\overrightarrow{AC}${P.vAC}$، ومنه $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$ و $AB = AC = ${P.norm}$: المثلث $ABC$ قائم الزاوية ومتساوي الساقين في $A$.`,
            `$\\overrightarrow{AB}${P.vAB}$, $\\overrightarrow{AC}${P.vAC}$, donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$ et $AB = AC = ${P.norm}$ : $ABC$ est rectangle isocèle en $A$.`
          ),
          c: [C(0.5, "الجداء السلمي والمسافتان", "Produit scalaire et normes"), C(0.5, "طبيعة المثلث", "Nature du triangle")],
        },
        {
          q: L(
            `في مثلث $EFG$ حيث $EF = ${P.ef}$ و $EG = ${P.eg}$ و $\\widehat{FEG} = \\frac{\\pi}{3}$، احسب الضلع $FG$ بمبرهنة الكاشي.`,
            `Dans un triangle $EFG$ tel que $EF = ${P.ef}$, $EG = ${P.eg}$ et $\\widehat{FEG} = \\frac{\\pi}{3}$, calculer la longueur $FG$ par le théorème d'Al-Kashi.`
          ),
          s: L(
            `$FG^2 = EF^2 + EG^2 - 2\\,EF \\cdot EG \\cos\\left(\\frac{\\pi}{3}\\right) = 49$، ومنه $FG = ${P.fg}$.`,
            `$FG^2 = ${P.ef}^2 + ${P.eg}^2 - 2 \\times ${P.ef} \\times ${P.eg} \\times \\frac{1}{2} = 49$, d'où $FG = ${P.fg}$.`
          ),
          c: [C(0.5, "صيغة الكاشي", "Formule d'Al-Kashi"), C(0.5, "قيمة $FG = 7$", "Calcul de $FG$")],
        },
        {
          q: L(
            `لتكن $I$ منتصف $[FG]$. احسب طول المتوسط $EI$ باستعمال مبرهنة المتوسط.`,
            `Soit $I$ le milieu de $[FG]$. Calculer la longueur de la médiane $EI$ à l'aide du théorème de la médiane.`
          ),
          s: L(
            `بمبرهنة المتوسط $EF^2 + EG^2 = 2EI^2 + \\frac{1}{2}FG^2$ نجد $EI = ${P.ei}$.`,
            `Par $EF^2 + EG^2 = 2EI^2 + \\frac{1}{2}FG^2$, on obtient $EI = ${P.ei}$.`
          ),
          c: [C(0.5, "مبرهنة المتوسط", "Théorème de la médiane"), C(0.5, "استنتاج $EI$", "Valeur de $EI$")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_PROBA_COND",
    match: /^probabilités conditionnelles et variables aléatoires$/i,
    build: (v) => {
      const P =
        v === 0
          ? { pS: "0{,}6", pSM: "0{,}7", pSbM: "0{,}5", pInter: "0{,}42", pM: "0{,}62", pMS: "\\frac{21}{31}", vals: "\\{-2; 3; 8\\}", esp: "1{,}5", varV: "15{,}25" }
          : { pS: "0{,}4", pSM: "0{,}8", pSbM: "0{,}5", pInter: "0{,}32", pM: "0{,}62", pMS: "\\frac{16}{31}", vals: "\\{-1; 2; 5\\}", esp: "1{,}1", varV: "5{,}49" };
      return [
        {
          q: L(
            `في مؤسسة تعليمية نعلم أن $P(S) = ${P.pS}$ و $P_S(M) = ${P.pSM}$ و $P_{\\overline{S}}(M) = ${P.pSbM}$. احسب $P(S \\cap M)$ ثم بين بصيغة الاحتمالات الكلية أن $P(M) = ${P.pM}$.`,
            `Dans un lycée, on a $P(S) = ${P.pS}$, $P_S(M) = ${P.pSM}$ et $P_{\\overline{S}}(M) = ${P.pSbM}$. Calculer $P(S \\cap M)$ puis montrer par la formule des probabilités totales que $P(M) = ${P.pM}$.`
          ),
          s: L(
            `$P(S \\cap M) = P(S) \\times P_S(M) = ${P.pInter}$، وبصيغة الاحتمالات الكلية $P(M) = P(S \\cap M) + P(\\overline{S} \\cap M) = ${P.pM}$.`,
            `$P(S \\cap M) = ${P.pInter}$, et par la formule des probabilités totales $P(M) = P(S \\cap M) + P(\\overline{S})P_{\\overline{S}}(M) = ${P.pM}$.`
          ),
          c: [C(0.5, "حساب $P(S \\cap M)$", "Intersection"), C(0.5, "صيغة الاحتمالات الكلية", "Probabilités totales")],
        },
        {
          q: L(
            `احسب الاحتمال الشرطي $P_M(S)$، ثم بين هل الحدثان $S$ و $M$ مستقلان.`,
            `Calculer la probabilité conditionnelle $P_M(S)$ et dire si les événements $S$ et $M$ sont indépendants.`
          ),
          s: L(
            `$P_M(S) = \\frac{P(S \\cap M)}{P(M)} = ${P.pMS}$. وبما أن $P_S(M) \\neq P(M)$ فإن $S$ و $M$ غير مستقلين.`,
            `$P_M(S) = \\frac{${P.pInter}}{${P.pM}} = ${P.pMS}$. Comme $P_S(M) \\neq P(M)$, les événements $S$ et $M$ ne sont pas indépendants.`
          ),
          c: [C(0.5, "حساب $P_M(S)$", "Inversion du conditionnement"), C(0.5, "دراسة الاستقلالية", "Indépendance")],
        },
        {
          q: L(
            `ليكن $X$ متغيراً عشوائياً يأخذ القيم $${P.vals}$ بالاحتمالات المتوالية $0{,}5$ و $0{,}3$ و $0{,}2$. احسب الأمل الرياضي $E(X)$ والمغايرة $V(X)$.`,
            `Soit $X$ une variable aléatoire prenant les valeurs $${P.vals}$ avec les probabilités respectives $0{,}5$, $0{,}3$ et $0{,}2$. Calculer l'espérance $E(X)$ et la variance $V(X)$.`
          ),
          s: L(
            `$E(X) = \\sum x_i p_i = ${P.esp}$ و $V(X) = E(X^2) - (E(X))^2 = ${P.varV}$.`,
            `$E(X) = ${P.esp}$ et $V(X) = E(X^2) - (E(X))^2 = ${P.varV}$.`
          ),
          c: [C(0.5, "الأمل الرياضي $E(X)$", "Espérance $E(X)$"), C(0.75, "المغايرة $V(X)$", "Variance $V(X)$")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_EXPONENTIELLE",
    match: /^la fonction exponentielle : propriétés et dérivation$/i,
    build: (v) => {
      const E =
        v === 0
          ? { simp: "\\frac{e^{2x} \\times e^{-3}}{e^{x - 1}}", simpRes: "e^{x - 2}", eq: "e^{2x - 1} = e^{x + 3}", eqSol: 4, ineq: "e^{3x - 6} \\le 1", ineqSol: "]-\\infty; 2]", fExpr: "(2x - 1)e^{-x}", fpExpr: "(3 - 2x)e^{-x}", xMax: "\\frac{3}{2}", fMax: "2e^{-3/2}", tang0: "y = 3x - 1" }
          : { simp: "\\frac{e^{3x} \\times e^{-1}}{e^{x + 2}}", simpRes: "e^{2x - 3}", eq: "e^{3x - 2} = e^{x + 4}", eqSol: 3, ineq: "e^{2x - 8} \\le 1", ineqSol: "]-\\infty; 4]", fExpr: "(2x + 1)e^{-x}", fpExpr: "(1 - 2x)e^{-x}", xMax: "\\frac{1}{2}", fMax: "2e^{-1/2}", tang0: "y = x + 1" };
      return [
        {
          q: L(
            `بسط التعبير $A(x) = ${E.simp}$، ثم حل في $\\mathbb{R}$ المعادلة $${E.eq}$ والمتراجحة $${E.ineq}$.`,
            `Simplifier $A(x) = ${E.simp}$, puis résoudre dans $\\mathbb{R}$ l'équation $${E.eq}$ et l'inéquation $${E.ineq}$.`
          ),
          s: L(
            `$A(x) = ${E.simpRes}$. بالتباين والتزايد القطعي للدالة الأسية نجد حل المعادلة $x = ${E.eqSol}$ ومجموعة حلول المتراجحة $S = ${E.ineqSol}$.`,
            `$A(x) = ${E.simpRes}$. Par stricte croissance de l'exponentielle, l'équation a pour solution $x = ${E.eqSol}$ et l'inéquation $S = ${E.ineqSol}$.`
          ),
          c: [C(0.5, "التبسيط الجبري", "Simplification"), C(0.75, "المعادلة والمتراجحة", "Équation et inéquation")],
        },
        {
          q: L(
            `نعتبر الدالة $f$ المعرفة على $\\mathbb{R}$ بـ $f(x) = ${E.fExpr}$. بين أنه لكل $x \\in \\mathbb{R}$ لدينا $f'(x) = ${E.fpExpr}$.`,
            `Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${E.fExpr}$. Montrer que pour tout réel $x$, $f'(x) = ${E.fpExpr}$.`
          ),
          s: L(
            `باشتقاق الجداء $(uv)' = u'v + uv'$ والتعميل بـ $e^{-x}$ نحصل على $f'(x) = ${E.fpExpr}$.`,
            `En dérivant le produit et en factorisant par $e^{-x}$, on obtient $f'(x) = ${E.fpExpr}$.`
          ),
          c: [C(0.75, "اشتقاق الجداء والتعميل", "Dérivée d'un produit")],
        },
        {
          q: L(
            `ضع جدول تغيرات الدالة $f$ على $\\mathbb{R}$ محدداً قيمتها القصوى، ثم اكتب معادلة المماس $(T)$ للمنحنى $(C_f)$ في $x = 0$.`,
            `Dresser le tableau de variations de $f$ sur $\\mathbb{R}$ en précisant son maximum, puis donner l'équation de la tangente $(T)$ en $x = 0$.`
          ),
          s: L(
            `بما أن $e^{-x} > 0$ فإن $f$ تزايدية على $\\left]-\\infty; ${E.xMax}\\right]$ وتناقصية على $\\left[${E.xMax}; +\\infty\\right[$ وقيمتها القصوى $${E.fMax}$. معادلة المماس في $0$ هي $(T) : ${E.tang0}$.`,
            `Comme $e^{-x} > 0$, $f$ croît jusqu'en $x = ${E.xMax}$ puis décroît (maximum $${E.fMax}$). En $x = 0$, $(T) : ${E.tang0}$.`
          ),
          c: [C(0.75, "جدول التغيرات والقيمة القصوى", "Variations et maximum"), C(0.5, "معادلة المماس في $0$", "Tangente en $0$")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_GEOMETRIE_REPEREE",
    match: /^géométrie repérée : cercles et équations de droites$/i,
    build: (v) => {
      const G =
        v === 0
          ? { ptA: "A(2; 1)", vecN: "\\vec{n}(3; -4)", eqD: "3x - 4y - 2 = 0", ptB: "B(5; -3)", eqC: "x^2 + y^2 - 4x + 2y - 20 = 0", om: "\\Omega(2; -1)", ptM: "M(5; 3)", eqT: "3x + 4y - 27 = 0" }
          : { ptA: "A(1; 3)", vecN: "\\vec{n}(4; 3)", eqD: "4x + 3y - 13 = 0", ptB: "B(5; 6)", eqC: "x^2 + y^2 - 2x - 4y - 20 = 0", om: "\\Omega(1; 2)", ptM: "M(4; 6)", eqT: "3x + 4y - 36 = 0" };
      return [
        {
          q: L(
            `في معلم متعامد ممنظم، حدد معادلة ديكارتية للمستقيم $(d)$ المار من $${G.ptA}$ والذي متجهته المنظمية $${G.vecN}$، ثم حدد المسقط العمودي $H$ للنقطة $${G.ptB}$ على $(d)$.`,
            `Dans un repère orthonormé, déterminer une équation cartésienne de la droite $(d)$ passant par $${G.ptA}$ de vecteur normal $${G.vecN}$, puis déterminer le projeté orthogonal $H$ de $${G.ptB}$ sur $(d)$.`
          ),
          s: L(
            `معادلة المستقيم هي $(d) : ${G.eqD}$. وبما أن $\\overrightarrow{AB} = \\vec{n}$ فإن $(AB) \\perp (d)$ مع $A \\in (d)$، إذن $H = ${G.ptA}$.`,
            `On obtient $(d) : ${G.eqD}$. Comme $\\overrightarrow{AB} = \\vec{n}$ et $A \\in (d)$, le projeté orthogonal de $B$ sur $(d)$ est $H = ${G.ptA}$.`
          ),
          c: [C(0.5, "معادلة المستقيم $(d)$", "Équation de $(d)$"), C(0.5, "المسقط العمودي $H$", "Projeté orthogonal $H$")],
        },
        {
          q: L(
            `بين أن المجموعة $(\\mathcal{C})$ ذات المعادلة $${G.eqC}$ دائرة محدداً مركزها $\\Omega$ وشعاعها $R$.`,
            `Montrer que l'ensemble $(\\mathcal{C})$ d'équation $${G.eqC}$ est un cercle dont on précisera le centre $\\Omega$ et le rayon $R$.`
          ),
          s: L(
            `بالشكل القانوني نجد $(\\mathcal{C})$ دائرة مركزها $${G.om}$ وشعاعها $R = 5$.`,
            `La mise sous forme canonique donne le cercle de centre $${G.om}$ et de rayon $R = 5$.`
          ),
          c: [C(0.75, "الشكل القانوني والمركز والشعاع", "Centre $\\Omega$ et rayon $R=5$")],
        },
        {
          q: L(
            `تحقق أن النقطة $${G.ptM}$ تنتمي إلى $(\\mathcal{C})$، ثم حدد معادلة ديكارتية للمماس $(T)$ لـ $(\\mathcal{C})$ في النقطة $M$.`,
            `Vérifier que $${G.ptM} \\in (\\mathcal{C})$, puis déterminer une équation cartésienne de la tangente $(T)$ à $(\\mathcal{C})$ en $M$.`
          ),
          s: L(
            `$\\Omega M^2 = 3^2 + 4^2 = 25 = R^2$ إذن $M \\in (\\mathcal{C})$، وشرط التعامد $\\overrightarrow{\\Omega M} \\cdot \\overrightarrow{MN} = 0$ يعطي $(T) : ${G.eqT}$.`,
            `$\\Omega M^2 = 25 = R^2$ donc $M \\in (\\mathcal{C})$, et $\\overrightarrow{\\Omega M}$ normal à $(T)$ en $M$ donne $(T) : ${G.eqT}$.`
          ),
          c: [C(0.5, "التحقق من الانتماء", "Appartenance à $(\\mathcal{C})$"), C(0.75, "معادلة المماس $(T)$", "Tangente $(T)$")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_SUITES_SEUIL",
    match: /^suites et algorithmes de seuil en python$/i,
    build: (v) => {
      const S =
        v === 0
          ? { u0: 1000, q: "0{,}8", qPy: "0.8", b: 300, u1: 1100, u2: 1180, lim: 1500, v0: -500, diff: "100 \\times (0{,}8)^n", seuil: 1450, nVal: 11 }
          : { u0: 800, q: "0{,}75", qPy: "0.75", b: 300, u1: 900, u2: 975, lim: 1200, v0: -400, diff: "100 \\times (0{,}75)^n", seuil: 1160, nVal: 9 };
      return [
        {
          q: L(
            `لتكن $(u_n)$ المتتالية المعرفة بـ $u_0 = ${S.u0}$ و $u_{n+1} = ${S.q}\\,u_n + ${S.b}$. احسب $u_1$ و $u_2$، ثم نضع $v_n = u_n - ${S.lim}$؛ بين أن $(v_n)$ هندسية محدداً أساسها وحدها الأول.`,
            `Soit $(u_n)$ définie par $u_0 = ${S.u0}$ et $u_{n+1} = ${S.q}\\,u_n + ${S.b}$. Calculer $u_1$ et $u_2$. On pose $v_n = u_n - ${S.lim}$ : montrer que $(v_n)$ est géométrique et préciser sa raison et $v_0$.`
          ),
          s: L(
            `$u_1 = ${S.u1}$ و $u_2 = ${S.u2}$. ولدينا $v_{n+1} = ${S.q}(u_n - ${S.lim}) = ${S.q}\\,v_n$، فهي هندسية أساسها $q = ${S.q}$ وحدها الأول $v_0 = ${S.v0}$.`,
            `$u_1 = ${S.u1}$, $u_2 = ${S.u2}$, et $v_{n+1} = ${S.q}\\,v_n$ : $(v_n)$ est géométrique de raison $q = ${S.q}$ et de premier terme $v_0 = ${S.v0}$.`
          ),
          c: [C(0.5, "حساب $u_1$ و $u_2$", "Calcul de $u_1, u_2$"), C(0.75, "طبيعة المتتالية $(v_n)$", "Suite géométrique $(v_n)$")],
        },
        {
          q: L(
            `عبر عن $u_n$ بدلالة $n$ وادرس رتابة المتتالية $(u_n)$.`,
            `Exprimer $u_n$ en fonction de $n$ et étudier le sens de variation de la suite $(u_n)$.`
          ),
          s: L(
            `$u_n = ${S.lim} ${S.v0} \\times (${S.q})^n$، ومنه $u_{n+1} - u_n = ${S.diff} > 0$ فالمتتالية $(u_n)$ تزايدية قطعا.`,
            `$u_n = ${S.lim} ${S.v0} \\times (${S.q})^n$ et $u_{n+1} - u_n = ${S.diff} > 0$, donc $(u_n)$ est strictement croissante.`
          ),
          c: [C(0.5, "صيغة $u_n$ بدلالة $n$", "Forme explicite"), C(0.5, "دراسة الرتابة", "Sens de variation")],
        },
        {
          q: L(
            `اكتب بلغة Python دالة \`seuil()\` تحدد أصغر عدد صحيح طبيعي $n$ يحقق $u_n \\ge ${S.seuil}$، وأعط القيمة التي تعيدها.`,
            `Écrire en Python une fonction \`seuil()\` renvoyant le plus petit entier naturel $n$ tel que $u_n \\ge ${S.seuil}$, et préciser la valeur retournée.`
          ),
          s: L(
            `الحلقة : \`n, u = 0, ${S.u0}\` ثم \`while u < ${S.seuil}: u = ${S.qPy} * u + ${S.b}; n += 1\` و \`return n\`، وتعيد $n = ${S.nVal}$.`,
            `Algorithme : \`n, u = 0, ${S.u0}\` ; \`while u < ${S.seuil}: u = ${S.qPy} * u + ${S.b}; n += 1\` ; \`return n\`, qui renvoie $n = ${S.nVal}$.`
          ),
          c: [C(0.5, "خوارزمية العتبة بحلقة while", "Boucle while en Python"), C(0.25, "قيمة العتبة $n = ${S.nVal}$", "Valeur du seuil")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_TRIGO_ADDITION",
    match: /^trigonométrie : formules d'addition et de duplication$/i,
    build: (v) => {
      const T =
        v === 0
          ? { ang: "\\frac{5\\pi}{12}", decomp: "\\frac{\\pi}{4} + \\frac{\\pi}{6}", cosV: "\\frac{\\sqrt{6} - \\sqrt{2}}{4}", sinV: "\\frac{\\sqrt{6} + \\sqrt{2}}{4}", eq: "2\\cos^2 x - \\cos x - 1 = 0", eqSol: "\\left\\{-\\frac{2\\pi}{3}; 0; \\frac{2\\pi}{3}\\right\\}" }
          : { ang: "\\frac{\\pi}{12}", decomp: "\\frac{\\pi}{3} - \\frac{\\pi}{4}", cosV: "\\frac{\\sqrt{6} + \\sqrt{2}}{4}", sinV: "\\frac{\\sqrt{6} - \\sqrt{2}}{4}", eq: "2\\sin^2 x - \\sin x - 1 = 0", eqSol: "\\left\\{-\\frac{5\\pi}{6}; -\\frac{\\pi}{6}; \\frac{\\pi}{2}\\right\\}" };
      return [
        {
          q: L(
            `بكتابة $${T.ang} = ${T.decomp}$، احسب القيمة المضبوطة لكل من $\\cos\\left(${T.ang}\\right)$ و $\\sin\\left(${T.ang}\\right)$.`,
            `En écrivant $${T.ang} = ${T.decomp}$, calculer la valeur exacte de $\\cos\\left(${T.ang}\\right)$ et de $\\sin\\left(${T.ang}\\right)$.`
          ),
          s: L(
            `بتطبيق صيغتي الجمع نجد $\\cos\\left(${T.ang}\\right) = ${T.cosV}$ و $\\sin\\left(${T.ang}\\right) = ${T.sinV}$.`,
            `Par les formules d'addition : $\\cos\\left(${T.ang}\\right) = ${T.cosV}$ et $\\sin\\left(${T.ang}\\right) = ${T.sinV}$.`
          ),
          c: [C(0.5, "قيمة $\\cos$", "Calcul de $\\cos$"), C(0.5, "قيمة $\\sin$", "Calcul de $\\sin$")],
        },
        {
          q: L(
            `باستعمال صيغتي المضاعف، بين أن $\\cos\\left(\\frac{\\pi}{8}\\right) = \\frac{\\sqrt{2 + \\sqrt{2}}}{2}$ واستنتج $\\sin\\left(\\frac{\\pi}{8}\\right)$.`,
            `À l'aide des formules de duplication, démontrer que $\\cos\\left(\\frac{\\pi}{8}\\right) = \\frac{\\sqrt{2 + \\sqrt{2}}}{2}$ et en déduire $\\sin\\left(\\frac{\\pi}{8}\\right)$.`
          ),
          s: L(
            `$2\\cos^2\\left(\\frac{\\pi}{8}\\right) - 1 = \\cos\\left(\\frac{\\pi}{4}\\right) = \\frac{\\sqrt{2}}{2}$ مع $\\cos\\left(\\frac{\\pi}{8}\\right) > 0$ تعطي النتيجة، وبالمثل $\\sin\\left(\\frac{\\pi}{8}\\right) = \\frac{\\sqrt{2 - \\sqrt{2}}}{2}$.`,
            `$2\\cos^2\\left(\\frac{\\pi}{8}\\right) = 1 + \\frac{\\sqrt{2}}{2}$ et $\\cos\\left(\\frac{\\pi}{8}\\right) > 0$ donnent la valeur, puis $\\sin\\left(\\frac{\\pi}{8}\\right) = \\frac{\\sqrt{2 - \\sqrt{2}}}{2}$.`
          ),
          c: [C(0.75, "توظيف $\\cos(2a) = 2\\cos^2 a - 1$", "Formule de duplication"), C(0.25, "استنتاج $\\sin(\\pi/8)$", "Valeur de $\\sin(\\pi/8)$")],
        },
        {
          q: L(
            `حل في المجال $]-\\pi; \\pi]$ المعادلة المثلثية : $${T.eq}$.`,
            `Résoudre dans l'intervalle $]-\\pi; \\pi]$ l'équation trigonométrique : $${T.eq}$.`
          ),
          s: L(
            `بوضع المتغير المساعد $X$ نجد الجذرين $1$ و $-\\frac{1}{2}$، ومنه مجموعة الحلول في $]-\\pi; \\pi]$ هي $S = ${T.eqSol}$.`,
            `Le trinôme auxiliaire a pour racines $1$ et $-\\frac{1}{2}$, d'où sur $]-\\pi; \\pi]$ : $S = ${T.eqSol}$.`
          ),
          c: [C(0.5, "حل معادلة الدرجة الثانية المساعدة", "Changement de variable"), C(0.75, "الحلول في $]-\\pi; \\pi]$", "Solutions sur $]-\\pi; \\pi]$")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_MODELISATION_EXP",
    match: /^modélisation par la fonction exponentielle$/i,
    build: (v) => {
      const M =
        v === 0
          ? { amb: 20, amp: 70, k: "0{,}05", t0: 90, t1: 20, val1: "20 + 70e^{-1} \\approx 45{,}8", dp: "-3{,}5e^{-0{,}05t}", q: "e^{-0{,}05}" }
          : { amb: 18, amp: 62, k: "0{,}04", t0: 80, t1: 25, val1: "18 + 62e^{-1} \\approx 40{,}8", dp: "-2{,}48e^{-0{,}04t}", q: "e^{-0{,}04}" };
      return [
        {
          q: L(
            `تُنمذج درجة حرارة سائل (بـ $^{\\circ}\\text{C}$) بعد $t \\ge 0$ دقيقة بالدالة $T(t) = ${M.amb} + ${M.amp}e^{-${M.k}t}$. احسب الحرارة البدئية $T(0)$ والحرارة بعد $${M.t1}$ دقيقة.`,
            `La température (en $^{\\circ}\\text{C}$) d'un liquide après $t \\ge 0$ minutes est modélisée par $T(t) = ${M.amb} + ${M.amp}e^{-${M.k}t}$. Calculer la température initiale $T(0)$ et la température à $t = ${M.t1}$ min.`
          ),
          s: L(
            `$T(0) = ${M.t0}^{\\circ}\\text{C}$، وعند $t = ${M.t1}$ نجد $T(${M.t1}) = ${M.val1}^{\\circ}\\text{C}$.`,
            `$T(0) = ${M.t0}^{\\circ}\\text{C}$ et $T(${M.t1}) = ${M.val1}^{\\circ}\\text{C}$.`
          ),
          c: [C(0.5, "حساب $T(0)$", "Valeur de $T(0)$"), C(0.5, "حساب $T(t_1)$", "Valeur à $t_1$")],
        },
        {
          q: L(
            `احسب $T'(t)$ لكل $t \\ge 0$ واستنتج رتابة الدالة $T$ مع تأويلها فيزيائياً.`,
            `Calculer $T'(t)$ pour tout $t \\ge 0$, en déduire le sens de variation de $T$ et interpréter physiquement.`
          ),
          s: L(
            `$T'(t) = ${M.dp} < 0$، إذن الدالة $T$ تناقصية قطعا على $[0; +\\infty[$ وهو ما يترجم التبريد المستمر للسائل نحو حرارة الوسط $${M.amb}^{\\circ}\\text{C}$.`,
            `$T'(t) = ${M.dp} < 0$ sur $[0; +\\infty[$ : $T$ est strictement décroissante (refroidissement continu du liquide).`
          ),
          c: [C(0.5, "حساب $T'(t)$ وإشارتها", "Dérivée et signe"), C(0.5, "التأويل الفيزيائي", "Interprétation")],
        },
        {
          q: L(
            `نضع لكل $n \\in \\mathbb{N}$ : $u_n = T(n) - ${M.amb}$. بين أن $(u_n)$ متتالية هندسية محدداً أساسها $q$ وحدها الأول $u_0$.`,
            `Pour tout entier naturel $n$, on pose $u_n = T(n) - ${M.amb}$. Démontrer que $(u_n)$ est une suite géométrique dont on précisera la raison $q$ et le premier terme $u_0$.`
          ),
          s: L(
            `$u_n = ${M.amp}\\left(${M.q}\\right)^n$، فهي متتالية هندسية حدها الأول $u_0 = ${M.amp}$ وأساسها $q = ${M.q}$.`,
            `$u_n = ${M.amp}\\left(${M.q}\\right)^n$ : $(u_n)$ est géométrique de premier terme $u_0 = ${M.amp}$ et de raison $q = ${M.q}$.`
          ),
          c: [C(0.5, "تحديد الأساس $q$", "Raison $q$"), C(0.5, "الحد الأول $u_0$", "Premier terme $u_0$")],
        },
      ];
    },
  },
  {
    id: "AEFE_1ERE_SYNTHESE",
    match: /^épreuve de synthèse type première spécialité$/i,
    build: (v) => {
      const S =
        v === 0
          ? { fExpr: "(x^2 - 2x)e^x", fpExpr: "(x^2 - 2)e^x", crits: "-\\sqrt{2} \\text{ et } \\sqrt{2}", critsAr: "-\\sqrt{2} \\text{ و } \\sqrt{2}", tang0: "y = -2x", u0: 5, r: 3, u20: 65, sum20: 735, pA: "0{,}5", pAB: "0{,}6", pAbB: "0{,}2", pB: "0{,}40", pBA: "0{,}75" }
          : { fExpr: "(x^2 + 2x - 2)e^x", fpExpr: "x(x + 4)e^x", crits: "-4 \\text{ et } 0", critsAr: "-4 \\text{ و } 0", tang0: "y = -2", u0: 4, r: 5, u20: 104, sum20: "1\\,134", pA: "0{,}4", pAB: "0{,}5", pAbB: "0{,}25", pB: "0{,}35", pBA: "\\frac{4}{7}" };
      return [
        {
          q: L(
            `الجزء 1 (تحليل) : نعتبر $f(x) = ${S.fExpr}$ على $\\mathbb{R}$. بين أن $f'(x) = ${S.fpExpr}$، ضع جدول تغيرات $f$ وحدد معادلة المماس عند $x = 0$.`,
            `Partie 1 (Analyse) : Soit $f(x) = ${S.fExpr}$ sur $\\mathbb{R}$. Montrer que $f'(x) = ${S.fpExpr}$, dresser le tableau de variations de $f$ et donner l'équation de la tangente en $x = 0$.`
          ),
          s: L(
            `باشتقاق الجداء نجد $f'(x) = ${S.fpExpr}$، تنعدم في $${S.critsAr}$، ومعادلة المماس في $0$ هي $${S.tang0}$.`,
            `$f'(x) = ${S.fpExpr}$ s'annule en $${S.crits}$, et la tangente en $0$ a pour équation $${S.tang0}$.`
          ),
          c: [C(0.75, "المشتقة وجدول التغيرات", "Dérivée et variations"), C(0.5, "معادلة المماس", "Tangente en $0$")],
        },
        {
          q: L(
            `الجزء 2 (متتاليات) : لتكن $(u_n)$ متتالية حسابية حدها الأول $u_0 = ${S.u0}$ وأساسها $r = ${S.r}$. احسب $u_{20}$ والمجموع $S_{20} = u_0 + u_1 + \\dots + u_{20}$.`,
            `Partie 2 (Suites) : Soit $(u_n)$ une suite arithmétique de premier terme $u_0 = ${S.u0}$ et de raison $r = ${S.r}$. Calculer $u_{20}$ et la somme $S_{20} = u_0 + u_1 + \\dots + u_{20}$.`
          ),
          s: L(
            `$u_{20} = u_0 + 20r = ${S.u20}$ و $S_{20} = 21 \\times \\frac{u_0 + u_{20}}{2} = ${S.sum20}$.`,
            `$u_{20} = ${S.u20}$ et $S_{20} = 21 \\times \\frac{${S.u0} + ${S.u20}}{2} = ${S.sum20}$.`
          ),
          c: [C(0.5, "حساب $u_{20}$", "Terme $u_{20}$"), C(0.5, "حساب المجموع $S_{20}$", "Somme $S_{20}$")],
        },
        {
          q: L(
            `الجزء 3 (احتمالات) : لحدثين $A$ و $B$ بحيث $P(A) = ${S.pA}$ و $P_A(B) = ${S.pAB}$ و $P_{\\overline{A}}(B) = ${S.pAbB}$، احسب $P(B)$ ثم $P_B(A)$.`,
            `Partie 3 (Probabilités) : Pour deux événements $A$ et $B$ vérifiant $P(A) = ${S.pA}$, $P_A(B) = ${S.pAB}$ et $P_{\\overline{A}}(B) = ${S.pAbB}$, calculer $P(B)$ puis $P_B(A)$.`
          ),
          s: L(
            `بصيغة الاحتمالات الكلية $P(B) = ${S.pB}$، ومنه $P_B(A) = \\frac{P(A \\cap B)}{P(B)} = ${S.pBA}$.`,
            `Par la formule des probabilités totales $P(B) = ${S.pB}$, puis $P_B(A) = ${S.pBA}$.`
          ),
          c: [C(0.5, "حساب $P(B)$", "Probabilités totales"), C(0.5, "حساب $P_B(A)$", "Probabilité conditionnelle")],
        },
      ];
    },
  },
];

export const AEFE_SPECS_TERMINALE: AefeDedicatedSpec[] = [
  // =========================================================================
  // TERM_SPE_FR (Terminale Spécialité Mathématiques — 10 chapitres)
  // =========================================================================
  {
    id: "AEFE_TSPE_COMBINATOIRE",
    match: /^combinatoire et dénombrement$/i,
    build: (v) => {
      const K =
        v === 0
          ? { nL: 4, nC: 3, sansRep: "A_{26}^4 \\times A_{10}^3 = 258\\,336\\,000", avecRep: "26^4 \\times 10^3 = 456\\,976\\,000", totE: 12, nF: 7, nG: 5, kDel: 4, cTot: 495, cAuMoins: 490, nBin: 8, sumBin: 256 }
          : { nL: 3, nC: 4, sansRep: "A_{26}^3 \\times A_{10}^4 = 78\\,624\\,000", avecRep: "26^3 \\times 10^4 = 175\\,760\\,000", totE: 10, nF: 6, nG: 4, kDel: 3, cTot: 120, cAuMoins: 116, nBin: 9, sumBin: 512 };
      return [
        {
          q: L(
            `يتكون رمز سري من $${K.nL}$ حروف كبيرة متمايزة من الأبجدية ($26$ حرفاً) متبوعة بـ $${K.nC}$ أرقام متمايزة ($10$ أرقام). احسب عدد الرموز الممكنة، ثم احسب العدد إذا سُمح بالتكرار.`,
            `Un mot de passe est composé de $${K.nL}$ lettres majuscules distinctes ($26$ lettres) suivies de $${K.nC}$ chiffres distincts ($10$ chiffres). Calculer le nombre de mots de passe possibles, puis le nombre obtenu si les répétitions sont autorisées.`
          ),
          s: L(
            `بدون تكرار : $${K.sansRep}$، ومع السماح بالتكرار : $${K.avecRep}$.`,
            `Sans répétition : $${K.sansRep}$ ; avec répétitions : $${K.avecRep}$.`
          ),
          c: [C(0.5, "الترتيبات بدون تكرار", "Arrangements"), C(0.5, "القوائم مع التكرار", "p-uplets avec répétition")],
        },
        {
          q: L(
            `من بين $${K.totE}$ تلميذاً ($${K.nF}$ تلميذات و $${K.nG}$ تلاميذ)، نختار لجنة من $${K.kDel}$ أعضاء. احسب عدد اللجان الممكنة، وعدد اللجان التي تضم تلميذة واحدة على الأقل.`,
            `Dans un groupe de $${K.totE}$ élèves ($${K.nF}$ filles et $${K.nG}$ garçons), on choisit une délégation de $${K.kDel}$ élèves. Calculer le nombre total de délégations, puis celles comportant au moins une fille.`
          ),
          s: L(
            `العدد الإجمالي هو $\\binom{${K.totE}}{${K.kDel}} = ${K.cTot}$، وبالحدث المضاد عدد اللجان التي تضم تلميذة على الأقل هو $${K.cTot} - \\binom{${K.nG}}{${K.kDel}} = ${K.cAuMoins}$.`,
            `Total : $\\binom{${K.totE}}{${K.kDel}} = ${K.cTot}$ ; avec au moins une fille : $${K.cTot} - \\binom{${K.nG}}{${K.kDel}} = ${K.cAuMoins}$.`
          ),
          c: [C(0.5, "حساب $\\binom{n}{p}$", "Combinaisons"), C(0.5, "المتمم (تلميذة على الأقل)", "Passage au complémentaire")],
        },
        {
          q: L(
            `برهن حسابياً على علاقة باسكال $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$ ($0 \\le k \\le n - 1$)، واحسب المجموع $\\sum_{k=0}^{${K.nBin}} \\binom{${K.nBin}}{k}$.`,
            `Démontrer par le calcul factoriel la relation de Pascal $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$ ($0 \\le k \\le n - 1$), et calculer $\\sum_{k=0}^{${K.nBin}} \\binom{${K.nBin}}{k}$.`
          ),
          s: L(
            `بتوحيد المقام إلى $(k+1)!(n-k)!$ نثبت علاقة باسكال، ومجموع معاملات الحدانية يساوي $2^{${K.nBin}} = ${K.sumBin}$.`,
            `La réduction au dénominateur commun $(k+1)!(n-k)!$ établit la formule de Pascal, et la somme des coefficients binomiaux vaut $2^{${K.nBin}} = ${K.sumBin}$.`
          ),
          c: [C(0.75, "إثبات علاقة باسكال", "Preuve de Pascal"), C(0.25, "قيمة المجموع $2^n$", "Somme $2^n$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_SUITES",
    match: /^suites : récurrence, limites et théorèmes de convergence$/i,
    build: (v) => {
      const S =
        v === 0
          ? { a: 2, b: 3, lim: 3, u1: "\\sqrt{5}", quad: "\\ell^2 - 2\\ell - 3 = 0" }
          : { a: 3, b: 4, lim: 4, u1: "\\sqrt{7}", quad: "\\ell^2 - 3\\ell - 4 = 0" };
      return [
        {
          q: L(
            `نعتبر المتتالية $(u_n)$ المعرفة بـ $u_0 = 1$ و $u_{n+1} = \\sqrt{${S.a}u_n + ${S.b}}$ لكل $n \\in \\mathbb{N}$. برهن بالترجع أنه لكل $n \\in \\mathbb{N}$ لدينا $1 \\le u_n \\le u_{n+1} \\le ${S.lim}$.`,
            `Soit la suite $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \\sqrt{${S.a}u_n + ${S.b}}$ pour tout $n \\in \\mathbb{N}$. Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $1 \\le u_n \\le u_{n+1} \\le ${S.lim}$.`
          ),
          s: L(
            `لدينا $u_1 = ${S.u1}$ ومنه $1 \\le u_0 \\le u_1 \\le ${S.lim}$. وبما أن الدالة $f(x) = \\sqrt{${S.a}x + ${S.b}}$ تزايدية على $[1; ${S.lim}]$ و $f(${S.lim}) = ${S.lim}$، فإن الخاصية تنتقل بالوراثة لكل $n \\in \\mathbb{N}$.`,
            `Initialisation : $u_1 = ${S.u1}$, donc $1 \\le u_0 \\le u_1 \\le ${S.lim}$. Hérédité : par croissance de $x \\mapsto \\sqrt{${S.a}x + ${S.b}}$ sur $[1; ${S.lim}]$, $1 \\le u_n \\le u_{n+1} \\le ${S.lim} \\implies 1 \\le u_{n+1} \\le u_{n+2} \\le ${S.lim}$.`
          ),
          c: [C(0.5, "أساس الترجع", "Initialisation"), C(0.75, "الوراثة باستعمال تزايد الدالة", "Hérédité")],
        },
        {
          q: L(
            `بين أن المتتالية $(u_n)$ متقاربة نحو عدد حقيقي $\\ell \\in [1; ${S.lim}]$.`,
            `En déduire que la suite $(u_n)$ converge vers un réel $\\ell \\in [1; ${S.lim}]$.`
          ),
          s: L(
            `المتتالية $(u_n)$ تزايدية ومكبورة بالعدد $${S.lim}$، إذن بمبرهنة التقارب الرتيب هي متقاربة نحو نهاية $\\ell \\in [1; ${S.lim}]$.`,
            `La suite $(u_n)$ est croissante et majorée par $${S.lim}$ : par le théorème de convergence monotone, elle converge vers $\\ell \\in [1; ${S.lim}]$.`
          ),
          c: [C(0.75, "تطبيق مبرهنة التقارب الرتيب", "Théorème de convergence monotone")],
        },
        {
          q: L(
            `حدد القيمة المضبوطة للنهاية $\\ell$.`,
            `Déterminer la valeur exacte de la limite $\\ell$.`
          ),
          s: L(
            `باتصال الدالة $x \\mapsto \\sqrt{${S.a}x + ${S.b}}$ تحقق النهاية $\\ell = \\sqrt{${S.a}\\ell + ${S.b}}$ أي $${S.quad}$، وبما أن $\\ell \\ge 1$ فإن $\\ell = ${S.lim}$.`,
            `Par continuité, $\\ell$ vérifie $\\ell = \\sqrt{${S.a}\\ell + ${S.b}}$, soit $${S.quad}$ avec $\\ell \\ge 1$, d'où $\\ell = ${S.lim}$.`
          ),
          c: [C(0.5, "معادلة النقطة الصامدة", "Équation du point fixe"), C(0.5, "اختيار الجذر الموجب $\\ell = ${S.lim}$", "Valeur de $\\ell$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_CONTINUITE_CONVEXITE",
    match: /^continuité, tvi, convexité et points d'inflexion$/i,
    build: (v) => {
      const F =
        v === 0
          ? { expr: "(x - 1)e^x", fp: "xe^x", xMin: 0, fMin: "-1", kEq: 2, intTvi: "[1; 2]", fA: "0", fB: "e^2", fpp: "(x + 1)e^x", xInf: -1, ptInf: "I(-1; -2e^{-1})" }
          : { expr: "(x - 2)e^x", fp: "(x - 1)e^x", xMin: 1, fMin: "-e", kEq: 3, intTvi: "[2; 3]", fA: "0", fB: "e^3", fpp: "xe^x", xInf: 0, ptInf: "I(0; -2)" };
      return [
        {
          q: L(
            `نعتبر الدالة $f$ المعرفة على $\\mathbb{R}$ بـ $f(x) = ${F.expr}$. احسب نهايتي $f$ عند $-\\infty$ وعند $+\\infty$، ثم بين أن $f'(x) = ${F.fp}$ وضع جدول تغيرات $f$.`,
            `Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = ${F.expr}$. Déterminer les limites de $f$ en $-\\infty$ et en $+\\infty$, montrer que $f'(x) = ${F.fp}$ et dresser le tableau de variations de $f$.`
          ),
          s: L(
            `بالتزايدات المقارنة $\\lim_{-\\infty} f = 0$ و $\\lim_{+\\infty} f = +\\infty$. المشتقة $f'(x) = ${F.fp}$ لها إشارة العامل الخطي: $f$ تناقصية على $]-\\infty; ${F.xMin}]$ وتزايدية على $[${F.xMin}; +\\infty[$ وقيمتها الدنيا $${F.fMin}$.`,
            `Par croissances comparées, $\\lim_{-\\infty} f = 0$ et $\\lim_{+\\infty} f = +\\infty$. $f'(x) = ${F.fp}$ : $f$ décroît sur $]-\\infty; ${F.xMin}]$ et croît sur $[${F.xMin}; +\\infty[$ (minimum $${F.fMin}$).`
          ),
          c: [C(0.5, "النهايتان بالتزايدات المقارنة", "Limites"), C(0.75, "المشتقة وجدول التغيرات", "Dérivée et variations")],
        },
        {
          q: L(
            `بين أن المعادلة $f(x) = ${F.kEq}$ تقبل حلاً وحيداً $\\alpha$ في المجال $${F.intTvi}$.`,
            `Démontrer que l'équation $f(x) = ${F.kEq}$ admet une unique solution $\\alpha$ appartenant à $${F.intTvi}$.`
          ),
          s: L(
            `$f$ متصلة وتزايدية قطعا على $[${F.xMin}; +\\infty[$ (ومنه على $${F.intTvi}$)، وبما أن $${F.kEq}$ محصور بين طرفي الصورة ($${F.fA} < ${F.kEq} < ${F.fB}$) ولا توجد حلول على $]-\\infty; ${F.xMin}]$ حيث $f(x) \\le 0$، فإن الحل $\\alpha \\in ${F.intTvi}$ وحيد بمبرهنة القيم الوسيطية.`,
            `$f$ est continue et strictement croissante sur $${F.intTvi}$ avec $${F.fA} < ${F.kEq} < ${F.fB}$ (et $f \\le 0$ avant) : par le corollaire du TVI, l'équation admet une unique solution $\\alpha \\in ${F.intTvi}$.`
          ),
          c: [C(0.75, "تطبيق لازمة مبرهنة القيم الوسيطية", "Corollaire du TVI")],
        },
        {
          q: L(
            `احسب $f''(x)$، ادرس تقعر الدالة $f$ على $\\mathbb{R}$ وحدد إحداثيتي نقطة الانعطاف $I$ للمنحنى $(C_f)$.`,
            `Calculer $f''(x)$, étudier la convexité de $f$ sur $\\mathbb{R}$ et préciser les coordonnées du point d'inflexion $I$ de $(C_f)$.`
          ),
          s: L(
            `$f''(x) = ${F.fpp}$ تنعدم مغيرة إشارتها في $x = ${F.xInf}$: الدالة $f$ مقعرة على $]-\\infty; ${F.xInf}]$ ومحدبة على $[${F.xInf}; +\\infty[$، ونقطة الانعطاف هي $${F.ptInf}$.`,
            `$f''(x) = ${F.fpp}$ s'annule en changeant de signe en $x = ${F.xInf}$ : $f$ est concave sur $]-\\infty; ${F.xInf}]$, convexe sur $[${F.xInf}; +\\infty[$, avec point d'inflexion $${F.ptInf}$.`
          ),
          c: [C(0.5, "حساب $f''(x)$ والتقعر", "Dérivée seconde et convexité"), C(0.5, "نقطة الانعطاف $I$", "Point d'inflexion")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_ESPACE",
    match: /^géométrie dans l'espace : produit scalaire, droites et plans$/i,
    build: (v) => {
      const E =
        v === 0
          ? { eqP: "2x - y + 2z - 5 = 0", ptA: "A(1; 3; -2)", vecN: "\\vec{n}(2; -1; 2)", paramD: "x = 1 + 2t,\\; y = 3 - t,\\; z = -2 + 2t", tH: "\\frac{10}{9}", ptH: "H\\left(\\frac{29}{9}; \\frac{17}{9}; \\frac{2}{9}\\right)", dist: "\\frac{10}{3}", ptB: "B(3; 1; 0)", ab: "2\\sqrt{3}", aire: "\\frac{10\\sqrt{2}}{9}" }
          : { eqP: "x + 2y - 2z + 9 = 0", ptA: "A(3; 1; 4)", vecN: "\\vec{n}(1; 2; -2)", paramD: "x = 3 + t,\\; y = 1 + 2t,\\; z = 4 - 2t", tH: "-\\frac{2}{3}", ptH: "H\\left(\\frac{7}{3}; -\\frac{1}{3}; \\frac{16}{3}\\right)", dist: "2", ptB: "B(-1; 0; 4)", ab: "\\sqrt{17}", aire: "\\sqrt{13}" };
      return [
        {
          q: L(
            `في الفضاء المنسوب إلى معلم متعامد ممنظم $(O; \\vec{i}, \\vec{j}, \\vec{k})$، نعتبر المستوى $(P) : ${E.eqP}$ والنقطة $${E.ptA}$. حدد متجهة منظمية $\\vec{n}$ على $(P)$ وتمثيلاً بارامترياً للمستقيم $(d)$ العمودي على $(P)$ والمار من $A$.`,
            `Dans un repère orthonormé de l'espace $(O; \\vec{i}, \\vec{j}, \\vec{k})$, on considère le plan $(P) : ${E.eqP}$ et le point $${E.ptA}$. Donner un vecteur normal $\\vec{n}$ à $(P)$ et une représentation paramétrique de la droite $(d)$ orthogonale à $(P)$ passant par $A$.`
          ),
          s: L(
            `$${E.vecN}$ منظمية على $(P)$ وموجهة لـ $(d)$، إذن $(d) : ${E.paramD}$ ($t \\in \\mathbb{R}$).`,
            `$${E.vecN}$ est normal à $(P)$, d'où $(d) : ${E.paramD}$ ($t \\in \\mathbb{R}$).`
          ),
          c: [C(0.25, "المتجهة المنظمية", "Vecteur normal"), C(0.5, "التمثيل البارامتري لـ $(d)$", "Représentation paramétrique")],
        },
        {
          q: L(
            `حدد إحداثيات النقطة $H$ المسقط العمودي لـ $A$ على المستوى $(P)$، واستنتج المسافة $d(A, (P))$.`,
            `Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $(P)$, puis en déduire la distance $d(A, (P))$.`
          ),
          s: L(
            `بتعويض تمثيل $(d)$ في معادلة $(P)$ نجد $t = ${E.tH}$ ومنه $${E.ptH}$، والمسافة $AH = d(A, (P)) = ${E.dist}$.`,
            `En injectant dans $(P)$, on obtient $t = ${E.tH}$, soit $${E.ptH}$, et $d(A, (P)) = AH = ${E.dist}$.`
          ),
          c: [C(0.75, "إحداثيات $H$", "Coordonnées de $H$"), C(0.5, "المسافة $AH$", "Distance $AH$")],
        },
        {
          q: L(
            `تحقق أن النقطة $${E.ptB}$ تنتمي إلى المستوى $(P)$، ثم احسب مساحة المثلث $ABH$.`,
            `Vérifier que le point $${E.ptB}$ appartient au plan $(P)$, puis calculer l'aire du triangle $ABH$.`
          ),
          s: L(
            `إحداثيات $B$ تحقق معادلة $(P)$، وبما أن $(AH) \\perp (P)$ فإن المثلث $ABH$ قائم في $H$ مع $AB = ${E.ab}$؛ بفيتاغورس نحسب $BH$ فنجد المساحة $\\mathcal{A}_{ABH} = \\frac{1}{2}AH \\cdot BH = ${E.aire}$.`,
            `Les coordonnées de $B$ vérifient $(P)$. $ABH$ est rectangle en $H$ avec $AB = ${E.ab}$, d'où $BH = \\sqrt{AB^2 - AH^2}$ et $\\mathcal{A}_{ABH} = ${E.aire}$.`
          ),
          c: [C(0.25, "انتماء $B$ إلى $(P)$", "Vérification $B \\in (P)$"), C(0.75, "حساب $BH$ والمساحة", "Pythagore et aire")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_LN",
    match: /^fonction logarithme népérien et croissances comparées$/i,
    build: (v) => {
      const L1 =
        v === 0
          ? { k: 2, minX: 2, minVal: "2 - 2\\ln 2 > 0", tang1: "y = -x + 1", fpp: "\\frac{2}{x^2}" }
          : { k: 3, minX: 3, minVal: "3 - 3\\ln 3 < 0", tang1: "y = -2x + 1", fpp: "\\frac{3}{x^2}" };
      return [
        {
          q: L(
            `نعتبر الدالة $f$ المعرفة على $]0; +\\infty[$ بـ $f(x) = x - ${L1.k}\\ln(x)$. احسب $\\lim_{x \\to 0^+} f(x)$ و $\\lim_{x \\to +\\infty} f(x)$ مع تعليل التزايدات المقارنة.`,
            `Soit $f$ définie sur $]0; +\\infty[$ par $f(x) = x - ${L1.k}\\ln(x)$. Déterminer $\\lim_{x \\to 0^+} f(x)$ et $\\lim_{x \\to +\\infty} f(x)$ en justifiant par croissances comparées.`
          ),
          s: L(
            `$\\lim_{0^+} f(x) = +\\infty$ ($x = 0$ مقارب عمودي)، وبالتعميل $f(x) = x\\left(1 - ${L1.k}\\frac{\\ln x}{x}\\right)$ مع $\\lim_{+\\infty} \\frac{\\ln x}{x} = 0$ نجد $\\lim_{+\\infty} f(x) = +\\infty$.`,
            `$\\lim_{0^+} f = +\\infty$ ($x=0$ asymptote verticale), et $f(x) = x\\left(1 - ${L1.k}\\frac{\\ln x}{x}\\right) \\to +\\infty$ en $+\\infty$ car $\\lim_{+\\infty}\\frac{\\ln x}{x} = 0$.`
          ),
          c: [C(0.5, "النهاية عند $0^+$", "Limite en $0^+$"), C(0.5, "التعميل والتزايدات المقارنة", "Croissances comparées")],
        },
        {
          q: L(
            `احسب $f'(x)$، ضع جدول تغيرات $f$ على $]0; +\\infty[$ وحدد قيمتها الدنيا.`,
            `Calculer $f'(x)$, dresser le tableau de variations de $f$ sur $]0; +\\infty[$ et préciser son minimum.`
          ),
          s: L(
            `$f'(x) = \\frac{x - ${L1.k}}{x}$: الدالة $f$ تناقصية على $]0; ${L1.minX}]$ وتزايدية على $[${L1.minX}; +\\infty[$ وقيمتها الدنيا هي $f(${L1.minX}) = ${L1.minVal}$.`,
            `$f'(x) = \\frac{x - ${L1.k}}{x}$ : $f$ décroît sur $]0; ${L1.minX}]$ et croît sur $[${L1.minX}; +\\infty[$, de minimum $f(${L1.minX}) = ${L1.minVal}$.`
          ),
          c: [C(0.5, "حساب $f'(x)$", "Dérivée $f'(x)$"), C(0.5, "جدول التغيرات والقيمة الدنيا", "Variations et minimum")],
        },
        {
          q: L(
            `ادرس تحدب الدالة $f$ على $]0; +\\infty[$، وحدد معادلة المماس $(T)$ في $x = 1$ واستنتج الوضع النسبي لـ $(C_f)$ و $(T)$.`,
            `Étudier la convexité de $f$ sur $]0; +\\infty[$, déterminer l'équation de la tangente $(T)$ en $x = 1$ et en déduire la position de $(C_f)$ par rapport à $(T)$.`
          ),
          s: L(
            `$f''(x) = ${L1.fpp} > 0$ إذن $f$ محدبة على $]0; +\\infty[$؛ المماس في $1$ هو $(T) : ${L1.tang1}$، وبالتحدب يقع $(C_f)$ فوق $(T)$ على $]0; +\\infty[$.`,
            `$f''(x) = ${L1.fpp} > 0$ donc $f$ est convexe sur $]0; +\\infty[$ ; la tangente en $1$ est $(T) : ${L1.tang1}$ et $(C_f)$ est située au-dessus de $(T)$.`
          ),
          c: [C(0.5, "تحدب الدالة $f$", "Convexité"), C(0.5, "المماس والوضع النسبي", "Tangente et position")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_PRIMITIVES_ODE",
    match: /^primitives, calcul intégral, ipp et équations différentielles$/i,
    build: (v) => {
      const P =
        v === 0
          ? { ode: "y' + 2y = 6", y0: 1, solOde: "f(x) = 3 - 2e^{-2x}", jInt: "\\int_1^e \\frac{\\ln x}{x}\\,dx", jVal: "\\frac{1}{2}", iInt: "\\int_1^e x\\ln(x)\\,dx", iVal: "\\frac{e^2 + 1}{4}" }
          : { ode: "y' + 3y = 12", y0: 2, solOde: "f(x) = 4 - 2e^{-3x}", jInt: "\\int_0^1 \\frac{2x}{x^2 + 1}\\,dx", jVal: "\\ln 2", iInt: "\\int_1^e x^2\\ln(x)\\,dx", iVal: "\\frac{2e^3 + 1}{9}" };
      return [
        {
          q: L(
            `حل على $\\mathbb{R}$ المعادلة التفاضلية $(E) : ${P.ode}$، ثم حدد الحل $f$ الذي يحقق $f(0) = ${P.y0}$.`,
            `Résoudre sur $\\mathbb{R}$ l'équation différentielle $(E) : ${P.ode}$, puis déterminer la solution $f$ vérifiant $f(0) = ${P.y0}$.`
          ),
          s: L(
            `بجمع الحل العام للمعادلة المتجانسة والحل الثابت وتوظيف الشرط البدئي $f(0) = ${P.y0}$ نجد $${P.solOde}$.`,
            `En combinant la solution homogène et la solution constante, la condition $f(0) = ${P.y0}$ donne $${P.solOde}$.`
          ),
          c: [C(0.5, "الحل العام للمعادلة $(E)$", "Solution générale"), C(0.5, "الحل الخاص بالشرط البدئي", "Condition initiale")],
        },
        {
          q: L(
            `باستعمال دالة أصلية مباشرة، احسب التكامل : $J = ${P.jInt}$.`,
            `À l'aide d'une primitive directe, calculer l'intégrale : $J = ${P.jInt}$.`
          ),
          s: L(
            `بالتعرف على الصيغة الاشتقاقية المألوفة نحصل على $J = ${P.jVal}$.`,
            `Par reconnaissance de la forme dérivée usuelle, on obtient $J = ${P.jVal}$.`
          ),
          c: [C(0.5, "تحديد الدالة الأصلية", "Primitive"), C(0.5, "حساب $J$", "Valeur de $J$")],
        },
        {
          q: L(
            `باستعمال المكاملة بالأجزاء (IPP)، احسب التكامل : $I = ${P.iInt}$.`,
            `À l'aide d'une intégration par parties (IPP), calculer l'intégrale : $I = ${P.iInt}$.`
          ),
          s: L(
            `بوضع $u(x) = \\ln x$ واشتقاقه ومكاملة القوة $x^k$ نحصل على $I = ${P.iVal}$.`,
            `En posant $u(x) = \\ln x$, la formule d'intégration par parties donne $I = ${P.iVal}$.`
          ),
          c: [C(0.5, "وضع عناصر المكاملة بالأجزاء", "Mise en place de l'IPP"), C(0.75, "النتيجة المضبوطة", "Calcul exact")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_BINOMIALE_LGN",
    match: /^loi binomiale, schéma de bernoulli et loi des grands nombres$/i,
    build: (v) => {
      const B =
        v === 0
          ? { n: 10, kCh: 4, p: "0{,}25", q: "0{,}75", esp: "2{,}5", varV: "1{,}875", pGe1: "1 - (0{,}75)^{10} \\approx 0{,}9437", eps: "0{,}5", nMin: 150 }
          : { n: 8, kCh: 5, p: "0{,}20", q: "0{,}80", esp: "1{,}6", varV: "1{,}28", pGe1: "1 - (0{,}80)^8 \\approx 0{,}8322", eps: "0{,}4", nMin: 160 };
      return [
        {
          q: L(
            `يتضمن استبيان $${B.n}$ أسئلة مستقلة، لكل سؤال $${B.kCh}$ اختيارات أحدها فقط صحيح. يجيب مترشح عشوائياً، وليكن $X$ عدد إجاباته الصحيحة. حدد قانون $X$ واحسب $E(X)$ و $V(X)$.`,
            `Un QCM comporte $${B.n}$ questions indépendantes à $${B.kCh}$ choix dont un seul est exact. Un candidat répond au hasard ; soit $X$ le nombre de bonnes réponses. Préciser la loi de $X$, puis calculer $E(X)$ et $V(X)$.`
          ),
          s: L(
            `تكرار $${B.n}$ اختبارات برنولي مستقلة ومماثلة بمعلمة $p = ${B.p}$ يعطي $X \\sim \\mathcal{B}(${B.n}; ${B.p})$، مع $E(X) = ${B.esp}$ و $V(X) = ${B.varV}$.`,
            `Répétition de $${B.n}$ épreuves de Bernoulli indépendantes : $X \\sim \\mathcal{B}(${B.n}; ${B.p})$, $E(X) = ${B.esp}$ et $V(X) = ${B.varV}$.`
          ),
          c: [C(0.5, "تعليل القانون الحداني", "Justification de la loi"), C(0.5, "الأمل والمغايرة", "$E(X)$ et $V(X)$")],
        },
        {
          q: L(
            `احسب $P(X = 0)$ ثم استنتج احتمال الحصول على إجابة صحيحة واحدة على الأقل $P(X \\ge 1)$.`,
            `Calculer $P(X = 0)$ puis en déduire la probabilité d'obtenir au moins une bonne réponse $P(X \\ge 1)$.`
          ),
          s: L(
            `$P(X = 0) = (${B.q})^{${B.n}}$ ومنه $P(X \\ge 1) = 1 - P(X = 0) = ${B.pGe1}$.`,
            `$P(X = 0) = (${B.q})^{${B.n}}$, d'où $P(X \\ge 1) = ${B.pGe1}$.`
          ),
          c: [C(0.5, "حساب $P(X=0)$", "Calcul de $P(X=0)$"), C(0.5, "استنتاج $P(X\\ge 1)$", "Calcul de $P(X\\ge 1)$")],
        },
        {
          q: L(
            `ليكن $M_N$ المعدل لعينة من $N$ متغير مستقل له نفس قانون $X$. باستعمال متفاوتة بينايمي-تشيبيشيف، حدد عدداً صحيحاً $N$ يضمن $P(|M_N - ${B.esp}| \\ge ${B.eps}) \\le 0{,}05$.`,
            `Soit $M_N$ la moyenne empirique de $N$ variables indépendantes de même loi que $X$. Par l'inégalité de Bienaymé-Tchebychev, déterminer un entier $N$ tel que $P(|M_N - ${B.esp}| \\ge ${B.eps}) \\le 0{,}05$.`
          ),
          s: L(
            `لدينا $V(M_N) = \\frac{${B.varV}}{N}$، ومتفاوتة تشيبيشيف تعطي $P(|M_N - ${B.esp}| \\ge ${B.eps}) \\le \\frac{${B.varV}}{(${B.eps})^2 N} \\le 0{,}05 \\iff N \\ge ${B.nMin}$.`,
            `$V(M_N) = \\frac{${B.varV}}{N}$ et Bienaymé-Tchebychev donne $\\frac{${B.varV}}{(${B.eps})^2 N} \\le 0{,}05 \\iff N \\ge ${B.nMin}$.`
          ),
          c: [C(0.5, "تطبيق متفاوتة تشيبيشيف", "Bienaymé-Tchebychev"), C(0.5, "استنتاج $N \\ge ${B.nMin}$", "Seuil $N$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_INTEGRAL_AVANCE",
    match: /^calcul intégral avancé et valeur moyenne$/i,
    build: (v) => {
      const I =
        v === 0
          ? { fExpr: "xe^{-x}", prim: "-(x + 1)e^{-x}", iVal: "1 - 3e^{-2}", muVal: "\\frac{1 - 3e^{-2}}{2}", seqInt: "I_n = \\int_0^1 x^n e^{-x}\\,dx" }
          : { fExpr: "(x + 1)e^{-x}", prim: "-(x + 2)e^{-x}", iVal: "2 - 4e^{-2}", muVal: "1 - 2e^{-2}", seqInt: "I_n = \\int_0^1 \\frac{x^n}{1 + x}\\,dx" };
      return [
        {
          q: L(
            `نعتبر الدالة $f(x) = ${I.fExpr}$ على $[0; 2]$. باستعمال المكاملة بالأجزاء، احسب التكامل $I = \\int_0^2 f(x)\\,dx$.`,
            `Soit $f(x) = ${I.fExpr}$ sur $[0; 2]$. À l'aide d'une intégration par parties, calculer $I = \\int_0^2 f(x)\\,dx$.`
          ),
          s: L(
            `بالمكاملة بالأجزاء نجد الدالة الأصلية $F(x) = ${I.prim}$، ومنه $I = F(2) - F(0) = ${I.iVal}$.`,
            `Par IPP, une primitive est $F(x) = ${I.prim}$, d'où $I = F(2) - F(0) = ${I.iVal}$.`
          ),
          c: [C(0.75, "المكاملة بالأجزاء", "IPP"), C(0.25, "القيمة المضبوطة لـ $I$", "Valeur de $I$")],
        },
        {
          q: L(
            `استنتج القيمة المتوسطة $\\mu$ للدالة $f$ على المجال $[0; 2]$.`,
            `En déduire la valeur moyenne $\\mu$ de la fonction $f$ sur l'intervalle $[0; 2]$.`
          ),
          s: L(
            `$\\mu = \\frac{1}{2 - 0} \\int_0^2 f(x)\\,dx = ${I.muVal}$.`,
            `$\\mu = \\frac{1}{2 - 0} \\int_0^2 f(x)\\,dx = ${I.muVal}$.`
          ),
          c: [C(0.5, "صيغة القيمة المتوسطة والنتيجة", "Formule et calcul de $\\mu$")],
        },
        {
          q: L(
            `نضع لكل $n \\in \\mathbb{N}^*$ : $${I.seqInt}$. بين أن $0 \\le I_n \\le \\frac{1}{n + 1}$ واستنتج $\\lim_{n \\to +\\infty} I_n$.`,
            `Pour tout $n \\in \\mathbb{N}^*$, on pose $${I.seqInt}$. Montrer que $0 \\le I_n \\le \\frac{1}{n + 1}$ et en déduire $\\lim_{n \\to +\\infty} I_n$.`
          ),
          s: L(
            `على $[0; 1]$ المكامل موجب وأصغر من أو يساوي $x^n$، وبالمكاملة (خطية وترتيب التكامل) نجد $0 \\le I_n \\le \\int_0^1 x^n\\,dx = \\frac{1}{n + 1}$؛ وبمبرهنة الدركيين $\\lim_{n \\to +\\infty} I_n = 0$.`,
            `Sur $[0; 1]$, l'intégrande est compris entre $0$ et $x^n$ ; par positivité et croissance de l'intégrale, $0 \\le I_n \\le \\frac{1}{n + 1}$, donc $\\lim_{n \\to +\\infty} I_n = 0$ par encadrement.`
          ),
          c: [C(0.75, "تأطير المكامل والتكامل", "Encadrement de $I_n$"), C(0.25, "النهاية بمبرهنة الدركيين", "Théorème des gendarmes")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_BAC_BLANC_1",
    match: /^baccalauréat blanc n°1/i,
    build: (v) => {
      const B =
        v === 0
          ? { pA: "0{,}6", pAB: "0{,}8", pAbB: "0{,}3", pB: "0{,}60", u0: 2, q: "\\frac{1}{2}", b: 3, lim: 6, v0: -4, eqP: "2x - y + 2z - 5 = 0", ptA: "A(1; 3; -2)", dist: "\\frac{10}{3}", kLn: 2, intVal: "\\frac{3}{2} - 2\\ln 2" }
          : { pA: "0{,}5", pAB: "0{,}7", pAbB: "0{,}2", pB: "0{,}45", u0: 1, q: "\\frac{1}{3}", b: 4, lim: 6, v0: -5, eqP: "x + 2y - 2z + 9 = 0", ptA: "A(3; 1; 4)", dist: "2", kLn: 3, intVal: "\\frac{3}{2} - 3\\ln 2" };
      return [
        {
          q: L(
            `التمرين 1 (احتمالات) : لتكن $P(A) = ${B.pA}$ و $P_A(B) = ${B.pAB}$ و $P_{\\overline{A}}(B) = ${B.pAbB}$. احسب $P(B)$ ثم $P_B(A)$، وإذا كررنا التجربة $5$ مرات مستقلة فحدد قانون عدد مرات تحقق $B$.`,
            `Exercice 1 (Probabilités) : On donne $P(A) = ${B.pA}$, $P_A(B) = ${B.pAB}$ et $P_{\\overline{A}}(B) = ${B.pAbB}$. Calculer $P(B)$, $P_B(A)$, et donner la loi du nombre de réalisations de $B$ sur $5$ répétitions indépendantes.`
          ),
          s: L(
            `بالاحتمالات الكلية $P(B) = ${B.pB}$، و $P_B(A) = \\frac{P(A \\cap B)}{P(B)}$، وعدد مرات تحقق $B$ يتبع $\\mathcal{B}(5; ${B.pB})$.`,
            `$P(B) = ${B.pB}$ par probabilités totales, $P_B(A) = \\frac{P(A)P_A(B)}{P(B)}$, et le nombre de succès suit $\\mathcal{B}(5; ${B.pB})$.`
          ),
          c: [C(0.75, "حساب $P(B)$ و $P_B(A)$", "$P(B)$ et $P_B(A)$"), C(0.5, "القانون الحداني", "Loi binomiale")],
        },
        {
          q: L(
            `التمرين 2 (متتاليات) : نعتبر $u_0 = ${B.u0}$ و $u_{n+1} = ${B.q}u_n + ${B.b}$. بين بالترجع أن $u_n < ${B.lim}$، وادرس هندسية $v_n = u_n - ${B.lim}$ لاستنتاج $u_n$ ونهايتها.`,
            `Exercice 2 (Suites) : Soit $u_0 = ${B.u0}$ et $u_{n+1} = ${B.q}u_n + ${B.b}$. Montrer par récurrence que $u_n < ${B.lim}$, étudier $v_n = u_n - ${B.lim}$ et en déduire $u_n$ ainsi que $\\lim_{n \\to +\\infty} u_n$.`
          ),
          s: L(
            `بالترجع $u_n < ${B.lim}$، و $(v_n)$ هندسية أساسها $${B.q}$ وحدها الأول $v_0 = ${B.v0}$؛ إذن $u_n = ${B.lim} + (${B.v0})\\left(${B.q}\\right)^n \\to ${B.lim}$.`,
            `$u_n < ${B.lim}$ par récurrence, $(v_n)$ est géométrique de raison $${B.q}$ ($v_0 = ${B.v0}$), d'où $u_n = ${B.lim} + (${B.v0})\\left(${B.q}\\right)^n$ et $\\lim u_n = ${B.lim}$.`
          ),
          c: [C(0.5, "الترجع", "Récurrence"), C(0.75, "المتتالية المساعدة والنهاية", "Suite géométrique et limite")],
        },
        {
          q: L(
            `التمرين 3 (فضاء) : نعتبر المستوى $(P) : ${B.eqP}$ والنقطة $${B.ptA}$. حدد تمثيلاً بارامترياً للمستقيم العمودي على $(P)$ المار من $A$ واحسب المسافة $d(A, (P))$.`,
            `Exercice 3 (Espace) : On donne le plan $(P) : ${B.eqP}$ et le point $${B.ptA}$. Déterminer la droite orthogonale à $(P)$ passant par $A$ et calculer la distance $d(A, (P))$.`
          ),
          s: L(
            `نستخرج المتجهة المنظمية $\\vec{n}$ من معادلة $(P)$ لتوجيه المستقيم، وتقاطعه مع $(P)$ يعطي المسقط $H$ والمسافة $d(A, (P)) = ${B.dist}$.`,
            `Le vecteur normal dirige la droite orthogonale passant par $A$, et son intersection avec $(P)$ donne $d(A, (P)) = ${B.dist}$.`
          ),
          c: [C(0.5, "تمثيل المستقيم العمودي", "Droite orthogonale"), C(0.75, "حساب المسافة", "Distance au plan")],
        },
        {
          q: L(
            `التمرين 4 (تحليل وتكامل) : ادرس تغيرات $f(x) = x - ${B.kLn}\\ln(x)$ على $]0; +\\infty[$، وبملاحظة أن $x \\mapsto x\\ln x - x$ أصلية لـ $\\ln$ احسب $\\int_1^2 f(x)\\,dx$.`,
            `Exercice 4 (Analyse) : Étudier les variations de $f(x) = x - ${B.kLn}\\ln(x)$ sur $]0; +\\infty[$, puis en vérifiant que $x \\mapsto x\\ln x - x$ est une primitive de $\\ln$, calculer $\\int_1^2 f(x)\\,dx$.`
          ),
          s: L(
            `$f'(x) = \\frac{x - ${B.kLn}}{x}$ (تناقصية ثم تزايدية)، وبالمكاملة $\\int_1^2 f(x)\\,dx = \\left[\\frac{x^2}{2} - ${B.kLn}(x\\ln x - x)\\right]_1^2 = ${B.intVal}$.`,
            `$f'(x) = \\frac{x - ${B.kLn}}{x}$, et $\\int_1^2 f(x)\\,dx = \\left[\\frac{x^2}{2} - ${B.kLn}(x\\ln x - x)\\right]_1^2 = ${B.intVal}$.`
          ),
          c: [C(0.5, "دراسة التغيرات", "Variations"), C(0.75, "حساب التكامل", "Calcul de l'intégrale")],
        },
      ];
    },
  },
  {
    id: "AEFE_TSPE_BAC_BLANC_2",
    match: /^baccalauréat blanc n°2/i,
    build: (v) => {
      const B =
        v === 0
          ? { ode: "y' + y = 2e^x", y0: 3, solOde: "y(x) = e^x + 2e^{-x}", aCube: 1, fExpr: "(x + 1)e^{-x}", fpExpr: "-xe^{-x}", intTvi: "[1; 2]", kTvi: "0{,}6" }
          : { ode: "y' + 2y = 3e^x", y0: 4, solOde: "y(x) = e^x + 3e^{-2x}", aCube: 2, fExpr: "(x + 2)e^{-x}", fpExpr: "-(x + 1)e^{-x}", intTvi: "[0; 2]", kTvi: "1" };
      return [
        {
          q: L(
            `التمرين 1 (أسئلة مستقلة معللة) : احسب $\\lim_{x \\to +\\infty} \\frac{\\ln(x^2 + 1)}{x}$، وحدد تقعر الدالة $g(x) = e^{2x} - x^2$ على $\\mathbb{R}$.`,
            `Exercice 1 (Questions indépendantes justifiées) : Calculer $\\lim_{x \\to +\\infty} \\frac{\\ln(x^2 + 1)}{x}$ et étudier la convexité sur $\\mathbb{R}$ de $g(x) = e^{2x} - x^2$.`
          ),
          s: L(
            `بالتعميل بـ $x^2$ داخل $\\ln$ والتزايدات المقارنة نجد النهاية $0$. ولدينا $g''(x) = 4e^{2x} - 2$: الدالة محدبة على $\\left[-\\frac{\\ln 2}{2}; +\\infty\\right[$ ومقعرة قبله.`,
            `$\\frac{2\\ln x + \\ln(1 + x^{-2})}{x} \\to 0$ en $+\\infty$. $g''(x) = 4e^{2x} - 2$ change de signe en $-\\frac{\\ln 2}{2}$ (point d'inflexion).`
          ),
          c: [C(0.5, "حساب النهاية", "Limite"), C(0.75, "دراسة التحدب ونقطة الانعطاف", "Convexité")],
        },
        {
          q: L(
            `التمرين 2 (معادلة تفاضلية) : تحقق أن $x \\mapsto e^x$ حل خاص للمعادلة $(E) : ${B.ode}$، ثم استنتج الحل $y$ الذي يحقق $y(0) = ${B.y0}$.`,
            `Exercice 2 (Équation différentielle) : Vérifier que $x \\mapsto e^x$ est solution particulière de $(E) : ${B.ode}$, puis déterminer l'unique solution $y$ vérifiant $y(0) = ${B.y0}$.`
          ),
          s: L(
            `بالتعويض نتحقق من الحل الخاص $e^x$، وبإضافة حل المعادلة المتجانسة وتطبيق $y(0) = ${B.y0}$ نجد $${B.solOde}$.`,
            `En ajoutant la solution générale de l'équation homogène à $e^x$, la condition $y(0) = ${B.y0}$ donne $${B.solOde}$.`
          ),
          c: [C(0.5, "التحقق من الحل الخاص", "Solution particulière"), C(0.75, "الحل الموافق لـ $y(0)$", "Solution complète")],
        },
        {
          q: L(
            `التمرين 3 (هندسة فضائية) : في مكعب $ABCDEFGH$ طول حرفه $${B.aCube}$ ومنسوب إلى المعلم $(A; \\frac{1}{${B.aCube}}\\overrightarrow{AB}, \\frac{1}{${B.aCube}}\\overrightarrow{AD}, \\frac{1}{${B.aCube}}\\overrightarrow{AE})$، بين أن القطر $(AG)$ عمودي على المستوى $(BDE)$.`,
            `Exercice 3 (Géométrie 3D) : Dans un cube $ABCDEFGH$ d'arête $${B.aCube}$ rapporté au repère orthonormé d'origine $A$, démontrer que la grande diagonale $(AG)$ est orthogonale au plan $(BDE)$.`
          ),
          s: L(
            `إحداثيات $\\overrightarrow{AG}(${B.aCube}; ${B.aCube}; ${B.aCube})$ و $\\overrightarrow{BD}(-${B.aCube}; ${B.aCube}; 0)$ و $\\overrightarrow{BE}(-${B.aCube}; 0; ${B.aCube})$؛ الجداءان السلميان منعدمان والمستقيمان متقاطعان في $B$، إذن $(AG) \\perp (BDE)$.`,
            `$\\overrightarrow{AG} \\cdot \\overrightarrow{BD} = 0$ et $\\overrightarrow{AG} \\cdot \\overrightarrow{BE} = 0$ pour deux droites sécantes de $(BDE)$, donc $(AG) \\perp (BDE)$.`
          ),
          c: [C(0.5, "إحداثيات المتجهات", "Coordonnées"), C(0.75, "تعامد $(AG)$ مع متجهتين غير مرتبطتين", "Orthogonalité droite-plan")],
        },
        {
          q: L(
            `التمرين 4 (دالة أسية و TVI) : نعتبر $f(x) = ${B.fExpr}$ على $\\mathbb{R}$. بين أن $f'(x) = ${B.fpExpr}$، ضع جدول تغيرات $f$ وبين أن $f(x) = ${B.kTvi}$ تقبل حلاً وحيداً في $${B.intTvi}$.`,
            `Exercice 4 (Exponentielle & TVI) : Soit $f(x) = ${B.fExpr}$ sur $\\mathbb{R}$. Montrer que $f'(x) = ${B.fpExpr}$, dresser le tableau de variations de $f$ et justifier l'existence d'une unique solution à $f(x) = ${B.kTvi}$ sur $${B.intTvi}$.`
          ),
          s: L(
            `$f'(x) = ${B.fpExpr}$؛ الدالة متصلة وتناقصية قطعا على $${B.intTvi}$ والعدد $${B.kTvi}$ محصور قطعا بين صورتي طرفي المجال، إذن الحل وحيد بمبرهنة القيم الوسيطية.`,
            `$f'(x) = ${B.fpExpr}$ : sur $${B.intTvi}$, $f$ est continue et strictement décroissante et $${B.kTvi}$ est compris entre les images des bornes, d'où l'unicité par le TVI.`
          ),
          c: [C(0.5, "المشتقة والتغيرات", "Dérivée et variations"), C(0.75, "تطبيق مبرهنة القيم الوسيطية", "Application du TVI")],
        },
      ];
    },
  },

  // =========================================================================
  // TERM_EXP_FR (Terminale Mathématiques Expertes — 9 chapitres)
  // =========================================================================
  {
    id: "AEFE_TEXP_COMPLEXES_RACINES",
    match: /^nombres complexes : trigonométrie, exponentielle et racines n-ièmes$/i,
    build: (v) => {
      if (v === 0) {
        return [
          {
            q: L(
              `اكتب العددين $z_1 = 1 + i\\sqrt{3}$ و $z_2 = 1 - i$ على الشكل الأسي، ثم احسب $(z_1)^6$.`,
              `Écrire sous forme exponentielle $z_1 = 1 + i\\sqrt{3}$ et $z_2 = 1 - i$, puis calculer $(z_1)^6$.`
            ),
            s: L(
              `$z_1 = 2e^{i\\pi/3}$ و $z_2 = \\sqrt{2}e^{-i\\pi/4}$، وبصيغة موافر $(z_1)^6 = 2^6 e^{i2\\pi} = 64$.`,
              `$z_1 = 2e^{i\\pi/3}$ et $z_2 = \\sqrt{2}e^{-i\\pi/4}$ ; par Moivre, $(z_1)^6 = 2^6 e^{i2\\pi} = 64$.`
            ),
            c: [C(0.5, "الشكلان الأسيان", "Formes exponentielles"), C(0.5, "حساب $(z_1)^6$", "Formule de Moivre")],
          },
          {
            q: L(
              `حدد الجذور الخماسية للوحدة $\\mathbb{U}_5$ في $\\mathbb{C}$ وبين أن مجموعها منعدم.`,
              `Déterminer les racines cinquièmes de l'unité $\\mathbb{U}_5$ dans $\\mathbb{C}$ et démontrer que leur somme est nulle.`
            ),
            s: L(
              `$\\mathbb{U}_5 = \\left\\{e^{i\\frac{2k\\pi}{5}} \\mid k \\in \\{0, 1, 2, 3, 4\\}\\right\\}$. بوضع $\\omega = e^{i2\\pi/5} \\neq 1$ نجد $1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = \\frac{1 - \\omega^5}{1 - \\omega} = 0$.`,
              `$\\mathbb{U}_5 = \\left\\{e^{i\\frac{2k\\pi}{5}},\\; 0 \\le k \\le 4\\right\\}$. Pour $\\omega = e^{i2\\pi/5} \\neq 1$, la somme géométrique vaut $\\frac{1 - \\omega^5}{1 - \\omega} = 0$.`
            ),
            c: [C(0.5, "تحديد عناصر $\\mathbb{U}_5$", "Racines cinquièmes"), C(0.5, "انعدام المجموع", "Somme nulle")],
          },
          {
            q: L(
              `استنتج أن $X = \\cos\\left(\\frac{2\\pi}{5}\\right)$ يحقق المعادلة $4X^2 + 2X - 1 = 0$ وحدد القيمة المضبوطة لـ $\\cos\\left(\\frac{2\\pi}{5}\\right)$.`,
              `En déduire que $X = \\cos\\left(\\frac{2\\pi}{5}\\right)$ est solution de $4X^2 + 2X - 1 = 0$ et déterminer la valeur exacte de $\\cos\\left(\\frac{2\\pi}{5}\\right)$.`
            ),
            s: L(
              `بأخذ الجزء الحقيقي : $1 + 2\\cos\\frac{2\\pi}{5} + 2\\cos\\frac{4\\pi}{5} = 1 + 2X + 2(2X^2 - 1) = 4X^2 + 2X - 1 = 0$، وبما أن $X > 0$ فإن $\\cos\\left(\\frac{2\\pi}{5}\\right) = \\frac{\\sqrt{5} - 1}{4}$.`,
              `Partie réelle : $1 + 2X + 2(2X^2 - 1) = 4X^2 + 2X - 1 = 0$ ; comme $X > 0$, $\\cos\\left(\\frac{2\\pi}{5}\\right) = \\frac{\\sqrt{5} - 1}{4}$.`
            ),
            c: [C(0.75, "استخراج المعادلة $4X^2+2X-1=0$", "Équation en $X$"), C(0.5, "القيمة الموجبة", "Valeur exacte")],
          },
        ];
      }
      return [
        {
          q: L(
            `اكتب العددين $z_1 = \\sqrt{3} + i$ و $z_2 = -1 + i$ على الشكل الأسي، ثم احسب $(z_1)^{12}$.`,
            `Écrire sous forme exponentielle $z_1 = \\sqrt{3} + i$ et $z_2 = -1 + i$, puis calculer $(z_1)^{12}$.`
          ),
          s: L(
            `$z_1 = 2e^{i\\pi/6}$ و $z_2 = \\sqrt{2}e^{i3\\pi/4}$، ومنه $(z_1)^{12} = 2^{12} e^{i2\\pi} = 4\\,096$.`,
            `$z_1 = 2e^{i\\pi/6}$ et $z_2 = \\sqrt{2}e^{i3\\pi/4}$, d'où $(z_1)^{12} = 4\\,096$.`
          ),
          c: [C(0.5, "الشكلان الأسيان", "Formes exponentielles"), C(0.5, "حساب $(z_1)^{12}$", "Calcul de $(z_1)^{12}$")],
        },
        {
          q: L(
            `حدد الجذور التكعيبية للوحدة $\\mathbb{U}_3 = \\{1, j, j^2\\}$ على الشكلين الأسي والجبري وتحقق أن $1 + j + j^2 = 0$.`,
            `Déterminer les racines cubiques de l'unité $\\mathbb{U}_3 = \\{1, j, j^2\\}$ sous formes exponentielle et algébrique, et vérifier que $1 + j + j^2 = 0$.`
          ),
          s: L(
            `$j = e^{i2\\pi/3} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ و $j^2 = \\bar{j} = -\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}$، ومجموعها $1 - \\frac{1}{2} - \\frac{1}{2} = 0$.`,
            `$j = e^{i2\\pi/3} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ et $j^2 = \\bar{j}$, dont la somme avec $1$ vaut bien $0$.`
          ),
          c: [C(0.75, "الجذور التكعيبية جبرياً وأسياً", "Racines cubiques"), C(0.25, "التحقق من المجموع", "Somme nulle")],
        },
        {
          q: L(
            `باستعمال صيغتي أولير، خطط التعبير $\\cos^3(x)$ لكل $x \\in \\mathbb{R}$.`,
            `À l'aide des formules d'Euler, linéariser $\\cos^3(x)$ pour tout réel $x$.`
          ),
          s: L(
            `$\\cos^3 x = \\left(\\frac{e^{ix} + e^{-ix}}{2}\\right)^3 = \\frac{1}{8}(e^{i3x} + e^{-i3x} + 3(e^{ix} + e^{-ix})) = \\frac{1}{4}\\cos(3x) + \\frac{3}{4}\\cos(x)$.`,
            `Par la formule d'Euler, $\\cos^3 x = \\frac{1}{8}\\left((e^{i3x} + e^{-i3x}) + 3(e^{ix} + e^{-ix})\\right) = \\frac{1}{4}\\cos(3x) + \\frac{3}{4}\\cos(x)$.`
          ),
          c: [C(0.75, "نشر صيغة أولير", "Formule d'Euler"), C(0.5, "الصيغة المخططة", "Expression linéarisée")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_ARITH_CONGRUENCES",
    match: /^arithmétique : divisibilité, division euclidienne et congruences$/i,
    build: (v) => {
      const A =
        v === 0
          ? { powDiv: "3^{2n} - 1", modDiv: 8, baseP: 2, per: 3, restes: "1, 2, 4", expBig: 2026, rBig: 2, eqCong: "3x \\equiv 5 \\pmod{7}", solCong: "x \\equiv 4 \\pmod{7}" }
          : { powDiv: "5^{2n} - 1", modDiv: 24, baseP: 3, per: 6, restes: "1, 3, 2, 6, 4, 5", expBig: 2026, rBig: 4, eqCong: "4x \\equiv 3 \\pmod{9}", solCong: "x \\equiv 3 \\pmod{9}" };
      return [
        {
          q: L(
            `باستعمال الموافقات، بين أنه لكل عدد صحيح طبيعي $n$، العدد $${A.powDiv}$ يقبل القسمة على $${A.modDiv}$.`,
            `À l'aide des congruences, démontrer que pour tout entier naturel $n$, $${A.powDiv}$ est divisible par $${A.modDiv}$.`
          ),
          s: L(
            `الأساس المربع يوافق $1$ بترديد $${A.modDiv}$، إذن قواه توافق $1^n = 1$ ومنه $${A.powDiv} \\equiv 0 \\pmod{${A.modDiv}}$.`,
            `Le carré de la base est congru à $1$ modulo $${A.modDiv}$, donc sa puissance $n$-ième aussi, d'où $${A.powDiv} \\equiv 0 \\pmod{${A.modDiv}}$.`
          ),
          c: [C(0.5, "موافقة المربع لـ $1$", "Congruence de base"), C(0.5, "الرفع إلى القوة $n$", "Puissance $n$")],
        },
        {
          q: L(
            `ادرس حسب قيم $n \\in \\mathbb{N}$ بواقي القسمة الإقليدية للعدد $${A.baseP}^n$ على $7$، ثم استنتج باقي قسمة $${A.baseP}^{${A.expBig}}$ على $7$.`,
            `Étudier suivant $n \\in \\mathbb{N}$ les restes de la division euclidienne de $${A.baseP}^n$ par $7$, puis en déduire le reste de $${A.baseP}^{${A.expBig}}$ par $7$.`
          ),
          s: L(
            `البواقي دورية دورها $${A.per}$ وهي على التوالي ($${A.restes}$)، وبقسمة $${A.expBig}$ على $${A.per}$ نستنتج أن الباقي هو $${A.rBig}$.`,
            `Les restes sont périodiques de période $${A.per}$ ($${A.restes}$) ; la division euclidienne de $${A.expBig}$ par $${A.per}$ donne le reste $${A.rBig}$.`
          ),
          c: [C(0.75, "جدول الدورية بترديد $7$", "Périodicité des restes"), C(0.5, "باقي القوة $2026$", "Reste pour $2026$")],
        },
        {
          q: L(
            `حل في $\\mathbb{Z}$ معادلة الموافقة : $${A.eqCong}$.`,
            `Résoudre dans $\\mathbb{Z}$ la congruence : $${A.eqCong}$.`
          ),
          s: L(
            `بالضرب في المقلوب بترديد المعامل نجد مجموعة الحلول : $${A.solCong}$.`,
            `En multipliant par l'inverse modulaire, l'ensemble des solutions est caractérisé par $${A.solCong}$.`
          ),
          c: [C(0.5, "إيجاد المقلوب بترديد المعامل", "Inverse modulaire"), C(0.5, "مجموعة الحلول", "Solutions dans $\\mathbb{Z}$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_BEZOUT_GAUSS",
    match: /^arithmétique avancée : théorèmes de bézout, gauss et équations diophantiennes$/i,
    build: (v) => {
      const D =
        v === 0
          ? { a: 17, b: 11, x0: 2, y0: 3, solGen: "(2 + 11k;\\; 3 + 17k),\\; k \\in \\mathbb{Z}", pFerm: 11, baseF: 5, expF: 100, resF: 1 }
          : { a: 19, b: 13, x0: -2, y0: -3, solGen: "(-2 + 13k;\\; -3 + 19k),\\; k \\in \\mathbb{Z}", pFerm: 13, baseF: 7, expF: 121, resF: 7 };
      return [
        {
          q: L(
            `نعتبر في $\\mathbb{Z}^2$ المعادلة الديوفانتية $(E) : ${D.a}x - ${D.b}y = 1$. برر وجود حلول للمعادلة $(E)$ وحدد حلاً خاصاً $(x_0; y_0)$.`,
            `On considère dans $\\mathbb{Z}^2$ l'équation diophantienne $(E) : ${D.a}x - ${D.b}y = 1$. Justifier l'existence de solutions et déterminer une solution particulière $(x_0; y_0)$.`
          ),
          s: L(
            `$\\mathrm{PGCD}(${D.a}, ${D.b}) = 1$ إذن بمبرهنة بوزو تقبل $(E)$ حلولاً في $\\mathbb{Z}^2$، وخوارزمية إقليدس تعطي الحل الخاص $(x_0; y_0) = (${D.x0}; ${D.y0})$.`,
            `$\\mathrm{PGCD}(${D.a}, ${D.b}) = 1$, donc $(E)$ admet des solutions d'après Bézout ; l'algorithme d'Euclide fournit $(x_0; y_0) = (${D.x0}; ${D.y0})$.`
          ),
          c: [C(0.5, "شرط بوزو", "Théorème de Bézout"), C(0.5, "الحل الخاص", "Solution particulière")],
        },
        {
          q: L(
            `باستعمال مبرهنة غوص، حل في $\\mathbb{Z}^2$ المعادلة $(E)$.`,
            `À l'aide du théorème de Gauss, résoudre complètement $(E)$ dans $\\mathbb{Z}^2$.`
          ),
          s: L(
            `بطرح المتساوية الخاصة نحصل على $${D.a}(x - x_0) = ${D.b}(y - y_0)$، وبما أن $${D.a} \\wedge ${D.b} = 1$ فبمبرهنة غوص $S = \\{${D.solGen}\\}$.`,
            `Par soustraction, $${D.a}(x - x_0) = ${D.b}(y - y_0)$ ; comme $${D.a} \\wedge ${D.b} = 1$, le théorème de Gauss et la réciproque donnent $S = \\{${D.solGen}\\}$.`
          ),
          c: [C(0.75, "تطبيق مبرهنة غوص", "Théorème de Gauss"), C(0.5, "التحقق العكسي ومجموعة الحلول", "Réciproque et ensemble $S$")],
        },
        {
          q: L(
            `بتطبيق مبرهنة فيرما الصغرى، حدد باقي القسمة الإقليدية للعدد $${D.baseF}^{${D.expF}}$ على العدد الأولي $${D.pFerm}$.`,
            `En appliquant le petit théorème de Fermat, déterminer le reste de la division euclidienne de $${D.baseF}^{${D.expF}}$ par $${D.pFerm}$.`
          ),
          s: L(
            `بمبرهنة فيرما الصغرى $${D.baseF}^{${D.pFerm - 1}} \\equiv 1 \\pmod{${D.pFerm}}$، ومنه نستنتج الباقي $${D.resF}$.`,
            `Par Fermat, $${D.baseF}^{${D.pFerm - 1}} \\equiv 1 \\pmod{${D.pFerm}}$, ce qui donne un reste égal à $${D.resF}$.`
          ),
          c: [C(0.5, "مبرهنة فيرما الصغرى", "Petit théorème de Fermat"), C(0.25, "استنتاج الباقي", "Reste final")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_MATRICES",
    match: /^matrices et calcul matriciel$/i,
    build: (v) => {
      const M =
        v === 0
          ? { matA: "\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}", matA2: "\\begin{pmatrix} 4 & 5 \\\\ 0 & 9 \\end{pmatrix}", matAn: "\\begin{pmatrix} 2^n & 3^n - 2^n \\\\ 0 & 3^n \\end{pmatrix}", det: 6, invA: "\\frac{1}{6}\\begin{pmatrix} 3 & -1 \\\\ 0 & 2 \\end{pmatrix}", sys: "\\begin{cases} 2x + y = 8 \\\\ 3y = 6 \\end{cases}", solSys: "(3; 2)" }
          : { matA: "\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}", matA2: "\\begin{pmatrix} 1 & 8 \\\\ 0 & 9 \\end{pmatrix}", matAn: "\\begin{pmatrix} 1 & 3^n - 1 \\\\ 0 & 3^n \\end{pmatrix}", det: 3, invA: "\\frac{1}{3}\\begin{pmatrix} 3 & -2 \\\\ 0 & 1 \\end{pmatrix}", sys: "\\begin{cases} x + 2y = 9 \\\\ 3y = 6 \\end{cases}", solSys: "(5; 2)" };
      return [
        {
          q: L(
            `نعتبر المصفوفة $A = ${M.matA}$. احسب $A^2$، ثم برهن بالترجع أنه لكل $n \\in \\mathbb{N}$ لدينا $A^n = ${M.matAn}$.`,
            `Soit la matrice $A = ${M.matA}$. Calculer $A^2$, puis démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $A^n = ${M.matAn}$.`
          ),
          s: L(
            `$A^2 = ${M.matA2}$. الصيغة صحيحة من أجل $n = 0$ ($A^0 = I_2$) وتنتقل بالوراثة بحساب الجداء المصفوفي $A^n \\times A = A^{n+1}$.`,
            `$A^2 = ${M.matA2}$. La formule est vraie en $n = 0$ ($I_2$) et l'hérédité découle directement du produit matriciel $A^n \\times A$.`
          ),
          c: [C(0.25, "حساب $A^2$", "Calcul de $A^2$"), C(0.75, "البرهان بالترجع على $A^n$", "Récurrence sur $A^n$")],
        },
        {
          q: L(
            `بين أن المصفوفة $A$ قابلة للقلب وحدد مقلوبها $A^{-1}$.`,
            `Justifier que la matrice $A$ est inversible et déterminer son inverse $A^{-1}$.`
          ),
          s: L(
            `$\\det(A) = ${M.det} \\neq 0$ إذن $A$ قابلة للقلب ومقلوبها $A^{-1} = ${M.invA}$.`,
            `$\\det(A) = ${M.det} \\neq 0$, donc $A$ est inversible et $A^{-1} = ${M.invA}$.`
          ),
          c: [C(0.5, "المحددة وقابلية القلب", "Déterminant"), C(0.5, "حساب $A^{-1}$", "Matrice inverse $A^{-1}$")],
        },
        {
          q: L(
            `اكتب النظمة $${M.sys}$ على شكل مصفوفي $AX = B$ واستنتج حلها.`,
            `Écrire le système $${M.sys}$ sous la forme matricielle $AX = B$ et en déduire sa solution.`
          ),
          s: L(
            `$X = A^{-1}B$ تعطي الحل الوحيد $(x; y) = ${M.solSys}$.`,
            `$X = A^{-1}B$ fournit l'unique couple solution $(x; y) = ${M.solSys}$.`
          ),
          c: [C(0.5, "الكتابة المصفوفية وحساب $A^{-1}B$", "Résolution matricielle")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_MARKOV",
    match: /^graphes, chaînes de markov et matrices de transition$/i,
    build: (v) => {
      const M =
        v === 0
          ? { pAB: "0{,}2", pBA: "0{,}3", mat: "\\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix}", pi1: "(0{,}8;\\; 0{,}2)", pi2: "(0{,}70;\\; 0{,}30)", rec: "a_{n+1} = 0{,}5a_n + 0{,}3", stab: "(0{,}6;\\; 0{,}4)", an: "0{,}6 + 0{,}4(0{,}5)^n" }
          : { pAB: "0{,}4", pBA: "0{,}2", mat: "\\begin{pmatrix} 0{,}6 & 0{,}4 \\\\ 0{,}2 & 0{,}8 \\end{pmatrix}", pi1: "(0{,}6;\\; 0{,}4)", pi2: "(0{,}44;\\; 0{,}56)", rec: "a_{n+1} = 0{,}4a_n + 0{,}2", stab: "\\left(\\frac{1}{3};\\; \\frac{2}{3}\\right)", an: "\\frac{1}{3} + \\frac{2}{3}(0{,}4)^n" };
      return [
        {
          q: L(
            `في سلسلة ماركوف ذات حالتين $A$ و $B$، احتمال الانتقال من $A$ إلى $B$ هو $${M.pAB}$ ومن $B$ إلى $A$ هو $${M.pBA}$، والتوزيع البدئي $\\pi_0 = (1;\\; 0)$. اكتب مصفوفة الانتقال $M$ واحسب $\\pi_1$ و $\\pi_2$.`,
            `Dans une chaîne de Markov à deux états $A$ et $B$, la probabilité de passer de $A$ à $B$ vaut $${M.pAB}$, celle de passer de $B$ à $A$ vaut $${M.pBA}$, et $\\pi_0 = (1;\\; 0)$. Donner la matrice de transition $M$ et calculer $\\pi_1$ et $\\pi_2$.`
          ),
          s: L(
            `$M = ${M.mat}$، ومن $\\pi_{n+1} = \\pi_n M$ نجد $\\pi_1 = ${M.pi1}$ و $\\pi_2 = ${M.pi2}$.`,
            `$M = ${M.mat}$ ; la relation $\\pi_{n+1} = \\pi_n M$ donne $\\pi_1 = ${M.pi1}$ et $\\pi_2 = ${M.pi2}$.`
          ),
          c: [C(0.5, "مصفوفة الانتقال $M$", "Matrice de transition"), C(0.5, "حساب $\\pi_1$ و $\\pi_2$", "États $\\pi_1$ et $\\pi_2$")],
        },
        {
          q: L(
            `نضع $\\pi_n = (a_n;\\; b_n)$ مع $a_n + b_n = 1$. بين أنه لكل $n \\in \\mathbb{N}$ لدينا $${M.rec}$.`,
            `En notant $\\pi_n = (a_n;\\; b_n)$ avec $a_n + b_n = 1$, démontrer que pour tout $n \\in \\mathbb{N}$, $${M.rec}$.`
          ),
          s: L(
            `من السطر الأول لـ $\\pi_n M$ وتعويض $b_n = 1 - a_n$ نحصل مباشرة على $${M.rec}$.`,
            `La première composante de $\\pi_n M$ jointe à $b_n = 1 - a_n$ donne $${M.rec}$.`
          ),
          c: [C(0.75, "استخراج العلاقة الترجعية لـ $a_n$", "Relation de récurrence")],
        },
        {
          q: L(
            `حدد التوزيع المستقر $\\pi$ الذي يحقق $\\pi M = \\pi$، وعبر عن $a_n$ بدلالة $n$ واستنتج تقارب التوزيع $\\pi_n$.`,
            `Déterminer l'état stable $\\pi$ vérifiant $\\pi M = \\pi$, exprimer $a_n$ en fonction de $n$ et conclure sur la limite de $\\pi_n$.`
          ),
          s: L(
            `التوزيع المستقر هو $\\pi = ${M.stab}$، ولدينا $a_n = ${M.an}$ التي تؤول إلى المركبة الأولى لـ $\\pi$ عندما $n \\to +\\infty$.`,
            `L'état stable est $\\pi = ${M.stab}$, et $a_n = ${M.an}$ converge vers la première composante de $\\pi$.`
          ),
          c: [C(0.5, "التوزيع المستقر $\\pi$", "État stable"), C(0.75, "صيغة $a_n$ والتقارب", "Expression de $a_n$ et limite")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_COMPLEXES_TRANSFO",
    match: /^nombres complexes et transformations géométriques$/i,
    build: (v) => {
      const T =
        v === 0
          ? { expr: "(1 + i)z - 2i", expForm: "\\sqrt{2}e^{i\\pi/4}(z - 2)", ang: "\\frac{\\pi}{4}", quot: "-i" }
          : { expr: "(1 - i)z + 2i", expForm: "\\sqrt{2}e^{-i\\pi/4}(z - 2)", ang: "-\\frac{\\pi}{4}", quot: "i" };
      return [
        {
          q: L(
            `في المستوى العقدي نعتبر التحويل $f$ الذي يربط كل نقطة $M(z)$ بالنقطة $M'(z')$ حيث $z' = ${T.expr}$. حدد لحق النقطة الصامدة الوحيدة $\\Omega$ للتحويل $f$.`,
            `Dans le plan complexe, on considère la transformation $f : M(z) \\mapsto M'(z')$ définie par $z' = ${T.expr}$. Déterminer l'affixe de l'unique point invariant $\\Omega$ de $f$.`
          ),
          s: L(
            `حل المعادلة $z = ${T.expr}$ يعطي النقطة الصامدة الوحيدة ذات اللحق $z_\\Omega = 2$.`,
            `L'équation $z = ${T.expr}$ admet pour unique solution $z_\\Omega = 2$.`
          ),
          c: [C(0.75, "معادلة النقطة الصامدة $z_\\Omega = 2$", "Point invariant $z_\\Omega = 2$")],
        },
        {
          q: L(
            `بين أن $z' - 2 = ${T.expForm}$ واستنتج الطبيعة والعناصر المميزة للتحويل $f$.`,
            `Montrer que $z' - 2 = ${T.expForm}$ et caractériser géométriquement la transformation $f$.`
          ),
          s: L(
            `التحويل $f$ تشابه مباشر مركزه $\\Omega(2)$ ونسبته $k = \\sqrt{2}$ وزاويته $\\theta = ${T.ang}$.`,
            `$f$ est la similitude directe de centre $\\Omega(2)$, de rapport $\\sqrt{2}$ et d'angle $${T.ang}$.`
          ),
          c: [C(0.5, "الكتابة على الشكل الأسي", "Mise sous forme centrée"), C(0.5, "عناصر التشابه المباشر", "Éléments caractéristiques")],
        },
        {
          q: L(
            `لكل $z \\neq 2$، احسب الخارج $\\frac{z' - z}{2 - z}$ واستنتج طبيعة المثلث $\\Omega M M'$.`,
            `Pour tout $z \\neq 2$, calculer le quotient $\\frac{z' - z}{2 - z}$ et en déduire la nature du triangle $\\Omega M M'$.`
          ),
          s: L(
            `$\\frac{z' - z}{2 - z} = ${T.quot}$ معياره $1$ وعمدته $\\pm\\frac{\\pi}{2}$، إذن المثلث $\\Omega M M'$ قائم الزاوية ومتساوي الساقين في $M$.`,
            `$\\frac{z' - z}{2 - z} = ${T.quot}$ est de module $1$ et d'argument $\\pm\\frac{\\pi}{2}$ : le triangle $\\Omega M M'$ est rectangle isocèle en $M$.`
          ),
          c: [C(0.5, "حساب الخارج", "Calcul du quotient"), C(0.75, "استنتاج طبيعة المثلث $\\Omega MM'$", "Nature du triangle")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_CRYPTO_RSA",
    match: /^cryptographie et arithmétique avancée$/i,
    build: (v) => {
      const R =
        v === 0
          ? { p: 5, q: 11, n: 55, phi: 40, e: 3, d: 27, msg: 7, ciph: 13 }
          : { p: 7, q: 11, n: 77, phi: 60, e: 7, d: 43, msg: 2, ciph: 51 };
      return [
        {
          q: L(
            `نعتبر نظام التشفير RSA المبني على العددين الأوليين $p = ${R.p}$ و $q = ${R.q}$. احسب $n = pq$ و $\\varphi(n) = (p - 1)(q - 1)$، وتحقق أن الأس العام $e = ${R.e}$ صالح.`,
            `On considère le système RSA associé aux nombres premiers $p = ${R.p}$ et $q = ${R.q}$. Calculer $n = pq$ et $\\varphi(n) = (p - 1)(q - 1)$, puis vérifier que l'exposant public $e = ${R.e}$ convient.`
          ),
          s: L(
            `$n = ${R.n}$ و $\\varphi(n) = ${R.phi}$، ولدينا $\\mathrm{PGCD}(${R.e}, ${R.phi}) = 1$ فالمفتاح العام $(n, e) = (${R.n}, ${R.e})$ صالح.`,
            `$n = ${R.n}$, $\\varphi(n) = ${R.phi}$ et $\\mathrm{PGCD}(${R.e}, ${R.phi}) = 1$, donc l'exposant $e = ${R.e}$ est valide.`
          ),
          c: [C(0.5, "حساب $n$ و $\\varphi(n)$", "Calcul de $n$ et $\\varphi(n)$"), C(0.25, "أولية $e$ مع $\\varphi(n)$", "$e \\wedge \\varphi(n) = 1$")],
        },
        {
          q: L(
            `حدد المفتاح الخاص $d \\in \\{1, \\dots, ${R.phi - 1}\\}$ الذي يحقق $e \\cdot d \\equiv 1 \\pmod{\\varphi(n)}$.`,
            `Déterminer la clé privée $d \\in \\{1, \\dots, ${R.phi - 1}\\}$ telle que $e \\cdot d \\equiv 1 \\pmod{\\varphi(n)}$.`
          ),
          s: L(
            `بخوارزمية إقليدس الموسعة نجد $d = ${R.d}$ لأن $${R.e} \\times ${R.d} = ${R.e * R.d} \\equiv 1 \\pmod{${R.phi}}$.`,
            `L'algorithme d'Euclide étendu donne $d = ${R.d}$ (car $${R.e} \\times ${R.d} = ${R.e * R.d} \\equiv 1 \\pmod{${R.phi}}$).`
          ),
          c: [C(0.75, "حساب المقلوب $d$ بترديد $\\varphi(n)$", "Calcul de la clé privée $d$")],
        },
        {
          q: L(
            `شفر الرسالة $M = ${R.msg}$ بحساب الباقي $C \\equiv M^e \\pmod{n}$، وفسر كيف يسترجع المستقبل الرسالة $M$.`,
            `Chiffrer le message $M = ${R.msg}$ en calculant $C \\equiv M^e \\pmod{n}$, et rappeler la formule de déchiffrement.`
          ),
          s: L(
            `$M^{${R.e}} = ${R.msg ** R.e} \\equiv ${R.ciph} \\pmod{${R.n}}$ إذن $C = ${R.ciph}$؛ ويتم فك التشفير بحساب $C^d \\equiv M \\pmod{${R.n}}$.`,
            `$${R.msg}^{${R.e}} \\equiv ${R.ciph} \\pmod{${R.n}}$, donc $C = ${R.ciph}$ ; le déchiffrement s'effectue via $M \\equiv C^{${R.d}} \\pmod{${R.n}}$.`
          ),
          c: [C(0.5, "حساب الرسالة المشفرة $C$", "Chiffrement"), C(0.5, "مبدأ فك التشفير", "Formule de déchiffrement")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_MARCHES_ALEATOIRES",
    match: /^modèles stochastiques et marches aléatoires$/i,
    build: (v) => {
      const W =
        v === 0
          ? { pStay: "\\frac{1}{3}", pSide: "\\frac{1}{3}", mat: "\\begin{pmatrix} 1 & 0 & 0 \\\\ 1/3 & 1/3 & 1/3 \\\\ 0 & 0 & 1 \\end{pmatrix}", pi1: "\\left(\\frac{1}{3}; \\frac{1}{3}; \\frac{1}{3}\\right)", pi2: "\\left(\\frac{4}{9}; \\frac{1}{9}; \\frac{4}{9}\\right)" }
          : { pStay: "\\frac{1}{2}", pSide: "\\frac{1}{4}", mat: "\\begin{pmatrix} 1 & 0 & 0 \\\\ 1/4 & 1/2 & 1/4 \\\\ 0 & 0 & 1 \\end{pmatrix}", pi1: "\\left(\\frac{1}{4}; \\frac{1}{2}; \\frac{1}{4}\\right)", pi2: "\\left(\\frac{3}{8}; \\frac{1}{4}; \\frac{3}{8}\\right)" };
      return [
        {
          q: L(
            `تتحرك دقيقة على المواضع $\\{0, 1, 2\\}$ حيث $0$ و $2$ حالتان ماصتان؛ ومن الموضع $1$ تبقى في $1$ باحتمال $${W.pStay}$ وتنتقل إلى $0$ أو $2$ باحتمال $${W.pSide}$ لكل منهما. تنطلق من $1$ عند $n = 0$. اكتب مصفوفة الانتقال $M$ واحسب $\\pi_1$ و $\\pi_2$.`,
            `Une particule évolue sur $\\{0, 1, 2\\}$ où $0$ et $2$ sont absorbants ; depuis $1$, elle reste en $1$ avec probabilité $${W.pStay}$ et va en $0$ ou en $2$ avec probabilité $${W.pSide}$ chacun. Départ en $1$ ($\\pi_0 = (0; 1; 0)$). Donner la matrice de transition $M$ et calculer $\\pi_1, \\pi_2$.`
          ),
          s: L(
            `$M = ${W.mat}$، ومنه $\\pi_1 = ${W.pi1}$ و $\\pi_2 = ${W.pi2}$.`,
            `$M = ${W.mat}$, d'où $\\pi_1 = ${W.pi1}$ et $\\pi_2 = ${W.pi2}$.`
          ),
          c: [C(0.5, "مصفوفة الانتقال بالحالتين الماصتين", "Matrice $M$"), C(0.5, "حساب $\\pi_1$ و $\\pi_2$", "Lois $\\pi_1, \\pi_2$")],
        },
        {
          q: L(
            `برهن بالترجع أن احتمال بقاء الدقيقة في الموضع $1$ عند اللحظة $n$ هو $p_n = \\left(${W.pStay}\\right)^n$ واستنتج نهايته.`,
            `Montrer par récurrence que la probabilité d'être en $1$ à l'instant $n$ vaut $p_n = \\left(${W.pStay}\\right)^n$ et déterminer sa limite.`
          ),
          s: L(
            `بما أن $0$ و $2$ ماصتان فإن $p_{n+1} = ${W.pStay}\\,p_n$ مع $p_0 = 1$، إذن $p_n = \\left(${W.pStay}\\right)^n \\to 0$ (امتصاص شبه أكيد).`,
            `Les états $0$ et $2$ étant absorbants, $p_{n+1} = ${W.pStay}\\,p_n$ avec $p_0 = 1$, d'où $p_n = \\left(${W.pStay}\\right)^n \\to 0$.`
          ),
          c: [C(0.75, "البرهان على $p_n$ والنهاية", "Formule et absorption presque sûre")],
        },
        {
          q: L(
            `استنتج احتمال وجود الدقيقة في الحالة الماصة $2$ عند اللحظة $n$ وحدد نهايته عند $+\\infty$.`,
            `En déduire la probabilité $q_n$ que la particule soit absorbée en $2$ à l'instant $n$, ainsi que sa limite en $+\\infty$.`
          ),
          s: L(
            `بالتماثل بين $0$ و $2$ ومجموع الاحتمالات $1$ نجد $q_n = \\frac{1 - p_n}{2} = \\frac{1}{2}\\left(1 - \\left(${W.pStay}\\right)^n\\right) \\to \\frac{1}{2}$.`,
            `Par symétrie et somme des probabilités égale à $1$, $q_n = \\frac{1}{2}\\left(1 - \\left(${W.pStay}\\right)^n\\right) \\to \\frac{1}{2}$.`
          ),
          c: [C(0.5, "تعبير $q_n$", "Expression de $q_n$"), C(0.5, "احتمال الامتصاص النهائي $1/2$", "Limite $1/2$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TEXP_SYNTHESE",
    match: /^épreuve de synthèse terminale maths expertes$/i,
    build: (v) => {
      const S =
        v === 0
          ? { eqD: "13x - 9y = 1", solD: "(7 + 9k;\\; 10 + 13k)", eqC: "z^2 - 2z + 4 = 0", solC: "2e^{\\pm i\\pi/3}", matA: "\\begin{pmatrix} 3 & 1 \\\\ 0 & 2 \\end{pmatrix}", matAn: "\\begin{pmatrix} 3^n & 3^n - 2^n \\\\ 0 & 2^n \\end{pmatrix}" }
          : { eqD: "15x - 11y = 1", solD: "(3 + 11k;\\; 4 + 15k)", eqC: "z^2 - 4z + 16 = 0", solC: "4e^{\\pm i\\pi/3}", matA: "\\begin{pmatrix} 4 & 1 \\\\ 0 & 3 \\end{pmatrix}", matAn: "\\begin{pmatrix} 4^n & 4^n - 3^n \\\\ 0 & 3^n \\end{pmatrix}" };
      return [
        {
          q: L(
            `الجزء A (حسابيات) : حل في $\\mathbb{Z}^2$ المعادلة الديوفانتية $${S.eqD}$.`,
            `Partie A (Arithmétique) : Résoudre dans $\\mathbb{Z}^2$ l'équation diophantienne $${S.eqD}$.`
          ),
          s: L(
            `بإيجاد حل خاص وتطبيق مبرهنة غوص نحصل على $S = \\{${S.solD},\\; k \\in \\mathbb{Z}\\}$.`,
            `À l'aide d'une solution particulière et du théorème de Gauss : $S = \\{${S.solD},\\; k \\in \\mathbb{Z}\\}$.`
          ),
          c: [C(0.5, "حل خاص", "Solution particulière"), C(0.5, "تطبيق غوص", "Solution générale")],
        },
        {
          q: L(
            `الجزء B (أعداد عقدية) : حل في $\\mathbb{C}$ المعادلة $${S.eqC}$ واكتب الحلين على الشكل الأسي، ثم بين أن خارج أحدهما على الآخر جذر تكعيبي للوحدة.`,
            `Partie B (Complexes) : Résoudre dans $\\mathbb{C}$ l'équation $${S.eqC}$, écrire les solutions sous forme exponentielle et vérifier que leur quotient appartient à $\\mathbb{U}_3$.`
          ),
          s: L(
            `الحلان هما $z_1, z_2 = ${S.solC}$، وخارجهما $e^{i2\\pi/3} = j$ يحقق $j^3 = 1$.`,
            `Les solutions sont $${S.solC}$, et leur quotient vaut $e^{i2\\pi/3} = j \\in \\mathbb{U}_3$.`
          ),
          c: [C(0.5, "الحلان والشكل الأسي", "Solutions exponentielles"), C(0.5, "الخارج في $\\mathbb{U}_3$", "Quotient $j$")],
        },
        {
          q: L(
            `الجزء C (مصفوفات) : لتكن $A = ${S.matA}$. برهن بالترجع أنه لكل $n \\in \\mathbb{N}$ لدينا $A^n = ${S.matAn}$.`,
            `Partie C (Matrices) : Soit $A = ${S.matA}$. Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $A^n = ${S.matAn}$.`
          ),
          s: L(
            `التحقق في $n = 0$ ($I_2$) والوراثة بحساب $A^n \\times A$ يثبتان الصيغة لكل $n \\in \\mathbb{N}$.`,
            `L'initialisation en $n = 0$ et le produit $A^n \\times A$ établissent la formule pour tout $n \\in \\mathbb{N}$.`
          ),
          c: [C(0.5, "أساس الترجع", "Initialisation"), C(0.75, "الوراثة المصفوفية", "Hérédité")],
        },
      ];
    },
  },

  // =========================================================================
  // TERM_COMPL_FR (Terminale Mathématiques Complémentaires — 9 chapitres)
  // =========================================================================
  {
    id: "AEFE_TCOMPL_SUITES_FINANCE",
    match: /^suites numériques, modèles discrets et applications financières$/i,
    build: (v) => {
      const F =
        v === 0
          ? { u0: "10\\,000", taux: "3\\%", q: "1{,}03", dep: 600, u1: "10\\,900", shift: "20\\,000", v0: "30\\,000" }
          : { u0: "15\\,000", taux: "4\\%", q: "1{,}04", dep: 800, u1: "16\\,400", shift: "20\\,000", v0: "35\\,000" };
      return [
        {
          q: L(
            `يودع شخص مبلغ $${F.u0}\\text{ €}$ بفائدة مركبة سنوية $${F.taux}$ ويضيف $${F.dep}\\text{ €}$ نهاية كل سنة، أي $u_{n+1} = ${F.q}\\,u_n + ${F.dep}$ مع $u_0 = ${F.u0}$. احسب $u_1$، ونضع $v_n = u_n + ${F.shift}$؛ بين أن $(v_n)$ متتالية هندسية محدداً أساسها وحدها الأول.`,
            `Un capital de $${F.u0}\\text{ €}$ est placé à un taux annuel composé de $${F.taux}$ avec un versement annuel de $${F.dep}\\text{ €}$, soit $u_{n+1} = ${F.q}\\,u_n + ${F.dep}$. Calculer $u_1$, puis montrer que $v_n = u_n + ${F.shift}$ est géométrique.`
          ),
          s: L(
            `$u_1 = ${F.u1}\\text{ €}$، و $v_{n+1} = ${F.q}(u_n + ${F.shift}) = ${F.q}\\,v_n$، إذن $(v_n)$ هندسية أساسها $q = ${F.q}$ وحدها الأول $v_0 = ${F.v0}$.`,
            `$u_1 = ${F.u1}\\text{ €}$, et $v_{n+1} = ${F.q}\\,v_n$ : $(v_n)$ est géométrique de raison $q = ${F.q}$ et de premier terme $v_0 = ${F.v0}$.`
          ),
          c: [C(0.25, "حساب $u_1$", "Calcul de $u_1$"), C(0.75, "هندسية المتتالية $(v_n)$", "Suite géométrique $(v_n)$")],
        },
        {
          q: L(
            `اكتب $u_n$ بدلالة $n$ وادرس رتابة ونهاية المتتالية $(u_n)$.`,
            `Exprimer $u_n$ en fonction de $n$, puis étudier le sens de variation et la limite de $(u_n)$.`
          ),
          s: L(
            `$u_n = ${F.v0} \\times (${F.q})^n - ${F.shift}$. بما أن $q = ${F.q} > 1$ و $v_0 > 0$ فإن $(u_n)$ تزايدية قطعا وتؤول إلى $+\\infty$.`,
            `$u_n = ${F.v0} \\times (${F.q})^n - ${F.shift}$ ; comme $q > 1$, $(u_n)$ est strictement croissante et diverge vers $+\\infty$.`
          ),
          c: [C(0.5, "صيغة $u_n$", "Expression de $u_n$"), C(0.5, "الرتابة والنهاية", "Croissance et limite")],
        },
        {
          q: L(
            `حدد باستعمال اللوغاريتم النيبيري أصغر عدد سنوات $n$ ليبلغ الرصيد $${F.v0}\\text{ €}$ على الأقل.`,
            `Déterminer à l'aide du logarithme népérien le plus petit entier $n$ tel que $u_n \\ge ${F.v0}$.`
          ),
          s: L(
            `$u_n \\ge ${F.v0} \\iff (${F.q})^n \\ge \\frac{${F.v0} + ${F.shift}}{${F.v0}} \\iff n \\ge \\frac{\\ln\\left(1 + \\frac{${F.shift}}{${F.v0}}\\right)}{\\ln(${F.q})}$.`,
            `$u_n \\ge ${F.v0} \\iff n \\ge \\frac{\\ln\\left(1 + \\frac{${F.shift}}{${F.v0}}\\right)}{\\ln(${F.q})}$, d'où le plus petit entier supérieur.`
          ),
          c: [C(0.75, "حل المتراجحة الأسية باللوغاريتم", "Résolution par $\\ln$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_EXP_LOG_SCIENCES",
    match: /^fonctions exponentielles et logarithmiques pour les sciences$/i,
    build: (v) => {
      if (v === 0) {
        return [
          {
            q: L(
              `تُنمذج ساكنة بكتيرية بعد $t \\ge 0$ ساعة بالدالة $N(t) = 1\\,000\\,e^{0{,}2t}$. احسب $N(0)$ وتحقق أن $N$ حل للمعادلة التفاضلية $y' = 0{,}2y$.`,
              `Une population bactérienne après $t \\ge 0$ heures est modélisée par $N(t) = 1\\,000\\,e^{0{,}2t}$. Calculer $N(0)$ et vérifier que $N$ est solution de $y' = 0{,}2y$.`
            ),
            s: L(
              `$N(0) = 1\\,000$، و $N'(t) = 200e^{0{,}2t} = 0{,}2N(t)$.`,
              `$N(0) = 1\\,000$ et $N'(t) = 0{,}2 \\times 1\\,000\\,e^{0{,}2t} = 0{,}2N(t)$.`
            ),
            c: [C(0.5, "حساب $N(0)$ والتحقق التفاضلي", "$N(0)$ et équation différentielle")],
          },
          {
            q: L(
              `حدد زمن التضاعف $T_d$ لهذه الساكنة (أي $N(T_d) = 2N(0)$).`,
              `Déterminer le temps de doublement $T_d$ de cette population ($N(T_d) = 2N(0)$).`
            ),
            s: L(
              `$e^{0{,}2 T_d} = 2 \\iff T_d = 5\\ln(2) \\approx 3{,}47\\text{ h}$.`,
              `$e^{0{,}2 T_d} = 2 \\iff T_d = 5\\ln(2) \\approx 3{,}47\\text{ h}$.`
            ),
            c: [C(0.75, "حساب زمن التضاعف $5\\ln 2$", "Temps de doublement")],
          },
          {
            q: L(
              `ابتداءً من أي لحظة $t$ يتجاوز عدد البكتيريا $100\\,000$؟`,
              `À partir de quel instant $t$ la population dépasse-t-elle $100\\,000$ individus ?`
            ),
            s: L(
              `$N(t) \\ge 100\\,000 \\iff e^{0{,}2t} \\ge 100 \\iff t \\ge 5\\ln(100) = 10\\ln(10) \\approx 23{,}03\\text{ h}$.`,
              `$e^{0{,}2t} \\ge 100 \\iff t \\ge 10\\ln(10) \\approx 23{,}03\\text{ h}$.`
            ),
            c: [C(0.75, "حل المتراجحة $N(t) \\ge 100\\,000$", "Résolution de l'inéquation")],
          },
        ];
      }
      return [
        {
          q: L(
            `يتناقص عدد نوى عينة مشعة بعد $t \\ge 0$ يوماً وفق $N(t) = 2\\,000\\,e^{-0{,}1t}$. احسب $N(0)$ وتحقق أن $N$ حل لـ $y' = -0{,}1y$.`,
            `Le nombre de noyaux radioactifs d'un échantillon après $t \\ge 0$ jours est $N(t) = 2\\,000\\,e^{-0{,}1t}$. Calculer $N(0)$ et vérifier que $N$ vérifie $y' = -0{,}1y$.`
          ),
          s: L(
            `$N(0) = 2\\,000$ و $N'(t) = -200e^{-0{,}1t} = -0{,}1N(t)$.`,
            `$N(0) = 2\\,000$ et $N'(t) = -0{,}1N(t)$.`
          ),
          c: [C(0.5, "حساب $N(0)$ والمشتقة", "$N(0)$ et dérivée")],
        },
        {
          q: L(
            `حدد زمن نصف العمر $t_{1/2}$ للعينة المشعة ($N(t_{1/2}) = \\frac{1}{2}N(0)$).`,
            `Déterminer la demi-vie $t_{1/2}$ de l'échantillon ($N(t_{1/2}) = \\frac{1}{2}N(0)$).`
          ),
          s: L(
            `$e^{-0{,}1 t_{1/2}} = 0{,}5 \\iff t_{1/2} = 10\\ln(2) \\approx 6{,}93\\text{ j}$.`,
            `$e^{-0{,}1 t_{1/2}} = 0{,}5 \\iff t_{1/2} = 10\\ln(2) \\approx 6{,}93\\text{ j}$.`
          ),
          c: [C(0.75, "حساب نصف العمر $10\\ln 2$", "Demi-vie")],
        },
        {
          q: L(
            `ابتداءً من أي لحظة $t$ يصبح عدد النوى المتبقية أصغر من أو يساوي $200$؟`,
            `À partir de quel instant $t$ reste-t-il au plus $200$ noyaux ?`
          ),
          s: L(
            `$N(t) \\le 200 \\iff e^{-0{,}1t} \\le 0{,}1 \\iff t \\ge 10\\ln(10) \\approx 23{,}03\\text{ j}$.`,
            `$e^{-0{,}1t} \\le 0{,}1 \\iff t \\ge 10\\ln(10) \\approx 23{,}03\\text{ j}$.`
          ),
          c: [C(0.75, "حل المتراجحة $N(t) \\le 200$", "Seuil temporel")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_DERIV_ECO",
    match: /^dérivation, primitives et applications économiques et biologiques$/i,
    build: (v) => {
      const E =
        v === 0
          ? { cExpr: "q^2 + 4q + 36", pV: 20, cm: "2q + 4", q0: 6, cmMin: 16, bExpr: "-q^2 + 16q - 36", bMax: 28, primB: "-\\frac{1}{3}q^3 + 8q^2 - 36q" }
          : { cExpr: "q^2 + 6q + 25", pV: 22, cm: "2q + 6", q0: 5, cmMin: 16, bExpr: "-q^2 + 16q - 25", bMax: 39, primB: "-\\frac{1}{3}q^3 + 8q^2 - 25q" };
      return [
        {
          q: L(
            `كلفة إنتاج $q \\in [1; 15]$ طناً (بـ $\\text{k€}$) هي $C(q) = ${E.cExpr}$. حدد الكلفة الهامشية $C_m(q)$ والكلفة المتوسطة $C_M(q) = \\frac{C(q)}{q}$، والكمية $q_0$ التي تجعل $C_M$ دنيا.`,
            `Le coût total de production de $q \\in [1; 15]$ tonnes (en $\\text{k€}$) est $C(q) = ${E.cExpr}$. Déterminer le coût marginal $C_m(q)$, le coût moyen $C_M(q) = \\frac{C(q)}{q}$ et la quantité $q_0$ minimisant $C_M$.`
          ),
          s: L(
            `$C_m(q) = ${E.cm}$ و $C_M'(q) = \\frac{q^2 - ${E.q0 * E.q0}}{q^2}$ تنعدم في $q_0 = ${E.q0}$ حيث $C_M(${E.q0}) = C_m(${E.q0}) = ${E.cmMin}\\text{ k€}$.`,
            `$C_m(q) = ${E.cm}$ et $C_M'(q) = \\frac{q^2 - ${E.q0 * E.q0}}{q^2}$ s'annule en $q_0 = ${E.q0}$ ($C_M(${E.q0}) = C_m(${E.q0}) = ${E.cmMin}\\text{ k€}$).`
          ),
          c: [C(0.5, "الكلفة الهامشية والمتوسطة", "$C_m$ et $C_M$"), C(0.5, "الكمية $q_0$ الدنيا", "Minimum de $C_M$")],
        },
        {
          q: L(
            `يُباع الطن بـ $${E.pV}\\text{ k€}$. بين أن الربح هو $B(q) = ${E.bExpr}$ وحدد الإنتاج الذي يحقق أكبر ربح وقيمته.`,
            `Chaque tonne est vendue $${E.pV}\\text{ k€}$. Montrer que le bénéfice vaut $B(q) = ${E.bExpr}$ et déterminer la production maximisant le bénéfice.`
          ),
          s: L(
            `$B'(q) = -2q + 16$ تنعدم في $q^* = 8$ أطنان والربح الأقصى هو $B(8) = ${E.bMax}\\text{ k€}$.`,
            `$B'(q) = -2q + 16$ s'annule en $q^* = 8$ tonnes pour un bénéfice maximal $B(8) = ${E.bMax}\\text{ k€}$.`
          ),
          c: [C(0.5, "تعبير الربح ومشتقته", "$B(q)$ et $B'(q)$"), C(0.5, "الإنتاج الأمثل والربح الأقصى", "Maximum")],
        },
        {
          q: L(
            `حدد الدالة الأصلية $F$ لدالة الربح $B$ على $[1; 15]$ التي تنعدم في $0$.`,
            `Déterminer la primitive $F$ de la fonction bénéfice $B$ sur $[1; 15]$ qui s'annule en $0$.`
          ),
          s: L(
            `$F(q) = ${E.primB}$.`,
            `$F(q) = ${E.primB}$.`
          ),
          c: [C(0.5, "الدالة الأصلية بشرط $F(0)=0$", "Primitive $F$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_STATS_2VAR",
    match: /^statistiques à deux variables et ajustement affine$/i,
    build: (v) => {
      const S =
        v === 0
          ? { pts: "(1; 4),\\; (2; 7),\\; (3; 9),\\; (4; 12)", yBar: 8, cov: "3{,}25", a: "2{,}6", b: "1{,}5", eq: "y = 2{,}6x + 1{,}5", est6: "17{,}1" }
          : { pts: "(1; 5),\\; (2; 7),\\; (3; 11),\\; (4; 13)", yBar: 9, cov: "3{,}5", a: "2{,}8", b: "2", eq: "y = 2{,}8x + 2", est6: "18{,}8" };
      return [
        {
          q: L(
            `نعتبر سحابة النقط $(x_i; y_i)$ التالية لرقم معاملات مقاولة (بـ $\\text{k€}$) حسب رتبة السنة : $${S.pts}$. احسب إحداثيتي النقطة المتوسطة $G(\\bar{x}; \\bar{y})$.`,
            `On relève le chiffre d'affaires $y_i$ (en $\\text{k€}$) selon le rang $x_i$ de l'année : $${S.pts}$. Calculer les coordonnées du point moyen $G(\\bar{x}; \\bar{y})$.`
          ),
          s: L(
            `$\\bar{x} = 2{,}5$ و $\\bar{y} = ${S.yBar}$، أي $G(2{,}5; ${S.yBar})$.`,
            `$\\bar{x} = 2{,}5$ et $\\bar{y} = ${S.yBar}$, soit $G(2{,}5; ${S.yBar})$.`
          ),
          c: [C(0.5, "إحداثيتا النقطة المتوسطة $G$", "Point moyen $G$")],
        },
        {
          q: L(
            `احسب $V(X)$ والمغايرة المشتركة $\\mathrm{Cov}(X, Y)$، ثم حدد معادلة مستقيم الانحدار $y = ax + b$ لـ $y$ بدلالة $x$ بطريقة المربعات الدنيا.`,
            `Calculer $V(X)$ et $\\mathrm{Cov}(X, Y)$, puis déterminer l'équation de la droite d'ajustement affine de $y$ en $x$ par la méthode des moindres carrés.`
          ),
          s: L(
            `$V(X) = 1{,}25$ و $\\mathrm{Cov}(X, Y) = ${S.cov}$، ومنه $a = \\frac{\\mathrm{Cov}(X, Y)}{V(X)} = ${S.a}$ و $b = \\bar{y} - a\\bar{x} = ${S.b}$، أي $${S.eq}$.`,
            `$V(X) = 1{,}25$ et $\\mathrm{Cov}(X, Y) = ${S.cov}$, d'où $a = ${S.a}$, $b = ${S.b}$ et la droite $${S.eq}$.`
          ),
          c: [C(0.5, "حساب $V(X)$ و $\\mathrm{Cov}(X, Y)$", "Variance et covariance"), C(0.5, "معادلة مستقيم المربعات الدنيا", "Droite de régression")],
        },
        {
          q: L(
            `باستعمال هذا التعديل التآلفي، قدّر رقم المعاملات المرتقب في السنة ذات الرتبة $x = 6$.`,
            `À l'aide de cet ajustement affine, estimer le chiffre d'affaires au rang $x = 6$.`
          ),
          s: L(
            `بالتعويض بـ $x = 6$ في معادلة المستقيم نجد $y \\approx ${S.est6}\\text{ k€}$.`,
            `Pour $x = 6$, l'estimation donne $y = ${S.est6}\\text{ k€}$.`
          ),
          c: [C(0.5, "التقدير عند $x = 6$", "Estimation au rang $6$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_LOIS_DENSITE",
    match: /^lois à densité, loi uniforme et loi normale$/i,
    build: (v) => {
      const D =
        v === 0
          ? { bU: 20, espU: 10, a1: 5, b1: 12, pU: "0{,}35", c1: 8, c2: 14, pCondU: "0{,}5", lam: "0{,}1", espT: 10, bG: 2, kVal: "\\frac{1}{2}", espX: "\\frac{4}{3}" }
          : { bU: 30, espU: 15, a1: 6, b1: 15, pU: "0{,}30", c1: 10, c2: 25, pCondU: "0{,}75", lam: "0{,}05", espT: 20, bG: 4, kVal: "\\frac{1}{8}", espX: "\\frac{8}{3}" };
      return [
        {
          q: L(
            `يتبع المتغير $U$ القانون المنتظم على $[0; ${D.bU}]$. احسب $E(U)$ و $P(${D.a1} \\le U \\le ${D.b1})$ والاحتمال الشرطي $P_{U \\ge ${D.c1}}(U \\le ${D.c2})$.`,
            `Soit $U$ suivant la loi uniforme sur $[0; ${D.bU}]$. Calculer $E(U)$, $P(${D.a1} \\le U \\le ${D.b1})$ et $P_{U \\ge ${D.c1}}(U \\le ${D.c2})$.`
          ),
          s: L(
            `$E(U) = ${D.espU}$ و $P(${D.a1} \\le U \\le ${D.b1}) = ${D.pU}$ و $P_{U \\ge ${D.c1}}(U \\le ${D.c2}) = ${D.pCondU}$.`,
            `$E(U) = ${D.espU}$, $P(${D.a1} \\le U \\le ${D.b1}) = ${D.pU}$ et $P_{U \\ge ${D.c1}}(U \\le ${D.c2}) = ${D.pCondU}$.`
          ),
          c: [C(0.5, "الأمل والاحتمال على مجال", "Espérance et probabilité"), C(0.5, "الاحتمال الشرطي", "Probabilité conditionnelle")],
        },
        {
          q: L(
            `يتبع عمر مكون إلكتروني $T$ القانون الأسي ذا المعلمة $\\lambda = ${D.lam}$ على $[0; +\\infty[$. أعط دالة كثافته وأمله $E(T)$، واحسب $P(T \\le ${D.espT})$.`,
            `La durée de vie $T$ d'un composant suit la loi exponentielle de paramètre $\\lambda = ${D.lam}$ sur $[0; +\\infty[$. Donner sa densité, son espérance $E(T)$ et calculer $P(T \\le ${D.espT})$.`
          ),
          s: L(
            `الكثافة $f(t) = ${D.lam}e^{-${D.lam}t}$، والأمل $E(T) = \\frac{1}{\\lambda} = ${D.espT}$، و $P(T \\le ${D.espT}) = 1 - e^{-1} \\approx 0{,}632$.`,
            `Densité $f(t) = ${D.lam}e^{-${D.lam}t}$, $E(T) = ${D.espT}$ et $P(T \\le ${D.espT}) = 1 - e^{-1} \\approx 0{,}632$.`
          ),
          c: [C(0.5, "الكثافة والأمل الرياضي", "Densité et espérance"), C(0.5, "حساب $P(T \\le E(T))$", "Calcul intégral")],
        },
        {
          q: L(
            `نعتبر على $[0; ${D.bG}]$ الدالة $g(x) = kx$. حدد الثابتة $k$ لتكون $g$ دالة كثافة احتمال لمتغير $X$، ثم احسب $E(X)$.`,
            `Sur $[0; ${D.bG}]$, on pose $g(x) = kx$. Déterminer $k$ pour que $g$ soit une densité de probabilité d'une variable $X$, puis calculer $E(X)$.`
          ),
          s: L(
            `شرط الكثافة $\\int_0^{${D.bG}} kx\\,dx = 1$ يعطي $k = ${D.kVal}$، والأمل $E(X) = \\int_0^{${D.bG}} x g(x)\\,dx = ${D.espX}$.`,
            `$\\int_0^{${D.bG}} kx\\,dx = 1 \\iff k = ${D.kVal}$, et $E(X) = \\int_0^{${D.bG}} ${D.kVal}x^2\\,dx = ${D.espX}$.`
          ),
          c: [C(0.5, "تحديد الثابتة $k$", "Condition de normalisation"), C(0.5, "حساب الأمل $E(X)$", "Espérance $E(X)$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_ODE_CROISSANCE",
    match: /^équations différentielles et modèles de croissance$/i,
    build: (v) => {
      const O =
        v === 0
          ? { ode: "y' = -0{,}2y + 4", y0: 5, k: "0{,}2", yp: 20, sol: "y(t) = 20 - 15e^{-0{,}2t}", yTarget: 15, tTarget: "5\\ln(3)" }
          : { ode: "y' = -0{,}25y + 5", y0: 4, k: "0{,}25", yp: 20, sol: "y(t) = 20 - 16e^{-0{,}25t}", yTarget: 16, tTarget: "8\\ln(2)" };
      return [
        {
          q: L(
            `ننمذج مقداراً $y(t)$ على $[0; +\\infty[$ بالمعادلة التفاضلية $(E) : ${O.ode}$. حل المعادلة المتجانسة المرتبطة وحدد الحل الثابت لـ $(E)$.`,
            `On modélise une grandeur $y(t)$ sur $[0; +\\infty[$ par $(E) : ${O.ode}$. Résoudre l'équation homogène associée et déterminer la solution constante de $(E)$.`
          ),
          s: L(
            `حلول المتجانسة هي $t \\mapsto Ce^{-${O.k}t}$ ($C \\in \\mathbb{R}$)، والحل الثابت هو $y_p = ${O.yp}$.`,
            `Solutions homogènes : $t \\mapsto Ce^{-${O.k}t}$ ; solution particulière constante : $y_p = ${O.yp}$.`
          ),
          c: [C(0.5, "المعادلة المتجانسة", "Équation homogène"), C(0.5, "الحل الثابت", "Solution constante")],
        },
        {
          q: L(
            `حدد الحل الوحيد $y$ للمعادلة $(E)$ الذي يحقق $y(0) = ${O.y0}$.`,
            `En déduire l'unique solution $y$ de $(E)$ vérifiant $y(0) = ${O.y0}$.`
          ),
          s: L(
            `$y(t) = ${O.yp} + Ce^{-${O.k}t}$، ومن $y(0) = ${O.y0}$ نحصل على $${O.sol}$.`,
            `$y(0) = ${O.y0}$ donne $C = ${O.y0 - O.yp}$, soit $${O.sol}$.`
          ),
          c: [C(0.75, "تحديد الثابتة والحل الخاص", "Solution avec condition initiale")],
        },
        {
          q: L(
            `حدد $\\lim_{t \\to +\\infty} y(t)$، ثم احسب اللحظة المضبوطة $t_1$ التي يتحقق فيها $y(t_1) = ${O.yTarget}$.`,
            `Déterminer $\\lim_{t \\to +\\infty} y(t)$ et calculer la valeur exacte de l'instant $t_1$ tel que $y(t_1) = ${O.yTarget}$.`
          ),
          s: L(
            `$\\lim_{t \\to +\\infty} y(t) = ${O.yp}$، وحل $y(t_1) = ${O.yTarget}$ يعطي $t_1 = ${O.tTarget}$.`,
            `$\\lim_{t \\to +\\infty} y(t) = ${O.yp}$, et $y(t_1) = ${O.yTarget} \\iff t_1 = ${O.tTarget}$.`
          ),
          c: [C(0.25, "النهاية عند $+\\infty$", "Limite"), C(0.5, "حساب اللحظة $t_1$", "Calcul de $t_1$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_INTEGRALES_ECO",
    match: /^intégrales et valeurs moyennes en économie$/i,
    build: (v) => {
      const I =
        v === 0
          ? { cm: "3q^2 - 12q + 20", bSup: 6, c0: 15, cTot: "q^3 - 6q^2 + 20q + 15", intV: 120, mu: 20, dem: "36 - q^2", p0: 20, q0: 4, surp: "\\frac{128}{3}" }
          : { cm: "3q^2 - 6q + 15", bSup: 4, c0: 10, cTot: "q^3 - 3q^2 + 15q + 10", intV: 76, mu: 19, dem: "25 - q^2", p0: 16, q0: 3, surp: "18" };
      return [
        {
          q: L(
            `الكلفة الهامشية لمقاولة على $[0; ${I.bSup}]$ هي $C_m(q) = ${I.cm}$ (بـ $\\text{k€}$) والكلَف الثابتة $C(0) = ${I.c0}$. حدد دالة الكلفة الإجمالية $C(q)$.`,
            `Le coût marginal d'une entreprise sur $[0; ${I.bSup}]$ est $C_m(q) = ${I.cm}$ (en $\\text{k€}$), avec des coûts fixes $C(0) = ${I.c0}$. Déterminer la fonction de coût total $C(q)$.`
          ),
          s: L(
            `بمكاملة $C_m(q)$ وتوظيف $C(0) = ${I.c0}$ نجد $C(q) = ${I.cTot}$.`,
            `La primitive de $C_m$ valant $${I.c0}$ en $0$ est $C(q) = ${I.cTot}$.`
          ),
          c: [C(0.75, "الدالة الأصلية لـ $C_m$ بشرط $C(0)$", "Fonction coût total $C(q)$")],
        },
        {
          q: L(
            `احسب التكامل $\\int_0^{${I.bSup}} C_m(q)\\,dq$ واستنتج القيمة المتوسطة للكلفة الهامشية على $[0; ${I.bSup}]$.`,
            `Calculer $\\int_0^{${I.bSup}} C_m(q)\\,dq$ et en déduire la valeur moyenne du coût marginal sur $[0; ${I.bSup}]$.`
          ),
          s: L(
            `$\\int_0^{${I.bSup}} C_m(q)\\,dq = C(${I.bSup}) - C(0) = ${I.intV}\\text{ k€}$، والقيمة المتوسطة هي $\\mu = \\frac{${I.intV}}{${I.bSup}} = ${I.mu}\\text{ k€}$.`,
            `$\\int_0^{${I.bSup}} C_m(q)\\,dq = ${I.intV}\\text{ k€}$, d'où une valeur moyenne $\\mu = \\frac{${I.intV}}{${I.bSup}} = ${I.mu}\\text{ k€}$.`
          ),
          c: [C(0.5, "حساب التكامل", "Calcul de l'intégrale"), C(0.5, "القيمة المتوسطة $\\mu$", "Valeur moyenne $\\mu$")],
        },
        {
          q: L(
            `من أجل دالة طلب $d(q) = ${I.dem}$ وسعر توازن $p_0 = ${I.p0}$ (الموافق للكمية $q_0 = ${I.q0}$)، احسب فائض المستهلكين $S_C = \\int_0^{${I.q0}} (d(q) - p_0)\\,dq$.`,
            `Pour une fonction de demande $d(q) = ${I.dem}$ et un prix d'équilibre $p_0 = ${I.p0}$ ($q_0 = ${I.q0}$), calculer le surplus des consommateurs $S_C = \\int_0^{${I.q0}} (d(q) - p_0)\\,dq$.`
          ),
          s: L(
            `بحساب التكامل نحصل على فائض المستهلكين $S_C = ${I.surp}$.`,
            `L'intégration directe donne le surplus des consommateurs $S_C = ${I.surp}$.`
          ),
          c: [C(0.75, "حساب تكامل فائض المستهلكين", "Surplus $S_C$")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_TESTS_IC",
    match: /^tests statistiques et intervalles de confiance$/i,
    build: (v) => {
      const T =
        v === 0
          ? { n: 400, k: 220, f: "0{,}55", ic: "[0{,}50; 0{,}60]", ampMax: "0{,}04", nMin: "2\\,500", conclAr: "الطرف الأدنى يساوي $0{,}50$، فالمرشح يحقق على الأقل $50\\%$ بمستوى ثقة $95\\%$.", conclFr: "La borne inférieure vaut $0{,}50$ : l'intervalle est compatible avec une majorité au niveau de confiance $95\\%$." }
          : { n: 625, k: 350, f: "0{,}56", ic: "[0{,}52; 0{,}60]", ampMax: "0{,}05", nMin: "1\\,600", conclAr: "بما أن المجال $[0{,}52; 0{,}60]$ يقع بالكامل فوق $0{,}50$، يمكن تأكيد الأغلبية بمستوى ثقة $95\\%$.", conclFr: "L'intervalle $[0{,}52; 0{,}60]$ étant strictement au-dessus de $0{,}50$, on conclut à une majorité au niveau de confiance $95\\%$." };
      return [
        {
          q: L(
            `أُجري استطلاع رأي لدى $n = ${T.n}$ ناخباً، فأبدى $${T.k}$ منهم نيتهم التصويت للمرشح $A$. احسب التردد الملاحظ $f$ وحدد مجال الثقة بمستوى ثقة $95\\%$ : $IC = \\left[f - \\frac{1}{\\sqrt{n}}; f + \\frac{1}{\\sqrt{n}}\\right]$.`,
            `Un sondage auprès de $n = ${T.n}$ électeurs révèle $${T.k}$ intentions de vote pour le candidat $A$. Calculer la fréquence observée $f$ et l'intervalle de confiance au niveau $95\\%$ : $IC = \\left[f - \\frac{1}{\\sqrt{n}}; f + \\frac{1}{\\sqrt{n}}\\right]$.`
          ),
          s: L(
            `$f = ${T.f}$ ومجال الثقة بمستوى $95\\%$ هو $IC = ${T.ic}$.`,
            `$f = ${T.f}$ et l'intervalle de confiance à $95\\%$ est $IC = ${T.ic}$.`
          ),
          c: [C(0.5, "التردد $f$", "Fréquence $f$"), C(0.5, "مجال الثقة $IC$", "Intervalle de confiance")],
        },
        {
          q: L(
            `حدد أصغر حجم عينة $n$ لكي لا تتجاوز سعة مجال الثقة $\\frac{2}{\\sqrt{n}}$ القيمة $${T.ampMax}$.`,
            `Déterminer la taille minimale $n$ de l'échantillon pour que l'amplitude $\\frac{2}{\\sqrt{n}}$ de l'intervalle de confiance soit au plus $${T.ampMax}$.`
          ),
          s: L(
            `$\\frac{2}{\\sqrt{n}} \\le ${T.ampMax} \\iff n \\ge ${T.nMin}$.`,
            `$\\frac{2}{\\sqrt{n}} \\le ${T.ampMax} \\iff n \\ge ${T.nMin}$.`
          ),
          c: [C(0.75, "حل المتراجحة في $n$", "Taille minimale $n$")],
        },
        {
          q: L(
            `بناءً على مجال الثقة المحصل عليه في السؤال الأول، فسر إحصائياً وضعية المرشح $A$ بالنسبة للأغلبية ($50\\%$).`,
            `Au vu de l'intervalle obtenu à la question 1, interpréter la position du candidat $A$ par rapport au seuil de majorité ($50\\%$).`
          ),
          s: L(
            `${T.conclAr}`,
            `${T.conclFr}`
          ),
          c: [C(0.5, "التأويل الإحصائي لمجال الثقة", "Interprétation statistique")],
        },
      ];
    },
  },
  {
    id: "AEFE_TCOMPL_SYNTHESE",
    match: /^épreuve de synthèse terminale maths complémentaires$/i,
    build: (v) => {
      const S =
        v === 0
          ? { ode: "y' + 0{,}5y = 10", y0: 4, solOde: "y(t) = 20 - 16e^{-0{,}5t}", fExpr: "x + 4 - 2\\ln x", xMin: 2, fMin: "6 - 2\\ln 2", bU: 20, pU: "0{,}40" }
          : { ode: "y' + 0{,}2y = 6", y0: 5, solOde: "y(t) = 30 - 25e^{-0{,}2t}", fExpr: "x + 5 - 3\\ln x", xMin: 3, fMin: "8 - 3\\ln 3", bU: 25, pU: "0{,}40" };
      return [
        {
          q: L(
            `الجزء 1 (معادلة تفاضلية) : حل على $[0; +\\infty[$ المعادلة $${S.ode}$ بالشرط البدئي $y(0) = ${S.y0}$ وحدد $\\lim_{t \\to +\\infty} y(t)$.`,
            `Partie 1 (Équation différentielle) : Résoudre sur $[0; +\\infty[$ l'équation $${S.ode}$ avec $y(0) = ${S.y0}$ et déterminer $\\lim_{t \\to +\\infty} y(t)$.`
          ),
          s: L(
            `الحل هو $${S.solOde}$ ويؤول عند $+\\infty$ إلى الثابتة المقاربة.`,
            `La solution est $${S.solOde}$, qui converge vers la valeur d'équilibre constante en $+\\infty$.`
          ),
          c: [C(0.75, "الحل الخاص والنهاية", "Solution et limite")],
        },
        {
          q: L(
            `الجزء 2 (دراسة كلفة) : ادرس تغيرات الدالة $f(x) = ${S.fExpr}$ على $[1; 10]$ وحدد قيمتها الدنيا.`,
            `Partie 2 (Optimisation) : Étudier les variations de $f(x) = ${S.fExpr}$ sur $[1; 10]$ et préciser son minimum.`
          ),
          s: L(
            `$f'(x) = \\frac{x - ${S.xMin}}{x}$ تنعدم في $x = ${S.xMin}$، فالقيمة الدنيا هي $f(${S.xMin}) = ${S.fMin}$.`,
            `$f'(x) = \\frac{x - ${S.xMin}}{x}$ s'annule en $x = ${S.xMin}$, pour un minimum $f(${S.xMin}) = ${S.fMin}$.`
          ),
          c: [C(0.75, "المشتقة والقيمة الدنيا", "Dérivée et minimum")],
        },
        {
          q: L(
            `الجزء 3 (كثافة احتمال) : لمتغير $T$ يتبع القانون المنتظم على $[0; ${S.bU}]$، احسب $E(T)$ واحتمال الحدث $P\\left(T \\le \\frac{2}{5} \\times ${S.bU}\\right)$.`,
            `Partie 3 (Probabilités continues) : Pour une variable $T$ suivant la loi uniforme sur $[0; ${S.bU}]$, calculer $E(T)$ et $P\\left(T \\le \\frac{2}{5} \\times ${S.bU}\\right)$.`
          ),
          s: L(
            `$E(T) = \\frac{${S.bU}}{2}$ والاحتمال يساوي نسبة طولي المجالين أي $${S.pU}$.`,
            `$E(T) = \\frac{${S.bU}}{2}$ et la probabilité vaut $${S.pU}$.`
          ),
          c: [C(0.5, "الأمل والاحتمال المنتظم", "Espérance et probabilité")],
        },
      ];
    },
  },
];

const ALL_AEFE_SPECS: AefeDedicatedSpec[] = [
  ...AEFE_SPECS_2NDE_1ERE,
  ...AEFE_SPECS_TERMINALE,
];

export function getAefeDedicatedExercise(
  lessonFr: string,
  model: string,
  seed: number = 0
): DedicatedExercise | null {
  const title = (lessonFr || "").trim();
  const baseV = model === "B" || model === "D" ? 1 : 0;
  const seedShift = Math.abs(Math.trunc(seed || 0)) % 2;
  const v: 0 | 1 = ((baseV + seedShift) % 2) as 0 | 1;
  for (const spec of ALL_AEFE_SPECS) {
    if (spec.match.test(title)) {
      return { id: spec.id, questions: spec.build(v) };
    }
  }
  return null;
}
