import { LessonItem, SerieExerciseBlock, getVariantQuestions } from "../data/curriculum";
import { buildGraduatedSeries, STAR_LEVELS } from "./graduatedSeriesEngine";
import { findDirectAuthenticChapter } from "../data/kouziberAuthenticCoursSeriesBank";

export interface MoroccanLessonMemo {
  lessonTitleAr: string;
  lessonTitleFr: string;
  coreDefinitionAr: string;
  coreDefinitionFr: string;
  essentialFormulasAr: string[];
  essentialFormulasFr: string[];
  commonPitfallsAr: string[];
  commonPitfallsFr: string[];
  inspectorAdviceAr: string;
  inspectorAdviceFr: string;
}

export type MoroccanDMType =
  | "RECHERCHE_SYNTHESE"
  | "TICE_GEOGEBRA"
  | "MODELISATION_OPTIMISATION"
  | "PREPARATOIRE_DS";

export interface MoroccanDMConfig {
  type: MoroccanDMType;
  titleAr: string;
  titleFr: string;
  descriptionAr: string;
  descriptionFr: string;
  estimatedHours: string;
  badgeColor: string;
}

export const MOROCCAN_DM_PRESETS: Record<MoroccanDMType, MoroccanDMConfig> = {
  RECHERCHE_SYNTHESE: {
    type: "RECHERCHE_SYNTHESE",
    titleAr: "فرض منزلي استكشافي وتوليفي (Recherche & Synthèse)",
    titleFr: "Devoir Maison de Recherche, Synthèse & Approfondissement",
    descriptionAr: "يركز على الربط الديداكتيكي بين عدة فصول، وتوظيف الاستدلال بالترجع والخلف، ومسائل البحث المفتوح.",
    descriptionFr: "Mobilisation transversale de plusieurs chapitres, raisonnements par récurrence/l'absurde et questions ouvertes.",
    estimatedHours: "2h30 à 3h00",
    badgeColor: "bg-indigo-100 text-indigo-900 border-indigo-300",
  },
  TICE_GEOGEBRA: {
    type: "TICE_GEOGEBRA",
    titleAr: "فرض منزلي مدعم بالتكنولوجيا والبرمجيات (TICE & GeoGebra)",
    titleFr: "Devoir Maison avec Expérimentation TICE & Simulation GeoGebra",
    descriptionAr: "يعتمد على التخمين البياني بواسطة برمجية GeoGebra أو خوارزميات بايثون قبل البرهان الجبري الصارم.",
    descriptionFr: "Conjecture graphique et expérimentation dynamique sous GeoGebra avant la démonstration analytique rigoureuse.",
    estimatedHours: "2h00",
    badgeColor: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
  MODELISATION_OPTIMISATION: {
    type: "MODELISATION_OPTIMISATION",
    titleAr: "فرض منزلي للنمذجة الرياضية والاستمثال (Modélisation Réelle)",
    titleFr: "Devoir Maison de Modélisation Concrète & Problèmes d'Optimisation",
    descriptionAr: "معالجة وضعيات واقعية مستقاة من الفيزياء والاقتصاد وعلم الأحياء وحساب المساحات والحجوم القصوية.",
    descriptionFr: "Modélisation de situations concrètes (physique, économie, SVT), recherche d'extrema et optimisation de ressources.",
    estimatedHours: "2h30",
    badgeColor: "bg-amber-100 text-amber-900 border-amber-300",
  },
  PREPARATOIRE_DS: {
    type: "PREPARATOIRE_DS",
    titleAr: "فرض منزلي تحضيري تدريبي للفرض المحروس (Préparation au DS)",
    titleFr: "Devoir Maison d'Entraînement Ciblé & Consolidation Pré-DS",
    descriptionAr: "محاكاة شاملة لبنية الفرض المحروس القادم لتمكين المتعلم من التقييم الذاتي ومعالجة الثغرات قبل الامتحان.",
    descriptionFr: "Simulation conforme au format du prochain DS ministériel permettant l'auto-évaluation et la remédiation préventive.",
    estimatedHours: "2h00",
    badgeColor: "bg-blue-100 text-blue-900 border-blue-300",
  },
};

/**
 * يولد كبسولة ملخص الدرس التذكيري (Fiche Mémo / Rappel Express)
 * وفق المقاربة البيداغوجية لمفتشي مادة الرياضيات بالثانوي التأهيلي المغربي
 */
export function getMoroccanLessonMemo(lesson: LessonItem): MoroccanLessonMemo {
  const lAr = lesson.lessonAr;
  const lFr = lesson.lessonFr;
  const subCat = lesson.subCategory || "تحليل";
  const titleFr = lFr.toLowerCase();

  if (titleFr.includes("dériv") || titleFr.includes("اشتقاق") || titleFr.includes("etude de fonction")) {
    return {
      lessonTitleAr: lAr,
      lessonTitleFr: lFr,
      coreDefinitionAr: "العدد المشتق f'(x₀) يمثل المعامل الموجه لمماس منحنى الدالة عند النقطة (x₀, f(x₀))، والسرعة اللحظية لتغير الظاهرة.",
      coreDefinitionFr: "Le nombre dérivé f'(x₀) est le coefficient directeur de la tangente à (C_f) en x₀, soit la limite du taux d'accroissement quand x → x₀.",
      essentialFormulasAr: [
        "مشتقة الجداء: (u · v)' = u'v + uv'",
        "مشتقة الخارج: (u / v)' = (u'v - uv') / v²",
        "مشتقة المركب: (v ∘ u)'(x) = u'(x) · v'(u(x))",
        "مشتقة الجذر النوني: (ⁿ√u)' = u' / (n · ⁿ√(uⁿ⁻¹))",
        "معادلة المماس: (T) : y = f'(x₀)(x - x₀) + f(x₀)",
      ],
      essentialFormulasFr: [
        "Produit : (u · v)' = u'v + uv'",
        "Quotient : (u / v)' = (u'v - uv') / v²",
        "Composée : (v ∘ u)'(x) = u'(x) · v'(u(x))",
        "Racine n-ième : (ⁿ√u)' = u' / (n · ⁿ√(uⁿ⁻¹))",
        "Tangente en x₀ : y = f'(x₀)(x - x₀) + f(x₀)",
      ],
      commonPitfallsAr: [
        "نسيان شرط قابلية الاشتقاق قبل حساب المشتقة على مجال مفتوح.",
        "الخطأ الشائع في إشارة مشتقة الخارج: كتابة u'v + uv' بدل u'v - uv'.",
        "إغفال مشتقة الدالة الداخلية u'(x) عند اشتقاق الدالة المركبة f(u(x)).",
        "الخلط بين إشارة الدالة المشتقة f'(x) وإشارة الدالة الأصلية f(x).",
      ],
      commonPitfallsFr: [
        "Oublier de justifier la dérivabilité sur un intervalle ouvert avant tout calcul.",
        "Erreur de signe fréquente sur la dérivée d'un quotient : u'v - uv' et non u'v + uv'.",
        "Omission de la dérivée interne u'(x) lors de la dérivation d'une fonction composée.",
        "Confusion entre le signe de f'(x) (qui donne le sens de variation) et le signe de f(x).",
      ],
      inspectorAdviceAr: "توجيه المفتش: اضبط جدول إشارة f'(x) بعناية فائقة، ودون بدقة النهايات وقيم النقط المميزة في جدول التغيرات لضمان رسم منحنٍ سليم.",
      inspectorAdviceFr: "Conseil de l'Inspecteur : Soigner le tableau de variations en y reportant limites aux bornes et extremums pour sécuriser le tracé graphique de (C_f).",
    };
  }

  if (titleFr.includes("continu") || titleFr.includes("اتصال") || titleFr.includes("limite") || titleFr.includes("نهايات")) {
    return {
      lessonTitleAr: lAr,
      lessonTitleFr: lFr,
      coreDefinitionAr: "تكون الدالة f متصلة في النقطة x₀ إذا وفقط إذا كانت lim_{x→x₀} f(x) = f(x₀). مبرهنة القيم الوسيطية (TVI) تؤكد وجود الحلول للمعادلات المستعصية.",
      coreDefinitionFr: "f est continue en x₀ ssi lim_{x→x₀} f(x) = f(x₀). Le TVI assure l'existence de racines pour f(x) = 0 sur [a, b].",
      essentialFormulasAr: [
        "شرط الاتصال على اليمين واليسار: lim_{x→x₀⁺} f(x) = lim_{x→x₀⁻} f(x) = f(x₀)",
        "مبرهنة القيم الوسيطية: إذا كانت f متصلة على [a, b] وكان f(a)·f(b) < 0، فإنه يوجد على الأقل c ∈ ]a, b[ بحيث f(c) = 0",
        "مبرهنة الدالة العكسية: كل دالة متصلة ورتيبة قطعا على مجال I تقبل دالة عكسية f⁻¹ معرفة على f(I)",
        "نهايات الدوال المثلثية: lim_{x→0} sin(x)/x = 1 و lim_{x→0} (1 - cos(x))/x² = 1/2",
      ],
      essentialFormulasFr: [
        "Continuité à gauche/droite : lim_{x→x₀⁺} f(x) = lim_{x→x₀⁻} f(x) = f(x₀)",
        "Théorème des Valeurs Intermédiaires (TVI) : f continue sur [a,b] et f(a)f(b) < 0 ⇒ ∃ c ∈ ]a,b[, f(c) = 0",
        "Théorème de la bijection : f continue et strictement monotone sur I ⇒ f bijective de I sur f(I)",
        "Limites trigonométriques clés : lim_{x→0} sin(x)/x = 1 et lim_{x→0} (1 - cos(x))/x² = 1/2",
      ],
      commonPitfallsAr: [
        "تطبيق مبرهنة القيم الوسيطية دون التحقق من شرط الاتصال على مجال مغلق [a, b].",
        "الادعاء بوحدانية الحل دون التحقق الصارم من الرتابة قطعا للدالة.",
        "الخلط بين الأشكال غير المحددة الأربعة: (0/0، ∞/∞، 0×∞، +∞ - ∞).",
      ],
      commonPitfallsFr: [
        "Appliquer le TVI sans préciser la continuité sur l'intervalle fermé [a, b].",
        "Conclure à l'unicité de la solution sans prouver la stricte monotonie.",
        "Confusion entre formes indéterminées réelles et limites directes usuelles.",
      ],
      inspectorAdviceAr: "توجيه المفتش: صغ شروط مبرهنة القيم الوسيطية بدقة: الاتصال، الرتابة قطعا، وإشارة الجداء f(a)·f(b) لضمان النقطة الكاملة في الامتحان الوطني.",
      inspectorAdviceFr: "Conseil de l'Inspecteur : Rédiger rigoureusement les trois hypothèses du TVI : continuité, stricte monotonie et f(a)·f(b) < 0.",
    };
  }

  if (titleFr.includes("suite") || titleFr.includes("متتالي")) {
    return {
      lessonTitleAr: lAr,
      lessonTitleFr: lFr,
      coreDefinitionAr: "المتتالية العددية هي تطبيق من جزء من ℕ نحو ℝ. دراسة التقارب تعتمد على الرتابة والحدود (مكبرة / مصغرة) أو مبرهنات المقارنة والدرك.",
      coreDefinitionFr: "Une suite est une fonction définie sur une partie de ℕ à valeurs dans ℝ. Toute suite croissante et majorée converge dans ℝ.",
      essentialFormulasAr: [
        "متتالية حسابية: u_{n+1} = u_n + r ⇒ u_n = u_p + (n - p)r والـمجموع: S = (n - p + 1)(u_p + u_n)/2",
        "متتالية هندسية: u_{n+1} = q · u_n ⇒ u_n = u_p · qⁿ⁻ᵖ والـمجموع: S = u_p · (1 - qⁿ⁻ᵖ⁺¹)/(1 - q)",
        "مبرهنة التقارب المونوطوني: كل متتالية تزايدية ومكبرة متقاربة، وكل متتالية تناقصية ومصغرة متقاربة",
        "المتتالية المرتبطة بدالة u_{n+1} = f(u_n): إذا كانت متقاربة نحو ℓ و f متصلة فإن f(ℓ) = ℓ",
      ],
      essentialFormulasFr: [
        "Suite arithmétique : u_n = u_p + (n - p)r et Somme S = (nb termes)(premier + dernier)/2",
        "Suite géométrique : u_n = u_p · qⁿ⁻ᵖ et Somme S = premier · (1 - q^{nb}) / (1 - q)",
        "Théorème de convergence monotone : toute suite croissante majorée converge dans ℝ",
        "Suite récurrente u_{n+1} = f(u_n) : si u_n → ℓ et f continue, alors la limite vérifie f(ℓ) = ℓ",
      ],
      commonPitfallsAr: [
        "الخطأ في حساب عدد حدود المجموع: عدد الحدود هو (دليل النهاية - دليل البداية + 1).",
        "إغفال شرط استقرار المجال f(I) ⊂ I عند دراسة المتتاليات التراجعية u_{n+1} = f(u_n).",
        "الاستنتاج الخاطئ أن المتتالية المتقاربة يجب أن تكون حسابية أو هندسية بالضرورة.",
      ],
      commonPitfallsFr: [
        "Erreur récurrente sur le nombre de termes d'une somme : n - p + 1.",
        "Oublier de vérifier la stabilité de l'intervalle f(I) ⊂ I pour u_{n+1} = f(u_n).",
        "Confusion entre la convergence d'une suite et sa monotonie.",
      ],
      inspectorAdviceAr: "توجيه المفتش: في البرهان بالترجع، اكتب بوضوح عبارة «نفترض أن الخاصية صحيحة من أجل n ونبين صحتها من أجل n+1» مع التأكيد على التحقق من الرتبة الأولى.",
      inspectorAdviceFr: "Conseil de l'Inspecteur : Soigner la structure en 3 étapes du raisonnement par récurrence : initialisation, hérédité et conclusion.",
    };
  }

  if (titleFr.includes("complex") || titleFr.includes("عقدية")) {
    return {
      lessonTitleAr: lAr,
      lessonTitleFr: lFr,
      coreDefinitionAr: "الأعداد العقدية ℂ تمدد الحقل ℝ وتتيح حل جميع المعادلات الحدودية، وتقدم جسراً هندسياً رفيعاً للتحويلات المستوية (الإزاحة، التحاكي، الدوران).",
      coreDefinitionFr: "L'ensemble ℂ des nombres complexes permet la résolution des équations polynomiales et fournit un cadre algébrique élégant pour la géométrie plane.",
      essentialFormulasAr: [
        "الشكل الجبري: z = a + ib مع a, b ∈ ℝ و i² = -1",
        "المعيار والعمدة: |z| = √(a² + b²) و z = |z|(cos θ + i sin θ) = |z|e^{iθ}",
        "صيغة موآفر: (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)",
        "صيغ أويلر: cos θ = (e^{iθ} + e^{-iθ})/2 و sin θ = (e^{iθ} - e^{-iθ})/(2i)",
        "التمثيل العقدي للدوران: R(Ω, θ) : z' - ω = e^{iθ}(z - ω)",
      ],
      essentialFormulasFr: [
        "Forme algébrique : z = a + ib avec a, b ∈ ℝ et i² = -1",
        "Module et argument : |z| = √(a² + b²) et z = |z|e^{iθ}",
        "Formule de Moivre : (cos θ + i sin θ)ⁿ = cos(nθ) + i sin(nθ)",
        "Formules d'Euler : cos θ = (e^{iθ} + e^{-iθ})/2 et sin θ = (e^{iθ} - e^{-iθ})/(2i)",
        "Écriture complexe d'une rotation : z' - ω = e^{iθ}(z - ω)",
      ],
      commonPitfallsAr: [
        "نسيان الإشارة السالبة في مربع الوحدة التخيلية: i² = -1 وليس 1.",
        "حساب المعيار: كتابة √(a² + (ib)²) بدل √(a² + b²).",
        "الخلط بين زوايا الدوران والتحاكي ذي النسبة السالبة.",
      ],
      commonPitfallsFr: [
        "Oublier que i² = -1 lors du développement d'expressions algébriques.",
        "Calcul de module : écrire faussement √(a² + (ib)²) au lieu de √(a² + b²).",
        "Confusion entre angle de rotation et argument d'un rapport de colinéarité.",
      ],
      inspectorAdviceAr: "توجيه المفتش: اربط دوماً بين المقادير العقدية والتأويل الهندسي: arg((z_C - z_A)/(z_B - z_A)) يمثل قياس الزاوية الموجهة (AB⃗, AC⃗).",
      inspectorAdviceFr: "Conseil de l'Inspecteur : Relier systématiquement l'algèbre complexe à la géométrie : arg((z_C - z_A)/(z_B - z_A)) = (AB⃗, AC⃗) [2π].",
    };
  }

  if (titleFr.includes("espace") || titleFr.includes("فضائية") || subCat === "هندسة فضائية") {
    return {
      lessonTitleAr: lAr,
      lessonTitleFr: lFr,
      coreDefinitionAr: "الهندسة الفضائية التحليلية تدرس التعامد، التوازي، المستويات، المستقيمات، والفلكات باستعمال المتجهات، الجداء السلمي والجداء المتجهي.",
      coreDefinitionFr: "La géométrie analytique de l'espace étudie droites, plans et sphères via les vecteurs, le produit scalaire et le produit vectoriel.",
      essentialFormulasAr: [
        "معادلة المستوى: ax + by + cz + d = 0 مع n⃗(a, b, c) متجهة منظمية",
        "التمثيل البارامتري لمستقيم: x = x_A + at, y = y_A + bt, z = z_A + ct (t ∈ ℝ)",
        "مسافة نقطة عن مستوى: d(M₀, (P)) = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)",
        "معادلة الفلكة: S(Ω, R) : (x - a)² + (y - b)² + (z - c)² = R²",
        "الجداء المتجهي u⃗ ∧ v⃗: منظم u⃗ ∧ v⃗ يمثل مساحة متوازي الأضلاع، ويكون عمودياً على u⃗ و v⃗",
      ],
      essentialFormulasFr: [
        "Équation cartésienne d'un plan : ax + by + cz + d = 0 avec n⃗(a, b, c) vecteur normal",
        "Représentation paramétrique de droite : x = x_A + at, y = y_A + bt, z = z_A + ct",
        "Distance d'un point à un plan : d(M₀, P) = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²)",
        "Équation de la sphère : (x - a)² + (y - b)² + (z - c)² = R²",
        "Produit vectoriel u⃗ ∧ v⃗ orthogonal à u⃗ et v⃗ avec ||u⃗ ∧ v⃗|| = aire du parallélogramme",
      ],
      commonPitfallsAr: [
        "الخلط بين المتجهة المنظمية على مستوى n⃗ والمتجهة الموجهة لمستقيم u⃗.",
        "نسيان القيمة المطلقة في بسط صيغة مسافة نقطة عن مستوى.",
        "الخطأ في حساب محددات الجداء المتجهي وضبط إشارة المعامل j⃗.",
      ],
      commonPitfallsFr: [
        "Confusion entre vecteur normal à un plan et vecteur directeur d'une droite.",
        "Oubli de la valeur absolue au numérateur de la distance point-plan.",
        "Erreur de signe sur la composante en j⃗ lors du calcul de u⃗ ∧ v⃗.",
      ],
      inspectorAdviceAr: "توجيه المفتش: لتحديد تقاطع فلكة مع مستوى، قارن المسافة d(Ω, (P)) مع شعاع الفلكة R (تقاطع فارغ، نقطة تماس، أو دائرة شعاعها r = √(R² - d²)).",
      inspectorAdviceFr: "Conseil de l'Inspecteur : Pour l'intersection plan-sphère, comparer systématiquement d = d(Ω, P) à R pour conclure (vide, tangent, cercle r = √(R² - d²)).",
    };
  }

  // الوضع الافتراضي العام لدروس الرياضيات المغربية
  return {
    lessonTitleAr: lAr,
    lessonTitleFr: lFr,
    coreDefinitionAr: `المفاهيم المحورية والقدرات المستهدفة وفق التوجيهات التربوية المغربية لدرس « ${lAr} ».`,
    coreDefinitionFr: `Notions clés et compétences attendues selon les Orientations Pédagogiques pour « ${lFr} ».`,
    essentialFormulasAr: [
      `الخاصية الأساسية الأولى: الاستيعاب الدقيق للتعريف الرياضي لـ « ${lesson.capacitiesAr[0] || lAr} ».`,
      `الخاصية الأساسية الثانية: البرهان المنطقي والتطبيق المباشر في الوضعيات القياسية.`,
      `الخاصية الأساسية الثالثة: التوليف وحل المعادلات والمتراجحات والمسائل التطبيقية.`,
    ],
    essentialFormulasFr: [
      `Propriété fondamentale 1 : Maîtrise rigoureuse de « ${lesson.capacitiesFr[0] || lFr} ».`,
      `Propriété fondamentale 2 : Démonstration logique et application directe usuelle.`,
      `Propriété fondamentale 3 : Résolution d'équations, inéquations et problèmes de synthèse.`,
    ],
    commonPitfallsAr: [
      "إغفال شروط التطبيق ومجال الصلاحية قبل الشروع في العمليات الحسابية.",
      "عدم تعليل الخطوات والاستدلال بالنتائج دون إبراز المبرهنات المعتمدة.",
    ],
    commonPitfallsFr: [
      "Oublier de vérifier le domaine de validité avant les calculs.",
      "Donner des résultats bruts sans justifier par les théorèmes du programme.",
    ],
    inspectorAdviceAr: "توجيه المفتش: التزم بالدقة المنهجية، واكتب بوضوح القواعد الرياضية المستعملة وأطر النتائج النهائية.",
    inspectorAdviceFr: "Conseil de l'Inspecteur : Rédiger avec rigueur, citer explicitement les théorèmes mobilisés et encadrer les résultats finaux.",
  };
}

export interface CustomSerieExerciseOption {
  exerciseIndex: number;
  exerciseNumber: number;
  lessonTitleAr: string;
  lessonTitleFr: string;
  levelBadgeAr: string;
  levelBadgeFr: string;
  stars: "★" | "★★" | "★★★" | "★★★★";
  difficulty: "N1" | "N2" | "N3" | "N4";
  targetCapacityAr: string;
  targetCapacityFr: string;
  questionsAr: string[];
  questionsFr: string[];
  hintAr: string;
  hintFr: string;
  suggestedPoints?: string;
  didacticSectionAr?: string;
  didacticSectionFr?: string;
}

/**
 * يولد سلسلة تمارين مخصصة بعدد محدد بدقة يختاره الأستاذ (من 1 إلى 20 تمريناً)
 * مع تدرج ديداكتيكي دقيق (N1 تطبيق مباشر -> N2 تعبئة وتمارين نموذجية -> N3 توليف وامتحانات -> N4 مبادرة وأولمبياد)
 */
export function generateCustomCountSerieExercises(
  lessons: LessonItem[],
  targetCount: number = 6,
  model: "A" | "B" = "A"
): SerieExerciseBlock[] {
  // إذا توفرت في بنك كوزيبر الأصيل تمارين موضوعاتية مخصصة للدروس المختارة، نستثمرها أولاً بالتدرج النجمي مع الحفاظ على العدد المطلوب بدقة
  const authenticPool: SerieExerciseBlock[] = [];
  for (const les of lessons) {
    const chap = findDirectAuthenticChapter(les);
    if (!chap) continue;
    const ordered =
      model === "B" && chap.thematicSeries.length >= 2
        ? [...chap.thematicSeries.slice(1), chap.thematicSeries[0]]
        : chap.thematicSeries;
    for (const texEx of ordered) {
      const starNum =
        texEx.stars === "★" ? 1 : texEx.stars === "★★" ? 2 : texEx.stars === "★★★" ? 3 : 4;
      const def = STAR_LEVELS[starNum];
      const introPrefixAr = texEx.introAr ? `${texEx.introAr} ` : "";
      const introPrefixFr = texEx.introFr ? `${texEx.introFr} ` : "";
      authenticPool.push({
        badgeAr: `(${texEx.stars}) [${def.level} · ${texEx.themeAr}] — ${les.lessonAr}`,
        badgeFr: `(${texEx.stars}) [${def.level} · ${texEx.themeFr}] — ${les.lessonFr}`,
        stars: texEx.stars,
        level: texEx.level,
        questionsAr: texEx.questionsAr.map(
          (q, i) => `${i + 1}. ${i === 0 ? introPrefixAr : ""}${q}`
        ),
        questionsFr: texEx.questionsFr.map(
          (q, i) => `${i + 1}. ${i === 0 ? introPrefixFr : ""}${q}`
        ),
        hintAr: `المحور المستهدف: ${texEx.themeAr}`,
        hintFr: `Axe visé : ${texEx.themeFr}`,
        competenciesAr: [texEx.themeAr],
        competenciesFr: [texEx.themeFr],
        solutionsAr: texEx.solutionsAr,
        solutionsFr: texEx.solutionsFr,
      });
    }
  }

  if (authenticPool.length >= targetCount && targetCount > 0) {
    return authenticPool.slice(0, targetCount).map((b, idx) => ({
      ...b,
      badgeAr: `التمرين ${idx + 1} ${b.badgeAr}`,
      badgeFr: `Exercice ${idx + 1} ${b.badgeFr}`,
    }));
  }

  // سلسلة متدرجة بالنجوم من تمارين الدرس الحقيقية (انظر graduatedSeriesEngine):
  // ★ و★★ = N1، ★★★ = N2، ★★★★ = N3؛ لا أسئلة عامة ولا خلط بين صيغتين داخل نفس التمرين.
  const series = buildGraduatedSeries(lessons, targetCount, "ALL", model === "B");
  return series.map((ex) => {
    const def = STAR_LEVELS[ex.star];
    const suffixAr = ex.continuesExercise
      ? ` — تتمة التمرين ${ex.continuesExercise}`
      : ex.path > 1
      ? " — تمرين مماثل بقيم أخرى"
      : "";
    const suffixFr = ex.continuesExercise
      ? ` — suite de l'exercice ${ex.continuesExercise}`
      : ex.path > 1
      ? " — exercice analogue"
      : "";
    return {
      badgeAr: `التمرين ${ex.number} (${ex.stars}) [${def.level} · ${def.labelAr}] — ${ex.lessonAr}${suffixAr}`,
      badgeFr: `Exercice ${ex.number} (${ex.stars}) [${def.level} · ${def.labelFr}] — ${ex.lessonFr}${suffixFr}`,
      stars: ex.stars,
      level: ex.level,
      questionsAr: ex.questionsAr.map((q, i) => `${i + 1}. ${q}`),
      questionsFr: ex.questionsFr.map((q, i) => `${i + 1}. ${q}`),
      hintAr: ex.continuesExercise
        ? `نحتفظ بمعطيات التمرين ${ex.continuesExercise} ونتائجه.`
        : `القدرة المستهدفة: ${ex.capacityAr}`,
      hintFr: ex.continuesExercise
        ? `On conserve les données et résultats de l'exercice ${ex.continuesExercise}.`
        : `Capacité visée : ${ex.capacityFr}`,
      competenciesAr: [ex.capacityAr],
      competenciesFr: [ex.capacityFr],
      solutionsAr: ex.hasSolutions ? ex.solutionsAr : undefined,
      solutionsFr: ex.hasSolutions ? ex.solutionsFr : undefined,
    };
  });
}

/**
 * المرحلة 4 من خارطة الطريق (أ):
 * هندسة سلاسل التمارين ذات المستويات الثلاثية الفارقية (3-Tier Differentiated Series)
 * مع شارات المناولة الصفية/المنزلية وتلميحات السبورة السريعة للأستاذ
 */
export interface DifferentiatedSeriesTierItem {
  tierCode: "TIER_1_APPLICATION" | "TIER_2_CONSOLIDATION" | "TIER_3_EXCELLENCE";
  tierTitleAr: string;
  tierTitleFr: string;
  usageBadgeAr: string;
  estimatedMinutes: number;
  teacherBoardHintAr: string;
  exercises: SerieExerciseBlock[];
}

export function buildThreeTierDifferentiatedSeries(
  lessons: LessonItem[],
  model: "A" | "B" = "A"
): DifferentiatedSeriesTierItem[] {
  const rawBlocks = generateCustomCountSerieExercises(lessons, 12, model);
  const firstLesson = lessons[0];
  const cap0 = firstLesson?.capacitiesAr?.[0] || firstLesson?.lessonAr || "القدرات الأساسية";

  return [
    {
      tierCode: "TIER_1_APPLICATION",
      tierTitleAr: "المستوى I: تمارين التطبيق المباشر وتثبيت القواعد (N1 — للجميع)",
      tierTitleFr: "Niveau I : Application directe et consolidation des réflexes (N1)",
      usageBadgeAr: "[للمناولة داخل القسم · 15 د لكل تمرين]",
      estimatedMinutes: 30,
      teacherBoardHintAr: `توجيه للأستاذ على السبورة: ركز على سلامة الترميز الرياضي والتحقق من شروط « ${cap0} » قبل الانتقال للحساب.`,
      exercises: rawBlocks.filter((b) => b.stars === "★" || b.stars === "★★"),
    },
    {
      tierCode: "TIER_2_CONSOLIDATION",
      tierTitleAr: "المستوى II: تمارين التعمق والاستدلال ونمط الفروض المحروسة (N2)",
      tierTitleFr: "Niveau II : Approfondissement, méthodes types et préparation au DS (N2)",
      usageBadgeAr: "[للقسم والتحضير المنزلي · 25 د لكل تمرين]",
      estimatedMinutes: 50,
      teacherBoardHintAr:
        "توجيه للأستاذ: طالب المتعلمين بتعليل كل تكافؤ منطقي وتأطير النتيجة النهائية كما في شبكة تصحيح الفرض المحروس.",
      exercises: rawBlocks.filter((b) => b.stars === "★★★"),
    },
    {
      tierCode: "TIER_3_EXCELLENCE",
      tierTitleAr: "المستوى III: مسائل التوليف والنمذجة وتحدي التميز (N3/N4)",
      tierTitleFr: "Niveau III : Problèmes de synthèse, modélisation et défi d'excellence (N3/N4)",
      usageBadgeAr: "[للتميز والعمل بالمجموعات · 35 د لكل مسألة]",
      estimatedMinutes: 70,
      teacherBoardHintAr:
        "توجيه للأستاذ: افسح المجال للمبادرة الفردية ومقارنة طرائق الحل المختلفة قبل تقديم الحل النموذجي.",
      exercises: rawBlocks.filter((b) => b.stars === "★★★★"),
    },
  ];
}

/**
 * المرحلة 4 من خارطة الطريق (ب):
 * مولد الفروض المنزلية المفرّدة بالمعاملات لمنع النقل الآلي (Anti-Plagiarism Parameterized DM)
 * مع سقالات البحث المرحلية (Guided Scaffolding) وسلم التنقيط المفتشي (20/20)
 */
export interface ParameterizedHomeworkGroupVariant {
  groupId: "A" | "B" | "C" | "D";
  groupLabelAr: string;
  parameters: { alpha: number; beta: number; gamma: number };
  exercises: Array<{
    exerciseNum: number;
    lessonTitleAr: string;
    questionsAr: string[];
    questionsFr: string[];
    guidedScaffoldingHintsAr: string[];
    guidedScaffoldingHintsFr: string[];
    answerKeySummaryAr: string;
  }>;
}

export interface ParameterizedHomeworkPack {
  dmTitleAr: string;
  dmType: MoroccanDMType;
  groups: ParameterizedHomeworkGroupVariant[];
  inspectorRubric20Pts: Array<{
    code: string;
    criterionAr: string;
    criterionFr: string;
    points: number;
  }>;
}

export function generateParameterizedHomeworkVariants(
  lessons: LessonItem[],
  dmType: MoroccanDMType = "PREPARATOIRE_DS"
): ParameterizedHomeworkPack {
  const safeLessons = lessons.length > 0 ? lessons : [];
  const groupIds: Array<"A" | "B" | "C" | "D"> = ["A", "B", "C", "D"];

  const groups: ParameterizedHomeworkGroupVariant[] = groupIds.map((groupId, gIdx) => {
    const alpha = gIdx + 2; // 2, 3, 4, 5
    const beta = (gIdx + 1) * 2 + 1; // 3, 5, 7, 9
    const gamma = gIdx + 1; // 1, 2, 3, 4

    const exercises = safeLessons.slice(0, 3).map((lesson, exIdx) => {
      const variant = getVariantQuestions(lesson, groupId, false, gIdx + 1, "STANDARD");
      const cap0Ar = lesson.capacitiesAr[0] || lesson.lessonAr;
      const cap1Ar = lesson.capacitiesAr[1] || cap0Ar;
      const cap0Fr = lesson.capacitiesFr[0] || lesson.lessonFr;

      return {
        exerciseNum: exIdx + 1,
        lessonTitleAr: lesson.lessonAr,
        questionsAr: variant.questionsAr.map(
          (q, qIdx) =>
            `${qIdx + 1}) [معطيات الفوج ${groupId}: α=${alpha}, β=${beta}] ${q}`
        ),
        questionsFr: variant.questionsFr.map(
          (q, qIdx) =>
            `${qIdx + 1}) [Données Groupe ${groupId} : α=${alpha}, β=${beta}] ${q}`
        ),
        guidedScaffoldingHintsAr: [
          `إرشاد منهجي 1 (سقالة بحث): استعمل خاصية « ${cap0Ar} » مع تعويض الوسيط α = ${alpha}.`,
          `إرشاد منهجي 2: اربط إشارة التعبير الناتج بالقيمة الحدية المرتبطة بـ β = ${beta} في إطار « ${cap1Ar} ».`,
        ],
        guidedScaffoldingHintsFr: [
          `Indication 1 : Mobiliser « ${cap0Fr} » avec le paramètre α = ${alpha}.`,
          `Indication 2 : Exploiter la valeur remarquable liée à β = ${beta}.`,
        ],
        answerKeySummaryAr: `مفتاح تصحيح الفوج ${groupId}: القيمة المميزة x₀ = ${beta}/${alpha} = ${(
          beta / alpha
        ).toFixed(2)}، مع ثبات بنية البرهان والاستنتاج الهندسي.`,
      };
    });

    return {
      groupId,
      groupLabelAr: `الفوج ${groupId} (معاملات التخصيص: α=${alpha}, β=${beta}, γ=${gamma})`,
      parameters: { alpha, beta, gamma },
      exercises,
    };
  });

  return {
    dmTitleAr: MOROCCAN_DM_PRESETS[dmType].titleAr,
    dmType,
    groups,
    inspectorRubric20Pts: [
      {
        code: "R1",
        criterionAr: "مجهود البحث الفردي واستثمار الإرشادات المنهجية",
        criterionFr: "Effort de recherche personnelle et exploitation des pistes",
        points: 4,
      },
      {
        code: "R2",
        criterionAr: "سلامة الاستدلال المنطقي وتبرير شروط المبرهنات",
        criterionFr: "Rigueur du raisonnement et justification des hypothèses",
        points: 10,
      },
      {
        code: "R3",
        criterionAr: "الدقة الحسابية من أجل معاملات الفوج (α, β) والإنشاء الهندسي",
        criterionFr: "Exactitude des calculs paramétrés et tracés graphiques",
        points: 4,
      },
      {
        code: "R4",
        criterionAr: "جودة التحرير الرياضي وتنظيم الورقة المزدوجة",
        criterionFr: "Qualité de la rédaction mathématique et soin de la copie",
        points: 2,
      },
    ],
  };
}

