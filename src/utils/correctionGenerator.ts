import {
  ConfiguredSerieExercise,
  getQuestionBaremesAndLevels,
  LessonItem,
  SerieExerciseBlock,
} from "../data/curriculum";
import {
  decomposeQuestionIntoSubQuestions,
  SubQuestionDecompositionMode,
} from "./dsSupervisedExamEnhancements";
import {
  alignParametricSolutions,
  buildArithmeticCorrection,
  buildComplexCorrection,
  buildContinuite2BacPcCorrection,
  buildDedicatedCorrection,
  buildDerivation2BacPcCorrection,
  buildExponentialCorrection,
  buildIntegralCorrection,
  buildLogarithmCorrection,
  buildPlaneDistanceCorrection,
  buildSpaceCorrection,
  buildSuitesCorrection,
  buildVectorCorrection,
  rescaleBreakdown,
} from "./parametricCorrections";

/**
 * يوزع نقط التمرين على الأسئلة بمضاعفات 0.25 بحيث يساوي المجموع نقطة التمرين بالضبط.
 * النقط المخصصة يدوياً (customBaremes) تُحترم، ويوزَّع الباقي على الأسئلة الأخرى،
 * ويُمنح الربع الزائد للأسئلة الأخيرة (أسئلة التوليف عادةً).
 */
export function distributeQuarterPoints(
  totalPoints: number,
  count: number,
  customBaremes?: (number | undefined)[]
): number[] {
  const n = Math.max(1, count);
  const totalUnits = Math.max(0, Math.round(totalPoints * 4));
  const units: (number | undefined)[] = Array.from({ length: n }, (_, i) => {
    const custom = customBaremes?.[i];
    return typeof custom === "number" && Number.isFinite(custom) && custom >= 0
      ? Math.round(custom * 4)
      : undefined;
  });
  const freeIdx = units.map((u, i) => (u === undefined ? i : -1)).filter((i) => i >= 0);
  if (freeIdx.length > 0) {
    const fixedUnits = units.reduce<number>((acc, u) => acc + (u ?? 0), 0);
    const remaining = Math.max(0, totalUnits - fixedUnits);
    const base = Math.floor(remaining / freeIdx.length);
    let extra = remaining - base * freeIdx.length;
    for (const i of freeIdx) units[i] = base;
    for (let k = freeIdx.length - 1; k >= 0 && extra > 0; k--, extra--) {
      units[freeIdx[k]] = (units[freeIdx[k]] as number) + 1;
    }
    // كل سؤال يستحق ربع نقطة على الأقل؛ عند الحاجة نأخذ الربع من السؤال الأغنى.
    for (const i of freeIdx) {
      if (units[i] === 0) {
        const donor = freeIdx.reduce((best, j) => ((units[j] as number) > (units[best] as number) ? j : best), freeIdx[0]);
        if ((units[donor] as number) > 1) {
          units[donor] = (units[donor] as number) - 1;
          units[i] = 1;
        }
      }
    }
  }
  return units.map((u) => (u ?? 0) / 4);
}

/**
 * يقسم نقطة السؤال إلى (الخاصية ~35% · الاستدلال ~40% · النتيجة الباقي) بمضاعفات 0.25،
 * ومجموع الأجزاء يساوي نقطة السؤال بالضبط.
 */
export function splitQuarterBreakdown(points: number): [number, number, number] {
  const units = Math.max(0, Math.round(points * 4));
  if (units <= 1) return [0, 0, units / 4];
  if (units === 2) return [0, 0.25, 0.25];
  const statement = Math.max(1, Math.round(units * 0.35));
  const reasoning = Math.max(1, Math.round(units * 0.4));
  const result = Math.max(1, units - statement - reasoning);
  const overflow = statement + reasoning + result - units;
  return [statement / 4, (reasoning - overflow) / 4, result / 4];
}

/**
 * يحاول بناء عناصر إجابة مطابقة حرفياً لمعطيات التمرين المعروض (النموذج والمتغير العددي).
 * يعيد null إذا لم يكن التمرين من التمارين النموذجية المعروفة.
 */
function buildParametricSolutions(
  lesson: LessonItem,
  model: string,
  questionsAr: string[],
  questionsFr: string[]
): QuestionSolution[] | null {
  const m = ["A", "B", "C", "D"].includes(model) ? model : "A";
  if (!lesson.hasCustomQuestions && !lesson.isImportedSimulation) {
    const dedicated = buildDedicatedCorrection(lesson.lessonFr, lesson.hours, m, questionsFr);
    if (dedicated) return dedicated;
  }
  const fr = questionsFr.join(" ");
  let canonical: QuestionSolution[] | null = null;
  if (/A = n² \+ \d+n \+ \d+/.test(fr) && /a = \d+ et b = \d+/.test(fr)) {
    canonical = buildArithmeticCorrection(m, questionsFr);
  } else if (fr.includes("AM⃗ =") && fr.includes("AN⃗ =") && fr.includes("AP⃗ =")) {
    canonical = buildVectorCorrection(m, questionsFr);
  } else {
    canonical =
      buildContinuite2BacPcCorrection(questionsAr, questionsFr) ||
      buildDerivation2BacPcCorrection(questionsAr, questionsFr) ||
      buildSuitesCorrection(questionsAr, questionsFr) ||
      buildComplexCorrection(questionsAr, questionsFr) ||
      buildLogarithmCorrection(questionsAr, questionsFr) ||
      buildExponentialCorrection(questionsAr, questionsFr) ||
      buildIntegralCorrection(questionsAr, questionsFr) ||
      buildSpaceCorrection(questionsAr, questionsFr) ||
      buildPlaneDistanceCorrection(questionsAr, questionsFr);
  }
  return canonical ? alignParametricSolutions(canonical, questionsFr) : null;
}

function sumBreakdown(lines: string[]): number {
  return lines.reduce((acc, l) => acc + (Number((l.match(/^\s*(\d+(?:\.\d+)?)/) || [])[1]) || 0), 0);
}

export interface QuestionSolution {
  questionNumber: string;
  questionText: string;
  solutionTextAr: string;
  solutionTextFr: string;
  bareme: string; // e.g. "0.75 pt"
  baremeBreakdownAr: string[];
  baremeBreakdownFr: string[];
  pedagogicalNoteAr?: string;
  pedagogicalNoteFr?: string;
}

export interface ExerciseCorrection {
  exerciseIndex: number;
  exerciseTitleAr: string;
  exerciseTitleFr: string;
  totalPoints: string;
  weight: number;
  solutions: QuestionSolution[];
  generalAdviceAr: string;
  generalAdviceFr: string;
}

/**
 * يولد نموذج التصحيح المفصل وسلم التنقيط البيداغوجي وفق معايير الأطر المرجعية المغربية ومواقع الرياضيات (AlloSchool, Moutamadris)
 */
