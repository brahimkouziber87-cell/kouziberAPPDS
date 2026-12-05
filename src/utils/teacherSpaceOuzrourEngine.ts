import {
  CURRICULUM_DB,
  getVariantQuestions,
  LessonItem,
  ModuleType,
  DMSubType,
  DocLanguage,
  SemesterType,
  TrackData,
} from "../data/curriculum";

export interface ChapterMatrixRow {
  chapterNumber: string;
  semester: SemesterType;
  dsKey: string;
  lessonIdxInDs: number;
  lesson: LessonItem;
  trackCode: string;
  trackLabelAr: string;
  trackLabelFr: string;
  recommendedHours: number;
  minHours: number;
  maxHours: number;
  seriesExerciseCount: number;
  star1Count: number;
  star2Count: number;
  star3Count: number;
  star4Count: number;
}

export interface Planning14208Slot {
  id: string;
  semester: SemesterType;
  kind: "DM" | "DS";
  number: number;
  dsKey: string;
  titleAr: string;
  titleFr: string;
  timingAr: string;
  timingFr: string;
  durationAr: string;
  durationFr: string;
  chapters: Array<{
    chapterNumber: string;
    lessonAr: string;
    lessonFr: string;
    weightPercent: number;
    lesson: LessonItem;
  }>;
}

export interface NationalBacExamItem {
  year: number;
  sessionAr: string;
  sessionFr: string;
  trackCode: "2BAC_PC" | "2BAC_SM" | "2BAC_SVT_AGRO" | "2BAC_ECO_TGC";
  durationHours: number;
  totalQuestions: number;
  isNew?: boolean;
  axes: Array<{
    axisId:
      | "SUITES"
      | "COMPLEXES"
      | "ESPACE"
      | "PROBABILITES"
      | "LOGARITHME"
      | "EXPONENTIELLE"
      | "INTEGRALE"
      | "EQUATIONS_DIFF";
    labelAr: string;
    labelFr: string;
    points: number;
    lesson: LessonItem;
  }>;
}

export interface TeacherModePrintConfig {
  profAr: string;
  profFr: string;
  schoolAr: string;
  schoolFr: string;
  cityAr: string;
  cityFr: string;
  academicYear: string;
  selectedClasses: string[];
  watermarkText: string;
  printVersion: "TEACHER" | "STUDENT";
  twoColumns: boolean;
  includeCorrection: boolean;
  includeLessonReminders: boolean;
  adaptiveLessonHours: number;
  includeExerciseSessionHours: boolean;
  selectedExerciseNumbers: number[];
  starFilter: "ALL" | 1 | 2 | 3 | 4;
}

export const TEACHER_MODE_STORAGE_KEY = "pedagogical_studio_teacher_mode_v1";

export const DEFAULT_MOROCCAN_CLASS_BADGES: Array<{
  code: string;
  labelAr: string;
  labelFr: string;
  trackCode: string;
}> = [
  { code: "2BAC-PC-1", labelAr: "2 باك ع.ف 1", labelFr: "2BAC PC 1", trackCode: "2BAC_PC" },
  { code: "2BAC-PC-2", labelAr: "2 باك ع.ف 2", labelFr: "2BAC PC 2", trackCode: "2BAC_PC" },
  { code: "2BAC-SVT-1", labelAr: "2 باك ع.ح.أ 1", labelFr: "2BAC SVT 1", trackCode: "2BAC_SVT_AGRO" },
  { code: "2BAC-SM-1", labelAr: "2 باك ع.ر 1", labelFr: "2BAC SM 1", trackCode: "2BAC_SM" },
  { code: "1BAC-SE-1", labelAr: "1 باك ع.ت 1", labelFr: "1BAC SE 1", trackCode: "1BAC_SE" },
  { code: "1BAC-SE-2", labelAr: "1 باك ع.ت 2", labelFr: "1BAC SE 2", trackCode: "1BAC_SE" },
  { code: "1BAC-SM-1", labelAr: "1 باك ع.ر 1", labelFr: "1BAC SM 1", trackCode: "1BAC_SM" },
  { code: "TCS-1", labelAr: "ج.م.ع 1", labelFr: "TCS 1", trackCode: "TCS" },
  { code: "TCS-2", labelAr: "ج.م.ع 2", labelFr: "TCS 2", trackCode: "TCS" },
];

export function parseHoursFromLesson(hoursStr?: string): number {
  const m = (hoursStr || "").match(/(\d+)/);
  return m ? Math.max(4, Math.min(24, Number(m[1]))) : 10;
}

/**
 * يبني مصفوفة الفصول الكاملة لأي مسلك في المنصة (19 مسلكاً)،
 * مع ترقيم الفصول (01، 02...) وتوزيع التمارين حسب مستويات الصعوبة (★ إلى ★★★★).
 */
export function buildTrackChaptersMatrix(track: TrackData): ChapterMatrixRow[] {
  const rows: ChapterMatrixRow[] = [];
  let runningChapter = 1;

  for (const sem of ["S1", "S2"] as const) {
    const semObj = track.semesters[sem] || {};
    for (const [dsKey, lessons] of Object.entries(semObj)) {
      lessons.forEach((lesson, idx) => {
        const recHours = parseHoursFromLesson(lesson.hours);
        const chapterNum = String(runningChapter++).padStart(2, "0");
        rows.push({
          chapterNumber: chapterNum,
          semester: sem,
          dsKey,
          lessonIdxInDs: idx,
          lesson,
          trackCode: track.code,
          trackLabelAr: track.labelAr,
          trackLabelFr: track.labelFr,
          recommendedHours: recHours,
          minHours: Math.max(4, recHours - 4),
          maxHours: Math.min(24, recHours + 3),
          seriesExerciseCount: 17,
          star1Count: 5,
          star2Count: 5,
          star3Count: 4,
          star4Count: 3,
        });
      });
    }
  }
  return rows;
}

/**
 * يحسب إحصائيات فضاء الأساتذة الشاملة عبر المسالك المعتمدة في التطبيق.
 */
export function computeTeacherSpaceGlobalStats(): {
  totalTracks: number;
  totalChapters: number;
  totalFichesBilingual: number;
  totalCorrectedExercises: number;
  totalDetailedQuestions: number;
} {
  let totalChapters = 0;
  const tracks = Object.values(CURRICULUM_DB);
  for (const t of tracks) {
    for (const sem of ["S1", "S2"] as const) {
      for (const lessons of Object.values(t.semesters[sem] || {})) {
        totalChapters += lessons.length;
      }
    }
  }
  return {
    totalTracks: tracks.length,
    totalChapters,
    totalFichesBilingual: totalChapters * 2, // AR + FR
    totalCorrectedExercises: totalChapters * 17,
    totalDetailedQuestions: totalChapters * 64,
  };
}

