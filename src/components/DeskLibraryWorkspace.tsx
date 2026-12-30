import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Download,
  FileCode2,
  FileText,
  FolderHeart,
  GraduationCap,
  Grid2x2,
  Layers,
  Maximize2,
  Minimize2,
  PanelRightClose,
  PanelRightOpen,
  PenLine,
  Printer,
  RefreshCw,
  Save,
  Scale,
  Search,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import {
  DMSubType,
  DocLanguage,
  ExamModel,
  LessonItem,
  ModuleType,
  SemesterType,
  TrackData,
} from "../data/curriculum";
import { PrintLayoutTemplateId } from "../utils/printLayoutTemplates";
import { isArtsAndHumanitiesTrack } from "../utils/kouziberLettresWorkbookEngine";
import {
  SavedExamRecord,
  loadLocalSavedExamsMirror,
} from "../services/firebaseExamsService";
import {
  GoldenModelRecord,
  findBestGoldenModel,
  listGoldenModels,
} from "../services/goldenModelsService";
import {
  deletePedagogicalRecord,
  listPedagogicalRecords,
  savePedagogicalRecord,
} from "../utils/pedagogicalIndexedDbEngine";
import GoldenModelsVaultPanel from "./GoldenModelsVaultPanel";
import ChapterBundleStrip from "./desk/ChapterBundleStrip";
import SavedDocumentsCardGrid from "./desk/SavedDocumentsCardGrid";
import CycleHubPopover from "./desk/CycleHubPopover";
import DsTagCoverageBadge from "./desk/DsTagCoverageBadge";
import DsContextualActionBar from "./desk/DsContextualActionBar";
import {
  mergeSavedDocumentSources,
  type DeskDocumentTabId,
} from "./desk/deskLibraryTypes";
import {
  DESK_ACTION_ICONS,
  DESK_DOC_ICON_MAP,
  DESK_ICON_STROKE,
} from "./desk/deskIcons";

const TrackCurriculumModal = React.lazy(
  () => import("./desk/TrackCurriculumModal")
);

export type DeskTabId = DeskDocumentTabId;

export interface DeskStageMetricsSnapshot {
  pageCount: number;
  teacherMinutes: number;
  estimatedStudentMinutes: number;
  officialMinutes: number;
  timeStatus: "OPTIMAL" | "DENSE" | "OVERLOAD" | "SHORT";
  isExamModule: boolean;
  needsCoordinateGrid?: boolean;
  showCoordinateGrid?: boolean;
}

export interface DeskLibraryWorkspaceProps {
  currentTrack: TrackData;
  selectedTrackCode: string;
  onSelectTrackCode: (code: string) => void;
  semester: SemesterType;
  onChangeSemester: (sem: SemesterType) => void;
  dsKey: string;
  onChangeDsKey: (key: string) => void;
  selectedLessonIdx: number;
  onChangeSelectedLessonIdx: (idx: number) => void;
  activeModule: ModuleType;
  onSelectModule: (mod: ModuleType) => void;
  dmSubType: DMSubType;
  onChangeDmSubType: (sub: DMSubType) => void;
  ficheContentDetailLevel: "FULL_WITH_PROOFS" | "SYNTHETIC_OFFICIAL";
  onChangeFicheDetailLevel: (lvl: "FULL_WITH_PROOFS" | "SYNTHETIC_OFFICIAL") => void;
  docLang: DocLanguage;
  onChangeDocLang: (lang: DocLanguage) => void;
  examModel: ExamModel;
  onChangeExamModel: (model: ExamModel) => void;
  printLayoutTemplateId: PrintLayoutTemplateId;
  onChangePrintLayoutTemplate: (tpl: PrintLayoutTemplateId) => void;
  includeDetailedSolutions: boolean;
  onChangeIncludeDetailedSolutions: (v: boolean) => void;
  serieExerciseCount: number;
  onChangeSerieExerciseCount: (n: number) => void;
  dmDueDate: string;
  onChangeDmDueDate: (d: string) => void;
  school: string;
  onChangeSchool: (s: string) => void;
  prof: string;
  onChangeProf: (p: string) => void;
  year: string;
  onChangeYear: (y: string) => void;
  onTriggerVectorPdf: () => void;
  onExportXeLatex: () => void;
  onSaveToLibrary: () => void;
  onLoadSavedExam: (exam: SavedExamRecord) => void;
  onOpenAdvancedTools?: () => void;
  certificationExamMode?: boolean;
  onToggleCertificationExamMode?: (enabled: boolean) => void;
  stageMetrics?: DeskStageMetricsSnapshot | null;
  showA4PageBreaks?: boolean;
  onToggleA4PageBreaks?: () => void;
  isCustomLessonMode?: boolean;
  selectedLessonIndices?: number[];
  customWeightsMap?: Record<string, number>;
  onToggleDsLessonIndex?: (lessonIdx: number) => void;
  onEqualizeDsWeights?: () => void;
  onResetDsLessonsToDefault?: () => void;
  onChangeDsLessonWeight?: (lessonIdx: number, weight: number) => void;
  variationSeed?: number;
  onRegenerateVariant?: () => void;
  isInlineEditable?: boolean;
  onToggleInlineEditable?: () => void;
  onToggleStudentCoordinateGrid?: () => void;
  previewNode: React.ReactNode;
}

interface RecentLessonEntry {
  trackCode: string;
  trackLabelAr: string;
  lessonIdx: number;
  lessonTitleAr: string;
  lessonTitleFr?: string;
  semester: SemesterType;
  ts: number;
}

type PreviewZoomMode = "75" | "100" | "FIT";
type DeskViewMode = "EDITOR" | "LIBRARY";

const VaultIcon = DESK_ACTION_ICONS.vault;
const MapIcon = DESK_ACTION_ICONS.curriculumMap;
const CertIcon = DESK_ACTION_ICONS.certification;
const ResumeIcon = DESK_ACTION_ICONS.resume;

const DESK_TABS: ReadonlyArray<{
  id: DeskTabId;
  labelAr: string;
  labelFr: string;
}> = [
  { id: "COURS", labelAr: "درس", labelFr: "Cours" },
  { id: "SUMMARY", labelAr: "ملخص", labelFr: "Résumé" },
  { id: "FICHE", labelAr: "جذاذة", labelFr: "Fiche" },
  { id: "SERIE", labelAr: "سلسلة", labelFr: "Série TD" },
  { id: "DS", labelAr: "فرض محروس", labelFr: "DS" },
  { id: "DM", labelAr: "فرض منزلي", labelFr: "DM" },
];

const LOCAL_MIRROR_KEY = "math_platform_firebase_exams_mirror_v1";
const RECENT_LESSONS_KEY = "kouziber_recent_lessons_v1";

function loadRecentLessons(): RecentLessonEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_LESSONS_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? (parsed.slice(0, 3) as RecentLessonEntry[])
      : [];
  } catch {
    return [];
  }
}

