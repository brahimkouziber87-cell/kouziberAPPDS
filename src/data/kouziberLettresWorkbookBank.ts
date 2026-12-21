/**
 * بنك كراسات الدروس وسلاسل الامتحانات الجهوية والوطنية لسلك الآداب والعلوم الإنسانية والتعليم الأصيل
 * Kouziber Authentic Arts & Humanities (TCLSH · 1BAC_LETTRES · 2BAC_LETTRES) Student/Teacher Workbook Bank
 *
 * مستلهم ومُعاير بدقة 100% على كراسة الأستاذ إبراهيم قزيبر:
 *   « المتتاليات العددية — أولى باك آداب وعلوم إنسانية » (المتتاليات.tex)
 *
 * المميزات الديداكتيكية الخاصة بسلك الآداب والعلوم الإنسانية:
 * - نظام النسختين المدمج (\ifprof):
 *   1) نسخة التلميذ (\proffalse): فراغات منقطة داخل السطر {{trou:...}} وأسطر منقطة للإجابة \zoneReponse داخل التطبيقات والتمارين.
 *   2) نسخة الأستاذ (\proftrue): إجابات الفراغات والحلول المفصلة باللون القرمزي الأحمر + صناديق «توجيه للأستاذ» (المدة والأخطاء الشائعة).
 * - احترام صارم للتوجيهات التربوية لشعبة الآداب (عدم استعمال البرهان بالترجع في الأولى باك آداب، والتركيز على الوضعيات الحياتية ومواضيع الامتحانات الجهوية والوطنية الموحدة).
 */

import { LessonItem } from "./curriculum";
import type { FullPedagogicalFiche } from "../utils/ficheGenerator";
import { buildGraduatedSeries } from "../utils/graduatedSeriesEngine";

export type LettresFigureKind =
  | "DISCRETE_SEQUENCES_PLOT"
  | "HOMOGRAPHIC_HYPERBOLA_PLOT"
  | "COUNTING_TREE_DIAGRAM"
  | "LN_EXP_CURVES_PLOT"
  | "STATISTICS_BAR_CHART";

export type LettresBlockKind =
  | "ACT"
  | "DEFI"
  | "PROPO"
  | "THEO"
  | "REMA"
  | "METH"
  | "EXMPL"
  | "APP";

export interface LettresWorkbookBlock {
  kind: LettresBlockKind;
  titleAr?: string;
  titleFr?: string;
  /** النص البيداغوجي ويمكن أن يتضمن فراغات تفاعلية على الشكل {{trou:الجواب}} */
  contentAr: string;
  contentFr: string;
  /** عناصر تدريب متعددة الأعمدة (مثل multicols{3} في المتتاليات.tex) */
  multicolsCount?: 1 | 2 | 3;
  itemsAr?: string[];
  itemsFr?: string[];
  /** عدد الأسطر المنقطة في نسخة التلميذ + الحل المفصل بالأحمر في نسخة الأستاذ */
  answerLinesCount?: number;
  solutionAr?: string;
  solutionFr?: string;
  /** صندوق توجيه للأستاذ يظهر فقط في نسخة الأستاذ (\ifprof) */
  profNoteAr?: string;
  profNoteFr?: string;
  figureKind?: LettresFigureKind;
}

export interface LettresWorkbookSection {
  titleAr: string;
  titleFr: string;
  blocks: LettresWorkbookBlock[];
}

export interface LettresComparativeSummaryTable {
  headersAr: string[];
  headersFr: string[];
  rowsAr: string[][];
  rowsFr: string[][];
}

export interface LettresRegionalExamExercise {
  tagAr: string;
  tagFr: string;
  introAr: string;
  introFr: string;
  questionsAr: string[];
  questionsFr: string[];
  answerLinesCount: number;
  solutionsAr: string[];
  solutionsFr: string[];
}

export interface LettresWorkbookChapter {
  id: string;
  match: RegExp;
  trackFilter?: RegExp;
  lessonNumberLabelAr: string;
  lessonNumberLabelFr: string;
  chapterTitleAr: string;
  chapterTitleFr: string;
  hoursLabelAr: string;
  hoursLabelFr: string;
  orientationsAr: string[];
  orientationsFr: string[];
  capacitiesAr: string[];
  capacitiesFr: string[];
  sections: LettresWorkbookSection[];
  summaryTable: LettresComparativeSummaryTable;
  seriesBannerAr: string;
  seriesBannerFr: string;
  exercises: LettresRegionalExamExercise[];
}

