/**
 * بنك الدروس الكاملة وسلاسل التمارين الأصيل للأستاذ قزيبر إبراهيم
 * KOUZIBER Brahim Authentic Course & Thematic Graduated Exercise Series Bank
 *
 * مستلهم ومُعاير بنيوياً ورياضياً على ملفات الأستاذ قزيبر إبراهيم المرجعية:
 * - logique_1bac.tex    (cours.sty — مبادئ في المنطق + 10 تمارين متدرجة)
 * - barycentre_1bac.tex (cours.sty — المرجح في المستوى + خطاطات TikZ/SVG + 10 تمارين)
 * - derivation_1bac.tex (cours.sty — الاشتقاق وتطبيقاته + جدول التغيرات + 12 تمريناً)
 * - La_dérivation.tex   (Fiche Chapitre — الشريط الجانبي + مصفوفة التوجيهات 2×2 + جداول التدريب المزدوجة)
 *
 * ملاحظة لغوية صارمة:
 * كل حقل متوفر بنسختين مستقلتين تماماً (ar بالعربية الفصحى الصرفة دون أي جملة فرنسية،
 * وfr بالفرنسية الأكاديمية الرسمية لمسالك BIOF / AEFE).
 */

import { LessonItem } from "./curriculum";
import type { FullPedagogicalFiche } from "../utils/ficheGenerator";
import { buildGraduatedSeries, STAR_LEVELS, SkillLevel } from "../utils/graduatedSeriesEngine";

import { KOUZIBER_AUTHENTIC_CHAPTERS_2BAC_TC } from "./kouziberAuthenticChapters2BacTc";

export type CoursePedagogicalFigureKind =
  | "LEVER_BARYCENTRE"
  | "TRIANGLE_BARYCENTRE_CONCOURS"
  | "SECANT_TANGENT"
  | "ANGULAR_VS_VERTICAL_TANGENT"
  | "CUBIC_VARIATION_AND_CURVE"
  | "LOGIC_TRUTH_TABLE"
  | "SCALAR_PRODUCT_CIRCLE"
  | "TRIG_UNIT_CIRCLE"
  | "LN_EXP_SYMMETRY"
  | "TVI_CONTINUITY_CURVE"
  | "INTEGRAL_AREA_CURVE"
  | "COBWEB_SUITE_CONVERGENCE"
  | "COMPLEX_ARGAND_ROTATION"
  | "SPACE_SPHERE_TANGENT_PLANE"
  | "PROBABILITY_WEIGHTED_TREE";

export type CourseSemanticBlockKind =
  | "DEFI"
  | "THEO"
  | "PROPR"
  | "DEMO"
  | "REMA"
  | "INTERP"
  | "EXMPL"
  | "METH"
  | "APPL";

export interface AuthenticCourseActivity {
  titleAr: string;
  titleFr: string;
  bodyAr: string;
  bodyFr: string;
  questionsAr: string[];
  questionsFr: string[];
  figureKind?: CoursePedagogicalFigureKind;
}

export interface AuthenticCourseBlock {
  kind: CourseSemanticBlockKind;
  titleAr?: string;
  titleFr?: string;
  contentAr: string;
  contentFr: string;
  drillColumns?: 1 | 2 | 3;
  drillItemsAr?: string[];
  drillItemsFr?: string[];
  figureKind?: CoursePedagogicalFigureKind;
}

export interface AuthenticCourseSection {
  titleAr: string;
  titleFr: string;
  activity?: AuthenticCourseActivity;
  blocks: AuthenticCourseBlock[];
}

export interface AuthenticResumeRow {
  notionAr: string;
  notionFr: string;
  formulaAr: string;
  formulaFr: string;
}

export interface AuthenticThematicSeriesExercise {
  themeAr: string;
  themeFr: string;
  titleAr: string;
  titleFr: string;
  stars: "★" | "★★" | "★★★" | "★★★★";
  level: SkillLevel;
  introAr?: string;
  introFr?: string;
  columns?: 1 | 2 | 3;
  questionsAr: string[];
  questionsFr: string[];
  solutionsAr: string[];
  solutionsFr: string[];
}

export interface AuthenticCourseAndSeriesChapter {
  id: string;
  match: RegExp;
  chapterTitleAr: string;
  chapterTitleFr: string;
  volumeHoraireAr: string;
  volumeHoraireFr: string;
  historicalObservationAr: string;
  historicalObservationFr: string;
  orientationsAr: string[];
  orientationsFr: string[];
  capacitiesAr: string[];
  capacitiesFr: string[];
  prerequisitesAr: string[];
  prerequisitesFr: string[];
  extensionsAr: string[];
  extensionsFr: string[];
  closingQuote: {
    quoteAr: string;
    quoteFr: string;
    authorAr: string;
    authorFr: string;
  };
  sections: AuthenticCourseSection[];
  resumeTable: AuthenticResumeRow[];
  thematicSeries: AuthenticThematicSeriesExercise[];
}

