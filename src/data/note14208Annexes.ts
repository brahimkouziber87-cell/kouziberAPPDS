/**
 * جداول ملاحق المذكرة 142-08 (16 نونبر 2007) الخاصة بمادة الرياضيات:
 * لكل شعبة ولكل دورة: الفرض المنزلي (أسبوع الإعطاء / التصحيح)، الفرض المحروس (أسبوع الإنجاز / التصحيح)،
 * مدة الإنجاز، ومكونات الفرض مع نسب أهميتها كما وردت في النص.
 *
 * هذه الجداول هي المصدر الوحيد لتقطيع الفروض المحروسة في CURRICULUM_DB:
 * تعيد applyNote14208Annexes بناء كل فرض من دروس المسلك نفسه (أو من مسلك آخر عند غياب الدرس)
 * مع نسب أهمية المذكرة.
 */
import type { LessonItem, TrackData } from "./curriculum";

export interface Note14208Component {
  ar: string;
  fr: string;
  /** نسبة الأهمية كما وردت في المذكرة */
  weight: number;
  /** نمط البحث عن الدرس (أو الدروس) المقابل في دروس المسلك، عبر lessonFr */
  match: RegExp;
  /** عند غياب الدرس في المسلك: مسلك يُستعار منه الدرس */
  borrowFrom?: string;
  /** درس مضاف خصيصاً لهذا المكون (غير موجود في أي مسلك) */
  lesson?: LessonItem;
}

export interface Note14208DsSpec {
  /** الفرض المنزلي الذي يسبق هذا الفرض: أسبوع الإعطاء وأسبوع التصحيح */
  dm: { given: number; corrected: number };
  /** الفرض المحروس: أسبوع الإنجاز وأسبوع التصحيح */
  ds: { week: number; corrected: number };
  components: Note14208Component[];
}

export interface Note14208Annex {
  annex: number;
  titleAr: string;
  titleFr: string;
  durationHours: 1 | 2;
  tracks: string[];
  S1: Note14208DsSpec[];
  S2: Note14208DsSpec[];
}

const c = (ar: string, fr: string, weight: number, match: RegExp, extra: Partial<Note14208Component> = {}): Note14208Component => ({
  ar,
  fr,
  weight,
  match,
  ...extra,
});
const w = (dmGiven: number, dmCorrected: number, dsWeek: number, dsCorrected: number, components: Note14208Component[]): Note14208DsSpec => ({
  dm: { given: dmGiven, corrected: dmCorrected },
  ds: { week: dsWeek, corrected: dsCorrected },
  components,
});