export function generateExerciseCorrection(
  lesson: LessonItem,
  exerciseIndex: number,
  model: "A" | "B" | "C" | "D" | string = "A",
  questionsAr: string[] = [],
  questionsFr: string[] = []
): ExerciseCorrection {
  const safeLesson: LessonItem = (typeof lesson === "object" && lesson !== null)
    ? lesson
    : {
        lessonAr: typeof lesson === "string" ? lesson : "الدرس",
        lessonFr: typeof lesson === "string" ? lesson : "Leçon",
        weight: 25,
        hours: "10h",
        capacitiesAr: [],
        capacitiesFr: []
      };
  const titleFr = (safeLesson.lessonFr || "").toLowerCase();
  const titleAr = safeLesson.lessonAr || "";
  const weight = safeLesson.weight || 25;
  const totalPoints = ((weight * 20) / 100).toFixed(1);
  const capsAr = safeLesson.capacitiesAr || [];
  const capsFr = safeLesson.capacitiesFr || [];

  const solutions: QuestionSolution[] = [];

  const activeCustomSolAr =
    model === "B" && safeLesson.sampleSolutionModelB_Ar && safeLesson.sampleSolutionModelB_Ar.length > 0
      ? safeLesson.sampleSolutionModelB_Ar
      : safeLesson.sampleSolutionAr;
  const activeCustomSolFr =
    model === "B" && safeLesson.sampleSolutionModelB_Fr && safeLesson.sampleSolutionModelB_Fr.length > 0
      ? safeLesson.sampleSolutionModelB_Fr
      : safeLesson.sampleSolutionFr;

  if (
    (activeCustomSolAr && activeCustomSolAr.length > 0) ||
    (activeCustomSolFr && activeCustomSolFr.length > 0)
  ) {
    const count = Math.max(
      questionsAr.length,
      questionsFr.length,
      activeCustomSolAr?.length || 0,
      activeCustomSolFr?.length || 0
    );
    const totalPtsNum = (weight * 20) / 100;
    const questionPoints = distributeQuarterPoints(totalPtsNum, count, lesson.customQuestionBaremes);

    for (let i = 0; i < count; i++) {
      const qPts = questionPoints[i];
      const [statementPts, reasoningPts, resultPts] = splitQuarterBreakdown(qPts);
      const breakdownAr = [
        [statementPts, "صياغة القاعدة أو الخاصية الرياضية المناسبة"],
        [reasoningPts, "سلامة المراحل الحسابية والاستدلال المنطقي"],
        [resultPts, "تأطير النتيجة النهائية ومطابقتها للمطلوب"],
      ] as const;
      const breakdownFr = [
        [statementPts, "Énoncé de la propriété ou méthode adéquate"],
        [reasoningPts, "Exactitude des calculs et enchaînement logique"],
        [resultPts, "Formulation et encadrement du résultat final"],
      ] as const;
      const sAr =
        activeCustomSolAr?.[i] ||
        activeCustomSolFr?.[i] ||
        `تطبيق الخاصية المبرمجة في درس « ${titleAr} » واستنتاج النتيجة المطلوبة بدقة.`;
      const sFr =
        activeCustomSolFr?.[i] ||
        activeCustomSolAr?.[i] ||
        `Application rigoureuse du théorème du chapitre « ${lesson.lessonFr} » et conclusion.`;

      solutions.push({
        questionNumber: `${i + 1}`,
        questionText: questionsFr[i] || questionsAr[i] || `Question ${i + 1}`,
        solutionTextAr: sAr,
        solutionTextFr: sFr,
        bareme: `${Number(qPts).toFixed(2).replace(/\.00$/, ".0").replace(/(\.\d)0$/, "$1")} pt`,
        baremeBreakdownAr: breakdownAr
          .filter(([pts]) => pts > 0)
          .map(([pts, label]) => `${pts.toFixed(2)} ن : ${label}`),
        baremeBreakdownFr: breakdownFr
          .filter(([pts]) => pts > 0)
          .map(([pts, label]) => `${pts.toFixed(2)} pt : ${label}`),
        pedagogicalNoteAr: lesson.isImportedSimulation
          ? "محاكاة فرض مستورد: تقبل كل طريقة مكافئة تؤدي إلى نفس النتيجة مع احترام تدرج سلم التنقيط."
          : undefined,
        pedagogicalNoteFr: lesson.isImportedSimulation
          ? "Simulation DS importé : Toute méthode équivalente rigoureuse reçoit la totalité des points."
          : undefined,
      });
    }

    return {
      exerciseIndex,
      exerciseTitleAr: titleAr,
      exerciseTitleFr: lesson.lessonFr,
      totalPoints,
      weight,
      solutions,
      generalAdviceAr:
        "عناصر إجابة وسلم تنقيط مفصل مستخرج ومُحاكى وفق بنية الفرض المحروس المستورد والأطر المرجعية الوطنية (142-08).",
      generalAdviceFr:
        "Corrigé type et barème détaillé générés par simulation conforme à la structure du Devoir Surveillé importé.",
    };
  }

  const parametricSolutions = buildParametricSolutions(safeLesson, String(model), questionsAr, questionsFr);
  if (parametricSolutions) {
    solutions.push(...parametricSolutions);
  } else if (
    titleFr.includes("statistique") ||
    titleAr.includes("الإحصاء")
  ) {
    solutions.push({
      questionNumber: "1",
      questionText: questionsFr[0] || "Tableau des effectifs cumulés croissants, mode et médiane",
      solutionTextAr: `1. حساب الحصيصات المتراكمة والحصيص الإجمالي $N = \\sum n_i$.
- المنوال هو قيمة الميزة ذات أكبر حصيص.
- القيمة الوسطية $M_e$ هي أصغر قيمة للميزة حصيصها المتراكم أكبر من أو يساوي $\\frac{N}{2}$.`,
      solutionTextFr: `1. Calcul des effectifs cumulés croissants et de l'effectif total $N = \\sum n_i$.
- Le mode est la valeur du caractère correspondant au plus grand effectif.
- La médiane $M_e$ est la plus petite valeur dont l'effectif cumulé est supérieur ou égal à $\\frac{N}{2}$.`,
      bareme: "1.50 pt",
      baremeBreakdownAr: [
        "0.50 ن : إتمام جدول الحصيصات المتراكمة وحساب الحصيص الإجمالي $N$",
        "0.50 ن : تحديد المنوال مع التعليل",
        "0.50 ن : تحديد القيمة الوسطية $M_e$",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Effectifs cumulés croissants et effectif total $N$",
        "0.50 pt : Identification du mode",
        "0.50 pt : Détermination de la médiane $M_e$",
      ],
    });
    solutions.push({
      questionNumber: "2",
      questionText: questionsFr[1] || "Moyenne arithmétique, variance et écart-type",
      solutionTextAr: `2. المعدل الحسابي $\\bar{x} = \\frac{1}{N} \\sum n_i x_i$.
- المغايرة $V = \\frac{1}{N} \\sum n_i (x_i - \\bar{x})^2 = \\frac{1}{N}\\sum n_i x_i^2 - \\bar{x}^2$، والانحراف الطرازي $\\sigma = \\sqrt{V}$.`,
      solutionTextFr: `2. Moyenne arithmétique : $\\bar{x} = \\frac{1}{N} \\sum n_i x_i$.
- Variance : $V = \\frac{1}{N} \\sum n_i x_i^2 - \\bar{x}^2$ et écart-type $\\sigma = \\sqrt{V}$.`,
      bareme: "1.50 pt",
      baremeBreakdownAr: [
        "0.50 ن : تطبيق صيغة المعدل الحسابي $\\bar{x}$",
        "0.50 ن : حساب المغايرة $V$",
        "0.50 ن : استنتاج الانحراف الطرازي $\\sigma = \\sqrt{V}$",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Calcul de la moyenne arithmétique $\\bar{x}$",
        "0.50 pt : Calcul de la variance $V$",
        "0.50 pt : Calcul de l'écart-type $\\sigma = \\sqrt{V}$",
      ],
    });
  } else if (
    titleFr.includes("dénombrement") ||
    titleAr.includes("التعداد")
  ) {
    solutions.push({
      questionNumber: "1",
      questionText: questionsFr[0] || "Dénombrement : tirages simultanés (combinaisons) et successifs (arrangements)",
      solutionTextAr: `1. السحب آنياً: نستعمل التأليفات $C_n^p = \\frac{n!}{p!(n-p)!}$ لتحديد عدد السحبات الممكنة.
2. السحب بالتتابع وبدون إحلال: الترتيب مهم، نستعمل الترتيبات $A_n^p = \\frac{n!}{(n-p)!}$.
3. السحب بالتتابع وبإحلال: عدد الإمكانيات هو $n^p$.`,
      solutionTextFr: `1. Tirage simultané : l'ordre n'intervient pas, on utilise les combinaisons $C_n^p = \\frac{n!}{p!(n-p)!}$.
2. Tirage successif sans remise : l'ordre intervient, on utilise les arrangements $A_n^p = \\frac{n!}{(n-p)!}$.
3. Tirage successif avec remise : le nombre de tirages possibles est $n^p$.`,
      bareme: "1.50 pt",
      baremeBreakdownAr: [
        "0.50 ن : اختيار النموذج التعدادي المناسب ($C_n^p$ أو $A_n^p$ أو $n^p$)",
        "0.50 ن : تفكيك الحالات وحساب عدد الإمكانيات",
        "0.50 ن : النتيجة العددية النهائية المضبوطة",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Choix du modèle de dénombrement ($C_n^p$, $A_n^p$ ou $n^p$)",
        "0.50 pt : Décomposition des cas et calculs intermédiaires",
        "0.50 pt : Résultat numérique exact",
      ],
    });
  } else if (
    titleFr.includes("barycentre") ||
    titleAr.includes("المرجح")
  ) {
    solutions.push({
      questionNumber: "1",
      questionText: questionsFr[0] || "Existence, relation vectorielle et associativité du barycentre",
      solutionTextAr: `1. شرط الوجود: مجموع المعاملات غير منعدم ($\\alpha + \\beta \\neq 0$).
2. العلاقة المتجهية: $\\alpha\\vec{GA} + \\beta\\vec{GB} = \\vec{0} \\implies \\vec{AG} = \\frac{\\beta}{\\alpha + \\beta}\\vec{AB}$.
3. خاصية التجميعية: بتعويض $(A,\\alpha)$ و $(B,\\beta)$ بمرجحهما الجزئي $(G, \\alpha+\\beta)$ نستنتج استقامية النقط.`,
      solutionTextFr: `1. Condition d'existence : la somme des coefficients est non nulle ($\\alpha + \\beta \\neq 0$).
2. Relation vectorielle : $\\alpha\\vec{GA} + \\beta\\vec{GB} = \\vec{0} \\implies \\vec{AG} = \\frac{\\beta}{\\alpha + \\beta}\\vec{AB}$.
3. Associativité du barycentre : on remplace $(A,\\alpha)$ et $(B,\\beta)$ par leur barycentre partiel $(G, \\alpha+\\beta)$ pour conclure à l'alignement.`,
      bareme: "1.50 pt",
      baremeBreakdownAr: [
        "0.50 ن : التحقق من شرط وجود المرجح وحساب $\\vec{AG}$",
        "0.50 ن : تطبيق خاصية التجميعية واستنتاج الاستقامية",
        "0.50 ن : تحديد مجموعة النقط $(\\Gamma)$ بدقة",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Existence du barycentre et expression de $\\vec{AG}$",
        "0.50 pt : Associativité du barycentre et alignement",
        "0.50 pt : Caractérisation géométrique de l'ensemble $(\\Gamma)$",
      ],
    });
  } else if (
    lesson.subCategory === "احتمالات وإحصاء" ||
    titleFr.includes("probabilit") ||
    titleAr.includes("الاحتمالات")
  ) {
    solutions.push({
      questionNumber: "1",
      questionText: `Dénombrement ($C_n^p$), probabilité d'événements et variable aléatoire $X$`,
      solutionTextAr: `1. السحب آني، إذن كل إمكانية هي تأليفة من 3 كرات من بين $N$ كرات: $\\text{Card}(\\Omega) = C_N^3$.
- احتمال الحدث $A$ (نفس اللون): $P(A) = \\frac{C_{n_R}^3 + C_{n_V}^3}{C_N^3}$.
- احتمال الحدث $B$ (كرة بيضاء على الأقل): نستعمل الحدث المضاد $\\overline{B}$ (عدم سحب أي كرة بيضاء): $P(B) = 1 - P(\\overline{B})$.
2. قانون احتمال المتغير العشوائي $X$ والأمل الرياضي :
مجموعة قيم $X$ هي $X(\\Omega) = \\{0, 1, 2, 3\\}$. نحسب $P(X = k)$ لكل $k$ ثم نستنتج الأمل الرياضي $E(X) = \\sum k \\cdot P(X = k)$.`,
      solutionTextFr: `1. Le tirage étant simultané, le cardinal de l'univers est $\\text{Card}(\\Omega) = \\binom{N}{3}$.
- Événement $A$ (même couleur) : $P(A) = \\frac{\\binom{n_R}{3} + \\binom{n_V}{3}}{\\binom{N}{3}}$.
- Événement $B$ (au moins une blanche) par passage à l'événement contraire : $P(B) = 1 - P(\\overline{B})$.
2. Loi de probabilité de $X$ et espérance :
$X(\\Omega) = \\{0, 1, 2, 3\\}$. On détermine $P(X = k)$ pour chaque valeur puis on calcule $E(X) = \\sum_{k=0}^3 k P(X = k)$.`,
      bareme: "1.50 pt",
      baremeBreakdownAr: [
        "0.25 ن : تحديد عدد الإمكانيات $\\text{Card}(\\Omega) = C_N^3$",
        "0.50 ن : حساب $P(A)$ و $P(B)$ باستعمال الحدث المضاد",
        "0.50 ن : تحديد قيم $X(\\Omega)$ وجدول قانون الاحتمال",
        "0.25 ن : حساب الأمل الرياضي $E(X)$",
      ],
      baremeBreakdownFr: [
        "0.25 pt : Cardinal de l'univers $\\text{Card}(\\Omega)$",
        "0.50 pt : Calcul de $P(A)$ et $P(B)$ via l'événement contraire",
        "0.50 pt : Tableau de la loi de probabilité de $X$",
        "0.25 pt : Calcul de l'espérance mathématique $E(X)$",
      ],
    });
  } else if (titleFr.includes("projection") || titleAr.includes("الإسقاط")) {
    solutions.push({
      questionNumber: "1",
      questionText: questionsFr[0] || questionsAr[0] || "Conservation du coefficient de colinéarité par projection",
      solutionTextAr: `التعبير عن المتجهة $\\vec{AD'}$ بدلالة $\\vec{AC}$ :
ليكن $p$ الإسقاط على المستقيم $(AC)$ بتوازٍ مع المستقيم $(BC)$.
لدينا : $p(A) = A$ (لأن $A \\in (AC)$)، و $p(B) = C$ (لأن $C \\in (AC)$ و $(BC) \\parallel (BC)$)، و $p(D) = D'$.
بما أن النقطة $D$ تحقق العلاقة المتجهية $\\vec{AD} = \\frac{1}{3}\\vec{AB}$، وحسب خاصية الحفاظ على معامل استقامية متجهتين بالإسقاط، فإن :
$\\vec{AD'} = \\frac{1}{3}\\vec{AC}$.`,
      solutionTextFr: `Expression de $\\vec{AD'}$ en fonction de $\\vec{AC}$ :
Soit $p$ la projection sur $(AC)$ parallèlement à $(BC)$.
On a $p(A) = A$, $p(B) = C$ et $p(D) = D'$.
Comme $\\vec{AD} = \\frac{1}{3}\\vec{AB}$, et que la projection conserve le coefficient de colinéarité (forme vectorielle du théorème de Thalès), on obtient directement :
$\\vec{AD'} = \\frac{1}{3}\\vec{AC}$.`,
      bareme: "1.00 pt",
      baremeBreakdownAr: [
        "0.50 ن : تحديد صور النقط A و B و D بالإسقاط p",
        "0.50 ن : تطبيق خاصية الحفاظ على معامل الاستقامية واستنتاج $\\vec{AD'} = \\frac{1}{3}\\vec{AC}$",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Identification des projetés de $A, B$ et $D$ sur $(AC)$ parallèlement à $(BC)$",
        "0.50 pt : Conservation du coefficient de colinéarité $\\vec{AD'} = \\frac{1}{3}\\vec{AC}$",
      ],
    });

    solutions.push({
      questionNumber: "2",
      questionText: questionsFr[1] || questionsAr[1] || "Conservation du milieu d'un segment par projection",
      solutionTextAr: `إثبات أن $J$ منتصف القطعة $[AC]$ :
ليكن $p'$ الإسقاط على المستقيم $(AC)$ بتوازٍ مع المستقيم $(AB)$.
لدينا $p'(B) = A$ (لأن $A \\in (AC)$ و $(BA) \\parallel (AB)$)، و $p'(C) = C$، و $p'(I) = J$.
بما أن $I$ منتصف القطعة $[BC]$ (أي $\\vec{BI} = \\frac{1}{2}\\vec{BC}$)، وبما أن الإسقاط يحافظ على المنتصف، فإن $J = p'(I)$ هي منتصف القطعة $[AC]$، أي $\\vec{AJ} = \\frac{1}{2}\\vec{AC}$.`,
      solutionTextFr: `Démonstration que $J$ est le milieu du segment $[AC]$ :
Soit $p'$ la projection sur $(AC)$ parallèlement à $(AB)$.
On a $p'(B) = A$, $p'(C) = C$ et $p'(I) = J$.
Comme $I$ est le milieu de $[BC]$ ($\\vec{BI} = \\frac{1}{2}\\vec{BC}$) et que la projection conserve le milieu d'un segment, son projeté $J$ est le milieu de $[AC]$, d'où $\\vec{AJ} = \\frac{1}{2}\\vec{AC}$.`,
      bareme: "1.00 pt",
      baremeBreakdownAr: [
        "0.50 ن : تحديد مساقط B و C و I على (AC) بتوازٍ مع (AB)",
        "0.50 ن : توظيف خاصية الحفاظ على المنتصف بالإسقاط",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Identification des images de $B, C$ et $I$ par la projection $p'$",
        "0.50 pt : Application de la conservation du milieu par projection",
      ],
    });

    solutions.push({
      questionNumber: "3",
      questionText: questionsFr[2] || questionsAr[2] || "Relation vectorielle D'J⃗ = (1/6)AC⃗ et réciproque",
      solutionTextAr: `1. إثبات أن $\\vec{D'J} = \\frac{1}{6}\\vec{AC}$ :
حسب علاقة شال : $\\vec{D'J} = \\vec{AJ} - \\vec{AD'} = \\frac{1}{2}\\vec{AC} - \\frac{1}{3}\\vec{AC} = \\left(\\frac{3 - 2}{6}\\right)\\vec{AC} = \\frac{1}{6}\\vec{AC}$.
2. استنتاج مسقط النقطة $K$ (حيث $\\vec{BK} = \\frac{1}{3}\\vec{BC}$) على $(AC)$ بتوازٍ مع $(AB)$ :
بالإسقاط $p'$ على $(AC)$ بتوازٍ مع $(AB)$، مسقط $B$ هو $A$ ومسقط $C$ هو $C$.
بما أن $\\vec{BK} = \\frac{1}{3}\\vec{BC}$ و $\\vec{AD'} = \\frac{1}{3}\\vec{AC}$، فإن $D'$ هي مسقط النقطة $K$ على $(AC)$ بتوازٍ مع $(AB)$.`,
      solutionTextFr: `1. Preuve que $\\vec{D'J} = \\frac{1}{6}\\vec{AC}$ :
Par la relation de Chasles : $\\vec{D'J} = \\vec{AJ} - \\vec{AD'} = \\frac{1}{2}\\vec{AC} - \\frac{1}{3}\\vec{AC} = \\frac{1}{6}\\vec{AC}$.
2. Déduction pour le point $K$ tel que $\\vec{BK} = \\frac{1}{3}\\vec{BC}$ :
Par la projection $p'$ sur $(AC)$ parallèlement à $(AB)$, l'image de $B$ est $A$ et l'image de $C$ est $C$.
Comme $\\vec{BK} = \\frac{1}{3}\\vec{BC}$ et $\\vec{AD'} = \\frac{1}{3}\\vec{AC}$, l'unicité du projeté assure que $D'$ est le projeté de $K$ sur $(AC)$ parallèlement à $(AB)$.`,
      bareme: "1.00 pt",
      baremeBreakdownAr: [
        "0.50 ن : حساب $\\vec{D'J} = \\vec{AJ} - \\vec{AD'} = \\frac{1}{6}\\vec{AC}$",
        "0.50 ن : استنتاج أن $D'$ مسقط $K$ بتوظيف الخاصية العكسية",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Calcul vectoriel $\\vec{D'J} = \\vec{AJ} - \\vec{AD'} = \\frac{1}{6}\\vec{AC}$",
        "0.50 pt : Déduction par conservation du rapport $\\frac{1}{3}$",
      ],
    });
  } else {
    // حل عام مهيكل وفق النموذج البيداغوجي المغربي لجميع الدروس الأخرى
    const capsAr = safeLesson.capacitiesAr || [];
    const capsFr = safeLesson.capacitiesFr || [];
    const cap0Ar = capsAr[0] || safeLesson.lessonAr;
    const cap1Ar = capsAr[1] || cap0Ar;
    const cap0Fr = capsFr[0] || safeLesson.lessonFr;
    const cap1Fr = capsFr[1] || cap0Fr;

    solutions.push({
      questionNumber: "1",
      questionText: questionsFr[0] || questionsAr[0] || `Application directe : ${cap0Fr}`,
      solutionTextAr: `عناصر الإجابة والتطبيق المباشر لقواعد « ${cap0Ar} » :
1. تذكير بالخاصية الأساسية المطبقة وشروط صحتها (${lesson.subCategory || "رياضيات"}).
2. التعويض بالمعطيات العددية المحددة في نص التمرين وإجراء العمليات الحسابية خطوة بخطوة.
3. الاختزال والوصول إلى النتيجة المبسطة مع التأطير أو كتابة مجموعة الحلول.`,
      solutionTextFr: `Éléments de réponse et méthode pour « ${cap0Fr} » :
1. Rappel de la propriété du cours (${lesson.subCategoryFr || "Mathématiques"}) et vérification des hypothèses requises.
2. Remplacement numérique pas à pas selon les paramètres du modèle (${model}).
3. Simplification algébrique rigoureuse et formulation de la conclusion finale.`,
      bareme: "1.00 pt",
      baremeBreakdownAr: [
        "0.25 ن : تذكر القاعدة أو الخاصية الديداكتيكية",
        "0.50 ن : دقة الحساب الجبري والمراحل الوسيطة",
        "0.25 ن : تقديم النتيجة النهائية والتأكد من ملاءمتها",
      ],
      baremeBreakdownFr: [
        "0.25 pt : Formulation du théorème ou de la formule",
        "0.50 pt : Calculs intermédiaires rigoureux",
        "0.25 pt : Conclusion et résultat final encadré",
      ],
      pedagogicalNoteAr: "توجيه تصحيحي: مراعاة الخطوات الحسابية وعدم حرمان التلميذ من النقط كاملة في حالة خطأ إشاري بسيط مع صحة المنهجية.",
      pedagogicalNoteFr: "Consigne d'évaluation : Valoriser la démarche méthodologique même en présence d'une erreur de calcul mineure.",
    });

    solutions.push({
      questionNumber: "2",
      questionText: questionsFr[1] || questionsAr[1] || `Mobilisation et raisonnement : ${cap1Fr}`,
      solutionTextAr: `تعبئة الموارد والبرهان الاستدلالي حول « ${cap1Ar} » :
1. تحديد المعطيات واستحضار مبرهنات الربط المنطقي المناسبة (استلزام، تكافؤ، أو استدلال بالخلف).
2. بناء البرهان الرياضي المنظم بالانتقال من الفرض إلى النتيجة.
3. صياغة الاستنتاج الرياضي النهائي بدقة.`,
      solutionTextFr: `Mobilisation des compétences pour « ${cap1Fr} » :
1. Identification des hypothèses et choix de la démarche démonstrative appropriée.
2. Enchaînement déductif structuré reliant les lemmes au résultat cherché.
3. Synthèse et réponse aux exigences du cadre de référence officiel.`,
      bareme: "1.25 pt",
      baremeBreakdownAr: [
        "0.50 ن : حسن اختيار المنهجية والمبرهنة الملائمة",
        "0.50 ن : ترابط خطوات الاستدلال الرياضي وسلامة الصياغة",
        "0.25 ن : الخاتمة والاستنتاج النهائي",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Choix judicieux de la méthode de démonstration",
        "0.50 pt : Rigueur des déductions logiques intermédiaires",
        "0.25 pt : Synthèse finale conforme aux attendus",
      ],
    });
  }

  // ضمان مطابقة عدد عناصر الحل مع عدد أسئلة التمرين الفعلي (3 أو 5 أو 7 أو أسئلة مخصصة)
  const targetQuestionCount = Math.max(questionsAr.length, questionsFr.length);
  if (targetQuestionCount > solutions.length) {
    for (let qIdx = solutions.length; qIdx < targetQuestionCount; qIdx++) {
      const qArText = questionsAr[qIdx] || `السؤال ${qIdx + 1}`;
      const qFrText = questionsFr[qIdx] || `Question ${qIdx + 1}`;
      const cleanQAr = qArText.replace(/^\d+[\.\)]\s*/, "");
      const cleanQFr = qFrText.replace(/^\d+[\.\)]\s*/, "");
      const capAr =
        (capsAr.length > 0 ? capsAr[qIdx % capsAr.length] : null) ||
        safeLesson.lessonAr;
      const capFr =
        (capsFr.length > 0 ? capsFr[qIdx % capsFr.length] : null) ||
        safeLesson.lessonFr;

      const lowerQ = `${qArText} ${qFrText}`.toLowerCase();
      let specificStepsAr = `1. استثمار نتائج الأسئلة السابقة وتوظيف خاصية « ${capAr} ».\n2. إجراء التحويلات الجبرية أو التحليلية اللازمة مع تعليل كل تكافؤ أو استلزام منطقي.\n3. استخلاص النتيجة النهائية وتأطيرها بوضوح.`;
      let specificStepsFr = `1. Exploitation des résultats précédents et mobilisation de la capacité « ${capFr} ».\n2. Développement analytique ou algébrique rigoureux en justifiant chaque étape logique.\n3. Conclusion explicite et encadrement du résultat final.`;
      let noteAr = "توجيه بيداغوجي للمصحح: تقبل كل طريقة رياضية مكافئة وسليمة، مع عدم معاقبة التلميذ مرتين على خطأ حسابي سابق.";
      let noteFr = "Directive d'évaluation : Valoriser toute démarche mathématique équivalente et cohérente (erreur reportée non doublement sanctionnée).";

      const isTcGeneralFunctions =
        lesson.lessonAr.includes("عموميات") ||
        lesson.lessonAr.includes("مرجعية") ||
        lesson.lessonAr.includes("اعتيادية") ||
        lesson.lessonFr.toLowerCase().includes("généralités");

      if (
        !isTcGeneralFunctions &&
        (lowerQ.includes("مشتق") || lowerQ.includes("تغيرات") || lowerQ.includes("dériv") || lowerQ.includes("variation"))
      ) {
        specificStepsAr = `1. التذكير بقابلية الاشتقاق على مجال الدراسة وتطبيق قواعد اشتقاق العمليات والمركب.\n2. توحيد المقامات وتعميل التعبير البسطي لربط إشارة المشتقة بإشارة التعبير المساعد.\n3. استنتاج رتابة الدالة بدقة وإنشاء جدول التغيرات مستوفياً لمجالات التعريف والنهايات والقيم الحدية.`;
        specificStepsFr = `1. Justifier la dérivabilité sur l'intervalle d'étude et appliquer les formules de dérivation.\n2. Factoriser l'expression obtenue afin d'identifier clairement le signe de la dérivée.\n3. En déduire le sens de variation strict et dresser le tableau de variations complet (bornes, signes, flèches et extremums).`;
        noteAr = "خطأ شائع يجب الانتباه إليه: نسيان تبرير قابلية الاشتقاق قبل حساب المشتقة أو إغفال إشارة المقام في جدول التغيرات.";
        noteFr = "Erreur fréquente à surveiller : Omission de la justification de dérivabilité ou confusion entre signe de f'(x) et signe de f(x).";
      } else if (lowerQ.includes("مقارب") || lowerQ.includes("نهاي") || lowerQ.includes("asymptote") || lowerQ.includes("limite")) {
        specificStepsAr = `1. حساب النهاية عند المحد المطلوب مع إزالة الشكل غير المحدد (إن وجد) بالتعميل أو النهايات الاعتيادية.\n2. حساب نهاية الفرق lim [f(x) - (ax + b)] = 0 لإثبات معادلة المستقيم المقارب المائل.\n3. دراسة إشارة الفرق f(x) - y لتحديد الوضع النسبي للمنحنى (C_f) والمستقيم المقارب.`;
        specificStepsFr = `1. Calculer la limite aux bornes en levant l'indétermination éventuelle par factorisation ou croissances comparées.\n2. Vérifier que lim [f(x) - (ax + b)] = 0 pour établir l'équation de l'asymptote.\n3. Étudier le signe de la différence f(x) - y pour préciser la position relative de (C_f) et de la droite.`;
        noteAr = "خطأ شائع: الاكتفاء بحساب النهاية دون صياغة التأويل الهندسي الصريح (معادلة المستقيم المقارب والوضع النسبي).";
        noteFr = "Point de vigilance : Exiger la formulation géométrique complète (équation de l'asymptote et voisinage concerné).";
      } else if (lowerQ.includes("تكامل") || lowerQ.includes("أصلي") || /\bintégral/.test(lowerQ) || /\bprimitive/.test(lowerQ)) {
        specificStepsAr = `1. التحقق من اتصال الدالة على مجال المكاملة وتحديد الدالة الأصلية أو وضع عناصر المكاملة بالأجزاء (u, v').\n2. تطبيق صيغة نيوتن-لايبنتز [F(x)]_a^b مع تعويض المحدين العلوي والسفلي بدقة.\n3. بالنسبة لحساب المساحة الهندسية: ضرب التكامل في وحدة المساحة ||i⃗|| × ||j⃗|| مع مراعاة القيمة المطلقة |f(x) - y|.`;
        specificStepsFr = `1. Justifier la continuité sur le segment d'intégration et identifier une primitive ou poser l'intégration par parties.\n2. Appliquer la formule fondamentale [F(x)]_a^b en détaillant le calcul aux bornes.\n3. Pour le calcul d'aire : multiplier l'intégrale de |f(x) - y| par l'unité d'aire graphique ||i⃗|| × ||j⃗|| en cm².`;
        noteAr = "خطأ شائع: نسيان القيمة المطلقة أو عدم ضرب النتيجة في وحدة المساحة (cm²) عند الانتقال من التكامل إلى المساحة الهندسية.";
        noteFr = "Erreur classique : Oubli de l'unité d'aire graphique (en cm²) ou de la valeur absolue |f(x) - g(x)|.";
      } else if (lowerQ.includes("ترجع") || lowerQ.includes("متقارب") || lowerQ.includes("رتاب") || lowerQ.includes("récurrence") || lowerQ.includes("converg") || lowerQ.includes("monoton")) {
        specificStepsAr = `1. التحقق من صحة الخاصية من أجل الحد الأول (أساس الترجع)، ثم افتراض صحتها لرتبة n والبرهان عليها لرتبة n+1.\n2. دراسة إشارة الفرق u_{n+1} - u_n (أو توظيف رتابة الدالة المرفقة f) لاستنتاج رتابة المتتالية.\n3. تطبيق مبرهنة التقارب المطرد (متتالية تزايدية ومكبورة أو تناقصية ومصغورة) وتحديد النهاية بحل المعادلة f(L) = L.`;
        specificStepsFr = `1. Initialisation au premier rang, hypothèse de récurrence au rang n fixé et hérédité au rang n+1.\n2. Étude du signe de u_{n+1} - u_n pour conclure sur la monotonie de la suite.\n3. Application du théorème de convergence monotone et résolution de l'équation du point fixe f(L) = L.`;
        noteAr = "توجيه منهجي: في البرهان بالترجع، يجب التمييز بوضوح بين صياغة افتراض الترجع لـ n مثبت والانتقال الاستنتاجي نحو n+1.";
        noteFr = "Rigueur attendue : Bien distinguer l'hypothèse de récurrence pour un entier n fixé et la conclusion d'hérédité.";
      }

      solutions.push({
        questionNumber: `${qIdx + 1}`,
        questionText: qFrText,
        solutionTextAr: `منهجية الإجابة المفصلة عن السؤال (${qIdx + 1}) — « ${cleanQAr} » :\n${specificStepsAr}`,
        solutionTextFr: `Démarche détaillée pour la question (${qIdx + 1}) — « ${cleanQFr} » :\n${specificStepsFr}`,
        bareme: "0.75 pt",
        baremeBreakdownAr: [
          "0.25 ن : استحضار الخاصية أو العلاقة الملائمة",
          "0.25 ن : سلامة الاستدلال والعمليات الحسابية",
          "0.25 ن : دقة الاستنتاج النهائي",
        ],
        baremeBreakdownFr: [
          "0.25 pt : Mobilisation de la propriété adéquate",
          "0.25 pt : Rigueur du calcul et de la déduction",
          "0.25 pt : Exactitude de la conclusion",
        ],
        pedagogicalNoteAr: noteAr,
        pedagogicalNoteFr: noteFr,
      });
    }
  } else if (targetQuestionCount > 0 && solutions.length > targetQuestionCount) {
    solutions.splice(targetQuestionCount);
  }

  // مزامنة نقط كل سؤال في عناصر الإجابة بدقة (مضاعفات 0.25 نقطة) لضمان تطابق مجموع أسئلة التصحيح مع نقطة التمرين الكاملة
  const exactQMetas = getQuestionBaremesAndLevels(
    weight,
    solutions.length,
    45,
    35,
    20,
    lesson.customQuestionBaremes,
    lesson.customQuestionLevels
  );

  solutions.forEach((sol, idx) => {
    const qMeta = exactQMetas[idx];
    if (qMeta) {
      const ptVal = Number(qMeta.points);
      const formattedPt = ptVal
        .toFixed(2)
        .replace(/\.00$/, ".0")
        .replace(/(\.\d)0$/, "$1");
      sol.bareme = `${formattedPt} pt`;
      const specificAr = rescaleBreakdown(sol.baremeBreakdownAr || [], ptVal);
      const specificFr = rescaleBreakdown(sol.baremeBreakdownFr || [], ptVal);
      if (
        specificAr.length > 0 &&
        Math.abs(sumBreakdown(specificAr) - ptVal) < 1e-9 &&
        Math.abs(sumBreakdown(specificFr) - ptVal) < 1e-9
      ) {
        sol.baremeBreakdownAr = specificAr;
        sol.baremeBreakdownFr = specificFr;
        return;
      }
      const p1 = Math.max(0.25, Math.round(ptVal * 0.35 * 4) / 4);
      const p2 = Math.max(0.25, Math.round(ptVal * 0.4 * 4) / 4);
      const p3 = Math.max(0, Number((ptVal - p1 - p2).toFixed(2)));
      sol.baremeBreakdownAr =
        p3 > 0
          ? [
              `${p1.toFixed(2)} ن : صياغة القاعدة أو الخاصية الرياضية المناسبة (${qMeta.level})`,
              `${p2.toFixed(2)} ن : سلامة المراحل الحسابية والاستدلال المنطقي`,
              `${p3.toFixed(2)} ن : تأطير النتيجة النهائية ومطابقتها للمطلوب`,
            ]
          : [
              `${(ptVal * 0.5).toFixed(2)} ن : تطبيق الخاصية والمنهجية الرياضية (${qMeta.level})`,
              `${(ptVal * 0.5).toFixed(2)} ن : دقة الحساب والنتيجة النهائية المؤطرة`,
            ];
      sol.baremeBreakdownFr =
        p3 > 0
          ? [
              `${p1.toFixed(2)} pt : Énoncé de la propriété ou méthode adéquate (${qMeta.level})`,
              `${p2.toFixed(2)} pt : Exactitude des calculs et enchaînement logique`,
              `${p3.toFixed(2)} pt : Formulation et encadrement du résultat final`,
            ]
          : [
              `${(ptVal * 0.5).toFixed(2)} pt : Application de la méthode (${qMeta.level})`,
              `${(ptVal * 0.5).toFixed(2)} pt : Exactitude du calcul et résultat encadré`,
            ];
    }
  });

  const computedTotalPts = exactQMetas
    .reduce((acc, m) => acc + Number(m.points || 0), 0)
    .toFixed(2)
    .replace(/\.00$/, ".0")
    .replace(/(\.\d)0$/, "$1");

  return {
    exerciseIndex,
    exerciseTitleAr: titleAr,
    exerciseTitleFr: lesson.lessonFr,
    totalPoints: computedTotalPts,
    weight,
    solutions,
    generalAdviceAr: `إرشادات عامة للمصحح (وفق الأطر المرجعية المغربية):
- قبول كل طريقة رياضية سليمة لم ترد صراحة في هذا التصحيح (Principe de valorisation des initiatives).
- عدم معاقبة المترشح مرتين على نفس الخطأ الحسابي إذا كانت النتائج اللاحقة متسقة مع خطئه المبدئي.
- تُراعى جودة التحرير وسلامة الرموز الرياضية داخل نقط الأسئلة نفسها، دون إضافة نقط خارج سلم 20/20.`,
    generalAdviceFr: `Directives officielles d'évaluation et barème national (Cadre de référence) :
- Toute démarche cohérente et rigoureuse non prévue dans ce corrigé type doit être valorisée.
- Ne pas pénaliser un candidat deux fois pour la même erreur de calcul si la suite du raisonnement est exacte.
- La qualité de la rédaction est prise en compte à l'intérieur du barème des questions, sans points hors du total de 20.`,
  };
}