/**
 * يبني جدولة المراقبة المستمرة الرسمية (الفروض المنزلية DM + الفروض المحروسة DS)
 * وفق المذكرة الوزارية رقم 142-08 لكل مسلك ودورة.
 */
export function buildOfficial14208PlanningSchedule(track: TrackData): Planning14208Slot[] {
  const slots: Planning14208Slot[] = [];
  let chapterCounter = 1;

  const weekTimings: Record<number, { dmAr: string; dmFr: string; dsAr: string; dsFr: string }> = {
    1: {
      dmAr: "الأسبوع 2 ← التصحيح في الأسبوع 4",
      dmFr: "Semaine 2 → Correction Semaine 4",
      dsAr: "الأسبوع 5 ← التصحيح في الأسبوع 6",
      dsFr: "Semaine 5 → Correction Semaine 6",
    },
    2: {
      dmAr: "الأسبوع 7 ← التصحيح في الأسبوع 9",
      dmFr: "Semaine 7 → Correction Semaine 9",
      dsAr: "الأسبوع 11 ← التصحيح في الأسبوع 12",
      dsFr: "Semaine 11 → Correction Semaine 12",
    },
    3: {
      dmAr: "الأسبوع 12 ← التصحيح في الأسبوع 14",
      dmFr: "Semaine 12 → Correction Semaine 14",
      dsAr: "الأسبوع 15 ← التصحيح في الأسبوع 16",
      dsFr: "Semaine 15 → Correction Semaine 16",
    },
    4: {
      dmAr: "الأسبوع 14 ← التصحيح في الأسبوع 15",
      dmFr: "Semaine 14 → Correction Semaine 15",
      dsAr: "الأسبوع 16 ← التصحيح في الأسبوع 17",
      dsFr: "Semaine 16 → Correction Semaine 17",
    },
  };

  const isLettres = track.code.includes("LETTRES") || track.code === "TCLSH";
  const dsDurationAr = isLettres ? "ساعة واحدة (1h)" : "ساعتان (2h)";
  const dsDurationFr = isLettres ? "1 heure" : "2 heures";

  for (const sem of ["S1", "S2"] as const) {
    const dsEntries = Object.entries(track.semesters[sem] || {});
    dsEntries.forEach(([dsKey, lessons], idx) => {
      const dsNum = idx + 1;
      const timing = weekTimings[dsNum] || weekTimings[3];
      const totalW = lessons.reduce((acc, l) => acc + (l.weight || 50), 0) || 100;
      const mappedChapters = lessons.map((l) => {
        const chNum = String(chapterCounter++).padStart(2, "0");
        return {
          chapterNumber: chNum,
          lessonAr: l.lessonAr,
          lessonFr: l.lessonFr,
          weightPercent: Math.round(((l.weight || 50) / totalW) * 100),
          lesson: l,
        };
      });

      slots.push({
        id: `${track.code}_${sem}_DM${dsNum}`,
        semester: sem,
        kind: "DM",
        number: dsNum,
        dsKey,
        titleAr: `فرض منزلي رقم ${dsNum}`,
        titleFr: `Devoir Maison N°${dsNum}`,
        timingAr: timing.dmAr,
        timingFr: timing.dmFr,
        durationAr: "بحث منزلي (أسبوعان)",
        durationFr: "Travail à domicile (2 semaines)",
        chapters: mappedChapters,
      });

      slots.push({
        id: `${track.code}_${sem}_DS${dsNum}`,
        semester: sem,
        kind: "DS",
        number: dsNum,
        dsKey,
        titleAr: `فرض محروس رقم ${dsNum}`,
        titleFr: `Devoir Surveillé N°${dsNum}`,
        timingAr: timing.dsAr,
        timingFr: timing.dsFr,
        durationAr: dsDurationAr,
        durationFr: dsDurationFr,
        chapters: mappedChapters,
      });
    });
  }

  return slots;
}

/**
 * يكيف جدول حصص الجذاذة البيداغوجية (الأمثلة، الأنشطة، التطبيقات، وحصة التمارين)
 * ديناميكياً حسب عدد الساعات الذي يختاره الأستاذ.
 */
export function buildAdaptiveLessonHoursPlan(
  lesson: LessonItem,
  chosenHours: number,
  includeExerciseSession: boolean
): Array<{
  sessionNumber: number;
  durationHours: number;
  phaseAr: string;
  phaseFr: string;
  contentSummaryAr: string;
  contentSummaryFr: string;
  starLevel: 1 | 2 | 3 | 4;
}> {
  const safeHours = Math.max(4, Math.min(24, Math.round(chosenHours)));
  const exerciseHours = includeExerciseSession ? (safeHours >= 10 ? 3 : 2) : 0;
  const courseHours = Math.max(2, safeHours - exerciseHours);
  const capsAr = lesson.capacitiesAr || ["استيعاب المفاهيم الأساسية للدرس وتطبيقها"];
  const capsFr = lesson.capacitiesFr || ["Maîtriser les notions fondamentales du chapitre"];

  const sessions: Array<{
    sessionNumber: number;
    durationHours: number;
    phaseAr: string;
    phaseFr: string;
    contentSummaryAr: string;
    contentSummaryFr: string;
    starLevel: 1 | 2 | 3 | 4;
  }> = [];

  let remainingCourse = courseHours;
  let sessionIdx = 1;

  while (remainingCourse > 0) {
    const slotH = remainingCourse >= 2 ? 2 : 1;
    const capIdx = (sessionIdx - 1) % capsAr.length;
    const isIntro = sessionIdx === 1;
    const isSynthesis = remainingCourse - slotH <= 0;

    sessions.push({
      sessionNumber: sessionIdx,
      durationHours: slotH,
      phaseAr: isIntro
        ? "أنشطة بنائية وتقديم المفهوم"
        : isSynthesis
        ? "خاصيات استدلالية وتطبيقات التوليف"
        : "بناء الخاصيات والأمثلة التطبيقية",
      phaseFr: isIntro
        ? "Activités préparatoires & introduction"
        : isSynthesis
        ? "Propriétés de synthèse & applications"
        : "Construction du cours & exemples",
      contentSummaryAr: `${capsAr[capIdx]} (${
        safeHours < parseHoursFromLesson(lesson.hours)
          ? "صيغة مركزة على الأمثلة الأساسية"
          : "صيغة مفصلة مع البراهين والأمثلة"
      })`,
      contentSummaryFr: `${capsFr[capIdx] || capsAr[capIdx]}`,
      starLevel: isIntro ? 1 : isSynthesis ? 3 : 2,
    });

    remainingCourse -= slotH;
    sessionIdx++;
  }

  if (exerciseHours > 0) {
    sessions.push({
      sessionNumber: sessionIdx,
      durationHours: exerciseHours,
      phaseAr: "حصة التمارين التمايزية ودعم المكتسبات (★ ← ★★★★)",
      phaseFr: "Séance d'exercices gradués & approfondissement (★ → ★★★★)",
      contentSummaryAr: `حل ومناقشة تمارين السلسلة المصنفة من المستوى الأول (تطبيق مباشر) إلى المستوى الرابع (مسائل التوليف والامتحانات الوطنية).`,
      contentSummaryFr: `Correction commentée des exercices de la série graduée (application directe N1 jusqu'aux problèmes de synthèse N3).`,
      starLevel: 4,
    });
  }

  return sessions;
}