export const KOUZIBER_LETTRES_WORKBOOK_CHAPTERS: LettresWorkbookChapter[] = [
  // =========================================================================
  // 1. المتتاليات العددية — أولى باك آداب وعلوم إنسانية (مطابق 100% لملف المتتاليات.tex)
  // =========================================================================
  {
    id: "suites_1bac_lettres",
    match: /متتاليات|suites/i,
    trackFilter: /1BAC_LETTRES|1BAC_ECO|TCLSH/i,
    lessonNumberLabelAr: "الدرس الرابع",
    lessonNumberLabelFr: "Chapitre IV",
    chapterTitleAr: "المتتاليات العددية",
    chapterTitleFr: "Les suites numériques (arithmétiques et géométriques)",
    hoursLabelAr: "8 ساعات",
    hoursLabelFr: "8 heures",
    orientationsAr: [
      "الانطلاق من تسلسلات عددية مألوفة ووضعيات حياتية (ادخار، نمو سكاني، انخراط ثقافي) لتقريب مفهوم المتتالية العددية.",
      "عدم اللجوء إلى البرهان بالترجع في هذا المستوى والاكتفاء بالتعريف الترجعي والصيغة الصريحة.",
      "توظيف المتتاليات الحسابية والهندسية وخاصية ثلاث حدود متتابعة في حل تمارين ومسائل متنوعة.",
      "استثمار التمثيل المبياني والآلة الحاسبة العلمية لملاحظة تغير حدود متتالية وتحديد رتابتها.",
    ],
    orientationsFr: [
      "Partir de suites de nombres familières et de situations concrètes (épargne, démographie) pour introduire la notion de suite.",
      "Ne pas recourir au raisonnement par récurrence à ce niveau et s'en tenir aux définitions explicites et récurrentes simples.",
      "Mobiliser les suites arithmétiques et géométriques ainsi que la propriété de trois termes consécutifs.",
      "Exploiter la représentation graphique et la calculatrice pour observer l'évolution des termes et la monotonie.",
    ],
    capacitiesAr: [
      "حساب حدود متتالية معرفة بصيغة صريحة أو بصيغة ترجعية بسيطة.",
      "التعرف على متتالية حسابية أو هندسية وتحديد أساسها وحدها الأول وحدها العام.",
      "حساب عدد ومجموع حدود متتابعة لمتتالية حسابية أو هندسية وتوظيف خاصية ثلاث حدود متتابعة.",
      "دراسة رتابة متتالية واستعمال المتتاليات في ترييض وحل مسائل مستمدة من الواقع.",
    ],
    capacitiesFr: [
      "Calculer les premiers termes d'une suite définie explicitement ou par une relation de récurrence simple.",
      "Reconnaître une suite arithmétique ou géométrique et déterminer sa raison, son premier terme et son terme général.",
      "Calculer le nombre de termes et la somme de termes consécutifs, et utiliser la propriété de trois termes consécutifs.",
      "Étudier la monotonie d'une suite et modéliser des situations réelles (croissance en pourcentage, épargne).",
    ],
    sections: [
      {
        titleAr: "عموميات حول المتتاليات العددية",
        titleFr: "Généralités sur les suites numériques",
        blocks: [
          {
            kind: "ACT",
            titleAr: "استكشاف التسلسلات العددية وقواعد الانتقال",
            titleFr: "Découverte de régularités numériques",
            contentAr:
              "لاحظ تسلسل الأعداد في كل حالة، ثم أتمم بأربعة أعداد ملائمة مع ذكر قاعدة الانتقال من عدد إلى الذي يليه:",
            contentFr:
              "Observer chaque suite de nombres, puis compléter par quatre termes en précisant la règle de passage :",
            itemsAr: [
              "$0 \\; ; \\; 2 \\; ; \\; 4 \\; ; \\; 6 \\; ; \\; 8 \\; ; \\; 10 \\; ; \\;$ {{trou:$12$}} $;\\;$ {{trou:$14$}} $;\\;$ {{trou:$16$}} $;\\;$ {{trou:$18$}} — (القاعدة: {{trou:إضافة $2$}})",
              "$-12 \\; ; \\; -9 \\; ; \\; -6 \\; ; \\; -3 \\; ; \\; 0 \\; ; \\;$ {{trou:$3$}} $;\\;$ {{trou:$6$}} $;\\;$ {{trou:$9$}} $;\\;$ {{trou:$12$}} — (القاعدة: {{trou:إضافة $3$}})",
              "$1 \\; ; \\; 3 \\; ; \\; 9 \\; ; \\; 27 \\; ; \\; 81 \\; ; \\;$ {{trou:$243$}} $;\\;$ {{trou:$729$}} $;\\;$ {{trou:$2187$}} $;\\;$ {{trou:$6561$}} — (القاعدة: {{trou:الضرب في $3$}})",
              "$1 \\; ; \\; 2 \\; ; \\; 4 \\; ; \\; 8 \\; ; \\; 16 \\; ; \\; 32 \\; ; \\;$ {{trou:$64$}} $;\\;$ {{trou:$128$}} $;\\;$ {{trou:$256$}} $;\\;$ {{trou:$512$}} — (القاعدة: {{trou:الضرب في $2$}})",
              "$\\dfrac{1}{2} \\; ; \\; \\dfrac{1}{4} \\; ; \\; \\dfrac{1}{8} \\; ; \\; \\dfrac{1}{16} \\; ; \\;$ {{trou:$\\dfrac{1}{32}$}} $;\\;$ {{trou:$\\dfrac{1}{64}$}} $;\\;$ {{trou:$\\dfrac{1}{128}$}} $;\\;$ {{trou:$\\dfrac{1}{256}$}} — (القاعدة: {{trou:الضرب في $\\dfrac{1}{2}$}})",
            ],
            itemsFr: [
              "$0 \\; ; \\; 2 \\; ; \\; 4 \\; ; \\; 6 \\; ; \\; 8 \\; ; \\; 10 \\; ; \\;$ {{trou:$12$}} $;\\;$ {{trou:$14$}} $;\\;$ {{trou:$16$}} $;\\;$ {{trou:$18$}} — (Règle : {{trou:ajouter $2$}})",
              "$-12 \\; ; \\; -9 \\; ; \\; -6 \\; ; \\; -3 \\; ; \\; 0 \\; ; \\;$ {{trou:$3$}} $;\\;$ {{trou:$6$}} $;\\;$ {{trou:$9$}} $;\\;$ {{trou:$12$}} — (Règle : {{trou:ajouter $3$}})",
              "$1 \\; ; \\; 3 \\; ; \\; 9 \\; ; \\; 27 \\; ; \\; 81 \\; ; \\;$ {{trou:$243$}} $;\\;$ {{trou:$729$}} $;\\;$ {{trou:$2187$}} $;\\;$ {{trou:$6561$}} — (Règle : {{trou:multiplier par $3$}})",
              "$1 \\; ; \\; 2 \\; ; \\; 4 \\; ; \\; 8 \\; ; \\; 16 \\; ; \\; 32 \\; ; \\;$ {{trou:$64$}} $;\\;$ {{trou:$128$}} $;\\;$ {{trou:$256$}} $;\\;$ {{trou:$512$}} — (Règle : {{trou:multiplier par $2$}})",
              "$\\dfrac{1}{2} \\; ; \\; \\dfrac{1}{4} \\; ; \\; \\dfrac{1}{8} \\; ; \\; \\dfrac{1}{16} \\; ; \\;$ {{trou:$\\dfrac{1}{32}$}} $;\\;$ {{trou:$\\dfrac{1}{64}$}} $;\\;$ {{trou:$\\dfrac{1}{128}$}} $;\\;$ {{trou:$\\dfrac{1}{256}$}} — (Règle : {{trou:multiplier par $\\dfrac{1}{2}$}})",
            ],
            profNoteAr:
              "المدة المقترحة: 15 دقيقة. الهدف: تقريب مفهومي المتتالية الحسابية (إضافة عدد ثابت) والهندسية (الضرب في عدد ثابت) بشكل حدسي ملموس قبل الصياغة الرمزية.",
            profNoteFr:
              "Durée conseillée : 15 min. Objectif : faire émerger intuitivement les progressions arithmétiques (+r) et géométriques (×q) avant toute formalisation.",
          },
          {
            kind: "DEFI",
            titleAr: "تعريف متتالية عددية وطرق تحديدها",
            titleFr: "Définition d'une suite numérique",
            contentAr:
              "ليكن $I$ جزءاً من $\\mathbb{N}$ على الشكل $I = \\{n \\in \\mathbb{N} \\mid n \\ge n_0\\}$.\n**المتتالية العددية** $u$ هي دالة عددية معرفة على المجموعة $I$ وتأخذ قيمها في $\\mathbb{R}$.\n- صورة العدد $n$ بالدالة $u$ يُرمز لها بالرمز $u_n$ وتسمى **الحد العام** للمتتالية (أو الحد الذي دليله $n$).\n- يُرمز للمتتالية بالرمز $(u_n)_{n \\in I}$ أو $(u_n)_{n \\ge n_0}$، ويسمى $u_{n_0}$ **الحد الأول** للمتتالية.",
            contentFr:
              "Soit $I = \\{n \\in \\mathbb{N} \\mid n \\ge n_0\\}$. Une **suite numérique** $u$ est une fonction définie sur $I$ à valeurs dans $\\mathbb{R}$.\n- L'image de $n$ est notée $u_n$ et s'appelle le **terme général** (de rang ou d'indice $n$).\n- La suite se note $(u_n)_{n \\in I}$ ou $(u_n)_{n \\ge n_0}$, et $u_{n_0}$ est son **premier terme**.",
          },
          {
            kind: "METH",
            titleAr: "الصيغة الصريحة والصيغة الترجعية",
            titleFr: "Formule explicite et relation de récurrence",
            contentAr:
              "تُحدد المتتالية العددية غالباً بإحدى الصيغتين:\n- **المتتالية المعرفة بصيغة صريحة:** يُعطى الحد العام $u_n$ مباشرة بدلالة $n$، فنحسب أي حد مباشرة بتعويض $n$ بقيمته.\n- **المتتالية المعرفة بصيغة ترجعية:** يُعطى الحد الأول وعلاقة تربط كل حد بالحد الذي يسبقه مثل $u_{n+1} = f(u_n)$.",
            contentFr:
              "Une suite est généralement définie de deux façons :\n- **Forme explicite :** $u_n$ est donné directement en fonction de $n$ (calcul direct par substitution).\n- **Forme récurrente :** on donne le premier terme et une relation reliant $u_{n+1}$ à $u_n$.",
          },
          {
            kind: "EXMPL",
            titleAr: "حساب الحدود الأولى",
            titleFr: "Calcul des premiers termes",
            contentAr:
              "1) **صيغة صريحة:** لتكن $(u_n)_{n \\in \\mathbb{N}}$ المعرفة بـ $u_n = 3n + 1$. احسب $u_0$ و$u_1$ و$u_7$.\n2) **صيغة ترجعية:** لتكن $(v_n)_{n \\in \\mathbb{N}}$ المعرفة بـ $v_0 = 2$ و$v_{n+1} = 3v_n - 1$. احسب $v_1$ و$v_2$ و$v_3$.",
            contentFr:
              "1) **Forme explicite :** soit $u_n = 3n + 1$ ($n \\in \\mathbb{N}$). Calculer $u_0$, $u_1$ et $u_7$.\n2) **Forme récurrente :** soit $v_0 = 2$ et $v_{n+1} = 3v_n - 1$. Calculer $v_1$, $v_2$ et $v_3$.",
            answerLinesCount: 4,
            solutionAr:
              "1) $u_0 = 3(0) + 1 = 1$ ؛ $u_1 = 3(1) + 1 = 4$ ؛ $u_7 = 3(7) + 1 = 22$.\n2) $v_1 = 3v_0 - 1 = 3(2) - 1 = 5$ ؛ $v_2 = 3v_1 - 1 = 3(5) - 1 = 14$ ؛ $v_3 = 3v_2 - 1 = 3(14) - 1 = 41$.",
            solutionFr:
              "1) $u_0 = 1$ ; $u_1 = 4$ ; $u_7 = 22$.\n2) $v_1 = 3(2)-1 = 5$ ; $v_2 = 3(5)-1 = 14$ ; $v_3 = 3(14)-1 = 41$.",
          },
          {
            kind: "APP",
            titleAr: "حساب الحدود الثلاثة الأولى",
            titleFr: "Calcul des trois premiers termes",
            contentAr: "احسب الحدود الثلاثة الأولى للمتتالية $(u_n)_{n \\in \\mathbb{N}}$ في كل حالة مما يلي:",
            contentFr: "Calculer les trois premiers termes de la suite $(u_n)_{n \\in \\mathbb{N}}$ dans chaque cas :",
            multicolsCount: 3,
            itemsAr: [
              "$u_n = -3n + 2$",
              "$u_n = 2^n + n$",
              "$u_n = \\dfrac{2n}{3n + 1}$",
            ],
            itemsFr: [
              "$u_n = -3n + 2$",
              "$u_n = 2^n + n$",
              "$u_n = \\dfrac{2n}{3n + 1}$",
            ],
            answerLinesCount: 4,
            solutionAr:
              "1) $u_0 = 2$ ؛ $u_1 = -3(1) + 2 = -1$ ؛ $u_2 = -3(2) + 2 = -4$.\n2) $u_0 = 2^0 + 0 = 1$ ؛ $u_1 = 2^1 + 1 = 3$ ؛ $u_2 = 2^2 + 2 = 6$.\n3) $u_0 = \\dfrac{0}{1} = 0$ ؛ $u_1 = \\dfrac{2}{4} = \\dfrac{1}{2}$ ؛ $u_2 = \\dfrac{4}{7}$.",
            solutionFr:
              "1) $u_0 = 2$, $u_1 = -1$, $u_2 = -4$.\n2) $u_0 = 1$, $u_1 = 3$, $u_2 = 6$.\n3) $u_0 = 0$, $u_1 = \\dfrac{1}{2}$, $u_2 = \\dfrac{4}{7}$.",
          },
          {
            kind: "PROPO",
            titleAr: "عدد حدود متتالية عددية",
            titleFr: "Nombre de termes consécutifs",
            contentAr:
              "إذا كانت $(u_n)_{n \\in I}$ متتالية عددية، فإن عدد الحدود المتتابعة $u_p, u_{p+1}, \\dots, u_n$ (حيث $p \\le n$) يساوي: **عدد الحدود** $=$ {{trou:$n - p + 1$}}.\n- عدد الحدود من $u_4$ إلى $u_{44}$ هو: {{trou:$44 - 4 + 1 = 41$ حداً}}.\n- عدد الحدود من $u_0$ إلى $u_{20}$ هو: {{trou:$20 - 0 + 1 = 21$ حداً}}.",
            contentFr:
              "Le nombre de termes consécutifs de $u_p$ à $u_n$ ($p \\le n$) est égal à : {{trou:$n - p + 1$}}.\n- De $u_4$ à $u_{44}$ : {{trou:$44 - 4 + 1 = 41$ termes}}.\n- De $u_0$ à $u_{20}$ : {{trou:$20 - 0 + 1 = 21$ termes}}.",
          },
          {
            kind: "DEFI",
            titleAr: "رتابة متتالية عددية والتمثيل المبياني",
            titleFr: "Monotonie et représentation graphique",
            contentAr:
              "لتكن $(u_n)_{n \\ge n_0}$ متتالية عددية. نقول إن $(u_n)$:\n- **تزايدية** إذا كان لكل $n \\ge n_0$: $u_{n+1} - u_n \\ge 0$ (أي $u_{n+1} \\ge u_n$).\n- **تناقصية** إذا كان لكل $n \\ge n_0$: $u_{n+1} - u_n \\le 0$ (أي $u_{n+1} \\le u_n$).\n- **ثابتة** إذا كان لكل $n \\ge n_0$: $u_{n+1} = u_n$.",
            contentFr:
              "Soit $(u_n)_{n \\ge n_0}$ une suite numérique :\n- Elle est **croissante** si $(\\forall n \\ge n_0),\\; u_{n+1} - u_n \\ge 0$.\n- Elle est **décroissante** si $(\\forall n \\ge n_0),\\; u_{n+1} - u_n \\le 0$.\n- Elle est **constante** si $(\\forall n \\ge n_0),\\; u_{n+1} = u_n$.",
            figureKind: "DISCRETE_SEQUENCES_PLOT",
          },
        ],
      },
      {
        titleAr: "المتتالية الحسابية",
        titleFr: "La suite arithmétique",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "تعريف المتتالية الحسابية",
            titleFr: "Définition d'une suite arithmétique",
            contentAr:
              "نقول إن المتتالية $(u_n)_{n \\in I}$ **متتالية حسابية** أساسها العدد الحقيقي $r$ إذا كان لكل $n \\in I$: $u_{n+1} = u_n + r$ أي $u_{n+1} - u_n = r$.\nلإثبات أن $(u_n)$ حسابية، نحسب الفرق $u_{n+1} - u_n$ ونبين أنه عدد حقيقي ثابت $r$ مستقل عن $n$.",
            contentFr:
              "Une suite $(u_n)_{n \\in I}$ est **arithmétique** de raison $r \\in \\mathbb{R}$ si pour tout $n \\in I$, $u_{n+1} = u_n + r$ (soit $u_{n+1} - u_n = r$ constant indépendant de $n$).",
          },
          {
            kind: "APP",
            titleAr: "التعرف على المتتالية الحسابية",
            titleFr: "Reconnaître une suite arithmétique",
            contentAr: "حدد ما إذا كانت المتتالية $(u_n)_{n \\in \\mathbb{N}}$ حسابية، وأوجد أساسها وحدها الأول إن كانت حسابية:",
            contentFr: "Dire si la suite $(u_n)_{n \\in \\mathbb{N}}$ est arithmétique et préciser le cas échéant sa raison et $u_0$ :",
            multicolsCount: 3,
            itemsAr: [
              "$u_n = -3n + 2$",
              "$u_n = \\dfrac{n}{4} - 2$",
              "$u_n = 2^n + 4$",
            ],
            itemsFr: [
              "$u_n = -3n + 2$",
              "$u_n = \\dfrac{n}{4} - 2$",
              "$u_n = 2^n + 4$",
            ],
            answerLinesCount: 4,
            solutionAr:
              "1) $u_{n+1} - u_n = [-3(n+1)+2] - (-3n+2) = -3$ : حسابية أساسها $r = -3$ وحدها الأول $u_0 = 2$.\n2) $u_{n+1} - u_n = \\dfrac{1}{4}$ : حسابية أساسها $r = \\dfrac{1}{4}$ وحدها الأول $u_0 = -2$.\n3) $u_0 = 5$، $u_1 = 6$، $u_2 = 8$؛ نلاحظ أن $u_1 - u_0 = 1 \\neq u_2 - u_1 = 2$، إذن ليست حسابية.",
            solutionFr:
              "1) $u_{n+1} - u_n = -3$ : arithmétique de raison $r = -3$ et $u_0 = 2$.\n2) $u_{n+1} - u_n = \\dfrac{1}{4}$ : arithmétique de raison $r = \\dfrac{1}{4}$ et $u_0 = -2$.\n3) $u_1 - u_0 = 1 \\neq u_2 - u_1 = 2$ : non arithmétique.",
          },
          {
            kind: "PROPO",
            titleAr: "الحد العام وخاصية ثلاث حدود متتابعة ومجموع الحدود",
            titleFr: "Terme général, trois termes consécutifs et somme",
            contentAr:
              "لتكن $(u_n)_{n \\in I}$ متتالية حسابية أساسها $r$:\n- **الحد العام:** لكل $n, p \\in I$ لدينا $u_n = u_p + (n - p)r$. حالتان خاصتان: $u_n =$ {{trou:$u_0 + nr$}} (إذا كان $p=0$) ؛ و $u_n =$ {{trou:$u_1 + (n-1)r$}} (إذا كان $p=1$).\n- **ثلاث حدود متتابعة:** الأعداد $a$ و$b$ و$c$ حدود متتابعة لمتتالية حسابية إذا وفقط إذا كان {{trou:$a + c = 2b$}}.\n- **مجموع حدود متتابعة ($p \\le n$):**\n$$S = u_p + u_{p+1} + \\dots + u_n = \\dfrac{(n - p + 1)(u_p + u_n)}{2}$$",
            contentFr:
              "Pour une suite arithmétique $(u_n)$ de raison $r$ :\n- **Terme général :** $u_n = u_p + (n - p)r$. En particulier $u_n =$ {{trou:$u_0 + nr$}} et $u_n =$ {{trou:$u_1 + (n-1)r$}}.\n- **Trois termes consécutifs $a, b, c$ :** {{trou:$a + c = 2b$}}.\n- **Somme de termes consécutifs ($p \\le n$) :**\n$$S = u_p + u_{p+1} + \\dots + u_n = \\dfrac{(n - p + 1)(u_p + u_n)}{2}$$",
          },
          {
            kind: "APP",
            titleAr: "الحد العام ومجموع متتالية حسابية",
            titleFr: "Terme général et somme arithmétique",
            contentAr:
              "لتكن $(u_n)_{n \\in \\mathbb{N}}$ متتالية حسابية أساسها $r = 4$ وحدها الأول $u_0 = 1$.\n1) حدد $u_n$ بدلالة $n$ ثم احسب $u_{20}$.\n2) هل العدد $2018$ حد من حدود هذه المتتالية؟\n3) احسب المجموع $S = u_0 + u_1 + \\dots + u_{20}$.",
            contentFr:
              "Soit $(u_n)_{n \\in \\mathbb{N}}$ arithmétique de raison $r = 4$ et de premier terme $u_0 = 1$.\n1) Exprimer $u_n$ en fonction de $n$ et calculer $u_{20}$.\n2) $2018$ est-il un terme de la suite ?\n3) Calculer $S = u_0 + u_1 + \\dots + u_{20}$.",
            answerLinesCount: 5,
            solutionAr:
              "1) $u_n = u_0 + nr = 1 + 4n$، ومنه $u_{20} = 1 + 4(20) = 81$.\n2) $1 + 4n = 2018 \\Leftrightarrow 4n = 2017 \\Leftrightarrow n = \\dfrac{2017}{4} = 504{,}25 \\notin \\mathbb{N}$، إذن $2018$ ليس حداً من حدود المتتالية.\n3) عدد الحدود $20 - 0 + 1 = 21$، ومنه $S = \\dfrac{21 \\times (1 + 81)}{2} = 21 \\times 41 = 861$.",
            solutionFr:
              "1) $u_n = 1 + 4n$, d'où $u_{20} = 81$.\n2) $1 + 4n = 2018 \\Leftrightarrow n = 504{,}25 \\notin \\mathbb{N}$ : non.\n3) $21$ termes, donc $S = \\dfrac{21 \\times (1 + 81)}{2} = 861$.",
          },
        ],
      },
      {
        titleAr: "المتتالية الهندسية",
        titleFr: "La suite géométrique",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "تعريف المتتالية الهندسية وخصائصها",
            titleFr: "Définition et formules de la suite géométrique",
            contentAr:
              "نقول إن $(v_n)_{n \\in I}$ **متتالية هندسية** أساسها العدد الحقيقي غير المنعدم $q$ إذا كان لكل $n \\in I$: $v_{n+1} = q \\times v_n$.\n- **الحد العام:** $v_n = v_p \\times q^{n-p}$. حالتان خاصتان: $v_n =$ {{trou:$v_0 \\times q^n$}} ؛ و $v_n =$ {{trou:$v_1 \\times q^{n-1}$}}.\n- **ثلاث حدود متتابعة $a, b, c$:** {{trou:$a \\times c = b^2$}}.\n- **مجموع حدود متتابعة ($p \\le n$ و $q \\neq 1$):**\n$$S = v_p + v_{p+1} + \\dots + v_n = v_p \\times \\dfrac{1 - q^{n - p + 1}}{1 - q}$$",
            contentFr:
              "Une suite $(v_n)_{n \\in I}$ est **géométrique** de raison $q \\neq 0$ si $(\\forall n \\in I),\\; v_{n+1} = q \\times v_n$.\n- **Terme général :** $v_n = v_p \\times q^{n-p}$, soit $v_n =$ {{trou:$v_0 \\times q^n$}} ou $v_n =$ {{trou:$v_1 \\times q^{n-1}$}}.\n- **Trois termes consécutifs $a, b, c$ :** {{trou:$a \\times c = b^2$}}.\n- **Somme ($p \\le n$ et $q \\neq 1$) :** $S = v_p \\times \\dfrac{1 - q^{n - p + 1}}{1 - q}$.",
          },
          {
            kind: "APP",
            titleAr: "دراسة متتالية هندسية وحساب مجموعها",
            titleFr: "Étude d'une suite géométrique et somme",
            contentAr:
              "لتكن $(V_n)_{n \\in \\mathbb{N}}$ المتتالية المعرفة بـ $V_n = \\dfrac{3^n}{2}$.\n1) بين أن $(V_n)$ متتالية هندسية أساسها $q = 3$ وحدد حدها الأول $V_0$.\n2) بين أن $S = V_0 + V_1 + \\dots + V_8 = \\dfrac{3^9 - 1}{4}$.",
            contentFr:
              "Soit $(V_n)_{n \\in \\mathbb{N}}$ définie par $V_n = \\dfrac{3^n}{2}$.\n1) Montrer que $(V_n)$ est géométrique de raison $q = 3$ et calculer $V_0$.\n2) Montrer que $S = V_0 + V_1 + \\dots + V_8 = \\dfrac{3^9 - 1}{4}$.",
            answerLinesCount: 4,
            solutionAr:
              "1) لكل $n \\in \\mathbb{N}$: $V_{n+1} = \\dfrac{3^{n+1}}{2} = 3 \\times \\dfrac{3^n}{2} = 3V_n$، إذن $(V_n)$ هندسية أساسها $q = 3$ و$V_0 = \\dfrac{3^0}{2} = \\dfrac{1}{2}$.\n2) عدد الحدود $8 - 0 + 1 = 9$ و$q = 3 \\neq 1$، إذن $S = \\dfrac{1}{2} \\times \\dfrac{1 - 3^9}{1 - 3} = \\dfrac{3^9 - 1}{4}$.",
            solutionFr:
              "1) $V_{n+1} = 3 V_n$, donc $(V_n)$ est géométrique de raison $q = 3$ et $V_0 = \\dfrac{1}{2}$.\n2) $9$ termes et $q = 3 \\neq 1$, d'où $S = \\dfrac{1}{2} \\times \\dfrac{1 - 3^9}{-2} = \\dfrac{3^9 - 1}{4}$.",
          },
        ],
      },
    ],
    summaryTable: {
      headersAr: ["المعيار", "المتتالية الحسابية $(u_n)$", "المتتالية الهندسية $(v_n)$"],
      headersFr: ["Critère", "Suite arithmétique $(u_n)$", "Suite géométrique $(v_n)$"],
      rowsAr: [
        ["التعريف الترجعي", "$u_{n+1} = u_n + r$", "$v_{n+1} = q \\times v_n$"],
        ["الحد العام ($p \\le n$)", "$u_n = u_p + (n - p)r$", "$v_n = v_p \\times q^{n - p}$"],
        [
          "مجموع الحدود من $p$ إلى $n$",
          "$\\dfrac{(n - p + 1)(u_p + u_n)}{2}$",
          "$v_p \\times \\dfrac{1 - q^{n - p + 1}}{1 - q} \\quad (q \\neq 1)$",
        ],
        ["ثلاث حدود متتابعة $a, b, c$", "$a + c = 2b$", "$a \\times c = b^2$"],
      ],
      rowsFr: [
        ["Relation de récurrence", "$u_{n+1} = u_n + r$", "$v_{n+1} = q \\times v_n$"],
        ["Terme général ($p \\le n$)", "$u_n = u_p + (n - p)r$", "$v_n = v_p \\times q^{n - p}$"],
        [
          "Somme des termes de $p$ à $n$",
          "$\\dfrac{(n - p + 1)(u_p + u_n)}{2}$",
          "$v_p \\times \\dfrac{1 - q^{n - p + 1}}{1 - q} \\quad (q \\neq 1)$",
        ],
        ["Trois termes consécutifs $a, b, c$", "$a + c = 2b$", "$a \\times c = b^2$"],
      ],
    },
    seriesBannerAr:
      "تضم هذه السلسلة تمارين تدريبية وتمارين مقتبسة من مواضيع الامتحانات الجهوية الموحدة، تغطي جميع فقرات درس المتتاليات العددية للأولى بكالوريا آداب وعلوم إنسانية.",
    seriesBannerFr:
      "Cette série regroupe des exercices progressifs et des sujets d'examens régionaux couvrant l'intégralité du chapitre des suites numériques.",
    exercises: [
      {
        tagAr: "تمرين تدريبي — متتالية حسابية ورتابة",
        tagFr: "Entraînement — Suite arithmétique et monotonie",
        introAr: "نعتبر المتتالية العددية $(u_n)_{n \\in \\mathbb{N}}$ المعرفة بـ: $u_n = \\dfrac{n + 3}{4}$.",
        introFr: "On considère la suite $(u_n)_{n \\in \\mathbb{N}}$ définie par : $u_n = \\dfrac{n + 3}{4}$.",
        questionsAr: [
          "احسب الحدود $u_0$ و$u_1$ و$u_6$.",
          "تحقق أن $(u_n)$ متتالية حسابية محدداً أساسها $r$، ثم استنتج رتابتها.",
          "احسب المجموع $S = u_1 + u_2 + \\dots + u_6$.",
        ],
        questionsFr: [
          "Calculer $u_0$, $u_1$ et $u_6$.",
          "Vérifier que $(u_n)$ est arithmétique en précisant sa raison $r$, puis déduire sa monotonie.",
          "Calculer la somme $S = u_1 + u_2 + \\dots + u_6$.",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "$u_0 = \\dfrac{3}{4}$ ؛ $u_1 = \\dfrac{1+3}{4} = 1$ ؛ $u_6 = \\dfrac{6+3}{4} = \\dfrac{9}{4}$.",
          "لكل $n \\in \\mathbb{N}$: $u_{n+1} - u_n = \\dfrac{n+4}{4} - \\dfrac{n+3}{4} = \\dfrac{1}{4}$. إذن $(u_n)$ حسابية أساسها $r = \\dfrac{1}{4} > 0$، فهي تزايدية قطعا.",
          "عدد الحدود $6 - 1 + 1 = 6$، ومنه $S = \\dfrac{6}{2}(u_1 + u_6) = 3\\left(1 + \\dfrac{9}{4}\\right) = \\dfrac{39}{4}$.",
        ],
        solutionsFr: [
          "$u_0 = \\dfrac{3}{4}$ ; $u_1 = 1$ ; $u_6 = \\dfrac{9}{4}$.",
          "$u_{n+1} - u_n = \\dfrac{1}{4} > 0$ : $(u_n)$ est arithmétique de raison $r = \\dfrac{1}{4}$ et strictement croissante.",
          "$6$ termes, donc $S = 3\\left(1 + \\dfrac{9}{4}\\right) = \\dfrac{39}{4}$.",
        ],
      },
      {
        tagAr: "متتالية حسابية — نمط امتحان جهوي",
        tagFr: "Suite arithmétique — Type Examen Régional",
        introAr: "لتكن $(u_n)_{n \\in \\mathbb{N}}$ متتالية حسابية أساسها $r = -2$ وحدها الأول $u_0 = 4$.",
        introFr: "Soit $(u_n)_{n \\in \\mathbb{N}}$ une suite arithmétique de raison $r = -2$ et de premier terme $u_0 = 4$.",
        questionsAr: [
          "عبر عن $u_n$ بدلالة $n$، ثم احسب $u_7$ و$u_{25}$.",
          "احسب المجموع $S = u_7 + u_8 + \\dots + u_{25}$.",
          "حدد العدد الصحيح الطبيعي $n$ بحيث يكون $u_n = -96$.",
        ],
        questionsFr: [
          "Exprimer $u_n$ en fonction de $n$, puis calculer $u_7$ et $u_{25}$.",
          "Calculer la somme $S = u_7 + u_8 + \\dots + u_{25}$.",
          "Déterminer l'entier naturel $n$ tel que $u_n = -96$.",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "$u_n = u_0 + nr = 4 - 2n$. ومنه $u_7 = 4 - 14 = -10$ و$u_{25} = 4 - 50 = -46$.",
          "عدد الحدود $25 - 7 + 1 = 19$ حداً، إذن $S = \\dfrac{19 \\times (-10 - 46)}{2} = 19 \\times (-28) = -532$.",
          "$4 - 2n = -96 \\Leftrightarrow 2n = 100 \\Leftrightarrow n = 50$.",
        ],
        solutionsFr: [
          "$u_n = 4 - 2n$, d'où $u_7 = -10$ et $u_{25} = -46$.",
          "$19$ termes, donc $S = \\dfrac{19 \\times (-56)}{2} = -532$.",
          "$4 - 2n = -96 \\Leftrightarrow n = 50$.",
        ],
      },
      {
        tagAr: "متتالية هندسية — نمط امتحان جهوي",
        tagFr: "Suite géométrique — Type Examen Régional",
        introAr: "نعتبر المتتالية الهندسية $(v_n)_{n \\in \\mathbb{N}}$ التي حدها الأول $v_0 = 2$ وأساسها $q = 3$.",
        introFr: "On considère la suite géométrique $(v_n)_{n \\in \\mathbb{N}}$ de premier terme $v_0 = 2$ et de raison $q = 3$.",
        questionsAr: [
          "احسب $v_1$ و$v_2$ و$v_4$.",
          "اكتب $v_n$ بدلالة $n$.",
          "احسب المجموع $S = v_1 + v_2 + \\dots + v_6$.",
        ],
        questionsFr: [
          "Calculer $v_1$, $v_2$ et $v_4$.",
          "Exprimer $v_n$ en fonction de $n$.",
          "Calculer la somme $S = v_1 + v_2 + \\dots + v_6$.",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "$v_1 = 2 \\times 3 = 6$ ؛ $v_2 = 6 \\times 3 = 18$ ؛ $v_4 = 2 \\times 3^4 = 162$.",
          "لكل $n \\in \\mathbb{N}$: $v_n = v_0 \\times q^n = 2 \\times 3^n$.",
          "عدد الحدود من $v_1$ إلى $v_6$ هو $6$ حدود و$v_1 = 6$، إذن $S = 6 \\times \\dfrac{1 - 3^6}{1 - 3} = 3 \\times 728 = 2184$.",
        ],
        solutionsFr: [
          "$v_1 = 6$ ; $v_2 = 18$ ; $v_4 = 162$.",
          "$v_n = 2 \\times 3^n$.",
          "$6$ termes à partir de $v_1 = 6$ : $S = 6 \\times \\dfrac{1 - 729}{-2} = 2184$.",
        ],
      },
      {
        tagAr: "امتحان جهوي — متتالية مساعدة",
        tagFr: "Examen Régional — Suite auxiliaire",
        introAr: "نعتبر المتتالية العددية $(u_n)_{n \\in \\mathbb{N}}$ المعرفة بـ $u_0 = 1$ و$u_{n+1} = 2u_n + 3$ لكل $n \\in \\mathbb{N}$، ونضع $v_n = u_n + 3$.",
        introFr: "Soit $(u_n)_{n \\in \\mathbb{N}}$ définie par $u_0 = 1$ et $u_{n+1} = 2u_n + 3$, et soit $v_n = u_n + 3$.",
        questionsAr: [
          "احسب $u_1$ و$u_2$ ثم احسب $v_0$.",
          "بين أن $(v_n)$ متتالية هندسية أساسها $q = 2$، ثم اكتب $v_n$ بدلالة $n$ واستنتج أن $u_n = 4 \\times 2^n - 3$ واحسب $u_5$.",
          "احسب المجموع $T = v_0 + v_1 + \\dots + v_6$، ثم استنتج قيمة المجموع $S = u_0 + u_1 + \\dots + u_6$.",
        ],
        questionsFr: [
          "Calculer $u_1$, $u_2$ puis $v_0$.",
          "Montrer que $(v_n)$ est géométrique de raison $q = 2$, exprimer $v_n$ puis $u_n = 4 \\times 2^n - 3$ et calculer $u_5$.",
          "Calculer $T = v_0 + v_1 + \\dots + v_6$ et en déduire $S = u_0 + u_1 + \\dots + u_6$.",
        ],
        answerLinesCount: 6,
        solutionsAr: [
          "$u_1 = 2(1)+3 = 5$ ؛ $u_2 = 2(5)+3 = 13$ ؛ و$v_0 = u_0 + 3 = 4$.",
          "$v_{n+1} = u_{n+1} + 3 = 2u_n + 6 = 2(u_n + 3) = 2v_n$ : هندسية أساسها $q=2$. ومنه $v_n = 4 \\times 2^n$ و$u_n = 4 \\times 2^n - 3$، و$u_5 = 4 \\times 32 - 3 = 125$.",
          "$T = 4 \\times \\dfrac{1 - 2^7}{1 - 2} = 4 \\times 127 = 508$. وبما أن $u_k = v_k - 3$ (لـ $7$ حدود) فإن $S = 508 - 7 \\times 3 = 487$.",
        ],
        solutionsFr: [
          "$u_1 = 5$, $u_2 = 13$ et $v_0 = 4$.",
          "$v_{n+1} = 2(u_n+3) = 2v_n$, donc $v_n = 4 \\times 2^n$, $u_n = 4 \\times 2^n - 3$ et $u_5 = 125$.",
          "$T = 4(2^7 - 1) = 508$ et $S = T - 7 \\times 3 = 487$.",
        ],
      },
      {
        tagAr: "مسألة تطبيقية — نمط امتحان جهوي",
        tagFr: "Problème concret — Type Examen Régional",
        introAr: "في سنة $2024$، بلغ عدد المنخرطين في جمعية ثقافية $400$ منخرط، ويرتفع هذا العدد بنسبة $5\\%$ كل سنة. نرمز بـ $P_n$ لعدد المنخرطين سنة $(2024 + n)$ حيث $P_0 = 400$.",
        introFr: "En $2024$, une association culturelle compte $400$ adhérents, et cet effectif augmente de $5\\%$ par an. On note $P_n$ l'effectif en $(2024 + n)$ avec $P_0 = 400$.",
        questionsAr: [
          "احسب $P_1$ و$P_2$.",
          "بين أن $P_{n+1} = 1{,}05\\,P_n$ لكل $n \\in \\mathbb{N}$، واستنتج طبيعة المتتالية $(P_n)$ وأساسها.",
          "اكتب $P_n$ بدلالة $n$، ثم قدر عدد المنخرطين سنة $2030$ (علماً أن $1{,}05^6 \\approx 1{,}34$).",
        ],
        questionsFr: [
          "Calculer $P_1$ et $P_2$.",
          "Montrer que $P_{n+1} = 1{,}05\\,P_n$ et en déduire la nature et la raison de $(P_n)$.",
          "Exprimer $P_n$ en fonction de $n$ et estimer l'effectif en $2030$ (on donne $1{,}05^6 \\approx 1{,}34$).",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "$P_1 = 400 \\times 1{,}05 = 420$ منخرطاً ؛ $P_2 = 420 \\times 1{,}05 = 441$ منخرطاً.",
          "الزيادة بنسبة $5\\%$ تعني الضرب في $1 + \\dfrac{5}{100} = 1{,}05$، إذن $P_{n+1} = 1{,}05\\,P_n$، ومنه $(P_n)$ هندسية أساسها $q = 1{,}05$ وحدها الأول $P_0 = 400$.",
          "$P_n = 400 \\times (1{,}05)^n$. سنة $2030$ توافق $n = 6$، إذن $P_6 \\approx 400 \\times 1{,}34 = 536$ منخرطاً.",
        ],
        solutionsFr: [
          "$P_1 = 420$ adhérents et $P_2 = 441$ adhérents.",
          "Une hausse de $5\\%$ multiplie par $1 + 0{,}05 = 1{,}05$, donc $(P_n)$ est géométrique de raison $q = 1{,}05$.",
          "$P_n = 400 \\times (1{,}05)^n$, et en $2030$ ($n=6$) : $P_6 \\approx 400 \\times 1{,}34 = 536$ adhérents.",
        ],
      },
    ],
  },

  // =========================================================================
  // 2. التعداد وحساب الاحتمالات — سلك الآداب (1BAC_LETTRES & 2BAC_LETTRES)
  // =========================================================================
  {
    id: "denombrement_probabilites_lettres",
    match: /تعداد|d[ée]nombrement|احتمالات|probabilit/i,
    trackFilter: /1BAC_LETTRES|2BAC_LETTRES|1BAC_ECO|2BAC_ECO/i,
    lessonNumberLabelAr: "الدرس الخامس",
    lessonNumberLabelFr: "Chapitre V",
    chapterTitleAr: "التعداد وحساب الاحتمالات",
    chapterTitleFr: "Dénombrement et calcul des probabilités",
    hoursLabelAr: "10 ساعات",
    hoursLabelFr: "10 heures",
    orientationsAr: [
      "الانطلاق من شجرة الاختيارات والوضعيات الملموسة (صناديق الكرات، اللجان الثقافية، البطاقات) لتمييز أنواع السحب الثلاثة.",
      "تدريب متعلمي سلك الآداب على الربط المباشر بين صيغة السحب في نص التمرين والأداة الرياضية الموافقة ($n^p$ أو $A_n^p$ أو $C_n^p$).",
      "في حساب الاحتمالات، التركيز على فرضية تساوي الاحتمالات $P(A) = \\frac{\\text{Card}(A)}{\\text{Card}(\\Omega)}$ والأحداث المتضادة والمستقلة.",
    ],
    orientationsFr: [
      "S'appuyer sur des arbres de choix et des tirages d'urnes pour distinguer clairement les trois modes de tirage.",
      "Associer explicitement le vocabulaire de l'énoncé (simultanément, successivement sans/avec remise) à l'outil $C_n^p$, $A_n^p$ ou $n^p$.",
      "En probabilités, privilégier les situations d'équiprobabilité et le calcul d'espérance mathématique.",
    ],
    capacitiesAr: [
      "توظيف المبدأ الأساسي للتعداد وشجرة الاختيارات في وضعيات تعدادية بسيطة.",
      "التمييز الدقيق بين السحب بالتتابع بإحلال ($n^p$) وبالتتابع بدون إحلال ($A_n^p$) والسحب التآني ($C_n^p$).",
      "حساب احتمالات الأحداث في وضعية تساوي الاحتمالات وتوظيف الحدث المضاد $\\overline{A}$.",
    ],
    capacitiesFr: [
      "Utiliser le principe fondamental du dénombrement et les arbres de choix.",
      "Distinguer tirages avec remise ($n^p$), sans remise ($A_n^p$) et simultanés ($C_n^p$).",
      "Calculer la probabilité d'événements sous hypothèse d'équiprobabilité.",
    ],
    sections: [
      {
        titleAr: "المبدأ الأساسي للتعداد وأنواع السحب الثلاثة",
        titleFr: "Principe fondamental et les trois modes de tirage",
        blocks: [
          {
            kind: "ACT",
            titleAr: "شجرة الاختيارات وتكوين اللجان",
            titleFr: "Arbre de choix et tirages",
            contentAr:
              "تضم خزانة فصل آداب $4$ روايات عربية و$3$ دواوين شعرية. يريد تلميذ اختيار رواية واحدة وديوان شعري واحد للمطالعة:\n- عدد طرق اختيار الرواية هو {{trou:$4$}} وعدد طرق اختيار الديوان هو {{trou:$3$}}.\n- حسب مبدأ الجداء، عدد الاختيارات الممكنة هو: {{trou:$4 \\times 3 = 12$}} اختياراً.",
            contentFr:
              "Une bibliothèque contient $4$ romans et $3$ recueils de poésie. Pour choisir $1$ roman et $1$ recueil :\n- Choix du roman : {{trou:$4$}} ; choix du recueil : {{trou:$3$}} ; total : {{trou:$4 \\times 3 = 12$}} choix.",
            profNoteAr:
              "المدة المقترحة: 15 دقيقة. نبه التلاميذ إلى أن حرف الواو (اختيار مرحلة أولى وَمرحلة ثانية) يترجم بالجداء ($\\times$)، بينما حرف (أو) لحالتين منفصلتين يترجم بالجمع ($+$).",
            profNoteFr:
              "Insister sur la traduction opératoire : « ET » (étapes successives) correspond au produit ($\\times$), « OU » (cas disjoints) à la somme ($+$).",
            figureKind: "COUNTING_TREE_DIAGRAM",
          },
          {
            kind: "THEO",
            titleAr: "القاعدة الذهبية لأنواع السحب من صندوق يضم $n$ كرة",
            titleFr: "Règle d'or des trois tirages de $p$ boules parmi $n$",
            contentAr:
              "نسحب $p$ عنصراً من بين $n$ عنصراً ($p \\le n$):\n1) **سحب تآني (في آن واحد):** الترتيب غير مهم وبدون تكرار $\\leftarrow$ نستعمل التأليفات {{trou:$C_n^p = \\dfrac{A_n^p}{p!}$}}.\n2) **سحب بالتتابع وبدون إحلال:** الترتيب مهم وبدون تكرار $\\leftarrow$ نستعمل الترتيبات {{trou:$A_n^p = n(n-1)\\dots(n-p+1)$}}.\n3) **سحب بالتتابع وبإحلال:** الترتيب مهم ومع إمكانية التكرار $\\leftarrow$ عدد السحبات هو {{trou:$n^p$}}.",
            contentFr:
              "Lors du tirage de $p$ éléments parmi $n$ :\n1) **Tirage simultané** (sans ordre) : combinaisons {{trou:$C_n^p = \\dfrac{A_n^p}{p!}$}}.\n2) **Successivement et sans remise** (ordre, sans répétition) : arrangements {{trou:$A_n^p$}}.\n3) **Successivement et avec remise** (ordre, avec répétition) : {{trou:$n^p$}}.",
          },
          {
            kind: "APP",
            titleAr: "حساب $A_n^p$ و $C_n^p$ وتطبيق السحب التآني",
            titleFr: "Calculs directs et tirage simultané",
            contentAr: "احسب الأعداد الآتية بدون خطأ، ثم حدد عدد السحبات الممكنة لـ $3$ كرات في آن واحد من كيس به $8$ كرات:",
            contentFr: "Calculer les expressions suivantes et le nombre de tirages simultanés de $3$ boules parmi $8$ :",
            multicolsCount: 3,
            itemsAr: ["$A_5^2$ و $4!$", "$C_6^2$ و $C_7^1$", "$C_8^3$"],
            itemsFr: ["$A_5^2$ et $4!$", "$C_6^2$ et $C_7^1$", "$C_8^3$"],
            answerLinesCount: 3,
            solutionAr:
              "1) $A_5^2 = 5 \\times 4 = 20$ و$4! = 24$. 2) $C_6^2 = \\dfrac{6 \\times 5}{2} = 15$ و$C_7^1 = 7$. 3) $\\text{Card}(\\Omega) = C_8^3 = \\dfrac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$ سحبة.",
            solutionFr:
              "1) $A_5^2 = 20$, $4! = 24$. 2) $C_6^2 = 15$, $C_7^1 = 7$. 3) $\\text{Card}(\\Omega) = C_8^3 = 56$ tirages.",
          },
        ],
      },
      {
        titleAr: "حساب الاحتمالات في وضعية تساوي الاحتمالات",
        titleFr: "Probabilités sous hypothèse d'équiprobabilité",
        blocks: [
          {
            kind: "PROPO",
            titleAr: "احتمال حدث والحدث المضاد",
            titleFr: "Probabilité d'un événement et événement contraire",
            contentAr:
              "عندما تكون جميع الإمكانيات متساوية الاحتمال (كرات لا يمكن التمييز بينها باللمس)، فإن احتمال حدث $A$ هو:\n$$P(A) = \\dfrac{\\text{Card}(A)}{\\text{Card}(\\Omega)}$$\n- احتمال الحدث المضاد $\\overline{A}$ (مثلاً «الحصول على كرة خضراء على الأقل» مضاد لـ «عدم الحصول على أي كرة خضراء») هو: $P(\\overline{A}) =$ {{trou:$1 - P(A)$}}.\n- لكل حدثين $A$ و$B$: $P(A \\cup B) =$ {{trou:$P(A) + P(B) - P(A \\cap B)$}}.",
            contentFr:
              "En situation d'équiprobabilité : $P(A) = \\dfrac{\\text{Card}(A)}{\\text{Card}(\\Omega)}$.\n- Événement contraire : $P(\\overline{A}) =$ {{trou:$1 - P(A)$}}.\n- Réunion : $P(A \\cup B) =$ {{trou:$P(A) + P(B) - P(A \\cap B)$}}.",
          },
        ],
      },
    ],
    summaryTable: {
      headersAr: ["نوع السحب ($p$ من بين $n$)", "أهمية الترتيب", "عدد الإمكانيات $\\text{Card}(\\Omega)$"],
      headersFr: ["Mode de tirage ($p$ parmi $n$)", "Ordre", "Nombre de cas $\\text{Card}(\\Omega)$"],
      rowsAr: [
        ["في آن واحد (تآنياً)", "غير مهم (معامل الترتيب $= 1$)", "$C_n^p = \\dfrac{n!}{p!(n-p)!}$"],
        ["بالتتابع وبدون إحلال", "مهم (معامل الترتيب مختلف)", "$A_n^p = n(n-1)\\dots(n-p+1)$"],
        ["بالتتابع وبإحلال", "مهم مع تكرار", "$n^p$"],
      ],
      rowsFr: [
        ["Simultanément", "Sans importance", "$C_n^p$"],
        ["Successivement sans remise", "Important (sans répétition)", "$A_n^p$"],
        ["Successivement avec remise", "Important (avec répétition)", "$n^p$"],
      ],
    },
    seriesBannerAr:
      "تمارين مقتبسة من الامتحانات الجهوية (أولى باك آداب) والوطنية (ثانية باك آداب) حول السحب من الصناديق وتكوين اللجان وحساب الاحتمالات.",
    seriesBannerFr:
      "Exercices types d'examens régionaux et nationaux (Filières Littéraires) sur le dénombrement et les probabilités.",
    exercises: [
      {
        tagAr: "سحب في آن واحد — نمط امتحان جهوي / وطني",
        tagFr: "Tirage simultané — Type Examen Régional / National",
        introAr: "يحتوي صندوق على $9$ كرات لا يمكن التمييز بينها باللمس: $5$ كرات حمراء و$4$ كرات خضراء. نسحب عشوائياً وفي آن واحد $3$ كرات من الصندوق.",
        introFr: "Une urne contient $5$ boules rouges et $4$ boules vertes indiscernables au toucher. On tire simultanément $3$ boules.",
        questionsAr: [
          "بين أن عدد السحبات الممكنة هو $\\text{Card}(\\Omega) = 84$.",
          "احسب عدد السحبات (واحتمال الحدث $A$): «الحصول على $3$ كرات من نفس اللون».",
          "احسب عدد السحبات (واحتمال الحدث $B$): «الحصول على كرة خضراء واحدة على الأقل».",
        ],
        questionsFr: [
          "Montrer que $\\text{Card}(\\Omega) = 84$.",
          "Déterminer le cardinal (et la probabilité) de $A$ : « obtenir $3$ boules de même couleur ».",
          "Déterminer le cardinal (et la probabilité) de $B$ : « obtenir au moins une boule verte ».",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "السحب تآني لـ $3$ كرات من أصل $9$: $\\text{Card}(\\Omega) = C_9^3 = \\dfrac{9 \\times 8 \\times 7}{3 \\times 2 \\times 1} = 84$.",
          "$3$ حمراء أو $3$ خضراء: $\\text{Card}(A) = C_5^3 + C_4^3 = 10 + 4 = 14$، ومنه $P(A) = \\dfrac{14}{84} = \\dfrac{1}{6}$.",
          "الحدث المضاد $\\overline{B}$ هو «عدم الحصول على أي كرة خضراء» أي $3$ حمراء: $\\text{Card}(\\overline{B}) = C_5^3 = 10$، إذن $\\text{Card}(B) = 84 - 10 = 74$ و$P(B) = 1 - \\dfrac{10}{84} = \\dfrac{37}{42}$.",
        ],
        solutionsFr: [
          "$\\text{Card}(\\Omega) = C_9^3 = 84$.",
          "$\\text{Card}(A) = C_5^3 + C_4^3 = 10 + 4 = 14$, soit $P(A) = \\dfrac{14}{84} = \\dfrac{1}{6}$.",
          "Par passage au contraire $\\overline{B}$ (« $3$ rouges ») : $\\text{Card}(B) = 84 - C_5^3 = 74$ et $P(B) = \\dfrac{37}{42}$.",
        ],
      },
      {
        tagAr: "سحب بالتتابع بدون إحلال — نمط امتحان جهوي",
        tagFr: "Tirage successif sans remise — Type Examen Régional",
        introAr: "نريد تكوين مكتب جمعية ثقافية مكون من رئيس ونائب رئيس وأمين مال من بين $10$ مترشحين ($6$ إناث و$4$ ذكور).",
        introFr: "On forme un bureau (président, vice-président, trésorier) parmi $10$ candidats ($6$ femmes et $4$ hommes).",
        questionsAr: [
          "ما هو عدد المكاتب الممكن تكوينها؟",
          "ما هو عدد المكاتب التي يكون أعضاؤها الثلاثة من الإناث؟",
          "ما هو عدد المكاتب التي تترأسها أنثى؟",
        ],
        questionsFr: [
          "Quel est le nombre total de bureaux possibles ?",
          "Combien de bureaux sont composés uniquement de femmes ?",
          "Combien de bureaux ont une femme pour présidente ?",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "المهام محددة ومختلفة (الترتيب مهم وبدون تكرار): $A_{10}^3 = 10 \\times 9 \\times 8 = 720$ مكتباً.",
          "اختيار $3$ إناث مرتبات من أصل $6$: $A_6^3 = 6 \\times 5 \\times 4 = 120$ مكتباً.",
          "اختيار الرئيسة من بين $6$ إناث ($6$ طرق) ثم المنصبين الباقيين من بين $9$ مترشحين متبقين ($A_9^2 = 72$): $6 \\times 72 = 432$ مكتباً.",
        ],
        solutionsFr: [
          "Rôles distincts (ordre sans répétition) : $A_{10}^3 = 720$ bureaux.",
          "$A_6^3 = 120$ bureaux exclusivement féminins.",
          "$6 \\times A_9^2 = 6 \\times 72 = 432$ bureaux présidés par une femme.",
        ],
      },
    ],
  },

  // =========================================================================
  // 3. المعادلات والمتراجحات والنظمات والحساب العددي التناسبي (1BAC_LETTRES & TCLSH)
  // =========================================================================
  {
    id: "equations_systemes_proportion_lettres",
    match: /معادلات|متراجحات|نظمات|[ée]quations|syst[èe]mes|تناسب|نسب\s+مئوية/i,
    trackFilter: /1BAC_LETTRES|TCLSH/i,
    lessonNumberLabelAr: "الدرس الثاني",
    lessonNumberLabelFr: "Chapitre II",
    chapterTitleAr: "المعادلات والمتراجحات والنظمات والمسائل التناسبية",
    chapterTitleFr: "Équations, inéquations, systèmes et proportionnalité",
    hoursLabelAr: "9 ساعات",
    hoursLabelFr: "9 heures",
    orientationsAr: [
      "تمكين متعلمي سلك الآداب من ضبط حل معادلات ومتراجحات الدرجة الثانية بالمميز $\\Delta$ وبناء جدول الإشارة بدون أخطاء.",
      "حل نظمات معادلتين خطيتين بمجهولين بطريقة المحددة (كرامر) واستثمارها في ترييض مسائل التسعير والنسب المئوية للامتحان الجهوي.",
    ],
    orientationsFr: [
      "Maîtriser la résolution de $ax^2+bx+c=0$ via $\\Delta$, le tableau de signe du trinôme et la méthode de Cramer pour les systèmes $2\\times 2$.",
      "Traduire et résoudre des problèmes concrets de tarification et de pourcentages (sujets d'Examen Régional).",
    ],
    capacitiesAr: [
      "حل المعادلة $ax^2 + bx + c = 0$ وتعميل ثلاثية الحدود ودراسة إشارتها لحل المتراجحات.",
      "حل نظمة معادلتين من الدرجة الأولى بمجهولين بطريقة المحددة $\\Delta$.",
      "ترييض وحل مسائل حياتية وتجارية توظف النظمات والنسب المئوية.",
    ],
    capacitiesFr: [
      "Résoudre $ax^2+bx+c=0$, factoriser le trinôme et dresser son tableau de signe.",
      "Résoudre un système linéaire $2\\times 2$ par la méthode des déterminants.",
      "Modéliser des problèmes concrets de gestion et de pourcentages.",
    ],
    sections: [
      {
        titleAr: "معادلات ومتراجحات الدرجة الثانية بمجهول واحد",
        titleFr: "Équations et inéquations du second degré",
        blocks: [
          {
            kind: "THEO",
            titleAr: "المميز $\\Delta$ وجذور وإشارة ثلاثية الحدود $ax^2 + bx + c$ ($a \\neq 0$)",
            titleFr: "Discriminant $\\Delta$, racines et signe du trinôme",
            contentAr:
              "نضع المميز $\\Delta =$ {{trou:$b^2 - 4ac$}}:\n- إذا كان $\\Delta < 0$: المعادلة لا تقبل حلاً في $\\mathbb{R}$، وإشارة $ax^2+bx+c$ هي {{trou:إشارة $a$ على $\\mathbb{R}$}}.\n- إذا كان $\\Delta = 0$: المعادلة تقبل حلاً مزدوجاً $x_0 =$ {{trou:$-\\dfrac{b}{2a}$}}.\n- إذا كان $\\Delta > 0$: المعادلة تقبل حلين مختلفين $x_1 = \\dfrac{-b - \\sqrt{\\Delta}}{2a}$ و$x_2 = \\dfrac{-b + \\sqrt{\\Delta}}{2a}$، وتكون إشارة ثلاثية الحدود **عكس إشارة $a$ داخل الجذرين** ونفس إشارة $a$ خارجهما.",
            contentFr:
              "On calcule $\\Delta =$ {{trou:$b^2 - 4ac$}} :\n- Si $\\Delta < 0$ : pas de racine réelle, signe de {{trou:$a$ sur $\\mathbb{R}$}}.\n- Si $\\Delta = 0$ : racine double $x_0 =$ {{trou:$-\\dfrac{b}{2a}$}}.\n- Si $\\Delta > 0$ : deux racines $x_1, x_2$, et le trinôme est du **signe de $-a$ entre les racines**.",
          },
          {
            kind: "APP",
            titleAr: "حل معادلة ومتراجحة من الدرجة الثانية",
            titleFr: "Équation et inéquation du second degré",
            contentAr:
              "1) حل في $\\mathbb{R}$ المعادلة: $x^2 - 5x + 6 = 0$.\n2) ضع جدول إشارة $x^2 - 5x + 6$ ثم استنتج حلول المتراجحة $x^2 - 5x + 6 \\le 0$.",
            contentFr:
              "1) Résoudre dans $\\mathbb{R}$ : $x^2 - 5x + 6 = 0$.\n2) Dresser le tableau de signe et résoudre $x^2 - 5x + 6 \\le 0$.",
            answerLinesCount: 4,
            solutionAr:
              "1) $\\Delta = (-5)^2 - 4(1)(6) = 25 - 24 = 1 > 0$. الحلان هما $x_1 = \\dfrac{5-1}{2} = 2$ و$x_2 = \\dfrac{5+1}{2} = 3$، أي $S_1 = \\{2; 3\\}$.\n2) بما أن $a = 1 > 0$ فإن $x^2 - 5x + 6 \\le 0$ داخل الجذرين، إذن $S_2 = [2; 3]$.",
            solutionFr:
              "1) $\\Delta = 1 > 0$, racines $x_1 = 2$ et $x_2 = 3$, donc $S_1 = \\{2; 3\\}$.\n2) Comme $a = 1 > 0$, $x^2-5x+6 \\le 0$ entre les racines : $S_2 = [2; 3]$.",
          },
        ],
      },
      {
        titleAr: "نظمات معادلتين من الدرجة الأولى بمجهولين (طريقة المحددة)",
        titleFr: "Systèmes linéaires de deux équations à deux inconnues",
        blocks: [
          {
            kind: "PROPO",
            titleAr: "قاعدة كرامر (طريقة المحددات)",
            titleFr: "Méthode de Cramer",
            contentAr:
              "للنظمة $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$ نحسب المحددة الرئيسية $\\Delta = ab' - a'b$:\nإذا كان $\\Delta \\neq 0$ فإن النظمة تقبل زوجاً وحيداً $(x; y)$ من الحلول حيث:\n$$x = \\dfrac{\\Delta_x}{\\Delta} = \\dfrac{cb' - c'b}{\\Delta} \\qquad \\text{و} \\qquad y = \\dfrac{\\Delta_y}{\\Delta} = \\dfrac{ac' - a'c}{\\Delta}$$",
            contentFr:
              "Pour $\\begin{cases} ax + by = c \\\\ a'x + b'y = c' \\end{cases}$, si $\\Delta = ab' - a'b \\neq 0$, le système admet un unique couple solution $(x;y)$ avec $x = \\dfrac{\\Delta_x}{\\Delta}$ et $y = \\dfrac{\\Delta_y}{\\Delta}$.",
          },
        ],
      },
    ],
    summaryTable: {
      headersAr: ["الأداة الجبرية", "الصيغة المرجعية", "القاعدة العملية للامتحان الجهوي"],
      headersFr: ["Outil", "Formule", "Règle pratique"],
      rowsAr: [
        ["مميز الدرجة الثانية", "$\\Delta = b^2 - 4ac$", "إذا $\\Delta > 0$: عكس إشارة $a$ بين $x_1$ و$x_2$"],
        ["نظمة كرامر ($\\Delta \\neq 0$)", "$x = \\dfrac{\\Delta_x}{\\Delta}$ ؛ $y = \\dfrac{\\Delta_y}{\\Delta}$", "$\\Delta = ab' - a'b$"],
        ["تخفيض / زيادة بنسبة $t\\%$", "$P_1 = P_0\\left(1 \\pm \\dfrac{t}{100}\\right)$", "نضرب في $(1 - \\frac{t}{100})$ عند التخفيض"],
      ],
      rowsFr: [
        ["Trinôme $ax^2+bx+c$", "$\\Delta = b^2 - 4ac$", "Signe de $-a$ entre les racines"],
        ["Système de Cramer", "$x = \\Delta_x/\\Delta$, $y = \\Delta_y/\\Delta$", "$\\Delta = ab' - a'b \\neq 0$"],
        ["Variation de $t\\%$", "$P_1 = P_0(1 \\pm t/100)$", "Coefficient multiplicateur"],
      ],
    },
    seriesBannerAr: "سلسلة تمارين مقتبسة من التمرين الأول للامتحانات الجهوية الموحدة (أولى باك آداب وعلوم إنسانية).",
    seriesBannerFr: "Série d'exercices extraits de l'Exercice 1 des Examens Régionaux (1ère Bac Lettres).",
    exercises: [
      {
        tagAr: "معادلات ومتراجحات — امتحان جهوي",
        tagFr: "Équations et inéquations — Examen Régional",
        introAr: "نعتبر حدودية الدرجة الثانية $P(x) = 2x^2 - 7x + 3$.",
        introFr: "On considère le trinôme $P(x) = 2x^2 - 7x + 3$.",
        questionsAr: [
          "حل في $\\mathbb{R}$ المعادلة $2x^2 - 7x + 3 = 0$ ثم عمل $P(x)$.",
          "حل في $\\mathbb{R}$ المتراجحة $2x^2 - 7x + 3 > 0$.",
          "استنتج حلول المعادلة $2(x+1)^2 - 7(x+1) + 3 = 0$.",
        ],
        questionsFr: [
          "Résoudre dans $\\mathbb{R}$ l'équation $2x^2 - 7x + 3 = 0$ et factoriser $P(x)$.",
          "Résoudre dans $\\mathbb{R}$ l'inéquation $2x^2 - 7x + 3 > 0$.",
          "En déduire les solutions de $2(x+1)^2 - 7(x+1) + 3 = 0$.",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "$\\Delta = 49 - 24 = 25 > 0$، فالحلان $x_1 = \\dfrac{7-5}{4} = \\dfrac{1}{2}$ و$x_2 = \\dfrac{7+5}{4} = 3$. والتعميل $P(x) = 2\\left(x - \\dfrac{1}{2}\\right)(x - 3)$.",
          "$a = 2 > 0$ إذن $P(x) > 0$ خارج الجذرين: $S = \\left]-\\infty; \\dfrac{1}{2}\\right[ \\cup ]3; +\\infty[$.",
          "بوضع $X = x + 1$ نجد $X = \\dfrac{1}{2}$ أو $X = 3$، ومنه $x = -\\dfrac{1}{2}$ أو $x = 2$.",
        ],
        solutionsFr: [
          "$\\Delta = 25$, racines $x_1 = \\dfrac{1}{2}$ et $x_2 = 3$ ; $P(x) = 2\\left(x-\\dfrac{1}{2}\\right)(x-3)$.",
          "$S = \\left]-\\infty; \\dfrac{1}{2}\\right[ \\cup ]3; +\\infty[$.",
          "Avec $X = x+1 \\in \\{\\frac{1}{2}; 3\\}$, on obtient $x = -\\dfrac{1}{2}$ ou $x = 2$.",
        ],
      },
      {
        tagAr: "نظمة ومسألة تسعير — امتحان جهوي",
        tagFr: "Système et problème concret — Examen Régional",
        introAr: "نعتبر النظمة $(S) : \\begin{cases} x + y = 35 \\\\ 20x + 15y = 600 \\end{cases}$.",
        introFr: "On considère le système $(S) : \\begin{cases} x + y = 35 \\\\ 20x + 15y = 600 \\end{cases}$.",
        questionsAr: [
          "حل في $\\mathbb{R}^2$ النظمة $(S)$ بطريقة المحددة.",
          "اشترت مكتبة مدرسية $35$ كتاباً موزعة بين قواميس ثمن الواحد منها $80$ درهماً وروايات ثمن الواحدة منها $60$ درهماً بمبلغ إجمالي قدره $2400$ درهم. حدد عدد القواميس وعدد الروايات.",
        ],
        questionsFr: [
          "Résoudre dans $\\mathbb{R}^2$ le système $(S)$ par la méthode des déterminants.",
          "Une bibliothèque achète $35$ ouvrages (dictionnaires à $80$ DH et romans à $60$ DH) pour un montant total de $2400$ DH. Déterminer le nombre de dictionnaires et de romans.",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "$\\Delta = 15 - 20 = -5 \\neq 0$، $\\Delta_x = 35(15) - 600 = 525 - 600 = -75$، و$\\Delta_y = 600 - 35(20) = -100$. إذن $x = \\dfrac{-75}{-5} = 15$ و$y = \\dfrac{-100}{-5} = 20$، أي $S = \\{(15; 20)\\}$.",
          "ليكن $x$ عدد القواميس و$y$ عدد الروايات: لدينا $x + y = 35$ و$80x + 60y = 2400$. بقسمة المعادلة الثانية على $4$ نجد $20x + 15y = 600$ وهي النظمة $(S)$! إذن اشترت المكتبة $15$ قاموساً و$20$ رواية.",
        ],
        solutionsFr: [
          "$\\Delta = -5$, $\\Delta_x = -75$, $\\Delta_y = -100$, d'où $x = 15$ et $y = 20$ : $S = \\{(15; 20)\\}$.",
          "Le problème se traduit par $x + y = 35$ et $80x + 60y = 2400 \\Leftrightarrow 20x + 15y = 600$, soit $15$ dictionnaires et $20$ romans.",
        ],
      },
    ],
  },

  // =========================================================================
  // 3-ب. الدالة اللوغاريتمية النيبيرية — الثانية بكالوريا آداب وعلوم إنسانية
  // =========================================================================
  {
    id: "logarithme_2bac_lettres",
    match: /لوغاريتم|logarithme/i,
    trackFilter: /2BAC_LETTRES/i,
    lessonNumberLabelAr: "الدرس الثالث",
    lessonNumberLabelFr: "Chapitre III",
    chapterTitleAr: "الدالة اللوغاريتمية النيبيرية",
    chapterTitleFr: "La fonction logarithme népérien",
    hoursLabelAr: "12 ساعة",
    hoursLabelFr: "12 heures",
    orientationsAr: [
      "تقديم الدالة $\\ln$ على المجال $]0;+\\infty[$ باعتبارها الدالة الأصلية للدالة $x \\mapsto \\frac{1}{x}$ التي تنعدم في $1$، مع التركيز على القواعد الجبرية وحل المعادلات والمتراجحات.",
      "الحرص الدائم على تحديد مجموعة تعريف المعادلة أو المتراجحة ($u(x) > 0$) قبل تطبيق خصائص $\\ln$.",
    ],
    orientationsFr: [
      "Introduire $\\ln$ sur $]0;+\\infty[$ par ses propriétés algébriques, ses limites fondamentales et sa dérivée $\\frac{1}{x}$.",
      "Exiger la détermination préalable du domaine d'existence ($u(x) > 0$) avant toute résolution d'équation ou d'inéquation.",
    ],
    capacitiesAr: [
      "تبسيط تعابير عددية وجبرية باستعمال الخاصيات الأساسية للدالة $\\ln$.",
      "حل معادلات ومتراجحات تتضمن $\\ln x$ وتحديد نهايات ومشتقة الدوال المشتملة على $\\ln$.",
      "دراسة وتمثيل دوال عددية تتضمن $\\ln x$ على نمط الامتحان الوطني الموحد.",
    ],
    capacitiesFr: [
      "Simplifier des expressions à l'aide des propriétés algébriques de $\\ln$.",
      "Résoudre équations et inéquations logarithmiques et calculer limites et dérivées.",
      "Étudier et représenter une fonction comportant $\\ln x$ (Type Examen National).",
    ],
    sections: [
      {
        titleAr: "تعريف الدالة $\\ln$ والخاصيات الجبرية والمعادلات",
        titleFr: "Définition, propriétés algébriques et équations",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "مجموعة التعريف، القيم المميزة والخاصيات الجبرية",
            titleFr: "Domaine, valeurs remarquables et règles algébriques",
            contentAr:
              "الدالة اللوغاريتمية النيبيرية $x \\mapsto \\ln(x)$ معرفة وقابلة للاشتقاق وتزايدية قطعا على المجال $]0; +\\infty[$، وتحقق $\\ln(1) =$ {{trou:$0$}} و$\\ln(e) =$ {{trou:$1$}} (حيث $e \\approx 2{,}718$).\nلكل عددين حقيقيين موجبين قطعا $a > 0$ و$b > 0$ ولكل $r \\in \\mathbb{Q}$:\n- $\\ln(a \\times b) =$ {{trou:$\\ln(a) + \\ln(b)$}} ؛ و $\\ln\\left(\\dfrac{a}{b}\\right) =$ {{trou:$\\ln(a) - \\ln(b)$}}.\n- $\\ln\\left(\\dfrac{1}{a}\\right) =$ {{trou:$-\\ln(a)$}} ؛ و $\\ln(a^r) =$ {{trou:$r\\,\\ln(a)$}} ؛ و $\\ln(\\sqrt{a}) = \\dfrac{1}{2}\\ln(a)$.",
            contentFr:
              "La fonction $\\ln$ est définie, dérivable et strictement croissante sur $]0;+\\infty[$, avec $\\ln(1) =$ {{trou:$0$}} et $\\ln(e) =$ {{trou:$1$}}.\nPour $a > 0$, $b > 0$ et $r \\in \\mathbb{Q}$ : $\\ln(ab) =$ {{trou:$\\ln a + \\ln b$}}, $\\ln(a/b) =$ {{trou:$\\ln a - \\ln b$}}, $\\ln(a^r) =$ {{trou:$r\\ln a$}}.",
            figureKind: "LN_EXP_CURVES_PLOT",
          },
          {
            kind: "APP",
            titleAr: "حل معادلات ومتراجحات لوغاريتمية",
            titleFr: "Équations et inéquations avec ln",
            contentAr: "حل في $\\mathbb{R}$ بعد تحديد مجموعة التعريف كلاً مما يلي:",
            contentFr: "Résoudre dans $\\mathbb{R}$ après avoir précisé le domaine d'existence :",
            multicolsCount: 3,
            itemsAr: [
              "$\\ln(x - 2) = 0$",
              "$\\ln(2x - 1) \\le \\ln(x + 3)$",
              "$(\\ln x)^2 - 3\\ln x + 2 = 0$",
            ],
            itemsFr: [
              "$\\ln(x - 2) = 0$",
              "$\\ln(2x - 1) \\le \\ln(x + 3)$",
              "$(\\ln x)^2 - 3\\ln x + 2 = 0$",
            ],
            answerLinesCount: 4,
            solutionAr:
              "1) $D_1 = ]2;+\\infty[$: $\\ln(x-2)=\\ln(1) \\Leftrightarrow x-2=1 \\Leftrightarrow x=3 \\in D_1$، إذن $S_1 = \\{3\\}$.\n2) $D_2 = \\left]\\dfrac{1}{2};+\\infty\\right[$: $2x-1 \\le x+3 \\Leftrightarrow x \\le 4$، وبالتقاطع مع $D_2$ نجد $S_2 = \\left]\\dfrac{1}{2}; 4\\right]$.\n3) $D_3 = ]0;+\\infty[$: نضع $X = \\ln x$ فنجد $X^2 - 3X + 2 = 0 \\Leftrightarrow X=1$ أو $X=2$، أي $x = e$ أو $x = e^2$.",
            solutionFr:
              "1) $D_1 = ]2;+\\infty[$, $x = 3$, $S_1 = \\{3\\}$. 2) $D_2 = ]1/2;+\\infty[$, $x \\le 4$, $S_2 = ]1/2; 4]$. 3) $X = \\ln x \\in \\{1; 2\\}$, $S_3 = \\{e; e^2\\}$.",
          },
        ],
      },
      {
        titleAr: "النهايات الأساسية والاشتقاق للدالة اللوغاريتمية",
        titleFr: "Limites de référence et dérivation",
        blocks: [
          {
            kind: "THEO",
            titleAr: "النهايات المرجعية ومشتقة $\\ln(u(x))$",
            titleFr: "Limites usuelles et dérivée de ln(u)",
            contentAr:
              "- **النهايات الأساسية:** $\\lim_{x \\to 0^+} \\ln(x) =$ {{trou:$-\\infty$}} ؛ $\\lim_{x \\to +\\infty} \\ln(x) =$ {{trou:$+\\infty$}} ؛ $\\lim_{x \\to 0^+} x\\ln(x) =$ {{trou:$0$}} ؛ $\\lim_{x \\to +\\infty} \\dfrac{\\ln(x)}{x} =$ {{trou:$0$}}.\n- **المشتقة:** لكل $x > 0$ لدينا $(\\ln x)' = \\dfrac{1}{x}$؛ وإذا كانت $u$ قابلة للاشتقاق وموجبة قطعا على $I$ فإن $\\big(\\ln(u(x))\\big)' =$ {{trou:$\\dfrac{u'(x)}{u(x)}$}}.",
            contentFr:
              "- Limites : $\\lim_{0^+}\\ln x =$ {{trou:$-\\infty$}}, $\\lim_{+\\infty}\\ln x =$ {{trou:$+\\infty$}}, $\\lim_{0^+} x\\ln x =$ {{trou:$0$}}, $\\lim_{+\\infty}\\dfrac{\\ln x}{x} =$ {{trou:$0$}}.\n- Dérivée : pour $u > 0$ dérivable, $(\\ln u)' =$ {{trou:$\\dfrac{u'}{u}$}}.",
          },
        ],
      },
    ],
    summaryTable: {
      headersAr: ["الخاصية", "الصيغة الرياضية", "شرط التطبيق"],
      headersFr: ["Propriété", "Formule", "Condition"],
      rowsAr: [
        ["الجداء والخارج والقوة", "$\\ln(ab) = \\ln a + \\ln b$ ؛ $\\ln(a^r) = r\\ln a$", "$a > 0$ و $b > 0$"],
        ["المعادلة والمتراجحة", "$\\ln a = \\ln b \\Leftrightarrow a = b$ ؛ $\\ln a < \\ln b \\Leftrightarrow a < b$", "$\\ln$ تزايدية قطعا على $]0;+\\infty[$"],
        ["الاشتقاق", "$(\\ln x)' = \\dfrac{1}{x}$ ؛ $(\\ln u)' = \\dfrac{u'}{u}$", "$x > 0$ ؛ $u(x) > 0$"],
      ],
      rowsFr: [
        ["Règles algébriques", "$\\ln(ab)=\\ln a+\\ln b$ ; $\\ln(a^r)=r\\ln a$", "$a > 0, b > 0$"],
        ["Équation / Inéquation", "$\\ln a = \\ln b \\Leftrightarrow a = b$", "Croissance stricte sur $]0;+\\infty[$"],
        ["Dérivation", "$(\\ln x)' = 1/x$ ; $(\\ln u)' = u'/u$", "$u(x) > 0$"],
      ],
    },
    seriesBannerAr: "تمارين ومسائل مقتبسة من مواضيع الامتحان الوطني الموحد للبكالوريا — مسلك الآداب والعلوم الإنسانية.",
    seriesBannerFr: "Série d'exercices et problème type Examen National (2ème Bac Lettres et Sciences Humaines).",
    exercises: [
      {
        tagAr: "مسألة دراسة دالة لوغاريتمية — امتحان وطني آداب",
        tagFr: "Problème d'étude avec ln — Examen National Lettres",
        introAr: "نعتبر الدالة العددية $f$ المعرفة على المجال $]0; +\\infty[$ بـ: $f(x) = x - 1 - \\ln(x)$.",
        introFr: "On considère la fonction $f$ définie sur $]0; +\\infty[$ par : $f(x) = x - 1 - \\ln(x)$.",
        questionsAr: [
          "احسب $\\lim_{x \\to 0^+} f(x)$ وأول النتيجة مبيانياً، ثم تحقق أن $f(x) = x\\left(1 - \\dfrac{1}{x} - \\dfrac{\\ln x}{x}\\right)$ واحسب $\\lim_{x \\to +\\infty} f(x)$.",
          "بين أنه لكل $x \\in ]0;+\\infty[$ لدينا $f'(x) = \\dfrac{x - 1}{x}$، ثم ضع جدول تغيرات الدالة $f$.",
          "احسب $f(1)$ واستنتج أنه لكل $x \\in ]0;+\\infty[$ لدينا $\\ln(x) \\le x - 1$.",
        ],
        questionsFr: [
          "Calculer $\\lim_{x \\to 0^+} f(x)$ (interpréter), puis vérifier que $f(x) = x\\left(1 - \\dfrac{1}{x} - \\dfrac{\\ln x}{x}\\right)$ et calculer $\\lim_{x \\to +\\infty} f(x)$.",
          "Montrer que $f'(x) = \\dfrac{x - 1}{x}$ sur $]0;+\\infty[$ et dresser le tableau de variations de $f$.",
          "Calculer $f(1)$ et en déduire que pour tout $x > 0$, $\\ln(x) \\le x - 1$.",
        ],
        answerLinesCount: 6,
        solutionsAr: [
          "$\\lim_{x\\to 0^+} \\ln x = -\\infty \\Rightarrow \\lim_{x\\to 0^+} f(x) = +\\infty$، إذن محور الأراتيب $x = 0$ مقارب عمودي. وعند $+\\infty$: $\\dfrac{1}{x} \\to 0$ و$\\dfrac{\\ln x}{x} \\to 0$، إذن $\\lim_{x\\to +\\infty} f(x) = +\\infty$.",
          "$f'(x) = 1 - \\dfrac{1}{x} = \\dfrac{x - 1}{x}$. بما أن $x > 0$ فإن إشارة $f'(x)$ هي إشارة $x - 1$: سالبة على $]0;1]$ ($f$ تناقصية) وموجبة على $[1;+\\infty[$ ($f$ تزايدية).",
          "$f(1) = 1 - 1 - \\ln(1) = 0$ هي القيمة الدنيا المطلقة للدالة $f$ على $]0;+\\infty[$، إذن $f(x) \\ge 0$ أي $\\ln(x) \\le x - 1$.",
        ],
        solutionsFr: [
          "$\\lim_{0^+} f = +\\infty$ (asymptote verticale $x = 0$) et $\\lim_{+\\infty} f = +\\infty$ car $\\dfrac{\\ln x}{x} \\to 0$.",
          "$f'(x) = \\dfrac{x - 1}{x}$ : $f$ décroît sur $]0;1]$ et croît sur $[1;+\\infty[$.",
          "Minimum global $f(1) = 0$, donc $f(x) \\ge 0 \\Leftrightarrow \\ln(x) \\le x - 1$ sur $]0;+\\infty[$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 3-ج. الدالة الأسية النيبيرية — الثانية بكالوريا آداب وعلوم إنسانية
  // =========================================================================
  {
    id: "exponentielle_2bac_lettres",
    match: /أسية|exponentielle/i,
    trackFilter: /2BAC_LETTRES/i,
    lessonNumberLabelAr: "الدرس الرابع",
    lessonNumberLabelFr: "Chapitre IV",
    chapterTitleAr: "الدالة الأسية النيبيرية",
    chapterTitleFr: "La fonction exponentielle népérienne",
    hoursLabelAr: "10 ساعات",
    hoursLabelFr: "10 heures",
    orientationsAr: [
      "تقديم الدالة الأسية $x \\mapsto e^x$ باعتبارها الدالة العكسية للدالة $\\ln$ والمعرفة والموجبة قطعا على $\\mathbb{R}$.",
      "تدريب المتعلمين على حل المعادلات من الشكل $a\\,e^{2x} + b\\,e^x + c = 0$ بوضع $X = e^x > 0$، وعلى دراسة دوال بسيطة تشتمل على $e^x$.",
    ],
    orientationsFr: [
      "Introduire $x \\mapsto e^x$ comme bijection réciproque de $\\ln$, définie et strictement positive sur $\\mathbb{R}$.",
      "Entraîner à la résolution de $a\\,e^{2x} + b\\,e^x + c = 0$ via $X = e^x > 0$ et à l'étude de fonctions comportant $e^x$.",
    ],
    capacitiesAr: [
      "توظيف الخصائص الجبرية للدالة الأسية وحل المعادلات والمتراجحات المشتملة على $e^x$.",
      "حساب النهايات الأساسية ومشتقة $e^{u(x)}$ ودراسة وتمثيل دوال أسية من نمط الامتحان الوطني.",
    ],
    capacitiesFr: [
      "Utiliser les propriétés algébriques de $e^x$ et résoudre équations et inéquations exponentielles.",
      "Calculer limites et dérivées de fonctions comportant $e^x$ (Type Examen National).",
    ],
    sections: [
      {
        titleAr: "تعريف وخاصيات الدالة الأسية والنهايات والاشتقاق",
        titleFr: "Propriétés, limites de référence et dérivation de exp",
        blocks: [
          {
            kind: "THEO",
            titleAr: "الخاصيات الأساسية والنهايات المرجعية والمشتقة",
            titleFr: "Propriétés fondamentales, limites et dérivée",
            contentAr:
              "لكل $x \\in \\mathbb{R}$ لدينا $e^x > 0$، و$e^0 =$ {{trou:$1$}} و$e^1 =$ {{trou:$e$}}، و$\\ln(e^x) = x$.\n- **القواعد الجبرية:** $e^{a+b} =$ {{trou:$e^a \\times e^b$}} ؛ $e^{a-b} = \\dfrac{e^a}{e^b}$ ؛ $(e^a)^r = e^{ra}$.\n- **النهايات المرجعية:** $\\lim_{x \\to -\\infty} e^x =$ {{trou:$0$}} ؛ $\\lim_{x \\to +\\infty} e^x =$ {{trou:$+\\infty$}} ؛ $\\lim_{x \\to -\\infty} x\\,e^x =$ {{trou:$0$}} ؛ $\\lim_{x \\to +\\infty} \\dfrac{e^x}{x} =$ {{trou:$+\\infty$}}.\n- **الاشتقاق:** $(e^x)' =$ {{trou:$e^x$}} ؛ وبوجه عام $\\big(e^{u(x)}\\big)' =$ {{trou:$u'(x)\\,e^{u(x)}$}}.",
            contentFr:
              "Pour tout $x \\in \\mathbb{R}$, $e^x > 0$, $e^0 =$ {{trou:$1$}}, $e^1 =$ {{trou:$e$}}, $e^{a+b} =$ {{trou:$e^a e^b$}}.\n- Limites : $\\lim_{-\\infty} e^x =$ {{trou:$0$}}, $\\lim_{+\\infty} e^x =$ {{trou:$+\\infty$}}, $\\lim_{-\\infty} x e^x =$ {{trou:$0$}}, $\\lim_{+\\infty} \\dfrac{e^x}{x} =$ {{trou:$+\\infty$}}.\n- Dérivée : $(e^x)' =$ {{trou:$e^x$}} et $(e^u)' =$ {{trou:$u' e^u$}}.",
            figureKind: "LN_EXP_CURVES_PLOT",
          },
          {
            kind: "APP",
            titleAr: "معادلات أسية وحساب المشتقة",
            titleFr: "Équations exponentielles et dérivées",
            contentAr: "1) حل في $\\mathbb{R}$ المعادلة $e^{2x} - 4e^x + 3 = 0$.\n2) احسب مشتقة $f(x) = (x - 1)e^x + 2$ على $\\mathbb{R}$.",
            contentFr: "1) Résoudre dans $\\mathbb{R}$ : $e^{2x} - 4e^x + 3 = 0$.\n2) Calculer la dérivée de $f(x) = (x - 1)e^x + 2$ sur $\\mathbb{R}$.",
            answerLinesCount: 4,
            solutionAr:
              "1) نضع $X = e^x > 0$ فتصبح المعادلة $X^2 - 4X + 3 = 0$؛ حلّاها $X_1 = 1 > 0$ و$X_2 = 3 > 0$. إذن $e^x = 1 \\Leftrightarrow x = 0$ أو $e^x = 3 \\Leftrightarrow x = \\ln(3)$، ومنه $S = \\{0; \\ln 3\\}$.\n2) بالجداء: $f'(x) = 1 \\cdot e^x + (x - 1)e^x = x\\,e^x$.",
            solutionFr:
              "1) En posant $X = e^x > 0$, $X^2 - 4X + 3 = 0 \\Leftrightarrow X \\in \\{1; 3\\}$, d'où $S = \\{0; \\ln 3\\}$.\n2) $f'(x) = e^x + (x - 1)e^x = x\\,e^x$.",
          },
        ],
      },
    ],
    summaryTable: {
      headersAr: ["الخاصية", "الصيغة الأسية", "ملاحظة هامة للوطني"],
      headersFr: ["Propriété", "Formule", "Remarque clé"],
      rowsAr: [
        ["الإشارة والتعريف", "$(\\forall x \\in \\mathbb{R}),\\; e^x > 0$", "إشارة $g(x)\\,e^x$ هي إشارة $g(x)$ مباشرة!"],
        ["المعادلات والمتراجحات", "$e^a = e^b \\Leftrightarrow a = b$ ؛ $e^x = k > 0 \\Leftrightarrow x = \\ln k$", "إذا كان $k \\le 0$ فالمعادلة $e^x = k$ ليس لها حل"],
        ["المشتقة", "$(e^x)' = e^x$ ؛ $(e^{ax+b})' = a\\,e^{ax+b}$", "الدالة الوحيدة التي تساوي مشتقتها مع $f(0)=1$"],
      ],
      rowsFr: [
        ["Signe sur $\\mathbb{R}$", "$(\\forall x \\in \\mathbb{R}),\\; e^x > 0$", "Le signe de $g(x)e^x$ est celui de $g(x)$"],
        ["Équation", "$e^x = k > 0 \\Leftrightarrow x = \\ln k$", "Impossible si $k \\le 0$"],
        ["Dérivée", "$(e^x)' = e^x$ ; $(e^u)' = u'e^u$", "Dérivable sur $\\mathbb{R}$"],
      ],
    },
    seriesBannerAr: "مسألة شاملة من نمط الامتحان الوطني الموحد للثانية بكالوريا آداب وعلوم إنسانية.",
    seriesBannerFr: "Problème de synthèse type Examen National (2ème Bac Lettres et Sciences Humaines).",
    exercises: [
      {
        tagAr: "دراسة دالة أسية — امتحان وطني آداب",
        tagFr: "Étude d'une fonction exponentielle — Examen National Lettres",
        introAr: "نعتبر الدالة العددية $f$ المعرفة على $\\mathbb{R}$ بـ: $f(x) = (x - 1)e^x + 2$.",
        introFr: "On considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x) = (x - 1)e^x + 2$.",
        questionsAr: [
          "تحقق أن $f(x) = x\\,e^x - e^x + 2$ ثم احسب $\\lim_{x \\to -\\infty} f(x)$ واستنتج معادلة المقارب الأفقي بجوار $-\\infty$، واحسب $\\lim_{x \\to +\\infty} f(x)$.",
          "بين أنه لكل $x \\in \\mathbb{R}$ لدينا $f'(x) = x\\,e^x$، ثم ادرس إشارة $f'(x)$ وضع جدول تغيرات $f$.",
          "استنتج أنه لكل $x \\in \\mathbb{R}$ لدينا $f(x) \\ge 1$.",
        ],
        questionsFr: [
          "Vérifier que $f(x) = x\\,e^x - e^x + 2$, calculer $\\lim_{-\\infty} f(x)$ (préciser l'asymptote) et $\\lim_{+\\infty} f(x)$.",
          "Montrer que $f'(x) = x\\,e^x$, étudier son signe et dresser le tableau de variations de $f$.",
          "En déduire que pour tout réel $x$, $f(x) \\ge 1$.",
        ],
        answerLinesCount: 6,
        solutionsAr: [
          "بجوار $-\\infty$: $\\lim_{x\\to -\\infty} x\\,e^x = 0$ و$\\lim_{x\\to -\\infty} e^x = 0$، إذن $\\lim_{x\\to -\\infty} f(x) = 2$، والمنحنى يقبل مقارباً أفقياً معادلته $y = 2$. وبجوار $+\\infty$: $x-1 \\to +\\infty$ و$e^x \\to +\\infty$، إذن $\\lim_{x\\to +\\infty} f(x) = +\\infty$.",
          "$f'(x) = 1\\cdot e^x + (x-1)e^x = x\\,e^x$. بما أن $e^x > 0$ فإن إشارة $f'(x)$ هي إشارة $x$: سالبة على $]-\\infty;0]$ ($f$ تناقصية) وموجبة على $[0;+\\infty[$ ($f$ تزايدية).",
          "القيمة الدنيا المطلقة للدالة $f$ على $\\mathbb{R}$ هي $f(0) = (0-1)e^0 + 2 = 1$، إذن لكل $x \\in \\mathbb{R}$ لدينا $f(x) \\ge 1$.",
        ],
        solutionsFr: [
          "$\\lim_{-\\infty} f(x) = 2$ (asymptote horizontale $y = 2$) et $\\lim_{+\\infty} f(x) = +\\infty$.",
          "$f'(x) = x\\,e^x$ est du signe de $x$ car $e^x > 0$ : $f$ décroît sur $]-\\infty;0]$ et croît sur $[0;+\\infty[$.",
          "Le minimum absolu de $f$ sur $\\mathbb{R}$ vaut $f(0) = 1$, donc $(\\forall x \\in \\mathbb{R}),\\; f(x) \\ge 1$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 4. دراسة الدوال الحدودية والمتخاطة — سلك الآداب (1BAC & 2BAC LETTRES)
  // =========================================================================
  {
    id: "etude_fonctions_lettres",
    match: /دوال|دراسة\s+الدوال|لوغاريتم|أسية|نهايات|اشتقاق|fonctions|logarithme|exponentielle/i,
    trackFilter: /1BAC_LETTRES|2BAC_LETTRES|TCLSH/i,
    lessonNumberLabelAr: "الدرس السادس",
    lessonNumberLabelFr: "Chapitre VI",
    chapterTitleAr: "دراسة الدوال العددية وتمثيلها المبياني",
    chapterTitleFr: "Étude et représentation graphique des fonctions numériques",
    hoursLabelAr: "10 ساعات",
    hoursLabelFr: "10 heures",
    orientationsAr: [
      "التركيز في سلك الآداب على خطة منهجية واضحة من 5 خطوات لدراسة الدوال (مجموعة التعريف، النهايات والمقاربات، المشتقة وإشارتها، جدول التغيرات، المماس وإنشاء المنحنى).",
      "تدريب المتعلمين على دراسة الدوال الحدودية من الدرجتين الثانية والثالثة والدوال المتخاطة $f(x) = \\frac{ax+b}{cx+d}$ (وفي الثانية باك آداب الدالتين $\\ln$ و$e^x$).",
    ],
    orientationsFr: [
      "Structurer l'étude d'une fonction en 5 étapes invariantes (domaine, limites et asymptotes, dérivée et signe, tableau de variations, tangente et courbe).",
      "Maîtriser les polynômes de degré 2 et 3 et les fonctions homographiques $\\frac{ax+b}{cx+d}$ (ainsi que $\\ln$ et $\\exp$ en 2Bac Lettres).",
    ],
    capacitiesAr: [
      "حساب نهايات الدوال الحدودية والمتخاطة واستنتاج معادلتي المقاربين العمودي والأفقي.",
      "حساب الدالة المشتقة $f'(x)$ وتحديد إشارتها لوضع جدول التغيرات واستخراج المطارف.",
      "كتابة معادلة المماس $(T)$ وإنشاء المنحنى $(\\mathscr{C}_f)$ في معلم متعامد ممنظم.",
    ],
    capacitiesFr: [
      "Calculer les limites aux bornes et identifier les asymptotes horizontale et verticale.",
      "Calculer $f'(x)$, étudier son signe et dresser le tableau de variations.",
      "Écrire l'équation d'une tangente et tracer $(\\mathscr{C}_f)$.",
    ],
    sections: [
      {
        titleAr: "النهايات والمقاربات والاشتقاق للدوال الحدودية والمتخاطة",
        titleFr: "Limites, asymptotes et dérivées des fonctions usuelles",
        blocks: [
          {
            kind: "PROPO",
            titleAr: "قواعد النهايات والمقاربات للدالة المتخاطة $f(x) = \\dfrac{ax+b}{cx+d}$",
            titleFr: "Limites et asymptotes de la fonction homographique",
            contentAr:
              "- **نهاية حدودية عند $\\pm\\infty$** هي نهاية **حدها الأعلى درجة**: $\\lim_{x \\to +\\infty} (x^3 - 3x + 2) =$ {{trou:$+\\infty$}}.\n- للدالة المتخاطة $f(x) = \\dfrac{ax+b}{cx+d}$ ($c \\neq 0$) المعرفة على $\\mathbb{R}\\setminus\\left\\{-\\dfrac{d}{c}\\right\\}$:\n  • عند $\\pm\\infty$ النهاية هي $\\dfrac{a}{c}$، فيقبل $(\\mathscr{C}_f)$ **مقارباً أفقياً** معادلته {{trou:$y = \\dfrac{a}{c}$}}.\n  • عند $-\\dfrac{d}{c}$ النهاية هي $\\pm\\infty$، فيقبل $(\\mathscr{C}_f)$ **مقارباً عمودياً** معادلته {{trou:$x = -\\dfrac{d}{c}$}}.",
            contentFr:
              "- En $\\pm\\infty$, un polynôme a même limite que son terme de plus haut degré.\n- Pour $f(x) = \\dfrac{ax+b}{cx+d}$ sur $\\mathbb{R}\\setminus\\{-\\frac{d}{c}\\}$ : asymptote horizontale {{trou:$y = \\dfrac{a}{c}$}} et asymptote verticale {{trou:$x = -\\dfrac{d}{c}$}}.",
            figureKind: "HOMOGRAPHIC_HYPERBOLA_PLOT",
          },
          {
            kind: "THEO",
            titleAr: "قواعد الاشتقاق ومعادلة المماس",
            titleFr: "Règles de dérivation et tangente",
            contentAr:
              "- مشتقات الحدوديات: $(k)' = 0$ ؛ $(ax)' = a$ ؛ $(x^2)' = 2x$ ؛ $(x^3)' =$ {{trou:$3x^2$}}.\n- مشتقة الدالة المتخاطة: $\\left(\\dfrac{ax+b}{cx+d}\\right)' = \\dfrac{ad - bc}{(cx+d)^2}$.\n- (خاص بالثانية باك آداب): $(\\ln x)' =$ {{trou:$\\dfrac{1}{x}$}} على $]0;+\\infty[$ ؛ و $(e^x)' =$ {{trou:$e^x$}} على $\\mathbb{R}$.\n- معادلة المماس عند النقطة ذات الأفصول $x_0$: $(T) : y = f'(x_0)(x - x_0) + f(x_0)$.",
            contentFr:
              "- $(x^2)' = 2x$, $(x^3)' =$ {{trou:$3x^2$}}, $\\left(\\dfrac{ax+b}{cx+d}\\right)' = \\dfrac{ad - bc}{(cx+d)^2}$.\n- (2Bac) $(\\ln x)' =$ {{trou:$\\dfrac{1}{x}$}} et $(e^x)' =$ {{trou:$e^x$}}.\n- Tangente en $x_0$ : $y = f'(x_0)(x - x_0) + f(x_0)$.",
          },
          {
            kind: "APP",
            titleAr: "حساب المشتقات",
            titleFr: "Calcul de dérivées",
            contentAr: "احسب الدالة المشتقة $f'(x)$ في كل حالة مما يلي:",
            contentFr: "Calculer $f'(x)$ dans chacun des cas suivants :",
            multicolsCount: 3,
            itemsAr: [
              "$f(x) = x^3 - 3x + 2$",
              "$f(x) = \\dfrac{2x - 1}{x - 1}$",
              "$f(x) = -x^2 + 4x - 3$",
            ],
            itemsFr: [
              "$f(x) = x^3 - 3x + 2$",
              "$f(x) = \\dfrac{2x - 1}{x - 1}$",
              "$f(x) = -x^2 + 4x - 3$",
            ],
            answerLinesCount: 3,
            solutionAr:
              "1) $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$. 2) $f'(x) = \\dfrac{2(-1) - (-1)(1)}{(x-1)^2} = \\dfrac{-1}{(x-1)^2}$. 3) $f'(x) = -2x + 4$.",
            solutionFr:
              "1) $f'(x) = 3x^2 - 3$. 2) $f'(x) = \\dfrac{-1}{(x-1)^2}$. 3) $f'(x) = -2x + 4$.",
          },
        ],
      },
    ],
    summaryTable: {
      headersAr: ["نوع الدالة", "مجموعة التعريف $D_f$", "المشتقة $f'(x)$ والرتابة"],
      headersFr: ["Type de fonction", "Domaine $D_f$", "Dérivée $f'(x)$"],
      rowsAr: [
        ["حدودية $ax^3 + bx^2 + cx + d$", "$\\mathbb{R} = ]-\\infty; +\\infty[$", "$3ax^2 + 2bx + c$ (إشارة ثلاثية حدود)"],
        ["متخاطة $\\dfrac{ax+b}{cx+d}$ ($c \\neq 0$)", "$\\mathbb{R}\\setminus\\{-d/c\\}$", "$\\dfrac{ad - bc}{(cx+d)^2}$ (إشارة البسط الثابت)"],
        ["لوغاريتمية وأسية (2 باك آداب)", "$D_{\\ln} = ]0;+\\infty[$ ؛ $D_{\\exp} = \\mathbb{R}$", "$(\\ln u)' = \\dfrac{u'}{u}$ ؛ $(e^u)' = u'e^u$"],
      ],
      rowsFr: [
        ["Polynôme de degré 3", "$\\mathbb{R}$", "$3ax^2 + 2bx + c$"],
        ["Homographique $\\frac{ax+b}{cx+d}$", "$\\mathbb{R}\\setminus\\{-d/c\\}$", "$\\dfrac{ad - bc}{(cx+d)^2}$"],
        ["Logarithme & Exponentielle", "$]0;+\\infty[$ et $\\mathbb{R}$", "$(\\ln u)' = u'/u$ ; $(e^u)' = u'e^u$"],
      ],
    },
    seriesBannerAr:
      "مسائل شاملة لدراسة الدوال مقتبسة من مواضيع الامتحانات الجهوية والوطنية لشعبة الآداب والعلوم الإنسانية.",
    seriesBannerFr:
      "Problèmes complets d'étude de fonctions extraits des Examens Régionaux et Nationaux (Filières Littéraires).",
    exercises: [
      {
        tagAr: "دراسة دالة حدودية من الدرجة الثالثة — امتحان جهوي",
        tagFr: "Étude d'une fonction polynôme — Examen Régional",
        introAr: "نعتبر الدالة العددية $f$ المعرفة على $\\mathbb{R}$ بـ: $f(x) = x^3 - 3x + 2$.",
        introFr: "On considère la fonction $f$ définie sur $\\mathbb{R}$ par : $f(x) = x^3 - 3x + 2$.",
        questionsAr: [
          "احسب $\\lim_{x \\to -\\infty} f(x)$ و$\\lim_{x \\to +\\infty} f(x)$، واحسب $f(-1)$ و$f(0)$ و$f(1)$.",
          "بين أنه لكل $x \\in \\mathbb{R}$ لدينا $f'(x) = 3(x - 1)(x + 1)$، ثم ضع جدول تغيرات الدالة $f$.",
          "اكتب معادلة المماس $(T)$ للمنحنى $(\\mathscr{C}_f)$ عند النقطة ذات الأفصول $x_0 = 0$.",
        ],
        questionsFr: [
          "Calculer les limites de $f$ en $-\\infty$ et $+\\infty$, ainsi que $f(-1)$, $f(0)$ et $f(1)$.",
          "Montrer que $f'(x) = 3(x - 1)(x + 1)$ et dresser le tableau de variations de $f$.",
          "Déterminer l'équation de la tangente $(T)$ à $(\\mathscr{C}_f)$ au point d'abscisse $x_0 = 0$.",
        ],
        answerLinesCount: 6,
        solutionsAr: [
          "$\\lim_{x\\to -\\infty} f(x) = \\lim_{x\\to -\\infty} x^3 = -\\infty$ و$\\lim_{x\\to +\\infty} f(x) = +\\infty$. ولدينا $f(-1) = 4$، $f(0) = 2$، و$f(1) = 0$.",
          "$f'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x-1)(x+1)$. موجبة على $]-\\infty;-1] \\cup [1;+\\infty[$ ($f$ تزايدية) وسالبة على $[-1;1]$ ($f$ تناقصية)، مع قيمة قصوى $f(-1)=4$ وقيمة دنيا $f(1)=0$.",
          "لدينا $f(0) = 2$ و$f'(0) = -3$، إذن معادلة المماس هي $(T): y = -3(x - 0) + 2$ أي $y = -3x + 2$.",
        ],
        solutionsFr: [
          "$\\lim_{-\\infty} f = -\\infty$, $\\lim_{+\\infty} f = +\\infty$, $f(-1) = 4$, $f(0) = 2$, $f(1) = 0$.",
          "$f'(x) = 3(x-1)(x+1)$ : $f$ croît sur $]-\\infty;-1]$ et $[1;+\\infty[$, décroît sur $[-1;1]$ (max $4$, min $0$).",
          "$(T) : y = f'(0)x + f(0) = -3x + 2$.",
        ],
      },
      {
        tagAr: "دراسة دالة متخاطة — امتحان جهوي",
        tagFr: "Étude d'une fonction homographique — Examen Régional",
        introAr: "نعتبر الدالة $g$ المعرفة بـ: $g(x) = \\dfrac{2x - 1}{x - 1}$ ومنحناها $(\\mathscr{C}_g)$ في م.م.م $(O,\\vec{\\imath},\\vec{\\jmath})$.",
        introFr: "Soit $g$ la fonction définie par $g(x) = \\dfrac{2x - 1}{x - 1}$ et $(\\mathscr{C}_g)$ sa courbe représentative.",
        questionsAr: [
          "حدد مجموعة تعريف الدالة $g$ واحسب نهاياتها عند محدات $D_g$ مستنتجاً معادلتي المقاربين.",
          "بين أنه لكل $x \\neq 1$ لدينا $g'(x) = \\dfrac{-1}{(x - 1)^2}$ ثم ضع جدول تغيرات $g$.",
          "حدد نقطتي تقاطع المنحنى $(\\mathscr{C}_g)$ مع محوري المعلم.",
        ],
        questionsFr: [
          "Déterminer $D_g$, calculer les limites aux bornes et préciser les deux asymptotes.",
          "Montrer que $g'(x) = \\dfrac{-1}{(x - 1)^2}$ pour tout $x \\neq 1$ et dresser le tableau de variations.",
          "Déterminer les points d'intersection de $(\\mathscr{C}_g)$ avec les axes du repère.",
        ],
        answerLinesCount: 6,
        solutionsAr: [
          "$D_g = \\mathbb{R}\\setminus\\{1\\} = ]-\\infty;1[ \\cup ]1;+\\infty[$. عند $\\pm\\infty$ النهاية $2$ (مقارب أفقي $y = 2$). وعند $1^-$ النهاية $-\\infty$ وعند $1^+$ النهاية $+\\infty$ (مقارب عمودي $x = 1$).",
          "$g'(x) = \\dfrac{2(x-1)-(2x-1)}{(x-1)^2} = \\dfrac{-1}{(x-1)^2} < 0$، إذن $g$ تناقصية قطعا على كل من $]-\\infty;1[$ و$]1;+\\infty[$.",
          "مع محور الأراتيب ($x=0$): $g(0)=1 \\Rightarrow A(0;1)$. مع محور الأفاصيل ($g(x)=0 \\Leftrightarrow 2x-1=0$): $x=\\dfrac{1}{2} \\Rightarrow B\\left(\\dfrac{1}{2};0\\right)$.",
        ],
        solutionsFr: [
          "$D_g = \\mathbb{R}\\setminus\\{1\\}$ ; asymptote horizontale $y = 2$ et asymptote verticale $x = 1$.",
          "$g'(x) = \\dfrac{-1}{(x-1)^2} < 0$ : $g$ est strictement décroissante sur $]-\\infty;1[$ et sur $]1;+\\infty[$.",
          "Avec $(Oy)$ : $A(0;1)$ ; avec $(Ox)$ : $B\\left(\\dfrac{1}{2}; 0\\right)$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 5. الإحصاء الوصفي — الجذع المشترك آداب وعلوم إنسانية (TCLSH)
  // =========================================================================
  {
    id: "statistiques_tclsh",
    match: /إحصاء|statistique/i,
    trackFilter: /TCLSH|TCS|TCT/i,
    lessonNumberLabelAr: "الدرس الثاني",
    lessonNumberLabelFr: "Chapitre II",
    chapterTitleAr: "الإحصاء الوصفي (وسطاء الوضع والتشتت)",
    chapterTitleFr: "Statistiques descriptives",
    hoursLabelAr: "8 ساعات",
    hoursLabelFr: "8 heures",
    orientationsAr: [
      "استثمار جداول ومبيانات إحصائية مستمدة من الجغرافيا والديموغرافيا والحياة المدرسية.",
      "ضبط حساب الحصيص المتراكم والتردد والمعدل الحسابي $\\bar{x}$ والمنوال والقيمة الوسطية $Me$.",
    ],
    orientationsFr: [
      "Exploiter des séries statistiques concrètes (démographie, vie scolaire, économie).",
      "Maîtriser le calcul des effectifs cumulés, de la moyenne $\\bar{x}$, du mode et de la médiane $Me$.",
    ],
    capacitiesAr: [
      "تنظيم معطيات إحصائية في جدول الحصيصات والحصيصات المتراكمة والترددات.",
      "حساب المعدل الحسابي وتحديد المنوال والقيمة الوسطية وتمثيل السلسلة بمخطط بالأعمدة.",
    ],
    capacitiesFr: [
      "Dresser le tableau des effectifs, effectifs cumulés et fréquences.",
      "Calculer la moyenne arithmétique, déterminer le mode, la médiane et représenter la série.",
    ],
    sections: [
      {
        titleAr: "الجدول الإحصائي ووسطاء الوضع (المعدل، المنوال، القيمة الوسطية)",
        titleFr: "Tableau statistique, moyenne, mode et médiane",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "الحصيص الإجمالي، التردد، المعدل الحسابي والمنوال والقيمة الوسطية",
            titleFr: "Effectif total, fréquence, moyenne, mode et médiane",
            contentAr:
              "لتكن سلسلة إحصائية قيم ميزتها $x_1, x_2, \\dots, x_p$ وحصيصاتها الموافقة $n_1, n_2, \\dots, n_p$:\n- **الحصيص الإجمالي:** $N = n_1 + n_2 + \\dots + n_p$، و**تردد** القيمة $x_i$ هو $f_i =$ {{trou:$\\dfrac{n_i}{N}$}} (والنسبة المئوية $100 \\times f_i\\%$). \n- **المعدل الحسابي:** $\\bar{x} =$ {{trou:$\\dfrac{n_1 x_1 + n_2 x_2 + \\dots + n_p x_p}{N}$}}.\n- **المنوال:** هو قيمة الميزة الموافقة لـ {{trou:أكبر حصيص}}.\n- **القيمة الوسطية $Me$:** هي أصغر قيمة للميزة يكون حصيصها المتراكم أكبر من أو يساوي {{trou:$\\dfrac{N}{2}$}}.",
            contentFr:
              "- Effectif total $N = \\sum n_i$ ; fréquence $f_i =$ {{trou:$\\dfrac{n_i}{N}$}}.\n- Moyenne $\\bar{x} =$ {{trou:$\\dfrac{\\sum n_i x_i}{N}$}} ; **Mode** : valeur de {{trou:plus grand effectif}} ; **Médiane** : première valeur d'ECC $\\ge$ {{trou:$\\dfrac{N}{2}$}}.",
            figureKind: "STATISTICS_BAR_CHART",
          },
        ],
      },
    ],
    summaryTable: {
      headersAr: ["المؤشر الإحصائي", "الصيغة أو القاعدة", "الدلالة"],
      headersFr: ["Paramètre", "Formule", "Interprétation"],
      rowsAr: [
        ["المعدل الحسابي $\\bar{x}$", "$\\bar{x} = \\dfrac{\\sum n_i x_i}{N}$", "مركز ثقل السلسلة الإحصائية"],
        ["المنوال $M_0$", "قيمة الميزة ذات أكبر حصيص $n_i$", "القيمة الأكثر تكراراً"],
        ["القيمة الوسطية $Me$", "أول قيمة تحقق $N_i \\ge \\dfrac{N}{2}$", "تقسم الساكنة إلى نصفين متساويين"],
      ],
      rowsFr: [
        ["Moyenne $\\bar{x}$", "$\\dfrac{\\sum n_i x_i}{N}$", "Moyenne pondérée"],
        ["Mode", "Valeur d'effectif maximal", "Valeur dominante"],
        ["Médiane $Me$", "Première valeur avec $ECC \\ge N/2$", "Partage l'effectif en deux"],
      ],
    },
    seriesBannerAr: "تمارين تطبيقية شاملة حول الإحصاء الوصفي للجذع المشترك للآداب والعلوم الإنسانية.",
    seriesBannerFr: "Série d'exercices de statistiques descriptives (Tronc Commun Lettres).",
    exercises: [
      {
        tagAr: "سلسلة نقط فرض الرياضيات — جذع مشترك آداب",
        tagFr: "Série de notes d'une classe — TCLSH",
        introAr: "سجل أستاذ عدد الكتب المطالعة خلال الدورة لدى $20$ تلميذاً فحصل على الجدول: القيم $x_i \\in \\{1; 2; 3; 4\\}$ والحصيصات الموافقة $n_i$ هي على التوالي $4$ ؛ $8$ ؛ $5$ ؛ $3$.",
        introFr: "Nombre de livres lus par $20$ élèves : valeurs $x_i \\in \\{1; 2; 3; 4\\}$ d'effectifs respectifs $4 ; 8 ; 5 ; 3$.",
        questionsAr: [
          "حدد الحصيصات المتراكمة والترددات والنسب المئوية لكل قيمة.",
          "حدد منوال هذه السلسلة الإحصائية وقيمتها الوسطية $Me$.",
          "احسب المعدل الحسابي $\\bar{x}$ لعدد الكتب المطالعة.",
        ],
        questionsFr: [
          "Calculer les effectifs cumulés croissants et les fréquences en pourcentage.",
          "Déterminer le mode et la médiane $Me$ de cette série.",
          "Calculer la moyenne arithmétique $\\bar{x}$.",
        ],
        answerLinesCount: 5,
        solutionsAr: [
          "الحصيصات المتراكمة هي: $4$ ؛ $12$ ؛ $17$ ؛ $20$ ($N=20$). النسب المئوية: $20\\%$ ؛ $40\\%$ ؛ $25\\%$ ؛ $15\\%$.",
          "أكبر حصيص هو $8$ ويوافق القيمة $2$، إذن المنوال هو $2$. ولدينا $\\dfrac{N}{2} = 10$، وأول حصيص متراكم $\\ge 10$ هو $12$ ويوافق القيمة $2$، إذن $Me = 2$.",
          "$\\bar{x} = \\dfrac{4(1) + 8(2) + 5(3) + 3(4)}{20} = \\dfrac{4 + 16 + 15 + 12}{20} = \\dfrac{47}{20} = 2{,}35$.",
        ],
        solutionsFr: [
          "ECC : $4 ; 12 ; 17 ; 20$. Pourcentages : $20\\% ; 40\\% ; 25\\% ; 15\\%$.",
          "Mode $= 2$ (effectif max $8$). $N/2 = 10$ et le premier ECC $\\ge 10$ est $12$, donc $Me = 2$.",
          "$\\bar{x} = \\dfrac{4 + 16 + 15 + 12}{20} = \\dfrac{47}{20} = 2{,}35$.",
        ],
      },
    ],
  },
];

/**
 * يسترجع أو يبني كراسة سلك الآداب المتكاملة (نسخة التلميذ / نسخة الأستاذ) لأي درس
 */
export function resolveLettresWorkbookChapter(
  lesson: LessonItem,
  fiche: FullPedagogicalFiche,
  trackCode: string = "1BAC_LETTRES",
  targetExerciseCount: number = 5
): LettresWorkbookChapter {
  const probe = `${lesson.lessonAr} ${lesson.lessonFr}`;
  const direct = KOUZIBER_LETTRES_WORKBOOK_CHAPTERS.find((c) =>
    c.match.test(probe)
  );
  if (direct) {
    return {
      ...direct,
      chapterTitleAr: lesson.lessonAr || direct.chapterTitleAr,
      chapterTitleFr: lesson.lessonFr || direct.chapterTitleFr,
      hoursLabelAr: `${lesson.hours} ساعات`,
      hoursLabelFr: `${lesson.hours} heures`,
    };
  }

  // محول شامل لأي درس آخر يحوله إلى كراسة تفاعلية (بفراغات {{trou:...}} وأسطر إجابة وحلول الأستاذ)
  const gradSeries = buildGraduatedSeries(
    [lesson],
    Math.max(4, targetExerciseCount),
    "ALL",
    false
  );

  const sections: LettresWorkbookSection[] = fiche.fullCourseContent.map(
    (sec, sIdx) => {
      const blocks: LettresWorkbookBlock[] = [];
      if (sIdx === 0) {
        blocks.push({
          kind: "ACT",
          titleAr: fiche.introductoryActivity.titleAr,
          titleFr: fiche.introductoryActivity.titleFr,
          contentAr: fiche.introductoryActivity.problemContextAr,
          contentFr: fiche.introductoryActivity.problemContextFr,
          itemsAr: fiche.introductoryActivity.questionsAr,
          itemsFr: fiche.introductoryActivity.questionsFr,
          profNoteAr:
            "المدة المقترحة: 15 دقيقة. يواكب الأستاذ المتعلمين في استخراج المفهوم الجديد انطلاقاً من الأمثلة العددية البسيطة.",
          profNoteFr:
            "Durée conseillée : 15 min. Accompagner les élèves à dégager la notion à partir d'exemples numériques accessibles.",
        });
      }

      for (const d of sec.definitions) {
        blocks.push({
          kind: "DEFI",
          titleAr: d.termAr,
          titleFr: d.termFr,
          contentAr: d.contentAr,
          contentFr: d.contentFr,
        });
      }

      for (const t of sec.theorems) {
        blocks.push({
          kind: "THEO",
          titleAr: t.nameAr,
          titleFr: t.nameFr,
          contentAr: t.statementAr,
          contentFr: t.statementFr,
        });
      }

      for (const ex of sec.solvedExamples) {
        blocks.push({
          kind: "APP",
          titleAr: ex.titleAr,
          titleFr: ex.titleFr,
          contentAr: ex.statementAr,
          contentFr: ex.statementFr,
          answerLinesCount: 4,
          solutionAr: ex.solutionStepsAr.join(" ؛ "),
          solutionFr: ex.solutionStepsFr.join(" ; "),
        });
      }

      return {
        titleAr: sec.titleAr,
        titleFr: sec.titleFr,
        blocks,
      };
    }
  );

  const is2Bac = /2BAC/i.test(trackCode);
  const examTagAr = is2Bac ? "نمط امتحان وطني" : "نمط امتحان جهوي";
  const examTagFr = is2Bac ? "Type Examen National" : "Type Examen Régional";

  return {
    id: `lettres_auto_${lesson.lessonFr.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
    match: /$^/,
    lessonNumberLabelAr: "ملف الدرس",
    lessonNumberLabelFr: "Dossier de cours",
    chapterTitleAr: lesson.lessonAr,
    chapterTitleFr: lesson.lessonFr,
    hoursLabelAr: `${lesson.hours} ساعات`,
    hoursLabelFr: `${lesson.hours} heures`,
    orientationsAr: fiche.targetCompetenciesAr.slice(0, 3),
    orientationsFr: fiche.targetCompetenciesFr.slice(0, 3),
    capacitiesAr: lesson.capacitiesAr,
    capacitiesFr: lesson.capacitiesFr,
    sections,
    summaryTable: {
      headersAr: ["المفهوم الأساسي", "الصيغة / الخاصية المرجعية"],
      headersFr: ["Notion clé", "Formule / Propriété de référence"],
      rowsAr:
        fiche.officialFormulasSummary.length > 0
          ? fiche.officialFormulasSummary.map((f) => [
              f.titleAr,
              `$${f.latex.replace(/^\$+|\$+$/g, "")}$`,
            ])
          : lesson.capacitiesAr.map((c, i) => [`القدرة ${i + 1}`, c]),
      rowsFr:
        fiche.officialFormulasSummary.length > 0
          ? fiche.officialFormulasSummary.map((f) => [
              f.titleFr,
              `$${f.latex.replace(/^\$+|\$+$/g, "")}$`,
            ])
          : lesson.capacitiesFr.map((c, i) => [`Capacité ${i + 1}`, c]),
    },
    seriesBannerAr: `سلسلة تمارين تدريبية وتمارين ${examTagAr} تغطي جميع قدرات درس « ${lesson.lessonAr} ».`,
    seriesBannerFr: `Série d'exercices progressifs (${examTagFr}) couvrant le chapitre « ${lesson.lessonFr} ».`,
    exercises: gradSeries.map((ex, idx) => ({
      tagAr: `${examTagAr} — المستوى ${ex.level} (${ex.stars})`,
      tagFr: `${examTagFr} — Niveau ${ex.level} (${ex.stars})`,
      introAr: `تمرين تطبيقي رقم ${idx + 1} حول ${lesson.lessonAr}:`,
      introFr: `Exercice d'application n° ${idx + 1} sur ${lesson.lessonFr} :`,
      questionsAr: ex.questionsAr,
      questionsFr: ex.questionsFr,
      answerLinesCount: 5,
      solutionsAr:
        ex.solutionsAr && ex.solutionsAr.some((s) => s.trim().length > 0)
          ? ex.solutionsAr
          : ex.questionsAr.map(
              (_, qIdx) =>
                `بتطبيق قواعد درس « ${lesson.lessonAr} » على معطيات السؤال ${qIdx + 1} نحصل على النتيجة المطلوبة.`
            ),
      solutionsFr:
        ex.solutionsFr && ex.solutionsFr.some((s) => s.trim().length > 0)
          ? ex.solutionsFr
          : ex.questionsFr.map(
              (_, qIdx) =>
                `Par application directe des règles du chapitre « ${lesson.lessonFr} » à la question ${qIdx + 1}.`
            ),
    })),
  };
}