/**
 * يولد تصحيحاً مفصلاً لسلاسل التمارين والـ DM (مع حلول رياضية حقيقية للجزء الأول والجزء التوليفي الثاني)
 */
export function generateSerieBlockCorrection(
  block: SerieExerciseBlock,
  blockIndex: number,
  lesson: LessonItem,
  model: "A" | "B" = "A"
): ExerciseCorrection {
  const isDM = block.badgeAr.includes("الجزء") || block.badgeFr.includes("Partie");
  const isPartA = blockIndex === 0 && isDM;
  const subCat = lesson.subCategory || "تحليل";
  const titleFr = lesson.lessonFr.toLowerCase();

  if (isPartA) {
    const baseCorr = generateExerciseCorrection(
      lesson,
      blockIndex,
      model,
      block.questionsAr,
      block.questionsFr
    );
    return {
      ...baseCorr,
      exerciseTitleAr: block.badgeAr,
      exerciseTitleFr: block.badgeFr,
      totalPoints: block.partPoints || (((lesson.weight * 20) / 100) * 0.45).toFixed(1),
    };
  }

  const solutions: QuestionSolution[] = block.questionsFr.map((qFr, qIdx) => {
    const qAr = block.questionsAr[qIdx] || qFr;
    let solAr = "";
    let solFr = "";

    // عناصر الإجابة الحقيقية للتمرين (السلاسل المتدرجة بالنجوم) لها الأولوية على القوالب العامة
    const realAr = block.solutionsAr?.[qIdx]?.trim();
    if (realAr) {
      solAr = realAr;
      solFr = block.solutionsFr?.[qIdx]?.trim() || realAr;
    } else if (subCat === "هندسة فضائية" || titleFr.includes("espace")) {
      if (qIdx === 0) {
        solAr = `شرط تماس المستوى $(P_m)$ مع الفلكة $(S)$ :
نحسب مسافة المركز $\\Omega$ عن المستوى $(P_m)$ :
$d(\\Omega, (P_m)) = \\frac{|x_\\Omega + 2y_\\Omega + 2z_\\Omega - 3m|}{\\sqrt{1^2 + 2^2 + 2^2}} = \\frac{|3 - 3m|}{3} = |1 - m|$.
يكون المستوى مماساً للفلكة $(S)$ إذا وفقط إذا كان $d(\\Omega, (P_m)) = R$، ومنه نحدد قيمتي الوسيط $m$.`;
        solFr = `Condition de tangence du plan $(P_m)$ à la sphère $(S)$ :
On exprime la distance du centre $\\Omega$ au plan $(P_m)$ :
$d(\\Omega, (P_m)) = \\frac{|x_\\Omega + 2y_\\Omega + 2z_\\Omega - 3m|}{\\sqrt{1^2 + 2^2 + 2^2}} = |1 - m|$.
Le plan est tangent à $(S)$ si et seulement si $d(\\Omega, (P_m)) = R$, ce qui fournit les deux valeurs exactes du paramètre.`;
      } else if (qIdx === 1) {
        solAr = `تحديد عناصر الدائرة $(\\Gamma_m)$ :
بما أن $d(\\Omega, (P_m)) < R$، فإن التقاطع دائرة $(\\Gamma_m)$ شعاعها $r(m) = \\sqrt{R^2 - (1-m)^2}$.
مركزها $\\Omega_m$ هو المسقط العمودي لـ $\\Omega$ على $(P_m)$ المعرف بالتمثيل البارامتري للمستقيم المار من $\\Omega$ والموجه بـ $\\vec{n}(1, 2, 2)$.`;
        solFr = `Éléments caractéristiques du cercle $(\\Gamma_m)$ :
Comme $d(\\Omega, (P_m)) < R$, la section est un cercle de rayon $r(m) = \\sqrt{R^2 - d^2}$.
Son centre $\\Omega_m$ est le projeté orthogonal de $\\Omega$ sur $(P_m)$, obtenu via la représentation paramétrique de la normale issue de $\\Omega$.`;
      } else {
        solAr = `المحل الهندسي لمراكز الدوائر $\\Omega_m$ :
جميع النقط $\\Omega_m$ تنتمي إلى المستقيم العمودي على عائلة المستويات المتوازية $(P_m)$ والمار من المركز الثابت $\\Omega$ داخل الفلكة.`;
        solFr = `Lieu géométrique des centres $\\Omega_m$ :
Les centres $\\Omega_m$ décrivent le segment ouvert porté par la droite perpendiculaire aux plans parallèles $(P_m)$ passant par $\\Omega$, intérieur à la sphère $(S)$.`;
      }
    } else if (subCat === "أعداد عقدية" || titleFr.includes("complexe")) {
      solAr = `تحليل التحويل العقدي والمتتالية الهندسية للنقط $(M_n)$ :
- الكتابة $z' - i = e^{i\\theta}(z - i)$ تميز دوراناً $R$ مركزه النقطة $\\Omega(i)$ وزاويته $\\theta$.
- بالترجع نجد $z_n - i = e^{in\\theta}(z_0 - i)$.
- تنطبق $M_n$ مع $M_0$ عندما يكون $n\\theta \\equiv 0 [2\\pi]$، والمسافة $M_k M_{k+1}$ ثابتة لأن الدوران تقايس يحافظ على المسافات.`;
      solFr = `Étude de la transformation complexe et de la suite de points $(M_n)$ :
- L'écriture $z' - i = e^{i\\theta}(z - i)$ caractérise la rotation de centre $\\Omega(i)$ et d'angle $\\theta$.
- Par récurrence immédiate : $z_n - i = e^{in\\theta}(z_0 - i)$.
- La périodicité s'obtient pour $n\\theta \\equiv 0 \\pmod{2\\pi}$ et la conservation des distances par isométrie donne $L_n = (n+1) M_0 M_1$.`;
    } else if (subCat === "احتمالات وإحصاء" || titleFr.includes("probabilit")) {
      solAr = `النمذجة بالمتغير الحداني $Y_n \\sim \\mathcal{B}(n, p)$ :
- التجارب مستقلة وتحتمل نتيجتين، إذن $P(Y_n = k) = C_n^k p^k (1-p)^{n-k}$.
- نمر إلى الحدث المضاد: $p_n = 1 - P(Y_n = 0) = 1 - (1-p)^n$.
- المتراجحة $p_n \\ge 0,99 \\iff (1-p)^n \\le 0,01 \\iff n \\ge \\frac{\\ln(0,01)}{\\ln(1-p)}$ (مع قلب المتفاوتة لأن $\\ln(1-p) < 0$).`;
      solFr = `Modélisation par la loi binomiale $Y_n \\sim \\mathcal{B}(n, p)$ :
- Par indépendance des $n$ épreuves de Bernoulli : $p_n = 1 - P(Y_n = 0) = 1 - (1-p)^n$.
- Résolution de l'inéquation : $1 - (1-p)^n \\ge 0,99 \\iff (1-p)^n \\le 0,01 \\iff n \\ge \\frac{\\ln(0,01)}{\\ln(1-p)}$ (car $\\ln(1-p) < 0$).`;
    } else if (subCat === "هندسة مستوية" || titleFr.includes("vector") || titleFr.includes("projection")) {
      solAr = `منهجية البرهان في الهندسة المستوية (علاقة شال والاستقامية والإسقاط) :
1. نختار أساساً متجهياً موحداً للمثلث $ABC$، وليكن $(\\vec{AB}, \\vec{AC})$.
2. نطبق علاقة شال لتفكيك كل متجهة مطلوبة بدلالة $\\vec{AB}$ و $\\vec{AC}$ مع احترام الإشارة عند قلب المنحى ($\\vec{MA} = -\\vec{AM}$).
3. في حالة منتصف القطعة $I$: نُعوّض $\\vec{GB} + \\vec{GC} = 2\\vec{GI}$، وفي حالة الإسقاط نُطبّق خاصية الحفاظ على معامل الاستقامية $\\vec{AD'} = k\\vec{AC}$.`;
      solFr = `Démarche en géométrie plane (Chasles, colinéarité & projection) :
1. Exprimer tous les vecteurs dans une même base $(\\vec{AB}, \\vec{AC})$ via la relation de Chasles.
2. Pour le centre de gravité $G$ : utiliser $\\vec{GB} + \\vec{GC} = 2\\vec{GI}$ et $\\vec{GA} + 2\\vec{GI} = \\vec{0} \\implies \\vec{AG} = \\frac{2}{3}\\vec{AI}$.
3. Par projection parallèlement à $(BC)$, le rapport de colinéarité est conservé : $\\vec{AG'} = \\frac{2}{3}\\vec{AJ}$.`;
    } else if (subCat === "حسابيات" || subCat === "جبر" || subCat === "منطق ومجموعات" || lesson.category === "Algebra") {
      solAr = `منهجية الحل في الجبر والحسابيات :
1. في دراسة الزوجية والقابلية للقسمة: نُفصّل الحالات ($n = 2k$ أو $n = 2k+1$) أو نُعمّل التعبير على شكل جداء أعداد صحيحة متتالية.
2. في حل المعادلات في $\\mathbb{N}^2$: نُحوّل المعادلة إلى جداء عاملين يساوي عدداً صحيحاً ثم نُطابق مع قواسمه الموجبة مع مراعاة نفس الزوجية أو الترتيب.`;
      solFr = `Méthode en Algèbre et Arithmétique :
1. Pour la parité et la divisibilité : utiliser la disjonction des cas ou factoriser en produit d'entiers consécutifs.
2. Pour les équations dans $\\mathbb{N}^2$ : factoriser sous forme de produit égal à un entier constant puis étudier les diviseurs positifs.`;
    } else {
      const cleanQ = qAr.replace(/^\d+[\.\)]\s*/, "");
      const capsAr = lesson?.capacitiesAr || [];
      const capsFr = lesson?.capacitiesFr || [];
      const capArText = capsAr.length > 0 ? capsAr[qIdx % capsAr.length] : (lesson?.lessonAr || "الرياضيات");
      const capFrText = capsFr.length > 0 ? capsFr[qIdx % capsFr.length] : (lesson?.lessonFr || "Mathématiques");
      solAr = `عناصر الإجابة المنهجية للسؤال (${qIdx + 1}) — « ${cleanQ} » :
1. تحديد المعطيات والشروط اللازمة لتطبيق الخاصية المرتبطة بـ « ${capArText} ».
2. إنجاز خطوات البرهان أو الحساب الجبري بدقة متناهية.
3. تأطير النتيجة النهائية والتحقق من ملاءمتها لمجموعة الدراسة.`;
      solFr = `Éléments de réponse pour la question (${qIdx + 1}) :
1. Identifier les hypothèses requises pour « ${capFrText} ».
2. Développer les étapes de calcul ou de démonstration avec rigueur.
3. Encadrer le résultat final et formuler la conclusion.`;
    }

    return {
      questionNumber: `${qIdx + 1}`,
      questionText: qAr,
      solutionTextAr: solAr,
      solutionTextFr: solFr,
      bareme: isDM ? "1.75 pt" : "1.50 pt",
      baremeBreakdownAr: [
        "0.50 ن : صياغة الفرضيات والربط الصحيح بنتائج الجزء الأول",
        "0.75 ن : سلامة الاستدلال الرياضي (ترجع / تكافؤات / حساب)",
        "0.50 ن : الاستنتاج الدقيق وتأطير النتيجة النهائية",
      ],
      baremeBreakdownFr: [
        "0.50 pt : Mobilisation des résultats préliminaires et mise en équation",
        "0.75 pt : Rigueur du raisonnement (récurrence / équivalences)",
        "0.50 pt : Conclusion explicite et interprétation mathématique",
      ],
      pedagogicalNoteAr: `إرشاد المصحح: تثمين كل مبادرة تحليلية سليمة استندت إلى « ${block.hintAr} ».`,
      pedagogicalNoteFr: `Note correcteur : Valoriser toute prise d'initiative appuyée sur « ${block.hintFr} ».`,
    };
  });

  return {
    exerciseIndex: blockIndex,
    exerciseTitleAr: block.badgeAr,
    exerciseTitleFr: block.badgeFr,
    totalPoints: block.partPoints || (isDM ? (((lesson.weight * 20) / 100) * 0.55).toFixed(1) : "6.0"),
    weight: isDM ? Math.round(lesson.weight * 0.55) : 30,
    solutions,
    generalAdviceAr: "عناصر إجابة مفصلة للمسألة التوليفية معدة للتقويم الذاتي وتنمية مهارات البحث الرياضي.",
    generalAdviceFr: "Corrigé méthodologique détaillé du problème de synthèse pour l'auto-évaluation et l'approfondissement.",
  };
}