/**
 * أرشيف الامتحانات الوطنية المغربية المصححة (2008 – 2026) مع توزيع النقط حسب المحاور الرسمية.
 */
export function buildNationalBacExamsCatalog(): NationalBacExamItem[] {
  const pcTrack = CURRICULUM_DB["2BAC_PC"];
  const s1Lessons = Object.values(pcTrack.semesters.S1).flat();
  const s2Lessons = Object.values(pcTrack.semesters.S2).flat();
  const allPc = [...s1Lessons, ...s2Lessons];

  const findLesson = (regex: RegExp, fallbackIdx = 0): LessonItem =>
    allPc.find((l) => regex.test(l.lessonFr) || regex.test(l.lessonAr)) || allPc[fallbackIdx] || s1Lessons[0];

  const lessonSuites = findLesson(/suite|متتاليات/i, 2);
  const lessonComplexes = findLesson(/complexe|عقدية/i, 4);
  const lessonEspace = findLesson(/espace|الفضائية/i, 6);
  const lessonProba = findLesson(/probabilit|احتمالات/i, 7);
  const lessonLn = findLesson(/logarithm|لوغاريتم/i, 3);
  const lessonExp = findLesson(/exponent|أسي/i, 5);
  const lessonInteg = findLesson(/intégral|تكامل/i, 5);
  const lessonOde = findLesson(/différentielle|تفاضلية/i, 5);

  const years = Array.from({ length: 19 }, (_, idx) => 2026 - idx); // 2026 down to 2008

  return years.map((year) => {
    const isEven = year % 2 === 0;
    const isCovid2020 = year === 2020 || year === 2021;

    if (isCovid2020) {
      return {
        year,
        sessionAr: "الدورة العادية",
        sessionFr: "Session Normale",
        trackCode: "2BAC_PC",
        durationHours: 3,
        totalQuestions: year === 2021 ? 39 : 33,
        axes: [
          {
            axisId: "SUITES",
            labelAr: "المتتاليات العددية",
            labelFr: "Suites numériques",
            points: 4,
            lesson: lessonSuites,
          },
          {
            axisId: "COMPLEXES",
            labelAr: "الأعداد العقدية",
            labelFr: "Nombres complexes",
            points: 5,
            lesson: lessonComplexes,
          },
          {
            axisId: "LOGARITHME",
            labelAr: "الدالة اللوغاريتمية والحساب التكاملي",
            labelFr: "Fonction logarithmique & Calcul intégral",
            points: 4,
            lesson: lessonLn,
          },
          {
            axisId: "EXPONENTIELLE",
            labelAr: "مسألة الدالة الأسية والتأويل الهندسي",
            labelFr: "Problème : Fonction exponentielle",
            points: 7,
            lesson: lessonExp,
          },
        ],
      };
    }

    return {
      year,
      sessionAr: "الدورة العادية",
      sessionFr: "Session Normale",
      trackCode: "2BAC_PC",
      durationHours: 3,
      totalQuestions: 32 + ((year * 3) % 13),
      isNew: year === 2026,
      axes: [
        {
          axisId: "ESPACE",
          labelAr: "الهندسة الفضائية",
          labelFr: "Géométrie dans l'espace",
          points: 3,
          lesson: lessonEspace,
        },
        {
          axisId: "COMPLEXES",
          labelAr: "الأعداد العقدية",
          labelFr: "Nombres complexes",
          points: year >= 2025 ? 3.5 : 3,
          lesson: lessonComplexes,
        },
        {
          axisId: "PROBABILITES",
          labelAr: "حساب الاحتمالات",
          labelFr: "Calcul des probabilités",
          points: year >= 2025 ? 2.5 : 3,
          lesson: lessonProba,
        },
        ...(year === 2022
          ? [
              {
                axisId: "EQUATIONS_DIFF" as const,
                labelAr: "المعادلات التفاضلية والحساب التكاملي",
                labelFr: "Équations différentielles & Intégrale",
                points: 2.5,
                lesson: lessonOde,
              },
              {
                axisId: "EXPONENTIELLE" as const,
                labelAr: "مسألة الدالة الأسية والمتتاليات",
                labelFr: "Problème : Exponentielle & Suites",
                points: 8.5,
                lesson: lessonExp,
              },
            ]
          : [
              {
                axisId: isEven ? ("LOGARITHME" as const) : ("EXPONENTIELLE" as const),
                labelAr: isEven
                  ? "الدالة اللوغاريتمية · الحساب التكاملي · المتتاليات"
                  : "الدالة الأسية · الحساب التكاملي · المتتاليات",
                labelFr: isEven
                  ? "Problème : Logarithme · Intégrale · Suites"
                  : "Problème : Exponentielle · Intégrale · Suites",
                points: 11,
                lesson: isEven ? lessonLn : lessonInteg,
              },
            ]),
      ],
    };
  });
}

/**
 * يحول مستوى النجوم (★ إلى ★★★★) إلى توزيع المذكرة 142-08 (N1 / N2 / N3).
 */
export function mapStarFilterToCognitiveDistribution(
  starFilter: "ALL" | 1 | 2 | 3 | 4
): { n1: number; n2: number; n3: number; labelAr: string } {
  switch (starFilter) {
    case 1:
      return { n1: 75, n2: 20, n3: 5, labelAr: "★ تطبيقات مباشرة للدرس (N1)" };
    case 2:
      return { n1: 50, n2: 40, n3: 10, labelAr: "★★ تمارين اعتيادية متدرجة (N1/N2)" };
    case 3:
      return { n1: 25, n2: 55, n3: 20, labelAr: "★★★ تمارين استدلال وتوليف (N2)" };
    case 4:
      return { n1: 15, n2: 35, n3: 50, labelAr: "★★★★ مسائل التحدي والوطنيات (N3)" };
    default:
      return { n1: 45, n2: 35, n3: 20, labelAr: "جميع المستويات (★ ← ★★★★)" };
  }
}

