import React, { useMemo, useState } from "react";
import {
  BookOpen,
  ClipboardList,
  FileCode2,
  FileSpreadsheet,
  FileText,
  FolderHeart,
  GraduationCap,
  Layers,
  Printer,
  Save,
  Search,
  Sparkles,
  Trash2,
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
import {
  PrintLayoutTemplateId,
} from "../utils/printLayoutTemplates";
import {
  isArtsAndHumanitiesTrack,
} from "../utils/kouziberLettresWorkbookEngine";
import {
  SavedExamRecord,
  loadLocalSavedExamsMirror,
} from "../services/firebaseExamsService";
import GoldenModelsVaultPanel from "./GoldenModelsVaultPanel";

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
    const [libraryQuery, setLibraryQuery] = useState("");
    const [savedItems, setSavedItems] = useState<SavedExamRecord[]>(() =>
      loadLocalSavedExamsMirror()
    );
    const [saveFeedback, setSaveFeedback] = useState(false);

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

    const dsKeysForSem = Object.keys(currentTrack.semesters[semester] || {});

    const filteredLibrary = useMemo(() => {
      const q = libraryQuery.trim().toLowerCase();
      if (!q) return savedItems.slice(0, 12);
      return savedItems.filter((item) =>
        `${item.titleAr} ${item.titleFr} ${item.trackCode} ${item.examKey}`
          .toLowerCase()
          .includes(q)
      );
    }, [savedItems, libraryQuery]);

    const handleQuickSave = () => {
      onSaveToLibrary();
      setSavedItems(loadLocalSavedExamsMirror());
      setSaveFeedback(true);
      setTimeout(() => setSaveFeedback(false), 1800);
    };

    const handleRemoveSaved = (id: string) => {
      const next = savedItems.filter((x) => x.id !== id);
      setSavedItems(next);
      try {
        window.localStorage.setItem(LOCAL_MIRROR_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
    };

    const isLettres = isArtsAndHumanitiesTrack(selectedTrackCode);

    return (
      <div
        dir="rtl"
        className="w-full max-w-[1800px] mx-auto px-3 sm:px-5 py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
      >
        {/* العمود الأيمن: اختيار المستوى والمسلك والدرس + مكتبتي المحفوظة */}
        <aside className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
              <GraduationCap className="w-4 h-4 text-teal-700" />
              <h2 className="text-sm font-black text-slate-900">
                المستوى والمسلك والدرس
              </h2>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600">
                المسلك الدراسي ({Object.keys(CURRICULUM_DB).length} مسلكاً)
              </label>
              <select
                value={selectedTrackCode}
                onChange={(e) => onSelectTrackCode(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                {Object.entries(CURRICULUM_DB).map(([code, tr]) => (
                  <option key={code} value={code}>
                    {tr.labelAr}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600">
                  الدورة
                </label>
                <div className="grid grid-cols-2 gap-1 bg-slate-100 p-0.5 rounded-xl">
                  {(["S1", "S2"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => onChangeSemester(s)}
                      className={`py-1.5 text-xs font-black rounded-lg transition cursor-pointer ${
                        semester === s
                          ? "bg-white text-teal-800 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {s === "S1" ? "دورة 1" : "دورة 2"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600">
                  الفرض / المحطة
                </label>
                <select
                  value={dsKey}
                  onChange={(e) => onChangeDsKey(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-900"
                >
                  {dsKeysForSem.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-slate-600">
                الدرس المستهدف
              </label>
              <select
                value={selectedLessonIdx}
                onChange={(e) => onChangeSelectedLessonIdx(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900"
              >
                {allTrackLessons.map((les, idx) => (
                  <option key={`${les.lessonFr}_${idx}`} value={idx}>
                    {idx + 1}. {les.lessonAr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* مكتبتي المحفوظة */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <FolderHeart className="w-4 h-4 text-rose-600" />
                <h2 className="text-sm font-black text-slate-900">
                  مكتبتي المحفوظة
                </h2>
              </div>
              <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">
                {savedItems.length}
              </span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={libraryQuery}
                onChange={(e) => setLibraryQuery(e.target.value)}
                placeholder="بحث في وثائقي..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 pr-8 pl-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="max-h-[340px] overflow-y-auto space-y-2 pl-1">
              {filteredLibrary.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400 font-semibold">
                  لا توجد وثائق محفوظة مطابقة بعد.
                </div>
              ) : (
                filteredLibrary.map((item) => (
                  <div
                    key={item.id}
                    className="group rounded-xl border border-slate-200 hover:border-teal-400 bg-slate-50/70 hover:bg-teal-50/40 p-2.5 transition flex items-start justify-between gap-2"
                  >
                    <button
                      type="button"
                      onClick={() => onLoadSavedExam(item)}
                      className="text-right flex-1 space-y-1 cursor-pointer"
                    >
                      <div className="text-xs font-black text-slate-900 line-clamp-1">
                        {item.titleAr}
                      </div>
                      <div className="flex flex-wrap items-center gap-1 text-[10px] font-bold text-slate-600">
                        <span className="px-1.5 py-0.2 rounded bg-white border border-slate-200">
                          {item.trackCode}
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-white border border-slate-200">
                          S{item.semester} · {item.examKey}
                        </span>
                        <span className="px-1.5 py-0.2 rounded bg-teal-50 text-teal-800 border border-teal-200">
                          {item.examModel}
                        </span>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveSaved(item.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                      title="حذف من المكتبة"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </aside>

        {/* العمود الأوسط: 6 تبويبات واضحة فقط + إعداداتها المباشرة */}
        <section className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4">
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
                        ? "bg-teal-900 text-white border-teal-950 shadow-sm"
                        : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon
                        className={`w-4 h-4 ${
                          active ? "text-cyan-300" : "text-teal-700"
                        }`}
                      />
                      {active && (
                        <Sparkles className="w-3 h-3 text-amber-300" />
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

            {/* الإعدادات المباشرة للتبويب المختار */}
            <div className="border-t border-slate-100 pt-3 space-y-3">
              {/* لغة الوثيقة */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-600">
                  لغة الوثيقة
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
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
                          ? "bg-white text-slate-950 shadow-2xs"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              {/* قالب الإخراج المناسب للتبويب */}
              {(activeTab === "COURS" ||
                activeTab === "FICHE" ||
                activeTab === "SERIE") && (
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-600">
                    القالب الطباعي
                  </label>
                  <select
                    value={printLayoutTemplateId}
                    onChange={(e) =>
                      onChangePrintLayoutTemplate(
                        e.target.value as PrintLayoutTemplateId
                      )
                    }
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900"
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
                <>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-600">
                      نموذج الفرض المحروس
                    </label>
                    <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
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
                              ? "bg-white text-purple-800 shadow-2xs"
                              : "text-slate-600"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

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
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-900"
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
                </>
              )}

              {(activeTab === "SERIE" || activeTab === "COURS") && (
                <div className="flex items-center justify-between gap-3 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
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
                    className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1 text-center text-xs font-black"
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
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold"
                  />
                </div>
              )}

              <label className="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 cursor-pointer">
                <span className="text-xs font-bold text-slate-800">
                  {isLettres
                    ? "تضمين نسخة الأستاذ (الحلول بالأحمر)"
                    : "تضمين عناصر الإجابة والحل المفصل"}
                </span>
                <input
                  type="checkbox"
                  checked={includeDetailedSolutions}
                  onChange={(e) =>
                    onChangeIncludeDetailedSolutions(e.target.checked)
                  }
                  className="w-4 h-4 accent-teal-700"
                />
              </label>

              {/* بيانات الترويسة السريعة */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <input
                  type="text"
                  value={prof}
                  onChange={(e) => onChangeProf(e.target.value)}
                  placeholder="اسم الأستاذ"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={year}
                  onChange={(e) => onChangeYear(e.target.value)}
                  placeholder="الموسم الدراسي"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold"
                />
                <input
                  type="text"
                  value={school}
                  onChange={(e) => onChangeSchool(e.target.value)}
                  placeholder="اسم المؤسسة"
                  className="sm:col-span-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold"
                />
              </div>
            </div>
          </div>

          <GoldenModelsVaultPanel
            activeDocType={activeTab}
            activeTrackCode={selectedTrackCode}
            activeLanguage={docLang}
          />
        </section>

        {/* العمود الأيسر: المعاينة الحية A4 مع 3 أزرار فقط [PDF متجهي، XeLaTeX/Overleaf، حفظ] */}
        <main className="lg:col-span-5 space-y-3">
          <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-2xl p-2.5 shadow-xs flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-black text-slate-700 px-2">
              المعاينة الحية A4
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onTriggerVectorPdf}
                className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PDF متجهي</span>
              </button>
              <button
                type="button"
                onClick={onExportXeLatex}
                className="px-3 py-1.5 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white text-xs font-black flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
              >
                <FileCode2 className="w-3.5 h-3.5" />
                <span>XeLaTeX / Overleaf</span>
              </button>
              <button
                type="button"
                onClick={handleQuickSave}
                className={`px-3 py-1.5 rounded-xl text-white text-xs font-black flex items-center gap-1.5 transition cursor-pointer shadow-2xs ${
                  saveFeedback
                    ? "bg-teal-600"
                    : "bg-slate-900 hover:bg-slate-800"
                }`}
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saveFeedback ? "تم الحفظ ✓" : "حفظ"}</span>
              </button>
            </div>
          </div>

          <div className="max-h-[calc(100vh-140px)] overflow-y-auto rounded-2xl border border-slate-200 bg-slate-100/70 p-2 sm:p-3">
            {previewNode}
          </div>
        </main>
      </div>
    );
  }
);

DeskLibraryWorkspace.displayName = "DeskLibraryWorkspace";

export default DeskLibraryWorkspace;
