import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Clock,
  FileCode2,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Layers,
  PanelRightClose,
  PanelRightOpen,
  Printer,
  Save,
  Search,
  Sparkles,
  Star,
  ZoomIn,
} from "lucide-react";
import {
  CURRICULUM_DB,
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
} from "../services/goldenModelsService";
import {
  deletePedagogicalRecord,
  listPedagogicalRecords,
  savePedagogicalRecord,
} from "../utils/pedagogicalIndexedDbEngine";
import GoldenModelsVaultPanel from "./GoldenModelsVaultPanel";
import ChapterBundleStrip from "./desk/ChapterBundleStrip";
import SavedDocumentsCardGrid from "./desk/SavedDocumentsCardGrid";
import { mergeSavedDocumentSources } from "./desk/deskLibraryTypes";

export type DeskTabId =
  | "COURS"
  | "FICHE"
  | "SERIE"
  | "DS"
  | "DM"
  | "SUMMARY";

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
  previewNode: React.ReactNode;
}

interface RecentLessonEntry {
  trackCode: string;
  trackLabelAr: string;
  lessonIdx: number;
  lessonTitleAr: string;
  semester: SemesterType;
  ts: number;
}

type PreviewZoomMode = "75" | "100" | "FIT";

const DESK_TABS: Array<{
  id: DeskTabId;
  labelAr: string;
  descAr: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: "COURS", labelAr: "درس", descAr: "درس كامل مع الخطاطات والخلاصة", icon: BookOpen },
  { id: "FICHE", labelAr: "جذاذة", descAr: "جذاذة تربوية وفق التوجيهات", icon: ClipboardList },
  { id: "SERIE", labelAr: "سلسلة تمارين", descAr: "تمارين موضوعاتية متدرجة", icon: Layers },
  { id: "DS", labelAr: "فرض محروس", descAr: "مذكرة 142-08 ونماذج A/B", icon: GraduationCap },
  { id: "DM", labelAr: "فرض منزلي", descAr: "مهام منزلية وتاريخ إرجاع", icon: FileText },
  { id: "SUMMARY", labelAr: "ملخص", descAr: "خلاصة مركزة وجدول الصيغ", icon: FileSpreadsheet },
];

const LOCAL_MIRROR_KEY = "math_platform_firebase_exams_mirror_v1";
const RECENT_LESSONS_KEY = "kouziber_recent_lessons_v1";