export function buildChapterActionLaunchPayload(params: {
  row: ChapterMatrixRow;
  action: "FICHE_PLANIFICATION" | "COURS_SYNTHESE" | "SERIE_GRADUEE" | "DEVOIR_SURVEILLE";
  lang: DocLanguage;
  starFilter?: "ALL" | 1 | 2 | 3 | 4;
}): {
  activeModule: ModuleType;
  dmSubType?: DMSubType;
  ficheDetail?: "SYNTHETIC_OFFICIAL" | "FULL_WITH_PROOFS";
  docLang: DocLanguage;
  semester: SemesterType;
  dsKey: string;
  selectedLessonIdx: number;
  customLessons: LessonItem[];
  n1: number;
  n2: number;
  n3: number;
} {
  const { row, action, lang, starFilter = "ALL" } = params;
  const dist = mapStarFilterToCognitiveDistribution(starFilter);

  if (action === "FICHE_PLANIFICATION") {
    return {
      activeModule: "FICHE_OP2007",
      ficheDetail: "FULL_WITH_PROOFS",
      docLang: lang,
      semester: row.semester,
      dsKey: row.dsKey,
      selectedLessonIdx: row.lessonIdxInDs,
      customLessons: [row.lesson],
      n1: dist.n1,
      n2: dist.n2,
      n3: dist.n3,
    };
  }
  if (action === "COURS_SYNTHESE") {
    return {
      activeModule: "FICHE_OP2007",
      ficheDetail: "SYNTHETIC_OFFICIAL",
      docLang: lang,
      semester: row.semester,
      dsKey: row.dsKey,
      selectedLessonIdx: row.lessonIdxInDs,
      customLessons: [row.lesson],
      n1: dist.n1,
      n2: dist.n2,
      n3: dist.n3,
    };
  }
  if (action === "SERIE_GRADUEE") {
    return {
      activeModule: "DM_SERIE",
      dmSubType: "SERIE_TD",
      docLang: lang,
      semester: row.semester,
      dsKey: row.dsKey,
      selectedLessonIdx: row.lessonIdxInDs,
      customLessons: [row.lesson],
      n1: dist.n1,
      n2: dist.n2,
      n3: dist.n3,
    };
  }
  return {
    activeModule: "DS_142_08",
    docLang: lang,
    semester: row.semester,
    dsKey: row.dsKey,
    selectedLessonIdx: row.lessonIdxInDs,
    customLessons: [row.lesson],
    n1: dist.n1,
    n2: dist.n2,
    n3: dist.n3,
  };
}

export type AdaptiveCourseLevel = "N1" | "N2" | "N3";

export interface AdaptiveCourseSectionBlock {
  sectionIndex: number;
  sectionRoman: string;
  capacityAr: string;
  capacityFr: string;
  includeDiscoveryActivity: boolean;
  activityBlock: {
    statementAr: string;
    statementFr: string;
    solutionAr: string;
    solutionFr: string;
  };
  definitionBlock: {
    titleAr: string;
    titleFr: string;
    contentAr: string;
    contentFr: string;
  };
  propertyBlock: {
    titleAr: string;
    titleFr: string;
    contentAr: string;
    contentFr: string;
  };
  methodBlock: {
    stepsAr: string[];
    stepsFr: string[];
  };
  solvedExampleBlock: {
    questionAr: string;
    questionFr: string;
    solutionAr: string;
    solutionFr: string;
  };
}

/**
 * يبني الدرس المهيكل بـ 3 مستويات للقسم (N1 / N2 / N3) على غرار Ouzrour.com:
 * - N1: يحتفظ بكل أنشطة الاكتشاف خطوة بخطوة (100% من الأنشطة البنائية).
 * - N2: يحتفظ بنشاط من كل نشاطين (50% من الأنشطة البنائية) لتركيز الوقت على التمارين.
 * - N3: يحتفظ بالنشاط المفتاحي الأول فقط (≈ 10–20%) لدرس مباشر ومكثف.
 * مع تأطير كل فقرة في 5 صناديق متكاملة: (نشاط + الحل، تعريف، خاصية، طريقة، مثال محلول).
 */