/**
 * يولد نموذج حل مفصل لتمرين من تمارين السلسلة المحددة عددياً من قبل الأستاذ
 */
export function generateConfiguredSerieCorrection(
  ex: ConfiguredSerieExercise,
  model: "A" | "B" = "A"
): ExerciseCorrection {
  const block: SerieExerciseBlock = {
    badgeAr: ex.badgeAr,
    badgeFr: ex.badgeFr,
    stars: ex.stars,
    questionsAr: ex.questionsAr,
    questionsFr: ex.questionsFr,
    hintAr: ex.hintAr,
    hintFr: ex.hintFr,
    competenciesAr: ex.competenciesAr,
    competenciesFr: ex.competenciesFr,
  };
  const base = generateSerieBlockCorrection(block, ex.blockIndex, ex.lesson, model);
  return {
    ...base,
    exerciseIndex: ex.exerciseIndex,
    exerciseTitleAr: ex.exerciseTitleAr,
    exerciseTitleFr: ex.exerciseTitleFr,
  };
}

/**
 * المرحلة 5 من خارطة الطريق:
 * توليد عناصر الإجابة وسلم التنقيط المتطابق سطراً بسطر مع الأسئلة الفرعية (أ، ب، ج / a, b, c) بدقة 0.25 نقطة
 */