/** درس غير موجود في التطبيق، مطلوب في الملحق 6 (1 باك اقتصاد، الدورة الثانية، الفرض 1). */
export const LOG_DECIMAL_1BAC_ECO_LESSON: LessonItem = {
  lessonAr: "دالة اللوغاريتم العشري",
  lessonFr: "Fonction logarithme décimal",
  weight: 40,
  hours: "6h",
  category: "Calculus",
  subCategory: "تحليل",
  subCategoryFr: "Analyse",
  tags: ["Calculus", "تحليل"],
  capacitiesAr: [
    "توظيف خاصيات اللوغاريتم العشري: log(ab) = log a + log b و log(10ⁿ) = n",
    "حل معادلات ومتراجحات بسيطة تتضمن اللوغاريتم العشري",
    "توظيف اللوغاريتم العشري في حل مسائل اقتصادية (الفائدة المركبة، مدة المضاعفة)",
  ],
  capacitiesFr: [
    "Utiliser les propriétés du logarithme décimal : log(ab) = log a + log b et log(10ⁿ) = n",
    "Résoudre des équations et inéquations simples faisant intervenir le logarithme décimal",
    "Utiliser le logarithme décimal dans des problèmes économiques (intérêts composés, durée de doublement)",
  ],
  sampleExerciseAr: [
    "بسّط العددين : A = log 200 + log 5 − log 10 و B = log(0,001) + 2 log 100.",
    "حل في ℝ المعادلة : log(x − 1) + log(x + 2) = 1.",
    "حل في ℝ المتراجحة : log(2x + 1) ≤ 1.",
    "يودع شخص 10000 درهم في بنك بفائدة مركبة سنوية نسبتها 5%. حدد أصغر عدد صحيح طبيعي n بحيث يصبح الرصيد على الأقل 20000 درهم (نعطي log 2 ≈ 0,301 و log 1,05 ≈ 0,0212).",
  ],
  sampleExerciseFr: [
    "Simplifier : A = log 200 + log 5 − log 10 et B = log(0,001) + 2 log 100.",
    "Résoudre dans ℝ l'équation : log(x − 1) + log(x + 2) = 1.",
    "Résoudre dans ℝ l'inéquation : log(2x + 1) ≤ 1.",
    "Un capital de 10000 DH est placé à intérêts composés au taux annuel de 5 %. Déterminer le plus petit entier naturel n tel que le capital acquis soit au moins 20000 DH (on donne log 2 ≈ 0,301 et log 1,05 ≈ 0,0212).",
  ],
  sampleSolutionAr: [
    "A = log(200 × 5) − log 10 = log 1000 − 1 = 3 − 1 = 2 ؛ B = −3 + 2 × 2 = 1.",
    "مجموعة التعريف : x > 1. المعادلة تكافئ (x − 1)(x + 2) = 10 أي x² + x − 12 = 0، وجذراها 3 و −4. بما أن x > 1 فإن S = {3}.",
    "المتراجحة تكافئ 0 < 2x + 1 ≤ 10، أي −1/2 < x ≤ 9/2. إذن S = ]−1/2 ; 9/2].",
    "C_n = 10000 × 1,05ⁿ ≥ 20000 ⇔ 1,05ⁿ ≥ 2 ⇔ n log 1,05 ≥ log 2 ⇔ n ≥ 0,301 / 0,0212 ≈ 14,2. إذن n = 15.",
  ],
  sampleSolutionFr: [
    "A = log(200 × 5) − log 10 = log 1000 − 1 = 3 − 1 = 2 ; B = −3 + 2 × 2 = 1.",
    "Domaine : x > 1. L'équation équivaut à (x − 1)(x + 2) = 10, soit x² + x − 12 = 0, de racines 3 et −4. Comme x > 1 : S = {3}.",
    "L'inéquation équivaut à 0 < 2x + 1 ≤ 10, soit −1/2 < x ≤ 9/2. Donc S = ]−1/2 ; 9/2].",
    "C_n = 10000 × 1,05ⁿ ≥ 20000 ⇔ 1,05ⁿ ≥ 2 ⇔ n log 1,05 ≥ log 2 ⇔ n ≥ 0,301 / 0,0212 ≈ 14,2. Donc n = 15.",
  ],
  sampleExerciseModelB_Ar: [
    "بسّط العددين : A = log 400 + log 25 − log 100 و B = log(0,01) + 3 log 10.",
    "حل في ℝ المعادلة : log(x − 2) + log(x + 1) = 1.",
    "حل في ℝ المتراجحة : log(3x − 2) ≤ 1.",
    "يودع شخص 8000 درهم في بنك بفائدة مركبة سنوية نسبتها 4%. حدد أصغر عدد صحيح طبيعي n بحيث يتضاعف الرصيد (نعطي log 2 ≈ 0,301 و log 1,04 ≈ 0,0170).",
  ],
  sampleExerciseModelB_Fr: [
    "Simplifier : A = log 400 + log 25 − log 100 et B = log(0,01) + 3 log 10.",
    "Résoudre dans ℝ l'équation : log(x − 2) + log(x + 1) = 1.",
    "Résoudre dans ℝ l'inéquation : log(3x − 2) ≤ 1.",
    "Un capital de 8000 DH est placé à intérêts composés au taux annuel de 4 %. Déterminer le plus petit entier naturel n tel que le capital double (on donne log 2 ≈ 0,301 et log 1,04 ≈ 0,0170).",
  ],
  sampleSolutionModelB_Ar: [
    "A = log(400 × 25) − log 100 = log 10000 − 2 = 4 − 2 = 2 ؛ B = −2 + 3 = 1.",
    "مجموعة التعريف : x > 2. المعادلة تكافئ (x − 2)(x + 1) = 10 أي x² − x − 12 = 0، وجذراها 4 و −3. إذن S = {4}.",
    "المتراجحة تكافئ 0 < 3x − 2 ≤ 10، أي 2/3 < x ≤ 4. إذن S = ]2/3 ; 4].",
    "1,04ⁿ ≥ 2 ⇔ n ≥ 0,301 / 0,0170 ≈ 17,7. إذن n = 18.",
  ],
  sampleSolutionModelB_Fr: [
    "A = log(400 × 25) − log 100 = log 10000 − 2 = 4 − 2 = 2 ; B = −2 + 3 = 1.",
    "Domaine : x > 2. L'équation équivaut à (x − 2)(x + 1) = 10, soit x² − x − 12 = 0, de racines 4 et −3. Donc S = {4}.",
    "L'inéquation équivaut à 0 < 3x − 2 ≤ 10, soit 2/3 < x ≤ 4. Donc S = ]2/3 ; 4].",
    "1,04ⁿ ≥ 2 ⇔ n ≥ 0,301 / 0,0170 ≈ 17,7. Donc n = 18.",
  ],
};