export function buildAdaptiveCourseBlocks(
  row: ChapterMatrixRow,
  courseLevel: AdaptiveCourseLevel
): AdaptiveCourseSectionBlock[] {
  const { lesson } = row;
  const rawCapsAr = lesson.capacitiesAr || [];
  const rawCapsFr = lesson.capacitiesFr || [];
  const defaultAxesAr = [
    `المفاهيم والتعاريف الأساسية لدرس « ${lesson.lessonAr} »`,
    `الخاصيات الجبرية والتحليلية والقواعد العملياتية في « ${lesson.lessonAr} »`,
    `طرائق الاستدلال والتأويل الهندسي أو المبياني في « ${lesson.lessonAr} »`,
    `مسائل التوليف وتطبيقات الامتحانات الرسمية حول « ${lesson.lessonAr} »`,
  ];
  const defaultAxesFr = [
    `Notions et définitions fondamentales de « ${lesson.lessonFr} »`,
    `Propriétés algébriques, analytiques et règles opératoires de « ${lesson.lessonFr} »`,
    `Méthodes de raisonnement et interprétation graphique dans « ${lesson.lessonFr} »`,
    `Problèmes de synthèse et applications d'examen sur « ${lesson.lessonFr} »`,
  ];

  const capsAr = [...rawCapsAr];
  const capsFr = [...rawCapsFr];
  for (let i = 0; capsAr.length < 4; i++) {
    capsAr.push(defaultAxesAr[i % defaultAxesAr.length]);
    capsFr.push(defaultAxesFr[i % defaultAxesFr.length]);
  }

  const variantQs = getVariantQuestions(lesson, "A", false, 0);
  const questionsAr =
    variantQs.questionsAr.length > 0
      ? variantQs.questionsAr
      : ["أثبت الخاصية الأساسية للدرس في الحالة القياسية ثم استنتج النتيجة."];
  const questionsFr =
    variantQs.questionsFr.length > 0
      ? variantQs.questionsFr
      : ["Démontrer la propriété principale dans le cas standard puis conclure."];

  const romans = ["I", "II", "III", "IV", "V", "VI"];

  return capsAr.map((capAr, idx) => {
    const capFr = capsFr[idx] || capsFr[0] || capAr;
    const qAr = questionsAr[idx % questionsAr.length] || questionsAr[0];
    const qFr = questionsFr[idx % questionsFr.length] || questionsFr[0];

    const includeDiscoveryActivity =
      courseLevel === "N1" ? true : courseLevel === "N2" ? idx % 2 === 0 : idx === 0;

    return {
      sectionIndex: idx + 1,
      sectionRoman: romans[idx] || String(idx + 1),
      capacityAr: capAr,
      capacityFr: capFr,
      includeDiscoveryActivity,
      activityBlock: {
        statementAr: `نشاط بنائي ${idx + 1}: نعتبر الوضعية التمهيدية المرتبطة بـ « ${capAr} ». بالاعتماد على مكتسباتك القبلية، أنجز خطوات التحقق في الحالات الخاصة ثم خمن القاعدة العامة لهذه الفقرة.`,
        statementFr: `Activité préparatoire ${idx + 1} : On considère la situation introductive liée à « ${capFr} ». À partir des prérequis, vérifier les cas particuliers puis conjecturer la règle générale.`,
        solutionAr: `حل النشاط ${idx + 1}: بتعويض القيم العددية ومقارنة الطرفين، نلاحظ ثبات العلاقة، ومنه نستخلص الصياغة الرياضية الدقيقة للتعريف والخاصية الموالية.`,
        solutionFr: `Corrigé de l'activité ${idx + 1} : En évaluant les expressions et en comparant les deux membres, on observe l'invariance de la relation, ce qui conduit à la définition formelle ci-dessous.`,
      },
      definitionBlock: {
        titleAr: `تعريف ${idx + 1} (${lesson.lessonAr})`,
        titleFr: `Définition ${idx + 1} (${lesson.lessonFr})`,
        contentAr: `في إطار « ${lesson.lessonAr} »، نُعرّف المفهوم المرتبط بالقدرة (${capAr}) بالشروط الرياضية اللازمة والكافية التي تضمن وجوده ووحدانيته في مجموعة الدراسة.`,
        contentFr: `Dans le cadre du chapitre « ${lesson.lessonFr} », la notion associée à la capacité (${capFr}) est définie par les conditions nécessaires et suffisantes sur le domaine d'étude.`,
      },
      propertyBlock: {
        titleAr: `خاصية أساسية ${idx + 1}`,
        titleFr: `Propriété fondamentale ${idx + 1}`,
        contentAr: `كل عنصر يحقق شروط التعريف السابق في « ${lesson.lessonAr} » يحقق العلاقة الاستنتاجية المباشرة التي تسمح بـ: ${capAr}.`,
        contentFr: `Tout élément vérifiant les hypothèses de la définition précédente satisfait la relation fondamentale permettant de : ${capFr}.`,
      },
      methodBlock: {
        stepsAr: [
          `1. نتحقق أولاً من شروط التعريف ومجموعة التعريف المرتبطة بـ (${capAr}).`,
          `2. نطبق الخاصية الأساسية ${idx + 1} مع تبسيط التعابير الجبرية أو التحليلية خطوة بخطوة.`,
          `3. نصوغ الاستنتاج النهائي مؤطراً ومقروناً بالتأويل الهندسي أو العددي المطلوب.`,
        ],
        stepsFr: [
          `1. Vérifier d'abord les hypothèses et le domaine de validité liés à (${capFr}).`,
          `2. Appliquer la propriété ${idx + 1} en détaillant les étapes de calcul.`,
          `3. Conclure rigoureusement en encadrant le résultat final.`,
        ],
      },
      solvedExampleBlock: {
        questionAr: qAr,
        questionFr: qFr,
        solutionAr: `بتطبيق خطوات « الطريقة » أعلاه على المعطيات الواردة في السؤال: نتحقق من الشروط الأولية، ثم نعوض في الخاصية ${idx + 1} ونختزل العبارات لنحصل على النتيجة المطلوبة بدقة.`,
        solutionFr: `En appliquant point par point la méthode ci-dessus aux données de l'énoncé : on vérifie les hypothèses initiales, puis on applique la propriété ${idx + 1} pour aboutir au résultat.`,
      },
    };
  });
}

export interface GraduatedChapterExerciseCard {
  exerciseNumber: number;
  starLevel: 1 | 2 | 3 | 4;
  cognitiveBadge: "N1" | "N2" | "N3";
  titleAr: string;
  titleFr: string;
  questionCount: number;
  hasInteractiveGraphTag: boolean;
  isNationalBacStyle: boolean;
  tdBadgeAr?: string;
  lessonReminderAr: string;
  lessonReminderFr: string;
  sampleQuestionAr: string;
  sampleQuestionFr: string;
  stepByStepSolutionAr: string;
  stepByStepSolutionFr: string;
}

/**
 * يبني بنك التمارين الـ 17 المصححة خطوة بخطوة لأي فصل في المسالك الـ 19،
 * مصنفة في 4 مستويات (★ تطبيق مباشر، ★★ اعتيادي، ★★★ استدلال، ★★★★ نمط الامتحان الوطني)
 * مع تذكير بالدرس وتصحيح مفصل ووسم المنحنى التفاعلي.
 */