export function generateSubQuestionAlignedCorrection(params: {
  lesson: LessonItem;
  exerciseIndex: number;
  model?: "A" | "B" | string;
  questionsAr?: string[];
  questionsFr?: string[];
  decompositionMode?: SubQuestionDecompositionMode;
}): ExerciseCorrection {
  const {
    lesson,
    exerciseIndex,
    model = "A",
    questionsAr = [],
    questionsFr = [],
    decompositionMode = "STRUCTURED_ABC_ALL",
  } = params;

  const baseCorrection = generateExerciseCorrection(
    lesson,
    exerciseIndex,
    model,
    questionsAr,
    questionsFr
  );

  if (decompositionMode === "NONE") {
    return baseCorrection;
  }

  const alignedSolutions: QuestionSolution[] = baseCorrection.solutions.map((sol, idx) => {
    const rawPts = parseFloat(String(sol.bareme).replace(/[^\d.]/g, "")) || 1.5;
    const qTextAr = questionsAr[idx] || sol.questionText;
    const qTextFr = questionsFr[idx] || sol.questionText;

    const decomp = decomposeQuestionIntoSubQuestions({
      questionAr: qTextAr,
      questionFr: qTextFr,
      parentPoints: rawPts,
      parentLevel: "N2",
      mode: decompositionMode,
      questionIndex: idx,
      lessonTitleAr: lesson.lessonAr,
      lessonTitleFr: lesson.lessonFr,
    });

    const subBreakdownAr = decomp.subQuestions.map(
      (sq, sIdx) =>
        `${sq.labelAr}) [${sq.points.toFixed(2)} ن · ${sq.level}]: ${
          sol.baremeBreakdownAr[sIdx] || sq.textAr
        }`
    );
    const subBreakdownFr = decomp.subQuestions.map(
      (sq, sIdx) =>
        `${sq.labelFr}) [${sq.points.toFixed(2)} pt · ${sq.level}]: ${
          sol.baremeBreakdownFr[sIdx] || sq.textFr
        }`
    );

    return {
      ...sol,
      baremeBreakdownAr: subBreakdownAr,
      baremeBreakdownFr: subBreakdownFr,
    };
  });

  return {
    ...baseCorrection,
    solutions: alignedSolutions,
  };
}