const LOGIQUE = /logique/i;
const GENERALITES = /généralités/i;
const SUITES = /suites/i;
const TRIGO = /trigonom/i;
const LIMITE = /^limite/i;
const ROTATION = /rotation/i;
const DENOMBREMENT = /dénombrement/i;
const CONTINUITE = /^continuit/i;
const PRIMITIVES = /primitives/i;
const LOG = /^fonctions? logarithm/i;
const EXP = /^fonctions? exponenti/i;
const COMPLEXES = /complexes/i;
const EQ_DIFF = /différentielles/i;
const INTEGRAL = /intégral/i;
const PROBA = /probabilit/i;
const ESPACE = /espace/i;
const ARITHM = /arithmétique/i;

export const NOTE_142_08_ANNEXES: Note14208Annex[] = [
  {
    annex: 1,
    titleAr: "الجذع المشترك العلمي والجذع المشترك التكنولوجي",
    titleFr: "Tronc commun scientifique et tronc commun technologique",
    durationHours: 2,
    tracks: ["TCS", "TCT"],
    S1: [
      w(2, 4, 5, 6, [
        c("المجموعة ℕ والحسابيات", "L'ensemble ℕ et l'arithmétique", 60, ARITHM),
        c("الحساب المتجهي", "Calcul vectoriel", 25, /vectoriel/i),
        c("الإسقاط", "La projection", 15, /projection/i),
      ]),
      w(7, 9, 10, 11, [
        c("مجموعات الأعداد", "Les ensembles de nombres", 30, /ensembles de nombres/i),
        c("الترتيب في ℝ", "L'ordre dans ℝ", 40, /ordre dans/i),
        c("المستقيم في المستوى", "La droite dans le plan", 30, /la droite dans le plan/i),
      ]),
      w(12, 14, 15, 16, [
        c("الحدوديات", "Les polynômes", 15, /polyn/i),
        c("المعادلات والمتراجحات والنظمات", "Équations, inéquations et systèmes", 30, /équations/i),
        c("الحساب المثلثي", "Calcul trigonométrique", 30, TRIGO),
        c("الإحصاء", "Statistique", 15, /statisti/i),
      ]),
    ],
    S2: [
      w(2, 4, 5, 6, [c("الحساب المثلثي", "Calcul trigonométrique", 100, TRIGO)]),
      w(7, 9, 10, 11, [c("الدوال العددية", "Les fonctions numériques", 100, /fonctions/i)]),
      w(12, 14, 15, 16, [
        c("التحويلات", "Les transformations", 30, /transformations/i),
        c("الجداء السلمي", "Le produit scalaire", 20, /produit scalaire/i),
        c("الهندسة الفضائية", "Géométrie dans l'espace", 50, ESPACE),
      ]),
    ],
  },
  {
    annex: 2,
    titleAr: "الجذع المشترك للتعليم الأصيل والجذع المشترك للآداب والعلوم الإنسانية",
    titleFr: "Tronc commun de l'enseignement originel et tronc commun lettres et sciences humaines",
    durationHours: 1,
    tracks: ["TCLSH"],
    S1: [
      w(4, 7, 8, 9, [
        c("الحساب العددي", "Calcul numérique", 60, /calcul numérique/i),
        c("الإحصاء", "Statistique", 40, /statisti/i),
      ]),
      // «الحساب العددي» في الفرض الثاني: المعادلات والمتراجحات والنظمات من مكونات الحساب العددي في الجذع المشترك أدبي.
      w(11, 14, 15, 16, [
        c("الحساب العددي", "Calcul numérique", 60, /équations/i),
        c("الإحصاء", "Statistique", 40, /statisti/i),
      ]),
    ],
    S2: [
      w(4, 7, 8, 9, [
        c("الهندسة المستوية", "Géométrie plane", 40, /droite|repère/i),
        c("الدوال العددية", "Les fonctions numériques", 60, /fonctions/i),
      ]),
      w(11, 14, 15, 16, [
        c("الهندسة المستوية", "Géométrie plane", 40, /droite|repère/i),
        c("الدوال العددية", "Les fonctions numériques", 60, /fonctions/i),
      ]),
    ],
  },
  {
    annex: 3,
    titleAr: "السنة الأولى: شعبة التعليم الأصيل وشعبة الآداب والعلوم الإنسانية",
    titleFr: "1re année : enseignement originel et lettres et sciences humaines",
    durationHours: 1,
    tracks: ["1BAC_LETTRES"],
    S1: [
      w(4, 7, 8, 9, [
        c("مبادئ في المنطق", "Notions de logique", 30, LOGIQUE),
        c("الحساب العددي", "Calcul numérique", 70, /équations/i),
      ]),
      w(11, 14, 15, 16, [
        c("عموميات حول الدوال", "Généralités sur les fonctions", 50, GENERALITES, { borrowFrom: "1BAC_ECO" }),
        c("المتتاليات العددية", "Les suites numériques", 50, SUITES),
      ]),
    ],
    S2: [
      w(4, 7, 8, 9, [
        c("التعداد", "Le dénombrement", 50, DENOMBREMENT),
        c("النهايات", "Les limites", 50, /limites/i),
      ]),
      w(11, 14, 15, 16, [
        c("الاشتقاق", "La dérivation", 40, /dérivation/i),
        c("دراسة وتمثيل الدوال", "Étude et représentation des fonctions", 60, /^étude/i),
      ]),
    ],
  },
  {
    annex: 4,
    titleAr: "السنة الأولى: شعبة العلوم التجريبية وشعبة العلوم والتكنولوجيات",
    titleFr: "1re année : sciences expérimentales et sciences et technologies",
    durationHours: 2,
    tracks: ["1BAC_SE", "1BAC_STE_STM"],
    S1: [
      w(2, 4, 5, 6, [
        c("مبادئ في المنطق", "Notions de logique", 35, LOGIQUE),
        c("عموميات حول الدوال", "Généralités sur les fonctions", 65, GENERALITES),
      ]),
      w(7, 9, 10, 11, [
        c("المرجح", "Le barycentre", 40, /barycentre/i),
        c("تحليلية الجداء السلمي", "Étude analytique du produit scalaire", 60, /produit scalaire/i),
      ]),
      w(12, 14, 15, 16, [
        c("تحليلية الجداء السلمي", "Étude analytique du produit scalaire", 10, /produit scalaire/i),
        c("المتتاليات العددية", "Les suites numériques", 50, SUITES),
        c("الحساب المثلثي", "Calcul trigonométrique", 40, TRIGO),
      ]),
    ],
    S2: [
      w(2, 4, 5, 6, [
        c("النهايات", "Les limites", 50, LIMITE),
        c("الدوران", "La rotation", 50, ROTATION),
      ]),
      w(8, 10, 11, 12, [
        c("الاشتقاق", "La dérivation", 60, /^la dérivation/i),
        c("متجهات الفضاء", "Vecteurs de l'espace", 40, ESPACE),
      ]),
      w(12, 14, 15, 16, [
        c("دراسة الدوال وتمثيلها", "Étude et représentation des fonctions", 60, /étude et représentation/i),
        c("تحليلية الفضاء", "Géométrie analytique de l'espace", 40, ESPACE),
      ]),
    ],
  },
  {
    annex: 5,
    titleAr: "السنة الأولى: شعبة العلوم الرياضية",
    titleFr: "1re année : sciences mathématiques",
    durationHours: 2,
    tracks: ["1BAC_SM"],
    S1: [
      w(2, 3, 4, 5, [
        c("مبادئ في المنطق", "Notions de logique", 30, LOGIQUE),
        c("المجموعات والتطبيقات", "Ensembles et applications", 50, /ensembles et applications/i),
        c("عموميات حول الدوال", "Généralités sur les fonctions", 20, GENERALITES),
      ]),
      w(6, 7, 8, 9, [
        c("عموميات حول الدوال", "Généralités sur les fonctions", 40, GENERALITES),
        c("المرجح", "Le barycentre", 30, /barycentre/i),
        c("تحليلية الجداء السلمي", "Étude analytique du produit scalaire", 30, /produit scalaire dans le plan/i),
      ]),
      w(10, 11, 12, 13, [
        c("تحليلية الجداء السلمي", "Étude analytique du produit scalaire", 20, /produit scalaire dans le plan/i),
        c("الحساب المثلثي", "Calcul trigonométrique", 40, TRIGO),
        c("المتتاليات العددية", "Les suites numériques", 40, SUITES),
      ]),
      w(13, 14, 15, 16, [
        c("المتتاليات العددية", "Les suites numériques", 30, SUITES),
        c("نهاية دالة عددية", "Limite d'une fonction numérique", 40, LIMITE),
        c("الدوران", "La rotation", 30, ROTATION),
      ]),
    ],
    S2: [
      w(2, 3, 4, 5, [
        c("الاشتقاق", "La dérivation", 40, /^la dérivation/i),
        c("دراسة الدوال وتمثيلها", "Étude et représentation des fonctions", 60, /^étude et représentation/i),
      ]),
      w(6, 7, 8, 9, [
        c("متجهات الفضاء", "Vecteurs de l'espace", 30, /géométrie analytique dans l'espace/i),
        c("تحليلية الفضاء", "Géométrie analytique de l'espace", 70, /géométrie analytique dans l'espace/i),
      ]),
      w(10, 11, 12, 13, [
        c("التعداد", "Le dénombrement", 50, DENOMBREMENT),
        c("الجداء السلمي في الفضاء وتطبيقاته", "Produit scalaire dans l'espace et applications", 50, /produit scalaire et produit vectoriel/i),
      ]),
      w(14, 15, 15, 16, [
        c("الحسابيات", "Arithmétique", 80, ARITHM),
        c("الجداء المتجهي", "Le produit vectoriel", 20, /produit vectoriel/i),
      ]),
    ],
  },
  {
    annex: 6,
    titleAr: "السنة الأولى: شعبة علوم الاقتصاد والتدبير",
    titleFr: "1re année : sciences économiques et gestion",
    durationHours: 2,
    tracks: ["1BAC_ECO"],
    S1: [
      w(3, 5, 6, 7, [
        c("مبادئ في المنطق", "Notions de logique", 40, LOGIQUE),
        c("المعادلات والمتراجحات", "Équations et inéquations", 60, /équations/i),
      ]),
      w(8, 10, 11, 12, [
        c("عموميات حول الدوال", "Généralités sur les fonctions", 65, GENERALITES),
        c("المتتاليات العددية", "Les suites numériques", 35, SUITES),
      ]),
      w(12, 14, 15, 16, [
        c("المتتاليات العددية", "Les suites numériques", 40, SUITES),
        c("التعداد", "Le dénombrement", 60, DENOMBREMENT),
      ]),
    ],
    S2: [
      w(3, 5, 6, 7, [
        c("المصفوفات والنظمات", "Matrices et systèmes", 60, /matrices/i),
        c("اللوغاريتم العشري", "Le logarithme décimal", 40, /logarithme décimal/i, { lesson: LOG_DECIMAL_1BAC_ECO_LESSON }),
      ]),
      w(9, 11, 12, 13, [
        c("النهايات", "Les limites", 50, LIMITE),
        c("الاشتقاق", "La dérivation", 50, /dérivation/i),
      ]),
      w(13, 15, 15, 16, [c("دراسة الدوال", "Étude des fonctions", 100, /^étude/i)]),
    ],
  },
  {
    annex: 8,
    titleAr: "السنة الثانية: شعبة العلوم التجريبية ومسلكا العلوم والتكنولوجيات الميكانيكية والكهربائية",
    titleFr: "2e année : sciences expérimentales, STM et STE",
    durationHours: 2,
    tracks: ["2BAC_PC", "2BAC_SVT_AGRO", "2BAC_STE_STM"],
    S1: [
      w(2, 4, 5, 6, [
        c("الاتصال", "La continuité", 50, CONTINUITE),
        c("الاشتقاق", "La dérivation", 50, /^dérivation/i),
      ]),
      w(7, 9, 11, 12, [
        c("دراسة الدوال", "Étude des fonctions", 40, /^dérivation/i),
        c("المتتاليات العددية", "Les suites numériques", 45, SUITES),
        c("الدوال الأصلية", "Les fonctions primitives", 15, PRIMITIVES),
      ]),
      w(12, 14, 15, 16, [
        c("الدوال اللوغاريتمية", "Les fonctions logarithmiques", 40, LOG),
        c("الأعداد العقدية", "Les nombres complexes", 60, COMPLEXES),
      ]),
    ],
    S2: [
      w(2, 4, 5, 6, [
        c("الدوال اللوغاريتمية والدوال الأسية", "Fonctions logarithmiques et exponentielles", 70, /^fonctions? (logarithm|exponenti)/i),
        c("المعادلات التفاضلية", "Équations différentielles", 20, EQ_DIFF),
        c("الحساب التكاملي", "Calcul intégral", 10, INTEGRAL),
      ]),
      w(8, 10, 11, 12, [
        c("الحساب التكاملي", "Calcul intégral", 30, INTEGRAL),
        c("الهندسة الفضائية", "Géométrie dans l'espace", 70, ESPACE),
      ]),
      w(12, 14, 15, 16, [
        c("الهندسة الفضائية", "Géométrie dans l'espace", 20, ESPACE),
        c("حساب الاحتمالات", "Calcul des probabilités", 80, PROBA),
      ]),
    ],
  },
  {
    annex: 9,
    titleAr: "السنة الثانية: شعبة العلوم الرياضية (أ) و(ب)",
    titleFr: "2e année : sciences mathématiques A et B",
    durationHours: 2,
    tracks: ["2BAC_SM"],
    S1: [
      w(2, 3, 4, 5, [
        c("النهايات والاتصال", "Limites et continuité", 60, CONTINUITE),
        c("المتتاليات العددية", "Les suites numériques", 40, SUITES),
      ]),
      // مجموع النسب في النص المنشور 130% (30 + 70 + 30): تُعاد النسب إلى 100% بالتناسب.
      w(6, 7, 8, 9, [
        c("المتتاليات العددية", "Les suites numériques", 30, SUITES),
        c("الاشتقاق ومبرهنة التزايدات المنتهية", "Dérivation et théorème des accroissements finis", 70, CONTINUITE),
        c("الدوال الأصلية", "Les fonctions primitives", 30, PRIMITIVES),
      ]),
      w(10, 11, 12, 13, [
        c("الدوال اللوغاريتمية", "Les fonctions logarithmiques", 50, LOG),
        c("الدوال الأسية", "Les fonctions exponentielles", 50, LOG),
      ]),
      w(13, 14, 15, 16, [
        c("المعادلات التفاضلية", "Équations différentielles", 30, EQ_DIFF),
        c("الأعداد العقدية", "Les nombres complexes", 70, COMPLEXES),
      ]),
    ],
    S2: [
      w(2, 3, 4, 5, [
        c("الأعداد العقدية", "Les nombres complexes", 30, COMPLEXES),
        c("الحساب التكاملي", "Calcul intégral", 70, INTEGRAL),
      ]),
      w(6, 7, 8, 9, [
        c("الحساب التكاملي", "Calcul intégral", 30, INTEGRAL),
        c("الحسابيات", "Arithmétique", 70, ARITHM),
      ]),
      w(10, 11, 12, 13, [c("البنيات الجبرية", "Structures algébriques", 100, /structures|espaces vectoriels/i)]),
      w(14, 15, 15, 16, [
        c("البنيات الجبرية", "Structures algébriques", 50, /structures/i),
        c("حساب الاحتمالات", "Calcul des probabilités", 50, PROBA),
      ]),
    ],
  },
  {
    annex: 10,
    titleAr: "السنة الثانية: مسلك العلوم الاقتصادية ومسلك علوم التدبير المحاسباتي",
    titleFr: "2e année : sciences économiques et sciences de gestion comptable",
    durationHours: 2,
    tracks: ["2BAC_ECO_TGC"],
    S1: [
      w(3, 5, 6, 7, [c("الاتصال والاشتقاق", "Continuité et dérivation", 100, CONTINUITE)]),
      w(8, 10, 11, 12, [
        c("الاتصال والاشتقاق", "Continuité et dérivation", 20, CONTINUITE),
        c("دراسة الدوال", "Étude des fonctions", 80, CONTINUITE),
      ]),
      w(12, 14, 15, 16, [
        c("المتتاليات العددية", "Les suites numériques", 70, SUITES),
        c("الدوال الأصلية", "Les fonctions primitives", 30, PRIMITIVES),
      ]),
    ],
    S2: [
      w(3, 5, 6, 7, [
        c("الدوال اللوغاريتمية", "Les fonctions logarithmiques", 70, LOG),
        c("الدوال الأسية", "Les fonctions exponentielles", 30, EXP),
      ]),
      w(9, 11, 12, 13, [
        c("الدوال الأسية", "Les fonctions exponentielles", 40, EXP),
        c("الحساب التكاملي", "Calcul intégral", 60, INTEGRAL),
      ]),
      w(13, 15, 15, 16, [
        c("الحساب التكاملي", "Calcul intégral", 30, INTEGRAL),
        c("حساب الاحتمالات", "Calcul des probabilités", 70, PROBA),
      ]),
    ],
  },
  {
    annex: 11,
    titleAr: "السنة الثانية: مسلك التعليم الأصيل ومسلك الآداب والعلوم الإنسانية",
    titleFr: "2e année : enseignement originel et lettres et sciences humaines",
    durationHours: 1,
    tracks: ["2BAC_LETTRES"],
    S1: [
      w(4, 7, 8, 9, [
        c("المتتاليات الترجعية", "Suites récurrentes", 70, SUITES),
        c("نهاية المتتاليات العددية", "Limite des suites numériques", 30, SUITES),
      ]),
      w(11, 14, 15, 16, [
        c("نهاية المتتاليات العددية", "Limite des suites numériques", 30, SUITES),
        c("حساب الاحتمالات", "Calcul des probabilités", 70, PROBA),
      ]),
    ],
    S2: [
      w(4, 7, 8, 9, [
        c("الاشتقاق ودراسة الدوال", "Dérivation et étude des fonctions", 60, /^étude et représentation/i, { borrowFrom: "1BAC_LETTRES" }),
        c("الدالة اللوغاريتمية", "La fonction logarithme", 40, LOG),
      ]),
      w(11, 14, 15, 16, [
        c("الدالة اللوغاريتمية", "La fonction logarithme", 30, LOG),
        c("الدالة الأسية النبيرية", "La fonction exponentielle népérienne", 70, EXP),
      ]),
    ],
  },
];

export function getNote14208Annex(trackCode: string): Note14208Annex | undefined {
  return NOTE_142_08_ANNEXES.find((a) => a.tracks.includes(trackCode));
}

export function getNote14208DsSpec(trackCode: string, semester: "S1" | "S2", dsKey: string): Note14208DsSpec | undefined {
  const annex = getNote14208Annex(trackCode);
  const idx = Number(String(dsKey).replace(/\D/g, "")) - 1;
  return annex?.[semester]?.[idx];
}

/** توزيع total على n حصص من مضاعفات step بطريقة أكبر الباقي. */
function apportion(weights: number[], total: number, step: number): number[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  const units = total / step;
  const exact = weights.map((x) => (x * units) / sum);
  const res = exact.map(Math.floor);
  let left = units - res.reduce((a, b) => a + b, 0);
  const order = exact.map((x, i) => [x - Math.floor(x), i] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (let k = 0; left > 0; k = (k + 1) % order.length, left--) res[order[k][1]]++;
  return res.map((u) => u * step);
}

/** نسب المكونات بعد إعادتها إلى 100% (بمضاعفات 5%) عندما يختلف مجموعها في النص المنشور. */
export function normalizedComponentWeights(spec: Note14208DsSpec): number[] {
  return apportion(spec.components.map((x) => x.weight), 100, 5);
}

export interface Note14208ApplyReport {
  trackCode: string;
  semester: "S1" | "S2";
  dsKey: string;
  publishedSum: number;
  missing: string[];
}

/**
 * يعيد بناء فروض كل مسلك وطني من ملاحق المذكرة 142-08.
 * - كل مكون يُربط بدرس (أو دروس) المسلك المطابقة لنمطه؛ وإذا طابق عدة دروس تُقسم نسبته عليها.
 * - إذا طابقت مكونات عدة الدرس نفسه في الفرض الواحد تُجمع نسبها.
 * - إذا غاب الدرس في المسلك يُستعار من borrowFrom أو يُستعمل الدرس المضاف lesson.
 */
export function applyNote14208Annexes(db: Record<string, TrackData>): Note14208ApplyReport[] {
  const report: Note14208ApplyReport[] = [];
  const poolOf = (code: string): LessonItem[] => {
    const t = db[code];
    if (!t) return [];
    const seen = new Map<string, LessonItem>();
    for (const sem of [t.semesters.S1, t.semesters.S2]) {
      for (const lessons of Object.values(sem)) for (const l of lessons) if (!seen.has(l.lessonFr)) seen.set(l.lessonFr, l);
    }
    return [...seen.values()];
  };
  // نحتفظ بدروس كل المسالك الأصلية قبل أي تعديل (الاستعارة تتم من الأصل)
  const originalPools = new Map<string, LessonItem[]>();
  for (const code of Object.keys(db)) originalPools.set(code, poolOf(code));

  for (const annex of NOTE_142_08_ANNEXES) {
    for (const code of annex.tracks) {
      const track = db[code];
      if (!track) continue;
      const pool = originalPools.get(code) || [];
      for (const semester of ["S1", "S2"] as const) {
        const next: Record<string, LessonItem[]> = {};
        const occurrences = new Map<string, number>();
        annex[semester].forEach((spec, i) => {
          const dsKey = `DS${i + 1}`;
          const missing: string[] = [];
          const weights = normalizedComponentWeights(spec);
          const merged = new Map<string, { lesson: LessonItem; weight: number; componentsAr: string[] }>();
          spec.components.forEach((comp, ci) => {
            let lessons = pool.filter((l) => comp.match.test(l.lessonFr));
            if (lessons.length === 0 && comp.borrowFrom) {
              lessons = (originalPools.get(comp.borrowFrom) || []).filter((l) => comp.match.test(l.lessonFr)).slice(0, 1);
            }
            if (lessons.length === 0 && comp.lesson) lessons = [comp.lesson];
            if (lessons.length === 0) {
              missing.push(comp.ar);
              return;
            }
            const parts = apportion(lessons.map(() => 1), weights[ci], 5);
            lessons.forEach((lesson, li) => {
              const prev = merged.get(lesson.lessonFr);
              if (prev) {
                prev.weight += parts[li];
                if (!prev.componentsAr.includes(comp.ar)) prev.componentsAr.push(comp.ar);
              } else {
                merged.set(lesson.lessonFr, { lesson, weight: parts[li], componentsAr: [comp.ar] });
              }
            });
          });
          next[dsKey] = [...merged.values()]
            .filter((m) => m.weight > 0)
            .map((m) => {
              const occurrence = occurrences.get(m.lesson.lessonFr) || 0;
              occurrences.set(m.lesson.lessonFr, occurrence + 1);
              return { ...m.lesson, weight: m.weight, note14208ComponentsAr: m.componentsAr, note14208Occurrence: occurrence };
            });
          report.push({
            trackCode: code,
            semester,
            dsKey,
            publishedSum: spec.components.reduce((a, b) => a + b.weight, 0),
            missing,
          });
        });
        track.semesters[semester] = next;
      }
      track.dsCount = annex.S1.length;
      track.durationAr = annex.durationHours === 2 ? "ساعتان (2h)" : "ساعة واحدة (1h)";
      track.durationFr = annex.durationHours === 2 ? "2 heures" : "1 heure";
    }
  }
  return report;
}