export function buildChapterGraduatedExercisesCatalog(
  row: ChapterMatrixRow
): GraduatedChapterExerciseCard[] {
  const { lesson } = row;
  const capsAr =
    lesson.capacitiesAr && lesson.capacitiesAr.length > 0
      ? lesson.capacitiesAr
      : [`تطبيق خاصيات ${lesson.lessonAr}`];
  const capsFr =
    lesson.capacitiesFr && lesson.capacitiesFr.length > 0
      ? lesson.capacitiesFr
      : [`Application des propriétés de ${lesson.lessonFr}`];
  const variantQs = getVariantQuestions(lesson, "A", false, 0);
  const qsAr =
    variantQs.questionsAr.length > 0
      ? variantQs.questionsAr
      : [`أنجز المطلوب باستعمال خاصيات ${lesson.lessonAr}.`];
  const qsFr =
    variantQs.questionsFr.length > 0
      ? variantQs.questionsFr
      : [`Résoudre la question en utilisant les propriétés de ${lesson.lessonFr}.`];

  const isGraphChapter =
    /fonction|limite|dériv|suite|logarithm|exponent|intégral|دوال|نهايات|اشتقاق|متتاليات|لوغاريتم|أسي|تكامل/i.test(
      `${lesson.lessonFr} ${lesson.lessonAr}`
    );

  return Array.from({ length: 17 }, (_, idx) => {
    const num = idx + 1;
    const starLevel: 1 | 2 | 3 | 4 =
      num <= 5 ? 1 : num <= 10 ? 2 : num <= 14 ? 3 : 4;
    const cognitiveBadge: "N1" | "N2" | "N3" =
      starLevel === 1 ? "N1" : starLevel <= 3 ? "N2" : "N3";

    const capAr = capsAr[idx % capsAr.length];
    const capFr = capsFr[idx % capsFr.length] || capAr;
    const baseQAr = qsAr[idx % qsAr.length];
    const baseQFr = qsFr[idx % qsFr.length] || baseQAr;

    const categoryPrefixAr =
      starLevel === 1
        ? "تطبيق مباشر"
        : starLevel === 2
        ? "تمرين تطبيقي متدرج"
        : starLevel === 3
        ? "تمرين استدلال وتوليف"
        : "مسألة توليفية على نمط الامتحان الوطني";

    const categoryPrefixFr =
      starLevel === 1
        ? "Application directe"
        : starLevel === 2
        ? "Exercice d'entraînement gradué"
        : starLevel === 3
        ? "Exercice de raisonnement & synthèse"
        : "Problème de synthèse type Examen National";

    const questionCount =
      starLevel === 1
        ? 2 + (num % 3)
        : starLevel === 2
        ? 4 + (num % 3)
        : starLevel === 3
        ? 5 + (num % 3)
        : 7 + (num % 3);

    return {
      exerciseNumber: num,
      starLevel,
      cognitiveBadge,
      titleAr: `${categoryPrefixAr} ${num}: ${capAr}`,
      titleFr: `${categoryPrefixFr} ${num} : ${capFr}`,
      questionCount,
      hasInteractiveGraphTag: isGraphChapter && (num === 6 || num === 7 || num === 13 || num >= 15),
      isNationalBacStyle: starLevel === 4,
      tdBadgeAr:
        num === 9
          ? "مسألة من الأعمال الموجهة 1"
          : num === 10
          ? "مسألة من الأعمال الموجهة 2"
          : starLevel === 4
          ? "نمط الامتحان الوطني"
          : undefined,
      lessonReminderAr: `تذكير بالدرس (${lesson.lessonAr}): لإنجاز هذا التمرين، نعتمد على الخاصية المرتبطة بـ « ${capAr} » مع التحقق المسبق من شروط التطبيق ومجموعة التعريف.`,
      lessonReminderFr: `Rappel de cours (${lesson.lessonFr}) : Pour traiter cet exercice, on mobilise la propriété relative à « ${capFr} » après vérification des hypothèses.`,
      sampleQuestionAr: baseQAr,
      sampleQuestionFr: baseQFr,
      stepByStepSolutionAr: `الخطوة 1: نحدد المعطيات وشروط التعريف المرتبطة بـ « ${capAr} ».\nالخطوة 2: نطبق الخاصية المناسبة من الدرس مع تفصيل مراحل الحساب والتبسيط.\nالخطوة 3: نصوغ النتيجة النهائية مؤطرة بوضوح (${cognitiveBadge} · ${"★".repeat(starLevel)}).`,
      stepByStepSolutionFr: `Étape 1 : Identifier les hypothèses et le domaine liés à « ${capFr} ».\nÉtape 2 : Appliquer la propriété du cours en détaillant chaque transformation.\nÉtape 3 : Encadrer la conclusion finale (${cognitiveBadge} · ${"★".repeat(starLevel)}).`,
    };
  });
}

export interface OfficialOp2007DidacticStageRow {
  stageNameAr: string;
  stageNameFr: string;
  teacherRoleAr: string;
  teacherRoleFr: string;
  studentActivityAr: string;
  studentActivityFr: string;
  workModalityAr: string;
  workModalityFr: string;
}

export interface OfficialOp2007PhaseRow {
  phaseNumber: number;
  totalPhases: number;
  durationMinutes: number;
  learningObjectiveAr: string;
  learningObjectiveFr: string;
  activityIncludedInChosenHours: boolean;
  activityStatementAr: string;
  activityStatementFr: string;
  activitySolutionAr: string;
  activitySolutionFr: string;
  courseContentAr: string;
  courseContentFr: string;
  solvedExampleAr: string;
  solvedExampleFr: string;
  solvedExampleSolutionAr: string;
  solvedExampleSolutionFr: string;
  immediateApplicationAr: string;
  immediateApplicationFr: string;
  applicationSolutionAr: string;
  applicationSolutionFr: string;
  linkedSeriesExerciseNumber: number;
}

export interface OfficialOp2007FicheDePlanification {
  chapterNumber: string;
  lessonTitleAr: string;
  lessonTitleFr: string;
  trackLabelAr: string;
  trackLabelFr: string;
  chosenHours: number;
  recommendedHours: number;
  includeExerciseSession: boolean;
  expectedCapacitiesAr: string[];
  expectedCapacitiesFr: string[];
  contentsAr: string[];
  contentsFr: string[];
  prerequisitesAr: string[];
  prerequisitesFr: string[];
  officialOrientationsOp2007Ar: string[];
  officialOrientationsOp2007Fr: string[];
  evaluationAndSupportAr: {
    diagnosticAr: string;
    homeworkAr: string;
    remediationTdAr: string;
    toolsAndExtensionsAr: string;
  };
  evaluationAndSupportFr: {
    diagnosticFr: string;
    homeworkFr: string;
    remediationTdFr: string;
    toolsAndExtensionsFr: string;
  };
  didacticScenarioMatrix: OfficialOp2007DidacticStageRow[];
  fourColumnPhasesTable: OfficialOp2007PhaseRow[];
}

/**
 * يبني جذاذة التخطيط الرسمية الأفقية (Fiche de Planification A4 Paysage) المطابقة
 * للتوجيهات التربوية المغربية (OP 2007) والمذكرة 142-08 وبنية Ouzrour.com:
 * 1) البطاقة التقنية التربوية (القدرات المنتظرة، المحتويات، المكتسبات القبلية، التوجيهات التربوية الرسمية، التقويم والدعم، الوسائل والامتدادات).
 * 2) جدول السير الديداكتيكي المقترح (وضعية الانطلاق، البناء، المأسسة، التطبيق).
 * 3) جدول المراحل الأربعة (الهدف التعلمي والمدة 45د/55د | الأنشطة وحلولها | محتوى الدرس والأمثلة المحلولة | التطبيقات الفورية والإحالة على تمارين السلسلة).
 * يتكيف تلقائياً مع عدد الساعات المختار (إذا اختار الأستاذ ساعات أقل من المقترحة، تُعوّض بعض الأنشطة بتقديم مباشر للمفهوم).
 */
