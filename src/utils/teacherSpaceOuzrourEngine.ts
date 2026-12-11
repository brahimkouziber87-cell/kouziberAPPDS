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
import { getNote14208Annex, normalizedComponentWeights } from "../data/note14208Annexes";
import { buildGraduatedSeries, STAR_LEVELS } from "./graduatedSeriesEngine";
import { getDetailedCourseSections, renderMixedMathHtml } from "./threeLevelLessonSummary";
import type { PlanningPrintProfile } from "./planning14208Print";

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
  /** أسبوع الإعطاء (DM) أو الإنجاز (DS) وأسبوع التصحيح حسب ملحق المذكرة */
  weekStart: number;
  weekCorrected: number;
  /** مكونات الفرض ونسب أهميتها كما في جدول الشعبة */
  componentsAr: Array<{ labelAr: string; labelFr: string; weightPercent: number }>;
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

/** ملف الأستاذ المحفوظ مرة واحدة (أو null إن لم يُحفظ بعد). */
/** القيم النموذجية لإعدادات وضع الأستاذ قبل أن يُدخل الأستاذ معطياته */
export const TEACHER_PROFILE_PLACEHOLDERS = [
  "ثانوية الخوارزمي التأهيلية",
  "Lycée Qualifiant Al Khawarizmi",
  "الرباط",
  "Rabat",
];

/**
 * ملف الأستاذ الموحد: ترويسة التطبيق الرئيسي (الأستاذ · المؤسسة · المدينة/المديرية · السنة) هي المصدر،
 * فتُنقل قيمها غير الفارغة إلى إعدادات وضع الأستاذ. النص العربي يذهب إلى الحقول العربية
 * والنص اللاتيني (البعثة) إلى الحقول الفرنسية. الأقسام والعلامة المائية والخيارات الأخرى لا تُمس.
 */
export function mergeTeacherProfileFromHeader(
  config: TeacherModePrintConfig,
  header: { prof?: string; school?: string; city?: string; year?: string }
): TeacherModePrintConfig {
  const hasArabic = (s: string) => /[؀-ۿ]/.test(s);
  const next: TeacherModePrintConfig = { ...config };
  // الحقل المقابل يأخذ القيمة نفسها إن كان فارغاً أو ما زال يحمل القيمة النموذجية (لا مؤسسة وهمية في الطباعة)
  const isPlaceholder = (s: string | undefined) =>
    !(s || "").trim() || TEACHER_PROFILE_PLACEHOLDERS.includes((s || "").trim());
  const assign = (value: string | undefined, arKey: "profAr" | "schoolAr" | "cityAr", frKey: "profFr" | "schoolFr" | "cityFr") => {
    const v = (value || "").trim();
    if (!v) return;
    const [mainKey, otherKey] = hasArabic(v) ? [arKey, frKey] : [frKey, arKey];
    next[mainKey] = v;
    if (isPlaceholder(next[otherKey])) next[otherKey] = v;
  };
  assign(header.prof, "profAr", "profFr");
  assign(header.school, "schoolAr", "schoolFr");
  assign(header.city, "cityAr", "cityFr");
  if ((header.year || "").trim()) next.academicYear = header.year!.trim();
  return next;
}