function loadRecentLessons(): RecentLessonEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(RECENT_LESSONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export const DeskLibraryWorkspace: React.FC<DeskLibraryWorkspaceProps> = React.memo(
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
    previewNode,
  }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [curriculumSearch, setCurriculumSearch] = useState("");
    const [showExtraSettings, setShowExtraSettings] = useState(false);
    const [showVaultPanel, setShowVaultPanel] = useState(false);
    const [zoomMode, setZoomMode] = useState<PreviewZoomMode>("FIT");
    const [savedItems, setSavedItems] = useState<SavedExamRecord[]>(() =>
      loadLocalSavedExamsMirror()
    );
    const [recentLessons, setRecentLessons] = useState<RecentLessonEntry[]>(() =>
      loadRecentLessons()
    );
    const [saveFeedback, setSaveFeedback] = useState(false);
    const [activeGoldenModel, setActiveGoldenModel] =
      useState<GoldenModelRecord | null>(null);
    const vaultRef = useRef<HTMLDivElement | null>(null);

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
    }, [activeModule, dmSubType, ficheContentDetailLevel, printLayoutTemplateId]);

    const handleSelectTab = (tab: DeskTabId) => {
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
    };

    const allTrackLessons: LessonItem[] = useMemo(() => {
      const s1 = Object.values(currentTrack.semesters.S1 || {}).flat();
      const s2 = Object.values(currentTrack.semesters.S2 || {}).flat();
      return [...s1, ...s2];
    }, [currentTrack]);

    // تحميل النموذج المرجعي النشط المطابق تلقائياً
    useEffect(() => {
      let alive = true;
      findBestGoldenModel({
        docType: activeTab,
        trackCode: selectedTrackCode,
        language: docLang,
      })
        .then((m) => {
          if (alive) setActiveGoldenModel(m);
        })
        .catch(() => {
          if (alive) setActiveGoldenModel(null);
        });
      return () => {
        alive = false;
      };
    }, [activeTab, selectedTrackCode, docLang, showVaultPanel]);

    // حفظ آخر 3 دروس مستخدمة في localStorage
    useEffect(() => {
      const currentLesson = allTrackLessons[selectedLessonIdx];
      if (!currentLesson) return;
      const entry: RecentLessonEntry = {
        trackCode: selectedTrackCode,
        trackLabelAr: currentTrack.labelAr,
        lessonIdx: selectedLessonIdx,
        lessonTitleAr: currentLesson.lessonAr,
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
          window.localStorage.setItem(RECENT_LESSONS_KEY, JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });
    }, [selectedTrackCode, selectedLessonIdx, semester, currentTrack.labelAr, allTrackLessons]);

    const dsKeysForSem = Object.keys(currentTrack.semesters[semester] || {});

    const filteredTracksAndLessons = useMemo(() => {
      const q = curriculumSearch.trim().toLowerCase();
      if (!q) return allTrackLessons.map((les, idx) => ({ les, idx }));
      return allTrackLessons
        .map((les, idx) => ({ les, idx }))
        .filter(({ les }) =>
          `${les.lessonAr} ${les.lessonFr} ${currentTrack.labelAr} ${currentTrack.code}`
            .toLowerCase()
            .includes(q)
        );
    }, [allTrackLessons, curriculumSearch, currentTrack.labelAr, currentTrack.code]);

    const persistMirrorList = (list: SavedExamRecord[]) => {
      try {
        window.localStorage.setItem(LOCAL_MIRROR_KEY, JSON.stringify(list));
      } catch {
        // ignore storage quota errors
      }
    };

    // مزامنة مصدر الحقيقة الموحد مع IndexedDB (unit_dossiers) عند التحميل
    useEffect(() => {
      let alive = true;
      listPedagogicalRecords<SavedExamRecord>("unit_dossiers")
        .then((idbList) => {
          if (!alive) return;
          const payloads = idbList
            .map((entry) => entry.payload)
            .filter((p): p is SavedExamRecord => Boolean(p && p.id && p.trackCode));
          const merged = mergeSavedDocumentSources(
            payloads,
            loadLocalSavedExamsMirror()
          );
          setSavedItems(merged);
        })
        .catch(() => {
          // keep local mirror fallback silently
        });
      return () => {
        alive = false;
      };
    }, []);

    const handleQuickSave = () => {
      onSaveToLibrary();
      const latestMirror = loadLocalSavedExamsMirror();
      const newest = latestMirror[0];
      const merged = mergeSavedDocumentSources(
        newest ? [newest] : [],
        savedItems.length > 0 ? [...latestMirror, ...savedItems] : latestMirror
      );
      setSavedItems(merged);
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
      setTimeout(() => setSaveFeedback(false), 2200);
    };

    const handleRemoveSaved = (id: string) => {
      const next = savedItems.filter((x) => x.id !== id);
      setSavedItems(next);
      persistMirrorList(next);
      void deletePedagogicalRecord("unit_dossiers", id);
    };

    const handleDuplicateSaved = (rec: SavedExamRecord) => {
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
      const next = [copyRecord, ...savedItems];
      setSavedItems(next);
      persistMirrorList(next);
      void savePedagogicalRecord<SavedExamRecord>({
        storeName: "unit_dossiers",
        id: copyRecord.id,
        titleAr: copyRecord.titleAr,
        trackCode: copyRecord.trackCode,
        lessonId: `${copyRecord.trackCode}_S${copyRecord.semester}_${copyRecord.examKey}`,
        payload: copyRecord,
      });
      setSaveFeedback(true);
      setTimeout(() => setSaveFeedback(false), 1800);
    };

    const handlePrintSaved = (rec: SavedExamRecord) => {
      onLoadSavedExam(rec);
      window.setTimeout(() => {
        window.print();
      }, 280);
    };

    const currentLessonObj = allTrackLessons[selectedLessonIdx];
    const currentLessonAr = currentLessonObj?.lessonAr || "";
    const currentLessonFr = currentLessonObj?.lessonFr || "";

    const handleJumpToVault = () => {
      setShowVaultPanel(true);
      setTimeout(() => {
        vaultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 60);
    };

    const isLettres = isArtsAndHumanitiesTrack(selectedTrackCode);
    const zoomScaleClass =
      zoomMode === "75"
        ? "scale-[0.75] origin-top"
        : zoomMode === "100"
        ? "scale-100 origin-top"
        : "w-full";

    return (
      <div
        dir="rtl"
        className={`print-desk-root w-full max-w-[1920px] mx-auto px-3 sm:px-5 py-4 grid grid-cols-1 gap-4 items-start transition-all ${
          sidebarCollapsed
            ? "lg:grid-cols-[minmax(0,34%)_minmax(0,66%)]"
            : "lg:grid-cols-[minmax(0,20%)_minmax(0,30%)_minmax(0,50%)]"
        }`}
      >
        {/* العمود الأيمن (20%): المنهاج، البحث الفوري، آخر الدروس، ومكتبتي المحفوظة */}
        {!sidebarCollapsed && (
          <aside className="space-y-3 min-w-0 print:hidden no-print">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2 min-w-0">
                  <GraduationCap className="w-4 h-4 text-teal-700 shrink-0" />
                  <h2 className="text-xs font-black text-slate-900 truncate">
                    المنهاج والمسلك
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed(true)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-teal-700 hover:bg-slate-100 transition cursor-pointer"
                  title="طي الشريط الجانبي لتوسيع معاينة A4"
                  aria-label="طي الشريط الجانبي"
                >
                  <PanelRightClose className="w-4 h-4" />
                </button>
              </div>

              {/* حقل بحث فوري أعلى شجرة الدروس */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={curriculumSearch}
                  onChange={(e) => setCurriculumSearch(e.target.value)}
                  placeholder="بحث سريع في الدروس..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 pr-8 pl-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600">
                  المسلك ({Object.keys(CURRICULUM_DB).length})
                </label>
                <select
                  value={selectedTrackCode}
                  onChange={(e) => onSelectTrackCode(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                >
                  {Object.entries(CURRICULUM_DB).map(([code, tr]) => (
                    <option key={code} value={code}>
                      {tr.labelAr}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-1.5">
                <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-xl">
                  {(["S1", "S2"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => onChangeSemester(s)}
                      className={`py-1 text-[11px] font-black rounded-lg transition cursor-pointer ${
                        semester === s
                          ? "bg-white text-teal-800 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {s === "S1" ? "د1" : "د2"}
                    </button>
                  ))}
                </div>

                <select
                  value={dsKey}
                  onChange={(e) => onChangeDsKey(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-900"
                >
                  {dsKeysForSem.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>

              {/* قائمة الدروس القابلة للتصفية الفورية */}
              <div className="max-h-[210px] overflow-y-auto space-y-1 pl-0.5">
                {filteredTracksAndLessons.length === 0 ? (
                  <div className="text-center py-4 text-[11px] text-slate-400 font-semibold">
                    لا توجد دروس مطابقة للبحث.
                  </div>
                ) : (
                  filteredTracksAndLessons.map(({ les, idx }) => {
                    const active = idx === selectedLessonIdx;
                    return (
                      <button
                        key={`${les.lessonFr}_${idx}`}
                        type="button"
                        onClick={() => onChangeSelectedLessonIdx(idx)}
                        className={`w-full text-right rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer line-clamp-1 ${
                          active
                            ? "bg-teal-700 text-white shadow-2xs"
                            : "text-slate-700 hover:bg-slate-100"
                        }`}
                        title={les.lessonAr}
                      >
                        {idx + 1}. {les.lessonAr}
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* آخر 3 دروس مستخدمة (محفوظة في localStorage) */}
            {recentLessons.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3 space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-black text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-teal-700" />
                  <span>آخر الدروس المستخدمة</span>
                </div>
                <div className="space-y-1">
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
                      className="w-full text-right rounded-lg border border-slate-100 bg-slate-50 hover:border-teal-300 hover:bg-teal-50/40 px-2.5 py-1.5 transition cursor-pointer"
                    >
                      <div className="text-[11px] font-bold text-slate-900 line-clamp-1">
                        {rec.lessonTitleAr}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {rec.trackCode} · {rec.semester}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* مكتبتي المحفوظة بنظام البطاقات السريعة */}
            <SavedDocumentsCardGrid
              records={savedItems}
              currentTrackCode={selectedTrackCode}
              currentLessonAr={currentLessonAr}
              currentLessonFr={currentLessonFr}
              docLang={docLang}
              onOpenRecord={onLoadSavedExam}
              onPrintRecord={handlePrintSaved}
              onDuplicateRecord={handleDuplicateSaved}
              onDeleteRecord={handleRemoveSaved}
            />
          </aside>
        )}

        {/* العمود الأوسط (30%): شريط حزمة الدرس + 6 تبويبات + 4 إعدادات أساسية ظاهرة */}
        <section className="space-y-3 min-w-0 print:hidden no-print">
          <ChapterBundleStrip
            records={savedItems}
            trackCode={selectedTrackCode}
            lessonTitleAr={currentLessonAr}
            lessonTitleFr={currentLessonFr}
            activeTab={activeTab}
            docLang={docLang}
            onOpenSavedRecord={onLoadSavedExam}
            onSelectTabToCreate={handleSelectTab}
          />
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {sidebarCollapsed && (
                  <button
                    type="button"
                    onClick={() => setSidebarCollapsed(false)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-800 border border-slate-200 text-[11px] font-black inline-flex items-center gap-1.5 transition cursor-pointer"
                    title="إظهار شريط المنهاج"
                  >
                    <PanelRightOpen className="w-3.5 h-3.5" />
                    <span>المنهاج</span>
                  </button>
                )}
                <h2 className="text-xs font-black text-slate-900">
                  1. اختر نوع الوثيقة
                </h2>
              </div>

              {/* شارة النموذج المرجعي النشط */}
              <button
                type="button"
                onClick={handleJumpToVault}
                className="max-w-[60%] inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-900 px-2.5 py-1 text-[10px] font-bold transition cursor-pointer"
                title="تغيير النموذج المرجعي من خزنة النماذج"
              >
                <Star className="w-3 h-3 text-teal-700 shrink-0" />
                <span className="truncate">
                  {activeGoldenModel
                    ? `المرجع: ${activeGoldenModel.title}`
                    : "بلا نموذج مرجعي · إضافة"}
                </span>
              </button>
            </div>

            {/* التبويبات الستة */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DESK_TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleSelectTab(tab.id)}
                    className={`rounded-xl border p-2.5 text-right transition cursor-pointer flex flex-col gap-1 ${
                      active
                        ? "bg-teal-700 text-white border-teal-800 shadow-xs"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        className={`w-4 h-4 ${
                          active ? "text-teal-100" : "text-teal-700"
                        }`}
                      />
                      {active && (
                        <Sparkles className="w-3 h-3 text-amber-200" />
                      )}
                    </div>
                    <div className="text-xs font-black">{tab.labelAr}</div>
                    <div
                      className={`text-[10px] line-clamp-1 ${
                        active ? "text-teal-100" : "text-slate-500"
                      }`}
                    >
                      {tab.descAr}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* الإعدادات الأساسية الأربعة فقط (الكشف التدريجي) */}
            <div
              dir={docLang === "FR" ? "ltr" : "rtl"}
              data-doc-direction={docLang === "FR" ? "ltr" : "rtl"}
              className="border-t border-slate-100 pt-3 space-y-3 text-start"
            >
              {/* (1) لغة الوثيقة */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600">
                  2. لغة الوثيقة
                </label>
                <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                  {(
                    [
                      ["AR", "العربية"],
                      ["FR", "فرنسية BIOF"],
                      ["BILINGUAL", "مزدوجة"],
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

              {/* (2) القالب الطباعي */}
              {(activeTab === "COURS" ||
                activeTab === "FICHE" ||
                activeTab === "SERIE") && (
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600">
                    3. القالب الطباعي
                  </label>
                  <select
                    value={printLayoutTemplateId}
                    onChange={(e) =>
                      onChangePrintLayoutTemplate(
                        e.target.value as PrintLayoutTemplateId
                      )
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600"
                  >
                    {isLettres && (
                      <option value="KOUZIBER_LETTRES_WORKBOOK">
                        كراسة سلك الآداب (تلميذ / أستاذ)
                      </option>
                    )}
                    <option value="KOUZIBER_COURS_STY">
                      قالب cours.sty الأصيل (خطاطات + خلاصة + سلسلة)
                    </option>
                    <option value="KOUZIBER_FICHE_CHAPITRE_RIBBON">
                      جذاذة الفصل بالشريط المرجاني (Fiche Chapitre)
                    </option>
                    <option value="STANDARD_ACADEMIC">
                      النمط الأكاديمي القياسي (OP 2007)
                    </option>
                  </select>
                </div>
              )}

              {activeTab === "DS" && (
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600">
                    3. نموذج الفرض المحروس
                  </label>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                    {(
                      [
                        ["A", "النموذج A"],
                        ["B", "النموذج B"],
                        ["BOTH", "مزدوج A+B"],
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
              )}

              {/* (3) نسخة التلميذ / الأستاذ */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600">
                  4. نسخة الإخراج
                </label>
                <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => onChangeIncludeDetailedSolutions(false)}
                    className={`py-1.5 text-[11px] font-black rounded-lg transition cursor-pointer ${
                      !includeDetailedSolutions
                        ? "bg-white text-teal-800 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    نسخة التلميذ
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIncludeDetailedSolutions(true)}
                    className={`py-1.5 text-[11px] font-black rounded-lg transition cursor-pointer ${
                      includeDetailedSolutions
                        ? "bg-white text-teal-800 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {isLettres ? "نسخة الأستاذ (بالأحمر)" : "نسخة الأستاذ (مع الحل)"}
                  </button>
                </div>
              </div>

              {/* قسم الإعدادات الثانوية القابل للطي */}
              <div className="border-t border-slate-100 pt-2">
                <button
                  type="button"
                  onClick={() => setShowExtraSettings((v) => !v)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 transition cursor-pointer"
                >
                  <span>إعدادات إضافية (الترويسة، القالب، التمارين)</span>
                  {showExtraSettings ? (
                    <ChevronUp className="w-4 h-4 text-slate-500" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {showExtraSettings && (
                  <div className="mt-2.5 space-y-2.5 bg-slate-50/60 border border-slate-200 rounded-xl p-3">
                    {activeTab === "DS" && (
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-600">
                          قالب الفرض المحروس
                        </label>
                        <select
                          value={printLayoutTemplateId}
                          onChange={(e) =>
                            onChangePrintLayoutTemplate(
                              e.target.value as PrintLayoutTemplateId
                            )
                          }
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-900"
                        >
                          <option value="KOUZIBER_PURPLE_MODERN_AB">
                            البنفسجي المزدوج (صفحة لكل نموذج A/B)
                          </option>
                          <option value="KOUZIBER_SARITH20_CIRCUIT">
                            Sarith20 المتجهي + شبكة المعلم للتلميذ
                          </option>
                          <option value="KOUZIBER_ARABESQUE_RIBBON">
                            الشريط البنفسجي الزخرفي (CC Alpha / Beta)
                          </option>
                          <option value="STANDARD_ACADEMIC">
                            النمط الأكاديمي القياسي
                          </option>
                        </select>
                      </div>
                    )}

                    {(activeTab === "SERIE" || activeTab === "COURS") && (
                      <div className="flex items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-3 py-1.5">
                        <span className="text-xs font-bold text-slate-700">
                          عدد التمارين في السلسلة
                        </span>
                        <input
                          type="number"
                          min={2}
                          max={15}
                          value={serieExerciseCount}
                          onChange={(e) =>
                            onChangeSerieExerciseCount(
                              Math.max(2, Math.min(15, Number(e.target.value) || 6))
                            )
                          }
                          className="w-16 rounded-lg border border-slate-300 bg-slate-50 px-2 py-1 text-center text-xs font-black"
                        />
                      </div>
                    )}

                    {activeTab === "DM" && (
                      <div className="space-y-1">
                        <label className="text-[11px] font-bold text-slate-600">
                          تاريخ إرجاع الفرض المنزلي
                        </label>
                        <input
                          type="text"
                          value={dmDueDate}
                          onChange={(e) => onChangeDmDueDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold"
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={prof}
                        onChange={(e) => onChangeProf(e.target.value)}
                        placeholder="اسم الأستاذ"
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={year}
                        onChange={(e) => onChangeYear(e.target.value)}
                        placeholder="الموسم الدراسي"
                        className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold"
                      />
                      <input
                        type="text"
                        value={school}
                        onChange={(e) => onChangeSchool(e.target.value)}
                        placeholder="اسم المؤسسة"
                        className="sm:col-span-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* خزنة النماذج المرجعية (قابلة للطي/التوسيع) */}
          <div ref={vaultRef} className="space-y-2">
            <button
              type="button"
              onClick={() => setShowVaultPanel((v) => !v)}
              className="w-full flex items-center justify-between bg-white border border-slate-200 hover:border-teal-300 rounded-2xl px-4 py-2.5 text-xs font-black text-slate-800 shadow-xs transition cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Star className="w-4 h-4 text-teal-700" />
                <span>نماذجي المرجعية (Few-Shot)</span>
              </span>
              {showVaultPanel ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>
            {showVaultPanel && (
              <GoldenModelsVaultPanel
                activeDocType={activeTab}
                activeTrackCode={selectedTrackCode}
                activeLanguage={docLang}
              />
            )}
          </div>
        </section>

        {/* العمود الأيسر (50%): معاينة A4 مركزة داخل bg-slate-100 مع شريط تحكم عائم */}
        <main className="space-y-2.5 min-w-0">
          {/* شريط الإجراءات الموحد */}
          <div className="sticky top-14 z-20 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl p-2 shadow-xs flex flex-wrap items-center justify-between gap-2 print:hidden no-print">
            <span className="text-xs font-black text-slate-800 px-2 inline-flex items-center gap-1.5">
              <span>المعاينة الحية A4</span>
              {saveFeedback && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 px-2 py-0.5 text-[10px] font-black animate-pulse">
                  <Check className="w-3 h-3" />
                  تم الحفظ
                </span>
              )}
            </span>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-black flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                title="طباعة متجهية نظيفة عبر المتصفح (Save as PDF) بهوامش A4 وترقيم تلقائي"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>طباعة / PDF متجهي</span>
              </button>
              <button
                type="button"
                onClick={onTriggerVectorPdf}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-black flex items-center gap-1.5 transition cursor-pointer"
                title="PDF مصوّر (للأرشفة / QR) عبر jsPDF"
              >
                <FileText className="w-3.5 h-3.5 text-teal-700" />
                <span>PDF مصوّر (QR)</span>
              </button>
              <button
                type="button"
                onClick={onExportXeLatex}
                className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-black flex items-center gap-1.5 transition cursor-pointer"
                title="تصدير مشروع XeLaTeX جاهز لـ Overleaf"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>XeLaTeX / Overleaf</span>
              </button>
              <button
                type="button"
                onClick={handleQuickSave}
                className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition cursor-pointer border ${
                  saveFeedback
                    ? "bg-emerald-600 text-white border-emerald-700"
                    : "bg-slate-900 hover:bg-slate-800 text-white border-slate-900"
                }`}
              >
                {saveFeedback ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Save className="w-3.5 h-3.5" />
                )}
                <span>{saveFeedback ? "تم الحفظ" : "حفظ"}</span>
              </button>
            </div>
          </div>

          {/* حاوية ورقة A4 الهادئة مع شريط التكبير وتبديل النسخة العائم */}
          <div className="print-desk-frame relative rounded-2xl border border-slate-200 bg-slate-100 overflow-hidden">
            <div
              dir={docLang === "FR" ? "ltr" : "rtl"}
              className="print-desk-scroll max-h-[calc(100vh-165px)] overflow-auto p-3 sm:p-5 flex justify-center"
            >
              <div
                className={`print-zoom-wrapper bg-white shadow-lg ring-1 ring-slate-200/80 rounded-lg transition-transform duration-200 ${zoomScaleClass}`}
              >
                {previewNode}
              </div>
            </div>

            {/* شريط التحكم العائم أسفل المعاينة */}
            <div
              dir="rtl"
              className="sticky bottom-2 mx-auto mb-2 w-fit max-w-[96%] z-10 flex flex-wrap items-center gap-2 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200 shadow-md px-3 py-1.5 print:hidden no-print"
            >
              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600">
                <ZoomIn className="w-3.5 h-3.5 text-teal-700" />
                {(
                  [
                    ["75", "75%"],
                    ["100", "100%"],
                    ["FIT", "ملاءمة العرض"],
                  ] as const
                ).map(([mode, label]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setZoomMode(mode)}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-black transition cursor-pointer ${
                      zoomMode === mode
                        ? "bg-teal-700 text-white"
                        : "text-slate-600 hover:bg-slate-100"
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
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-black transition cursor-pointer ${
                    !includeDetailedSolutions
                      ? "bg-teal-700 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  نسخة التلميذ
                </button>
                <button
                  type="button"
                  onClick={() => onChangeIncludeDetailedSolutions(true)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-black transition cursor-pointer ${
                    includeDetailedSolutions
                      ? "bg-teal-700 text-white"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  نسخة الأستاذ
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }
);

DeskLibraryWorkspace.displayName = "DeskLibraryWorkspace";

export default DeskLibraryWorkspace;