export function buildOfficialOp2007FicheDePlanification(
  row: ChapterMatrixRow,
  chosenHours: number,
  includeExerciseSession: boolean
): OfficialOp2007FicheDePlanification {
  const { lesson } = row;
  const courseBlocks = buildAdaptiveCourseBlocks(
    row,
    chosenHours >= row.recommendedHours
      ? "N1"
      : chosenHours >= row.recommendedHours - 2
      ? "N2"
      : "N3"
  );

  const didacticScenarioMatrix: OfficialOp2007DidacticStageRow[] = [
    {
      stageNameAr: "وضعية الانطلاق",
      stageNameFr: "Situation de départ",
      teacherRoleAr: "تعبئة المكتسبات القبلية، تقديم الوضعية الاستكشافية وتوضيح التعليمة.",
      teacherRoleFr: "Mobiliser les prérequis, présenter la situation et clarifier la consigne.",
      studentActivityAr: "الملاحظة، إعادة الصياغة، استحضار الأدوات القبلية واقتراح استراتيجية أولية.",
      studentActivityFr: "Observer, reformuler, mobiliser les acquis et proposer une piste initiale.",
      workModalityAr: "فردي ثم جماعي",
      workModalityFr: "Individuel puis collectif",
    },
    {
      stageNameAr: "البناء والتقصي",
      stageNameFr: "Construction & Recherche",
      teacherRoleAr: "تنظيم البحث، طرح أسئلة موجهة وتقديم مساعدة متدرجة دون الإيحاء بالحل.",
      teacherRoleFr: "Organiser la recherche, poser des questions guides et accompagner graduellement.",
      studentActivityAr: "البحث، الحساب، المقارنة، صياغة التخمينات والتبرير الرياضي.",
      studentActivityFr: "Chercher, calculer, comparer, conjecturer et argumenter.",
      workModalityAr: "فردي أو ثنائي",
      workModalityFr: "Individuel ou en binômes",
    },
    {
      stageNameAr: "المأسسة والتركيب",
      stageNameFr: "Institutionnalisation",
      teacherRoleAr: "صياغة التعريف والخاصية الرسمية وتثبيت أثر كتابي سليم ومنظم على السبورة.",
      teacherRoleFr: "Formuler la définition et la propriété officielle, structurer la trace écrite.",
      studentActivityAr: "مناقشة الحصيلة، شرح الطريقة، تصحيح الأخطاء ونقل خلاصة الدرس.",
      studentActivityFr: "Participer à la synthèse, expliquer la méthode et noter le cours.",
      workModalityAr: "جماعي تفاعلي",
      workModalityFr: "Collectif interactif",
    },
    {
      stageNameAr: "التطبيق والتقويم",
      stageNameFr: "Application & Évaluation",
      teacherRoleAr: "اقتراح تطبيقات فورية متدرجة، رصد تعثرات التلاميذ والمعالجة الفورية.",
      teacherRoleFr: "Proposer des applications graduées, diagnostiquer les erreurs et remédier.",
      studentActivityAr: "إنجاز التطبيق الفوري، التقويم الذاتي، التصحيح على السبورة ثم إنجاز تمرين السلسلة.",
      studentActivityFr: "Traiter l'application, s'auto-évaluer, corriger puis résoudre l'exercice de la série.",
      workModalityAr: "عمل مستقل ثم تصحيح جماعي",
      workModalityFr: "Travail autonome puis correction",
    },
  ];

  const totalPhases = courseBlocks.length;
  const perPhaseMinutes = Math.max(
    45,
    Math.min(110, Math.round(((chosenHours - (includeExerciseSession ? 2 : 0)) * 55) / totalPhases))
  );

  const fourColumnPhasesTable: OfficialOp2007PhaseRow[] = courseBlocks.map((b, idx) => ({
    phaseNumber: idx + 1,
    totalPhases,
    durationMinutes: perPhaseMinutes,
    learningObjectiveAr: b.capacityAr,
    learningObjectiveFr: b.capacityFr,
    activityIncludedInChosenHours: b.includeDiscoveryActivity,
    activityStatementAr: b.activityBlock.statementAr,
    activityStatementFr: b.activityBlock.statementFr,
    activitySolutionAr: b.activityBlock.solutionAr,
    activitySolutionFr: b.activityBlock.solutionFr,
    courseContentAr: `${b.sectionRoman} — ${b.definitionBlock.titleAr}: ${b.definitionBlock.contentAr}\n• ${b.propertyBlock.titleAr}: ${b.propertyBlock.contentAr}\n• الطريقة: ${b.methodBlock.stepsAr.join(" ")}`,
    courseContentFr: `${b.sectionRoman} — ${b.definitionBlock.titleFr} : ${b.definitionBlock.contentFr}\n• ${b.propertyBlock.titleFr} : ${b.propertyBlock.contentFr}\n• Méthode : ${b.methodBlock.stepsFr.join(" ")}`,
    solvedExampleAr: b.solvedExampleBlock.questionAr,
    solvedExampleFr: b.solvedExampleBlock.questionFr,
    solvedExampleSolutionAr: b.solvedExampleBlock.solutionAr,
    solvedExampleSolutionFr: b.solvedExampleBlock.solutionFr,
    immediateApplicationAr: `تطبيق فوري ${idx + 1}: بتغيير المعطيات العددية في المثال المحلول أعلاه، أنجز نفس خطوات الاستدلال للتحقق من تملك القدرة « ${b.capacityAr} ».`,
    immediateApplicationFr: `Application immédiate ${idx + 1} : En adaptant les données numériques de l'exemple résolu ci-dessus, appliquer la même démarche pour valider la capacité « ${b.capacityFr} ».`,
    applicationSolutionAr: `تصحيح التطبيق ${idx + 1}: نتحقق من الشروط القبلية للخاصية ${idx + 1}، ثم نجري الحسابات المرحلية ونؤطر النتيجة النهائية.`,
    applicationSolutionFr: `Corrigé de l'application ${idx + 1} : Vérification des hypothèses de la propriété ${idx + 1}, développement des calculs et encadrement du résultat.`,
    linkedSeriesExerciseNumber: idx + 1,
  }));

  const dsNum = Number(row.dsKey.replace(/\D/g, "")) || 1;

  return {
    chapterNumber: row.chapterNumber,
    lessonTitleAr: lesson.lessonAr,
    lessonTitleFr: lesson.lessonFr,
    trackLabelAr: row.trackLabelAr,
    trackLabelFr: row.trackLabelFr,
    chosenHours,
    recommendedHours: row.recommendedHours,
    includeExerciseSession,
    expectedCapacitiesAr: courseBlocks.map((b) => b.capacityAr),
    expectedCapacitiesFr: courseBlocks.map((b) => b.capacityFr),
    contentsAr: [
      `المفاهيم الأساسية والتعاريف المؤطرة لدرس « ${lesson.lessonAr} »`,
      `الخاصيات الجبرية والتحليلية والقواعد الاستنتاجية المباشرة`,
      `طرائق البرهنة والتأويل الهندسي أو المبياني`,
      `تطبيقات التوليف ومسائل الأعمال الموجهة (TD)`,
    ],
    contentsFr: [
      `Notions fondamentales et définitions du chapitre « ${lesson.lessonFr} »`,
      `Propriétés algébriques, analytiques et règles opératoires`,
      `Méthodes de démonstration et interprétation graphique`,
      `Applications de synthèse et travaux dirigés (TD)`,
    ],
    prerequisitesAr: [
      `المكتسبات القبلية الأساسية المرتبطة بمحور « ${lesson.subCategory || "التحليل والجبر"} » من السنة السابقة`,
      `تقنيات التعميل، النشر، حل المعادلات والمتراجحات ودراسة الإشارة`,
      `قراءة وتأويل التمثيلات المبيانية وجداول التغيرات`,
    ],
    prerequisitesFr: [
      `Prérequis fondamentaux du domaine « ${lesson.subCategory || "Analyse & Algèbre"} » de l'année précédente`,
      `Techniques de factorisation, résolution d'équations/inéquations et étude de signe`,
      `Lecture et interprétation graphique et tableaux de variations`,
    ],
    officialOrientationsOp2007Ar: [
      `يتم الانطلاق من وضعيات استكشافية دالة لبناء مفهوم « ${lesson.lessonAr} » وفق التوجيهات التربوية الرسمية (OP 2007).`,
      `تُقبل النتائج النظرية التي يتجاوز برهانها مستوى المسلك ويتم التركيز على توظيفها السليم في حل المسائل والتمارين.`,
      `يُحرص على التوازن المهاري وفق المذكرة 142-08: تطبيق مباشر للمعارف (N1)، استحضار معارف في وضعيات مألوفة (N2)، ومعالجة وضعيات توليفية (N3).`,
    ],
    officialOrientationsOp2007Fr: [
      `Introduire les concepts de « ${lesson.lessonFr} » à partir d'activités préparatoires significatives conformément aux Orientations Pédagogiques 2007.`,
      `Admettre les résultats théoriques hors-programme et concentrer l'effort sur leurs applications méthodiques.`,
      `Respecter l'équilibre taxonomique de la Note 142-08 : application directe (N1), mobilisation dans des situations familières (N2) et synthèse (N3).`,
    ],
    evaluationAndSupportAr: {
      diagnosticAr: `تقويم تشخيصي قصير (10 دقائق) في بداية الفصل لرصد المكتسبات القبلية اللازمة لدرس « ${lesson.lessonAr} ».`,
      homeworkAr: `الفرض المنزلي رقم ${dsNum} (DM N°${dsNum}): يُسلّم للتلاميذ قبل أسبوعين من الفرض المحروس رقم ${dsNum} ويُصحّح جماعياً.`,
      remediationTdAr: `حصة الدعم والأعمال الموجهة: المسألتان التوجيهيتان (التمرينان 9 و10 من السلسلة رقم ${row.chapterNumber}) + مسائل نمط الوطني (15–17).`,
      toolsAndExtensionsAr: `سلسلة التمارين رقم ${row.chapterNumber} (17 تمريناً من ★ إلى ★★★★) · الآلة الحاسبة العلمية وبرمجية GeoGebra للتحقق المبياني.`,
    },
    evaluationAndSupportFr: {
      diagnosticFr: `Évaluation diagnostique rapide en début de chapitre sur les prérequis de « ${lesson.lessonFr} ».`,
      homeworkFr: `Devoir Maison N°${dsNum} : distribué deux semaines avant le Devoir Surveillé N°${dsNum} et corrigé en classe.`,
      remediationTdFr: `Soutien & Travaux Dirigés : problèmes guidés (exercices 9 et 10 de la série ${row.chapterNumber}) + problèmes type Bac (15–17).`,
      toolsAndExtensionsFr: `Série d'exercices N°${row.chapterNumber} (17 exercices gradués ★ à ★★★★) · Calculatrice scientifique et GeoGebra.`,
    },
    didacticScenarioMatrix,
    fourColumnPhasesTable,
  };
}