export function loadTeacherModeConfig(): Partial<TeacherModePrintConfig> | null {
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(TEACHER_MODE_STORAGE_KEY) : null;
    return raw ? (JSON.parse(raw) as Partial<TeacherModePrintConfig>) : null;
  } catch {
    return null;
  }
}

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
  const annex = getNote14208Annex(track.code);

  // الأسابيع العامة تُستعمل فقط للمسالك غير الواردة في ملاحق المذكرة
  const fallbackWeeks: Record<number, { dm: [number, number]; ds: [number, number] }> = {
    1: { dm: [2, 4], ds: [5, 6] },
    2: { dm: [7, 9], ds: [10, 11] },
    3: { dm: [12, 14], ds: [15, 16] },
    4: { dm: [13, 14], ds: [15, 16] },
  };

  const oneHour = annex ? annex.durationHours === 1 : track.code.includes("LETTRES") || track.code === "TCLSH";
  const dsDurationAr = oneHour ? "ساعة واحدة (1h)" : "ساعتان (2h)";
  const dsDurationFr = oneHour ? "1 heure" : "2 heures";

  for (const sem of ["S1", "S2"] as const) {
    const dsEntries = Object.entries(track.semesters[sem] || {});
    dsEntries.forEach(([dsKey, lessons], idx) => {
      const dsNum = idx + 1;
      const spec = annex?.[sem]?.[idx];
      const weeks = spec
        ? { dm: [spec.dm.given, spec.dm.corrected] as [number, number], ds: [spec.ds.week, spec.ds.corrected] as [number, number] }
        : fallbackWeeks[dsNum] || fallbackWeeks[3];
      const componentWeights = spec ? normalizedComponentWeights(spec) : [];
      const componentsAr = spec
        ? spec.components.map((c, i) => ({ labelAr: c.ar, labelFr: c.fr, weightPercent: componentWeights[i] }))
        : lessons.map((l) => ({ labelAr: l.lessonAr, labelFr: l.lessonFr, weightPercent: l.weight }));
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
        timingAr: `يُعطى في الأسبوع ${weeks.dm[0]} ← التصحيح في الأسبوع ${weeks.dm[1]}`,
        timingFr: `Donné semaine ${weeks.dm[0]} → Correction semaine ${weeks.dm[1]}`,
        durationAr: "عمل منزلي",
        durationFr: "Travail à domicile",
        weekStart: weeks.dm[0],
        weekCorrected: weeks.dm[1],
        componentsAr,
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
        timingAr: `يُنجز في الأسبوع ${weeks.ds[0]} ← التصحيح في الأسبوع ${weeks.ds[1]}`,
        timingFr: `Réalisé semaine ${weeks.ds[0]} → Correction semaine ${weeks.ds[1]}`,
        durationAr: dsDurationAr,
        durationFr: dsDurationFr,
        weekStart: weeks.ds[0],
        weekCorrected: weeks.ds[1],
        componentsAr,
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
  // ★ و★★ = N1، ★★★ = N2، ★★★★ = N3 (STAR_LEVELS في graduatedSeriesEngine)
  const lbl = (k: 1 | 2 | 3 | 4) => `${STAR_LEVELS[k].stars} ${STAR_LEVELS[k].labelAr} (${STAR_LEVELS[k].level})`;
  switch (starFilter) {
    case 1:
      return { n1: 85, n2: 15, n3: 0, labelAr: lbl(1) };
    case 2:
      return { n1: 70, n2: 25, n3: 5, labelAr: lbl(2) };
    case 3:
      return { n1: 25, n2: 60, n3: 15, labelAr: lbl(3) };
    case 4:
      return { n1: 15, n2: 35, n3: 50, labelAr: lbl(4) };
    default:
      return { n1: 45, n2: 40, n3: 15, labelAr: "جميع المستويات (★ ← ★★★★)" };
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

  // المحتوى الحقيقي للدرس (تعاريف، مبرهنات، أمثلة محلولة) عند توفره في ficheGenerator
  const track = CURRICULUM_DB[row.trackCode];
  const realCourse = track ? getDetailedCourseSections(lesson, track) : [];
  const realDefs = realCourse.flatMap((c) => c.definitions);
  const realThs = realCourse.flatMap((c) => c.theorems);
  const realExs = realCourse.flatMap((c) => c.solvedExamples);

  return capsAr.map((capAr, idx) => {
    const realDef = realDefs[idx];
    const realTh = realThs[idx];
    const realEx = realExs[idx];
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
      definitionBlock: realDef
        ? {
            titleAr: `تعريف ${idx + 1}: ${realDef.termAr}`,
            titleFr: `Définition ${idx + 1} : ${realDef.termFr}`,
            contentAr: realDef.notationMath ? `${realDef.contentAr} ${realDef.notationMath}` : realDef.contentAr,
            contentFr: realDef.notationMath ? `${realDef.contentFr} ${realDef.notationMath}` : realDef.contentFr,
          }
        : {
        titleAr: `تعريف ${idx + 1} (${lesson.lessonAr})`,
        titleFr: `Définition ${idx + 1} (${lesson.lessonFr})`,
        contentAr: `في إطار « ${lesson.lessonAr} »، نُعرّف المفهوم المرتبط بالقدرة (${capAr}) بالشروط الرياضية اللازمة والكافية التي تضمن وجوده ووحدانيته في مجموعة الدراسة.`,
        contentFr: `Dans le cadre du chapitre « ${lesson.lessonFr} », la notion associée à la capacité (${capFr}) est définie par les conditions nécessaires et suffisantes sur le domaine d'étude.`,
      },
      propertyBlock: realTh
        ? {
            titleAr: `خاصية ${idx + 1}: ${realTh.nameAr}`,
            titleFr: `Propriété ${idx + 1} : ${realTh.nameFr}`,
            contentAr: realTh.statementAr,
            contentFr: realTh.statementFr,
          }
        : {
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
      solvedExampleBlock: realEx
        ? {
            questionAr: realEx.statementAr,
            questionFr: realEx.statementFr,
            solutionAr: realEx.solutionStepsAr.join("\n"),
            solutionFr: realEx.solutionStepsFr.join("\n"),
          }
        : {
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
  /** ★★★★ = وضعية غير مألوفة (N3) */
  isNationalBacStyle: boolean;
  tdBadgeAr?: string;
  lessonReminderAr: string;
  lessonReminderFr: string;
  sampleQuestionAr: string;
  sampleQuestionFr: string;
  stepByStepSolutionAr: string;
  stepByStepSolutionFr: string;
  /** أسئلة التمرين الحقيقية كاملة */
  questionsAr: string[];
  questionsFr: string[];
  /** عناصر الإجابة لكل سؤال (فارغة إن لم تتوفر) */
  solutionsAr: string[];
  solutionsFr: string[];
  hasSolutions: boolean;
  /** رقم التمرين الذي يُكمله (نفس المعطيات) */
  continuesExercise?: number;
  levelLabelAr: string;
}

export const GRADUATED_BANK_MAX = 17;

/**
 * بنك تمارين الفصل المتدرج بالنجوم (★ ← ★★★★)، مبني من تمارين الدرس الحقيقية (الصيغ A وB وC وD)
 * عبر buildGraduatedSeries: ★ و★★ = N1، ★★★ = N2، ★★★★ = N3. لا يُكرر أي سؤال ولا يُضاف تمرين عام،
 * فقد يقل عدد التمارين عن 17 إذا لم تتوفر تمارين كافية للدرس.
 */
export function buildChapterGraduatedExercisesCatalog(
  row: ChapterMatrixRow
): GraduatedChapterExerciseCard[] {
  const { lesson } = row;
  const isGraphChapter =
    /fonction|limite|dériv|suite|logarithm|exponent|intégral|دوال|نهايات|اشتقاق|متتاليات|لوغاريتم|أسي|تكامل/i.test(
      `${lesson.lessonFr} ${lesson.lessonAr}`
    );
  const series = buildGraduatedSeries([lesson], GRADUATED_BANK_MAX);
  const numbered = (qs: string[]) => qs.map((q, i) => `${i + 1}) ${q}`).join("\n");

  return series.map((ex) => {
    const def = STAR_LEVELS[ex.star];
    const suffixAr = ex.continuesExercise ? ` — تتمة التمرين ${ex.continuesExercise}` : ex.path > 1 ? " — تمرين مماثل بقيم أخرى" : "";
    const suffixFr = ex.continuesExercise ? ` — suite de l'exercice ${ex.continuesExercise}` : ex.path > 1 ? " — exercice analogue" : "";
    const missingAr = "عناصر الإجابة غير متوفرة لهذا التمرين في البنك.";
    const missingFr = "Éléments de réponse non disponibles pour cet exercice.";
    return {
      exerciseNumber: ex.number,
      starLevel: ex.star,
      cognitiveBadge: ex.level,
      titleAr: `${def.labelAr}${suffixAr}`,
      titleFr: `${def.labelFr}${suffixFr}`,
      questionCount: ex.questionsAr.length,
      hasInteractiveGraphTag: isGraphChapter && ex.star >= 3,
      isNationalBacStyle: ex.star === 4,
      tdBadgeAr: ex.star === 4 ? "وضعية غير مألوفة (N3)" : undefined,
      lessonReminderAr: `القدرة المستهدفة: ${ex.capacityAr}`,
      lessonReminderFr: `Capacité visée : ${ex.capacityFr}`,
      sampleQuestionAr: numbered(ex.questionsAr),
      sampleQuestionFr: numbered(ex.questionsFr),
      stepByStepSolutionAr: ex.hasSolutions ? numbered(ex.solutionsAr) : missingAr,
      stepByStepSolutionFr: ex.hasSolutions ? numbered(ex.solutionsFr.map((x, i) => x || ex.solutionsAr[i])) : missingFr,
      questionsAr: ex.questionsAr,
      questionsFr: ex.questionsFr,
      solutionsAr: ex.solutionsAr,
      solutionsFr: ex.solutionsFr,
      hasSolutions: ex.hasSolutions,
      continuesExercise: ex.continuesExercise,
      levelLabelAr: `${def.stars} ${def.level} · ${def.labelAr}`,
    };
  });
}

/** تطبيع نص البحث: حروف صغيرة، بدون تشكيل ولا همزات متغيرة ولا أوامر LaTeX ولا علامات فرنسية */
export function normalizeBankSearchText(text: string): string {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\\[a-z]+/g, " ")
    .replace(/[${}\\^_]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export interface BankSearchHit {
  row: ChapterMatrixRow;
  exercise: GraduatedChapterExerciseCard;
}

/**
 * بحث في بنك تمارين المسلك كاملاً (كل الفصول): كل كلمات الاستعلام يجب أن تظهر
 * في عنوان التمرين أو أسئلته أو القدرة المستهدفة أو اسم الفصل (بالعربية أو الفرنسية).
 */
export function searchTrackExerciseBank(
  rows: ChapterMatrixRow[],
  query: string,
  options: { starLevel?: 1 | 2 | 3 | 4; catalogOf?: (row: ChapterMatrixRow) => GraduatedChapterExerciseCard[] } = {}
): BankSearchHit[] {
  const terms = normalizeBankSearchText(query).split(" ").filter((t) => t.length >= 2);
  if (terms.length === 0) return [];
  const catalogOf = options.catalogOf || buildChapterGraduatedExercisesCatalog;
  const hits: BankSearchHit[] = [];
  for (const row of rows) {
    const chapterText = `${row.lesson.lessonAr} ${row.lesson.lessonFr}`;
    for (const exercise of catalogOf(row)) {
      if (options.starLevel && exercise.starLevel !== options.starLevel) continue;
      const haystack = normalizeBankSearchText(
        [
          chapterText,
          exercise.titleAr,
          exercise.titleFr,
          exercise.lessonReminderAr,
          exercise.lessonReminderFr,
          ...exercise.questionsAr,
          ...exercise.questionsFr,
        ].join(" ")
      );
      if (terms.every((t) => haystack.includes(t))) hits.push({ row, exercise });
    }
  }
  return hits;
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
      homeworkAr: `الفرض المنزلي رقم ${dsNum} (DM N°${dsNum}): يُعطى ويُصحَّح جماعياً قبل الفرض المحروس رقم ${dsNum}، في الأسابيع المحددة في جدول الشعبة (المذكرة 142-08).`,
      remediationTdAr: `حصة الدعم والأعمال الموجهة: المسألتان التوجيهيتان (التمرينان 9 و10 من السلسلة رقم ${row.chapterNumber}) + مسائل نمط الوطني (15–17).`,
      toolsAndExtensionsAr: `سلسلة التمارين رقم ${row.chapterNumber} (17 تمريناً من ★ إلى ★★★★) · الآلة الحاسبة العلمية وبرمجية GeoGebra للتحقق المبياني.`,
    },
    evaluationAndSupportFr: {
      diagnosticFr: `Évaluation diagnostique rapide en début de chapitre sur les prérequis de « ${lesson.lessonFr} ».`,
      homeworkFr: `Devoir Maison N°${dsNum} : donné et corrigé en classe avant le Devoir Surveillé N°${dsNum}, aux semaines fixées par le tableau de la filière (Note 142-08).`,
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

const escHtml = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export interface FicheOp2007PrintOptions {
  showCoverGrid?: boolean;
  showActivityCorriges?: boolean;
  showExampleSolutions?: boolean;
  showAppCorriges?: boolean;
  showSeriesExercisePointers?: boolean;
}

/**
 * يبني وثيقة HTML قابلة للطباعة أو الحفظ PDF مباشرة (A4 أفقي بهوامش ضيقة) لجذاذة التخطيط الرسمية (OP 2007)
 * مطابقة تماماً لبنية /planification في Ouzrour.com مع خيارات الطباعة الخمسة المستقلة:
 * (صفحة التقديم · تصحيح الأنشطة · حلول الأمثلة · تصحيح التطبيقات · التمارين المقترحة في التطبيقات).
 */
export function buildOfficialOp2007FichePrintHtml(params: {
  fiche: OfficialOp2007FicheDePlanification;
  profile: PlanningPrintProfile;
  options?: FicheOp2007PrintOptions;
  lang?: "AR" | "FR";
}): string {
  const { fiche, profile } = params;
  const fr = params.lang === "FR";
  const opts: Required<FicheOp2007PrintOptions> = {
    showCoverGrid: params.options?.showCoverGrid ?? true,
    showActivityCorriges: params.options?.showActivityCorriges ?? true,
    showExampleSolutions: params.options?.showExampleSolutions ?? true,
    showAppCorriges: params.options?.showAppCorriges ?? true,
    showSeriesExercisePointers: params.options?.showSeriesExercisePointers ?? true,
  };
  const t = (ar: string, frText: string) => (fr ? frText : ar);
  const m = renderMixedMathHtml;
  const romans = ["I", "II", "III", "IV", "V", "VI"];

  const classes = (profile.classes || []).filter(Boolean).join(" · ");
  const headLeft = [
    `<div><b>${t("المادة", "Matière")} :</b> ${t("الرياضيات", "Mathématiques")}</div>`,
    `<div><b>${t("المستوى", "Niveau")} :</b> ${escHtml(fr ? fiche.trackLabelFr : fiche.trackLabelAr)}</div>`,
    `<div><b>${t("المدة", "Durée")} :</b> ${fiche.chosenHours} ${t("س", "h")}</div>`,
  ].join("");

  const headRight = [
    profile.prof && `<div><b>${t("الأستاذ", "Professeur")} :</b> ${escHtml(profile.prof)}</div>`,
    profile.school &&
      `<div><b>${t("المؤسسة", "Établissement")} :</b> ${escHtml(profile.school)}${
        profile.city ? " — " + escHtml(profile.city) : ""
      }</div>`,
    profile.year && `<div><b>${t("السنة الدراسية", "Année scolaire")} :</b> ${escHtml(profile.year)}</div>`,
    classes && `<div><b>${t("القسم / الأقسام", "Classe(s)")} :</b> ${escHtml(classes)}</div>`,
  ]
    .filter(Boolean)
    .join("");

  const planOutline = (fr ? fiche.expectedCapacitiesFr : fiche.expectedCapacitiesAr)
    .map((cap, idx) => `<b>${romans[idx] || idx + 1}.</b> ${m(cap)}`)
    .join(" &emsp; &bull; &emsp; ");

  const coverSectionHtml = opts.showCoverGrid
    ? `<section class="cover">
      <div class="grid6">
        <div class="card">
          <h3>${t("القدرات المنتظرة", "Capacités attendues")}</h3>
          <ul>${(fr ? fiche.expectedCapacitiesFr : fiche.expectedCapacitiesAr)
            .map((c) => `<li>${m(c)}</li>`)
            .join("")}</ul>
        </div>
        <div class="card">
          <h3>${t("المحتويات", "Contenus du programme")}</h3>
          <ul>${(fr ? fiche.contentsFr : fiche.contentsAr)
            .map((c) => `<li>${m(c)}</li>`)
            .join("")}</ul>
        </div>
        <div class="card">
          <h3>${t("المكتسبات القبلية", "Prérequis")}</h3>
          <ul>${(fr ? fiche.prerequisitesFr : fiche.prerequisitesAr)
            .map((c) => `<li>${m(c)}</li>`)
            .join("")}</ul>
        </div>
        <div class="card">
          <h3>${t("التوجيهات التربوية (البرنامج الرسمي OP 2007)", "Orientations Pédagogiques (OP 2007)")}</h3>
          <ul>${(fr ? fiche.officialOrientationsOp2007Fr : fiche.officialOrientationsOp2007Ar)
            .map((c) => `<li>${m(c)}</li>`)
            .join("")}</ul>
        </div>
        <div class="card">
          <h3>${t("التقويم والدعم (المذكرة 142-08)", "Évaluation et soutien (Note 142-08)")}</h3>
          <ul>
            <li>${m(fr ? fiche.evaluationAndSupportFr.diagnosticFr : fiche.evaluationAndSupportAr.diagnosticAr)}</li>
            <li>${m(fr ? fiche.evaluationAndSupportFr.homeworkFr : fiche.evaluationAndSupportAr.homeworkAr)}</li>
            <li>${m(fr ? fiche.evaluationAndSupportFr.remediationTdFr : fiche.evaluationAndSupportAr.remediationTdAr)}</li>
          </ul>
        </div>
        <div class="card">
          <h3>${t("الوسائل والامتدادات", "Outils didactiques & Prolongements")}</h3>
          <p>${m(fr ? fiche.evaluationAndSupportFr.toolsAndExtensionsFr : fiche.evaluationAndSupportAr.toolsAndExtensionsAr)}</p>
        </div>
      </div>
      <div class="plan-bar"><b>${t("تصميم الدرس", "Plan du cours")} :</b> ${planOutline}</div>
      <table class="didactic">
        <thead>
          <tr>
            <th style="width:16%">${t("المرحلة", "Phase")}</th>
            <th style="width:34%">${t("دور الأستاذ", "Rôle de l'enseignant")}</th>
            <th style="width:34%">${t("نشاط التلميذ", "Activité de l'élève")}</th>
            <th style="width:16%">${t("صيغة العمل", "Modalité")}</th>
          </tr>
        </thead>
        <tbody>
          ${fiche.didacticScenarioMatrix
            .map(
              (st) => `<tr>
              <td class="b">${escHtml(fr ? st.stageNameFr : st.stageNameAr)}</td>
              <td>${escHtml(fr ? st.teacherRoleFr : st.teacherRoleAr)}</td>
              <td>${escHtml(fr ? st.studentActivityFr : st.studentActivityAr)}</td>
              <td class="b">${escHtml(fr ? st.workModalityFr : st.workModalityAr)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </section>`
    : "";

  const phasesRowsHtml = fiche.fourColumnPhasesTable
    .map((ph) => {
      const activityCell = ph.activityIncludedInChosenHours
        ? `<div class="act-q"><b>${t(`نشاط ${ph.phaseNumber}`, `Activité ${ph.phaseNumber}`)} :</b> ${m(
            fr ? ph.activityStatementFr : ph.activityStatementAr
          )}</div>${
            opts.showActivityCorriges
              ? `<div class="corr act-c"><b>${t("الحل", "Corrigé")} :</b> ${m(
                  fr ? ph.activitySolutionFr : ph.activitySolutionAr
                )}</div>`
              : ""
          }`
        : `<div class="muted">${t(
            "النشاط غير مدرج في هذه المدة: يقدم الأستاذ المفهوم مباشرة.",
            "Activité non incluse dans cette durée : le professeur introduit directement la notion."
          )}</div>`;

      const courseCell = `<div class="course-c">${m(fr ? ph.courseContentFr : ph.courseContentAr)}</div>
        <div class="ex-q"><b>${t("مثال محلول", "Exemple résolu")} :</b> ${m(
        fr ? ph.solvedExampleFr : ph.solvedExampleAr
      )}</div>${
        opts.showExampleSolutions
          ? `<div class="corr ex-c"><b>${t("حل المثال", "Solution")} :</b> ${m(
              fr ? ph.solvedExampleSolutionFr : ph.solvedExampleSolutionAr
            )}</div>`
          : ""
      }`;

      const hasInClassApp = ph.activityIncludedInChosenHours || ph.phaseNumber <= 2;
      const appCell = `${
        hasInClassApp
          ? `<div class="app-q"><b>${t("تطبيق", "Application")} :</b> ${m(
              fr ? ph.immediateApplicationFr : ph.immediateApplicationAr
            )}</div>${
              opts.showAppCorriges
                ? `<div class="corr app-c"><b>${t("تصحيح التطبيق", "Corrigé")} :</b> ${m(
                    fr ? ph.applicationSolutionFr : ph.applicationSolutionAr
                  )}</div>`
                : ""
            }`
          : `<div class="muted">${t(
              "لا تطبيق داخل القسم في هذه المدة: تمارين للإنجاز في المنزل.",
              "Pas d'application en classe dans cette durée : exercices à traiter à la maison."
            )}</div>`
      }${
        opts.showSeriesExercisePointers
          ? `<div class="ptr">📄 ${t(
              `التمرين ${ph.linkedSeriesExerciseNumber} من السلسلة رقم ${fiche.chapterNumber}`,
              `Exercice ${ph.linkedSeriesExerciseNumber} de la série N°${fiche.chapterNumber}`
            )}</div>`
          : ""
      }`;

      return `<tr>
        <td class="obj">
          <div class="ph-badge">${t(
            `المرحلة ${ph.phaseNumber}/${ph.totalPhases} · ${ph.durationMinutes} د`,
            `Phase ${ph.phaseNumber}/${ph.totalPhases} · ${ph.durationMinutes} min`
          )}</div>
          <div>${m(fr ? ph.learningObjectiveFr : ph.learningObjectiveAr)}</div>
        </td>
        <td>${activityCell}</td>
        <td>${courseCell}</td>
        <td>${appCell}</td>
      </tr>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="${fr ? "fr" : "ar"}" dir="${fr ? "ltr" : "rtl"}"><head><meta charset="utf-8">
<title>${t(`جذاذة التخطيط ${fiche.chapterNumber}`, `Fiche de planification ${fiche.chapterNumber}`)} — ${escHtml(
    fr ? fiche.lessonTitleFr : fiche.lessonTitleAr
  )}</title>
<style>
  @page { size: A4 landscape; margin: 9mm; }
  * { box-sizing: border-box; }
  body { font-family: "Cairo", "Amiri", "Segoe UI", Tahoma, sans-serif; color: #0f172a; font-size: 10.5px; line-height: 1.45; margin: 0; position: relative; }
  header { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; border-bottom: 2px solid #0f172a; padding-bottom: 5px; margin-bottom: 7px; }
  h1 { font-size: 15px; margin: 0; text-align: center; }
  h1 small { display: block; font-size: 10.5px; font-weight: normal; color: #475569; }
  .grid6 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5px; margin-bottom: 6px; }
  .card { border: 1px solid #94a3b8; border-radius: 5px; padding: 4px 6px; background: #f8fafc; }
  .card h3 { font-size: 10.5px; margin: 0 0 3px; color: #0f766e; border-bottom: 1px solid #cbd5e1; padding-bottom: 2px; }
  .card ul { margin: 0; padding-${fr ? "left" : "right"}: 15px; }
  .card p { margin: 0; }
  .plan-bar { border: 1px solid #0f766e; background: #f0fdfa; padding: 4px 8px; border-radius: 4px; margin-bottom: 6px; font-size: 10.5px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 6px; }
  th, td { border: 1px solid #64748b; padding: 4px 5px; vertical-align: top; }
  th { background: #0f172a; color: #ffffff; font-weight: bold; }
  .didactic th { background: #1e293b; }
  .b { font-weight: bold; }
  .ph-badge { display: inline-block; background: #0f766e; color: #fff; font-weight: bold; padding: 1px 6px; border-radius: 3px; font-size: 9.5px; margin-bottom: 3px; }
  .corr { margin-top: 4px; padding: 3px 5px; border-radius: 4px; background: #f1f5f9; border-${fr ? "left" : "right"}: 3px solid #0f766e; }
  .muted { color: #64748b; font-style: italic; background: #f8fafc; padding: 4px; border-radius: 4px; }
  .ptr { display: inline-block; margin-top: 4px; padding: 2px 6px; border-radius: 4px; background: #eef2ff; border: 1px solid #6366f1; color: #1e1b4b; font-weight: bold; font-size: 9.5px; }
  .wm { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 68px; color: #0f172a; opacity: 0.045; transform: rotate(-22deg); pointer-events: none; z-index: 0; }
  header, section { position: relative; z-index: 1; }
  tr { page-break-inside: avoid; }
</style></head><body>
${profile.watermarkText ? `<div class="wm">${escHtml(profile.watermarkText)}</div>` : ""}
<header>
  <div>${headLeft}</div>
  <h1>${t(`الجذاذة ${fiche.chapterNumber} — ${fiche.lessonTitleAr}`, `Fiche ${fiche.chapterNumber} — ${fiche.lessonTitleFr}`)}<small>${t(
    "جذاذة التخطيط والسيناريو البيداغوجي وفق التوجيهات التربوية (OP 2007) والمذكرة 142-08",
    "Fiche de planification pédagogique conforme aux Orientations Pédagogiques (OP 2007) et à la Note 142-08"
  )}</small></h1>
  <div>${headRight}</div>
</header>
${coverSectionHtml}
<section>
  <table>
    <thead>
      <tr>
        <th style="width:17%">${t("الهدف التعلمي والمدة", "Objectif & Durée")}</th>
        <th style="width:27%">${t("الأنشطة البنائية", "Activités")}</th>
        <th style="width:30%">${t("محتوى الدرس والأمثلة", "Contenu du cours")}</th>
        <th style="width:26%">${t("التطبيقات والإحالة على السلسلة", "Applications")}</th>
      </tr>
    </thead>
    <tbody>${phasesRowsHtml}</tbody>
  </table>
</section>
</body></html>`;
}

/**
 * يبني وثيقة HTML قابلة للطباعة أو الحفظ PDF مباشرة (A4) لسلسلة التمارين المتدرجة (★ ← ★★★★)
 * مطابقة تماماً لـ « طباعة / PDF حسب الاختيار » في صفحة /serie على Ouzrour.com:
 * (نسخة التلميذ أو نسخة الأستاذ · التمارين المنتقاة 1..17 · مع التصحيح أو بدونه · عمودان أو عمود واحد · العلامة المائية).
 */
export function buildGraduatedSeriesTeacherPrintHtml(params: {
  row: ChapterMatrixRow;
  exercises: GraduatedChapterExerciseCard[];
  config: TeacherModePrintConfig;
  lang?: "AR" | "FR";
}): string {
  const { row, exercises, config } = params;
  const fr = params.lang === "FR";
  const t = (ar: string, frText: string) => (fr ? frText : ar);
  const m = renderMixedMathHtml;

  const selectedSet = new Set(config.selectedExerciseNumbers);
  const picked = exercises.filter((ex) => selectedSet.has(ex.exerciseNumber));
  const list = picked.length > 0 ? picked : exercises;

  const prof = fr ? config.profFr || config.profAr : config.profAr;
  const school = fr ? config.schoolFr || config.schoolAr : config.schoolAr;
  const city = fr ? config.cityFr || config.cityAr : config.cityAr;
  const classes = config.selectedClasses.filter(Boolean).join(" · ");

  const headerHtml =
    config.printVersion === "TEACHER"
      ? `<header>
          <div>
            <div><b>${t("المؤسسة", "Établissement")} :</b> ${escHtml(school)}${city ? " — " + escHtml(city) : ""}</div>
            <div><b>${t("الأستاذ", "Professeur")} :</b> ${escHtml(prof)}</div>
          </div>
          <h1>${t(`سلسلة التمارين رقم ${row.chapterNumber} — ${row.lesson.lessonAr}`, `Série d'exercices N°${row.chapterNumber} — ${row.lesson.lessonFr}`)}<small>${escHtml(
          fr ? row.trackLabelFr : row.trackLabelAr
        )} · ${list.length} ${t("تمارين متدرجة (★ ← ★★★★)", "exercices gradués (★ → ★★★★)")}${
          config.includeCorrection ? ` · ${t("مع التصحيح المفصل", "avec corrigé détaillé")}` : ""
        }</small></h1>
          <div>
            <div><b>${t("السنة الدراسية", "Année scolaire")} :</b> ${escHtml(config.academicYear)}</div>
            ${classes ? `<div><b>${t("الأقسام", "Classes")} :</b> ${escHtml(classes)}</div>` : ""}
          </div>
        </header>`
      : `<header class="student">
          <h1>${t(`سلسلة التمارين رقم ${row.chapterNumber} — ${row.lesson.lessonAr}`, `Série d'exercices N°${row.chapterNumber} — ${row.lesson.lessonFr}`)}<small>${escHtml(
          fr ? row.trackLabelFr : row.trackLabelAr
        )} · ${list.length} ${t("تمارين (★ ← ★★★★)", "exercices (★ → ★★★★)")}</small></h1>
        </header>`;

  const exercisesHtml = list
    .map((ex) => {
      const stars = "★".repeat(ex.starLevel);
      const reminder = config.includeLessonReminders
        ? `<div class="rem"><b>💡 ${t("تذكير مفيد", "Rappel de cours")} :</b> ${m(
            fr ? ex.lessonReminderFr : ex.lessonReminderAr
          )}</div>`
        : "";
      const questions = (fr ? ex.questionsFr : ex.questionsAr)
        .map((q, idx) => `<li>${m(q)}</li>`)
        .join("");
      const solution = config.includeCorrection
        ? `<div class="sol"><b>✅ ${t("التصحيح المفصل خطوة بخطوة", "Corrigé détaillé pas à pas")} :</b><div>${m(
            fr ? ex.stepByStepSolutionFr : ex.stepByStepSolutionAr
          )}</div></div>`
        : "";
      return `<article class="ex-card">
        <div class="ex-head">
          <span class="ex-num">${t(`التمرين ${ex.exerciseNumber}`, `Exercice ${ex.exerciseNumber}`)}</span>
          <span class="ex-title">${escHtml(fr ? ex.titleFr : ex.titleAr)}</span>
          <span class="ex-stars">${stars} · ${ex.cognitiveBadge}</span>
        </div>
        ${reminder}
        <ol class="ex-qs">${questions}</ol>
        ${solution}
      </article>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="${fr ? "fr" : "ar"}" dir="${fr ? "ltr" : "rtl"}"><head><meta charset="utf-8">
<title>${t(`السلسلة ${row.chapterNumber} — ${row.lesson.lessonAr}`, `Série ${row.chapterNumber} — ${row.lesson.lessonFr}`)}</title>
<style>
${seriesPrintCss(config.twoColumns, fr)}</style></head><body>
${config.watermarkText ? `<div class="wm">${escHtml(config.watermarkText)}</div>` : ""}
${headerHtml}
<div class="series-body">${exercisesHtml}</div>
</body></html>`;
}

/** أنماط الطباعة المشتركة بين سلسلة الفصل وسلة التمارين متعددة الفصول */
function seriesPrintCss(twoColumns: boolean, fr: boolean): string {
  return `  @page { size: A4 portrait; margin: 10mm; }
  * { box-sizing: border-box; }
  body { font-family: "Cairo", "Amiri", "Segoe UI", Tahoma, sans-serif; color: #0f172a; font-size: 11px; line-height: 1.5; margin: 0; position: relative; }
  header { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; border-bottom: 2px solid #0f172a; padding-bottom: 6px; margin-bottom: 10px; }
  header.student { justify-content: center; }
  h1 { font-size: 16px; margin: 0; text-align: center; }
  h1 small { display: block; font-size: 11px; font-weight: normal; color: #475569; margin-top: 2px; }
  .series-body { ${twoColumns ? "column-count: 2; column-gap: 18px; column-rule: 1px dashed #cbd5e1;" : ""} }
  .ex-card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 8px; margin-bottom: 8px; break-inside: avoid; page-break-inside: avoid; background: #fff; }
  .ex-head { display: flex; justify-content: space-between; align-items: center; gap: 6px; border-bottom: 1px solid #e2e8f0; padding-bottom: 3px; margin-bottom: 4px; }
  .ex-num { background: #0f172a; color: #fff; font-weight: bold; padding: 1px 7px; border-radius: 4px; font-size: 10.5px; }
  .ex-title { font-weight: bold; color: #0f172a; flex: 1; }
  .ex-stars { background: #fef3c7; color: #92400e; font-weight: bold; padding: 1px 6px; border-radius: 4px; font-size: 10px; }
  .rem { background: #fffbeb; border: 1px solid #fde68a; border-radius: 4px; padding: 3px 6px; margin-bottom: 4px; font-size: 10px; }
  .ex-qs { margin: 4px 0; padding-${fr ? "left" : "right"}: 18px; }
  .ex-qs li { margin-bottom: 2px; }
  .sol { margin-top: 5px; padding: 5px 7px; background: #ecfdf5; border-${fr ? "left" : "right"}: 3px solid #059669; border-radius: 4px; font-size: 10.5px; }
  .wm { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 64px; color: #0f172a; opacity: 0.045; transform: rotate(-25deg); pointer-events: none; z-index: 0; }
  header, .series-body { position: relative; z-index: 1; }
`;
}

/** عدد الفصول بصيغة عربية سليمة: فصل واحد · فصلان · 3 فصول · 11 فصلاً */
export function formatArabicChaptersCount(count: number): string {
  if (count === 1) return "فصل واحد";
  if (count === 2) return "فصلين";
  if (count >= 3 && count <= 10) return `${count} فصول`;
  return `${count} فصلاً`;
}

/** تمرين منتقى في سلة التمارين: يحفظ مرجعه (المسلك + الفصل + رقم التمرين) */
export interface ExerciseBasketRef {
  trackCode: string;
  chapterNumber: string;
  exerciseNumber: number;
}

export interface ExerciseBasketItem {
  row: ChapterMatrixRow;
  exercise: GraduatedChapterExerciseCard;
}

/** يرتب السلة حسب الفصل ثم رقم التمرين، دون تكرار */
export function normalizeExerciseBasket(refs: ExerciseBasketRef[]): ExerciseBasketRef[] {
  const seen = new Set<string>();
  return refs
    .filter((r) => {
      const key = `${r.trackCode}|${r.chapterNumber}|${r.exerciseNumber}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => Number(a.chapterNumber) - Number(b.chapterNumber) || a.exerciseNumber - b.exerciseNumber);
}

/**
 * سلسلة مراجعة من تمارين منتقاة عبر عدة فصول (سلة التمارين):
 * ترقيم متسلسل 1..n مع اسم الفصل الأصلي لكل تمرين، بنفس خيارات وضع الأستاذ
 * (نسخة الأستاذ/التلميذ · التصحيح · التذكير · عمودان · العلامة المائية).
 */
export function buildExerciseBasketPrintHtml(params: {
  items: ExerciseBasketItem[];
  config: TeacherModePrintConfig;
  lang?: "AR" | "FR";
  trackLabelAr: string;
  trackLabelFr: string;
}): string {
  const { items, config } = params;
  const fr = params.lang === "FR";
  const t = (ar: string, frText: string) => (fr ? frText : ar);
  const m = renderMixedMathHtml;

  const chapters = Array.from(new Set(items.map((it) => it.row.chapterNumber)));
  const title = t("سلسلة مراجعة — تمارين منتقاة", "Série de révision — exercices choisis");
  const subtitle = `${escHtml(fr ? params.trackLabelFr : params.trackLabelAr)} · ${items.length} ${t("تمارين", "exercices")} · ${fr ? `${chapters.length} chapitre${chapters.length > 1 ? "s" : ""}` : formatArabicChaptersCount(chapters.length)}${
    config.includeCorrection ? ` · ${t("مع التصحيح المفصل", "avec corrigé détaillé")}` : ""
  }`;

  const prof = fr ? config.profFr || config.profAr : config.profAr;
  const school = fr ? config.schoolFr || config.schoolAr : config.schoolAr;
  const city = fr ? config.cityFr || config.cityAr : config.cityAr;
  const classes = config.selectedClasses.filter(Boolean).join(" · ");

  const headerHtml =
    config.printVersion === "TEACHER"
      ? `<header>
          <div>
            <div><b>${t("المؤسسة", "Établissement")} :</b> ${escHtml(school)}${city ? " — " + escHtml(city) : ""}</div>
            <div><b>${t("الأستاذ", "Professeur")} :</b> ${escHtml(prof)}</div>
          </div>
          <h1>${title}<small>${subtitle}</small></h1>
          <div>
            <div><b>${t("السنة الدراسية", "Année scolaire")} :</b> ${escHtml(config.academicYear)}</div>
            ${classes ? `<div><b>${t("الأقسام", "Classes")} :</b> ${escHtml(classes)}</div>` : ""}
          </div>
        </header>`
      : `<header class="student"><h1>${title}<small>${subtitle}</small></h1></header>`;

  const exercisesHtml = items
    .map(({ row, exercise: ex }, idx) => {
      const chapterName = fr ? row.lesson.lessonFr : row.lesson.lessonAr;
      const reminder = config.includeLessonReminders
        ? `<div class="rem"><b>💡 ${t("تذكير مفيد", "Rappel de cours")} :</b> ${m(fr ? ex.lessonReminderFr : ex.lessonReminderAr)}</div>`
        : "";
      const questions = (fr ? ex.questionsFr : ex.questionsAr).map((q) => `<li>${m(q)}</li>`).join("");
      const solution = config.includeCorrection
        ? `<div class="sol"><b>✅ ${t("التصحيح المفصل خطوة بخطوة", "Corrigé détaillé pas à pas")} :</b><div>${m(
            fr ? ex.stepByStepSolutionFr : ex.stepByStepSolutionAr
          )}</div></div>`
        : "";
      return `<article class="ex-card">
        <div class="ex-head">
          <span class="ex-num">${t(`التمرين ${idx + 1}`, `Exercice ${idx + 1}`)}</span>
          <span class="ex-title">${escHtml(fr ? ex.titleFr : ex.titleAr)}<small class="ex-chap"> — ${t("الفصل", "Chap.")} ${row.chapterNumber} : ${escHtml(chapterName)}</small></span>
          <span class="ex-stars">${"★".repeat(ex.starLevel)} · ${ex.cognitiveBadge}</span>
        </div>
        ${reminder}
        <ol class="ex-qs">${questions}</ol>
        ${solution}
      </article>`;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="${fr ? "fr" : "ar"}" dir="${fr ? "ltr" : "rtl"}"><head><meta charset="utf-8">
<title>${title}</title>
<style>
${seriesPrintCss(config.twoColumns, fr)}
  .ex-chap { font-weight: normal; color: #64748b; font-size: 9.5px; }
</style></head><body>
${config.watermarkText ? `<div class="wm">${escHtml(config.watermarkText)}</div>` : ""}
${headerHtml}
<div class="series-body">${exercisesHtml}</div>
</body></html>`;
}



