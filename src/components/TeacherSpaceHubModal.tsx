import { buildPlanning14208PrintHtml, printHtmlDocument } from "../utils/planning14208Print";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Columns2,
  Eye,
  FileText,
  GraduationCap,
  Layers,
  Printer,
  RotateCcw,
  Sliders,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import {
  CURRICULUM_DB,
  DMSubType,
  DocLanguage,
  LessonItem,
  ModuleType,
  SemesterType,
  TrackData,
} from "../data/curriculum";
import {
  AdaptiveCourseLevel,
  buildAdaptiveCourseBlocks,
  buildAdaptiveLessonHoursPlan,
  buildChapterActionLaunchPayload,
  buildChapterDiscoveryActivitiesSheet,
  buildChapterGraduatedExercisesCatalog,
  buildExerciseBasketPrintHtml,
  formatArabicChaptersCount,
  buildGraduatedSeriesTeacherPrintHtml,
  ExerciseBasketItem,
  ExerciseBasketRef,
  GraduatedChapterExerciseCard,
  mergeTeacherProfileFromHeader,
  normalizeExerciseBasket,
  searchTrackExerciseBank,
  buildNationalBacExamsCatalog,
  buildOfficial14208PlanningSchedule,
  buildOfficialOp2007FicheDePlanification,
  buildOfficialOp2007FichePrintHtml,
  buildTrackChaptersMatrix,
  ChapterMatrixRow,
  computeTeacherSpaceGlobalStats,
  DEFAULT_MOROCCAN_CLASS_BADGES,
  NationalBacExamItem,
  Planning14208Slot,
  TEACHER_MODE_STORAGE_KEY,
  TeacherModePrintConfig,
} from "../utils/teacherSpaceOuzrourEngine";
import { MathText } from "./MathRenderer";
import { ThreeLevelSummaryPanel } from "./ThreeLevelSummaryPanel";

export type TeacherSpaceTabId =
  | "CHAPTERS_MATRIX"
  | "ADAPTIVE_COURSE_N123"
  | "EXERCISES_BANK_442"
  | "TEACHER_PRINT_MODE"
  | "PLANNING_142_08"
  | "NATIONAL_EXAMS_ARCHIVE";

export interface TeacherSpaceHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentTrack: TrackData;
  onSelectTrack: (trackCode: string) => void;
  profName: string;
  schoolName: string;
  year: string;
  directionName: string;
  onUpdateTeacherMetadata: (meta: {
    prof: string;
    school: string;
    year: string;
    direction: string;
    customHeaderNote?: string;
    includeLogoWatermark?: boolean;
    watermarkText?: string;
    twoColumns?: boolean;
    includeCorrection?: boolean;
  }) => void;
  onLaunchDocumentAction: (payload: {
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
    includeDetailedSolutions?: boolean;
    pageOrientation?: "PORTRAIT" | "LANDSCAPE";
    serieExerciseCount?: number;
    customDocTitle?: string;
    customDocSubtitle?: string;
  }) => void;
  onTriggerInstantPrint?: () => void;
  initialTab?: TeacherSpaceTabId;
}

const EXERCISE_BASKET_STORAGE_KEY = "kouziber.exerciseBasket.v1";

function formatArabicQuestionsCount(count: number): string {
  if (count === 1) return "سؤال واحد";
  if (count === 2) return "سؤالان";
  if (count >= 3 && count <= 10) return `${count} أسئلة`;
  return `${count} سؤالاً`;
}

function formatArabicExercisesCount(count: number): string {
  if (count === 1) return "تمرين واحد";
  if (count === 2) return "تمرينان";
  if (count >= 3 && count <= 10) return `${count} تمارين`;
  return `${count} تمريناً`;
}