export const DeskLibraryWorkspace: React.FC<DeskLibraryWorkspaceProps> =
  React.memo(
    ({
      currentTrack,
      selectedTrackCode,
      onSelectTrackCode,
      semester,
      onChangeSemester,
      dsKey,
      onChangeDsKey,
      selectedLessonIdx,
      onChangeSelectedLessonIdx,
      activeModule,
      onSelectModule,
      dmSubType,
      onChangeDmSubType,
      ficheContentDetailLevel,
      onChangeFicheDetailLevel,
      docLang,
      onChangeDocLang,
      examModel,
      onChangeExamModel,
      printLayoutTemplateId,
      onChangePrintLayoutTemplate,
      includeDetailedSolutions,
      onChangeIncludeDetailedSolutions,
      serieExerciseCount,
      onChangeSerieExerciseCount,
      dmDueDate,
      onChangeDmDueDate,
      school,
      onChangeSchool,
      prof,
      onChangeProf,
      year,
      onChangeYear,
      onTriggerVectorPdf,
      onExportXeLatex,
      onSaveToLibrary,
      onLoadSavedExam,
      onOpenAdvancedTools,
      certificationExamMode = false,
      onToggleCertificationExamMode,
      stageMetrics = null,
      showA4PageBreaks = false,
      onToggleA4PageBreaks,
      isCustomLessonMode = false,
      selectedLessonIndices = [],
      customWeightsMap = {},
      onToggleDsLessonIndex,
      onEqualizeDsWeights,
      onResetDsLessonsToDefault,
      onChangeDsLessonWeight,
      variationSeed = 0,
      onRegenerateVariant,
      isInlineEditable = false,
      onToggleInlineEditable,
      onToggleStudentCoordinateGrid,
      previewNode,
    }) => {
      const [deskView, setDeskView] = useState<DeskViewMode>("EDITOR");
      const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
      const [focusMode, setFocusMode] = useState(false);
      const [isCycleHubOpen, setIsCycleHubOpen] = useState(false);
      const [isCurriculumMapOpen, setIsCurriculumMapOpen] = useState(false);
      const [isVaultDrawerOpen, setIsVaultDrawerOpen] = useState(false);
      const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
      const [curriculumSearch, setCurriculumSearch] = useState("");
      const [showExtraSettings, setShowExtraSettings] = useState(false);
      const [zoomMode, setZoomMode] = useState<PreviewZoomMode>("FIT");
      const [savedItems, setSavedItems] = useState<SavedExamRecord[]>(() =>
        loadLocalSavedExamsMirror()
      );
      const [recentLessons, setRecentLessons] = useState<RecentLessonEntry[]>(
        () => loadRecentLessons()
      );
      const [saveFeedback, setSaveFeedback] = useState(false);
      const [activeGoldenModel, setActiveGoldenModel] =
        useState<GoldenModelRecord | null>(null);
      const [goldenModelsCount, setGoldenModelsCount] = useState(0);
      const [pendingPrint, setPendingPrint] = useState(false);
      const [dismissedBarSig, setDismissedBarSig] = useState<string>("");

      const exportMenuRef = useRef<HTMLDivElement | null>(null);
      const previewScrollRef = useRef<HTMLDivElement | null>(null);

      const activeTab: DeskTabId = useMemo(() => {
        if (activeModule === "DS_142_08") return "DS";
        if (activeModule === "DM_SERIE") {
          return dmSubType === "DEVOIR_MAISON" ? "DM" : "SERIE";
        }
        if (activeModule === "FICHE_OP2007") {
          if (ficheContentDetailLevel === "SYNTHETIC_OFFICIAL") return "SUMMARY";
          if (
            printLayoutTemplateId === "KOUZIBER_COURS_STY" ||
            printLayoutTemplateId === "KOUZIBER_LETTRES_WORKBOOK"
          ) {
            return "COURS";
          }
          return "FICHE";
        }
        return "DS";
      }, [
        activeModule,
        dmSubType,
        ficheContentDetailLevel,
        printLayoutTemplateId,
      ]);

      const handleSelectTab = useCallback(
        (tab: DeskTabId) => {
          setDeskView("EDITOR");
          if (tab === "COURS") {
            onSelectModule("FICHE_OP2007");
            onChangeFicheDetailLevel("FULL_WITH_PROOFS");
            onChangePrintLayoutTemplate(
              isArtsAndHumanitiesTrack(selectedTrackCode)
                ? "KOUZIBER_LETTRES_WORKBOOK"
                : "KOUZIBER_COURS_STY"
            );
          } else if (tab === "FICHE") {
            onSelectModule("FICHE_OP2007");
            onChangeFicheDetailLevel("FULL_WITH_PROOFS");
            onChangePrintLayoutTemplate(
              isArtsAndHumanitiesTrack(selectedTrackCode)
                ? "KOUZIBER_LETTRES_WORKBOOK"
                : "KOUZIBER_FICHE_CHAPITRE_RIBBON"
            );
          } else if (tab === "SERIE") {
            onSelectModule("DM_SERIE");
            onChangeDmSubType("SERIE_TD");
            onChangePrintLayoutTemplate(
              isArtsAndHumanitiesTrack(selectedTrackCode)
                ? "KOUZIBER_LETTRES_WORKBOOK"
                : "KOUZIBER_COURS_STY"
            );
          } else if (tab === "DS") {
            onSelectModule("DS_142_08");
            if (
              printLayoutTemplateId === "KOUZIBER_COURS_STY" ||
              printLayoutTemplateId === "KOUZIBER_FICHE_CHAPITRE_RIBBON" ||
              printLayoutTemplateId === "KOUZIBER_LETTRES_WORKBOOK"
            ) {
              onChangePrintLayoutTemplate("KOUZIBER_PURPLE_MODERN_AB");
            }
          } else if (tab === "DM") {
            onSelectModule("DM_SERIE");
            onChangeDmSubType("DEVOIR_MAISON");
          } else if (tab === "SUMMARY") {
            onSelectModule("FICHE_OP2007");
            onChangeFicheDetailLevel("SYNTHETIC_OFFICIAL");
            onChangePrintLayoutTemplate("STANDARD_ACADEMIC");
          }
        },
        [
          selectedTrackCode,
          printLayoutTemplateId,
          onSelectModule,
          onChangeFicheDetailLevel,
          onChangePrintLayoutTemplate,
          onChangeDmSubType,
        ]
      );

      const allTrackLessons: LessonItem[] = useMemo(() => {
        const s1 = Object.values(currentTrack.semesters.S1 || {}).flat();
        const s2 = Object.values(currentTrack.semesters.S2 || {}).flat();
        return [...s1, ...s2];
      }, [currentTrack]);

      const currentLessonObj = allTrackLessons[selectedLessonIdx];
      const currentLessonAr = currentLessonObj?.lessonAr || "";
      const currentLessonFr = currentLessonObj?.lessonFr || "";

      // تحميل النموذج المرجعي النشط وعدد النماذج
      useEffect(() => {
        let alive = true;
        Promise.all([
          findBestGoldenModel({
            docType: activeTab,
            trackCode: selectedTrackCode,
            language: docLang,
          }),
          listGoldenModels(),
        ])
          .then(([best, all]) => {
            if (!alive) return;
            setActiveGoldenModel(best);
            setGoldenModelsCount(all.length);
          })
          .catch(() => {
            if (alive) setActiveGoldenModel(null);
          });
        return () => {
          alive = false;
        };
      }, [activeTab, selectedTrackCode, docLang, isVaultDrawerOpen]);

      // مزامنة مصدر الحقيقة الموحد مع IndexedDB (unit_dossiers)
      useEffect(() => {
        let alive = true;
        listPedagogicalRecords<SavedExamRecord>("unit_dossiers")
          .then((idbList) => {
            if (!alive) return;
            const payloads = idbList
              .map((entry) => entry.payload)
              .filter((p): p is SavedExamRecord =>
                Boolean(p && p.id && p.trackCode)
              );
            setSavedItems(
              mergeSavedDocumentSources(payloads, loadLocalSavedExamsMirror())
            );
          })
          .catch(() => {
            // keep local mirror fallback silently
          });
        return () => {
          alive = false;
        };
      }, []);

      // حفظ آخر 3 دروس مستخدمة
      useEffect(() => {
        if (!currentLessonObj) return;
        const entry: RecentLessonEntry = {
          trackCode: selectedTrackCode,
          trackLabelAr: currentTrack.labelAr,
          lessonIdx: selectedLessonIdx,
          lessonTitleAr: currentLessonObj.lessonAr,
          lessonTitleFr: currentLessonObj.lessonFr,
          semester,
          ts: Date.now(),
        };
        setRecentLessons((prev) => {
          const deduped = prev.filter(
            (x) =>
              !(
                x.trackCode === entry.trackCode &&
                x.lessonIdx === entry.lessonIdx
              )
          );
          const next = [entry, ...deduped].slice(0, 3);
          try {
            window.localStorage.setItem(
              RECENT_LESSONS_KEY,
              JSON.stringify(next)
            );
          } catch {
            // ignore storage quota errors
          }
          return next;
        });
      }, [
        selectedTrackCode,
        selectedLessonIdx,
        semester,
        currentTrack.labelAr,
        currentLessonObj,
      ]);

      // إغلاق قائمة التصدير عند النقر خارجها أو عند الضغط على Escape
      useEffect(() => {
        if (!isExportMenuOpen) return;
        const onClickOutside = (ev: MouseEvent) => {
          if (
            exportMenuRef.current &&
            !exportMenuRef.current.contains(ev.target as Node)
          ) {
            setIsExportMenuOpen(false);
          }
        };
        const onKeyDown = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") setIsExportMenuOpen(false);
        };
        document.addEventListener("mousedown", onClickOutside);
        document.addEventListener("keydown", onKeyDown);
        return () => {
          document.removeEventListener("mousedown", onClickOutside);
          document.removeEventListener("keydown", onKeyDown);
        };
      }, [isExportMenuOpen]);

      // إغلاق درج خزنة النماذج المرجعية عند الضغط على Escape
      useEffect(() => {
        if (!isVaultDrawerOpen) return;
        const onKeyDown = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") setIsVaultDrawerOpen(false);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
      }, [isVaultDrawerOpen]);

      // انتظار جاهزية العارض الكسول (إطارَي rAF متتاليَين + حد أقصى احتياطي) قبل إطلاق الطباعة
      useEffect(() => {
        if (!pendingPrint || deskView !== "EDITOR") return;
        let cancelled = false;
        let raf1 = 0;
        let raf2 = 0;
        const fallbackTimer = window.setTimeout(() => {
          if (cancelled) return;
          cancelled = true;
          setPendingPrint(false);
          window.print();
        }, 1200);

        const triggerWhenReady = () => {
          if (cancelled) return;
          const container = previewScrollRef.current;
          const hasSheet = Boolean(
            container?.querySelector("[data-preview-sheet], .print-sheet")
          );
          if (hasSheet) {
            raf1 = window.requestAnimationFrame(() => {
              raf2 = window.requestAnimationFrame(() => {
                if (cancelled) return;
                cancelled = true;
                window.clearTimeout(fallbackTimer);
                setPendingPrint(false);
                window.print();
              });
            });
          } else {
            raf1 = window.requestAnimationFrame(triggerWhenReady);
          }
        };

        raf1 = window.requestAnimationFrame(triggerWhenReady);

        return () => {
          cancelled = true;
          window.cancelAnimationFrame(raf1);
          window.cancelAnimationFrame(raf2);
          window.clearTimeout(fallbackTimer);
        };
      }, [pendingPrint, deskView]);

      const persistMirrorList = useCallback((list: SavedExamRecord[]) => {
        try {
          window.localStorage.setItem(LOCAL_MIRROR_KEY, JSON.stringify(list));
        } catch {
          // ignore storage quota errors
        }
      }, []);

      const handleQuickSave = useCallback(() => {
        onSaveToLibrary();
        const latestMirror = loadLocalSavedExamsMirror();
        const newest = latestMirror[0];
        setSavedItems((prev) =>
          mergeSavedDocumentSources(
            newest ? [newest] : [],
            prev.length > 0 ? [...latestMirror, ...prev] : latestMirror
          )
        );
        if (newest) {
          void savePedagogicalRecord<SavedExamRecord>({
            storeName: "unit_dossiers",
            id: newest.id,
            titleAr: newest.titleAr,
            trackCode: newest.trackCode,
            lessonId: `${newest.trackCode}_S${newest.semester}_${newest.examKey}`,
            payload: newest,
          });
        }
        setSaveFeedback(true);
        window.setTimeout(() => setSaveFeedback(false), 2000);
      }, [onSaveToLibrary]);

      // اختصار Ctrl+S للحفظ السريع داخل الوضع المكتبي
      useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
            e.preventDefault();
            handleQuickSave();
          }
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
      }, [handleQuickSave]);

      const handleRemoveSaved = useCallback(
        (id: string) => {
          setSavedItems((prev) => {
            const next = prev.filter((x) => x.id !== id);
            persistMirrorList(next);
            return next;
          });
          void deletePedagogicalRecord("unit_dossiers", id);
        },
        [persistMirrorList]
      );

      const handleDuplicateSaved = useCallback(
        (rec: SavedExamRecord) => {
          const nowIso = new Date().toISOString();
          const copyRecord: SavedExamRecord = {
            ...rec,
            id: `copy_${rec.trackCode}_${Date.now()}`,
            titleAr: rec.titleAr.startsWith("نسخة - ")
              ? rec.titleAr
              : `نسخة - ${rec.titleAr}`,
            titleFr: rec.titleFr.startsWith("Copie - ")
              ? rec.titleFr
              : `Copie - ${rec.titleFr}`,
            createdAtIso: nowIso,
            updatedAtIso: nowIso,
            syncedToCloud: false,
          };
          setSavedItems((prev) => {
            const next = [copyRecord, ...prev];
            persistMirrorList(next);
            return next;
          });
          void savePedagogicalRecord<SavedExamRecord>({
            storeName: "unit_dossiers",
            id: copyRecord.id,
            titleAr: copyRecord.titleAr,
            trackCode: copyRecord.trackCode,
            lessonId: `${copyRecord.trackCode}_S${copyRecord.semester}_${copyRecord.examKey}`,
            payload: copyRecord,
          });
          setSaveFeedback(true);
          window.setTimeout(() => setSaveFeedback(false), 1800);
        },
        [persistMirrorList]
      );

      const handleOpenFromLibrary = useCallback(
        (rec: SavedExamRecord) => {
          onLoadSavedExam(rec);
          setDeskView("EDITOR");
        },
        [onLoadSavedExam]
      );

      const handlePrintSaved = useCallback(
        (rec: SavedExamRecord) => {
          onLoadSavedExam(rec);
          setDeskView("EDITOR");
          setPendingPrint(true);
        },
        [onLoadSavedExam]
      );

      const handleOpenTools = useCallback(() => {
        if (onOpenAdvancedTools) {
          onOpenAdvancedTools();
          return;
        }
        window.dispatchEvent(
          new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
        );
      }, [onOpenAdvancedTools]);

      const handleExportFullBackup = useCallback(async () => {
        const storageMod = await import("../utils/examConfigStorage");
        await storageMod.exportAllArchivesBackupJSON();
      }, []);

      const handleImportFullBackupText = useCallback(
        async (jsonText: string) => {
          const parsed: unknown = JSON.parse(jsonText);
          const storageMod = await import("../utils/examConfigStorage");
          const summary =
            await storageMod.restoreFullWorkspaceBackupPayload(parsed);
          if (summary.valid) {
            const [idbList, allGolden, bestGolden] = await Promise.all([
              listPedagogicalRecords<SavedExamRecord>("unit_dossiers").catch(
                () => []
              ),
              listGoldenModels().catch(() => []),
              findBestGoldenModel({
                docType: activeTab,
                trackCode: selectedTrackCode,
                language: docLang,
              }).catch(() => null),
            ]);
            const payloads = idbList
              .map((entry) => entry.payload)
              .filter((p): p is SavedExamRecord =>
                Boolean(p && p.id && p.trackCode)
              );
            setSavedItems(
              mergeSavedDocumentSources(payloads, loadLocalSavedExamsMirror())
            );
            setGoldenModelsCount(allGolden.length);
            setActiveGoldenModel(bestGolden);
          }
          return summary;
        },
        [activeTab, selectedTrackCode, docLang]
      );

      const dsKeysForSem = Object.keys(currentTrack.semesters[semester] || {});

      const savedCountsByTrack = useMemo<Record<string, number>>(() => {
        const counts: Record<string, number> = {};
        for (const rec of savedItems) {
          if (rec.trackCode) {
            counts[rec.trackCode] = (counts[rec.trackCode] || 0) + 1;
          }
        }
        return counts;
      }, [savedItems]);

      const expectedDsStationLessons: LessonItem[] = useMemo(
        () => currentTrack.semesters[semester]?.[dsKey] || [],
        [currentTrack, semester, dsKey]
      );

      const activeDsSelectedLessons: LessonItem[] = useMemo(() => {
        if (isCustomLessonMode && selectedLessonIndices.length > 0) {
          return selectedLessonIndices
            .map((idx) => allTrackLessons[idx])
            .filter((les): les is LessonItem => Boolean(les));
        }
        return expectedDsStationLessons.length > 0
          ? expectedDsStationLessons
          : allTrackLessons.slice(0, 1);
      }, [
        isCustomLessonMode,
        selectedLessonIndices,
        allTrackLessons,
        expectedDsStationLessons,
      ]);

      const activeDsTotalWeight = useMemo(() => {
        if (activeDsSelectedLessons.length === 0) return 0;
        const equalShare = Math.round(100 / activeDsSelectedLessons.length);
        return activeDsSelectedLessons.reduce((sum, les) => {
          const weightKey = `${selectedTrackCode}_${les.lessonFr}`;
          const w =
            customWeightsMap[weightKey] !== undefined
              ? customWeightsMap[weightKey]
              : isCustomLessonMode
              ? equalShare
              : les.weight || equalShare;
          return sum + w;
        }, 0);
      }, [
        activeDsSelectedLessons,
        selectedTrackCode,
        customWeightsMap,
        isCustomLessonMode,
      ]);

      const dsSelectionSignature = useMemo(
        () =>
          `${selectedTrackCode}_${semester}_${dsKey}_${selectedLessonIndices.join(",")}`,
        [selectedTrackCode, semester, dsKey, selectedLessonIndices]
      );

      const latestSavedRecord = savedItems[0] ?? null;

      const handleResumeLastSession = useCallback(() => {
        if (!latestSavedRecord) return;
        handleOpenFromLibrary(latestSavedRecord);
      }, [latestSavedRecord, handleOpenFromLibrary]);

      const handleOpenPreviewFromContextualBar = useCallback(() => {
        setFocusMode(true);
        window.requestAnimationFrame(() => {
          previewScrollRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }, []);

      const filteredLessons = useMemo(() => {
        const q = curriculumSearch.trim().toLowerCase();
        if (!q) return allTrackLessons.map((les, idx) => ({ les, idx }));
        return allTrackLessons
          .map((les, idx) => ({ les, idx }))
          .filter(({ les }) =>
            `${les.lessonAr} ${les.lessonFr} ${currentTrack.labelAr} ${currentTrack.code}`
              .toLowerCase()
              .includes(q)
          );
      }, [
        allTrackLessons,
        curriculumSearch,
        currentTrack.labelAr,
        currentTrack.code,
      ]);

      const isLettres = isArtsAndHumanitiesTrack(selectedTrackCode);
      const isFr = docLang === "FR";

      // مزامنة اتجاه وسم <html> الجذري مع لغة الواجهة المكتبية (RTL للعربية / LTR للفرنسية BIOF)
      useEffect(() => {
        if (typeof document === "undefined") return;
        const prevDir = document.documentElement.dir || "rtl";
        document.documentElement.dir = isFr ? "ltr" : "rtl";
        return () => {
          document.documentElement.dir = prevDir;
        };
      }, [isFr]);
      const certificationKind: "REGIONAL" | "NATIONAL" | null =
        currentTrack.system === "MISSION_FRANCAISE"
          ? null
          : currentTrack.cycle === "1BAC"
          ? "REGIONAL"
          : currentTrack.cycle === "2BAC"
          ? "NATIONAL"
          : null;
      const zoomScaleClass =
        zoomMode === "75"
          ? "scale-[0.75] origin-top"
          : zoomMode === "100"
          ? "scale-100 origin-top"
          : "w-full";

      const gridColsClass = focusMode
        ? "lg:grid-cols-1"
        : sidebarCollapsed
        ? "lg:grid-cols-[minmax(320px,28%)_minmax(0,72%)] 2xl:grid-cols-[minmax(350px,25%)_minmax(0,75%)]"
        : "lg:grid-cols-[minmax(195px,18%)_minmax(305px,26%)_minmax(0,56%)] xl:grid-cols-[minmax(215px,17%)_minmax(325px,26%)_minmax(0,57%)] 2xl:grid-cols-[minmax(240px,16%)_minmax(350px,24%)_minmax(0,60%)]";

      return (
        <div
          dir={isFr ? "ltr" : "rtl"}
          className="print-desk-root w-full max-w-[1920px] mx-auto px-3 sm:px-4 py-2.5 space-y-2.5 lg:h-[calc(100vh-0.25rem)] lg:overflow-hidden lg:flex lg:flex-col"
        >
          {/* شريط علوي موحّد ورشيق (h-12) بتوازن بصري هادئ */}
          <header className="print:hidden no-print shrink-0 z-30 h-12 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3 shadow-2xs flex items-center justify-between gap-2">
            {/* 1. زر المسلك والدرس النشط + زر خريطة المسلك */}
            <div className="flex items-center gap-1.5 min-w-0 max-w-[44%]">
              <button
                type="button"
                onClick={() => setIsCycleHubOpen(true)}
                aria-expanded={isCycleHubOpen}
                aria-haspopup="dialog"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 px-2.5 py-1.5 text-xs font-black text-slate-900 transition cursor-pointer min-w-0"
                title={
                  isFr
                    ? "Sélecteur rapide des filières"
                    : "فتح بوابة الأسلاك والمسالك السريعة"
                }
              >
                <GraduationCap
                  className="w-4 h-4 text-teal-700 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CARD}
                />
                <span className="truncate">
                  {selectedTrackCode.replace(/_/g, " ")}
                  {(isFr ? currentLessonFr || currentLessonAr : currentLessonAr)
                    ? ` · ${
                        isFr
                          ? currentLessonFr || currentLessonAr
                          : currentLessonAr
                      }`
                    : ""}
                </span>
                <ChevronDown
                  className="w-3.5 h-3.5 text-slate-500 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
              </button>

              <button
                type="button"
                onClick={() => setIsCurriculumMapOpen(true)}
                aria-expanded={isCurriculumMapOpen}
                aria-haspopup="dialog"
                aria-label={isFr ? "Ouvrir la carte du programme" : "فتح خريطة المسلك"}
                title={isFr ? "Carte du programme de la filière" : "خريطة دروس المسلك ونسبة التغطية"}
                className="print:hidden no-print inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 px-2 py-1.5 text-[11px] font-bold text-slate-700 hover:text-slate-900 transition cursor-pointer shrink-0"
              >
                <MapIcon
                  className="w-3.5 h-3.5 text-teal-700 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span className="hidden xl:inline">
                  {isFr ? "Programme" : "خريطة المسلك"}
                </span>
              </button>
            </div>

            {/* 2. مبدّل الوضع الخفيف [المحرر | مكتبتي (العدد)] */}
            <div
              className="inline-flex items-center rounded-lg bg-slate-100 p-0.5 border border-slate-200 shrink-0"
              role="tablist"
              aria-label={
                isFr
                  ? "Basculer entre l'éditeur et la bibliothèque"
                  : "التبديل بين المحرر والمكتبة"
              }
            >
              <button
                type="button"
                role="tab"
                aria-selected={deskView === "EDITOR"}
                onClick={() => setDeskView("EDITOR")}
                className={`px-3 py-1 rounded-md text-xs font-black transition cursor-pointer ${
                  deskView === "EDITOR"
                    ? "bg-white text-teal-800 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {isFr ? "Éditeur" : "المحرر"}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={deskView === "LIBRARY"}
                onClick={() => setDeskView("LIBRARY")}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-xs font-black transition cursor-pointer ${
                  deskView === "LIBRARY"
                    ? "bg-white text-teal-800 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FolderHeart className="w-3.5 h-3.5" />
                <span>{isFr ? "Bibliothèque" : "مكتبتي"}</span>
                <span className="font-mono text-[10px] px-1.5 rounded-full bg-slate-200/80 text-slate-700 tabular-nums">
                  {savedItems.length}
                </span>
              </button>
            </div>

            {/* 3 + 4. اختصار متابعة آخر حصة + شارة النموذج المرجعي المصغّرة + زر الأدوات (Ctrl+K) */}
            <div className="flex items-center gap-1.5 shrink-0">
              {latestSavedRecord && deskView === "EDITOR" && (
                <button
                  type="button"
                  onClick={handleResumeLastSession}
                  data-header-resume-btn="true"
                  className="print:hidden no-print hidden xl:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white hover:bg-teal-50 hover:border-teal-300 text-slate-700 hover:text-teal-900 px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer max-w-[165px]"
                  title={
                    isFr
                      ? `Reprendre : ${latestSavedRecord.titleFr || latestSavedRecord.titleAr}`
                      : `متابعة آخر حصة: ${latestSavedRecord.titleAr}`
                  }
                >
                  <ResumeIcon
                    className="w-3.5 h-3.5 text-teal-700 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span className="truncate">
                    {isFr ? "Reprendre" : "متابعة آخر حصة"}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setIsVaultDrawerOpen(true)}
                aria-expanded={isVaultDrawerOpen}
                aria-haspopup="dialog"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-900 px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer max-w-[200px]"
                title={
                  isFr
                    ? "Ouvrir le coffre des modèles de référence"
                    : "فتح خزنة النماذج المرجعية"
                }
              >
                <VaultIcon
                  className="w-3.5 h-3.5 text-teal-700 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span className="truncate">
                  {activeGoldenModel
                    ? activeGoldenModel.title
                    : isFr
                    ? "Modèle réf."
                    : "نموذج مرجعي"}
                </span>
              </button>

              <button
                type="button"
                onClick={handleOpenTools}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer"
                title={
                  isFr
                    ? "Ouvrir les outils avancés (Ctrl+K)"
                    : "فتح درج الأدوات المتقدمة (Ctrl+K)"
                }
              >
                <Wrench
                  className="w-3.5 h-3.5 text-slate-600"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span className="hidden md:inline">
                  {isFr ? "Outils" : "الأدوات"}
                </span>
                <kbd className="hidden lg:inline font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-600">
                  Ctrl+K
                </kbd>
              </button>
            </div>
          </header>

          {/* شاشة «مكتبتي المحفوظة» المستقلة الواسعة */}
          {deskView === "LIBRARY" && (
            <div className="print:hidden no-print lg:flex-1 lg:min-h-0 lg:overflow-y-auto studio-scroll">
              <SavedDocumentsCardGrid
                records={savedItems}
                currentTrackCode={selectedTrackCode}
                currentLessonAr={currentLessonAr}
                currentLessonFr={currentLessonFr}
                docLang={docLang}
                goldenModelsCount={goldenModelsCount}
                layoutMode="FULL_PANE"
                onOpenRecord={handleOpenFromLibrary}
                onPrintRecord={handlePrintSaved}
                onDuplicateRecord={handleDuplicateSaved}
                onDeleteRecord={handleRemoveSaved}
                onOpenGoldenVault={() => setIsVaultDrawerOpen(true)}
                onReturnToEditor={() => setDeskView("EDITOR")}
                onExportFullBackup={handleExportFullBackup}
                onImportFullBackupText={handleImportFullBackupText}
              />
            </div>
          )}

          {/* شاشة «المحرر» الهادئة بتمرير مستقل لكل عمود على الشاشات الكبيرة */}
          {deskView === "EDITOR" && (
            <div className={`grid grid-cols-1 gap-3 items-start lg:items-stretch lg:flex-1 lg:min-h-0 lg:overflow-hidden ${gridColsClass}`}>
              {/* العمود الأيمن: شجرة الدروس المضغوطة (قابلة للطي) */}
              {!focusMode && !sidebarCollapsed && (
                <aside className="space-y-3 min-w-0 print:hidden no-print lg:h-full lg:overflow-y-auto studio-scroll pe-0.5">
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="text-[13px] font-black text-slate-900">
                        {isFr ? "Chapitres" : "شجرة الدروس"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSidebarCollapsed(true)}
                        className="p-1 rounded-lg text-slate-500 hover:text-teal-700 hover:bg-slate-100 transition cursor-pointer"
                        title={
                          isFr ? "Masquer les chapitres" : "طي شجرة الدروس"
                        }
                        aria-label={
                          isFr ? "Masquer les chapitres" : "طي شجرة الدروس"
                        }
                      >
                        <PanelRightClose
                          className="w-4 h-4 rtl:scale-x-100 ltr:-scale-x-100"
                          strokeWidth={DESK_ICON_STROKE.CARD}
                        />
                      </button>
                    </div>

                    <div className="relative">
                      <Search
                        className="w-3.5 h-3.5 text-slate-500 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                      />
                      <input
                        type="text"
                        value={curriculumSearch}
                        onChange={(e) => setCurriculumSearch(e.target.value)}
                        placeholder={
                          isFr
                            ? "Filtrer les chapitres..."
                            : "بحث فوري في الدروس..."
                        }
                        aria-label={
                          isFr
                            ? "Filtrer les chapitres"
                            : "بحث فوري في الدروس"
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 ps-8 pe-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="grid grid-cols-2 gap-0.5 bg-slate-100 p-0.5 rounded-lg">
                        {(["S1", "S2"] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => onChangeSemester(s)}
                            className={`py-1 text-[11px] font-black rounded-md transition cursor-pointer ${
                              semester === s
                                ? "bg-white text-teal-800 shadow-2xs"
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            {s === "S1"
                              ? isFr
                                ? "S1"
                                : "د1"
                              : isFr
                              ? "S2"
                              : "د2"}
                          </button>
                        ))}
                      </div>
                      <select
                        value={dsKey}
                        onChange={(e) => onChangeDsKey(e.target.value)}
                        aria-label={
                          isFr ? "Choisir le devoir" : "اختيار محطة الفرض"
                        }
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-900"
                      >
                        {dsKeysForSem.map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </div>

                    {activeTab === "DS" && onToggleDsLessonIndex && (
                      <div className="print:hidden no-print flex flex-wrap items-center justify-between gap-1.5 rounded-xl bg-teal-50/70 border border-teal-200/80 px-2.5 py-1.5">
                        <span className="text-[10.5px] font-black text-teal-900 tabular-nums">
                          {isFr
                            ? `${selectedLessonIndices.length} chap. DS`
                            : `${selectedLessonIndices.length} دروس بالفرض`}
                        </span>
                        <div className="inline-flex items-center gap-1">
                          {onEqualizeDsWeights && (
                            <button
                              type="button"
                              onClick={onEqualizeDsWeights}
                              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-white hover:bg-teal-100/70 border border-teal-200 text-[10px] font-bold text-teal-900 transition cursor-pointer"
                              title={
                                isFr
                                  ? "Répartir les poids équitablement (100%)"
                                  : "توزيع الأوزان النسبية بالتساوي (100%)"
                              }
                            >
                              <Scale
                                className="w-3 h-3 shrink-0"
                                strokeWidth={DESK_ICON_STROKE.CONTROL}
                              />
                              <span>{isFr ? "Égal" : "متساوٍ"}</span>
                            </button>
                          )}
                          {onResetDsLessonsToDefault && isCustomLessonMode && (
                            <button
                              type="button"
                              onClick={onResetDsLessonsToDefault}
                              className="px-1.5 py-0.5 rounded-md bg-white hover:bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-700 transition cursor-pointer"
                              title={
                                isFr
                                  ? "Revenir aux chapitres par défaut du devoir"
                                  : "العودة لدروس الفرض الافتراضية"
                              }
                            >
                              {isFr ? "Défaut" : "افتراضي"}
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="max-h-[46vh] overflow-y-auto space-y-1 pe-0.5 studio-scroll">
                      {filteredLessons.length === 0 ? (
                        <div className="text-center py-4 text-[11px] text-slate-600 font-semibold">
                          {isFr
                            ? "Aucun chapitre correspondant."
                            : "لا توجد دروس مطابقة."}
                        </div>
                      ) : activeTab === "DS" && onToggleDsLessonIndex ? (
                        filteredLessons.map(({ les, idx }) => {
                          const checked = selectedLessonIndices.includes(idx);
                          const displayLesson = isFr
                            ? les.lessonFr || les.lessonAr
                            : les.lessonAr;
                          const weightKey = `${selectedTrackCode}_${les.lessonFr}`;
                          const fallbackShare =
                            checked && selectedLessonIndices.length > 0
                              ? Math.round(100 / selectedLessonIndices.length)
                              : les.weight || 0;
                          const displayWeight =
                            customWeightsMap[weightKey] !== undefined
                              ? customWeightsMap[weightKey]
                              : fallbackShare;

                          return (
                            <div
                              key={`${les.lessonFr}_${idx}`}
                              className={`w-full rounded-lg px-2 py-1.5 border transition flex items-center justify-between gap-1.5 ${
                                checked
                                  ? "bg-teal-50/90 border-teal-300 text-teal-950"
                                  : "bg-white border-transparent hover:bg-slate-100 text-slate-700"
                              }`}
                            >
                              <label className="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => onToggleDsLessonIndex(idx)}
                                  className="rounded border-slate-300 text-teal-700 focus:ring-teal-600 w-3.5 h-3.5 accent-teal-700 shrink-0"
                                />
                                <span
                                  className="text-[11px] font-bold truncate"
                                  title={displayLesson}
                                >
                                  {idx + 1}. {displayLesson}
                                </span>
                              </label>
                              {checked &&
                                (onChangeDsLessonWeight ? (
                                  <input
                                    type="number"
                                    min={5}
                                    max={100}
                                    step={5}
                                    value={displayWeight}
                                    onChange={(e) =>
                                      onChangeDsLessonWeight(
                                        idx,
                                        Math.max(
                                          5,
                                          Math.min(
                                            100,
                                            Number(e.target.value) || 0
                                          )
                                        )
                                      )
                                    }
                                    aria-label={
                                      isFr
                                        ? `Poids du chapitre ${idx + 1}`
                                        : `وزن الدرس ${idx + 1}`
                                    }
                                    className="w-12 rounded border border-teal-200 bg-white px-1 py-0.5 text-center font-mono text-[10px] font-black text-teal-900 tabular-nums shrink-0"
                                  />
                                ) : (
                                  <span className="px-1.5 py-0.5 rounded bg-teal-700 text-white font-mono text-[10px] font-black tabular-nums shrink-0">
                                    {displayWeight}%
                                  </span>
                                ))}
                            </div>
                          );
                        })
                      ) : (
                        filteredLessons.map(({ les, idx }) => {
                          const active = idx === selectedLessonIdx;
                          const displayLesson = isFr
                            ? les.lessonFr || les.lessonAr
                            : les.lessonAr;
                          return (
                            <button
                              key={`${les.lessonFr}_${idx}`}
                              type="button"
                              onClick={() => onChangeSelectedLessonIdx(idx)}
                              className={`w-full text-start rounded-lg px-2.5 py-1.5 text-[11px] leading-snug font-bold transition cursor-pointer block truncate ${
                                active
                                  ? "bg-teal-700 text-white"
                                  : "text-slate-700 hover:bg-slate-100"
                              }`}
                              title={displayLesson}
                            >
                              {idx + 1}. {displayLesson}
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {recentLessons.length > 0 && (
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-black text-slate-600">
                        <Clock className="w-3.5 h-3.5 text-teal-700" />
                        <span>
                          {isFr ? "Chapitres récents" : "آخر الدروس"}
                        </span>
                      </div>
                      {recentLessons.map((rec) => (
                        <button
                          key={`${rec.trackCode}_${rec.lessonIdx}`}
                          type="button"
                          onClick={() => {
                            if (rec.trackCode !== selectedTrackCode) {
                              onSelectTrackCode(rec.trackCode);
                            }
                            onChangeSemester(rec.semester);
                            onChangeSelectedLessonIdx(rec.lessonIdx);
                          }}
                          className="w-full text-start rounded-lg bg-slate-50 hover:bg-teal-50/50 border border-slate-100 hover:border-teal-200 px-2.5 py-1.5 transition cursor-pointer"
                        >
                          <div className="text-[11px] font-bold text-slate-800 line-clamp-1">
                            {isFr
                              ? rec.lessonTitleFr || rec.lessonTitleAr
                              : rec.lessonTitleAr}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </aside>
              )}

              {/* العمود الأوسط: شريط الحزمة الرفيع + Segment Control + 4 إعدادات أساسية */}
              {!focusMode && (
                <section className="space-y-3 min-w-0 print:hidden no-print lg:h-full lg:overflow-y-auto studio-scroll pe-0.5">
                  <ChapterBundleStrip
                    records={savedItems}
                    trackCode={selectedTrackCode}
                    lessonTitleAr={currentLessonAr}
                    lessonTitleFr={currentLessonFr}
                    activeTab={activeTab}
                    docLang={docLang}
                    onOpenSavedRecord={handleOpenFromLibrary}
                    onSelectTabToCreate={handleSelectTab}
                  />

                  <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      {sidebarCollapsed && (
                        <button
                          type="button"
                          onClick={() => setSidebarCollapsed(false)}
                          aria-label={
                            isFr ? "Afficher les chapitres" : "إظهار شجرة الدروس"
                          }
                          className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-800 border border-slate-200 text-[11px] font-black inline-flex items-center gap-1 transition cursor-pointer"
                        >
                          <PanelRightOpen
                            className="w-3.5 h-3.5 rtl:scale-x-100 ltr:-scale-x-100"
                            strokeWidth={DESK_ICON_STROKE.CONTROL}
                          />
                          <span>{isFr ? "Chapitres" : "الدروس"}</span>
                        </button>
                      )}
                      <span className="text-[13px] font-black text-slate-900">
                        {isFr ? "Paramètres du document" : "إعدادات الوثيقة"}
                      </span>
                    </div>

                    {/* تبويبات الوثائق الستة بأسلوب Segment Control هادئ */}
                    <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                      {DESK_TABS.map((tab) => {
                        const Icon = DESK_DOC_ICON_MAP[tab.id].icon;
                        const active = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => handleSelectTab(tab.id)}
                            className={`inline-flex items-center justify-center gap-1 py-1.5 px-1.5 rounded-lg text-[11px] font-black transition cursor-pointer ${
                              active
                                ? "bg-teal-700 text-white shadow-2xs"
                                : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                            }`}
                          >
                            <Icon
                              className="w-3.5 h-3.5 shrink-0"
                              strokeWidth={DESK_ICON_STROKE.CONTROL}
                            />
                            <span className="truncate">
                              {isFr ? tab.labelFr : tab.labelAr}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* أهم 4 إعدادات فقط بشكل ظاهر ومباشر */}
                    <div
                      dir={isFr ? "ltr" : "rtl"}
                      data-doc-direction={isFr ? "ltr" : "rtl"}
                      className="space-y-3 text-start"
                    >
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          {isFr ? "Langue" : "لغة الوثيقة"}
                        </label>
                        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-0.5 rounded-xl">
                          {(
                            [
                              ["AR", "العربية"],
                              ["FR", "BIOF"],
                              ["BILINGUAL", isFr ? "Bilingue" : "مزدوجة"],
                            ] as const
                          ).map(([val, lbl]) => (
                            <button
                              key={val}
                              type="button"
                              onClick={() => onChangeDocLang(val)}
                              className={`py-1.5 text-[11px] font-black rounded-lg transition cursor-pointer ${
                                docLang === val
                                  ? "bg-white text-teal-800 shadow-2xs"
                                  : "text-slate-600 hover:text-slate-900"
                              }`}
                            >
                              {lbl}
                            </button>
                          ))}
                        </div>
                      </div>

                      {activeTab === "DS" ? (
                        <div className="space-y-2.5">
                          <DsTagCoverageBadge
                            selectedLessons={activeDsSelectedLessons}
                            expectedStationLessons={expectedDsStationLessons}
                            docLang={docLang}
                          />

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-slate-700">
                              {isFr ? "Modèle" : "نموذج الفرض"}
                            </label>
                            <div className="grid grid-cols-3 gap-1 bg-slate-100 p-0.5 rounded-xl">
                              {(
                                [
                                  ["A", "A"],
                                  ["B", "B"],
                                  ["BOTH", "A + B"],
                                ] as const
                              ).map(([m, lbl]) => (
                                <button
                                  key={m}
                                  type="button"
                                  onClick={() => onChangeExamModel(m)}
                                  className={`py-1.5 text-[11px] font-black rounded-lg transition cursor-pointer ${
                                    examModel === m
                                      ? "bg-white text-teal-800 shadow-2xs"
                                      : "text-slate-600 hover:text-slate-900"
                                  }`}
                                >
                                  {lbl}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* وضع الإشهاد (جهوي للأولى باك / وطني للثانية باك) */}
                          {certificationKind !== null &&
                            onToggleCertificationExamMode && (
                              <button
                                type="button"
                                role="switch"
                                aria-checked={certificationExamMode}
                                onClick={() =>
                                  onToggleCertificationExamMode(
                                    !certificationExamMode
                                  )
                                }
                                className={`print:hidden no-print w-full rounded-xl border px-3 py-2 text-start transition cursor-pointer flex items-center justify-between gap-2 ${
                                  certificationExamMode
                                    ? "bg-teal-50/80 border-teal-300 text-teal-950 shadow-2xs"
                                    : "bg-slate-50/80 hover:bg-slate-100/80 border-slate-200 text-slate-800"
                                }`}
                              >
                                <div className="flex items-start gap-2 min-w-0">
                                  <CertIcon
                                    className={`w-4 h-4 mt-0.5 shrink-0 ${
                                      certificationExamMode
                                        ? "text-teal-700"
                                        : "text-slate-600"
                                    }`}
                                    strokeWidth={DESK_ICON_STROKE.CARD}
                                  />
                                  <div className="min-w-0">
                                    <div className="text-[11.5px] font-black leading-snug">
                                      {certificationKind === "REGIONAL"
                                        ? isFr
                                          ? "Mode certification — Préparation Régional"
                                          : "وضع الإشهاد — محاكاة الامتحان الجهوي"
                                        : isFr
                                        ? "Mode certification — Préparation National"
                                        : "وضع الإشهاد — محاكاة الامتحان الوطني"}
                                    </div>
                                    <div className="text-[10.5px] font-semibold text-slate-600 mt-0.5">
                                      {isFr
                                        ? "Cadre référentiel officiel · 30% / 50% / 20%"
                                        : "وفق الإطار المرجعي الرسمي · 30% / 50% / 20%"}
                                    </div>
                                  </div>
                                </div>
                                <span
                                  aria-hidden="true"
                                  className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                                    certificationExamMode
                                      ? "bg-teal-700"
                                      : "bg-slate-300"
                                  }`}
                                >
                                  <span
                                    className={`inline-block h-3.5 w-3.5 rounded-full bg-white shadow-xs transition-transform ${
                                      certificationExamMode
                                        ? isFr
                                          ? "translate-x-4.5"
                                          : "-translate-x-4.5"
                                        : isFr
                                        ? "translate-x-1"
                                        : "-translate-x-1"
                                    }`}
                                  />
                                </span>
                              </button>
                            )}
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-slate-700">
                            {isFr ? "Modèle de mise en page" : "القالب الطباعي"}
                          </label>
                          <select
                            value={printLayoutTemplateId}
                            onChange={(e) =>
                              onChangePrintLayoutTemplate(
                                e.target.value as PrintLayoutTemplateId
                              )
                            }
                            aria-label={
                              isFr ? "Modèle de mise en page" : "القالب الطباعي"
                            }
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                          >
                            {isLettres && (
                              <option value="KOUZIBER_LETTRES_WORKBOOK">
                                {isFr
                                  ? "Cahier Filière Lettres"
                                  : "كراسة سلك الآداب"}
                              </option>
                            )}
                            <option value="KOUZIBER_COURS_STY">
                              {isFr
                                ? "cours.sty authentique"
                                : "cours.sty الأصيل"}
                            </option>
                            <option value="KOUZIBER_FICHE_CHAPITRE_RIBBON">
                              Fiche Chapitre
                            </option>
                            <option value="STANDARD_ACADEMIC">
                              {isFr
                                ? "Académique standard (OP 2007)"
                                : "أكاديمي قياسي (OP 2007)"}
                            </option>
                          </select>
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700">
                          {isFr ? "Édition" : "إظهار التصحيح / النسخة"}
                        </label>
                        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-xl">
                          <button
                            type="button"
                            onClick={() =>
                              onChangeIncludeDetailedSolutions(false)
                            }
                            className={`py-1.5 text-[11px] font-black rounded-lg transition cursor-pointer ${
                              !includeDetailedSolutions
                                ? "bg-white text-teal-800 shadow-2xs"
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            {isFr ? "Élève" : "نسخة التلميذ"}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onChangeIncludeDetailedSolutions(true)
                            }
                            className={`py-1.5 text-[11px] font-black rounded-lg transition cursor-pointer ${
                              includeDetailedSolutions
                                ? "bg-white text-teal-800 shadow-2xs"
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            {isFr
                              ? "Professeur"
                              : isLettres
                              ? "الأستاذ (بالأحمر)"
                              : "نسخة الأستاذ"}
                          </button>
                        </div>
                      </div>

                      {/* إعدادات إضافية مطوية افتراضياً */}
                      <div className="border-t border-slate-100 pt-2">
                        <button
                          type="button"
                          onClick={() => setShowExtraSettings((v) => !v)}
                          aria-expanded={showExtraSettings}
                          className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 transition cursor-pointer"
                        >
                          <span>
                            {isFr
                              ? "Options avancées (En-tête, Exercices, Modèle)"
                              : "إعدادات إضافية (الترويسة، التمارين، القالب)"}
                          </span>
                          {showExtraSettings ? (
                            <ChevronUp
                              className="w-3.5 h-3.5 text-slate-500"
                              strokeWidth={DESK_ICON_STROKE.CONTROL}
                            />
                          ) : (
                            <ChevronDown
                              className="w-3.5 h-3.5 text-slate-500"
                              strokeWidth={DESK_ICON_STROKE.CONTROL}
                            />
                          )}
                        </button>

                        {showExtraSettings && (
                          <div className="mt-2 space-y-2 rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                            {activeTab === "DS" && (
                              <select
                                value={printLayoutTemplateId}
                                onChange={(e) =>
                                  onChangePrintLayoutTemplate(
                                    e.target.value as PrintLayoutTemplateId
                                  )
                                }
                                aria-label={
                                  isFr
                                    ? "Modèle du devoir surveillé"
                                    : "قالب الفرض المحروس"
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-900"
                              >
                                <option value="KOUZIBER_PURPLE_MODERN_AB">
                                  {isFr
                                    ? "Violet moderne double A/B"
                                    : "البنفسجي المزدوج A/B"}
                                </option>
                                <option value="KOUZIBER_SARITH20_CIRCUIT">
                                  {isFr
                                    ? "Sarith20 vectoriel + Repère"
                                    : "Sarith20 المتجهي + المعلم"}
                                </option>
                                <option value="KOUZIBER_ARABESQUE_RIBBON">
                                  {isFr
                                    ? "Ruban décoratif (Alpha/Beta)"
                                    : "الشريط الزخرفي (Alpha/Beta)"}
                                </option>
                                <option value="STANDARD_ACADEMIC">
                                  {isFr ? "Académique standard" : "أكاديمي قياسي"}
                                </option>
                              </select>
                            )}

                            {(activeTab === "SERIE" ||
                              activeTab === "COURS") && (
                              <div className="flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
                                <span className="text-[11px] font-bold text-slate-700">
                                  {isFr ? "Nombre d'exercices" : "عدد التمارين"}
                                </span>
                                <input
                                  type="number"
                                  min={2}
                                  max={15}
                                  value={serieExerciseCount}
                                  onChange={(e) =>
                                    onChangeSerieExerciseCount(
                                      Math.max(
                                        2,
                                        Math.min(15, Number(e.target.value) || 6)
                                      )
                                    )
                                  }
                                  className="w-16 rounded border border-slate-300 bg-slate-50 px-2 py-0.5 text-center text-xs font-black"
                                />
                              </div>
                            )}

                            {activeTab === "DM" && (
                              <input
                                type="text"
                                value={dmDueDate}
                                onChange={(e) =>
                                  onChangeDmDueDate(e.target.value)
                                }
                                placeholder={
                                  isFr
                                    ? "Date de remise du devoir maison"
                                    : "تاريخ إرجاع الفرض المنزلي"
                                }
                                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold"
                              />
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                              <input
                                type="text"
                                value={prof}
                                onChange={(e) => onChangeProf(e.target.value)}
                                placeholder={
                                  isFr ? "Nom du professeur" : "اسم الأستاذ"
                                }
                                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
                              />
                              <input
                                type="text"
                                value={year}
                                onChange={(e) => onChangeYear(e.target.value)}
                                placeholder={
                                  isFr ? "Année scolaire" : "الموسم الدراسي"
                                }
                                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
                              />
                              <input
                                type="text"
                                value={school}
                                onChange={(e) => onChangeSchool(e.target.value)}
                                placeholder={
                                  isFr ? "Établissement" : "اسم المؤسسة"
                                }
                                className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </section>
              )}

              {/* العمود الأيسر: مسرح ورقة A4 النقي الهادئ */}
              <main className="space-y-2.5 min-w-0 lg:h-full lg:min-h-0 lg:flex lg:flex-col">
                {/* شريط المعاينة والإجراءات الموحّد: مؤشرات A4 + التوازن الزمني + فواصل الصفحات + أزرار الإخراج */}
                <div className="print:hidden no-print shrink-0 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3 py-2 shadow-2xs flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex flex-wrap items-center gap-1.5 text-xs font-black text-slate-800">
                    <span>{isFr ? "Aperçu A4" : "معاينة A4"}</span>

                    {stageMetrics && (
                      <span
                        className="inline-flex items-center gap-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 px-2 py-0.5 text-[10.5px] font-mono font-bold tabular-nums"
                        title={
                          isFr
                            ? "Nombre estimé de pages A4"
                            : "عدد صفحات A4 الفعلي"
                        }
                      >
                        {stageMetrics.pageCount} {isFr ? "p. A4" : "ص A4"}
                      </span>
                    )}

                    {stageMetrics?.isExamModule && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-bold tabular-nums ${
                          stageMetrics.timeStatus === "OPTIMAL"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                            : stageMetrics.timeStatus === "DENSE"
                            ? "bg-amber-50 border-amber-200 text-amber-800"
                            : stageMetrics.timeStatus === "OVERLOAD"
                            ? "bg-rose-50 border-rose-200 text-rose-800"
                            : "bg-sky-50 border-sky-200 text-sky-800"
                        }`}
                        title={
                          isFr
                            ? `Temps élève estimé : ${stageMetrics.estimatedStudentMinutes} min / Durée officielle : ${stageMetrics.officialMinutes} min`
                            : `زمن التلميذ المتوقع: ${stageMetrics.estimatedStudentMinutes} د / الحصيص الرسمي: ${stageMetrics.officialMinutes} د`
                        }
                      >
                        <Clock
                          className="w-3 h-3 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        <span>
                          {stageMetrics.estimatedStudentMinutes}
                          {isFr ? " min" : " د"} ·{" "}
                          {stageMetrics.timeStatus === "OPTIMAL"
                            ? isFr
                              ? "Équilibré"
                              : "متوازن"
                            : stageMetrics.timeStatus === "DENSE"
                            ? isFr
                              ? "Dense"
                              : "مكثف"
                            : stageMetrics.timeStatus === "OVERLOAD"
                            ? isFr
                              ? "Surchargé"
                              : "متجاوز"
                            : isFr
                            ? "Léger"
                            : "خفيف"}
                        </span>
                      </span>
                    )}

                    {onToggleA4PageBreaks && (
                      <button
                        type="button"
                        aria-pressed={showA4PageBreaks}
                        onClick={onToggleA4PageBreaks}
                        className={`print:hidden no-print inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-bold transition cursor-pointer ${
                          showA4PageBreaks
                            ? "bg-teal-700 text-white border-teal-800"
                            : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                        title={
                          isFr
                            ? "Afficher ou masquer les lignes de saut de page A4"
                            : "إظهار أو إخفاء خطوط فواصل صفحات A4 المنقطة"
                        }
                      >
                        <Layers
                          className="w-3 h-3 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        <span>{isFr ? "Repères A4" : "فواصل A4"}</span>
                      </button>
                    )}

                    {/* أدوات الورقة الفورية الثلاث: تنويع المعطيات | تحرير مباشر | شبكة المعلم (O,i,j) */}
                    {onRegenerateVariant && (
                      <button
                        type="button"
                        onClick={onRegenerateVariant}
                        className="print:hidden no-print inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 text-slate-700 hover:text-teal-900 px-2 py-0.5 text-[10.5px] font-bold transition cursor-pointer"
                        title={
                          isFr
                            ? "Générer une variante numérique parallèle"
                            : "تنويع المعطيات والأرقام وتوليد صيغة موازية جديدة"
                        }
                      >
                        <RefreshCw
                          className="w-3 h-3 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        <span>{isFr ? "Variante" : "تنويع"}</span>
                        {variationSeed > 0 && (
                          <span className="font-mono text-[9.5px] font-black text-teal-800 tabular-nums">
                            #{variationSeed}
                          </span>
                        )}
                      </button>
                    )}

                    {onToggleInlineEditable && (
                      <button
                        type="button"
                        aria-pressed={isInlineEditable}
                        onClick={onToggleInlineEditable}
                        className={`print:hidden no-print inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-bold transition cursor-pointer ${
                          isInlineEditable
                            ? "bg-teal-700 text-white border-teal-800"
                            : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                        title={
                          isFr
                            ? "Activer l'édition directe du texte sur la feuille A4"
                            : "تفعيل التحرير المباشر للنص والأسئلة على ورقة A4"
                        }
                      >
                        <PenLine
                          className="w-3 h-3 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        <span>{isFr ? "Éditer" : "تحرير"}</span>
                      </button>
                    )}

                    {activeTab === "DS" &&
                      onToggleStudentCoordinateGrid &&
                      (stageMetrics?.needsCoordinateGrid ||
                        stageMetrics?.showCoordinateGrid) && (
                        <button
                          type="button"
                          aria-pressed={Boolean(stageMetrics?.showCoordinateGrid)}
                          onClick={onToggleStudentCoordinateGrid}
                          className={`print:hidden no-print inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-bold transition cursor-pointer ${
                            stageMetrics?.showCoordinateGrid
                              ? "bg-slate-800 text-white border-slate-800"
                              : "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                          }`}
                          title={
                            isFr
                              ? "Afficher ou masquer le repère élève (O,i,j)"
                              : "إظهار أو إخفاء شبكة المعلم المتعامد الممنظم (O,i,j) للتلميذ"
                          }
                        >
                          <Grid2x2
                            className="w-3 h-3 shrink-0"
                            strokeWidth={DESK_ICON_STROKE.CONTROL}
                          />
                          <span className="font-mono">(O,i,j)</span>
                        </button>
                      )}

                    {saveFeedback && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 py-0.5 text-[10px] font-black">
                        <Check
                          className="w-3.5 h-3.5"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        {isFr ? "Enregistré" : "تم الحفظ"}
                      </span>
                    )}
                    {pendingPrint && (
                      <span className="text-[10px] font-bold text-teal-700">
                        {isFr
                          ? "Préparation de l'impression..."
                          : "جاري تجهيز الطباعة..."}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-3.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-black inline-flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                      title={
                        isFr
                          ? "Impression vectorielle nette via le navigateur (Ctrl+P)"
                          : "طباعة متجهية نظيفة عبر المتصفح (Ctrl+P)"
                      }
                    >
                      <Printer
                        className="w-3.5 h-3.5"
                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                      />
                      <span>
                        {isFr ? "Imprimer / PDF Vectoriel" : "طباعة / PDF متجهي"}
                      </span>
                    </button>

                    {/* قائمة منسدلة نظيفة للتصدير الثانوي */}
                    <div ref={exportMenuRef} className="relative">
                      <button
                        type="button"
                        onClick={() => setIsExportMenuOpen((v) => !v)}
                        aria-expanded={isExportMenuOpen}
                        aria-haspopup="menu"
                        className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 text-xs font-bold inline-flex items-center gap-1 transition cursor-pointer"
                      >
                        <Download
                          className="w-3.5 h-3.5 text-slate-600"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        <span>{isFr ? "Exporter" : "تصدير"}</span>
                        <ChevronDown
                          className="w-3.5 h-3.5 text-slate-500"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                      </button>

                      {isExportMenuOpen && (
                        <div
                          role="menu"
                          className="absolute end-0 mt-1.5 w-52 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-white shadow-lg p-1.5 z-40 space-y-1"
                        >
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setIsExportMenuOpen(false);
                              onTriggerVectorPdf();
                            }}
                            className="w-full text-start px-2.5 py-2 rounded-lg hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-2 cursor-pointer"
                          >
                            <FileText
                              className="w-4 h-4 text-teal-700 shrink-0"
                              strokeWidth={DESK_ICON_STROKE.CARD}
                            />
                            <span>
                              {isFr
                                ? "PDF Image (Archive / QR)"
                                : "PDF مصوّر (للأرشفة / QR)"}
                            </span>
                          </button>
                          <button
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setIsExportMenuOpen(false);
                              onExportXeLatex();
                            }}
                            className="w-full text-start px-2.5 py-2 rounded-lg hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-2 cursor-pointer"
                          >
                            <FileCode2
                              className="w-4 h-4 text-teal-700 shrink-0"
                              strokeWidth={DESK_ICON_STROKE.CARD}
                            />
                            <span>XeLaTeX / Overleaf</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleQuickSave}
                      title={
                        isFr
                          ? "Enregistrement rapide (Ctrl+S)"
                          : "حفظ سريع (Ctrl+S)"
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer border ${
                        saveFeedback
                          ? "bg-emerald-50 text-emerald-800 border-emerald-300"
                          : "bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {saveFeedback ? (
                        <Check
                          className="w-3.5 h-3.5 text-emerald-700"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                      ) : (
                        <Save
                          className="w-3.5 h-3.5 text-slate-600"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                      )}
                      <span>
                        {saveFeedback
                          ? isFr
                            ? "Enregistré"
                            : "تم الحفظ"
                          : isFr
                          ? "Enregistrer"
                          : "حفظ"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* حاوية ورقة A4 النقية */}
                <div className="print-desk-frame relative rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden lg:flex-1 lg:min-h-0 lg:flex lg:flex-col">
                  <div
                    ref={previewScrollRef}
                    dir={isFr ? "ltr" : "rtl"}
                    className="print-desk-scroll studio-scroll max-h-[calc(100vh-145px)] lg:max-h-none lg:flex-1 lg:min-h-0 overflow-auto p-3 sm:p-5 flex justify-center items-start"
                  >
                    <div
                      className={`print-zoom-wrapper bg-white shadow-lg ring-1 ring-slate-200/80 rounded-lg transition-transform duration-200 ${zoomScaleClass} ${
                        zoomMode === "FIT" ? "max-w-[210mm]" : "w-[210mm] max-w-none shrink-0"
                      }`}
                    >
                      {previewNode}
                    </div>
                  </div>

                  {/* الشريط العائم: تكبير + تبديل النسخة + وضع التركيز */}
                  <div
                    dir={isFr ? "ltr" : "rtl"}
                    className="print:hidden no-print shrink-0 sticky bottom-2 mx-auto mb-2 w-fit max-w-[96%] z-10 flex flex-wrap items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 shadow-md px-3 py-1.5"
                  >
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600">
                      <ZoomIn className="w-3.5 h-3.5 text-slate-500" />
                      {(
                        [
                          ["75", "75%"],
                          ["100", "100%"],
                          ["FIT", isFr ? "Ajuster" : "ملاءمة"],
                        ] as const
                      ).map(([mode, label]) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setZoomMode(mode)}
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                            zoomMode === mode
                              ? "bg-teal-50 text-teal-800 border-teal-200/80"
                              : "text-slate-600 hover:bg-slate-100 border-transparent"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <span className="h-4 w-px bg-slate-200" />

                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onChangeIncludeDetailedSolutions(false)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                          !includeDetailedSolutions
                            ? "bg-teal-50 text-teal-800 border-teal-200/80"
                            : "text-slate-600 hover:bg-slate-100 border-transparent"
                        }`}
                      >
                        {isFr ? "Élève" : "التلميذ"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeIncludeDetailedSolutions(true)}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                          includeDetailedSolutions
                            ? "bg-teal-50 text-teal-800 border-teal-200/80"
                            : "text-slate-600 hover:bg-slate-100 border-transparent"
                        }`}
                      >
                        {isFr ? "Professeur" : "الأستاذ"}
                      </button>
                    </div>

                    <span className="h-4 w-px bg-slate-200" />

                    <button
                      type="button"
                      onClick={() => setFocusMode((v) => !v)}
                      aria-pressed={focusMode}
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                        focusMode
                          ? "bg-slate-800 text-white border-slate-800"
                          : "text-slate-700 hover:bg-slate-100 border-transparent"
                      }`}
                      title={
                        isFr
                          ? "Masquer les panneaux latéraux pour agrandir l'aperçu A4"
                          : "طي العمودين الأيمن والأوسط لتوسيع معاينة A4"
                      }
                    >
                      {focusMode ? (
                        <Minimize2
                          className="w-3.5 h-3.5"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                      ) : (
                        <Maximize2
                          className="w-3.5 h-3.5"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                      )}
                      <span>
                        {focusMode
                          ? isFr
                            ? "Quitter focus"
                            : "إنهاء التركيز"
                          : isFr
                          ? "Mode focus"
                          : "وضع التركيز"}
                      </span>
                    </button>
                  </div>
                </div>
              </main>
            </div>
          )}

          {/* شريط الإجراءات السياقي عند اختيار أكثر من درس في DS */}
          <DsContextualActionBar
            visible={
              deskView === "EDITOR" &&
              activeTab === "DS" &&
              !focusMode &&
              selectedLessonIndices.length > 1 &&
              dismissedBarSig !== dsSelectionSignature
            }
            selectedCount={selectedLessonIndices.length}
            totalWeightPercent={activeDsTotalWeight}
            docLang={docLang}
            onEqualizeWeights={onEqualizeDsWeights}
            onRegenerateVariant={onRegenerateVariant}
            onOpenPreview={handleOpenPreviewFromContextualBar}
            onDismiss={() => setDismissedBarSig(dsSelectionSignature)}
          />

          {/* بوابة الأسلاك السريعة */}
          <CycleHubPopover
            isOpen={isCycleHubOpen}
            selectedTrackCode={selectedTrackCode}
            docLang={docLang}
            savedCountsByTrack={savedCountsByTrack}
            onSelectTrack={(code) => {
              onSelectTrackCode(code);
              setDeskView("EDITOR");
            }}
            onClose={() => setIsCycleHubOpen(false)}
          />

          {/* خريطة المسلك التفاعلية (تحميل كسول) */}
          {isCurriculumMapOpen && (
            <React.Suspense fallback={null}>
              <TrackCurriculumModal
                isOpen={isCurriculumMapOpen}
                currentTrack={currentTrack}
                selectedLessonIdx={selectedLessonIdx}
                docLang={docLang}
                records={savedItems}
                onSelectLesson={(sem, key, idx) => {
                  onChangeSemester(sem);
                  onChangeDsKey(key);
                  onChangeSelectedLessonIdx(idx);
                  setDeskView("EDITOR");
                }}
                onClose={() => setIsCurriculumMapOpen(false)}
              />
            </React.Suspense>
          )}

          {/* درج خزنة النماذج المرجعية */}
          {isVaultDrawerOpen && (
            <div
              dir={isFr ? "ltr" : "rtl"}
              role="dialog"
              aria-modal="true"
              aria-label={
                isFr ? "Coffre des modèles de référence" : "خزنة النماذج المرجعية"
              }
              className="print:hidden no-print fixed inset-0 z-[85] bg-slate-950/45 backdrop-blur-xs flex justify-start"
              onClick={() => setIsVaultDrawerOpen(false)}
            >
              <div
                className="w-full max-w-xl h-full bg-slate-50 shadow-2xl border-e border-slate-200 flex flex-col"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-4 py-3 bg-white border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-black text-slate-900 inline-flex items-center gap-1.5">
                    <VaultIcon
                      className="w-4 h-4 text-teal-700"
                      strokeWidth={DESK_ICON_STROKE.CARD}
                    />
                    {isFr
                      ? "Coffre des modèles de référence"
                      : "خزنة النماذج المرجعية"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsVaultDrawerOpen(false)}
                    className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                    aria-label={isFr ? "Fermer le coffre" : "إغلاق الخزنة"}
                  >
                    <X
                      className="w-4 h-4"
                      strokeWidth={DESK_ICON_STROKE.CARD}
                    />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto p-3">
                  <GoldenModelsVaultPanel
                    activeDocType={activeTab}
                    activeTrackCode={selectedTrackCode}
                    activeLanguage={docLang}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      );
    }
  );

DeskLibraryWorkspace.displayName = "DeskLibraryWorkspace";

export default DeskLibraryWorkspace;