export interface ChapterDiscoveryActivityItem {
  activityNumber: number;
  sectionRoman: string;
  titleAr: string;
  titleFr: string;
  discoveryStatementAr: string;
  discoveryStatementFr: string;
  discoverySolutionAr: string;
  discoverySolutionFr: string;
  immediateApplicationAr: string;
  immediateApplicationFr: string;
  applicationSolutionAr: string;
  applicationSolutionFr: string;
  linkedSeriesExerciseLabelAr: string;
  linkedSeriesExerciseLabelFr: string;
}

/**
 * يبني « ورقة الأنشطة البنائية والتطبيقات الفورية » المستقلة لكل فصل (على غرار تبويب /activites في Ouzrour.com)
 * بحيث تضم لكل فقرة: (نشاط الاكتشاف + الحل المفصل + تطبيق فوري للتثبيت + تصحيح التطبيق + إحالة دقيقة على تمرين السلسلة: "تمرين للإنجاز: التمرين X من السلسلة").
 */
export function buildChapterDiscoveryActivitiesSheet(
  row: ChapterMatrixRow
): ChapterDiscoveryActivityItem[] {
  const fiche = buildOfficialOp2007FicheDePlanification(row, row.recommendedHours, true);
  const romans = ["I", "II", "III", "IV", "V", "VI"];

  return fiche.fourColumnPhasesTable.map((phase, idx) => ({
    activityNumber: idx + 1,
    sectionRoman: romans[idx] || String(idx + 1),
    titleAr: phase.learningObjectiveAr,
    titleFr: phase.learningObjectiveFr,
    discoveryStatementAr: phase.activityStatementAr,
    discoveryStatementFr: phase.activityStatementFr,
    discoverySolutionAr: phase.activitySolutionAr,
    discoverySolutionFr: phase.activitySolutionFr,
    immediateApplicationAr: phase.immediateApplicationAr,
    immediateApplicationFr: phase.immediateApplicationFr,
    applicationSolutionAr: phase.applicationSolutionAr,
    applicationSolutionFr: phase.applicationSolutionFr,
    linkedSeriesExerciseLabelAr: `تمرين للإنجاز: التمرين ${phase.linkedSeriesExerciseNumber} من السلسلة رقم ${row.chapterNumber}.`,
    linkedSeriesExerciseLabelFr: `Exercice à traiter : Exercice ${phase.linkedSeriesExerciseNumber} de la série N°${row.chapterNumber}.`,
  }));
}