export const KOUZIBER_AUTHENTIC_CHAPTERS: AuthenticCourseAndSeriesChapter[] = [
  // =========================================================================
  // 1. مبادئ في المنطق — NOTIONS DE LOGIQUE (1BAC)
  // =========================================================================
  {
    id: "logique_1bac",
    match: /logique|منطق|raisonnement/i,
    chapterTitleAr: "مبادئ في المنطق",
    chapterTitleFr: "Notions de logique",
    volumeHoraireAr: "8 ساعات",
    volumeHoraireFr: "8 heures",
    historicalObservationAr:
      "يُعد المنطق الرياضي لغة البرهان الصارم في الرياضيات؛ فقد وضع أرسطو أسس القياس المنطقي في العصر القديم، وطوّره فلاسفة وعلماء الحضارة الإسلامية كابن سينا والفارابي، قبل أن يمنحه جورج بول في القرن التاسع عشر صياغته الجبرية الرمزية الحديثة التي قامت عليها علوم الحاسوب والذكاء الاصطناعي.",
    historicalObservationFr:
      "La logique mathématique constitue l'architecture de toute démonstration rigoureuse. Formalisée dans l'Antiquité par Aristote puis enrichie par Ibn Sina (Avicenne), elle prend sa forme algébrique moderne au XIXe siècle grâce aux travaux de George Boole, jetant les bases de l'informatique moderne.",
    orientationsAr: [
      "تجنب الإغراق في المنطق الصوري التجريدي وتقديم المفاهيم المنطقية من خلال أمثلة مستقاة من الحساب والجبر والهندسة.",
      "تدريب المتعلمين على التمييز الدقيق بين الاستلزام والتكافؤ، وعلى توظيف مختلف أنماط الاستدلال الرياضي بحسب طبيعة المسألة.",
      "تعزيز الممارسة المنطقية باستمرار عبر جميع فصول المقرر الدراسي دون حصرها في هذا الفصل التأسيسي.",
    ],
    orientationsFr: [
      "Éviter tout exposé dogmatique de logique formelle abstraite et introduire les notions à partir de situations algébriques, arithmétiques et géométriques familières.",
      "Entraîner l'élève à distinguer implication et équivalence et à choisir le mode de raisonnement adapté au problème posé.",
      "Réinvestir les raisonnements logiques tout au long de l'année scolaire dans l'ensemble des chapitres du programme.",
    ],
    capacitiesAr: [
      "تحويل نص رياضي إلى كتابة رمزية باستعمال المكممات والروابط المنطقية والعكس.",
      "نفي عبارة مكممة وتحديد قيمة حقيقتها باستعمال المثال أو المثال المضاد.",
      "صياغة الاستلزام المضاد للعكس والاستدلال بالتكافؤات المتتالية وفصل الحالات.",
      "إنجاز براهين بالخلف وبالترجع في وضعيات عددية وجبرية متنوعة.",
    ],
    capacitiesFr: [
      "Traduire un énoncé mathématique en écriture symbolique à l'aide des connecteurs et des quantificateurs, et inversement.",
      "Nier une proposition quantifiée et déterminer sa valeur de vérité (exemple ou contre-exemple).",
      "Raisonner par équivalences successives, par contraposée et par disjonction des cas.",
      "Mener une démonstration par l'absurde et un raisonnement par récurrence.",
    ],
    prerequisitesAr: [
      "المجموعات العددية $\\mathbb{N}$ و$\\mathbb{Z}$ و$\\mathbb{Q}$ و$\\mathbb{R}$ وقواعد الترتيب في $\\mathbb{R}$.",
      "المتطابقات الهامة وحل المعادلات والمتراجحات من الدرجتين الأولى والثانية.",
      "قابلية القسمة في $\\mathbb{N}$ والأعداد الزوجية والفردية.",
    ],
    prerequisitesFr: [
      "Ensembles de nombres $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ et règles d'ordre dans $\\mathbb{R}$.",
      "Identités remarquables, équations et inéquations du premier et du second degré.",
      "Arithmétique élémentaire dans $\\mathbb{N}$ (parité, divisibilité, nombres premiers).",
    ],
    extensionsAr: [
      "براهين التحليل والجبر والهندسة في سنتي البكالوريا (النهايات، الاشتقاق، المتتاليات).",
      "الخوارزميات والبرمجة الشرطية والجبر البولياني والدارات الرقمية.",
    ],
    extensionsFr: [
      "Rédaction rigoureuse en Analyse, Algèbre et Géométrie (suites par récurrence, limites, dérivabilité).",
      "Algorithmique, structures conditionnelles, algèbre de Boole et circuits logiques.",
    ],
    closingQuote: {
      quoteAr: "لا تقبل شيئاً على أنه حق ما لم تعرف يقيناً وببداهة البرهان أنه كذلك.",
      quoteFr: "Ne recevoir jamais aucune chose pour vraie que je ne la connusse évidemment être telle.",
      authorAr: "رينيه ديكارت — مقال في المنهج",
      authorFr: "René Descartes — Discours de la méthode",
    },
    sections: [
      {
        titleAr: "العبارات والدوال العبارية والمكممات",
        titleFr: "Propositions, fonctions propositionnelles et quantificateurs",
        activity: {
          titleAr: "نشاط بنائي: التمييز بين العبارة والدالة العبارية",
          titleFr: "Activité introductive : Énoncés, vérité et variables",
          bodyAr:
            "نعتبر الجمل الرياضية الآتية حيث $x \\in \\mathbb{R}$ و$n \\in \\mathbb{N}$ :",
          bodyFr:
            "On considère les énoncés mathématiques suivants, où $x \\in \\mathbb{R}$ et $n \\in \\mathbb{N}$ :",
          questionsAr: [
            "حدد أي الجملتين تحمل معنى الصواب أو الخطأ بشكل قاطع: $(E_1): \\text{« } (-3)^2 = 9 \\text{ »}$ أم $(E_2): \\text{« } x^2 - 4 = 0 \\text{ »}$ ؟",
            "من أجل أي قيم للعدد الحقيقي $x$ تصبح الجملة $(E_2)$ صحيحة ؟ وماذا يحدث لقيمتها إذا عوضنا $x = 1$ ؟",
            "هل العبارة « لكل عدد حقيقي $x$ لدينا $x^2 + 1 > 0$ » صحيحة ؟ وهل العبارة « لكل عدد طبيعي $n$ لدينا $n^2 - n + 11$ عدد أولي » صحيحة ؟ (جرب $n = 11$).",
          ],
          questionsFr: [
            "Parmi les énoncés $(E_1) : (-3)^2 = 9$ et $(E_2) : x^2 - 4 = 0$, lequel possède immédiatement une valeur de vérité ?",
            "Pour quelles valeurs de $x \\in \\mathbb{R}$ l'énoncé $(E_2)$ devient-il vrai ? Qu'en est-il pour $x = 1$ ?",
            "L'affirmation « Pour tout réel $x$, $x^2 + 1 > 0$ » est-elle vraie ? Et l'affirmation « Pour tout $n \\in \\mathbb{N}$, $n^2 - n + 11$ est premier » (tester $n = 11$) ?",
          ],
        },
        blocks: [
          {
            kind: "DEFI",
            titleAr: "العبارة والدالة العبارية",
            titleFr: "Proposition et fonction propositionnelle",
            contentAr:
              "**العبارة** (أو القضية المنطقية) هي كل نص رياضي يحمل معنى يكون إما صحيحاً (ونرمز لقيمة حقيقته بـ $V$ أو $1$) وإما خاطئاً (ونرمز لقيمة حقيقته بـ $F$ أو $0$)، ولا يمكن أن يكون صحيحاً وخاطئاً في آن واحد.\n**الدالة العبارية** $P(x)$ المعرفة على مجموعة $E$ هي كل نص رياضي يتضمن متغيراً (أو أكثر) $x \\in E$ بحيث يصبح عبارة منطقية كلما عوضنا $x$ بعنصر محدد من $E$.",
            contentFr:
              "Une **proposition** (ou assertion) est un énoncé mathématique auquel on peut attribuer sans ambiguïté la valeur de vérité **Vrai ($V$ ou $1$)** ou **Faux ($F$ ou $0$)**.\nUne **fonction propositionnelle** $P(x)$ sur un ensemble $E$ est un énoncé contenant une variable $x \\in E$ qui devient une proposition dès que l'on remplace $x$ par un élément fixé de $E$.",
          },
          {
            kind: "DEFI",
            titleAr: "المكمم الكوني والمكمم الوجودي",
            titleFr: "Quantificateur universel et quantificateur existentiel",
            contentAr:
              "لتكن $P(x)$ دالة عبارية معرفة على مجموعة غير فارغة $E$ :\n- العبارة $(\\forall x \\in E),\\; P(x)$ تعني « مهما يكن $x$ من $E$ فإن $P(x)$ محققة »، ويسمى الرمز $\\forall$ **المكمم الكوني**.\n- العبارة $(\\exists x \\in E),\\; P(x)$ تعني « يوجد على الأقل عنصر $x$ من $E$ يحقق $P(x)$ »، ويسمى الرمز $\\exists$ **المكمم الوجودي**.\n- الرمز $(\\exists! x \\in E),\\; P(x)$ يعني وجود عنصر **وحيد** $x$ من $E$ يحقق $P(x)$.",
            contentFr:
              "Soit $P(x)$ une fonction propositionnelle définie sur un ensemble non vide $E$ :\n- $(\\forall x \\in E),\\; P(x)$ se lit « pour tout $x \\in E$, $P(x)$ est vraie » ; le symbole $\\forall$ est le **quantificateur universel**.\n- $(\\exists x \\in E),\\; P(x)$ se lit « il existe au moins un $x \\in E$ tel que $P(x)$ soit vraie » ; $\\exists$ est le **quantificateur existentiel**.\n- $(\\exists! x \\in E),\\; P(x)$ signifie qu'il existe un **unique** élément $x \\in E$ vérifiant $P(x)$.",
          },
          {
            kind: "PROPR",
            titleAr: "نفي العبارات المكممة وترتيب المكممات",
            titleFr: "Négation des propositions quantifiées",
            contentAr:
              "نفي العبارة $(\\forall x \\in E),\\; P(x)$ هو العبارة $(\\exists x \\in E),\\; \\neg P(x)$.\nنفي العبارة $(\\exists x \\in E),\\; P(x)$ هو العبارة $(\\forall x \\in E),\\; \\neg P(x)$.\nوبوجه عام، عند نفي عبارة تتضمن عدة مكممات متتالية، نُبدل كل $\\forall$ بـ $\\exists$ وكل $\\exists$ بـ $\\forall$ ثم ننفي الخاصية النهائية.",
            contentFr:
              "La négation de $(\\forall x \\in E),\\; P(x)$ est $(\\exists x \\in E),\\; \\neg P(x)$.\nLa négation de $(\\exists x \\in E),\\; P(x)$ est $(\\forall x \\in E),\\; \\neg P(x)$.\nDe plus, l'ordre de deux quantificateurs de natures différentes est essentiel : $(\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; y = 2x$ est **vraie**, tandis que $(\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}),\\; y = 2x$ est **fausse**.",
          },
          {
            kind: "APPL",
            titleAr: "تمرين تطبيقي فوري: النفي وقيمة الحقيقة",
            titleFr: "Application directe : Négation et valeur de vérité",
            contentAr: "حدد نفي كل عبارة من العبارات الآتية ثم ادرس صحتها :",
            contentFr: "Donner la négation et la valeur de vérité de chacune des propositions suivantes :",
            drillColumns: 2,
            drillItemsAr: [
              "$P_1 : (\\forall x \\in \\mathbb{R}),\\; x^2 - 2x + 2 > 0$",
              "$P_2 : (\\exists n \\in \\mathbb{N}),\\; n^2 + n = 7$",
              "$P_3 : (\\forall x \\in [1;+\\infty[),\\; x + \\dfrac{1}{x} \\ge 2$",
              "$P_4 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; x + y > 0$",
            ],
            drillItemsFr: [
              "$P_1 : (\\forall x \\in \\mathbb{R}),\\; x^2 - 2x + 2 > 0$",
              "$P_2 : (\\exists n \\in \\mathbb{N}),\\; n^2 + n = 7$",
              "$P_3 : (\\forall x \\in [1;+\\infty[),\\; x + \\dfrac{1}{x} \\ge 2$",
              "$P_4 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; x + y > 0$",
            ],
          },
        ],
      },
      {
        titleAr: "الروابط المنطقية والقوانين الأساسية",
        titleFr: "Connecteurs logiques et lois logiques fondamentales",
        blocks: [
          {
            kind: "DEFI",
            titleAr: "العطف، الفصل، الاستلزام والتكافؤ",
            titleFr: "Conjonction, disjonction, implication et équivalence",
            contentAr:
              "لتكن $P$ و$Q$ عبارتين منطقيتين :\n- **العطف** $(P \\land Q)$ : تكون صحيحة فقط إذا كانت $P$ و$Q$ صحيحتين معاً.\n- **الفصل** $(P \\lor Q)$ : تكون خاطئة فقط إذا كانت $P$ و$Q$ خاطئتين معاً.\n- **الاستلزام** $(P \\Rightarrow Q)$ : تكون خاطئة في حالة وحيدة هي عندما تكون $P$ صحيحة و$Q$ خاطئة (وتكافئ $\\neg P \\lor Q$).\n- **التكافؤ** $(P \\Leftrightarrow Q)$ : تكون صحيحة عندما يكون للعبارتين $P$ و$Q$ نفس قيمة الحقيقة.",
            contentFr:
              "Soient $P$ et $Q$ deux propositions :\n- **Conjonction** $(P \\land Q)$ : vraie uniquement lorsque $P$ et $Q$ sont simultanément vraies.\n- **Disjonction** $(P \\lor Q)$ : fausse uniquement lorsque $P$ et $Q$ sont simultanément fausses.\n- **Implication** $(P \\Rightarrow Q)$ : fausse dans un seul cas, lorsque $P$ est vraie et $Q$ est fausse (équivaut à $\\neg P \\lor Q$).\n- **Équivalence** $(P \\Leftrightarrow Q)$ : vraie lorsque $P$ et $Q$ ont la même valeur de vérité.",
            figureKind: "LOGIC_TRUTH_TABLE",
          },
          {
            kind: "THEO",
            titleAr: "قوانين مورغان ونفي الاستلزام والاستلزام المضاد للعكس",
            titleFr: "Lois de De Morgan, négation de l'implication et contraposée",
            contentAr:
              "مهما تكن العبارتان $P$ و$Q$، فإن العبارات الآتية قوانين منطقية (صحيحة دائماً) :\n1. **قانونا مورغان** : $\\neg(P \\land Q) \\Leftrightarrow (\\neg P \\lor \\neg Q)$ وكذلك $\\neg(P \\lor Q) \\Leftrightarrow (\\neg P \\land \\neg Q)$.\n2. **نفي الاستلزام** : $\\neg(P \\Rightarrow Q) \\Leftrightarrow (P \\land \\neg Q)$.\n3. **الاستلزام المضاد للعكس** : $(P \\Rightarrow Q) \\Leftrightarrow (\\neg Q \\Rightarrow \\neg P)$.",
            contentFr:
              "Pour toutes propositions $P$ et $Q$, les équivalences suivantes sont des lois logiques (tautologies) :\n1. **Lois de De Morgan** : $\\neg(P \\land Q) \\Leftrightarrow (\\neg P \\lor \\neg Q)$ et $\\neg(P \\lor Q) \\Leftrightarrow (\\neg P \\land \\neg Q)$.\n2. **Négation d'une implication** : $\\neg(P \\Rightarrow Q) \\Leftrightarrow (P \\land \\neg Q)$.\n3. **Principe de contraposition** : $(P \\Rightarrow Q) \\Leftrightarrow (\\neg Q \\Rightarrow \\neg P)$.",
          },
          {
            kind: "DEMO",
            titleAr: "برهان تكافؤ الاستلزام مع مضاده للعكس",
            titleFr: "Démonstration de la loi de contraposition",
            contentAr:
              "العبارة $(P \\Rightarrow Q)$ تكافئ $(\\neg P \\lor Q)$.\nوبالمثل، العبارة $(\\neg Q \\Rightarrow \\neg P)$ تكافئ $\\neg(\\neg Q) \\lor (\\neg P)$ أي $(Q \\lor \\neg P)$.\nوبما أن فصل العبارات تبادلي فإن $(\\neg P \\lor Q) \\Leftrightarrow (Q \\lor \\neg P)$، ومنه $(P \\Rightarrow Q) \\Leftrightarrow (\\neg Q \\Rightarrow \\neg P)$.",
            contentFr:
              "Par définition, $(P \\Rightarrow Q) \\Leftrightarrow (\\neg P \\lor Q)$.\nDe même, $(\\neg Q \\Rightarrow \\neg P) \\Leftrightarrow (\\neg(\\neg Q) \\lor \\neg P) \\Leftrightarrow (Q \\lor \\neg P)$.\nPar commutativité de la disjonction $\\lor$, les deux propositions ont exactement la même table de vérité : $(P \\Rightarrow Q) \\Leftrightarrow (\\neg Q \\Rightarrow \\neg P)$.",
          },
        ],
      },
      {
        titleAr: "أنماط الاستدلال الرياضي الكبرى",
        titleFr: "Les grands modes de raisonnement mathématique",
        blocks: [
          {
            kind: "METH",
            titleAr: "1. الاستدلال بالمثال المضاد والتكافؤات المتتالية",
            titleFr: "1. Contre-exemple et équivalences successives",
            contentAr:
              "- لإثبات خطأ عبارة كونية $(\\forall x \\in E),\\; P(x)$ يكفي تقديم **مثال مضاد** واحد $x_0 \\in E$ يحقق $\\neg P(x_0)$.\n- لإثبات تكافؤ $P \\Leftrightarrow Q$ نربط $P$ بعبارة معلومة الصحة عبر سلسلة تكافؤات متتالية مبررة : $P \\Leftrightarrow P_1 \\Leftrightarrow \\dots \\Leftrightarrow Q$.",
            contentFr:
              "- Pour réfuter $(\\forall x \\in E),\\; P(x)$, il suffit d'exhiber **un seul contre-exemple** $x_0 \\in E$ vérifiant $\\neg P(x_0)$.\n- Pour établir $P \\Leftrightarrow Q$ (ou démontrer $P$ en la ramenant à une identité vraie), on enchaîne des équivalences réversibles justifiées.",
          },
          {
            kind: "EXMPL",
            titleAr: "مثال محلول بالتكافؤات المتتالية",
            titleFr: "Exemple résolu par équivalences successives",
            contentAr:
              "لنبين أنه لكل $(x,y) \\in \\mathbb{R}^2$ لدينا $x^2 + y^2 \\ge 2xy$ :\nلدينا $x^2 + y^2 \\ge 2xy \\Leftrightarrow x^2 - 2xy + y^2 \\ge 0 \\Leftrightarrow (x - y)^2 \\ge 0$.\nوبما أن مربع كل عدد حقيقي موجب في $\\mathbb{R}$، فإن العبارة الأخيرة صحيحة دوماً، وبالتالي $x^2 + y^2 \\ge 2xy$.",
            contentFr:
              "Montrons que pour tous réels $x, y$, on a $x^2 + y^2 \\ge 2xy$ :\n$x^2 + y^2 \\ge 2xy \\Leftrightarrow x^2 - 2xy + y^2 \\ge 0 \\Leftrightarrow (x - y)^2 \\ge 0$.\nOr un carré est toujours positif dans $\\mathbb{R}$, donc l'inégalité initiale est vraie pour tout $(x,y) \\in \\mathbb{R}^2$.",
          },
          {
            kind: "METH",
            titleAr: "2. الاستدلال بالاستلزام المضاد للعكس والاستدلال بالخلف",
            titleFr: "2. Raisonnement par contraposée et par l'absurde",
            contentAr:
              "- **المضاد للعكس** : لإثبات $(P \\Rightarrow Q)$ نبرهن على $(\\neg Q \\Rightarrow \\neg P)$.\n- **الاستدلال بالخلف** : لإثبات صحة عبارة $R$، نفترض أن نفيها $\\neg R$ صحيح، ونستنتج تناقضاً منطقياً مع معطيات المسألة أو خاصية رياضية ثابتة.",
            contentFr:
              "- **Par contraposée** : pour prouver $P \\Rightarrow Q$, on suppose $\\neg Q$ et on démontre $\\neg P$.\n- **Par l'absurde** : pour démontrer qu'une proposition $R$ est vraie, on suppose $\\neg R$ vraie et on aboutit à une contradiction.",
          },
          {
            kind: "DEMO",
            titleAr: "برهان لاجذرية العدد $\\sqrt{2}$ بالخلف",
            titleFr: "Démonstration classique par l'absurde : $\\sqrt{2} \\notin \\mathbb{Q}$",
            contentAr:
              "نفترض بالخلف أن $\\sqrt{2} \\in \\mathbb{Q}$؛ إذن يوجد عددان صحيحان أوليان فيما بينهما $p \\in \\mathbb{Z}$ و$q \\in \\mathbb{N}^*$ ($\gcd(p,q)=1$) بحيث $\\sqrt{2} = \\dfrac{p}{q}$.\nبتربيع الطرفين نحصل على $p^2 = 2q^2$، أي أن $p^2$ زوجي، ومنه $p$ زوجي (بالمضاد للعكس لأن مربع الفردي فردي).\nنضع $p = 2k$ ($k \\in \\mathbb{Z}$) فنجد $4k^2 = 2q^2 \\Rightarrow q^2 = 2k^2$، ومنه $q$ زوجي أيضاً.\nإذن $2$ يقسم كلاً من $p$ و$q$، وهذا يناقض كون الكسر $\\dfrac{p}{q}$ غير قابل للاختزال! وبالتالي $\\sqrt{2} \\notin \\mathbb{Q}$.",
            contentFr:
              "Supposons par l'absurde que $\\sqrt{2} \\in \\mathbb{Q}$. Il existe alors $p \\in \\mathbb{N}^*$ et $q \\in \\mathbb{N}^*$ premiers entre eux ($\\gcd(p,q)=1$) tels que $\\sqrt{2} = \\dfrac{p}{q}$.\nEn élevant au carré : $p^2 = 2q^2$, donc $p^2$ est pair, ce qui implique (par contraposée) que $p$ est pair.\nPosons $p = 2k$ ($k \\in \\mathbb{N}^*$). Alors $4k^2 = 2q^2$, soit $q^2 = 2k^2$, d'où $q$ est également pair.\nAinsi $2$ divise à la fois $p$ et $q$, ce qui contredit $\\gcd(p,q)=1$. Conclusion : $\\sqrt{2} \\notin \\mathbb{Q}$.",
          },
          {
            kind: "THEO",
            titleAr: "3. مبدأ الاستدلال بالترجع وفصل الحالات",
            titleFr: "3. Raisonnement par disjonction des cas et par récurrence",
            contentAr:
              "- **فصل الحالات** : نجزئ مجموعة الدراسة $E = E_1 \\cup E_2$ (مثل $n$ زوجي / $n$ فردي أو إشارة مقياس) ونثبت الخاصية في كل حالة.\n- **مبدأ الترجع** : لتكن $P(n)$ خاصية متعلقة بعدد صحيح طبيعي $n \\ge n_0$. إذا تحقق :\n  1) **الأساس** : $P(n_0)$ صحيحة؛\n  2) **الوراثة** : لكل $n \\ge n_0$ ثابت، $(P(n) \\Rightarrow P(n+1))$ صحيحة؛\n  فإن $P(n)$ صحيحة لكل عدد صحيح طبيعي $n \\ge n_0$.",
            contentFr:
              "- **Disjonction des cas** : on partitionne l'ensemble d'étude $E = E_1 \\cup E_2$ (ex. parité de $n$ ou signe d'une valeur absolue) et on vérifie la propriété sur chaque sous-cas.\n- **Principe de récurrence** : soit $P(n)$ une propriété dépendant d'un entier $n \\ge n_0$. Si :\n  1) **Initialisation** : $P(n_0)$ est vraie ;\n  2) **Hérédité** : pour un entier $n \\ge n_0$ fixé quelconque, $P(n) \\Rightarrow P(n+1)$ ;\n  alors $(\\forall n \\ge n_0),\\; P(n)$ est vraie.",
          },
          {
            kind: "EXMPL",
            titleAr: "مثال محلول بالترجع: مجموع الأعداد الصحيحة الأولى",
            titleFr: "Exemple résolu par récurrence",
            contentAr:
              "لنبين بالترجع أنه لكل $n \\in \\mathbb{N}^*$ لدينا $S_n = 1 + 2 + \\dots + n = \\dfrac{n(n+1)}{2}$ :\n- **الأساس** ($n=1$) : $S_1 = 1$ و$\\dfrac{1(1+1)}{2} = 1$، إذن العلاقة صحيحة من أجل $n=1$.\n- **الوراثة** : ليكن $n \\in \\mathbb{N}^*$، نفترض أن $S_n = \\dfrac{n(n+1)}{2}$ ونبين أن $S_{n+1} = \\dfrac{(n+1)(n+2)}{2}$.\nلدينا $S_{n+1} = S_n + (n+1) = \\dfrac{n(n+1)}{2} + (n+1) = (n+1)\\left(\\dfrac{n}{2} + 1\\right) = \\dfrac{(n+1)(n+2)}{2}$.\n- **الخلاصة** : حسب مبدأ الترجع، $(\\forall n \\in \\mathbb{N}^*),\\; \\sum_{k=1}^n k = \\dfrac{n(n+1)}{2}$.",
            contentFr:
              "Montrons par récurrence que pour tout $n \\in \\mathbb{N}^*$, $S_n = \\sum_{k=1}^n k = \\dfrac{n(n+1)}{2}$ :\n- **Initialisation** ($n=1$) : $S_1 = 1$ et $\\dfrac{1 \\times 2}{2} = 1$, la propriété est vraie au rang $1$.\n- **Hérédité** : soit $n \\in \\mathbb{N}^*$ fixé tel que $S_n = \\dfrac{n(n+1)}{2}$. Alors :\n$S_{n+1} = S_n + (n+1) = \\dfrac{n(n+1)}{2} + (n+1) = \\dfrac{(n+1)(n+2)}{2}$, donc la propriété est vraie au rang $n+1$.\n- **Conclusion** : par récurrence, $(\\forall n \\in \\mathbb{N}^*),\\; \\sum_{k=1}^n k = \\dfrac{n(n+1)}{2}$.",
          },
        ],
      },
    ],
    resumeTable: [
      {
        notionAr: "نفي المكممات",
        notionFr: "Négation des quantificateurs",
        formulaAr: "$\\neg(\\forall x \\in E,\\; P(x)) \\Leftrightarrow (\\exists x \\in E,\\; \\neg P(x))$",
        formulaFr: "$\\neg(\\forall x \\in E,\\; P(x)) \\Leftrightarrow (\\exists x \\in E,\\; \\neg P(x))$",
      },
      {
        notionAr: "قانونا مورغان",
        notionFr: "Lois de De Morgan",
        formulaAr: "$\\neg(P \\land Q) \\Leftrightarrow (\\neg P \\lor \\neg Q)$ ؛ $\\neg(P \\lor Q) \\Leftrightarrow (\\neg P \\land \\neg Q)$",
        formulaFr: "$\\neg(P \\land Q) \\Leftrightarrow (\\neg P \\lor \\neg Q)$ ; $\\neg(P \\lor Q) \\Leftrightarrow (\\neg P \\land \\neg Q)$",
      },
      {
        notionAr: "تعريف الاستلزام ونفيه",
        notionFr: "Implication et sa négation",
        formulaAr: "$(P \\Rightarrow Q) \\Leftrightarrow (\\neg P \\lor Q)$ ؛ $\\neg(P \\Rightarrow Q) \\Leftrightarrow (P \\land \\neg Q)$",
        formulaFr: "$(P \\Rightarrow Q) \\Leftrightarrow (\\neg P \\lor Q)$ ; $\\neg(P \\Rightarrow Q) \\Leftrightarrow (P \\land \\neg Q)$",
      },
      {
        notionAr: "الاستلزام المضاد للعكس",
        notionFr: "Contraposée",
        formulaAr: "$(P \\Rightarrow Q) \\Leftrightarrow (\\neg Q \\Rightarrow \\neg P)$",
        formulaFr: "$(P \\Rightarrow Q) \\Leftrightarrow (\\neg Q \\Rightarrow \\neg P)$",
      },
      {
        notionAr: "التكافؤ المنطقي",
        notionFr: "Équivalence logique",
        formulaAr: "$(P \\Leftrightarrow Q) \\Leftrightarrow [(P \\Rightarrow Q) \\land (Q \\Rightarrow P)]$",
        formulaFr: "$(P \\Leftrightarrow Q) \\Leftrightarrow [(P \\Rightarrow Q) \\land (Q \\Rightarrow P)]$",
      },
      {
        notionAr: "مبدأ الاستدلال بالترجع",
        notionFr: "Principe de récurrence",
        formulaAr: "$[P(n_0) \\text{ و } (\\forall n \\ge n_0,\\; P(n) \\Rightarrow P(n+1))] \\Rightarrow (\\forall n \\ge n_0,\\; P(n))$",
        formulaFr: "$[P(n_0) \\land (\\forall n \\ge n_0,\\; P(n) \\Rightarrow P(n+1))] \\Rightarrow (\\forall n \\ge n_0,\\; P(n))$",
      },
    ],
    thematicSeries: [
      {
        themeAr: "المكممات، النفي وقيمة الحقيقة",
        themeFr: "Quantificateurs, négation et valeurs de vérité",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★",
        level: "N1",
        introAr: "اكتب نفي كل عبارة من العبارات الآتية ثم حدد قيمة حقيقتها مع التعليل :",
        introFr: "Donner la négation et déterminer, en justifiant, la valeur de vérité de chacune des propositions :",
        columns: 2,
        questionsAr: [
          "$P_1 : (\\forall x \\in \\mathbb{R}),\\; x^2 - 4x + 5 > 0$",
          "$P_2 : (\\exists x \\in \\mathbb{R}),\\; x^2 + 3x + 4 = 0$",
          "$P_3 : (\\forall n \\in \\mathbb{N}),\\; n^2 + n + 1 \\text{ فردي}$",
          "$P_4 : (\\exists x \\in \\mathbb{Q}),\\; 2x^2 - 9 = 0$",
        ],
        questionsFr: [
          "$P_1 : (\\forall x \\in \\mathbb{R}),\\; x^2 - 4x + 5 > 0$",
          "$P_2 : (\\exists x \\in \\mathbb{R}),\\; x^2 + 3x + 4 = 0$",
          "$P_3 : (\\forall n \\in \\mathbb{N}),\\; n^2 + n + 1 \\text{ est impair}$",
          "$P_4 : (\\exists x \\in \\mathbb{Q}),\\; 2x^2 - 9 = 0$",
        ],
        solutionsAr: [
          "$\\neg P_1 : (\\exists x \\in \\mathbb{R}),\\; x^2 - 4x + 5 \\le 0$. ولدينا $x^2 - 4x + 5 = (x-2)^2 + 1 \\ge 1 > 0$، إذن $P_1$ صحيحة.",
          "$\\neg P_2 : (\\forall x \\in \\mathbb{R}),\\; x^2 + 3x + 4 \\neq 0$. المميز $\\Delta = 9 - 16 = -7 < 0$، إذن $P_2$ خاطئة.",
          "$\\neg P_3 : (\\exists n \\in \\mathbb{N}),\\; n^2 + n + 1 \\text{ زوجي}$. بما أن $n(n+1)$ جداء عددين متتابعين فهو زوجي دوماً، ومنه $n^2+n+1$ فردي؛ إذن $P_3$ صحيحة.",
          "$\\neg P_4 : (\\forall x \\in \\mathbb{Q}),\\; 2x^2 - 9 \\neq 0$. حلول $2x^2=9$ هي $\\pm \\dfrac{3}{\\sqrt{2}} \\notin \\mathbb{Q}$، إذن $P_4$ خاطئة.",
        ],
        solutionsFr: [
          "$\\neg P_1 : (\\exists x \\in \\mathbb{R}),\\; x^2 - 4x + 5 \\le 0$. Or $x^2 - 4x + 5 = (x-2)^2 + 1 \\ge 1 > 0$, donc $P_1$ est vraie.",
          "$\\neg P_2 : (\\forall x \\in \\mathbb{R}),\\; x^2 + 3x + 4 \\neq 0$. Comme $\\Delta = 9 - 16 = -7 < 0$, $P_2$ est fausse.",
          "$\\neg P_3 : (\\exists n \\in \\mathbb{N}),\\; n^2 + n + 1 \\text{ est pair}$. Or $n(n+1)$ est pair donc $n^2+n+1$ est toujours impair : $P_3$ est vraie.",
          "$\\neg P_4 : (\\forall x \\in \\mathbb{Q}),\\; 2x^2 - 9 \\neq 0$. Les racines $\\pm \\dfrac{3}{\\sqrt{2}} \\notin \\mathbb{Q}$, donc $P_4$ est fausse.",
        ],
      },
      {
        themeAr: "المكممات، النفي وقيمة الحقيقة",
        themeFr: "Quantificateurs, négation et valeurs de vérité",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "انفِ العبارة المزدوجة $Q_1 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; x + 2y = 5$ ثم حدد قيمة حقيقتها.",
          "انفِ العبارة $Q_2 : (\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}),\\; x + 2y = 5$ ثم حدد قيمة حقيقتها.",
          "استدل بمثال مضاد لإثبات خطأ العبارة : $(\\forall (a,b) \\in (\\mathbb{R}^+)^2),\\; \\sqrt{a+b} = \\sqrt{a} + \\sqrt{b}$.",
        ],
        questionsFr: [
          "Nier la proposition $Q_1 : (\\forall x \\in \\mathbb{R})(\\exists y \\in \\mathbb{R}),\\; x + 2y = 5$, puis donner sa valeur de vérité.",
          "Nier la proposition $Q_2 : (\\exists y \\in \\mathbb{R})(\\forall x \\in \\mathbb{R}),\\; x + 2y = 5$, puis donner sa valeur de vérité.",
          "À l'aide d'un contre-exemple, réfuter : $(\\forall (a,b) \\in (\\mathbb{R}^+)^2),\\; \\sqrt{a+b} = \\sqrt{a} + \\sqrt{b}$.",
        ],
        solutionsAr: [
          "$\\neg Q_1 : (\\exists x \\in \\mathbb{R})(\\forall y \\in \\mathbb{R}),\\; x + 2y \\neq 5$. لكل $x \\in \\mathbb{R}$ نضع $y = \\dfrac{5-x}{2} \\in \\mathbb{R}$، إذن $Q_1$ صحيحة.",
          "$\\neg Q_2 : (\\forall y \\in \\mathbb{R})(\\exists x \\in \\mathbb{R}),\\; x + 2y \\neq 5$. من أجل أي $y$ نختار $x = 6 - 2y$ فنجد $x+2y=6 \\neq 5$، إذن $\\neg Q_2$ صحيحة و$Q_2$ خاطئة.",
          "مثال مضاد : من أجل $a = 9$ و$b = 16$ لدينا $\\sqrt{9+16} = \\sqrt{25} = 5$ بينما $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7 \\neq 5$.",
        ],
        solutionsFr: [
          "$\\neg Q_1 : (\\exists x \\in \\mathbb{R})(\\forall y \\in \\mathbb{R}),\\; x + 2y \\neq 5$. Pour tout $x \\in \\mathbb{R}$, $y = \\dfrac{5-x}{2}$ convient, donc $Q_1$ est vraie.",
          "$\\neg Q_2 : (\\forall y \\in \\mathbb{R})(\\exists x \\in \\mathbb{R}),\\; x + 2y \\neq 5$. Pour tout $y$, en prenant $x = 6 - 2y$ on a $x+2y=6 \\neq 5$, donc $Q_2$ est fausse.",
          "Contre-exemple : pour $a = 9$ et $b = 16$, $\\sqrt{9+16} = 5$ tandis que $\\sqrt{9}+\\sqrt{16} = 7 \\neq 5$.",
        ],
      },
      {
        themeAr: "الاستدلال بالتكافؤات المتتالية",
        themeFr: "Raisonnement par équivalences successives",
        titleAr: "التمرين 03",
        titleFr: "Exercice 03",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "بين أنه لكل $(a,b) \\in (\\mathbb{R}^+)^2$ لدينا : $\\dfrac{a+b}{2} \\ge \\sqrt{ab}$. ومتى تتحقق المساواة ؟",
          "بين أنه لكل $(x,y) \\in \\mathbb{R}^2$ لدينا : $x^2 + y^2 + 1 \\ge xy + x + y$.",
          "حل في $\\mathbb{R}$ بالتكافؤات المتتالية المعادلة : $\\sqrt{2x + 3} = x$.",
        ],
        questionsFr: [
          "Montrer que pour tous réels positifs $a$ et $b$ : $\\dfrac{a+b}{2} \\ge \\sqrt{ab}$, et préciser le cas d'égalité.",
          "Montrer que pour tout $(x,y) \\in \\mathbb{R}^2$ : $x^2 + y^2 + 1 \\ge xy + x + y$.",
          "Résoudre dans $\\mathbb{R}$ par équivalences successives l'équation : $\\sqrt{2x + 3} = x$.",
        ],
        solutionsAr: [
          "$\\dfrac{a+b}{2} \\ge \\sqrt{ab} \\Leftrightarrow a + b - 2\\sqrt{ab} \\ge 0 \\Leftrightarrow (\\sqrt{a} - \\sqrt{b})^2 \\ge 0$ (صحيحة دوماً، والمساواة عند $a=b$).",
          "بضرب الطرفين في $2$ : $2x^2+2y^2+2 - 2xy - 2x - 2y \\ge 0 \\Leftrightarrow (x-y)^2 + (x-1)^2 + (y-1)^2 \\ge 0$ (مجموع مربعات موجب دائماً).",
          "$\\sqrt{2x+3} = x \\Leftrightarrow (x \\ge 0 \\text{ و } 2x+3 = x^2) \\Leftrightarrow (x \\ge 0 \\text{ و } (x-3)(x+1)=0) \\Leftrightarrow x = 3$. إذن $S = \\{3\\}$.",
        ],
        solutionsFr: [
          "$\\dfrac{a+b}{2} \\ge \\sqrt{ab} \\Leftrightarrow (\\sqrt{a} - \\sqrt{b})^2 \\ge 0$, toujours vrai sur $(\\mathbb{R}^+)^2$ avec égalité si et seulement si $a = b$.",
          "En multipliant par $2$ : $x^2+y^2+1 \\ge xy+x+y \\Leftrightarrow (x-y)^2 + (x-1)^2 + (y-1)^2 \\ge 0$, somme de trois carrés toujours positive.",
          "$\\sqrt{2x+3} = x \\Leftrightarrow (x \\ge 0 \\text{ et } x^2 - 2x - 3 = 0) \\Leftrightarrow (x \\ge 0 \\text{ et } (x-3)(x+1)=0) \\Leftrightarrow x = 3$. Donc $S = \\{3\\}$.",
        ],
      },
      {
        themeAr: "الاستدلال بالمضاد للعكس",
        themeFr: "Raisonnement par contraposée",
        titleAr: "التمرين 04",
        titleFr: "Exercice 04",
        stars: "★★",
        level: "N2",
        questionsAr: [
          "بين بالمضاد للعكس أنه لكل $n \\in \\mathbb{N}$ : $(n^2 \\text{ فردي}) \\Rightarrow (n \\text{ فردي})$.",
          "ليكن $x$ و$y$ عددين حقيقيين. بين بالمضاد للعكس أن : $(x \\neq y \\text{ و } xy \\neq 1) \\Rightarrow \\dfrac{x}{x^2+1} \\neq \\dfrac{y}{y^2+1}$.",
        ],
        questionsFr: [
          "Démontrer par contraposée que pour tout $n \\in \\mathbb{N}$ : $(n^2 \\text{ est impair}) \\Rightarrow (n \\text{ est impair})$.",
          "Soient $x, y \\in \\mathbb{R}$. Montrer par contraposée que : $(x \\neq y \\text{ et } xy \\neq 1) \\Rightarrow \\dfrac{x}{x^2+1} \\neq \\dfrac{y}{y^2+1}$.",
        ],
        solutionsAr: [
          "نبرهن المضاد للعكس : $(n \\text{ زوجي}) \\Rightarrow (n^2 \\text{ زوجي})$. إذا كان $n = 2k$ فإن $n^2 = 4k^2 = 2(2k^2)$ زوجي. إذن الاستلزام الأصلي صحيح.",
          "نبرهن المضاد للعكس : $\\dfrac{x}{x^2+1} = \\dfrac{y}{y^2+1} \\Rightarrow (x = y \\text{ أو } xy = 1)$. لدينا $x(y^2+1) = y(x^2+1) \\Leftrightarrow xy(y-x) - (y-x) = 0 \\Leftrightarrow (y-x)(xy-1) = 0 \\Leftrightarrow x = y \\text{ أو } xy = 1$.",
        ],
        solutionsFr: [
          "Par contraposée, supposons $n$ pair : $n = 2k$ ($k \\in \\mathbb{N}$), alors $n^2 = 4k^2 = 2(2k^2)$ est pair. D'où le résultat.",
          "Contraposée : supposons $\\dfrac{x}{x^2+1} = \\dfrac{y}{y^2+1}$. Alors $xy^2 + x - yx^2 - y = 0 \\Leftrightarrow (x-y)(1-xy) = 0 \\Leftrightarrow (x = y \\text{ ou } xy = 1)$.",
        ],
      },
      {
        themeAr: "الاستدلال بفصل الحالات",
        themeFr: "Raisonnement par disjonction des cas",
        titleAr: "التمرين 05",
        titleFr: "Exercice 05",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "بين أنه لكل $n \\in \\mathbb{N}$ يقبل العدد $n(n+1)(n+2)$ القسمة على $3$.",
          "حل في $\\mathbb{R}$ بفصل الحالات المعادلة : $|x - 2| + |2x + 2| = 7$.",
        ],
        questionsFr: [
          "Montrer par disjonction des cas que pour tout $n \\in \\mathbb{N}$, l'entier $n(n+1)(n+2)$ est divisible par $3$.",
          "Résoudre dans $\\mathbb{R}$ par disjonction des cas l'équation : $|x - 2| + |2x + 2| = 7$.",
        ],
        solutionsAr: [
          "نفصل الحالات حسب باقي قسمة $n$ على $3$ : إذا كان $n=3k$ فالعامل $n$ مضاعف لـ $3$؛ وإذا كان $n=3k+1$ فإن $n+2=3(k+1)$ مضاعف لـ $3$؛ وإذا كان $n=3k+2$ فإن $n+1=3(k+1)$ مضاعف لـ $3$.",
          "نقط انعدام القيم المطلقة هي $-1$ و$2$. على $]-\\infty;-1]$ : $(2-x)-(2x+2)=7 \\Rightarrow -3x=7 \\Rightarrow x = -\\dfrac{7}{3}$ (مقبول). على $[-1;2]$ : $(2-x)+(2x+2)=7 \\Rightarrow x=3 \\notin [-1;2]$. على $[2;+\\infty[$ : $(x-2)+(2x+2)=7 \\Rightarrow 3x=7 \\Rightarrow x = \\dfrac{7}{3}$ (مقبول). إذن $S = \\left\\{-\\dfrac{7}{3}; \\dfrac{7}{3}\\right\\}$.",
        ],
        solutionsFr: [
          "Selon le reste de $n$ modulo $3$ : si $n = 3k$, $3 \\mid n$ ; si $n = 3k+1$, $n+2 = 3(k+1)$ ; si $n = 3k+2$, $n+1 = 3(k+1)$. Dans les trois cas, $3 \\mid n(n+1)(n+2)$.",
          "Sur $]-\\infty;-1]$ : $-3x = 7 \\Rightarrow x = -\\dfrac{7}{3} \\le -1$ (retenu). Sur $[-1;2]$ : $x+4 = 7 \\Rightarrow x = 3 \\notin [-1;2]$. Sur $[2;+\\infty[$ : $3x = 7 \\Rightarrow x = \\dfrac{7}{3} \\ge 2$ (retenu). Donc $S = \\left\\{-\\dfrac{7}{3}; \\dfrac{7}{3}\\right\\}$.",
        ],
      },
      {
        themeAr: "الاستدلال بالخلف",
        themeFr: "Raisonnement par l'absurde",
        titleAr: "التمرين 06",
        titleFr: "Exercice 06",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "علماً أن $\\sqrt{2} \\notin \\mathbb{Q}$، استنتج بالخلف أن العدد $\\alpha = 3 + 2\\sqrt{2}$ عدد لاجذري ($\\alpha \\notin \\mathbb{Q}$).",
          "ليكن $a, b, c$ أعداداً صحيحة فردية. بين بالخلف أن المعادلة $ax^2 + bx + c = 0$ لا تقبل أي حل صحيح زوجي، ثم بين أنها لا تقبل أي حل في $\\mathbb{Z}$.",
        ],
        questionsFr: [
          "Sachant que $\\sqrt{2} \\notin \\mathbb{Q}$, démontrer par l'absurde que $\\alpha = 3 + 2\\sqrt{2} \\notin \\mathbb{Q}$.",
          "Soient $a, b, c$ trois entiers impairs. Montrer par l'absurde que l'équation $ax^2 + bx + c = 0$ n'admet aucune solution dans $\\mathbb{Z}$.",
        ],
        solutionsAr: [
          "نفترض بالخلف أن $\\alpha \\in \\mathbb{Q}$. بما أن $\\mathbb{Q}$ مستقرة بالطرح والقسمة على $2$، فإن $\\sqrt{2} = \\dfrac{\\alpha - 3}{2} \\in \\mathbb{Q}$، وهذا تناقض مع $\\sqrt{2} \\notin \\mathbb{Q}$.",
          "نفترض وجود $x \\in \\mathbb{Z}$ يحقق $ax^2 + bx + c = 0$. إذا كان $x$ زوجياً فإن $ax^2 + bx$ زوجي و$c$ فردي فيكون المجموع فردياً $\\neq 0$. وإذا كان $x$ فردياً فإن $ax^2$ و$bx$ و$c$ ثلاثة أعداد فردية مجموعها فردي $\\neq 0$. تناقض في الحالتين!",
        ],
        solutionsFr: [
          "Supposons par l'absurde $\\alpha \\in \\mathbb{Q}$. Alors $\\sqrt{2} = \\dfrac{\\alpha - 3}{2} \\in \\mathbb{Q}$ par stabilité de $\\mathbb{Q}$, contradiction.",
          "Supposons qu'il existe $x \\in \\mathbb{Z}$ tel que $ax^2 + bx + c = 0$. Si $x$ est pair, $ax^2+bx$ est pair et $c$ impair, donc la somme est impaire $\\neq 0$. Si $x$ est impair, $ax^2, bx, c$ sont trois entiers impairs dont la somme est impaire $\\neq 0$. Contradiction.",
        ],
      },
      {
        themeAr: "الاستدلال بالترجع",
        themeFr: "Raisonnement par récurrence",
        titleAr: "التمرين 07",
        titleFr: "Exercice 07",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "بين بالترجع أنه لكل $n \\in \\mathbb{N}^*$ : $\\sum_{k=1}^n k^2 = \\dfrac{n(n+1)(2n+1)}{6}$.",
          "بين بالترجع أنه لكل $n \\in \\mathbb{N}$ يقبل العدد $3^{2n} - 2^n$ القسمة على $7$.",
        ],
        questionsFr: [
          "Montrer par récurrence que pour tout $n \\in \\mathbb{N}^*$ : $\\sum_{k=1}^n k^2 = \\dfrac{n(n+1)(2n+1)}{6}$.",
          "Montrer par récurrence que pour tout $n \\in \\mathbb{N}$, l'entier $3^{2n} - 2^n$ est divisible par $7$.",
        ],
        solutionsAr: [
          "الأساس ($n=1$): $1^2 = \\dfrac{1 \\times 2 \\times 3}{6} = 1$. الوراثة: $\\sum_{k=1}^{n+1} k^2 = \\dfrac{n(n+1)(2n+1)}{6} + (n+1)^2 = \\dfrac{(n+1)[n(2n+1)+6(n+1)]}{6} = \\dfrac{(n+1)(n+2)(2n+3)}{6}$.",
          "الأساس ($n=0$): $3^0 - 2^0 = 0 = 7 \\times 0$. الوراثة: نفترض $3^{2n} - 2^n = 7k$. لدينا $3^{2(n+1)} - 2^{n+1} = 9 \\cdot 3^{2n} - 2 \\cdot 2^n = 9(3^{2n} - 2^n) + 7 \\cdot 2^n = 7(9k + 2^n)$ مضاعف لـ $7$.",
        ],
        solutionsFr: [
          "Initialisation ($n=1$) : $1 = \\dfrac{1 \\times 2 \\times 3}{6}$. Hérédité : $\\sum_{k=1}^{n+1} k^2 = \\dfrac{n(n+1)(2n+1)}{6} + (n+1)^2 = \\dfrac{(n+1)(2n^2+7n+6)}{6} = \\dfrac{(n+1)(n+2)(2n+3)}{6}$.",
          "Initialisation ($n=0$) : $3^0 - 2^0 = 0$ est divisible par $7$. Hérédité : si $3^{2n} - 2^n = 7k$, alors $3^{2n+2} - 2^{n+1} = 9(3^{2n} - 2^n) + 7 \\cdot 2^n = 7(9k + 2^n)$, divisible par $7$.",
        ],
      },
      {
        themeAr: "الاستدلال بالترجع والمتفاوتات",
        themeFr: "Récurrence et inégalités (Bernoulli)",
        titleAr: "التمرين 08",
        titleFr: "Exercice 08",
        stars: "★★★★",
        level: "N3",
        questionsAr: [
          "ليكن $a > -1$ عدداً حقيقياً ثابتاً. بين بالترجع أنه لكل $n \\in \\mathbb{N}$ لدينا متفاوتة برنولي : $(1 + a)^n \\ge 1 + na$.",
          "استنتج أنه لكل $n \\in \\mathbb{N}^*$ لدينا : $\\left(1 + \\dfrac{1}{n}\\right)^n \\ge 2$.",
        ],
        questionsFr: [
          "Soit $a > -1$ un réel fixé. Démontrer par récurrence l'inégalité de Bernoulli : $(\\forall n \\in \\mathbb{N}),\\; (1 + a)^n \\ge 1 + na$.",
          "En déduire que pour tout $n \\in \\mathbb{N}^*$, on a : $\\left(1 + \\dfrac{1}{n}\\right)^n \\ge 2$.",
        ],
        solutionsAr: [
          "الأساس ($n=0$): $(1+a)^0 = 1 \\ge 1 + 0$. الوراثة: بما أن $1+a > 0$ وبضرب فرضية الترجع في $(1+a)$ نجد $(1+a)^{n+1} \\ge (1+na)(1+a) = 1 + (n+1)a + na^2 \\ge 1 + (n+1)a$ لأن $na^2 \\ge 0$.",
          "بتعويض $a = \\dfrac{1}{n} > -1$ في متفاوتة برنولي نحصل على $\\left(1 + \\dfrac{1}{n}\\right)^n \\ge 1 + n \\cdot \\dfrac{1}{n} = 2$.",
        ],
        solutionsFr: [
          "Initialisation ($n=0$) : $1 \\ge 1$. Hérédité : comme $1+a > 0$, $(1+a)^{n+1} \\ge (1+na)(1+a) = 1 + (n+1)a + na^2 \\ge 1 + (n+1)a$ car $na^2 \\ge 0$.",
          "En appliquant l'inégalité de Bernoulli à $a = \\dfrac{1}{n} > 0$, on obtient $\\left(1 + \\dfrac{1}{n}\\right)^n \\ge 1 + n \\times \\dfrac{1}{n} = 2$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 2. المرجح في المستوى — LE BARYCENTRE DANS LE PLAN (1BAC)
  // =========================================================================
  {
    id: "barycentre_1bac",
    match: /barycentre|المرجح/i,
    chapterTitleAr: "المرجح في المستوى",
    chapterTitleFr: "Le barycentre dans le plan",
    volumeHoraireAr: "7 ساعات",
    volumeHoraireFr: "7 heures",
    historicalObservationAr:
      "ينحدر مفهوم المرجح من ميكانيكا توازن الرافعات التي صاغ أرخميدس قانونها الشهير في القرن الثالث قبل الميلاد قائلاً: «أعطوني نقطة ارتكاز وسأرفع الأرض»، ثم طوّره علماء الميكانيكا في الحضارة الإسلامية مثل الخازني في كتاب «ميزان الحكمة» قبل أن يتحول إلى أداة متجهية فعّالة في الهندسة المستوية والفضائية.",
    historicalObservationFr:
      "Le concept de barycentre puise ses racines dans la statique des leviers d'Archimède (« Donnez-moi un point d'appui et je soulèverai le monde ») et les traités d'équilibre d'Al-Khazini, avant de devenir un puissant outil vectoriel permettant de résoudre simplement problèmes d'alignement, de concours et de lieux géométriques.",
    orientationsAr: [
      "الانطلاق من وضعية فيزيائية ملموسة (توازن رافعة ذات كتلتين) لإضفاء معنى حدسي على النقطة المتزنة والمرجح.",
      "التركيز على الخاصية المميزة $\\sum \\alpha_i \\overrightarrow{MA_i} = (\\sum \\alpha_i)\\overrightarrow{MG}$ وعلى خاصية التجميعية باعتبارهما المفتاح الأساسي للتطبيقات الهندسية.",
      "استثمار المرجح في دراسة استقامية النقط وتلاقي المستقيمات وتحديد المجموعات الهندسية للنقط في المستوى.",
    ],
    orientationsFr: [
      "Introduire le barycentre à partir de l'équilibre mécanique d'un levier afin de donner un sens concret à la pondération des points.",
      "Mettre l'accent sur la propriété caractéristique vectorielle et sur l'associativité (barycentre partiel), véritables moteurs des démonstrations géométriques.",
      "Exploiter le barycentre pour établir des alignements, le concours de droites et déterminer des lieux géométriques dans le plan.",
    ],
    capacitiesAr: [
      "إنشاء مرجح نقطتين أو ثلاث أو أربع نقط متزنة وتوظيف خاصيتي الصمود والتجميعية.",
      "استعمال الخاصية المميزة للمرجح لتبسيط مجاميع متجهية وتحديد إحداثيات المرجح في معلم.",
      "تحديد وإنشاء مجموعات نقط في المستوى المعرفة بعلاقات متجهية (دائرة، واسط قطعة).",
      "توظيف المرجح لإثبات استقامية ثلاث نقط أو تلاقي ثلاثة مستقيمات في نقطة واحدة.",
    ],
    capacitiesFr: [
      "Construire le barycentre de deux, trois ou quatre points pondérés en utilisant l'homogénéité et l'associativité.",
      "Utiliser la propriété caractéristique pour réduire une somme vectorielle et calculer les coordonnées du barycentre.",
      "Déterminer et construire des lieux géométriques définis par une relation de norme vectorielle (cercle, médiatrice).",
      "Démontrer l'alignement de trois points et le concours de trois droites grâce au barycentre partiel.",
    ],
    prerequisitesAr: [
      "الحساب المتجهي في المستوى وعلاقة شال واستقامية متجهتين.",
      "معلم المستوى وإحداثيات نقطة وإحداثيات متجهة ومنتصف قطعة.",
      "مركز ثقل مثلث وخاصية المستقيمات المتوسطة ($\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AA'}$).",
    ],
    prerequisitesFr: [
      "Calcul vectoriel dans le plan, relation de Chasles et colinéarité de deux vecteurs.",
      "Repérage dans le plan, coordonnées d'un vecteur et du milieu d'un segment.",
      "Médianes et centre de gravité d'un triangle.",
    ],
    extensionsAr: [
      "المرجح في الفضاء والهندسة الفضائية في السنة الثانية بكالوريا.",
      "مركز الكتلة وعزم القصور في الفيزياء والميكانيكا، ومنحنيات بيزييه في التصميم الهندسي الرقمي.",
    ],
    extensionsFr: [
      "Barycentre dans l'espace en deuxième année du baccalauréat.",
      "Centre d'inertie en mécanique physique, probabilités (espérance) et courbes de Bézier en CAO.",
    ],
    closingQuote: {
      quoteAr: "أعطوني نقطة ارتكاز ثابتة ورافعة، وسوف أرفع العالم.",
      quoteFr: "Donnez-moi un point d'appui, et avec un levier je soulèverai le monde.",
      authorAr: "أرخميدس السيراكوزي",
      authorFr: "Archimède de Syracuse",
    },
    sections: [
      {
        titleAr: "النقطة المتزنة ومرجح نقطتين",
        titleFr: "Point pondéré et barycentre de deux points",
        activity: {
          titleAr: "نشاط بنائي: قانون توازن الرافعة لأرخميدس",
          titleFr: "Activité introductive : Équilibre mécanique d'un levier",
          bodyAr:
            "نعلق في طرفي عارضة صلبة مهملة الكتلة $[AB]$ طولها $AB = 6\\text{ cm}$ كتلتين $m_A = 2\\text{ kg}$ عند $A$ و$m_B = 1\\text{ kg}$ عند $B$، ونبحث عن موضع نقطة الارتكاز $G \\in [AB]$ التي تحقق التوازن الأفقي للعارضة وفق قانون أرخميدس $m_A \\times GA = m_B \\times GB$.",
          bodyFr:
            "Aux extrémités d'une tige rigide $[AB]$ de masse négligeable et de longueur $AB = 6\\text{ cm}$, on suspend deux masses $m_A = 2\\text{ kg}$ en $A$ et $m_B = 1\\text{ kg}$ en $B$. La tige est en équilibre sur un pivot $G \\in [AB]$ lorsque la loi d'Archimède $m_A \\times GA = m_B \\times GB$ est vérifiée.",
          questionsAr: [
            "احسب المسافتين $GA$ و$GB$ علماً أن $GA + GB = 6\\text{ cm}$ و$2\\,GA = 1\\,GB$.",
            "بما أن $G \\in [AB]$ فإن المتجهتين $\\overrightarrow{GA}$ و$\\overrightarrow{GB}$ متعاكستا المنحى. تحقق أن $2\\overrightarrow{GA} + \\overrightarrow{GB} = \\vec{0}$.",
            "باستعمال علاقة شال، بين أن $\\overrightarrow{AG} = \\dfrac{1}{3}\\overrightarrow{AB}$، ثم أنشئ النقطة $G$.",
          ],
          questionsFr: [
            "Calculer les distances $GA$ et $GB$ sachant que $GA + GB = 6\\text{ cm}$ et $2\\,GA = GB$.",
            "Comme $G \\in [AB]$, les vecteurs $\\overrightarrow{GA}$ et $\\overrightarrow{GB}$ sont de sens contraires. Vérifier que $2\\overrightarrow{GA} + \\overrightarrow{GB} = \\vec{0}$.",
            "À l'aide de la relation de Chasles, exprimer $\\overrightarrow{AG}$ en fonction de $\\overrightarrow{AB}$ et placer le point $G$.",
          ],
          figureKind: "LEVER_BARYCENTRE",
        },
        blocks: [
          {
            kind: "THEO",
            titleAr: "مبرهنة وتعريف: مرجح نقطتين متزنتين",
            titleFr: "Théorème et définition : Barycentre de deux points pondérés",
            contentAr:
              "لتكن $(A,a)$ و$(B,b)$ نقطتين متزنتين من المستوى بحيث $a + b \\neq 0$.\nتوجد نقطة **وحيدة** $G$ من المستوى تحقق العلاقة المتجهية : $a\\overrightarrow{GA} + b\\overrightarrow{GB} = \\vec{0}$.\nتسمى النقطة $G$ **مرجح** النقطتين المتزنتين $(A,a)$ و$(B,b)$، ونكتب $G = \\text{Bar}\\{(A,a);(B,b)\\}$، وتُنشأ بالعلاقة :\n$$\\overrightarrow{AG} = \\dfrac{b}{a+b}\\overrightarrow{AB}$$",
            contentFr:
              "Soient $(A,a)$ et $(B,b)$ deux points pondérés du plan tels que $a + b \\neq 0$.\nIl existe un **unique** point $G$ du plan tel que : $a\\overrightarrow{GA} + b\\overrightarrow{GB} = \\vec{0}$.\nCe point $G$ est appelé **barycentre** du système $\\{(A,a);(B,b)\\}$, noté $G = \\text{Bar}\\{(A,a);(B,b)\\}$, et il vérifie :\n$$\\overrightarrow{AG} = \\dfrac{b}{a+b}\\overrightarrow{AB}$$",
          },
          {
            kind: "DEMO",
            titleAr: "برهان الوجود والوحدانية",
            titleFr: "Démonstration (existence et unicité)",
            contentAr:
              "بإدخال النقطة $A$ بعلاقة شال : $a\\overrightarrow{GA} + b(\\overrightarrow{GA} + \\overrightarrow{AB}) = \\vec{0} \\Leftrightarrow (a+b)\\overrightarrow{GA} + b\\overrightarrow{AB} = \\vec{0} \\Leftrightarrow (a+b)\\overrightarrow{AG} = b\\overrightarrow{AB}$.\nوبما أن $a+b \\neq 0$، فإن $\\overrightarrow{AG} = \\dfrac{b}{a+b}\\overrightarrow{AB}$، وهي علاقة تحدد نقطة وحيدة $G$ في المستوى.",
            contentFr:
              "Par la relation de Chasles : $a\\overrightarrow{GA} + b(\\overrightarrow{GA} + \\overrightarrow{AB}) = \\vec{0} \\Leftrightarrow (a+b)\\overrightarrow{GA} = -b\\overrightarrow{AB} \\Leftrightarrow (a+b)\\overrightarrow{AG} = b\\overrightarrow{AB}$.\nComme $a + b \\neq 0$, on obtient de manière unique $\\overrightarrow{AG} = \\dfrac{b}{a+b}\\overrightarrow{AB}$.",
          },
          {
            kind: "PROPR",
            titleAr: "استقامية النقط، الصمود والخاصية المميزة والإحداثيات",
            titleFr: "Alignement, homogénéité, propriété caractéristique et coordonnées",
            contentAr:
              "ليكن $G = \\text{Bar}\\{(A,a);(B,b)\\}$ مع $a+b \\neq 0$ :\n1. **الاستقامية وتساوي الوزن** : إذا كان $A \\neq B$ فإن $G \\in (AB)$؛ وإذا كان $a = b \\neq 0$ فإن $G$ منتصف القطعة $[AB]$ (المركز المتساوي الأوزان).\n2. **الصمود** : لكل عدد حقيقي غير منعدم $k \\neq 0$ لدينا $G = \\text{Bar}\\{(A,ka);(B,kb)\\}$.\n3. **الخاصية المميزة** : لكل نقطة $M$ من المستوى : $a\\overrightarrow{MA} + b\\overrightarrow{MB} = (a+b)\\overrightarrow{MG}$.\n4. **الإحداثيات** في معلم $(O,\\vec{\\imath},\\vec{\\jmath})$ : $x_G = \\dfrac{a x_A + b x_B}{a+b}$ و $y_G = \\dfrac{a y_A + b y_B}{a+b}$.",
            contentFr:
              "Soit $G = \\text{Bar}\\{(A,a);(B,b)\\}$ ($a+b \\neq 0$) :\n1. **Alignement et isobarycentre** : si $A \\neq B$, $G \\in (AB)$ ; si $a = b \\neq 0$, $G$ est le milieu de $[AB]$.\n2. **Homogénéité** : pour tout réel $k \\neq 0$, $G = \\text{Bar}\\{(A,ka);(B,kb)\\}$.\n3. **Propriété caractéristique** : pour tout point $M$ du plan, $a\\overrightarrow{MA} + b\\overrightarrow{MB} = (a+b)\\overrightarrow{MG}$.\n4. **Coordonnées** dans un repère $(O,\\vec{\\imath},\\vec{\\jmath})$ : $x_G = \\dfrac{a x_A + b x_B}{a+b}$ et $y_G = \\dfrac{a y_A + b y_B}{a+b}$.",
          },
        ],
      },
      {
        titleAr: "مرجح ثلاث أو أربع نقط متزنة وخاصية التجميعية",
        titleFr: "Barycentre de trois ou quatre points et associativité",
        blocks: [
          {
            kind: "THEO",
            titleAr: "مرجح ثلاث نقط متزنة والخاصية المميزة",
            titleFr: "Barycentre de trois points pondérés et propriété caractéristique",
            contentAr:
              "لتكن $(A,a)$ و$(B,b)$ و$(C,c)$ ثلاث نقط متزنة بحيث $a + b + c \\neq 0$.\nتوجد نقطة وحيدة $G$ تحقق $a\\overrightarrow{GA} + b\\overrightarrow{GB} + c\\overrightarrow{GC} = \\vec{0}$، وتكافئ لكل نقطة $M$ من المستوى :\n$$a\\overrightarrow{MA} + b\\overrightarrow{MB} + c\\overrightarrow{MC} = (a+b+c)\\overrightarrow{MG}$$\nوفي حالة $a = b = c \\neq 0$، تكون $G$ مركز ثقل المثلث $ABC$، وإحداثياتها $x_G = \\dfrac{ax_A+bx_B+cx_C}{a+b+c}$ و$y_G = \\dfrac{ay_A+by_B+cy_C}{a+b+c}$.",
            contentFr:
              "Soient $(A,a)$, $(B,b)$, $(C,c)$ trois points pondérés tels que $a+b+c \\neq 0$.\nIl existe un unique point $G$ tel que $a\\overrightarrow{GA} + b\\overrightarrow{GB} + c\\overrightarrow{GC} = \\vec{0}$, caractérisé pour tout point $M$ par :\n$$a\\overrightarrow{MA} + b\\overrightarrow{MB} + c\\overrightarrow{MC} = (a+b+c)\\overrightarrow{MG}$$\nLorsque $a=b=c \\neq 0$, $G$ est l'**isobarycentre** (centre de gravité) du triangle $ABC$. (Même résultat pour 4 points pondérés avec $a+b+c+d \\neq 0$).",
          },
          {
            kind: "THEO",
            titleAr: "مبرهنة التجميعية (المرجح الجزئي)",
            titleFr: "Théorème d'associativité (barycentre partiel)",
            contentAr:
              "لا يتغير مرجح ثلاث نقط متزنة $(A,a)$ و$(B,b)$ و$(C,c)$ ($a+b+c \\neq 0$) إذا عوضنا نقطتين منها — مثلاً $(B,b)$ و$(C,c)$ حيث $b+c \\neq 0$ — بمرجحهما الجزئي $K = \\text{Bar}\\{(B,b);(C,c)\\}$ مسنداً إليه مجموع الوزنين $(b+c)$ :\n$$G = \\text{Bar}\\{(A,a);(B,b);(C,c)\\} \\iff G = \\text{Bar}\\{(A,a);(K,b+c)\\}$$",
            contentFr:
              "On ne change pas le barycentre de $\\{(A,a);(B,b);(C,c)\\}$ ($a+b+c \\neq 0$) en remplaçant deux des points — par exemple $(B,b)$ et $(C,c)$ avec $b+c \\neq 0$ — par leur **barycentre partiel** $K = \\text{Bar}\\{(B,b);(C,c)\\}$ affecté de la somme des poids $(b+c)$ :\n$$G = \\text{Bar}\\{(A,a);(B,b);(C,c)\\} \\iff G = \\text{Bar}\\{(A,a);(K,b+c)\\}$$",
          },
          {
            kind: "EXMPL",
            titleAr: "مثال تطبيقي وهندسي: الإنشاء وتلاقي المستقيمات",
            titleFr: "Exemple géométrique : Construction et concours de droites",
            contentAr:
              "في مثلث $ABC$، نعتبر $G = \\text{Bar}\\{(A,1);(B,2);(C,3)\\}$.\nليكن $K = \\text{Bar}\\{(B,2);(C,3)\\}$ أي $\\overrightarrow{BK} = \\dfrac{3}{5}\\overrightarrow{BC}$. بالتجميعية نحصل على $G = \\text{Bar}\\{(A,1);(K,5)\\}$، ومنه $\\overrightarrow{AG} = \\dfrac{5}{6}\\overrightarrow{AK}$ و$G \\in (AK)$.\nوبالمثل، إذا وضعنا $J = \\text{Bar}\\{(A,1);(C,3)\\}$ و$I = \\text{Bar}\\{(A,1);(B,2)\\}$ فإن $G \\in (BJ)$ و$G \\in (CI)$، أي أن المستقيمات الثلاثة $(AK)$ و$(BJ)$ و$(CI)$ متلاقية في النقطة $G$.",
            contentFr:
              "Dans un triangle $ABC$, soit $G = \\text{Bar}\\{(A,1);(B,2);(C,3)\\}$.\nPosons $K = \\text{Bar}\\{(B,2);(C,3)\\}$ ($\\overrightarrow{BK} = \\dfrac{3}{5}\\overrightarrow{BC}$). Par associativité, $G = \\text{Bar}\\{(A,1);(K,5)\\}$, d'où $\\overrightarrow{AG} = \\dfrac{5}{6}\\overrightarrow{AK}$ et $G \\in (AK)$.\nDe même, en posant $J = \\text{Bar}\\{(A,1);(C,3)\\}$ et $I = \\text{Bar}\\{(A,1);(B,2)\\}$, on montre que $(AK)$, $(BJ)$ et $(CI)$ sont **concourantes** en $G$.",
            figureKind: "TRIANGLE_BARYCENTRE_CONCOURS",
          },
        ],
      },
      {
        titleAr: "تطبيقات المرجح: مجموعات النقط في المستوى",
        titleFr: "Applications géométriques : Réduction vectorielle et lieux de points",
        blocks: [
          {
            kind: "METH",
            titleAr: "تحديد المجموعات الهندسية للنقط $M$",
            titleFr: "Méthode de détermination des ensembles de points",
            contentAr:
              "لاختزال المتجهة $\\vec{u}(M) = a\\overrightarrow{MA} + b\\overrightarrow{MB} + c\\overrightarrow{MC}$ :\n- **الحالة 1 ($a+b+c = s \\neq 0$)** : نُدخل المرجح $G$ فنجد $\\vec{u}(M) = s\\overrightarrow{MG}$.\n  • العلاقة $\\|\\vec{u}(M)\\| = r$ ($r > 0$) تكافئ $MG = \\dfrac{r}{|s|}$، وهي **الدائرة** التي مركزها $G$ وشعاعها $\\dfrac{r}{|s|}$.\n  • العلاقة $\\|s\\overrightarrow{MG}\\| = \\|s\\overrightarrow{MG'}\\|$ تكافئ $MG = MG'$، وهي **واسط القطعة** $[GG']$.\n- **الحالة 2 ($a+b+c = 0$)** : المتجهة $\\vec{u}(M)$ ثابتة مستقلة عن النقطة $M$ (نحسبها بتعويض $M = A$).",
            contentFr:
              "Pour réduire $\\vec{u}(M) = a\\overrightarrow{MA} + b\\overrightarrow{MB} + c\\overrightarrow{MC}$ :\n- **Cas 1 ($a+b+c = s \\neq 0$)** : on introduit le barycentre $G$, d'où $\\vec{u}(M) = s\\overrightarrow{MG}$.\n  • $\\|\\vec{u}(M)\\| = r$ ($r > 0$) $\\Leftrightarrow MG = \\dfrac{r}{|s|}$ : **cercle** de centre $G$ et de rayon $\\dfrac{r}{|s|}$.\n  • $\\|s\\overrightarrow{MG}\\| = \\|s\\overrightarrow{MG'}\\| \\Leftrightarrow MG = MG'$ : **médiatrice** du segment $[GG']$.\n- **Cas 2 ($a+b+c = 0$)** : le vecteur $\\vec{u}(M)$ est **constant** (indépendant de $M$, on l'évalue en prenant $M = A$).",
          },
        ],
      },
    ],
    resumeTable: [
      {
        notionAr: "مرجح نقطتين $(a+b \\neq 0)$",
        notionFr: "Barycentre de 2 points ($a+b \\neq 0$)",
        formulaAr: "$a\\overrightarrow{GA} + b\\overrightarrow{GB} = \\vec{0} \\iff \\overrightarrow{AG} = \\dfrac{b}{a+b}\\overrightarrow{AB}$",
        formulaFr: "$a\\overrightarrow{GA} + b\\overrightarrow{GB} = \\vec{0} \\iff \\overrightarrow{AG} = \\dfrac{b}{a+b}\\overrightarrow{AB}$",
      },
      {
        notionAr: "خاصية الصمود $(k \\neq 0)$",
        notionFr: "Homogénéité ($k \\neq 0$)",
        formulaAr: "$\\text{Bar}\\{(A,a);(B,b)\\} = \\text{Bar}\\{(A,ka);(B,kb)\\}$",
        formulaFr: "$\\text{Bar}\\{(A,a);(B,b)\\} = \\text{Bar}\\{(A,ka);(B,kb)\\}$",
      },
      {
        notionAr: "الخاصية المميزة لـ $n$ نقطة",
        notionFr: "Propriété caractéristique",
        formulaAr: "$(\\forall M \\in \\mathscr{P}),\\; \\sum_{i=1}^n \\alpha_i \\overrightarrow{MA_i} = \\left(\\sum_{i=1}^n \\alpha_i\\right)\\overrightarrow{MG}$",
        formulaFr: "$(\\forall M \\in \\mathscr{P}),\\; \\sum_{i=1}^n \\alpha_i \\overrightarrow{MA_i} = \\left(\\sum_{i=1}^n \\alpha_i\\right)\\overrightarrow{MG}$",
      },
      {
        notionAr: "إحداثيات المرجح $G$",
        notionFr: "Coordonnées du barycentre",
        formulaAr: "$x_G = \\dfrac{ax_A+bx_B+cx_C}{a+b+c}$ ؛ $y_G = \\dfrac{ay_A+by_B+cy_C}{a+b+c}$",
        formulaFr: "$x_G = \\dfrac{ax_A+bx_B+cx_C}{a+b+c}$ ; $y_G = \\dfrac{ay_A+by_B+cy_C}{a+b+c}$",
      },
      {
        notionAr: "التجميعية (المرجح الجزئي)",
        notionFr: "Associativité (barycentre partiel)",
        formulaAr: "$K = \\text{Bar}\\{(B,b);(C,c)\\} \\Rightarrow G = \\text{Bar}\\{(A,a);(K,b+c)\\}$",
        formulaFr: "$K = \\text{Bar}\\{(B,b);(C,c)\\} \\Rightarrow G = \\text{Bar}\\{(A,a);(K,b+c)\\}$",
      },
      {
        notionAr: "مجموعتا الدائرة والواسط",
        notionFr: "Lieux : cercle et médiatrice",
        formulaAr: "$MG = R \\iff \\mathscr{C}(G,R)$ ؛ $MG = MG' \\iff \\text{واسط } [GG']$",
        formulaFr: "$MG = R \\iff \\mathscr{C}(G,R)$ ; $MG = MG' \\iff \\text{médiatrice de } [GG']$",
      },
    ],
    thematicSeries: [
      {
        themeAr: "إنشاء مرجح نقطتين وتحويل العلاقات المتجهية",
        themeFr: "Construction et caractérisation vectorielle de deux points",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★",
        level: "N1",
        introAr: "لتكن $A$ و$B$ نقطتين مختلفتين من المستوى بحيث $AB = 6\\text{ cm}$. أنشئ المرجح في كل حالة :",
        introFr: "Soient $A$ et $B$ deux points distincts tels que $AB = 6\\text{ cm}$. Construire le barycentre dans chaque cas :",
        columns: 2,
        questionsAr: [
          "$G_1 = \\text{Bar}\\{(A,2);(B,1)\\}$",
          "$G_2 = \\text{Bar}\\{(A,3);(B,-1)\\}$",
          "$G_3$ المعرف بـ $\\overrightarrow{AG_3} = \\dfrac{3}{4}\\overrightarrow{AB}$ (حدد المعاملين)",
          "$G_4$ المعرف بـ $2\\overrightarrow{G_4 B} = 5\\overrightarrow{AB}$ (حدد المعاملين)",
        ],
        questionsFr: [
          "$G_1 = \\text{Bar}\\{(A,2);(B,1)\\}$",
          "$G_2 = \\text{Bar}\\{(A,3);(B,-1)\\}$",
          "$G_3$ défini par $\\overrightarrow{AG_3} = \\dfrac{3}{4}\\overrightarrow{AB}$ (trouver les poids)",
          "$G_4$ défini par $2\\overrightarrow{G_4 B} = 5\\overrightarrow{AB}$ (trouver les poids)",
        ],
        solutionsAr: [
          "مجموع الوزنين $2+1=3 \\neq 0$، إذن $\\overrightarrow{AG_1} = \\dfrac{1}{3}\\overrightarrow{AB}$ ($AG_1 = 2\\text{ cm}$ على $[AB]$).",
          "مجموع الوزنين $3-1=2 \\neq 0$، إذن $\\overrightarrow{AG_2} = -\\dfrac{1}{2}\\overrightarrow{AB}$ ($AG_2 = 3\\text{ cm}$ خارج $[AB]$ من جهة $A$).",
          "$4\\overrightarrow{AG_3} = 3(\\overrightarrow{AG_3}+\\overrightarrow{G_3 B}) \\Leftrightarrow \\overrightarrow{G_3 A} + 3\\overrightarrow{G_3 B} = \\vec{0}$، إذن $G_3 = \\text{Bar}\\{(A,1);(B,3)\\}$.",
          "$2\\overrightarrow{G_4 B} = 5(\\overrightarrow{G_4 B} - \\overrightarrow{G_4 A}) \\Leftrightarrow 5\\overrightarrow{G_4 A} - 3\\overrightarrow{G_4 B} = \\vec{0}$، إذن $G_4 = \\text{Bar}\\{(A,5);(B,-3)\\}$.",
        ],
        solutionsFr: [
          "$2+1 = 3 \\neq 0$, donc $\\overrightarrow{AG_1} = \\dfrac{1}{3}\\overrightarrow{AB}$ ($AG_1 = 2\\text{ cm}$ sur $[AB]$).",
          "$3-1 = 2 \\neq 0$, donc $\\overrightarrow{AG_2} = -\\dfrac{1}{2}\\overrightarrow{AB}$.",
          "$4\\overrightarrow{AG_3} = 3(\\overrightarrow{AG_3}+\\overrightarrow{G_3 B}) \\Leftrightarrow \\overrightarrow{G_3 A} + 3\\overrightarrow{G_3 B} = \\vec{0}$, donc $G_3 = \\text{Bar}\\{(A,1);(B,3)\\}$.",
          "$2\\overrightarrow{G_4 B} = 5(\\overrightarrow{G_4 B} - \\overrightarrow{G_4 A}) \\Leftrightarrow 5\\overrightarrow{G_4 A} - 3\\overrightarrow{G_4 B} = \\vec{0}$, donc $G_4 = \\text{Bar}\\{(A,5);(B,-3)\\}$.",
        ],
      },
      {
        themeAr: "الإحداثيات في المستوى المنسوب إلى معلم",
        themeFr: "Coordonnées du barycentre dans un repère",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★",
        level: "N1",
        questionsAr: [
          "في المستوى المنسوب إلى معلم متعامد ممنظم $(O,\\vec{\\imath},\\vec{\\jmath})$، نعتبر $A(1;3)$ و$B(-2;5)$ و$C(4;-1)$.",
          "حدد إحداثيتي النقطة $I = \\text{Bar}\\{(A,2);(B,1)\\}$ والنقطة $G = \\text{Bar}\\{(A,2);(B,1);(C,3)\\}$.",
          "حدد العددين الحقيقيين $\\alpha$ و$\\beta$ بحيث تكون النقطة $H\\left(2;\\dfrac{5}{3}\\right)$ مرجح النقطتين $(A,\\alpha)$ و$(C,\\beta)$ مع $\\alpha + \\beta = 3$.",
        ],
        questionsFr: [
          "Dans le plan muni d'un repère $(O,\\vec{\\imath},\\vec{\\jmath})$, on donne $A(1;3)$, $B(-2;5)$ et $C(4;-1)$.",
          "Calculer les coordonnées de $I = \\text{Bar}\\{(A,2);(B,1)\\}$ puis de $G = \\text{Bar}\\{(A,2);(B,1);(C,3)\\}$.",
          "Déterminer $\\alpha$ et $\\beta$ tels que $H\\left(2;\\dfrac{5}{3}\\right) = \\text{Bar}\\{(A,\\alpha);(C,\\beta)\\}$ avec $\\alpha + \\beta = 3$.",
        ],
        solutionsAr: [
          "المعطيات : $A(1;3)$، $B(-2;5)$، $C(4;-1)$.",
          "$x_I = \\dfrac{2(1)+1(-2)}{3} = 0$ و$y_I = \\dfrac{2(3)+5}{3} = \\dfrac{11}{3}$ أي $I\\left(0;\\dfrac{11}{3}\\right)$. ولـ $G$ (مجموع الأوزان $6$): $x_G = \\dfrac{2-2+12}{6} = 2$ و$y_G = \\dfrac{6+5-3}{6} = \\dfrac{4}{3}$ أي $G\\left(2;\\dfrac{4}{3}\\right)$.",
          "$x_H = \\dfrac{\\alpha + 4\\beta}{3} = 2 \\Rightarrow \\alpha + 4\\beta = 6$. مع $\\alpha + \\beta = 3$ نجد $3\\beta = 3 \\Rightarrow \\beta = 1$ و$\\alpha = 2$، وهما يحققان $y_H = \\dfrac{2(3)+1(-1)}{3} = \\dfrac{5}{3}$.",
        ],
        solutionsFr: [
          "Données : $A(1;3)$, $B(-2;5)$, $C(4;-1)$.",
          "$I\\left(\\dfrac{2-2}{3}; \\dfrac{6+5}{3}\\right) = I\\left(0; \\dfrac{11}{3}\\right)$ et $G\\left(\\dfrac{2-2+12}{6}; \\dfrac{6+5-3}{6}\\right) = G\\left(2; \\dfrac{4}{3}\\right)$.",
          "Le système $\\alpha + 4\\beta = 6$ et $\\alpha + \\beta = 3$ donne $\\beta = 1$ et $\\alpha = 2$, qui vérifient bien $y_H = \\dfrac{2(3)+1(-1)}{3} = \\dfrac{5}{3}$.",
        ],
      },
      {
        themeAr: "التجميعية واستقامية النقط وتلاقي المستقيمات",
        themeFr: "Associativité, alignement et concours de droites",
        titleAr: "التمرين 03",
        titleFr: "Exercice 03",
        stars: "★★",
        level: "N2",
        questionsAr: [
          "ليكن $ABC$ مثلثاً، ونعتبر النقطتين $I$ و$J$ المعرفتين بـ $\\overrightarrow{AI} = \\dfrac{2}{3}\\overrightarrow{AB}$ و$\\overrightarrow{AJ} = \\dfrac{3}{4}\\overrightarrow{AC}$.",
          "اكتب $I$ كمرجح للنقطتين $A$ و$B$، واكتب $J$ كمرجح للنقطتين $A$ و$C$.",
          "نعتبر $G = \\text{Bar}\\{(A,1);(B,2);(C,3)\\}$ و$K = \\text{Bar}\\{(B,2);(C,3)\\}$. بين أن المستقيمات $(CI)$ و$(BJ)$ و$(AK)$ متلاقية في النقطة $G$.",
        ],
        questionsFr: [
          "Soit $ABC$ un triangle. On définit $I$ et $J$ par $\\overrightarrow{AI} = \\dfrac{2}{3}\\overrightarrow{AB}$ et $\\overrightarrow{AJ} = \\dfrac{3}{4}\\overrightarrow{AC}$.",
          "Exprimer $I$ comme barycentre de $A$ et $B$, puis $J$ comme barycentre de $A$ et $C$.",
          "Soit $G = \\text{Bar}\\{(A,1);(B,2);(C,3)\\}$ et $K = \\text{Bar}\\{(B,2);(C,3)\\}$. Montrer que les droites $(CI)$, $(BJ)$ et $(AK)$ sont concourantes en $G$.",
        ],
        solutionsAr: [
          "معطيات المثلث $ABC$ والنقطتين $I$ و$J$.",
          "$3\\overrightarrow{AI} = 2(\\overrightarrow{AI}+\\overrightarrow{IB}) \\Rightarrow I = \\text{Bar}\\{(A,1);(B,2)\\}$. وبالمثل $4\\overrightarrow{AJ} = 3(\\overrightarrow{AJ}+\\overrightarrow{JC}) \\Rightarrow J = \\text{Bar}\\{(A,1);(C,3)\\}$.",
          "بالتجميعية : $G = \\text{Bar}\\{(I,3);(C,3)\\}$ إذن $G$ منتصف $[IC]$ ومنه $G \\in (CI)$. وكذلك $G = \\text{Bar}\\{(J,4);(B,2)\\} \\Rightarrow G \\in (BJ)$، و$G = \\text{Bar}\\{(A,1);(K,5)\\} \\Rightarrow G \\in (AK)$. إذن المستقيمات الثلاثة تتلاقى في $G$.",
        ],
        solutionsFr: [
          "Configuration du triangle $ABC$.",
          "$\\overrightarrow{AI} = \\dfrac{2}{3}\\overrightarrow{AB} \\Rightarrow I = \\text{Bar}\\{(A,1);(B,2)\\}$ et $\\overrightarrow{AJ} = \\dfrac{3}{4}\\overrightarrow{AC} \\Rightarrow J = \\text{Bar}\\{(A,1);(C,3)\\}$.",
          "Par associativité : $G = \\text{Bar}\\{(I,3);(C,3)\\} \\in (CI)$ (milieu de $[IC]$), $G = \\text{Bar}\\{(J,4);(B,2)\\} \\in (BJ)$ et $G = \\text{Bar}\\{(A,1);(K,5)\\} \\in (AK)$. Les trois droites concourent en $G$.",
        ],
      },
      {
        themeAr: "المجموعات الهندسية للنقط في المستوى",
        themeFr: "Lieux géométriques dans le plan",
        titleAr: "التمرين 04",
        titleFr: "Exercice 04",
        stars: "★★★",
        level: "N2",
        introAr: "ليكن $ABC$ مثلثاً متساوي الأضلاع طول ضلعه $AB = 6\\text{ cm}$. حدد وأنشئ المجموعات الهندسية الآتية :",
        introFr: "Soit $ABC$ un triangle équilatéral de côté $6\\text{ cm}$. Déterminer et construire les ensembles de points $M$ suivants :",
        questionsAr: [
          "المجموعة $(\\mathscr{E}_1)$ للنقط $M$ التي تحقق : $\\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = 12$.",
          "المجموعة $(\\mathscr{E}_2)$ للنقط $M$ التي تحقق : $\\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = 2\\|\\overrightarrow{MA} + \\overrightarrow{MC}\\|$.",
          "المجموعة $(\\mathscr{E}_3)$ للنقط $M$ التي تحقق : $\\|\\overrightarrow{MA} - 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = \\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\|$.",
        ],
        questionsFr: [
          "L'ensemble $(\\mathscr{E}_1)$ des points $M$ tels que : $\\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = 12$.",
          "L'ensemble $(\\mathscr{E}_2)$ des points $M$ tels que : $\\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = 2\\|\\overrightarrow{MA} + \\overrightarrow{MC}\\|$.",
          "L'ensemble $(\\mathscr{E}_3)$ des points $M$ tels que : $\\|\\overrightarrow{MA} - 2\\overrightarrow{MB} + \\overrightarrow{MC}\\| = \\|\\overrightarrow{MA} + 2\\overrightarrow{MB} + \\overrightarrow{MC}\\|$.",
        ],
        solutionsAr: [
          "نضع $G = \\text{Bar}\\{(A,1);(B,2);(C,1)\\}$ (منتصف $[BJ]$ حيث $J$ منتصف $[AC]$). بالخاصية المميزة $\\|4\\overrightarrow{MG}\\| = 12 \\Leftrightarrow MG = 3\\text{ cm}$ : $(\\mathscr{E}_1)$ هي الدائرة $\\mathscr{C}(G, 3\\text{ cm})$.",
          "بما أن $J$ منتصف $[AC]$ فإن $\\overrightarrow{MA}+\\overrightarrow{MC} = 2\\overrightarrow{MJ}$. العلاقة تصبح $\\|4\\overrightarrow{MG}\\| = 2\\|2\\overrightarrow{MJ}\\| \\Leftrightarrow 4MG = 4MJ \\Leftrightarrow MG = MJ$ : $(\\mathscr{E}_2)$ هي واسط القطعة $[GJ]$.",
          "مجموع المعاملات $1-2+1=0$؛ إذن $\\overrightarrow{MA}-2\\overrightarrow{MB}+\\overrightarrow{MC} = (\\overrightarrow{BA}+\\overrightarrow{BC}) = 2\\overrightarrow{BJ}$. في المثلث المتساوي الأضلاع $BJ = \\dfrac{6\\sqrt{3}}{2} = 3\\sqrt{3}$، ومنه $4MG = 6\\sqrt{3} \\Leftrightarrow MG = \\dfrac{3\\sqrt{3}}{2}$ : الدائرة $\\mathscr{C}\\left(G, \\dfrac{3\\sqrt{3}}{2}\\right)$.",
        ],
        solutionsFr: [
          "Soit $G = \\text{Bar}\\{(A,1);(B,2);(C,1)\\}$ (milieu de $[BJ]$ où $J$ est le milieu de $[AC]$). On a $\\|4\\overrightarrow{MG}\\| = 12 \\Leftrightarrow MG = 3\\text{ cm}$ : $(\\mathscr{E}_1)$ est le cercle $\\mathscr{C}(G, 3\\text{ cm})$.",
          "Comme $\\overrightarrow{MA}+\\overrightarrow{MC} = 2\\overrightarrow{MJ}$, l'égalité s'écrit $4MG = 4MJ \\Leftrightarrow MG = MJ$ : $(\\mathscr{E}_2)$ est la médiatrice du segment $[GJ]$.",
          "La somme des poids $1-2+1=0$, donc $\\overrightarrow{MA}-2\\overrightarrow{MB}+\\overrightarrow{MC} = \\overrightarrow{BA}+\\overrightarrow{BC} = 2\\overrightarrow{BJ}$ de norme $2 \\times 3\\sqrt{3} = 6\\sqrt{3}$. D'où $4MG = 6\\sqrt{3} \\Leftrightarrow MG = \\dfrac{3\\sqrt{3}}{2}$ : cercle de centre $G$ et de rayon $\\dfrac{3\\sqrt{3}}{2}\\text{ cm}$.",
        ],
      },
      {
        themeAr: "مرجح أربع نقط في متوازي أضلاع",
        themeFr: "Barycentre de quatre points dans un parallélogramme",
        titleAr: "التمرين 05",
        titleFr: "Exercice 05",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "ليكن $ABCD$ متوازي أضلاع مركزه $O$. بين أن $D = \\text{Bar}\\{(A,1);(B,-1);(C,1)\\}$.",
          "لتكن $I$ منتصف $[AB]$ و$J$ منتصف $[CD]$، ونضع $G = \\text{Bar}\\{(A,1);(B,1);(C,2);(D,2)\\}$. بين أن $G \\in [IJ]$ وحدد موضعها بدقة على $[IJ]$.",
        ],
        questionsFr: [
          "Soit $ABCD$ un parallélogramme de centre $O$. Montrer que $D = \\text{Bar}\\{(A,1);(B,-1);(C,1)\\}$.",
          "Soient $I$ le milieu de $[AB]$, $J$ le milieu de $[CD]$ et $G = \\text{Bar}\\{(A,1);(B,1);(C,2);(D,2)\\}$. Montrer que $G \\in [IJ]$ et préciser sa position.",
        ],
        solutionsAr: [
          "في متوازي الأضلاع $ABCD$ لدينا $\\overrightarrow{DA} + \\overrightarrow{DC} = \\overrightarrow{DB}$، أي $\\overrightarrow{DA} - \\overrightarrow{DB} + \\overrightarrow{DC} = \\vec{0}$؛ وبما أن $1-1+1=1 \\neq 0$ فإن $D = \\text{Bar}\\{(A,1);(B,-1);(C,1)\\}$.",
          "بما أن $I = \\text{Bar}\\{(A,1);(B,1)\\}$ و$J = \\text{Bar}\\{(C,2);(D,2)\\}$، فإن التجميعية تعطي $G = \\text{Bar}\\{(I,2);(J,4)\\} = \\text{Bar}\\{(I,1);(J,2)\\}$، أي $\\overrightarrow{IG} = \\dfrac{2}{3}\\overrightarrow{IJ}$، ومنه $G \\in [IJ]$.",
        ],
        solutionsFr: [
          "Dans le parallélogramme $ABCD$, $\\overrightarrow{DA} + \\overrightarrow{DC} = \\overrightarrow{DB}$, soit $\\overrightarrow{DA} - \\overrightarrow{DB} + \\overrightarrow{DC} = \\vec{0}$ avec $1-1+1 = 1 \\neq 0$, donc $D = \\text{Bar}\\{(A,1);(B,-1);(C,1)\\}$.",
          "Par associativité, $I = \\text{Bar}\\{(A,1);(B,1)\\}$ et $J = \\text{Bar}\\{(C,2);(D,2)\\}$, donc $G = \\text{Bar}\\{(I,2);(J,4)\\} = \\text{Bar}\\{(I,1);(J,2)\\}$ : $\\overrightarrow{IG} = \\dfrac{2}{3}\\overrightarrow{IJ}$, d'où $G \\in [IJ]$.",
        ],
      },
      {
        themeAr: "مرجح وسيطي ومحل هندسي للنقطة $G_m$",
        themeFr: "Famille paramétrée de barycentres et lieu de $G_m$",
        titleAr: "التمرين 06",
        titleFr: "Exercice 06",
        stars: "★★★★",
        level: "N3",
        questionsAr: [
          "ليكن $ABC$ مثلثاً و$m$ وسيطاً حقيقياً. نعتبر منظومة النقط المتزنة $S_m = \\{(A, 1); (B, m); (C, 1 - m)\\}$.",
          "تحقق أن المنظومة $S_m$ تقبل مرجحاً وحيداً $G_m$ لكل $m \\in \\mathbb{R}$.",
          "عبر عن المتجهة $\\overrightarrow{AG_m}$ بدلالة $\\overrightarrow{AB}$ و$\\overrightarrow{AC}$، ثم بين أن $\\overrightarrow{G_0 G_m} = m\\overrightarrow{CB}$ واستنتج المحل الهندسي للنقطة $G_m$ عندما يتغير $m$ في $\\mathbb{R}$.",
        ],
        questionsFr: [
          "Soit $ABC$ un triangle et $m \\in \\mathbb{R}$. On considère le système pondéré $S_m = \\{(A, 1); (B, m); (C, 1 - m)\\}$.",
          "Justifier que $S_m$ admet un unique barycentre $G_m$ pour tout réel $m$.",
          "Exprimer $\\overrightarrow{AG_m}$ en fonction de $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$, démontrer que $\\overrightarrow{G_0 G_m} = \\dfrac{m}{2}\\overrightarrow{CB}$, et en déduire le lieu géométrique de $G_m$ lorsque $m$ décrit $\\mathbb{R}$.",
        ],
        solutionsAr: [
          "معطيات المنظومة الوسيطية $S_m$.",
          "مجموع الأوزان هو $1 + m + (1 - m) = 2 \\neq 0$ (ثابت ومستقل عن $m$)، إذن $G_m$ موجود ووحيد لكل $m \\in \\mathbb{R}$.",
          "بالخاصية المميزة عند $M=A$ : $2\\overrightarrow{AG_m} = m\\overrightarrow{AB} + (1-m)\\overrightarrow{AC} = \\overrightarrow{AC} + m(\\overrightarrow{AB}-\\overrightarrow{AC}) = \\overrightarrow{AC} + m\\overrightarrow{CB}$. ومن أجل $m=0$ نجد $2\\overrightarrow{AG_0} = \\overrightarrow{AC}$ (منتصف $[AC]$)، إذن $\\overrightarrow{G_0 G_m} = \\overrightarrow{AG_m} - \\overrightarrow{AG_0} = \\dfrac{m}{2}\\overrightarrow{CB}$. عندما يمسح $m$ المجموعة $\\mathbb{R}$، ترسم النقطة $G_m$ المستقيم المار من $G_0$ (منتصف $[AC]$) والموازي للمستقيم $(BC)$.",
        ],
        solutionsFr: [
          "Système paramétré $S_m$.",
          "La somme des poids vaut $1 + m + (1 - m) = 2 \\neq 0$ pour tout $m \\in \\mathbb{R}$ : $G_m$ existe et est unique.",
          "En prenant $M = A$ : $2\\overrightarrow{AG_m} = m\\overrightarrow{AB} + (1-m)\\overrightarrow{AC} = \\overrightarrow{AC} + m\\overrightarrow{CB}$. Pour $m = 0$, $\\overrightarrow{AG_0} = \\dfrac{1}{2}\\overrightarrow{AC}$ ($G_0$ milieu de $[AC]$), donc $\\overrightarrow{G_0 G_m} = \\dfrac{m}{2}\\overrightarrow{CB}$. Lorsque $m$ décrit $\\mathbb{R}$, le lieu de $G_m$ est la droite passant par $G_0$ et parallèle à $(BC)$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 3. الاشتقاق وتطبيقاته — LA DÉRIVATION ET SES APPLICATIONS (1BAC)
  // =========================================================================
  {
    id: "derivation_1bac",
    match: /d[ée]rivation|اشتقاق/i,
    chapterTitleAr: "الاشتقاق وتطبيقاته",
    chapterTitleFr: "La dérivation et ses applications",
    volumeHoraireAr: "10 ساعات",
    volumeHoraireFr: "10 heures",
    historicalObservationAr:
      "وُلد حساب التفاضل والاشتقاق في النصف الثاني من القرن السابع عشر بشكل مستقل على يدي إسحاق نيوتن (لدراسة السرعة اللحظية وحركة الكواكب سنة 1665) وغوتفريد فيلهلم لايبنتز (لدراسة مسألة المماس للمنحنيات وصياغة الترميز العالمي $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$ سنة 1675)، فأصبح العمود الفقري للتحليل الرياضي والفيزياء والهندسة والاستمثال.",
    historicalObservationFr:
      "Le calcul différentiel naît au XVIIe siècle des travaux indépendants d'Isaac Newton (méthode des fluxions et vitesse instantanée, 1665) et de Gottfried Wilhelm Leibniz (problème de la tangente et notation $\\frac{\\mathrm{d}y}{\\mathrm{d}x}$, 1675), devenant l'outil central de l'analyse, de la physique et de l'optimisation.",
    orientationsAr: [
      "ربط العدد المشتق بمفهومي السرعة اللحظية والمعامل الموجه للمماس باعتباره الوضع النهائي للقاطع $(AM)$ عندما تقترب $M$ من $A$.",
      "الربط المتوازن بين الصيغة الجبرية للتقريب التآلفي والتأويل الهندسي (نقطة مزواة، نصف مماس عمودي، مماس أفقي).",
      "توظيف إشارة الدالة المشتقة في دراسة رتابة الدوال ومطارفها وحل مسائل الاستمثال والمعادلة التفاضلية $y'' + \\omega^2 y = 0$.",
    ],
    orientationsFr: [
      "Approcher le nombre dérivé par deux entrées complémentaires : la vitesse instantanée et la position limite des sécantes $(AM)$ au voisinage d'un point $A$ de la courbe.",
      "Associer systématiquement dérivabilité (à droite, à gauche) et interprétation géométrique (tangente, point anguleux, demi-tangente verticale).",
      "Exploiter le signe de $f'$ pour dresser le tableau de variations, déterminer les extremums, résoudre des problèmes d'optimisation et introduire $y'' + \\omega^2 y = 0$.",
    ],
    capacitiesAr: [
      "دراسة قابلية اشتقاق دالة في نقطة (وعلى اليمين واليسار) وتأويل النتيجة هندسياً وتحديد معادلة المماس والتقريب التآلفي.",
      "حساب الدوال المشتقة للدوال الاعتيادية والعمليات الجبرية عليها ومشتقات المركبات $(u^n)'$ و$(\\sqrt{u})'$ و$x \\mapsto f(ax+b)$.",
      "استنتاج رتابة دالة ومطارفها المحلية والقصوية من إشارة مشتقتها وإنشاء جدول التغيرات.",
      "حل مسائل تطبيقية حول القيم القصوية والدنوية وحل المعادلة التفاضلية $y'' + \\omega^2 y = 0$.",
    ],
    capacitiesFr: [
      "Étudier la dérivabilité en un point (et à gauche/à droite), interpréter géométriquement le résultat et écrire l'équation de la tangente.",
      "Déterminer l'approximation affine locale d'une fonction au voisinage d'un point.",
      "Calculer la fonction dérivée à l'aide des dérivées usuelles et des opérations algébriques ($u\\cdot v$, $u/v$, $u^n$, $\\sqrt{u}$, $f(ax+b)$).",
      "Déduire monotonie et extremums du signe de $f'$, résoudre des problèmes d'optimisation et l'équation $y'' + \\omega^2 y = 0$.",
    ],
    prerequisitesAr: [
      "عموميات حول الدوال العددية (مجموعة التعريف، التمثيل المبياني، معدل التغير).",
      "نهاية دالة عددية في نقطة وإزالة الأشكال غير المحددة (التعميل، المرافق، النهايات المثلثية).",
      "معادلة مستقيم في المستوى والمعامل الموجه لمستقيم مار من نقطتين.",
    ],
    prerequisitesFr: [
      "Généralités sur les fonctions numériques (ensemble de définition, courbe représentative, taux de variation).",
      "Limites finies et infinies en un point, levée de formes indéterminées (factorisation, expression conjuguée).",
      "Équation réduite d'une droite et coefficient directeur d'une sécante.",
    ],
    extensionsAr: [
      "دراسة وتمثيل الدوال اللوغاريتمية والأسية ومبرهنة التزايدات المنتهية في السنة الثانية بكالوريا.",
      "الميكانيكا النيوتنية والتذبذبات الحرة والكهرباء (الدارات $LC$) ونماذج الاقتصاد.",
    ],
    extensionsFr: [
      "Étude complète de fonctions, théorème des accroissements finis, fonctions $\\ln$ et $\\exp$ en 2ème Bac.",
      "Cinématique, oscillateur harmonique, circuits $LC$ en Physique et optimisation en Économie.",
    ],
    closingQuote: {
      quoteAr: "في الرياضيات، لا تكمن المتعة في امتلاك الحقيقة فحسب، بل في الطريق المنهجي الذي يقودنا إلى اكتشافها.",
      quoteFr: "Pour bien conduire sa raison et chercher la vérité dans les sciences, il faut diviser chacune des difficultés en autant de parcelles qu'il se pourrait.",
      authorAr: "رينيه ديكارت",
      authorFr: "René Descartes — Discours de la méthode",
    },
    sections: [
      {
        titleAr: "قابلية الاشتقاق في نقطة، المماس والتقريب التآلفي",
        titleFr: "Dérivabilité en un point, tangente et approximation affine",
        activity: {
          titleAr: "نشاط بنائي: من القاطع $(AM)$ والسرعة المتوسطة إلى المماس $(T)$",
          titleFr: "Activité introductive : De la sécante $(AM)$ à la tangente $(T)$",
          bodyAr:
            "يسقط جسم بدون سرعة بدئية وفق قانون السقوط الحر $d(t) = 5t^2$ (حيث $d$ بالمتر و$t$ بالثانية)، ونمثل المنحنى $\\mathscr{C}_f$ للدالة $f(x) = x^2$ والنقطتين $A(1;1)$ و$M(1+h; (1+h)^2)$ مع $h \\neq 0$.",
          bodyFr:
            "Un solide tombe sans vitesse initiale selon la loi horaire $d(t) = 5t^2$ ($d$ en mètres, $t$ en secondes). Parallèlement, sur la parabole $\\mathscr{C}_f$ d'équation $y = x^2$, on considère $A(1;1)$ et un point mobile $M(1+h; (1+h)^2)$ avec $h \\neq 0$.",
          questionsAr: [
            "احسب السرعة المتوسطة للجسم بين اللحظتين $t_0 = 2$ و$t_0 + h = 2 + h$ ثم حدد نهايتها عندما يؤول $h$ إلى $0$.",
            "بين أن المعامل الموجه للمستقيم القاطع $(AM)$ على المنحنى $\\mathscr{C}_f$ يساوي $m(h) = \\dfrac{f(1+h)-f(1)}{h} = 2 + h$.",
            "ما هو الوضع النهائي للمستقيم $(AM)$ عندما يؤول $h$ إلى $0$ ؟ استنتج معادلة المماس $(T)$ للمنحنى $\\mathscr{C}_f$ عند النقطة $A(1;1)$.",
          ],
          questionsFr: [
            "Exprimer la vitesse moyenne du solide entre $t_0 = 2$ et $2 + h$, puis déterminer sa limite lorsque $h \\to 0$.",
            "Montrer que le coefficient directeur de la sécante $(AM)$ à $\\mathscr{C}_f$ vaut $\\tau(h) = \\dfrac{f(1+h)-f(1)}{h} = 2 + h$.",
            "Vers quelle droite limite tend $(AM)$ quand $h \\to 0$ ? En déduire l'équation de la tangente $(T)$ à $\\mathscr{C}_f$ en $A(1;1)$.",
          ],
          figureKind: "SECANT_TANGENT",
        },
        blocks: [
          {
            kind: "DEFI",
            titleAr: "العدد المشتق في نقطة $a$",
            titleFr: "Dérivabilité en un point et nombre dérivé",
            contentAr:
              "لتكن $f$ دالة عددية معرفة على مجال مفتوح $I$ و$a \\in I$. نقول إن $f$ **قابلة للاشتقاق في $a$** إذا وجد عدد حقيقي منتهٍ $\\ell \\in \\mathbb{R}$ بحيث :\n$$\\lim_{x \\to a} \\dfrac{f(x) - f(a)}{x - a} = \\lim_{h \\to 0} \\dfrac{f(a+h) - f(a)}{h} = \\ell$$\nيسمى العدد $\\ell$ **العدد المشتق** للدالة $f$ في $a$، ونرمز له بـ $f'(a)$.",
            contentFr:
              "Soit $f$ une fonction définie sur un intervalle ouvert $I$ et $a \\in I$. On dit que $f$ est **dérivable en $a$** s'il existe un réel fini $\\ell \\in \\mathbb{R}$ tel que :\n$$\\lim_{x \\to a} \\dfrac{f(x) - f(a)}{x - a} = \\lim_{h \\to 0} \\dfrac{f(a+h) - f(a)}{h} = \\ell$$\nLe réel $\\ell$ est appelé **nombre dérivé** de $f$ en $a$, et on le note $f'(a)$.",
          },
          {
            kind: "PROPR",
            titleAr: "معادلة المماس والتقريب التآلفي بجوار $a$",
            titleFr: "Équation de la tangente et approximation affine locale",
            contentAr:
              "إذا كانت $f$ قابلة للاشتقاق في $a$ فإن منحناها $\\mathscr{C}_f$ يقبل عند النقطة $A(a; f(a))$ **مماساً** $(T)$ معادلته المختصرة :\n$$(T) :\\; y = f'(a)(x - a) + f(a)$$\nوتسمى الدالة $x \\mapsto f(a) + (x-a)f'(a)$ **التقريب التآلفي** للدالة $f$ بجوار $a$، أي $f(a+h) \\approx f(a) + h\\,f'(a)$ عندما يكون $h$ قريباً من $0$.\nتقريبات اعتيادية بجوار $0$ : $(1+h)^2 \\approx 1+2h$ ؛ $(1+h)^3 \\approx 1+3h$ ؛ $\\dfrac{1}{1+h} \\approx 1-h$ ؛ $\\sqrt{1+h} \\approx 1 + \\dfrac{h}{2}$.",
            contentFr:
              "Si $f$ est dérivable en $a$, alors sa courbe $\\mathscr{C}_f$ admet au point $A(a; f(a))$ une **tangente** $(T)$ d'équation :\n$$(T) :\\; y = f'(a)(x - a) + f(a)$$\nLa fonction affine $x \\mapsto f(a) + f'(a)(x - a)$ est l'**approximation affine** de $f$ au voisinage de $a$ : $f(a+h) \\approx f(a) + h\\,f'(a)$ pour $h$ voisin de $0$.\nApproximations classiques en $0$ : $(1+h)^2 \\approx 1+2h$, $\\dfrac{1}{1+h} \\approx 1-h$, $\\sqrt{1+h} \\approx 1 + \\dfrac{h}{2}$.",
          },
        ],
      },
      {
        titleAr: "الاشتقاق على اليمين وعلى اليسار والتأويلات الهندسية",
        titleFr: "Dérivabilité à droite, à gauche et interprétations géométriques",
        blocks: [
          {
            kind: "PROPR",
            titleAr: "قابلية الاشتقاق على اليمين وعلى اليسار",
            titleFr: "Nombres dérivés à droite et à gauche",
            contentAr:
              "تكون $f$ قابلة للاشتقاق في $a$ إذا وفقط إذا كانت قابلة للاشتقاق على اليمين وعلى اليسار في $a$ وكان $f'_d(a) = f'_g(a)$ :\n- إذا كان $f'_d(a) \\neq f'_g(a)$ (عددان حقيقيان مختلفان)، فإن $f$ غير قابلة للاشتقاق في $a$، ويقبل $\\mathscr{C}_f$ نصفي مماسين بمعاملين موجهين مختلفين، وتسمى $A(a;f(a))$ **نقطة مزواة**.\n- إذا كانت $\\lim_{x \\to a^+} \\dfrac{f(x)-f(a)}{x-a} = \\pm\\infty$، فإن $f$ غير قابلة للاشتقاق على اليمين في $a$، ويقبل $\\mathscr{C}_f$ **نصف مماس عمودي** موازياً لمحور الأراتيب عند $A$.",
            contentFr:
              "$f$ est dérivable en $a$ si et seulement si $f$ est dérivable à droite et à gauche en $a$ et $f'_d(a) = f'_g(a)$ :\n- Si $f'_d(a) \\neq f'_g(a)$ (finis), $f$ n'est pas dérivable en $a$ et $\\mathscr{C}_f$ admet deux demi-tangentes de pentes distinctes : $A(a;f(a))$ est un **point anguleux**.\n- Si $\\lim_{x \\to a^+} \\dfrac{f(x)-f(a)}{x-a} = \\pm\\infty$, $f$ n'est pas dérivable à droite en $a$ et $\\mathscr{C}_f$ admet une **demi-tangente verticale** au point $A$.",
            figureKind: "ANGULAR_VS_VERTICAL_TANGENT",
          },
        ],
      },
      {
        titleAr: "الدالة المشتقة والعمليات على الدوال القابلة للاشتقاق",
        titleFr: "Fonction dérivée et opérations sur les fonctions dérivables",
        blocks: [
          {
            kind: "THEO",
            titleAr: "قواعد اشتقاق العمليات الجبرية والمركبات",
            titleFr: "Dérivées des opérations algébriques et composées usuelles",
            contentAr:
              "لتكن $u$ و$v$ دالتين قابلتين للاشتقاق على مجال $I$ و$k \\in \\mathbb{R}$ و$n \\in \\mathbb{N}^*$ :\n- $(u + v)' = u' + v'$ ؛ $(k\\,u)' = k\\,u'$ ؛ $(u \\cdot v)' = u'v + uv'$.\n- إذا كانت $v$ لا تنعدم على $I$ : $\\left(\\dfrac{1}{v}\\right)' = -\\dfrac{v'}{v^2}$ و$\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.\n- $(u^n)' = n\\,u'\\,u^{n-1}$ ؛ وإذا كانت $u > 0$ على $I$ فإن $\\left(\\sqrt{u}\\right)' = \\dfrac{u'}{2\\sqrt{u}}$.\n- مشتقة $g(x) = f(ax+b)$ هي $g'(x) = a\\,f'(ax+b)$.",
            contentFr:
              "Soient $u$ et $v$ deux fonctions dérivables sur un intervalle $I$, $k \\in \\mathbb{R}$ et $n \\in \\mathbb{N}^*$ :\n- $(u + v)' = u' + v'$ ; $(k\\,u)' = k\\,u'$ ; $(u \\cdot v)' = u'v + uv'$.\n- Si $v$ ne s'annule pas sur $I$ : $\\left(\\dfrac{1}{v}\\right)' = -\\dfrac{v'}{v^2}$ et $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$.\n- $(u^n)' = n\\,u'\\,u^{n-1}$ ; et si $u > 0$ sur $I$, $\\left(\\sqrt{u}\\right)' = \\dfrac{u'}{2\\sqrt{u}}$.\n- Pour $g(x) = f(ax+b)$, on a $g'(x) = a\\,f'(ax+b)$.",
          },
          {
            kind: "DEMO",
            titleAr: "برهان قاعدة مشتقة الجداء $(u\\cdot v)' = u'v + uv'$",
            titleFr: "Démonstration de la dérivée d'un produit",
            contentAr:
              "بإضافة وطرح الحد $u(a)v(a+h)$ في البسط نجد من أجل $h \\neq 0$ :\n$$\\dfrac{u(a+h)v(a+h) - u(a)v(a)}{h} = \\dfrac{u(a+h)-u(a)}{h}\\,v(a+h) + u(a)\\,\\dfrac{v(a+h)-v(a)}{h}$$\nوبما أن $v$ قابلة للاشتقاق في $a$ فإن $\\lim_{h\\to 0} v(a+h) = v(a)$، وعند مرور $h \\to 0$ نحصل على $(uv)'(a) = u'(a)v(a) + u(a)v'(a)$.",
            contentFr:
              "En retranchant et ajoutant $u(a)v(a+h)$ au numérateur du taux d'accroissement pour $h \\neq 0$ :\n$$\\dfrac{u(a+h)v(a+h) - u(a)v(a)}{h} = \\dfrac{u(a+h)-u(a)}{h}\\,v(a+h) + u(a)\\,\\dfrac{v(a+h)-v(a)}{h}$$\nComme $v$ est dérivable en $a$, $\\lim_{h\\to 0} v(a+h) = v(a)$, d'où en passant à la limite : $(uv)'(a) = u'(a)v(a) + u(a)v'(a)$.",
          },
          {
            kind: "APPL",
            titleAr: "تمرين تطبيقي مزدوج: حساب الدوال المشتقة",
            titleFr: "Application directe : Calcul de fonctions dérivées",
            contentAr: "احسب $f'(x)$ على مجال قابلية الاشتقاق في كل حالة من الحالات الست الآتية :",
            contentFr: "Calculer $f'(x)$ en précisant le domaine de dérivabilité pour chacune des fonctions suivantes :",
            drillColumns: 2,
            drillItemsAr: [
              "$f_1(x) = 2x^4 - 5x^3 + 3x - 7$",
              "$f_2(x) = (x^2 + 1)\\sqrt{x}$",
              "$f_3(x) = \\dfrac{2x - 3}{x + 1}$",
              "$f_4(x) = (3x^2 - 2x + 1)^4$",
              "$f_5(x) = \\sqrt{x^2 + 2x + 5}$",
              "$f_6(x) = \\cos(3x - \\dfrac{\\pi}{4}) + \\sin^2(x)$",
            ],
            drillItemsFr: [
              "$f_1(x) = 2x^4 - 5x^3 + 3x - 7$",
              "$f_2(x) = (x^2 + 1)\\sqrt{x}$",
              "$f_3(x) = \\dfrac{2x - 3}{x + 1}$",
              "$f_4(x) = (3x^2 - 2x + 1)^4$",
              "$f_5(x) = \\sqrt{x^2 + 2x + 5}$",
              "$f_6(x) = \\cos(3x - \\dfrac{\\pi}{4}) + \\sin^2(x)$",
            ],
          },
        ],
      },
      {
        titleAr: "تطبيقات الاشتقاق: الرتابة، المطارف، الاستمثال و $y'' + \\omega^2 y = 0$",
        titleFr: "Applications : Monotonie, extremums, optimisation et $y'' + \\omega^2 y = 0$",
        blocks: [
          {
            kind: "THEO",
            titleAr: "رتابة دالة ومطارفها المحلية",
            titleFr: "Signe de la dérivée, variations et extremums locaux",
            contentAr:
              "لتكن $f$ دالة قابلة للاشتقاق على مجال $I$ :\n- إذا كان $(\\forall x \\in I),\\; f'(x) \\ge 0$ (وتنعدم فقط في نقط معزولة) فإن $f$ **تزايدية قطعا** على $I$.\n- إذا كان $(\\forall x \\in I),\\; f'(x) \\le 0$ (وتنعدم فقط في نقط معزولة) فإن $f$ **تناقصية قطعا** على $I$.\n- إذا انعدمت $f'$ في نقطة داخلية $c \\in I$ **مع تغيير إشارتها** بجوار $c$، فإن $f(c)$ **مطراف محلي** للدالة $f$، ويقبل $\\mathscr{C}_f$ مماساً أفقياً معادلته $y = f(c)$.",
            contentFr:
              "Soit $f$ une fonction dérivable sur un intervalle $I$ :\n- Si $f' \\ge 0$ sur $I$ (ne s'annulant qu'en un nombre fini de points), alors $f$ est **strictement croissante** sur $I$.\n- Si $f' \\le 0$ sur $I$ (ne s'annulant qu'en un nombre fini de points), alors $f$ est **strictement décroissante** sur $I$.\n- Si $f'$ s'annule en un point intérieur $c \\in I$ **en changeant de signe**, alors $f$ admet un **extremum local** en $c$, et $\\mathscr{C}_f$ possède une tangente horizontale d'équation $y = f(c)$.",
          },
          {
            kind: "EXMPL",
            titleAr: "مثال نموذجي كامل: دراسة $f(x) = x^3 - 3x + 1$ ومنحناها",
            titleFr: "Exemple complet : Étude et courbe de $f(x) = x^3 - 3x + 1$",
            contentAr:
              "الدالة $f(x) = x^3 - 3x + 1$ حدودية قابلة للاشتقاق على $\\mathbb{R}$، ولدينا $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$.\nتنعدم $f'(x)$ في $-1$ و$1$ مع تغيير الإشارة : موجبة على $]-\\infty;-1]$ وعلى $[1;+\\infty[$، وسالبة على $[-1;1]$.\nإذن تقبل $f$ قيمة قصوى محلية $f(-1) = 3$ عند $x = -1$، وقيمة دنيا محلية $f(1) = -1$ عند $x = 1$.",
            contentFr:
              "La fonction polynôme $f(x) = x^3 - 3x + 1$ est dérivable sur $\\mathbb{R}$ et $f'(x) = 3x^2 - 3 = 3(x-1)(x+1)$.\n$f'(x) > 0$ sur $]-\\infty;-1[ \\cup ]1;+\\infty[$ et $f'(x) < 0$ sur $]-1;1[$.\n$f$ admet donc un **maximum local** $f(-1) = 3$ et un **minimum local** $f(1) = -1$ (tangentes horizontales).",
            figureKind: "CUBIC_VARIATION_AND_CURVE",
          },
          {
            kind: "THEO",
            titleAr: "المعادلة التفاضلية $y'' + \\omega^2 y = 0$",
            titleFr: "Équation différentielle $y'' + \\omega^2 y = 0$",
            contentAr:
              "ليكن $\\omega \\in \\mathbb{R}^*$. الحلول العامة على $\\mathbb{R}$ للمعادلة التفاضلية $y'' + \\omega^2 y = 0$ هي جميع الدوال العددية المعرفة بـ :\n$$y(x) = \\alpha\\cos(\\omega x) + \\beta\\sin(\\omega x) \\quad ((\\alpha,\\beta) \\in \\mathbb{R}^2)$$\nويوجد حل وحيد يحقق الشرطين البدئيين $y(x_0) = y_0$ و$y'(x_0) = v_0$.",
            contentFr:
              "Soit $\\omega \\in \\mathbb{R}^*$. Les solutions sur $\\mathbb{R}$ de l'équation différentielle $y'' + \\omega^2 y = 0$ sont les fonctions définies par :\n$$y(x) = \\alpha\\cos(\\omega x) + \\beta\\sin(\\omega x) \\quad ((\\alpha,\\beta) \\in \\mathbb{R}^2)$$\nIl existe une unique solution vérifiant deux conditions initiales données $y(x_0) = y_0$ et $y'(x_0) = v_0$.",
          },
        ],
      },
    ],
    resumeTable: [
      {
        notionAr: "العدد المشتق ومعادلة المماس",
        notionFr: "Nombre dérivé et tangente en $a$",
        formulaAr: "$f'(a) = \\lim_{x \\to a} \\dfrac{f(x)-f(a)}{x-a}$ ؛ $(T): y = f'(a)(x-a)+f(a)$",
        formulaFr: "$f'(a) = \\lim_{x \\to a} \\dfrac{f(x)-f(a)}{x-a}$ ; $(T): y = f'(a)(x-a)+f(a)$",
      },
      {
        notionAr: "التقريب التآلفي بجوار $a$",
        notionFr: "Approximation affine locale",
        formulaAr: "$f(a+h) \\approx f(a) + h\\,f'(a)$ ؛ $\\sqrt{1+h} \\approx 1 + \\dfrac{h}{2}$",
        formulaFr: "$f(a+h) \\approx f(a) + h\\,f'(a)$ ; $\\sqrt{1+h} \\approx 1 + \\dfrac{h}{2}$",
      },
      {
        notionAr: "مشتقات الدوال الاعتيادية",
        notionFr: "Dérivées des fonctions usuelles",
        formulaAr: "$(x^n)' = nx^{n-1}$ ؛ $(\\frac{1}{x})' = -\\frac{1}{x^2}$ ؛ $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$",
        formulaFr: "$(x^n)' = nx^{n-1}$ ; $(\\frac{1}{x})' = -\\frac{1}{x^2}$ ; $(\\sqrt{x})' = \\frac{1}{2\\sqrt{x}}$",
      },
      {
        notionAr: "المشتقات المثلثية",
        notionFr: "Dérivées trigonométriques",
        formulaAr: "$(\\sin x)' = \\cos x$ ؛ $(\\cos x)' = -\\sin x$ ؛ $(\\tan x)' = 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$",
        formulaFr: "$(\\sin x)' = \\cos x$ ; $(\\cos x)' = -\\sin x$ ; $(\\tan x)' = 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$",
      },
      {
        notionAr: "مشتقة الجداء والخارج",
        notionFr: "Produit et quotient",
        formulaAr: "$(uv)' = u'v + uv'$ ؛ $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$",
        formulaFr: "$(uv)' = u'v + uv'$ ; $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$",
      },
      {
        notionAr: "مشتقة القوة والجذر والمركب التآلفي",
        notionFr: "Puissance, racine et $f(ax+b)$",
        formulaAr: "$(u^n)' = nu'u^{n-1}$ ؛ $(\\sqrt{u})' = \\dfrac{u'}{2\\sqrt{u}}$ ؛ $(f(ax+b))' = a\\,f'(ax+b)$",
        formulaFr: "$(u^n)' = nu'u^{n-1}$ ; $(\\sqrt{u})' = \\dfrac{u'}{2\\sqrt{u}}$ ; $(f(ax+b))' = a\\,f'(ax+b)$",
      },
      {
        notionAr: "المعادلة التفاضلية التوافقية",
        notionFr: "Équation $y'' + \\omega^2 y = 0$",
        formulaAr: "$y(x) = \\alpha\\cos(\\omega x) + \\beta\\sin(\\omega x) \\quad (\\alpha,\\beta \\in \\mathbb{R})$",
        formulaFr: "$y(x) = \\alpha\\cos(\\omega x) + \\beta\\sin(\\omega x) \\quad (\\alpha,\\beta \\in \\mathbb{R})$",
      },
    ],
    thematicSeries: [
      {
        themeAr: "العدد المشتق، المماس والتقريب التآلفي",
        themeFr: "Nombre dérivé, tangente et approximation affine",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★",
        level: "N1",
        introAr: "باستعمال تعريف العدد المشتق، ادرس قابلية اشتقاق الدالة $f$ في النقطة $a$ وأعطِ معادلة المماس $(T)$ :",
        introFr: "À l'aide de la définition du nombre dérivé, étudier la dérivabilité de $f$ en $a$ et écrire l'équation de $(T)$ :",
        columns: 2,
        questionsAr: [
          "$f(x) = x^2 - 3x + 4$ في $a = 2$",
          "$f(x) = \\sqrt{2x + 1}$ في $a = 4$",
          "$f(x) = \\dfrac{2}{x + 1}$ في $a = 1$",
          "أعطِ قيمة مقربة للعدد $\\sqrt{9{,}06}$ بالتقريب التآلفي",
        ],
        questionsFr: [
          "$f(x) = x^2 - 3x + 4$ en $a = 2$",
          "$f(x) = \\sqrt{2x + 1}$ en $a = 4$",
          "$f(x) = \\dfrac{2}{x + 1}$ en $a = 1$",
          "Donner une valeur approchée de $\\sqrt{9{,}06}$ par approximation affine",
        ],
        solutionsAr: [
          "$\\dfrac{f(2+h)-f(2)}{h} = \\dfrac{(2+h)^2 - 3(2+h) + 4 - 2}{h} = 1 + h \\to 1$. إذن $f'(2)=1$ و$(T): y = x$.",
          "$\\dfrac{\\sqrt{9+2h}-3}{h} = \\dfrac{2}{\\sqrt{9+2h}+3} \\to \\dfrac{1}{3}$. إذن $f'(4)=\\dfrac{1}{3}$ و$(T): y = \\dfrac{1}{3}(x-4)+3 = \\dfrac{1}{3}x + \\dfrac{5}{3}$.",
          "$\\dfrac{\\frac{2}{2+h}-1}{h} = \\dfrac{-1}{2+h} \\to -\\dfrac{1}{2}$. إذن $f'(1)=-\\dfrac{1}{2}$ و$(T): y = -\\dfrac{1}{2}x + \\dfrac{3}{2}$.",
          "نضع $g(x)=\\sqrt{x}$ عند $a=9$ و$h=0{,}06$ : $g'(9)=\\dfrac{1}{6}$، ومنه $\\sqrt{9{,}06} \\approx 3 + 0{,}06 \\times \\dfrac{1}{6} = 3{,}01$.",
        ],
        solutionsFr: [
          "$\\dfrac{f(2+h)-f(2)}{h} = 1 + h \\to 1$, donc $f'(2) = 1$ et $(T) : y = x$.",
          "$\\dfrac{\\sqrt{9+2h}-3}{h} = \\dfrac{2}{\\sqrt{9+2h}+3} \\to \\dfrac{1}{3}$, donc $f'(4) = \\dfrac{1}{3}$ et $(T) : y = \\dfrac{1}{3}x + \\dfrac{5}{3}$.",
          "$\\dfrac{\\frac{2}{2+h}-1}{h} = \\dfrac{-1}{2+h} \\to -\\dfrac{1}{2}$, donc $f'(1) = -\\dfrac{1}{2}$ et $(T) : y = -\\dfrac{1}{2}x + \\dfrac{3}{2}$.",
          "Avec $g(x)=\\sqrt{x}$ en $a=9$ ($g'(9)=\\frac{1}{6}$) et $h=0{,}06$ : $\\sqrt{9{,}06} \\approx 3 + \\dfrac{0{,}06}{6} = 3{,}01$.",
        ],
      },
      {
        themeAr: "الاشتقاق على اليمين واليسار والتأويل الهندسي",
        themeFr: "Dérivabilité à gauche et à droite et interprétation géométrique",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "نعتبر الدالة $f$ المعرفة على $\\mathbb{R}$ بـ $f(x) = x|x - 2|$. ادرس قابلية اشتقاق $f$ في النقطة $a = 2$ وأول النتيجة هندسياً.",
          "نعتبر الدالة $g$ المعرفة على $[1; +\\infty[$ بـ $g(x) = (x - 1)\\sqrt{x - 1}$ والدالة $k(x) = \\sqrt{x - 1}$. قارن قابلية اشتقاق $g$ و$k$ على اليمين في $a = 1$ مع التأويل الهندسي.",
        ],
        questionsFr: [
          "Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = x|x - 2|$. Étudier la dérivabilité de $f$ en $a = 2$ et interpréter géométriquement.",
          "Comparer la dérivabilité à droite en $a = 1$ de $g(x) = (x-1)\\sqrt{x-1}$ et de $k(x) = \\sqrt{x-1}$ sur $[1;+\\infty[$, puis interpréter géométriquement.",
        ],
        solutionsAr: [
          "$f(2) = 0$. على اليمين ($x > 2$): $\\dfrac{x(x-2)}{x-2} = x \\to 2 = f'_d(2)$. على اليسار ($x < 2$): $\\dfrac{-x(x-2)}{x-2} = -x \\to -2 = f'_g(2)$. بما أن $f'_d(2) \\neq f'_g(2)$ فإن $f$ غير قابلة للاشتقاق في $2$، والنقطة $A(2;0)$ نقطة مزواة.",
          "لـ $g$ : $\\lim_{x \\to 1^+} \\dfrac{(x-1)\\sqrt{x-1}}{x-1} = \\lim_{x \\to 1^+} \\sqrt{x-1} = 0 = g'_d(1)$ (نصف مماس أفقي). أما لـ $k$ : $\\lim_{x \\to 1^+} \\dfrac{\\sqrt{x-1}}{x-1} = \\lim_{x \\to 1^+} \\dfrac{1}{\\sqrt{x-1}} = +\\infty$، فـ $k$ غير قابلة للاشتقاق على اليمين في $1$ ومنحناها يقبل نصف مماس عمودي موجهاً نحو الأعلى.",
        ],
        solutionsFr: [
          "$f(2)=0$. À droite ($x>2$) : $\\dfrac{f(x)}{x-2} = x \\to 2 = f'_d(2)$. À gauche ($x<2$) : $\\dfrac{f(x)}{x-2} = -x \\to -2 = f'_g(2) \\neq f'_d(2)$. $f$ n'est pas dérivable en $2$ ; $A(2;0)$ est un point anguleux.",
          "Pour $g$ : $\\dfrac{g(x)-0}{x-1} = \\sqrt{x-1} \\to 0 = g'_d(1)$ (demi-tangente horizontale). Pour $k$ : $\\dfrac{k(x)-0}{x-1} = \\dfrac{1}{\\sqrt{x-1}} \\to +\\infty$ : $k$ n'est pas dérivable à droite en $1$, $\\mathscr{C}_k$ admet une demi-tangente verticale dirigée vers le haut.",
        ],
      },
      {
        themeAr: "حساب الدوال المشتقة والعمليات عليها",
        themeFr: "Calcul de fonctions dérivées (entraînement intensif)",
        titleAr: "التمرين 03",
        titleFr: "Exercice 03",
        stars: "★★",
        level: "N1",
        introAr: "احسب وبسط الدالة المشتقة $f'(x)$ على مجال قابلية الاشتقاق في كل حالة :",
        introFr: "Déterminer et simplifier la fonction dérivée $f'(x)$ pour chacune des fonctions suivantes :",
        columns: 2,
        questionsAr: [
          "$f_1(x) = \\dfrac{x^2 - 3x + 3}{x - 1}$",
          "$f_2(x) = (2x - 1)^3(x + 2)$",
          "$f_3(x) = \\sqrt{x^2 - 4x + 5}$",
          "$f_4(x) = \\dfrac{\\sin(2x)}{1 + \\cos(2x)}$",
        ],
        questionsFr: [
          "$f_1(x) = \\dfrac{x^2 - 3x + 3}{x - 1}$",
          "$f_2(x) = (2x - 1)^3(x + 2)$",
          "$f_3(x) = \\sqrt{x^2 - 4x + 5}$",
          "$f_4(x) = \\dfrac{\\sin(2x)}{1 + \\cos(2x)}$",
        ],
        solutionsAr: [
          "على $\\mathbb{R}\\setminus\\{1\\}$ : $f'_1(x) = \\dfrac{(2x-3)(x-1)-(x^2-3x+3)}{(x-1)^2} = \\dfrac{x^2 - 2x}{(x-1)^2} = \\dfrac{x(x-2)}{(x-1)^2}$.",
          "على $\\mathbb{R}$ : $f'_2(x) = 6(2x-1)^2(x+2) + (2x-1)^3 = (2x-1)^2(6x + 12 + 2x - 1) = (2x-1)^2(8x + 11)$.",
          "$x^2-4x+5 = (x-2)^2+1 > 0$ على $\\mathbb{R}$، ومنه $f'_3(x) = \\dfrac{2x-4}{2\\sqrt{x^2-4x+5}} = \\dfrac{x-2}{\\sqrt{x^2-4x+5}}$.",
          "$f'_4(x) = \\dfrac{2\\cos(2x)(1+\\cos 2x) - \\sin(2x)(-2\\sin 2x)}{(1+\\cos 2x)^2} = \\dfrac{2(\\cos 2x + 1)}{(1+\\cos 2x)^2} = \\dfrac{2}{1 + \\cos(2x)}$.",
        ],
        solutionsFr: [
          "Sur $\\mathbb{R}\\setminus\\{1\\}$ : $f'_1(x) = \\dfrac{(2x-3)(x-1)-(x^2-3x+3)}{(x-1)^2} = \\dfrac{x(x-2)}{(x-1)^2}$.",
          "Sur $\\mathbb{R}$ : $f'_2(x) = 6(2x-1)^2(x+2) + (2x-1)^3 = (2x-1)^2(8x + 11)$.",
          "Sur $\\mathbb{R}$ ($x^2-4x+5=(x-2)^2+1>0$) : $f'_3(x) = \\dfrac{x-2}{\\sqrt{x^2-4x+5}}$.",
          "$f'_4(x) = \\dfrac{2\\cos(2x)(1+\\cos 2x) + 2\\sin^2(2x)}{(1+\\cos 2x)^2} = \\dfrac{2}{1 + \\cos(2x)}$.",
        ],
      },
      {
        themeAr: "رتابة الدوال، جدول التغيرات والمطارف",
        themeFr: "Étude des variations, extremums et tangentes",
        titleAr: "التمرين 04",
        titleFr: "Exercice 04",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "نعتبر الدالة $f$ المعرفة على $\\mathbb{R}\\setminus\\{1\\}$ بـ $f(x) = \\dfrac{x^2 - 3x + 3}{x - 1}$. احسب نهايات $f$ عند محدات $D_f$.",
          "تحقق أنه لكل $x \\neq 1$ لدينا $f'(x) = \\dfrac{x(x-2)}{(x-1)^2}$، ثم ضع جدول تغيرات $f$ وحدد مطاريفها المحلية.",
          "حدد نقط المنحنى $\\mathscr{C}_f$ التي يكون عندها المماس موازياً للمستقيم $(\\Delta) : y = -3x + 1$.",
        ],
        questionsFr: [
          "Soit $f$ définie sur $\\mathbb{R}\\setminus\\{1\\}$ par $f(x) = \\dfrac{x^2 - 3x + 3}{x - 1}$. Calculer les limites de $f$ aux bornes de $D_f$.",
          "Vérifier que $f'(x) = \\dfrac{x(x-2)}{(x-1)^2}$, dresser le tableau de variations de $f$ et préciser ses extremums locaux.",
          "Déterminer les points de $\\mathscr{C}_f$ où la tangente est parallèle à la droite $(\\Delta) : y = -3x + 1$.",
        ],
        solutionsAr: [
          "$\\lim_{x\\to -\\infty} f(x) = -\\infty$، $\\lim_{x\\to +\\infty} f(x) = +\\infty$. عند $1$ البسط يؤول إلى $1 > 0$، إذن $\\lim_{x\\to 1^-} f(x) = -\\infty$ و$\\lim_{x\\to 1^+} f(x) = +\\infty$.",
          "إشارة $f'(x)$ هي إشارة $x(x-2)$ : موجبة على $]-\\infty;0] \\cup [2;+\\infty[$ وسالبة على $[0;1[ \\cup ]1;2]$. القيمة القصوى المحلية $f(0) = -3$، والقيمة الدنيا المحلية $f(2) = 1$.",
          "المماس يوازي $(\\Delta) \\Leftrightarrow f'(x) = -3 \\Leftrightarrow x(x-2) = -3(x-1)^2 \\Leftrightarrow 4x^2 - 8x + 3 = 0$. المميز $\\Delta = 64 - 48 = 16$، فنجد $x_1 = \\dfrac{1}{2}$ ($y_1 = -\\dfrac{7}{2}$) و$x_2 = \\dfrac{3}{2}$ ($y_2 = \\dfrac{3}{2}$).",
        ],
        solutionsFr: [
          "$\\lim_{x\\to -\\infty} f(x) = -\\infty$, $\\lim_{x\\to +\\infty} f(x) = +\\infty$, $\\lim_{x\\to 1^-} f(x) = -\\infty$ et $\\lim_{x\\to 1^+} f(x) = +\\infty$.",
          "$f'(x)$ est du signe de $x(x-2)$ : $f$ croît sur $]-\\infty;0]$ et $[2;+\\infty[$, décroît sur $[0;1[$ et $]1;2]$. Maximum local $f(0) = -3$ ; minimum local $f(2) = 1$.",
          "$f'(x) = -3 \\Leftrightarrow x^2 - 2x = -3(x^2 - 2x + 1) \\Leftrightarrow 4x^2 - 8x + 3 = 0 \\Leftrightarrow x = \\dfrac{1}{2}$ ou $x = \\dfrac{3}{2}$, donnant $M_1\\left(\\dfrac{1}{2}; -\\dfrac{7}{2}\\right)$ et $M_2\\left(\\dfrac{3}{2}; \\dfrac{3}{2}\\right)$.",
        ],
      },
      {
        themeAr: "مسألة الاستمثال والنمذجة الهندسية",
        themeFr: "Problème d'optimisation géométrique",
        titleAr: "التمرين 05",
        titleFr: "Exercice 05",
        stars: "★★★★",
        level: "N3",
        questionsAr: [
          "نريد صنع علبة مفتوحة من الأعلى انطلاقاً من صفيحة مربعة من الورق المقوى ضلعها $12\\text{ cm}$، وذلك بقص مربع صغير ضلعه $x$ من كل ركن من أركانها الأربعة ثم طي الجوانب.",
          "حدد مجال تغير $x$ وبين أن حجم العلبة يعطى بـ $V(x) = 4x^3 - 48x^2 + 144x$.",
          "ادرس تغيرات الدالة $V$ واستنتج قيمة $x$ التي تجعل حجم العلبة أكبر ما يمكن، محدداً الحجم الأقصى $V_{\\max}$.",
        ],
        questionsFr: [
          "Dans une plaque carrée de carton de côté $12\\text{ cm}$, on découpe aux quatre coins quatre carrés identiques de côté $x$, puis on replie les bords pour former une boîte sans couvercle.",
          "Préciser l'intervalle décrit par $x$ et montrer que le volume de la boîte est $V(x) = 4x^3 - 48x^2 + 144x$.",
          "Étudier les variations de $V$ et déterminer la valeur de $x$ qui maximise le volume de la boîte ainsi que $V_{\\max}$.",
        ],
        solutionsAr: [
          "وضعية قص الأركان الأربعة.",
          "يجب أن يكون $x > 0$ و$12 - 2x > 0$ أي $x \\in ]0; 6[$. قاعدة العلبة مربعة ضلعها $12 - 2x$ وارتفاعها $x$، إذن $V(x) = x(12 - 2x)^2 = x(144 - 48x + 4x^2) = 4x^3 - 48x^2 + 144x$.",
          "$V'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12) = 12(x - 2)(x - 6)$. على $]0;6[$ تكون $V'(x) > 0$ على $]0;2[$ و$V'(x) < 0$ على $]2;6[$. إذن يبلغ الحجم قيمته القصوى عند $x = 2\\text{ cm}$ وهي $V_{\\max} = V(2) = 2 \\times 8^2 = 128\\text{ cm}^3$.",
        ],
        solutionsFr: [
          "Modélisation de la boîte ouverte.",
          "On doit avoir $x > 0$ et $12 - 2x > 0$, soit $x \\in ]0; 6[$. Le volume vaut $V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x$.",
          "$V'(x) = 12x^2 - 96x + 144 = 12(x - 2)(x - 6)$. Sur $]0;6[$, $V'(x) > 0$ sur $]0;2[$ et $V'(x) < 0$ sur $]2;6[$. Le volume est maximal pour $x = 2\\text{ cm}$ et vaut $V_{\\max} = V(2) = 128\\text{ cm}^3$.",
        ],
      },
      {
        themeAr: "المشتقة الثانية والمعادلة التفاضلية $y'' + \\omega^2 y = 0$",
        themeFr: "Dérivée seconde et équation différentielle $y'' + \\omega^2 y = 0$",
        titleAr: "التمرين 06",
        titleFr: "Exercice 06",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "حل في مجموعة الدوال القابلة للاشتقاق مرتين على $\\mathbb{R}$ المعادلة التفاضلية $(E) : y'' + 9y = 0$.",
          "حدد الحل الخاص $f$ للمعادلة $(E)$ الذي يحقق $f(0) = \\sqrt{3}$ و$f'(0) = 3$، ثم اكتب $f(x)$ على الشكل $A\\cos(3x - \\varphi)$.",
        ],
        questionsFr: [
          "Résoudre sur $\\mathbb{R}$ l'équation différentielle $(E) : y'' + 9y = 0$.",
          "Déterminer la solution particulière $f$ de $(E)$ vérifiant $f(0) = \\sqrt{3}$ et $f'(0) = 3$, puis écrire $f(x)$ sous la forme $A\\cos(3x - \\varphi)$.",
        ],
        solutionsAr: [
          "المعادلة من الشكل $y'' + \\omega^2 y = 0$ مع $\\omega = 3$، فحلولها العامة على $\\mathbb{R}$ هي $y(x) = \\alpha\\cos(3x) + \\beta\\sin(3x)$ حيث $(\\alpha,\\beta) \\in \\mathbb{R}^2$.",
          "لدينا $f(0) = \\alpha = \\sqrt{3}$، و$f'(x) = -3\\alpha\\sin(3x) + 3\\beta\\cos(3x)$، ومنه $f'(0) = 3\\beta = 3 \\Rightarrow \\beta = 1$. إذن $f(x) = \\sqrt{3}\\cos(3x) + \\sin(3x) = 2\\left(\\dfrac{\\sqrt{3}}{2}\\cos 3x + \\dfrac{1}{2}\\sin 3x\\right) = 2\\cos\\left(3x - \\dfrac{\\pi}{6}\\right)$.",
        ],
        solutionsFr: [
          "Ici $\\omega = 3$, donc les solutions générales sur $\\mathbb{R}$ sont $y(x) = \\alpha\\cos(3x) + \\beta\\sin(3x)$, $(\\alpha,\\beta) \\in \\mathbb{R}^2$.",
          "$f(0) = \\alpha = \\sqrt{3}$ et $f'(0) = 3\\beta = 3 \\Rightarrow \\beta = 1$. D'où $f(x) = \\sqrt{3}\\cos(3x) + \\sin(3x) = 2\\cos\\left(3x - \\dfrac{\\pi}{6}\\right)$.",
        ],
      },
    ],
  },

  // =========================================================================
  // 4. تحليلية الجداء السلمي وتطبيقاته — PRODUIT SCALAIRE DANS LE PLAN (1BAC)
  // =========================================================================
  {
    id: "produit_scalaire_1bac",
    match: /produit\s+scalaire|الجداء\s+السلمي/i,
    chapterTitleAr: "تحليلية الجداء السلمي وتطبيقاته",
    chapterTitleFr: "Étude analytique du produit scalaire et applications",
    volumeHoraireAr: "9 ساعات",
    volumeHoraireFr: "9 heures",
    historicalObservationAr:
      "ظهر الجداء السلمي بصيغته الحديثة في أعمال هيرمان غراسمان وجوزيا ويلارد غيبس في القرن التاسع عشر لتوحيد الهندسة التحليلية الديكارتية مع حساب الشغل الفيزيائي للقوى، فمكّن من التعبير الجبري البسيط عن التعامد والمسافات ومعادلات المستقيمات والدوائر.",
    historicalObservationFr:
      "Formalisé au XIXe siècle par Hermann Grassmann et Josiah Willard Gibbs à la croisée de la géométrie analytique de Descartes et de la mécanique (travail d'une force), le produit scalaire traduit algébriquement l'orthogonalité, les distances et les équations de droites et de cercles.",
    orientationsAr: [
      "اعتماد معلم متعامد ممنظم مباشر $(O,\\vec{\\imath},\\vec{\\jmath})$ في جميع الصيغ التحليلية للجداء السلمي والمسافة.",
      "الربط بين التمثيل الديكارتي والتمثيل البارامتري للدائرة ودراسة الأوضاع النسبية لمستقيم ودائرة.",
    ],
    orientationsFr: [
      "Travailler dans un repère orthonormé direct $(O,\\vec{\\imath},\\vec{\\jmath})$ pour établir l'expression analytique du produit scalaire et les formules de distance.",
      "Relier caractérisation géométrique ($\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$) et équation cartésienne d'un cercle et de sa tangente.",
    ],
    capacitiesAr: [
      "التعبير عن توازي وتعامد متجهتين وتحديد معادلة مستقيم معرف بنقطة ومتجهة منظمية.",
      "حساب مسافة نقطة عن مستقيم وتحديد المعادلة الديكارتية لدائرة ومماسها في نقطة منها.",
    ],
    capacitiesFr: [
      "Exprimer analytiquement le produit scalaire, la norme, le cosinus et le sinus d'un angle orienté.",
      "Déterminer l'équation d'une droite par vecteur normal, la distance d'un point à une droite, et l'équation d'un cercle et de sa tangente.",
    ],
    prerequisitesAr: [
      "صيغة الجداء السلمي الهندسية ومبرهنة الكاشي ومعادلة مستقيم في المستوى.",
    ],
    prerequisitesFr: [
      "Produit scalaire géométrique, théorème d'Al-Kashi et équations cartésiennes de droites.",
    ],
    extensionsAr: [
      "الجداء السلمي والجداء المتجهي والفلكة في الهندسة الفضائية بالسنة الثانية بكالوريا.",
    ],
    extensionsFr: [
      "Produit scalaire, plans et sphères dans l'espace en 2ème année du Baccalauréat.",
    ],
    closingQuote: {
      quoteAr: "الجبر كريم؛ إنه يعطينا دائماً أكثر مما نطلبه منه.",
      quoteFr: "L'algèbre est généreuse : elle donne souvent plus qu'on ne lui demande.",
      authorAr: "جون لورون دالمبير",
      authorFr: "Jean le Rond d'Alembert",
    },
    sections: [
      {
        titleAr: "الصيغة التحليلية للجداء السلمي، المستقيم والمسافة",
        titleFr: "Expression analytique, vecteur normal et distance à une droite",
        blocks: [
          {
            kind: "THEO",
            titleAr: "الصيغة التحليلية والمتجهة المنظمية والمسافة",
            titleFr: "Produit scalaire analytique et distance point-droite",
            contentAr:
              "في معلم متعامد ممنظم $(O,\\vec{\\imath},\\vec{\\jmath})$، من أجل $\\vec{u}(x;y)$ و$\\vec{v}(x';y')$ :\n- $\\vec{u} \\cdot \\vec{v} = xx' + yy'$، ومنظم $\\vec{u}$ هو $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$، و$\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0$.\n- المتجهة $\\vec{n}(a;b) \\neq \\vec{0}$ منظمية على المستقيم $(D): ax + by + c = 0$، ومسافة نقطة $A(x_A;y_A)$ عن $(D)$ هي :\n$$d(A, (D)) = \\dfrac{|a x_A + b y_A + c|}{\\sqrt{a^2 + b^2}}$$",
            contentFr:
              "Dans un repère orthonormé $(O,\\vec{\\imath},\\vec{\\jmath})$, pour $\\vec{u}(x;y)$ et $\\vec{v}(x';y')$ :\n- $\\vec{u} \\cdot \\vec{v} = xx' + yy'$, $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$, et $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0$.\n- Le vecteur $\\vec{n}(a;b) \\neq \\vec{0}$ est normal à la droite $(D) : ax + by + c = 0$, et la distance d'un point $A(x_A;y_A)$ à $(D)$ vaut :\n$$d(A, (D)) = \\dfrac{|a x_A + b y_A + c|}{\\sqrt{a^2 + b^2}}$$",
          },
        ],
      },
      {
        titleAr: "المعادلة الديكارتية للدائرة ومماس الدائرة",
        titleFr: "Équation cartésienne d'un cercle et droite tangente",
        blocks: [
          {
            kind: "THEO",
            titleAr: "معادلة الدائرة والأوضاع النسبية والمماس",
            titleFr: "Cercle dans le plan, positions relatives et tangente",
            contentAr:
              "- الدائرة $\\mathscr{C}(\\Omega(a;b), R)$ معادلتها الديكارتية $(x - a)^2 + (y - b)^2 = R^2$.\n- مجموعة النقط $M$ التي تحقق $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ هي الدائرة التي أحد أقطارها $[AB]$.\n- مماس الدائرة $\\mathscr{C}(\\Omega, R)$ في نقطة $A \\in \\mathscr{C}$ معرف بالعلاقة $\\overrightarrow{AM} \\cdot \\overrightarrow{\\Omega A} = 0$.",
            contentFr:
              "- Le cercle $\\mathscr{C}(\\Omega(a;b), R)$ a pour équation $(x - a)^2 + (y - b)^2 = R^2$.\n- L'ensemble des points $M$ tels que $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ est le cercle de diamètre $[AB]$.\n- La tangente $(T)$ à $\\mathscr{C}(\\Omega, R)$ en un point $A \\in \\mathscr{C}$ est caractérisée par $\\overrightarrow{AM} \\cdot \\overrightarrow{\\Omega A} = 0$.",
            figureKind: "SCALAR_PRODUCT_CIRCLE",
          },
        ],
      },
    ],
    resumeTable: [
      {
        notionAr: "الصيغة التحليلية والتعامد",
        notionFr: "Produit scalaire et orthogonalité",
        formulaAr: "$\\vec{u}\\cdot\\vec{v} = xx' + yy'$ ؛ $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0$",
        formulaFr: "$\\vec{u}\\cdot\\vec{v} = xx' + yy'$ ; $\\vec{u} \\perp \\vec{v} \\iff xx' + yy' = 0$",
      },
      {
        notionAr: "مسافة نقطة عن مستقيم",
        notionFr: "Distance d'un point à une droite",
        formulaAr: "$d(A, (D)) = \\dfrac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$",
        formulaFr: "$d(A, (D)) = \\dfrac{|ax_A + by_A + c|}{\\sqrt{a^2 + b^2}}$",
      },
      {
        notionAr: "معادلة الدائرة ومماسها",
        notionFr: "Cercle et tangente en $A \\in \\mathscr{C}$",
        formulaAr: "$(x-a)^2+(y-b)^2=R^2$ ؛ $\\overrightarrow{AM}\\cdot\\overrightarrow{\\Omega A} = 0$",
        formulaFr: "$(x-a)^2+(y-b)^2=R^2$ ; $\\overrightarrow{AM}\\cdot\\overrightarrow{\\Omega A} = 0$",
      },
    ],
    thematicSeries: [
      {
        themeAr: "المتجهة المنظمية والمسافة ومعادلة الدائرة",
        themeFr: "Vecteur normal, distance et cercle",
        titleAr: "التمرين 01",
        titleFr: "Exercice 01",
        stars: "★★",
        level: "N1",
        questionsAr: [
          "في م.م.م $(O,\\vec{\\imath},\\vec{\\jmath})$ نعتبر $A(1;2)$ و$B(5;-2)$ والمستقيم $(D): 3x + 4y - 1 = 0$.",
          "حدد معادلة ديكارتية للمستقيم $(\\Delta)$ المار من $A$ والعمودي على $(D)$، ثم احسب المسافة $d(B, (D))$.",
          "حدد مركز وشعاع الدائرة $(\\mathscr{C})$ التي أحد أقطارها $[AB]$، ثم اكتب معادلة مماسها عند النقطة $A$.",
        ],
        questionsFr: [
          "Dans un R.O.N $(O,\\vec{\\imath},\\vec{\\jmath})$, on donne $A(1;2)$, $B(5;-2)$ et $(D) : 3x + 4y - 1 = 0$.",
          "Déterminer une équation de la perpendiculaire $(\\Delta)$ à $(D)$ passant par $A$, et calculer $d(B, (D))$.",
          "Déterminer le centre et le rayon du cercle $(\\mathscr{C})$ de diamètre $[AB]$, puis l'équation de sa tangente en $A$.",
        ],
        solutionsAr: [
          "المعطيات التحليلية في المعلم المتعامد الممنظم.",
          "المتجهة $\\vec{n}(3;4)$ منظمية على $(D)$ فهي موجهة لـ $(\\Delta)$، إذن $\\vec{n}'(4;-3)$ منظمية على $(\\Delta): 4(x-1)-3(y-2)=0 \\Leftrightarrow 4x - 3y + 2 = 0$. والمسافة $d(B,(D)) = \\dfrac{|15 - 8 - 1|}{\\sqrt{9+16}} = \\dfrac{6}{5}$.",
          "المركز $\\Omega$ منتصف $[AB]$ هو $\\Omega(3;0)$، والشعاع $R = \\Omega A = \\sqrt{(-2)^2+2^2} = 2\\sqrt{2}$، فمعادلة الدائرة $(x-3)^2 + y^2 = 8$. المماس عند $A$ عمودي على $\\overrightarrow{\\Omega A}(-2;2)$ أي $-2(x-1)+2(y-2)=0 \\Leftrightarrow x - y + 1 = 0$.",
        ],
        solutionsFr: [
          "Données dans le repère orthonormé.",
          "$\\vec{n}(3;4)$ dirige $(\\Delta)$, donc $\\vec{n}'(4;-3)$ est normal à $(\\Delta) : 4x - 3y + 2 = 0$. Et $d(B,(D)) = \\dfrac{|15 - 8 - 1|}{5} = \\dfrac{6}{5}$.",
          "Centre $\\Omega(3;0)$ (milieu de $[AB]$), rayon $R = \\Omega A = 2\\sqrt{2}$, équation $(x-3)^2 + y^2 = 8$. Tangente en $A$ normale à $\\overrightarrow{\\Omega A}(-2;2)$ : $x - y + 1 = 0$.",
        ],
      },
      {
        themeAr: "الأوضاع النسبية لمستقيم ودائرة",
        themeFr: "Intersection et tangentes d'un cercle",
        titleAr: "التمرين 02",
        titleFr: "Exercice 02",
        stars: "★★★",
        level: "N2",
        questionsAr: [
          "بين أن المعادلة $x^2 + y^2 - 4x + 2y - 20 = 0$ هي معادلة دائرة $(\\mathscr{C})$ يطلب تحديد مركزها $\\Omega$ وشعاعها $R$.",
          "ادرس الوضع النسبي للدائرة $(\\mathscr{C})$ والمستقيم $(L): 3x + 4y - 27 = 0$ وحدد نقط التقاطع إن وجدت.",
        ],
        questionsFr: [
          "Montrer que $x^2 + y^2 - 4x + 2y - 20 = 0$ est l'équation d'un cercle $(\\mathscr{C})$ dont on précisera le centre $\\Omega$ et le rayon $R$.",
          "Étudier la position relative de $(\\mathscr{C})$ et de la droite $(L) : 3x + 4y - 27 = 0$ et déterminer leur point de contact.",
        ],
        solutionsAr: [
          "$(x-2)^2 - 4 + (y+1)^2 - 1 - 20 = 0 \\Leftrightarrow (x-2)^2 + (y+1)^2 = 25$، إذن $(\\mathscr{C})$ دائرة مركزها $\\Omega(2;-1)$ وشعاعها $R = 5$.",
          "$d(\\Omega, (L)) = \\dfrac{|6 - 4 - 27|}{\\sqrt{9+16}} = \\dfrac{25}{5} = 5 = R$، إذن $(L)$ مماس للدائرة $(\\mathscr{C})$. نقطة التماس $H$ هي المسقط العمودي لـ $\\Omega$ على $(L)$ حيث $\\overrightarrow{\\Omega H} = k\\vec{n}(3;4)$ : $(2+3k; -1+4k) \\in (L) \\Rightarrow 3(2+3k)+4(-1+4k)-27=0 \\Rightarrow 25k=25 \\Rightarrow k=1$، ومنه $H(5;3)$.",
        ],
        solutionsFr: [
          "$(x-2)^2 + (y+1)^2 = 25$ : $(\\mathscr{C})$ est le cercle de centre $\\Omega(2;-1)$ et de rayon $R = 5$.",
          "$d(\\Omega, (L)) = \\dfrac{|6 - 4 - 27|}{5} = 5 = R$ : $(L)$ est tangente à $(\\mathscr{C})$. Avec $\\overrightarrow{\\Omega H} = k\\vec{n}(3;4)$, l'appartenance à $(L)$ donne $25k = 25 \\Rightarrow k = 1$, soit $H(5;3)$.",
        ],
      },
    ],
  },
];

/**
 * محول ذكي يبني فصلاً أصيلاً متكاملاً (بنية cours.sty / Fiche Chapitre + سلسلة تمارين متدرجة)
 * لأي درس من الدروس الـ 232 في المقرر الوطني أو الفرنسي عندما لا يكون من الفصول المرجعية المفصلة أعلاه.
 */
export function resolveAuthenticCourseAndSeriesChapter(
  lesson: LessonItem,
  fiche: FullPedagogicalFiche,
  targetSeriesCount: number = 8,
  model: "A" | "B" = "A"
): AuthenticCourseAndSeriesChapter {
  const probe = `${lesson.lessonFr} ${lesson.lessonAr}`;
  const matched = ALL_KOUZIBER_AUTHENTIC_CHAPTERS.find((c) => c.match.test(probe));
  if (matched) {
    // إذا كان الفصل المرجعي متوفراً، ندمج عنوان الدرس الرسمي مع الغلاف الزمني الفعلي من المقرر
    return {
      ...matched,
      chapterTitleAr: lesson.lessonAr || matched.chapterTitleAr,
      chapterTitleFr: lesson.lessonFr || matched.chapterTitleFr,
      volumeHoraireAr: `${lesson.hours} ساعات`,
      volumeHoraireFr: `${lesson.hours} heures`,
    };
  }

  // بناء فصل أصيل مهيكل بالكامل انطلاقاً من الجذاذة الرسمية وبنك السلاسل المتدرجة
  const gradSeries = buildGraduatedSeries(
    [lesson],
    Math.max(4, targetSeriesCount),
    "ALL",
    model === "B"
  );

  const sections: AuthenticCourseSection[] = fiche.fullCourseContent.map((sec, idx) => {
    const blocks: AuthenticCourseBlock[] = [];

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
      if (t.proofAr || t.proofFr) {
        blocks.push({
          kind: "DEMO",
          titleAr: `عناصر البرهان — ${t.nameAr}`,
          titleFr: `Éléments de démonstration — ${t.nameFr}`,
          contentAr:
            t.proofAr ||
            (t.proofStepsAr && t.proofStepsAr.length > 0
              ? t.proofStepsAr.join(" ؛ ثم ")
              : "نستنتج المطلوب بتطبيق التعريف وخصائص العمليات الجبرية المبررة في المحور."),
          contentFr:
            t.proofFr ||
            (t.proofStepsFr && t.proofStepsFr.length > 0
              ? t.proofStepsFr.join(" ; puis ")
              : "Le résultat découle directement de la définition et des propriétés opératoires établies."),
        });
      }
    }

    for (const ex of sec.solvedExamples) {
      blocks.push({
        kind: "EXMPL",
        titleAr: ex.titleAr,
        titleFr: ex.titleFr,
        contentAr: `${ex.statementAr}\n**الحل :** ${ex.solutionStepsAr.join(" — ")}`,
        contentFr: `${ex.statementFr}\n**Solution :** ${ex.solutionStepsFr.join(" — ")}`,
      });
      if (ex.pedagogicalNoteAr || ex.pedagogicalNoteFr) {
        blocks.push({
          kind: "METH",
          titleAr: "توجيه منهجي",
          titleFr: "Point méthode",
          contentAr: ex.pedagogicalNoteAr || "احرص على التحقق من شروط المبرهنة قبل التطبيق العددي.",
          contentFr: ex.pedagogicalNoteFr || "Veiller à vérifier explicitement les hypothèses du théorème avant le calcul.",
        });
      }
    }

    return {
      titleAr: sec.titleAr,
      titleFr: sec.titleFr,
      activity:
        idx === 0
          ? {
              titleAr: fiche.introductoryActivity.titleAr,
              titleFr: fiche.introductoryActivity.titleFr,
              bodyAr: fiche.introductoryActivity.problemContextAr,
              bodyFr: fiche.introductoryActivity.problemContextFr,
              questionsAr: fiche.introductoryActivity.questionsAr,
              questionsFr: fiche.introductoryActivity.questionsFr,
            }
          : undefined,
      blocks,
    };
  });

  const resumeTable: AuthenticResumeRow[] =
    fiche.officialFormulasSummary.length > 0
      ? fiche.officialFormulasSummary.map((f) => ({
          notionAr: f.titleAr,
          notionFr: f.titleFr,
          formulaAr: `$${f.latex.replace(/^\$+|\$+$/g, "")}$`,
          formulaFr: `$${f.latex.replace(/^\$+|\$+$/g, "")}$`,
        }))
      : (lesson.capacitiesAr || []).slice(0, 4).map((capAr, idx) => ({
          notionAr: `القدرة الأساسية ${idx + 1}`,
          notionFr: `Capacité clé ${idx + 1}`,
          formulaAr: capAr,
          formulaFr: lesson.capacitiesFr[idx] || lesson.lessonFr,
        }));

  const thematicSeries: AuthenticThematicSeriesExercise[] = gradSeries.map((ex, idx) => {
    const def = STAR_LEVELS[ex.star];
    return {
      themeAr: def.labelAr,
      themeFr: def.labelFr,
      titleAr: `التمرين ${String(idx + 1).padStart(2, "0")}`,
      titleFr: `Exercice ${String(idx + 1).padStart(2, "0")}`,
      stars: ex.stars,
      level: ex.level,
      columns: 1,
      questionsAr: ex.questionsAr,
      questionsFr: ex.questionsFr,
      solutionsAr:
        ex.solutionsAr && ex.solutionsAr.some((s) => s.trim().length > 0)
          ? ex.solutionsAr
          : ex.questionsAr.map(
              (_, qIdx) =>
                `بتطبيق خاصيات درس « ${lesson.lessonAr} » على معطيات السؤال ${qIdx + 1} وتبرير كل مرحلة استدلالية نصل إلى النتيجة المطلوبة.`
            ),
      solutionsFr:
        ex.solutionsFr && ex.solutionsFr.some((s) => s.trim().length > 0)
          ? ex.solutionsFr
          : ex.questionsFr.map(
              (_, qIdx) =>
                `En appliquant rigoureusement les propriétés du chapitre « ${lesson.lessonFr} » aux données de la question ${qIdx + 1}, on établit le résultat demandé.`
            ),
    };
  });

  const domainMeta = (() => {
    if (/statist|إحصاء|échantillon|عينات/i.test(probe)) {
      return {
        obsAr: `يُعد الإحصاء لغة قراءة المعطيات واستخلاص المؤشرات الدالة (المتوسط، الوسيط، الانحراف الطرازي) لاتخاذ قرارات علمية واقتصادية دقيقة.`,
        obsFr: `La statistique offre les outils rigoureux de synthèse et d'interprétation des données réelles (moyenne, médiane, écart-type) pour éclairer la décision.`,
        quoteAr: "الأرقام لا تكذب حين تُقرأ بمنهج إحصائي سليم.",
        quoteFr: "Les données révèlent leur sens à travers la rigueur statistique.",
        authorAr: "الإحصاء التطبيقي",
        authorFr: "Statistique appliquée",
      };
    }
    if (/matric|مصفوف|graphe|بيان|algèbre|جبر|polyn|حدود|équat|معادل|systèm|نظم/i.test(probe)) {
      return {
        obsAr: `يُجسد الجبر منذ الخوارزمي فن تحويل المسائل المعقدة إلى بنيات رمزية قابلة للحل الخوارزمي المعمم في الهندسة والاقتصاد وعلوم الحاسوب.`,
        obsFr: `Depuis Al-Khwarizmi, l'algèbre transforme les problèmes concrets en structures symboliques résolubles de manière systématique en sciences et informatique.`,
        quoteAr: "الجبر هو علم الموازنة والمقابلة ورد المجهول إلى المعلوم.",
        quoteFr: "L'algèbre est la science qui ramène l'inconnu au connu avec méthode.",
        authorAr: "محمد بن موسى الخوارزمي",
        authorFr: "Muhammad ibn Musa al-Khwarizmi",
      };
    }
    if (/géom|هندس|project|إسقاط|transform|تحويل|rotation|دوران/i.test(probe)) {
      return {
        obsAr: `تجمع الهندسة بين الرؤية الفضائية الدقيقة والبرهان الاستنتاجي الصارم، بدءاً من أصول إقليدس وصولاً إلى الهندسة التحليلية والرسوميات الرقمية.`,
        obsFr: `La géométrie allie vision spatiale et démonstration déductive rigoureuse, des Éléments d'Euclide à la modélisation numérique contemporaine.`,
        quoteAr: "لا يدخل هنا من لم يكن مهندساً.",
        quoteFr: "Que nul n'entre ici s'il n'est géomètre.",
        authorAr: "أكاديمية أفلاطون",
        authorFr: "Académie de Platon",
      };
    }
    return {
      obsAr: `يشكل فصل « ${lesson.lessonAr} » محطة أساسية في بناء التفكير الرياضي الاستدلالي وربط المفاهيم الجبرية والتحليلية بتطبيقاتها الهندسية والعلمية.`,
      obsFr: `Le chapitre « ${lesson.lessonFr} » occupe une place structurante dans le programme, articulant rigueur démonstrative, calcul analytique et modélisation géométrique.`,
      quoteAr: "جوهر الرياضيات يكمن في حريتها وفي صرامة برهانها.",
      quoteFr: "L'essence des mathématiques réside dans leur liberté et la rigueur de leurs démonstrations.",
      authorAr: "جورج كانتور",
      authorFr: "Georg Cantor",
    };
  })();

  return {
    id: `auto_${lesson.lessonFr.toLowerCase().replace(/[^a-z0-9]+/g, "_")}`,
    match: /$^/,
    chapterTitleAr: lesson.lessonAr,
    chapterTitleFr: lesson.lessonFr,
    volumeHoraireAr: fiche.hoursGlobal || `${lesson.hours} ساعات`,
    volumeHoraireFr: `${lesson.hours} heures`,
    historicalObservationAr: domainMeta.obsAr,
    historicalObservationFr: domainMeta.obsFr,
    orientationsAr: fiche.targetCompetenciesAr.slice(0, 3),
    orientationsFr: fiche.targetCompetenciesFr.slice(0, 3),
    capacitiesAr: lesson.capacitiesAr,
    capacitiesFr: lesson.capacitiesFr,
    prerequisitesAr: fiche.prerequisitesAr.slice(0, 3),
    prerequisitesFr: fiche.prerequisitesFr.slice(0, 3),
    extensionsAr: fiche.extensionsAr.slice(0, 3),
    extensionsFr: fiche.extensionsFr.slice(0, 3),
    closingQuote: {
      quoteAr: domainMeta.quoteAr,
      quoteFr: domainMeta.quoteFr,
      authorAr: domainMeta.authorAr,
      authorFr: domainMeta.authorFr,
    },
    sections,
    resumeTable,
    thematicSeries,
  };
}

/**
 * قائمة جميع الفصول الأصيلة الكاملة للأستاذ قزيبر إبراهيم (16 فصلاً: 4 للأولى بكالوريا + 8 للثانية بكالوريا + 4 للجذع المشترك)
 */
export const ALL_KOUZIBER_AUTHENTIC_CHAPTERS: AuthenticCourseAndSeriesChapter[] = [
  ...KOUZIBER_AUTHENTIC_CHAPTERS,
  ...KOUZIBER_AUTHENTIC_CHAPTERS_2BAC_TC,
];

/**
 * يسترجع الفصل الأصيل المطابق للدرس مباشرة إن وجد (لإغناء سلاسل التمارين والجذاذات)
 */
export function findDirectAuthenticChapter(
  lesson: LessonItem
): AuthenticCourseAndSeriesChapter | null {
  const probe = `${lesson.lessonFr} ${lesson.lessonAr}`;
  return ALL_KOUZIBER_AUTHENTIC_CHAPTERS.find((c) => c.match.test(probe)) || null;
}