export const TeacherSpaceHubModal: React.FC<TeacherSpaceHubModalProps> = ({
  isOpen,
  onClose,
  currentTrack,
  onSelectTrack,
  profName,
  schoolName,
  year,
  directionName,
  onUpdateTeacherMetadata,
  onLaunchDocumentAction,
  onTriggerInstantPrint,
  initialTab = "CHAPTERS_MATRIX",
}) => {
  const [activeTab, setActiveTab] = useState<TeacherSpaceTabId>(initialTab);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);
  const [semesterFilter, setSemesterFilter] = useState<"ALL" | "S1" | "S2">("ALL");
  const [starFilter, setStarFilter] = useState<"ALL" | 1 | 2 | 3 | 4>("ALL");
  const [selectedChapterIdx, setSelectedChapterIdx] = useState<number>(0);
  const [adaptiveCourseLevel, setAdaptiveCourseLevel] = useState<AdaptiveCourseLevel>("N1");
  const [courseSubMode, setCourseSubMode] = useState<"FULL_COURSE" | "DISCOVERY_ACTIVITIES_SHEET">(
    "FULL_COURSE"
  );
  const [coursePreviewLang, setCoursePreviewLang] = useState<"AR" | "FR">("AR");
  const [showAllCourseSolutions, setShowAllCourseSolutions] = useState<boolean>(true);
  const [ficheShowCoverGrid, setFicheShowCoverGrid] = useState<boolean>(true);
  const [ficheShowActivityCorriges, setFicheShowActivityCorriges] = useState<boolean>(true);
  const [ficheShowExampleSolutions, setFicheShowExampleSolutions] = useState<boolean>(true);
  const [ficheShowAppCorriges, setFicheShowAppCorriges] = useState<boolean>(true);
  const [ficheShowSeriesPointers, setFicheShowSeriesPointers] = useState<boolean>(true);
  const [ficheEditMode, setFicheEditMode] = useState<boolean>(false);
  const [ficheResetVersion, setFicheResetVersion] = useState<number>(0);
  const [fichePreviewExerciseNum, setFichePreviewExerciseNum] = useState<number | null>(null);
  const [expandedExerciseNums, setExpandedExerciseNums] = useState<number[]>([1, 6, 15]);
  const [onlyBacStyleExercises, setOnlyBacStyleExercises] = useState<boolean>(false);
  const [nationalAxisFilter, setNationalAxisFilter] = useState<string>("ALL");
  const [examTimerRunningYear, setExamTimerRunningYear] = useState<number | null>(null);
  const [examTimerSecondsLeft, setExamTimerSecondsLeft] = useState<number>(3 * 3600);
  const [savedBannerVisible, setSavedBannerVisible] = useState<boolean>(false);

  const [teacherConfig, setTeacherConfig] = useState<TeacherModePrintConfig>(() => {
    const fallback: TeacherModePrintConfig = {
      profAr: profName || "الأستاذ قزيبر إبراهيم",
      profFr: "Prof. KOUZIBER Brahim",
      schoolAr: schoolName || "ثانوية الخوارزمي التأهيلية",
      schoolFr: "Lycée Qualifiant Al Khawarizmi",
      cityAr: directionName || "الرباط",
      cityFr: "Rabat",
      academicYear: year || "2026 / 2027",
      selectedClasses: ["2BAC-PC-1", "1BAC-SE-1"],
      watermarkText: profName || "ثانوية الخوارزمي التأهيلية",
      printVersion: "TEACHER",
      twoColumns: false,
      includeCorrection: true,
      includeLessonReminders: true,
      adaptiveLessonHours: 11,
      includeExerciseSessionHours: true,
      selectedExerciseNumbers: Array.from({ length: 17 }, (_, i) => i + 1),
      starFilter: "ALL",
    };
    try {
      const raw = localStorage.getItem(TEACHER_MODE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // ترويسة التطبيق الرئيسي هي المصدر: لا نعرض اسماً أو مؤسسة قديمة محفوظة هنا
        return mergeTeacherProfileFromHeader(
          { ...fallback, ...parsed },
          { prof: profName, school: schoolName, city: directionName, year }
        );
      }
    } catch {
      // ignore storage error
    }
    return fallback;
  });

  // ملف الأستاذ الموحد: أي تعديل في ترويسة التطبيق ينعكس فوراً على وضع الأستاذ
  useEffect(() => {
    setTeacherConfig((prev) => {
      const merged = mergeTeacherProfileFromHeader(prev, {
        prof: profName,
        school: schoolName,
        city: directionName,
        year,
      });
      const changed = (Object.keys(merged) as (keyof TeacherModePrintConfig)[]).some(
        (k) => merged[k] !== prev[k]
      );
      return changed ? merged : prev;
    });
  }, [profName, schoolName, directionName, year]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    modalBodyRef.current?.scrollTo({ top: 0 });
  }, [activeTab]);

  // مؤقت وضع الامتحان الوطني (3 ساعات)
  useEffect(() => {
    if (examTimerRunningYear === null) return;
    const timer = window.setInterval(() => {
      setExamTimerSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examTimerRunningYear]);

  const globalStats = useMemo(() => computeTeacherSpaceGlobalStats(), []);
  const chaptersMatrix = useMemo(() => buildTrackChaptersMatrix(currentTrack), [currentTrack]);
  const filteredChapters = useMemo(
    () =>
      semesterFilter === "ALL"
        ? chaptersMatrix
        : chaptersMatrix.filter((r) => r.semester === semesterFilter),
    [chaptersMatrix, semesterFilter]
  );

  const activeChapterRow: ChapterMatrixRow | undefined =
    chaptersMatrix[selectedChapterIdx] || chaptersMatrix[0];

  // سلة التمارين: تمارين منتقاة من عدة فصول لسلسلة مراجعة واحدة (تُحفظ محلياً)
  const [exerciseBasket, setExerciseBasket] = useState<ExerciseBasketRef[]>(() => {
    try {
      const raw = localStorage.getItem(EXERCISE_BASKET_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? normalizeExerciseBasket(parsed) : [];
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(EXERCISE_BASKET_STORAGE_KEY, JSON.stringify(exerciseBasket));
    } catch {
      // ignore storage error
    }
  }, [exerciseBasket]);

  const trackBasket = useMemo(
    () => exerciseBasket.filter((r) => r.trackCode === currentTrack.code),
    [exerciseBasket, currentTrack.code]
  );
  const isInBasket = (chapterNumber: string, exerciseNumber: number) =>
    trackBasket.some((r) => r.chapterNumber === chapterNumber && r.exerciseNumber === exerciseNumber);
  const toggleBasketExercise = (chapterNumber: string, exerciseNumber: number) => {
    setExerciseBasket((prev) => {
      const exists = prev.some(
        (r) =>
          r.trackCode === currentTrack.code &&
          r.chapterNumber === chapterNumber &&
          r.exerciseNumber === exerciseNumber
      );
      return exists
        ? prev.filter(
            (r) =>
              !(
                r.trackCode === currentTrack.code &&
                r.chapterNumber === chapterNumber &&
                r.exerciseNumber === exerciseNumber
              )
          )
        : normalizeExerciseBasket([
            ...prev,
            { trackCode: currentTrack.code, chapterNumber, exerciseNumber },
          ]);
    });
  };
  const resolveBasketItems = (): ExerciseBasketItem[] =>
    trackBasket.flatMap((ref) => {
      const row = chaptersMatrix.find((c) => c.chapterNumber === ref.chapterNumber);
      if (!row) return [];
      const exercise = buildChapterGraduatedExercisesCatalog(row).find(
        (e) => e.exerciseNumber === ref.exerciseNumber
      );
      return exercise ? [{ row, exercise }] : [];
    });
  const printExerciseBasket = (lang: "AR" | "FR") => {
    const items = resolveBasketItems();
    if (items.length === 0) return;
    printHtmlDocument(
      buildExerciseBasketPrintHtml({
        items,
        config: teacherConfig,
        lang,
        trackLabelAr: currentTrack.labelAr,
        trackLabelFr: currentTrack.labelFr,
      }),
      { withMathStyles: true }
    );
  };

  const lastChapterKeyRef = useRef<string | null>(null);
  useEffect(() => {
    if (activeChapterRow) {
      const key = `${currentTrack.code}|${activeChapterRow.chapterNumber}`;
      // الأرقام المنتقاة خاصة بالفصل: تُعاد إلى الكل عند تبديل الفصل (لا عند فتح النافذة)
      const chapterChanged = lastChapterKeyRef.current !== null && lastChapterKeyRef.current !== key;
      lastChapterKeyRef.current = key;
      setTeacherConfig((prev) => ({
        ...prev,
        adaptiveLessonHours: activeChapterRow.recommendedHours,
        ...(chapterChanged
          ? { selectedExerciseNumbers: Array.from({ length: 17 }, (_, i) => i + 1) }
          : {}),
      }));
    }
  }, [activeChapterRow?.chapterNumber, currentTrack.code]);

  const adaptiveSessionsPlan = useMemo(() => {
    if (!activeChapterRow) return [];
    return buildAdaptiveLessonHoursPlan(
      activeChapterRow.lesson,
      teacherConfig.adaptiveLessonHours,
      teacherConfig.includeExerciseSessionHours
    );
  }, [
    activeChapterRow,
    teacherConfig.adaptiveLessonHours,
    teacherConfig.includeExerciseSessionHours,
  ]);

  const adaptiveCourseBlocks = useMemo(() => {
    if (!activeChapterRow) return [];
    return buildAdaptiveCourseBlocks(activeChapterRow, adaptiveCourseLevel);
  }, [activeChapterRow, adaptiveCourseLevel]);

  const discoveryActivitiesSheet = useMemo(() => {
    if (!activeChapterRow) return [];
    return buildChapterDiscoveryActivitiesSheet(activeChapterRow);
  }, [activeChapterRow]);

  const officialOp2007Fiche = useMemo(() => {
    if (!activeChapterRow) return null;
    return buildOfficialOp2007FicheDePlanification(
      activeChapterRow,
      teacherConfig.adaptiveLessonHours,
      teacherConfig.includeExerciseSessionHours
    );
  }, [
    activeChapterRow,
    teacherConfig.adaptiveLessonHours,
    teacherConfig.includeExerciseSessionHours,
  ]);

  const chapterExercisesAll = useMemo(
    () => (activeChapterRow ? buildChapterGraduatedExercisesCatalog(activeChapterRow) : []),
    [activeChapterRow]
  );
  const chapterExercisesCatalog = useMemo(() => {
    const all = chapterExercisesAll;
    return all.filter((ex) => {
      if (onlyBacStyleExercises && !ex.isNationalBacStyle) return false;
      if (starFilter !== "ALL" && ex.starLevel !== starFilter) return false;
      return true;
    });
  }, [chapterExercisesAll, onlyBacStyleExercises, starFilter]);

  // البحث في بنك المسلك كاملاً (كل الفصول) مع احترام فلتر النجوم
  const [bankSearchQuery, setBankSearchQuery] = useState<string>("");
  const trackCatalogs = useMemo(() => {
    const cache = new Map<string, GraduatedChapterExerciseCard[]>();
    return (row: ChapterMatrixRow) => {
      let list = cache.get(row.chapterNumber);
      if (!list) {
        list = buildChapterGraduatedExercisesCatalog(row);
        cache.set(row.chapterNumber, list);
      }
      return list;
    };
  }, [chaptersMatrix]);
  const isBankSearchActive = bankSearchQuery.trim().length >= 2;
  const bankSearchHits = useMemo(
    () =>
      isBankSearchActive
        ? searchTrackExerciseBank(chaptersMatrix, bankSearchQuery, {
            starLevel: starFilter === "ALL" ? undefined : starFilter,
            catalogOf: trackCatalogs,
          })
        : [],
    [isBankSearchActive, chaptersMatrix, bankSearchQuery, starFilter, trackCatalogs]
  );
  const openSearchHitInChapter = (chapterNumber: string, exerciseNumber: number) => {
    const idx = chaptersMatrix.findIndex((c) => c.chapterNumber === chapterNumber);
    if (idx < 0) return;
    setSelectedChapterIdx(idx);
    setStarFilter("ALL");
    setExpandedExerciseNums([exerciseNumber]);
    setBankSearchQuery("");
  };

  const planning14208Slots = useMemo(
    () => buildOfficial14208PlanningSchedule(currentTrack),
    [currentTrack]
  );

  const nationalExamsCatalog = useMemo(() => buildNationalBacExamsCatalog(), []);
  const filteredNationalExams = useMemo(() => {
    if (nationalAxisFilter === "ALL") return nationalExamsCatalog;
    return nationalExamsCatalog.filter((item) =>
      item.axes.some((ax) => ax.axisId === nationalAxisFilter)
    );
  }, [nationalExamsCatalog, nationalAxisFilter]);

  if (!isOpen) return null;

  const handleSaveTeacherConfig = () => {
    try {
      localStorage.setItem(TEACHER_MODE_STORAGE_KEY, JSON.stringify(teacherConfig));
    } catch {
      // ignore
    }
    const classesNote =
      teacherConfig.selectedClasses.length > 0
        ? `الأقسام: ${teacherConfig.selectedClasses.join(" · ")}`
        : undefined;
    onUpdateTeacherMetadata({
      prof: teacherConfig.profAr || profName,
      school: teacherConfig.schoolAr || schoolName,
      year: teacherConfig.academicYear || year,
      direction: teacherConfig.cityAr || directionName,
      customHeaderNote:
        teacherConfig.printVersion === "TEACHER" ? classesNote : undefined,
      watermarkText: teacherConfig.watermarkText.trim(),
      twoColumns: teacherConfig.twoColumns,
      includeCorrection: teacherConfig.printVersion === "TEACHER" && teacherConfig.includeCorrection,
    });
    setSavedBannerVisible(true);
    window.setTimeout(() => setSavedBannerVisible(false), 2600);
  };

  const toggleClassBadge = (classLabelAr: string) => {
    setTeacherConfig((prev) => {
      const exists = prev.selectedClasses.includes(classLabelAr);
      return {
        ...prev,
        selectedClasses: exists
          ? prev.selectedClasses.filter((c) => c !== classLabelAr)
          : [...prev.selectedClasses, classLabelAr],
      };
    });
  };

  const toggleExerciseNumber = (num: number) => {
    setTeacherConfig((prev) => {
      const exists = prev.selectedExerciseNumbers.includes(num);
      const next = exists
        ? prev.selectedExerciseNumbers.filter((n) => n !== num)
        : [...prev.selectedExerciseNumbers, num].sort((a, b) => a - b);
      return {
        ...prev,
        selectedExerciseNumbers: next.length > 0 ? next : [1],
      };
    });
  };

  const handleLaunchChapterResource = (
    row: ChapterMatrixRow,
    action: "FICHE_PLANIFICATION" | "COURS_SYNTHESE" | "SERIE_GRADUEE" | "DEVOIR_SURVEILLE",
    lang: DocLanguage,
    withSolutions = false,
    landscapeFiche = false
  ) => {
    const base = buildChapterActionLaunchPayload({
      row,
      action,
      lang,
      starFilter,
    });
    const adaptedLesson: LessonItem = {
      ...row.lesson,
      hours: `${teacherConfig.adaptiveLessonHours}h`,
    };
    onLaunchDocumentAction({
      ...base,
      customLessons: [adaptedLesson],
      includeDetailedSolutions: withSolutions,
      pageOrientation: landscapeFiche ? "LANDSCAPE" : "PORTRAIT",
      serieExerciseCount: Math.min(10, Math.max(3, teacherConfig.selectedExerciseNumbers.length)),
      customDocTitle:
        action === "FICHE_PLANIFICATION"
          ? lang === "FR"
            ? `Fiche de Planification ${row.chapterNumber} — ${row.lesson.lessonFr}`
            : `جذاذة التخطيط ${row.chapterNumber} — ${row.lesson.lessonAr}`
          : action === "SERIE_GRADUEE"
          ? lang === "FR"
            ? `Série Corrigée Graduée (★ → ★★★★) — Chapitre ${row.chapterNumber}`
            : `السلسلة المصححة المتدرجة (★ ← ★★★★) — الفصل ${row.chapterNumber}`
          : undefined,
      customDocSubtitle:
        teacherConfig.selectedClasses.length > 0
          ? `الأقسام: ${teacherConfig.selectedClasses.join(" · ")} | المدة: ${teacherConfig.adaptiveLessonHours} س`
          : undefined,
    });
    onClose();
  };

  const handleLaunchPlanningSlot = (slot: Planning14208Slot, withSolutions: boolean) => {
    onLaunchDocumentAction({
      activeModule: slot.kind === "DM" ? "DM_SERIE" : "DS_142_08",
      dmSubType: slot.kind === "DM" ? "DEVOIR_MAISON" : undefined,
      docLang: currentTrack.system === "MISSION_FRANCAISE" ? "FR" : "AR",
      semester: slot.semester,
      dsKey: slot.dsKey,
      selectedLessonIdx: 0,
      customLessons: slot.chapters.map((c) => c.lesson),
      n1: 45,
      n2: 35,
      n3: 20,
      includeDetailedSolutions: withSolutions,
      customDocTitle: `${slot.titleAr} — ${currentTrack.labelAr}`,
      customDocSubtitle: `${slot.timingAr} · المدة: ${slot.durationAr}`,
    });
    onClose();
  };

  const handleLaunchNationalExam = (exam: NationalBacExamItem, withCorrection: boolean) => {
    onSelectTrack(exam.trackCode);
    onLaunchDocumentAction({
      activeModule: "DS_142_08",
      docLang: "AR",
      semester: "S2",
      dsKey: "DS3",
      selectedLessonIdx: 0,
      customLessons: exam.axes.map((a) => ({
        ...a.lesson,
        weight: Math.round((a.points / 20) * 100),
      })),
      n1: 35,
      n2: 45,
      n3: 20,
      includeDetailedSolutions: withCorrection,
      customDocTitle: `الامتحان الوطني الموحد للبكالوريا — الدورة العادية ${exam.year}`,
      customDocSubtitle: `مسلك العلوم التجريبية (ع.ف / ع.ح.أ) · المدة: 3 ساعات · المعامل: 7`,
    });
    onClose();
  };

  const formatTimer = (totalSec: number) => {
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const nationalTracks = Object.values(CURRICULUM_DB).filter(
    (t) => t.system !== "MISSION_FRANCAISE"
  );
  const missionTracks = Object.values(CURRICULUM_DB).filter(
    (t) => t.system === "MISSION_FRANCAISE"
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto no-print"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-space-hub-title"
    >
      <div className="bg-white w-full max-w-7xl rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* الشريط العلوي للنافذة */}
        <div className="px-5 py-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300 shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 id="teacher-space-hub-title" className="text-base sm:text-lg font-black tracking-tight">
                فضاء الأساتذة الشامل — الدروس التكيفية (N1/N2/N3)، الجذاذات، السلاسل (★ ← ★★★★) ووضع الأستاذ
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                جميع المسالك الـ {globalStats.totalTracks} مفعّلة بالكامل · {globalStats.totalFichesBilingual} جذاذة تخطيط (AR + FR) · {globalStats.totalCorrectedExercises.toLocaleString("en-US")} تمريناً مصححاً · الامتحانات الوطنية 2008–2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
            >
              <X className="w-4 h-4" />
              <span>إغلاق</span>
            </button>
          </div>
        </div>

        {/* شريط اختيار المسلك السريع (جميع المسالك مفعلة بدون "قريباً") + التبويبات الستة */}
        <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          {/* التبويبات الرئيسية الستة */}
          <div className="flex flex-wrap items-center gap-1 bg-slate-200/75 p-1 rounded-xl">
            {(
              [
                {
                  id: "CHAPTERS_MATRIX",
                  label: "1. مصفوفة الفصول والجذاذات",
                  icon: BookOpen,
                },
                {
                  id: "ADAPTIVE_COURSE_N123",
                  label: "2. الدرس التكيفي (N1 / N2 / N3)",
                  icon: Layers,
                },
                {
                  id: "EXERCISES_BANK_442",
                  label: "3. بنك التمارين المصححة (★←★★★★)",
                  icon: Star,
                },
                {
                  id: "TEACHER_PRINT_MODE",
                  label: "4. وضع الأستاذ وتكييف الساعات",
                  icon: UserCheck,
                },
                {
                  id: "PLANNING_142_08",
                  label: "5. برمجة الفروض 142-08",
                  icon: Calendar,
                },
                {
                  id: "NATIONAL_EXAMS_ARCHIVE",
                  label: "6. الامتحانات الوطنية 2008–2026",
                  icon: Award,
                },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`h-7.5 px-2.5 rounded-lg text-[11.5px] font-black flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-slate-900 text-white shadow-xs"
                      : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-teal-300" : "text-teal-700"}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* مبدل المسلك المباشر (19 مسلكاً مفعلاً بالكامل) */}
          <div className="flex items-center gap-2">
            <label htmlFor="teacher-space-track-select" className="text-xs font-bold text-slate-600 whitespace-nowrap">
              المسلك النشط ({chaptersMatrix.length} فصلاً):
            </label>
            <select
              id="teacher-space-track-select"
              value={currentTrack.code}
              onChange={(e) => {
                onSelectTrack(e.target.value);
                setSelectedChapterIdx(0);
              }}
              className="h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-xs font-black text-slate-900 cursor-pointer"
            >
              <optgroup label="المنهاج المغربي الرسمي (14 مسلكاً — مفعّلة بالكامل)">
                {nationalTracks.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.labelAr} ({t.code})
                  </option>
                ))}
              </optgroup>
              <optgroup label="البعثة الفرنسية AEFE (5 مسالك — مفعّلة بالكامل)">
                {missionTracks.map((t) => (
                  <option key={t.code} value={t.code}>
                    {t.labelFr} ({t.code})
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* محتوى التبويب المختار */}
        <div ref={modalBodyRef} className="p-5 overflow-y-auto flex-1 space-y-5">
          {/* =================================================================
              التبويب 1: مصفوفة الفصول والجذاذات والسلاسل (★ ← ★★★★)
             ================================================================= */}
          {activeTab === "CHAPTERS_MATRIX" && (
            <div className="space-y-4">
              {/* شريط التصفية حسب الدورة ومستوى الصعوبة بالنجوم */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-600">الدورة:</span>
                  {(
                    [
                      { id: "ALL", label: `كل الفصول (${chaptersMatrix.length})` },
                      {
                        id: "S1",
                        label: `الدورة الأولى (${chaptersMatrix.filter((c) => c.semester === "S1").length})`,
                      },
                      {
                        id: "S2",
                        label: `الدورة الثانية (${chaptersMatrix.filter((c) => c.semester === "S2").length})`,
                      },
                    ] as const
                  ).map((semOpt) => (
                    <button
                      key={semOpt.id}
                      type="button"
                      onClick={() => setSemesterFilter(semOpt.id)}
                      className={`h-7 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                        semesterFilter === semOpt.id
                          ? "bg-slate-900 text-white"
                          : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {semOpt.label}
                    </button>
                  ))}
                </div>

                {/* فلتر مستويات النجوم ★ إلى ★★★★ (تكييف مستوى القسم N1/N2/N3) */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-600">مستوى القسم للسلسلة:</span>
                  {(
                    [
                      { id: "ALL", label: "الكل (★←★★★★)" },
                      { id: 1, label: "★ تطبيق مباشر (N1)" },
                      { id: 2, label: "★★ اعتيادي (N1/N2)" },
                      { id: 3, label: "★★★ استدلال (N2)" },
                      { id: 4, label: "★★★★ تحديات (N3)" },
                    ] as const
                  ).map((st) => (
                    <button
                      key={String(st.id)}
                      type="button"
                      onClick={() => setStarFilter(st.id)}
                      className={`h-7 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                        starFilter === st.id
                          ? "bg-amber-500 text-slate-950 font-black"
                          : "bg-white text-slate-700 border border-slate-200 hover:bg-amber-50"
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* جدول الفصول على غرار فضاء الأساتذة مع أزرار فورية لكل مورد */}
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-700 border-b border-slate-200 font-black">
                        <th className="py-2.5 px-3 w-14 text-center">الفصل</th>
                        <th className="py-2.5 px-3">عنوان الفصل والقدرات المنتظرة</th>
                        <th className="py-2.5 px-3 text-center">جذاذة التخطيط (A4)</th>
                        <th className="py-2.5 px-3 text-center">الدرس التكيفي (N1/N2/N3)</th>
                        <th className="py-2.5 px-3 text-center">السلسلة المتدرجة ★ ← ★★★★</th>
                        <th className="py-2.5 px-3 text-center">تخصيص الساعات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/80">
                      {filteredChapters.map((row) => {
                        const globalIdx = chaptersMatrix.findIndex(
                          (c) => c.chapterNumber === row.chapterNumber
                        );
                        return (
                          <tr
                            key={`${row.semester}_${row.dsKey}_${row.chapterNumber}`}
                            className="hover:bg-slate-50/90 transition"
                          >
                            <td className="py-3 px-3 text-center font-mono font-black text-sm text-teal-800 tabular-nums">
                              {row.chapterNumber}
                            </td>
                            <td className="py-3 px-3">
                              <div className="font-black text-slate-900 text-xs sm:text-sm">
                                {row.lesson.lessonAr}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">
                                {row.lesson.lessonFr} · {row.semester === "S1" ? "الدورة 1" : "الدورة 2"} ({row.dsKey}) · الغلاف الرسمي:{" "}
                                <span className="font-mono font-bold text-slate-700">{row.recommendedHours}h</span> · {row.seriesExerciseCount} تمريناً (★{row.star1Count} · ★★{row.star2Count} · ★★★{row.star3Count} · ★★★★{row.star4Count})
                              </div>
                            </td>

                            {/* عمود جذاذة التخطيط FR / AR */}
                            <td className="py-3 px-3 text-center">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLaunchChapterResource(row, "FICHE_PLANIFICATION", "AR", false, true)
                                  }
                                  className="h-7 px-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-black text-[11px] cursor-pointer transition"
                                  title="فتح جذاذة التخطيط بالعربية (A4 أفقي قابل للتعديل والطباعة)"
                                >
                                  جذاذة AR
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLaunchChapterResource(row, "FICHE_PLANIFICATION", "FR", false, true)
                                  }
                                  className="h-7 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-950 text-white font-black text-[11px] cursor-pointer transition"
                                  title="Ouvrir la fiche de planification en Français (A4 paysage)"
                                >
                                  FR
                                </button>
                              </div>
                            </td>

                            {/* عمود الدرس والأنشطة بـ 3 مستويات N1/N2/N3 */}
                            <td className="py-3 px-3 text-center">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedChapterIdx(Math.max(0, globalIdx));
                                    setCourseSubMode("FULL_COURSE");
                                    setActiveTab("ADAPTIVE_COURSE_N123");
                                  }}
                                  className="h-7 px-2.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-950 border border-indigo-200 font-black text-[11px] cursor-pointer transition"
                                  title="فتح الدرس المهيكل بثلاثة مستويات للقسم (N1 / N2 / N3) مع الأنشطة والتعاريف والأمثلة المحلولة"
                                >
                                  الدرس N1·N2·N3
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedChapterIdx(Math.max(0, globalIdx));
                                    setCourseSubMode("DISCOVERY_ACTIVITIES_SHEET");
                                    setActiveTab("ADAPTIVE_COURSE_N123");
                                  }}
                                  className="h-7 px-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 font-black text-[11px] cursor-pointer transition"
                                  title="فتح ورقة الأنشطة البنائية والتطبيقات الفورية مع الإحالة على تمارين السلسلة"
                                >
                                  الأنشطة
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLaunchChapterResource(row, "COURS_SYNTHESE", "AR", false, false)
                                  }
                                  className="h-7 px-2 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-bold text-[11px] cursor-pointer transition"
                                  title="تحميل ملخص الدرس والأنشطة مباشرة في ورقة المعاينة A4"
                                >
                                  A4 AR
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLaunchChapterResource(row, "COURS_SYNTHESE", "FR", false, false)
                                  }
                                  className="h-7 px-2 rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 font-bold text-[11px] cursor-pointer transition"
                                >
                                  FR
                                </button>
                              </div>
                            </td>

                            {/* عمود السلسلة المصححة بأربعة مستويات */}
                            <td className="py-3 px-3 text-center">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedChapterIdx(Math.max(0, globalIdx));
                                    setActiveTab("EXERCISES_BANK_442");
                                  }}
                                  className="h-7 px-2.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 font-black text-[11px] cursor-pointer transition"
                                  title="استعراض تمارين الدرس المصنفة من ★ إلى ★★★★ مع عناصر الإجابة"
                                >
                                  تمارين ★ ← ★★★★
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLaunchChapterResource(row, "SERIE_GRADUEE", "AR", true, false)
                                  }
                                  className="h-7 px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-[11px] cursor-pointer transition"
                                  title="توليد السلسلة المصححة في ورقة المعاينة A4"
                                >
                                  A4 AR
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleLaunchChapterResource(row, "SERIE_GRADUEE", "FR", true, false)
                                  }
                                  className="h-7 px-2 rounded-lg bg-white hover:bg-amber-50 text-amber-950 border border-amber-300 font-black text-[11px] cursor-pointer transition"
                                >
                                  FR
                                </button>
                              </div>
                            </td>

                            {/* تخصيص الساعات ووضع الأستاذ لهذا الفصل */}
                            <td className="py-3 px-3 text-center">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedChapterIdx(Math.max(0, globalIdx));
                                  setActiveTab("TEACHER_PRINT_MODE");
                                }}
                                className="h-7 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer transition"
                              >
                                <Sliders className="w-3 h-3 text-teal-700" />
                                <span>تكييف ({row.recommendedHours}س)</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =================================================================
              التبويب 2: الدرس التكيفي بثلاثة مستويات للقسم (N1 / N2 / N3) + ورقة الأنشطة البنائية والتطبيقات
             ================================================================= */}
          {activeTab === "ADAPTIVE_COURSE_N123" && activeChapterRow && (
            <div className="space-y-4">
              {/* شريط التحكم في الفصل ونمط العرض (الدرس التكيفي / ورقة الأنشطة والتطبيقات) ومستوى القسم (N1 / N2 / N3) */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <label className="text-xs font-black text-slate-800">الفصل:</label>
                  <select
                    value={selectedChapterIdx}
                    onChange={(e) => setSelectedChapterIdx(Number(e.target.value))}
                    className="h-8 px-3 rounded-lg bg-white border border-slate-300 text-xs font-black text-slate-900 cursor-pointer"
                  >
                    {chaptersMatrix.map((c, i) => (
                      <option key={c.chapterNumber} value={i}>
                        {c.chapterNumber}. {c.lesson.lessonAr} — {c.lesson.lessonFr}
                      </option>
                    ))}
                  </select>

                  {/* مبدل النمط: الدرس التكيفي الكامل مقابل ورقة الأنشطة والتطبيقات الفورية */}
                  <div className="inline-flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setCourseSubMode("FULL_COURSE")}
                      className={`h-7 px-2.5 rounded-lg text-xs font-black transition cursor-pointer ${
                        courseSubMode === "FULL_COURSE"
                          ? "bg-teal-700 text-white"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      📘 الدرس التكيفي (N1 / N2 / N3)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCourseSubMode("DISCOVERY_ACTIVITIES_SHEET")}
                      className={`h-7 px-2.5 rounded-lg text-xs font-black transition cursor-pointer ${
                        courseSubMode === "DISCOVERY_ACTIVITIES_SHEET"
                          ? "bg-amber-500 text-slate-950"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      🔍 ورقة الأنشطة البنائية والتطبيقات الفورية ({discoveryActivitiesSheet.length})
                    </button>
                  </div>

                  {/* مبدل مستوى القسم N1 / N2 / N3 */}
                  {courseSubMode === "FULL_COURSE" && (
                    <div className="inline-flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                      {(
                        [
                          {
                            id: "N1",
                            badge: "N1",
                            desc: "كل أنشطة الاكتشاف خطوة بخطوة (100%)",
                          },
                          {
                            id: "N2",
                            badge: "N2",
                            desc: "نشاط من كل نشاطين (50% اكتشاف)",
                          },
                          {
                            id: "N3",
                            badge: "N3",
                            desc: "الأنشطة المفتاحية فقط (≈10% درس مباشر)",
                          },
                        ] as const
                      ).map((lvl) => (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setAdaptiveCourseLevel(lvl.id)}
                          className={`h-7 px-2.5 rounded-lg text-xs font-black transition cursor-pointer ${
                            adaptiveCourseLevel === lvl.id
                              ? "bg-slate-900 text-white shadow-2xs"
                              : "text-slate-700 hover:bg-slate-100"
                          }`}
                          title={lvl.desc}
                        >
                          {lvl.badge}: {lvl.desc}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {/* مبدل لغة الدرس AR / FR */}
                  <div className="inline-flex items-center bg-white p-0.5 rounded-lg border border-slate-200">
                    {(["AR", "FR"] as const).map((lng) => (
                      <button
                        key={lng}
                        type="button"
                        onClick={() => setCoursePreviewLang(lng)}
                        className={`h-6.5 px-2.5 rounded-md text-xs font-black cursor-pointer transition ${
                          coursePreviewLang === lng
                            ? "bg-teal-700 text-white"
                            : "text-slate-600 hover:text-slate-950"
                        }`}
                      >
                        {lng === "AR" ? "العربية AR" : "Français FR"}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAllCourseSolutions((v) => !v)}
                    className="h-7.5 px-3 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold cursor-pointer transition"
                  >
                    {showAllCourseSolutions ? "إخفاء حلول الأنشطة والتطبيقات" : "عرض جميع التصحيحات"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleLaunchChapterResource(
                        activeChapterRow,
                        "COURS_SYNTHESE",
                        coursePreviewLang,
                        showAllCourseSolutions,
                        false
                      )
                    }
                    className="h-7.5 px-3 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer transition"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>
                      {courseSubMode === "DISCOVERY_ACTIVITIES_SHEET"
                        ? "تصدير الأنشطة والتطبيقات إلى ورقة A4"
                        : `تصدير الدرس (${adaptiveCourseLevel}) إلى ورقة المعاينة A4`}
                    </span>
                  </button>
                </div>
              </div>

              <ThreeLevelSummaryPanel
                lesson={activeChapterRow.lesson}
                track={currentTrack}
                lang={coursePreviewLang}
                profile={{
                  prof: coursePreviewLang === "FR" ? teacherConfig.profFr || teacherConfig.profAr : teacherConfig.profAr || profName,
                  school: coursePreviewLang === "FR" ? teacherConfig.schoolFr || teacherConfig.schoolAr : teacherConfig.schoolAr || schoolName,
                  city: coursePreviewLang === "FR" ? teacherConfig.cityFr : teacherConfig.cityAr,
                  year: teacherConfig.academicYear || year,
                  watermarkText: teacherConfig.watermarkText,
                }}
              />

              {courseSubMode === "DISCOVERY_ACTIVITIES_SHEET" ? (
                /* ورقة الأنشطة البنائية والتطبيقات الفورية مع الإحالة على تمارين السلسلة */
                <div
                  className="space-y-4"
                  dir={coursePreviewLang === "FR" ? "ltr" : "rtl"}
                >
                  {discoveryActivitiesSheet.map((item) => (
                    <div
                      key={item.activityNumber}
                      className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                        <h4 className="text-sm font-black text-slate-950 flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-xs">
                            {item.sectionRoman}
                          </span>
                          <span>
                            {coursePreviewLang === "FR" ? item.titleFr : item.titleAr}
                          </span>
                        </h4>
                        <button
                          type="button"
                          onClick={() => setActiveTab("EXERCISES_BANK_442")}
                          className="text-xs font-black text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-2.5 py-1 rounded-lg cursor-pointer transition"
                        >
                          🎯{" "}
                          {coursePreviewLang === "FR"
                            ? item.linkedSeriesExerciseLabelFr
                            : item.linkedSeriesExerciseLabelAr}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        {/* عمود نشاط الاكتشاف + الحل */}
                        <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2">
                          <div className="font-black text-amber-950 flex items-center justify-between">
                            <span>
                              🔍{" "}
                              {coursePreviewLang === "FR"
                                ? `Activité ${item.activityNumber} (Découverte)`
                                : `نشاط الاكتشاف ${item.activityNumber}`}
                            </span>
                            <span className="text-[11px] font-mono text-amber-800">20 min</span>
                          </div>
                          <div className="text-slate-800 leading-relaxed">
                            <MathText
                              text={
                                coursePreviewLang === "FR"
                                  ? item.discoveryStatementFr
                                  : item.discoveryStatementAr
                              }
                            />
                          </div>
                          {showAllCourseSolutions && (
                            <div className="p-2.5 rounded-lg bg-white border border-amber-200/80 text-slate-700">
                              <span className="font-black text-teal-800">
                                {coursePreviewLang === "FR"
                                  ? "Corrigé de l'activité : "
                                  : "تصحيح النشاط: "}
                              </span>
                              <MathText
                                text={
                                  coursePreviewLang === "FR"
                                    ? item.discoverySolutionFr
                                    : item.discoverySolutionAr
                                }
                              />
                            </div>
                          )}
                        </div>

                        {/* عمود التطبيق الفوري + تصحيحه */}
                        <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-2">
                          <div className="font-black text-emerald-950 flex items-center justify-between">
                            <span>
                              ✍️{" "}
                              {coursePreviewLang === "FR"
                                ? `Application immédiate ${item.activityNumber}`
                                : `تطبيق فوري ${item.activityNumber} (تثبيت المفهوم)`}
                            </span>
                            <span className="text-[11px] font-mono text-emerald-800">15 min</span>
                          </div>
                          <div className="text-slate-900 font-bold leading-relaxed">
                            <MathText
                              text={
                                coursePreviewLang === "FR"
                                  ? item.immediateApplicationFr
                                  : item.immediateApplicationAr
                              }
                            />
                          </div>
                          {showAllCourseSolutions && (
                            <div className="p-2.5 rounded-lg bg-white border border-emerald-200/80 text-slate-700">
                              <span className="font-black text-emerald-800">
                                {coursePreviewLang === "FR"
                                  ? "Corrigé de l'application : "
                                  : "تصحيح التطبيق: "}
                              </span>
                              <MathText
                                text={
                                  coursePreviewLang === "FR"
                                    ? item.applicationSolutionFr
                                    : item.applicationSolutionAr
                                }
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* عرض فقرات الدرس المؤطرة (نشاط + الحل · تعريف · خاصية · طريقة · مثال محلول) */
                <div
                  className="space-y-4"
                  dir={coursePreviewLang === "FR" ? "ltr" : "rtl"}
                >
                  {adaptiveCourseBlocks.map((block) => (
                    <div
                      key={block.sectionIndex}
                      className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 shadow-2xs"
                    >
                      <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                        <h4 className="text-sm font-black text-slate-950 flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono text-xs">
                            {block.sectionRoman}
                          </span>
                          <span>
                            {coursePreviewLang === "FR" ? block.capacityFr : block.capacityAr}
                          </span>
                        </h4>
                        <span className="text-[11px] font-bold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-md">
                          {block.includeDiscoveryActivity
                            ? coursePreviewLang === "FR"
                              ? `Activité incluse (${adaptiveCourseLevel})`
                              : `نشاط الاكتشاف مدمج (${adaptiveCourseLevel})`
                            : coursePreviewLang === "FR"
                            ? `Cours direct sans activité (${adaptiveCourseLevel})`
                            : `درس مباشر بدون نشاط تمهيدي (${adaptiveCourseLevel})`}
                        </span>
                      </div>

                      {/* 1. إطار نشاط الاكتشاف + الحل (يظهر حسب مستوى القسم N1/N2/N3) */}
                      {block.includeDiscoveryActivity && (
                        <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 space-y-2 text-xs">
                          <div className="font-black text-amber-950">
                            {coursePreviewLang === "FR"
                              ? "🔍 Activité de découverte"
                              : "🔍 نشاط الاكتشاف البنائي"}
                          </div>
                          <div className="text-slate-800 leading-relaxed">
                            <MathText
                              text={
                                coursePreviewLang === "FR"
                                  ? block.activityBlock.statementFr
                                  : block.activityBlock.statementAr
                              }
                            />
                          </div>
                          {showAllCourseSolutions && (
                            <div className="p-2.5 rounded-lg bg-white border border-amber-200/80 text-slate-700">
                              <span className="font-black text-teal-800">
                                {coursePreviewLang === "FR" ? "Corrigé : " : "الحل المفصل: "}
                              </span>
                              <MathText
                                text={
                                  coursePreviewLang === "FR"
                                    ? block.activityBlock.solutionFr
                                    : block.activityBlock.solutionAr
                                }
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {/* 2. إطار التعريف + 3. إطار الخاصية */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-teal-50/60 border border-teal-200 space-y-1">
                          <div className="font-black text-teal-950">
                            📘{" "}
                            {coursePreviewLang === "FR"
                              ? block.definitionBlock.titleFr
                              : block.definitionBlock.titleAr}
                          </div>
                          <div className="text-slate-800 leading-relaxed">
                            <MathText
                              text={
                                coursePreviewLang === "FR"
                                  ? block.definitionBlock.contentFr
                                  : block.definitionBlock.contentAr
                              }
                            />
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-1">
                          <div className="font-black text-indigo-950">
                            📐{" "}
                            {coursePreviewLang === "FR"
                              ? block.propertyBlock.titleFr
                              : block.propertyBlock.titleAr}
                          </div>
                          <div className="text-slate-800 leading-relaxed">
                            <MathText
                              text={
                                coursePreviewLang === "FR"
                                  ? block.propertyBlock.contentFr
                                  : block.propertyBlock.contentAr
                              }
                            />
                          </div>
                        </div>
                      </div>

                      {/* 4. إطار الطريقة + 5. إطار المثال المحلول */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                          <div className="font-black text-slate-900">
                            🧭 {coursePreviewLang === "FR" ? "Méthode pratique" : "طريقة العمل المنهجية"}
                          </div>
                          <ul className="space-y-1 text-slate-700">
                            {(coursePreviewLang === "FR"
                              ? block.methodBlock.stepsFr
                              : block.methodBlock.stepsAr
                            ).map((st, idx) => (
                              <li key={idx}>
                                <MathText text={st} />
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 space-y-1.5">
                          <div className="font-black text-emerald-950">
                            ✅ {coursePreviewLang === "FR" ? "Exemple résolu" : "مثال تطبيقي محلول"}
                          </div>
                          <div className="text-slate-900 font-bold">
                            <MathText
                              text={
                                coursePreviewLang === "FR"
                                  ? block.solvedExampleBlock.questionFr
                                  : block.solvedExampleBlock.questionAr
                              }
                            />
                          </div>
                          {showAllCourseSolutions && (
                            <div className="p-2 rounded-lg bg-white border border-emerald-200/80 text-slate-700">
                              <span className="font-black text-emerald-800">
                                {coursePreviewLang === "FR" ? "Solution : " : "حل المثال: "}
                              </span>
                              <MathText
                                text={
                                  coursePreviewLang === "FR"
                                    ? block.solvedExampleBlock.solutionFr
                                    : block.solvedExampleBlock.solutionAr
                                }
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* =================================================================
              التبويب 3: بنك التمارين المصححة خطوة بخطوة (★ إلى ★★★★ + نمط الوطني)
             ================================================================= */}
          {activeTab === "EXERCISES_BANK_442" && activeChapterRow && (
            <div className="space-y-4">
              {/* البحث في كل فصول المسلك */}
              <div className="flex items-center gap-2">
                <input
                  type="search"
                  value={bankSearchQuery}
                  onChange={(e) => setBankSearchQuery(e.target.value)}
                  placeholder="🔎 ابحث في كل فصول المسلك… (مثال: اشتقاق، limite، ln، متتالية)"
                  aria-label="البحث في بنك التمارين"
                  className="flex-1 h-9 px-3 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:border-indigo-500"
                />
                {isBankSearchActive && (
                  <span className="text-xs font-black text-indigo-900 shrink-0">
                    {formatArabicExercisesCount(bankSearchHits.length)}
                  </span>
                )}
              </div>

              {/* شريط الفلترة لبنك التمارين */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <label className="text-xs font-black text-slate-800">الفصل:</label>
                  <select
                    value={selectedChapterIdx}
                    onChange={(e) => setSelectedChapterIdx(Number(e.target.value))}
                    className="h-8 px-3 rounded-lg bg-white border border-slate-300 text-xs font-black text-slate-900 cursor-pointer"
                  >
                    {chaptersMatrix.map((c, i) => (
                      <option key={c.chapterNumber} value={i}>
                        {c.chapterNumber}. {c.lesson.lessonAr}
                      </option>
                    ))}
                  </select>

                  <div className="flex flex-wrap items-center gap-1">
                    {(
                      [
                        { id: "ALL", label: `كل المستويات (${chapterExercisesAll.length})` },
                        { id: 1, label: `★ N1 تطبيق مباشر (${chapterExercisesAll.filter((e) => e.starLevel === 1).length})` },
                        { id: 2, label: `★★ N1 عدة خطوات (${chapterExercisesAll.filter((e) => e.starLevel === 2).length})` },
                        { id: 3, label: `★★★ N2 وضعية مألوفة (${chapterExercisesAll.filter((e) => e.starLevel === 3).length})` },
                        { id: 4, label: `★★★★ N3 وضعية غير مألوفة (${chapterExercisesAll.filter((e) => e.starLevel === 4).length})` },
                      ] as const
                    ).map((st) => (
                      <button
                        key={String(st.id)}
                        type="button"
                        onClick={() => {
                          setStarFilter(st.id);
                          setOnlyBacStyleExercises(false);
                        }}
                        className={`h-7 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                          starFilter === st.id && !onlyBacStyleExercises
                            ? "bg-amber-500 text-slate-950 font-black"
                            : "bg-white text-slate-700 border border-slate-200 hover:bg-amber-50"
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedExerciseNums((prev) =>
                        prev.length >= chapterExercisesAll.length
                          ? []
                          : chapterExercisesAll.map((e) => e.exerciseNumber)
                      )
                    }
                    className="h-7.5 px-3 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold cursor-pointer"
                  >
                    {expandedExerciseNums.length >= chapterExercisesAll.length
                      ? "طي جميع التصحيحات"
                      : `فتح جميع التمارين وعناصر الإجابة (${chapterExercisesAll.length})`}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleLaunchChapterResource(
                        activeChapterRow,
                        "SERIE_GRADUEE",
                        "AR",
                        true,
                        false
                      )
                    }
                    className="h-7.5 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-300" />
                    <span>توليد السلسلة المصححة في ورقة A4</span>
                  </button>
                </div>
              </div>

              {/* سلة التمارين: سلسلة مراجعة من عدة فصول */}
              <div
                className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 space-y-2"
                aria-label="سلة التمارين"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-black text-indigo-950">
                    🧺 سلة التمارين: {formatArabicExercisesCount(trackBasket.length)}
                    {trackBasket.length > 0 &&
                      ` من ${formatArabicChaptersCount(new Set(trackBasket.map((r) => r.chapterNumber)).size)}`}
                    <span className="font-bold text-indigo-700">
                      {" "}
                      — اجمع تمارين من فصول مختلفة ثم اطبعها سلسلة مراجعة واحدة
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <label className="flex items-center gap-1 text-[11px] font-bold text-indigo-900 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={teacherConfig.includeCorrection}
                        onChange={(e) =>
                          setTeacherConfig((prev) => ({ ...prev, includeCorrection: e.target.checked }))
                        }
                      />
                      مع التصحيح
                    </label>
                    <button
                      type="button"
                      disabled={trackBasket.length === 0}
                      onClick={() => printExerciseBasket("AR")}
                      className="h-7.5 px-3 rounded-lg bg-indigo-700 hover:bg-indigo-800 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-black flex items-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" /> طباعة السلة (ع)
                    </button>
                    <button
                      type="button"
                      disabled={trackBasket.length === 0}
                      onClick={() => printExerciseBasket("FR")}
                      className="h-7.5 px-3 rounded-lg bg-white hover:bg-indigo-100 disabled:opacity-40 disabled:cursor-not-allowed text-indigo-900 border border-indigo-300 text-xs font-black flex items-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" /> Imprimer (FR)
                    </button>
                    <button
                      type="button"
                      disabled={trackBasket.length === 0}
                      onClick={() =>
                        setExerciseBasket((prev) => prev.filter((r) => r.trackCode !== currentTrack.code))
                      }
                      className="h-7.5 px-2.5 rounded-lg bg-white hover:bg-rose-50 disabled:opacity-40 disabled:cursor-not-allowed text-rose-700 border border-rose-200 text-xs font-bold cursor-pointer"
                    >
                      إفراغ السلة
                    </button>
                  </div>
                </div>
                {trackBasket.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {trackBasket.map((r) => (
                      <button
                        key={`${r.chapterNumber}-${r.exerciseNumber}`}
                        type="button"
                        onClick={() => toggleBasketExercise(r.chapterNumber, r.exerciseNumber)}
                        title="إزالة من السلة"
                        className="px-2 py-0.5 rounded-md bg-white border border-indigo-200 text-[10.5px] font-bold text-indigo-900 hover:bg-rose-50 hover:border-rose-200 cursor-pointer"
                      >
                        ف{r.chapterNumber} · ت{r.exerciseNumber} ×
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* نتائج البحث في كل الفصول (تحل محل قائمة الفصل أثناء البحث) */}
              {isBankSearchActive && (
                <div className="space-y-2" aria-label="نتائج البحث في بنك التمارين">
                  {bankSearchHits.length === 0 && (
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-600 text-center">
                      لا توجد تمارين مطابقة. جرّب كلمة أخرى أو ألغِ فلتر النجوم.
                    </div>
                  )}
                  {bankSearchHits.slice(0, 60).map(({ row, exercise: ex }) => (
                    <div
                      key={`${row.chapterNumber}-${ex.exerciseNumber}`}
                      className="p-3 rounded-xl border border-slate-200 bg-white text-xs space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-white font-mono font-black">
                            ف{row.chapterNumber} · ت{ex.exerciseNumber}
                          </span>
                          <span className="font-black text-slate-900">{row.lesson.lessonAr}</span>
                          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono font-black">
                            {"★".repeat(ex.starLevel)} {ex.cognitiveBadge}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleBasketExercise(row.chapterNumber, ex.exerciseNumber)}
                            className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold cursor-pointer border transition ${
                              isInBasket(row.chapterNumber, ex.exerciseNumber)
                                ? "bg-indigo-600 text-white border-indigo-700"
                                : "bg-white text-indigo-800 border-indigo-200 hover:bg-indigo-50"
                            }`}
                          >
                            {isInBasket(row.chapterNumber, ex.exerciseNumber) ? "🧺 في السلة ✓" : "🧺 + السلة"}
                          </button>
                          <button
                            type="button"
                            onClick={() => openSearchHitInChapter(row.chapterNumber, ex.exerciseNumber)}
                            className="px-2 py-0.5 rounded-md text-[10.5px] font-bold cursor-pointer border bg-white text-teal-800 border-teal-200 hover:bg-teal-50"
                          >
                            فتح في فصله ←
                          </button>
                        </div>
                      </div>
                      <div className="text-slate-800">
                        <MathText text={ex.questionsAr[0] || ex.titleAr} />
                      </div>
                    </div>
                  ))}
                  {bankSearchHits.length > 60 && (
                    <div className="text-center text-[11px] font-bold text-slate-500">
                      تُعرض أول 60 نتيجة — دقّق البحث بكلمة إضافية.
                    </div>
                  )}
                </div>
              )}

              {/* قائمة التمارين الـ 17 مع التذكير بالدرس والتصحيح خطوة بخطوة */}
              {!isBankSearchActive && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {chapterExercisesCatalog.map((ex) => {
                  const isExpanded = expandedExerciseNums.includes(ex.exerciseNumber);
                  const isPickedForPrint = teacherConfig.selectedExerciseNumbers.includes(
                    ex.exerciseNumber
                  );
                  return (
                    <div
                      key={ex.exerciseNumber}
                      className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition space-y-2.5 text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-mono font-black flex items-center justify-center shrink-0">
                            {ex.exerciseNumber}
                          </span>
                          <div>
                            <div className="font-black text-slate-900">{ex.titleAr}</div>
                            <div className="text-[11px] text-slate-500">{ex.titleFr}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 font-mono font-black">
                            {"★".repeat(ex.starLevel)} {ex.cognitiveBadge}
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono font-bold">
                            {formatArabicQuestionsCount(ex.questionCount)}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {ex.hasInteractiveGraphTag && (
                          <span className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200 text-[10.5px] font-bold">
                            📈 منحنى تفاعلي
                          </span>
                        )}
                        {ex.tdBadgeAr && (
                          <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10.5px] font-bold">
                            🎯 {ex.tdBadgeAr}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => toggleExerciseNumber(ex.exerciseNumber)}
                          className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold cursor-pointer border transition ${
                            isPickedForPrint
                              ? "bg-emerald-50 text-emerald-900 border-emerald-300"
                              : "bg-white text-slate-600 border-slate-200"
                          }`}
                        >
                          {isPickedForPrint ? "✓ مدرج في طباعة الأستاذ" : "+ إدراج في الطباعة"}
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleBasketExercise(activeChapterRow.chapterNumber, ex.exerciseNumber)}
                          title="سلة التمارين: اجمع تمارين من عدة فصول في سلسلة مراجعة واحدة"
                          className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold cursor-pointer border transition ${
                            isInBasket(activeChapterRow.chapterNumber, ex.exerciseNumber)
                              ? "bg-indigo-600 text-white border-indigo-700"
                              : "bg-white text-indigo-800 border-indigo-200 hover:bg-indigo-50"
                          }`}
                        >
                          {isInBasket(activeChapterRow.chapterNumber, ex.exerciseNumber) ? "🧺 في السلة ✓" : "🧺 + السلة"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedExerciseNums((prev) =>
                              prev.includes(ex.exerciseNumber)
                                ? prev.filter((n) => n !== ex.exerciseNumber)
                                : [...prev, ex.exerciseNumber]
                            )
                          }
                          className="mr-auto text-teal-800 hover:underline font-bold cursor-pointer"
                        >
                          {isExpanded ? "إخفاء التذكير والتصحيح ▲" : "عرض التذكير والتصحيح خطوة بخطوة ▼"}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="pt-2 border-t border-slate-100 space-y-2">
                          <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 text-slate-800">
                            <span className="font-black text-amber-950">💡 </span>
                            <MathText text={ex.lessonReminderAr} />
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-900">
                            <div className="font-black text-slate-950 mb-1">📝 نص التمرين:</div>
                            <ol className="list-decimal pr-5 space-y-1">
                              {ex.questionsAr.map((q, qi) => (
                                <li key={qi}>
                                  <MathText text={q} />
                                </li>
                              ))}
                            </ol>
                          </div>
                          <div className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200 text-slate-800">
                            <div className="font-black text-emerald-950 mb-1">✅ عناصر الإجابة:</div>
                            {ex.hasSolutions ? (
                              <ol className="list-decimal pr-5 space-y-1">
                                {ex.solutionsAr.map((sol, si) => (
                                  <li key={si} className="whitespace-pre-line">
                                    <MathText text={sol} />
                                  </li>
                                ))}
                              </ol>
                            ) : (
                              <MathText text={ex.stepByStepSolutionAr} />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              )}
            </div>
          )}

          {/* =================================================================
              التبويب 4: وضع الأستاذ (Mode Professeur) + تكييف عدد ساعات الجذاذة
             ================================================================= */}
          {activeTab === "TEACHER_PRINT_MODE" && activeChapterRow && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* العمود الأيمن: بطاقة معلومات الأستاذ الدائمة + الأقسام + خيارات الطباعة */}
              <div className="lg:col-span-5 space-y-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                    <UserCheck className="w-4 h-4 text-teal-700" />
                    <span>معلومات الأستاذ ورأسية الوثيقة (تُحفظ تلقائياً)</span>
                  </h3>
                  {savedBannerVisible && (
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      تم الحفظ
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الأستاذ (AR)</label>
                    <input
                      type="text"
                      value={teacherConfig.profAr}
                      onChange={(e) =>
                        setTeacherConfig((p) => ({ ...p, profAr: e.target.value }))
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Professeur (FR)</label>
                    <input
                      type="text"
                      value={teacherConfig.profFr}
                      onChange={(e) =>
                        setTeacherConfig((p) => ({ ...p, profFr: e.target.value }))
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الثانوية (AR)</label>
                    <input
                      type="text"
                      value={teacherConfig.schoolAr}
                      onChange={(e) =>
                        setTeacherConfig((p) => ({ ...p, schoolAr: e.target.value }))
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Lycée (FR)</label>
                    <input
                      type="text"
                      value={teacherConfig.schoolFr}
                      onChange={(e) =>
                        setTeacherConfig((p) => ({ ...p, schoolFr: e.target.value }))
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">المدينة / المديرية</label>
                    <input
                      type="text"
                      value={teacherConfig.cityAr}
                      onChange={(e) =>
                        setTeacherConfig((p) => ({ ...p, cityAr: e.target.value }))
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">السنة الدراسية</label>
                    <input
                      type="text"
                      value={teacherConfig.academicYear}
                      onChange={(e) =>
                        setTeacherConfig((p) => ({ ...p, academicYear: e.target.value }))
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-mono font-bold"
                      dir="ltr"
                    />
                  </div>
                </div>

                {/* اختيار الأقسام السريع (+ 2 باك ع.ف، + 1 باك ع.ت...) */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    الأقسام المسندة (انقر لإضافتها في رأسية الجذاذة والسلسلة):
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {DEFAULT_MOROCCAN_CLASS_BADGES.map((badge) => {
                      const active = teacherConfig.selectedClasses.includes(badge.labelAr);
                      return (
                        <button
                          key={badge.code}
                          type="button"
                          onClick={() => toggleClassBadge(badge.labelAr)}
                          className={`h-7 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer border ${
                            active
                              ? "bg-teal-700 text-white border-teal-800"
                              : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                          }`}
                        >
                          {active ? `✓ ${badge.labelAr}` : `+ ${badge.labelAr}`}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* العلامة المائية ونسخة التلميذ/الأستاذ */}
                <div className="space-y-2.5 pt-2 border-t border-slate-200 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">
                      العلامة المائية الشفافة (اسمك أو اسم الثانوية):
                    </label>
                    <input
                      type="text"
                      value={teacherConfig.watermarkText}
                      onChange={(e) =>
                        setTeacherConfig((p) => ({ ...p, watermarkText: e.target.value }))
                      }
                      placeholder="مثال: الأستاذ قزيبر إبراهيم — ثانوية الخوارزمي"
                      className="w-full h-8 px-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-bold"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setTeacherConfig((p) => ({
                          ...p,
                          printVersion: p.printVersion === "TEACHER" ? "STUDENT" : "TEACHER",
                        }))
                      }
                      className={`h-8 px-3 rounded-lg font-bold border cursor-pointer transition ${
                        teacherConfig.printVersion === "TEACHER"
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                    >
                      {teacherConfig.printVersion === "TEACHER"
                        ? "نسخة الأستاذ (مع الرأسية والأقسام)"
                        : "نسخة التلميذ (مبسطة)"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setTeacherConfig((p) => ({
                          ...p,
                          includeCorrection: !p.includeCorrection,
                        }))
                      }
                      className={`h-8 px-3 rounded-lg font-bold border cursor-pointer transition ${
                        teacherConfig.includeCorrection
                          ? "bg-teal-700 text-white border-teal-800"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                    >
                      {teacherConfig.includeCorrection ? "✓ مع التصحيح المفصل" : "بدون تصحيح"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setTeacherConfig((p) => ({ ...p, twoColumns: !p.twoColumns }))
                      }
                      className={`h-8 px-3 rounded-lg font-bold border flex items-center gap-1 cursor-pointer transition ${
                        teacherConfig.twoColumns
                          ? "bg-indigo-700 text-white border-indigo-800"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                    >
                      <Columns2 className="w-3.5 h-3.5" />
                      <span>عمودان</span>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSaveTeacherConfig}
                  className="w-full h-9 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition shadow-xs"
                >
                  <Check className="w-4 h-4" />
                  <span>حفظ معلومات الأستاذ وتطبيقها على كل الجذاذات والسلاسل</span>
                </button>
              </div>

              {/* العمود الأيسر: تكييف عدد ساعات الدرس (6س ← 13س) + انتقاء تمارين السلسلة (1..17) */}
              <div className="lg:col-span-7 space-y-4">
                {/* اختيار الفصل المراد تكييفه */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-black text-slate-900">
                      الفصل المختار للتكييف والطباعة:
                    </label>
                    <select
                      value={selectedChapterIdx}
                      onChange={(e) => setSelectedChapterIdx(Number(e.target.value))}
                      className="h-8 px-3 rounded-lg bg-slate-50 border border-slate-300 text-xs font-black text-slate-900 cursor-pointer"
                    >
                      {chaptersMatrix.map((c, i) => (
                        <option key={c.chapterNumber} value={i}>
                          الفصل {c.chapterNumber}: {c.lesson.lessonAr} ({c.recommendedHours}س مقترحة)
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* شريط الساعات التكيفي: كم ساعة لديك لهذا الدرس؟ */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-700">
                        كم ساعة لديك لهذا الدرس؟ (تتكيف الأنشطة والأمثلة والحصص تلقائياً):
                      </span>
                      <label className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-800 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={teacherConfig.includeExerciseSessionHours}
                          onChange={(e) =>
                            setTeacherConfig((p) => ({
                              ...p,
                              includeExerciseSessionHours: e.target.checked,
                            }))
                          }
                          className="rounded border-slate-300"
                        />
                        <span>إدراج حصة التمارين في آخر الفصل (2–3 ساعات)</span>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {Array.from(
                        { length: activeChapterRow.maxHours - activeChapterRow.minHours + 1 },
                        (_, idx) => activeChapterRow.minHours + idx
                      ).map((h) => {
                        const isRec = h === activeChapterRow.recommendedHours;
                        const isSelected = h === teacherConfig.adaptiveLessonHours;
                        return (
                          <button
                            key={h}
                            type="button"
                            onClick={() =>
                              setTeacherConfig((p) => ({ ...p, adaptiveLessonHours: h }))
                            }
                            className={`h-8 px-3 rounded-lg text-xs font-mono font-black transition cursor-pointer border ${
                              isSelected
                                ? "bg-slate-900 text-white border-slate-900"
                                : isRec
                                ? "bg-emerald-50 text-emerald-900 border-emerald-400"
                                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                            }`}
                          >
                            {h}س {isRec ? "✓ المقترحة" : ""}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* معاينة توزيع الحصص المتكيف */}
                  <div className="space-y-1.5 pt-2">
                    <div className="text-xs font-black text-slate-800">
                      توزيع الحصص المتكيف ({adaptiveSessionsPlan.length} حصص · المجموع{" "}
                      {teacherConfig.adaptiveLessonHours} ساعات):
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {adaptiveSessionsPlan.map((sess) => (
                        <div
                          key={sess.sessionNumber}
                          className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs"
                        >
                          <div className="flex items-center justify-between font-black text-slate-900">
                            <span>
                              الحصة {sess.sessionNumber} ({sess.durationHours} س): {sess.phaseAr}
                            </span>
                            <span className="text-amber-600 font-mono">
                              {"★".repeat(sess.starLevel)}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                            <MathText text={sess.contentSummaryAr} inline />
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* انتقاء التمارين المراد طباعتها في السلسلة (التمرين 1 .. التمرين 17) */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900">
                      التمارين المراد طباعتها في السلسلة ({teacherConfig.selectedExerciseNumbers.length} من 17):
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setTeacherConfig((p) => ({
                            ...p,
                            selectedExerciseNumbers: Array.from({ length: 17 }, (_, i) => i + 1),
                          }))
                        }
                        className="h-6 px-2 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer"
                      >
                        تحديد الكل
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setTeacherConfig((p) => ({
                            ...p,
                            selectedExerciseNumbers: [1, 2, 3, 4, 5, 6],
                          }))
                        }
                        className="h-6 px-2 rounded bg-slate-100 hover:bg-slate-200 text-[11px] font-bold text-slate-700 cursor-pointer"
                      >
                        الأساسية فقط (1–6)
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: 17 }, (_, i) => i + 1).map((num) => {
                      const selected = teacherConfig.selectedExerciseNumbers.includes(num);
                      const stars = num <= 5 ? "★" : num <= 10 ? "★★" : num <= 14 ? "★★★" : "★★★★";
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => toggleExerciseNumber(num)}
                          className={`h-7 px-2 rounded-lg text-[11px] font-bold transition cursor-pointer border ${
                            selected
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                          }`}
                        >
                          ت{num} <span className="text-amber-400">{stars}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* أزرار التوليد والمعاينة والطباعة الفورية (طباعة / PDF حسب الاختيار) */}
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        handleSaveTeacherConfig();
                        if (officialOp2007Fiche) {
                          printHtmlDocument(
                            buildOfficialOp2007FichePrintHtml({
                              fiche: officialOp2007Fiche,
                              lang: "AR",
                              options: {
                                showCoverGrid: ficheShowCoverGrid,
                                showActivityCorriges: ficheShowActivityCorriges,
                                showExampleSolutions: ficheShowExampleSolutions,
                                showAppCorriges: ficheShowAppCorriges,
                                showSeriesExercisePointers: ficheShowSeriesPointers,
                              },
                              profile: {
                                prof: teacherConfig.profAr || profName,
                                school: teacherConfig.schoolAr || schoolName,
                                city: teacherConfig.cityAr || directionName,
                                year: teacherConfig.academicYear || year,
                                classes: teacherConfig.selectedClasses,
                                watermarkText: teacherConfig.watermarkText,
                              },
                            }),
                            { withMathStyles: true }
                          );
                        }
                      }}
                      className="h-9 px-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer transition"
                      title="طباعة أو حفظ PDF لجذاذة التخطيط الأفقية (A4 أفقي بهوامش ضيقة) حسب الخيارات المحددة"
                    >
                      <Printer className="w-4 h-4" />
                      <span>🖨 طباعة الجذاذة PDF (A4 أفقي)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleSaveTeacherConfig();
                        printHtmlDocument(
                          buildGraduatedSeriesTeacherPrintHtml({
                            row: activeChapterRow,
                            exercises: chapterExercisesAll,
                            config: teacherConfig,
                            lang: "AR",
                          }),
                          { withMathStyles: true }
                        );
                      }}
                      className="h-9 px-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer transition"
                      title="طباعة أو حفظ PDF للتمارين المنتقاة من السلسلة (نسخة الأستاذ أو التلميذ · عمودان أو عمود · مع التصحيح أو بدونه)"
                    >
                      <Printer className="w-4 h-4" />
                      <span>🖨 طباعة السلسلة PDF ({formatArabicExercisesCount(teacherConfig.selectedExerciseNumbers.length)})</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleSaveTeacherConfig();
                        handleLaunchChapterResource(
                          activeChapterRow,
                          "FICHE_PLANIFICATION",
                          "AR",
                          teacherConfig.includeCorrection,
                          true
                        );
                      }}
                      className="h-9 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
                    >
                      <FileText className="w-4 h-4 text-teal-700" />
                      <span>فتح الجذاذة في محرر الاستوديو</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        handleSaveTeacherConfig();
                        handleLaunchChapterResource(
                          activeChapterRow,
                          "SERIE_GRADUEE",
                          "AR",
                          teacherConfig.includeCorrection,
                          false
                        );
                      }}
                      className="h-9 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition"
                    >
                      <Eye className="w-4 h-4 text-amber-300" />
                      <span>فتح السلسلة في محرر الاستوديو</span>
                    </button>
                  </div>
                </div>

                {/* معاينة جذاذة التخطيط الرسمية الأفقية (OP 2007) ذات الـ 6 خانات + السير الديداكتيكي + جدول الإنجاز ذو 4 أعمدة */}
                {officialOp2007Fiche && (
                  <div
                    key={`fiche-op2007-${officialOp2007Fiche.chapterNumber}-${ficheResetVersion}`}
                    className="bg-white p-4 rounded-xl border border-slate-200 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                      <div>
                        <h4 className="text-xs sm:text-sm font-black text-slate-950">
                          جذاذة التخطيط الرسمية الأفقية (OP 2007) — الفصل {officialOp2007Fiche.chapterNumber}:{" "}
                          {officialOp2007Fiche.lessonTitleAr} ({officialOp2007Fiche.chosenHours} ساعات)
                        </h4>
                        <p className="text-[11px] text-slate-500">
                          {Math.max(2, officialOp2007Fiche.chosenHours - (officialOp2007Fiche.includeExerciseSession ? 2 : 0))} س لبناء الدرس + {officialOp2007Fiche.includeExerciseSession ? 2 : 0} س للتمارين والدعم · انقر على 📄 لرؤية التمرين مع إبراز أسئلة المرحلة:
                        </p>
                      </div>

                      {/* خيارات الطباعة الخمسة + زر تعديل الجذاذة واسترجاع الأصلية المطابقة لصفحة /planification في Ouzrour.com */}
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <button
                          type="button"
                          onClick={() => setFicheEditMode((v) => !v)}
                          className={`h-7 px-2.5 rounded-lg font-black border cursor-pointer transition ${
                            ficheEditMode
                              ? "bg-indigo-700 text-white border-indigo-800"
                              : "bg-indigo-50 text-indigo-950 border-indigo-200 hover:bg-indigo-100"
                          }`}
                          title="تفعيل التعديل المباشر لخلايا الجذاذة قبل الطباعة"
                        >
                          {ficheEditMode ? "✓ وضع التعديل مفعل (✎)" : "✎ تعديل الجذاذة"}
                        </button>
                        {ficheEditMode && (
                          <button
                            type="button"
                            onClick={() => {
                              setFicheResetVersion((v) => v + 1);
                              setFicheEditMode(false);
                            }}
                            className="h-7 px-2.5 rounded-lg font-bold border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 cursor-pointer flex items-center gap-1"
                            title="استرجاع النص الأصلي للجذاذة"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>استرجاع الجذاذة الأصلية</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setFicheShowCoverGrid((v) => !v)}
                          className={`h-7 px-2.5 rounded-lg font-bold border cursor-pointer transition ${
                            ficheShowCoverGrid
                              ? "bg-slate-900 text-white border-slate-900"
                              : "bg-white text-slate-700 border-slate-300"
                          }`}
                        >
                          {ficheShowCoverGrid ? "✓ صفحة التقديم (6 خانات)" : "صفحة التقديم"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setFicheShowActivityCorriges((v) => !v)}
                          className={`h-7 px-2.5 rounded-lg font-bold border cursor-pointer transition ${
                            ficheShowActivityCorriges
                              ? "bg-amber-500 text-slate-950 border-amber-600 font-black"
                              : "bg-white text-slate-700 border-slate-300"
                          }`}
                        >
                          {ficheShowActivityCorriges ? "✓ تصحيح الأنشطة" : "تصحيح الأنشطة"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setFicheShowExampleSolutions((v) => !v)}
                          className={`h-7 px-2.5 rounded-lg font-bold border cursor-pointer transition ${
                            ficheShowExampleSolutions
                              ? "bg-teal-700 text-white border-teal-800"
                              : "bg-white text-slate-700 border-slate-300"
                          }`}
                        >
                          {ficheShowExampleSolutions ? "✓ حلول الأمثلة" : "حلول الأمثلة"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setFicheShowAppCorriges((v) => !v)}
                          className={`h-7 px-2.5 rounded-lg font-bold border cursor-pointer transition ${
                            ficheShowAppCorriges
                              ? "bg-emerald-700 text-white border-emerald-800"
                              : "bg-white text-slate-700 border-slate-300"
                          }`}
                        >
                          {ficheShowAppCorriges ? "✓ تصحيح التطبيقات" : "تصحيح التطبيقات"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setFicheShowSeriesPointers((v) => !v)}
                          className={`h-7 px-2.5 rounded-lg font-bold border cursor-pointer transition ${
                            ficheShowSeriesPointers
                              ? "bg-indigo-900 text-white border-indigo-950"
                              : "bg-white text-slate-700 border-slate-300"
                          }`}
                        >
                          {ficheShowSeriesPointers
                            ? "✓ التمارين المقترحة في التطبيقات"
                            : "التمارين المقترحة في التطبيقات"}
                        </button>
                      </div>
                    </div>

                    {/* معاينة فورية للتمرين المرتبط بالمرحلة عند النقر على 📄 التمرين k */}
                    {fichePreviewExerciseNum !== null && (
                      <div className="p-3.5 rounded-xl bg-indigo-50/80 border-2 border-indigo-300 space-y-2 text-xs">
                        {(() => {
                          const linkedEx =
                            chapterExercisesAll.find(
                              (e) => e.exerciseNumber === fichePreviewExerciseNum
                            ) || chapterExercisesAll[0];
                          if (!linkedEx) return null;
                          return (
                            <>
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200 pb-2">
                                <div className="font-black text-indigo-950 flex items-center gap-2">
                                  <span className="px-2 py-0.5 rounded bg-indigo-900 text-white font-mono">
                                    📄 التمرين {linkedEx.exerciseNumber} من السلسلة
                                  </span>
                                  <span>{linkedEx.titleAr}</span>
                                  <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-950 font-mono">
                                    {linkedEx.levelLabelAr}
                                  </span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setExpandedExerciseNums((prev) =>
                                        prev.includes(linkedEx.exerciseNumber)
                                          ? prev
                                          : [...prev, linkedEx.exerciseNumber]
                                      );
                                      setActiveTab("EXERCISES_BANK_442");
                                    }}
                                    className="h-6.5 px-2.5 rounded bg-indigo-900 text-white text-[11px] font-bold cursor-pointer"
                                  >
                                    فتح في بنك التمارين ←
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setFichePreviewExerciseNum(null)}
                                    className="h-6.5 px-2 rounded bg-white border border-indigo-200 text-slate-700 text-[11px] font-bold cursor-pointer"
                                  >
                                    إغلاق ×
                                  </button>
                                </div>
                              </div>
                              <div className="p-2 rounded-lg bg-white border border-indigo-200/80 text-slate-800">
                                <span className="font-black text-amber-900">💡 تذكير بالدرس: </span>
                                <MathText text={linkedEx.lessonReminderAr} />
                              </div>
                              <div className="p-2.5 rounded-lg bg-white border border-indigo-200 text-slate-900 whitespace-pre-line">
                                <div className="font-black text-indigo-950 mb-1">
                                  📝 أسئلة التمرين المرتبطة بالمرحلة:
                                </div>
                                <MathText text={linkedEx.sampleQuestionAr} />
                              </div>
                              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-slate-800 whitespace-pre-line">
                                <div className="font-black text-emerald-950 mb-1">
                                  ✅ التصحيح المفصل خطوة بخطوة:
                                </div>
                                <MathText text={linkedEx.stepByStepSolutionAr} />
                              </div>
                            </>
                          );
                        })()}
                      </div>
                    )}

                    {/* 1. صفحة التقديم الرسمية ذات الـ 6 خانات + جدول السير الديداكتيكي المقترح (4 مراحل) */}
                    {ficheShowCoverGrid && (
                      <div
                        className="space-y-3"
                        contentEditable={ficheEditMode}
                        suppressContentEditableWarning
                      >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-black text-teal-900">1. القدرات المنتظرة (OP 2007)</div>
                            <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                              {officialOp2007Fiche.expectedCapacitiesAr.map((c, idx) => (
                                <li key={idx}>
                                  <MathText text={c} inline />
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-black text-indigo-900">2. المحتويات (البرنامج الرسمي)</div>
                            <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                              {officialOp2007Fiche.contentsAr.map((c, idx) => (
                                <li key={idx}>
                                  <MathText text={c} inline />
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-black text-slate-900">3. المكتسبات القبلية</div>
                            <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                              {officialOp2007Fiche.prerequisitesAr.map((p, idx) => (
                                <li key={idx}>
                                  <MathText text={p} inline />
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-black text-amber-950">4. التوجيهات التربوية (OP 2007)</div>
                            <ul className="list-disc list-inside text-slate-700 space-y-0.5">
                              {officialOp2007Fiche.officialOrientationsOp2007Ar.map((g, idx) => (
                                <li key={idx}>
                                  <MathText text={g} inline />
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-black text-teal-950">5. التقويم والدعم (المذكرة 142-08)</div>
                            <p className="text-slate-700 leading-relaxed">
                              • {officialOp2007Fiche.evaluationAndSupportAr.diagnosticAr}
                            </p>
                            <p className="text-slate-700 leading-relaxed">
                              • {officialOp2007Fiche.evaluationAndSupportAr.homeworkAr}
                            </p>
                            <p className="text-teal-900 font-semibold">
                              • {officialOp2007Fiche.evaluationAndSupportAr.remediationTdAr}
                            </p>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-black text-indigo-950">6. الوسائل والامتدادات</div>
                            <p className="text-slate-700 leading-relaxed">
                              {officialOp2007Fiche.evaluationAndSupportAr.toolsAndExtensionsAr}
                            </p>
                          </div>
                        </div>

                        {/* جدول السير الديداكتيكي المقترح (وضعية الانطلاق · البناء · المأسسة · التطبيق) */}
                        <div className="overflow-x-auto border border-slate-200 rounded-lg">
                          <table className="w-full text-right text-[11px] border-collapse">
                            <thead>
                              <tr className="bg-slate-900 text-white font-black">
                                <th className="p-2 border-l border-slate-800 w-28">المرحلة</th>
                                <th className="p-2 border-l border-slate-800">دور الأستاذ</th>
                                <th className="p-2 border-l border-slate-800">نشاط التلميذ</th>
                                <th className="p-2 w-36">صيغة العمل</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200">
                              {officialOp2007Fiche.didacticScenarioMatrix.map((st, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                  <td className="p-2 font-black text-teal-900 bg-slate-50 border-l border-slate-200">
                                    {st.stageNameAr}
                                  </td>
                                  <td className="p-2 text-slate-700 border-l border-slate-200">
                                    {st.teacherRoleAr}
                                  </td>
                                  <td className="p-2 text-slate-700 border-l border-slate-200">
                                    {st.studentActivityAr}
                                  </td>
                                  <td className="p-2 font-bold text-slate-800">{st.workModalityAr}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* 2. جدول الإنجاز ذو الـ 4 أعمدة: الهدف التعلمي | الأنشطة | محتوى الدرس | التطبيقات */}
                    <div
                      className={`overflow-x-auto border rounded-xl ${
                        ficheEditMode ? "border-indigo-500 ring-2 ring-indigo-200" : "border-slate-300"
                      }`}
                      contentEditable={ficheEditMode}
                      suppressContentEditableWarning
                    >
                      <table className="w-full text-right text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-teal-950 text-white font-black">
                            <th className="p-2 border-l border-teal-900 w-36">الهدف التعلمي والمدة</th>
                            <th className="p-2 border-l border-teal-900 w-[26%]">الأنشطة البنائية</th>
                            <th className="p-2 border-l border-teal-900 w-[30%]">محتوى الدرس والأمثلة</th>
                            <th className="p-2 w-[26%]">التطبيقات والإحالة على السلسلة</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {officialOp2007Fiche.fourColumnPhasesTable.map((ph) => {
                            const hasInClassApp =
                              ph.activityIncludedInChosenHours || ph.phaseNumber <= 2;
                            return (
                              <tr key={ph.phaseNumber} className="align-top hover:bg-slate-50/70">
                                <td className="p-2.5 border-l border-slate-200 bg-slate-50/70">
                                  <div className="font-mono font-black text-teal-900">
                                    المرحلة {ph.phaseNumber}/{ph.totalPhases} ({ph.durationMinutes} د)
                                  </div>
                                  <div className="font-bold text-slate-900 mt-1">
                                    <MathText text={ph.learningObjectiveAr} />
                                  </div>
                                </td>

                                <td className="p-2.5 border-l border-slate-200 space-y-1.5">
                                  {ph.activityIncludedInChosenHours ? (
                                    <>
                                      <div className="font-black text-amber-950">
                                        🔍 نشاط الاكتشاف {ph.phaseNumber}
                                      </div>
                                      <div className="text-slate-700">
                                        <MathText text={ph.activityStatementAr} />
                                      </div>
                                      {ficheShowActivityCorriges && (
                                        <div className="p-1.5 rounded bg-amber-50 border border-amber-200 text-slate-800">
                                          <span className="font-black text-teal-900">الحل: </span>
                                          <MathText text={ph.activitySolutionAr} />
                                        </div>
                                      )}
                                    </>
                                  ) : (
                                    <div className="p-2 rounded bg-slate-100 text-slate-600 italic font-semibold">
                                      النشاط غير مدرج في هذه المدة ({teacherConfig.adaptiveLessonHours}س): يقدم الأستاذ المفهوم مباشرة.
                                    </div>
                                  )}
                                </td>

                                <td className="p-2.5 border-l border-slate-200 space-y-1.5">
                                  <div className="text-slate-800">
                                    <MathText text={ph.courseContentAr} />
                                  </div>
                                  <div className="p-1.5 rounded bg-teal-50/70 border border-teal-200">
                                    <span className="font-black text-teal-950">مثال محلول: </span>
                                    <MathText text={ph.solvedExampleAr} />
                                    {ficheShowExampleSolutions && (
                                      <div className="mt-1 pt-1 border-t border-teal-200/70 text-slate-700">
                                        <span className="font-black text-emerald-800">حل المثال: </span>
                                        <MathText text={ph.solvedExampleSolutionAr} />
                                      </div>
                                    )}
                                  </div>
                                </td>

                                <td className="p-2.5 space-y-1.5">
                                  {hasInClassApp ? (
                                    <>
                                      <div className="font-bold text-slate-900">
                                        ✍️ <MathText text={ph.immediateApplicationAr} />
                                      </div>
                                      {ficheShowAppCorriges && (
                                        <div className="p-1.5 rounded bg-emerald-50/70 border border-emerald-200 text-slate-700">
                                          <span className="font-black text-emerald-900">تصحيح التطبيق: </span>
                                          <MathText text={ph.applicationSolutionAr} />
                                        </div>
                                      )}
                                    </>
                                  ) : (
                                    <div className="p-2 rounded bg-slate-100 text-slate-600 italic font-semibold">
                                      لا تطبيق داخل القسم في هذه المدة: تمارين للإنجاز في المنزل.
                                    </div>
                                  )}
                                  {ficheShowSeriesPointers && (
                                    <button
                                      type="button"
                                      contentEditable={false}
                                      onClick={() =>
                                        setFichePreviewExerciseNum((prev) =>
                                          prev === ph.linkedSeriesExerciseNumber
                                            ? null
                                            : ph.linkedSeriesExerciseNumber
                                        )
                                      }
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-300 text-indigo-950 font-black cursor-pointer transition"
                                      title="انقر على 📄 لرؤية التمرين مع إبراز أسئلة المرحلة والتصحيح"
                                    >
                                      <span>📄 التمرين {ph.linkedSeriesExerciseNumber}</span>
                                      <span className="text-[10px] text-indigo-700">
                                        (معاينة أسئلة المرحلة)
                                      </span>
                                    </button>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* =================================================================
              التبويب 3: برمجة الفروض المحروسة والمنزلية وفق المذكرة 142-08
             ================================================================= */}
          {activeTab === "PLANNING_142_08" && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="font-black text-slate-900">
                    الجدولة الرسمية للمراقبة المستمرة — {currentTrack.labelAr} (المذكرة الوزارية رقم 142-08):
                  </span>
                  <span className="text-slate-600 mr-2">
                    كل فرض منزلي يسبق فرضه المحروس، بأسابيع الإعطاء والإنجاز والتصحيح ونسب الأهمية كما في جدول الشعبة.
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {(["AR", "FR"] as const).map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() =>
                        printHtmlDocument(
                          buildPlanning14208PrintHtml({
                            track: currentTrack,
                            slots: planning14208Slots,
                            lang,
                            profile: {
                              prof: lang === "FR" ? teacherConfig.profFr || teacherConfig.profAr : teacherConfig.profAr || profName,
                              school: lang === "FR" ? teacherConfig.schoolFr || teacherConfig.schoolAr : teacherConfig.schoolAr || schoolName,
                              city: lang === "FR" ? teacherConfig.cityFr : teacherConfig.cityAr,
                              year: teacherConfig.academicYear || year,
                              classes: teacherConfig.selectedClasses,
                              watermarkText: teacherConfig.watermarkText,
                            },
                          })
                        )
                      }
                      className="h-8 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-black cursor-pointer transition"
                    >
                      {lang === "AR" ? "طباعة الرزنامة (A4 أفقي)" : "Imprimer le calendrier (FR)"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(["S1", "S2"] as const).map((semKey) => {
                  const semSlots = planning14208Slots.filter((s) => s.semester === semKey);
                  return (
                    <div
                      key={semKey}
                      className="border border-slate-200 rounded-xl overflow-hidden bg-white"
                    >
                      <div className="px-4 py-2.5 bg-slate-900 text-white text-xs font-black flex items-center justify-between">
                        <span>
                          {semKey === "S1" ? "الدورة الأولى (الأسدس 1)" : "الدورة الثانية (الأسدس 2)"}
                        </span>
                        <span className="text-teal-300 font-mono">{semSlots.length} محطات تقويمية</span>
                      </div>
                      <div className="divide-y divide-slate-200">
                        {semSlots.map((slot) => (
                          <div
                            key={slot.id}
                            className="p-3.5 hover:bg-slate-50 transition flex flex-col gap-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-black ${
                                    slot.kind === "DS"
                                      ? "bg-teal-900 text-white"
                                      : "bg-amber-100 text-amber-950"
                                  }`}
                                >
                                  {slot.titleAr}
                                </span>
                                <span className="text-xs font-bold text-slate-600">
                                  {slot.timingAr}
                                </span>
                              </div>
                              <span className="text-[11px] font-mono font-bold text-slate-500">
                                {slot.durationAr}
                              </span>
                            </div>

                            <div className="text-[11px] text-teal-900 font-bold">
                              مكونات الفرض (المذكرة 142-08):{" "}
                              {slot.componentsAr.map((c) => `${c.labelAr} ${c.weightPercent}%`).join(" · ")}
                            </div>

                            <div className="text-xs text-slate-700 flex flex-wrap items-center gap-x-2 gap-y-1">
                              {slot.chapters.map((ch, idx) => (
                                <React.Fragment key={ch.chapterNumber}>
                                  {idx > 0 && <span aria-hidden="true">·</span>}
                                  <span>
                                    <strong className="font-mono text-teal-800">
                                      [{ch.chapterNumber}]
                                    </strong>{" "}
                                    {ch.lessonAr}{" "}
                                    <span className="font-mono font-bold text-slate-900">
                                      ({ch.weightPercent}%)
                                    </span>
                                  </span>
                                </React.Fragment>
                              ))}
                            </div>

                            <div className="flex items-center justify-end gap-1.5 pt-1">
                              <button
                                type="button"
                                onClick={() => handleLaunchPlanningSlot(slot, false)}
                                className="h-7 px-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-[11px] font-bold cursor-pointer transition"
                              >
                                توليد الموضوع
                              </button>
                              <button
                                type="button"
                                onClick={() => handleLaunchPlanningSlot(slot, true)}
                                className="h-7 px-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-black cursor-pointer transition"
                              >
                                الموضوع + عناصر الإجابة
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* =================================================================
              التبويب 4: أرشيف الامتحانات الوطنية المصححة (2008–2026) مع المؤقت
             ================================================================= */}
          {activeTab === "NATIONAL_EXAMS_ARCHIVE" && (
            <div className="space-y-4">
              {/* شريط الفلترة حسب المحور + مؤقت الامتحان التجريبي (3 ساعات) */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-bold text-slate-600">تصفية حسب المحور:</span>
                  {(
                    [
                      { id: "ALL", label: "الكل (19 دورة)" },
                      { id: "SUITES", label: "المتتاليات العددية" },
                      { id: "COMPLEXES", label: "الأعداد العقدية" },
                      { id: "ESPACE", label: "الهندسة الفضائية" },
                      { id: "PROBABILITES", label: "حساب الاحتمالات" },
                      { id: "LOGARITHME", label: "الدالة اللوغاريتمية" },
                      { id: "EXPONENTIELLE", label: "الدالة الأسية" },
                      { id: "INTEGRALE", label: "الحساب التكاملي" },
                      { id: "EQUATIONS_DIFF", label: "المعادلات التفاضلية" },
                    ] as const
                  ).map((ax) => (
                    <button
                      key={ax.id}
                      type="button"
                      onClick={() => setNationalAxisFilter(ax.id)}
                      className={`h-7 px-2.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                        nationalAxisFilter === ax.id
                          ? "bg-slate-900 text-white"
                          : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {ax.label}
                    </button>
                  ))}
                </div>

                {examTimerRunningYear !== null && (
                  <div className="flex items-center gap-2 bg-slate-900 text-white px-3 py-1.5 rounded-xl text-xs">
                    <Clock className="w-3.5 h-3.5 text-amber-300" />
                    <span>مؤقت وطني {examTimerRunningYear}:</span>
                    <span className="font-mono font-black text-amber-300 tabular-nums">
                      {formatTimer(examTimerSecondsLeft)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExamTimerRunningYear(null)}
                      className="text-slate-300 hover:text-white underline text-[11px] cursor-pointer"
                    >
                      إيقاف
                    </button>
                  </div>
                )}
              </div>

              {/* شبكة دورات الامتحانات الوطنية 2026 ← 2008 */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredNationalExams.map((exam) => (
                  <div
                    key={exam.year}
                    className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-black text-base text-slate-950 tabular-nums">
                          وطني {exam.year}
                        </span>
                        <span className="text-xs text-slate-500 font-bold">
                          {exam.sessionAr} · {exam.totalQuestions} سؤالاً مصححاً
                        </span>
                      </div>

                      <div className="mt-2.5 space-y-1.5 text-xs">
                        {exam.axes.map((ax, i) => (
                          <div
                            key={i}
                            className="flex items-center justify-between text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg"
                          >
                            <span className="font-bold truncate">{ax.labelAr}</span>
                            <span className="font-mono font-black text-teal-800 shrink-0 tabular-nums">
                              {ax.points} ن
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => {
                          setExamTimerRunningYear(exam.year);
                          setExamTimerSecondsLeft(3 * 3600);
                        }}
                        className="h-7 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                        title="تشغيل مؤقت الامتحان الوطني (3 ساعات)"
                      >
                        <Clock className="w-3 h-3 text-teal-700" />
                        <span>مؤقت 3س</span>
                      </button>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleLaunchNationalExam(exam, false)}
                          className="h-7 px-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-[11px] font-bold cursor-pointer"
                        >
                          الموضوع
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchNationalExam(exam, true)}
                          className="h-7 px-2.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-black cursor-pointer"
                        >
                          الموضوع + التصحيح
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
