import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertTriangle,
  AreaChart,
  Award,
  BookOpen,
  Box,
  BrainCircuit,
  Calculator,
  CalendarRange,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Cloud,
  Code2,
  Edit3,
  FileCheck2,
  FileDown,
  FileJson,
  FileSpreadsheet,
  FileText,
  FolderArchive,
  FolderOpen,
  Highlighter,
  Layers,
  LayoutTemplate,
  ListChecks,
  LogOut,
  NotebookPen,
  Plus,
  Printer,
  QrCode,
  RectangleHorizontal,
  RectangleVertical,
  RefreshCw,
  RotateCcw,
  Scale,
  Settings,
  Share2,
  Sigma,
  Sliders,
  Sparkles,
  Spline,
  Stethoscope,
  Table2,
  ScanLine,
  Clock,
  Compass,
  Mic,
  Search,
  Zap,
  TrendingUp,
  Star,
  Split,
  GraduationCap,
  CalendarDays,
  FilePlus2,
} from "lucide-react";
import {
  BilingualLayout,
  DMSubType,
  DocLanguage,
  EducationSystem,
  ExamModel,
  ExportFormat,
  ModuleType,
} from "../data/curriculum";
import { TeacherLogo, TeacherLogoVariant } from "./TeacherLogo";
import { ToolsLauncherMenu, type ToolsLauncherItem } from "./ToolsLauncherMenu";
import { MATH_SYMBOLS_LIBRARY, MathSymbolItem } from "./MathSymbolPaletteBar";

export interface TopNavigationHeaderProps {
  // Brand & Identity
  prof: string;
  school: string;
  currentTrackCode: string;
  savedBadge: boolean;
  saveStatus?: "idle" | "saving" | "saved" | "error";
  lastSavedTime?: Date | null;
  logoVariant: TeacherLogoVariant;
  customLogoUrl: string | null;
  onOpenLogoStudio: () => void;

  // Core Pedagogical Document Modules & Sub-Modes
  activeModule: ModuleType;
  onSelectModule: (mod: ModuleType) => void;
  dmSubType: DMSubType;
  onSelectDmSubType: (subType: DMSubType) => void;
  dmNumber?: string;
  onCreateNewHomeworkDoc?: () => void;
  homeworkDocsList?: Array<{
    id: string;
    dmNumber: string;
    titleAr: string;
    dueDate: string;
  }>;
  activeHomeworkDocId?: string;
  onSelectHomeworkDoc?: (docId: string) => void;
  ficheContentDetailLevel: "FULL_WITH_PROOFS" | "SYNTHETIC_OFFICIAL";
  onChangeFicheContentDetailLevel: (
    level: "FULL_WITH_PROOFS" | "SYNTHETIC_OFFICIAL"
  ) => void;
  isMission: boolean;
  activeExercisesCount?: number;

  // Document & System Controls
  educationSystem: EducationSystem;
  onSystemChange: (sys: EducationSystem) => void;
  docLang: DocLanguage;
  onChangeDocLang: (lang: DocLanguage) => void;
  bilingualLayout: BilingualLayout;
  onChangeBilingualLayout: (layout: BilingualLayout) => void;
  examModel?: ExamModel;
  onChangeExamModel?: (model: ExamModel) => void;
  exportFormat: ExportFormat;
  onChangeExportFormat: (fmt: ExportFormat) => void;
  pageOrientation: "PORTRAIT" | "LANDSCAPE";
  onTogglePageOrientation: () => void;
  includeAnswerWorkspace: boolean;
  onToggleAnswerWorkspace: () => void;
  isInlineEditable?: boolean;
  onToggleInlineEditable?: () => void;

  // Barème & Audit
  totalPoints: number;
  auditScorePercent: number;
  auditIssueCount: number;
  showAuditPanel: boolean;
  onToggleAuditPanel: () => void;
  onOpenBaremeModal: () => void;

  // Document Authoring Labs & Math Symbols
  showMathPalette?: boolean;
  onToggleMathPalette?: () => void;
  onInsertMathSymbol?: (glyph: string, latex?: string) => void;
  onOpenAdvancedPedagogyStudio: () => void;
  onOpenSpec2DMatrix?: () => void;
  onOpenPythonLab: () => void;
  onOpenAiAssistant: () => void;
  onOpenAiPedagogicalAction?: (
    task: "GENERATE_ISOMORPHIC_VARIANT" | "SIMPLIFY_COMPLEX_WORDING"
  ) => void;
  onOpenAiSettings: () => void;
  onOpenWolframVerifier: () => void;
  onOpenJsonConfigModal: () => void;
  onOpenSignTableStudio?: () => void;
  onOpenIntegralAreaStudio?: () => void;
  onOpenSpaceGeometry3DStudio?: () => void;
  onOpenInteractiveCurveSpline?: () => void;
  onOpenPdfHighlighterStudio?: () => void;
  onOpenReprographicsStudio?: () => void;
  onExportCompanionBridgeJson?: () => void;
  selectedAiModel: "gemini-3.8-flash" | "gemini-4-argon";
  onSelectAiModel: (model: "gemini-3.8-flash" | "gemini-4-argon") => void;
  isExamSimulationActive: boolean;
  showImportedExamStudio: boolean;
  onToggleImportedExamStudio: () => void;
  onOpenOcrScanner?: () => void;

  // Export, Overleaf, Print & Cloud Drive
  isExportingPDF: boolean;
  onExportPDF: () => void;
  onExportInstitutionalFoldedA5?: () => void;
  onDirectExportOverleafZip?: () => void;
  onPrintA4: () => void;
  onOpenExportCenter: () => void;
  onOpenExportDashboard: () => void;
  exportHistoryCount: number;
  onOpenBatchPrint: () => void;
  driveConnected: boolean;
  isLoggingInDrive: boolean;
  driveUserDisplayName?: string;
  onDriveSignIn: () => void;
  onToggleDrivePanel: () => void;
  onDriveLogout: () => void;

  // Workspace Layout
  isConfigDeckCollapsed: boolean;
  onToggleConfigDeck: () => void;
  onResetPreferences: () => void;

  // Didactic Inspection & Printing Enhancements
  onOpenDidacticChecklist?: () => void;
  onOpenWeeklyTimetable?: () => void;
  onOpenLessonPresentation?: () => void;
  onOpenGeoGebraLibrary?: () => void;
  onOpenVoiceCommandStudio?: () => void;
  isVoiceListening?: boolean;
  showA4LivePageBreaks?: boolean;
  onToggleA4LivePageBreaks?: () => void;
  economicTwoUpPrintMode?: boolean;
  onToggleEconomicTwoUpPrintMode?: () => void;

  // Quality Features, Categorized Hubs & Dual Mode
  uiMode?: "ESSENTIAL" | "EXPERT";
  onOpenClassDashboard?: () => void;
  onOpenNewExamWizard?: () => void;
  onToggleUiMode?: () => void;
  onOpenCommandPalette?: () => void;
  onOpenClassroomProjection?: () => void;
  onOpenMassarGradebook?: () => void;
  onOpenEvalGridTemplatesLibrary?: () => void;
  onOpenCustomExamComposer?: () => void;
  onOpenAsymptoteVisualizer?: () => void;
  isReadingMode?: boolean;
  onToggleReadingMode?: () => void;
  onOpenFavorites?: () => void;
  favoritesCount?: number;
  onOpenDualExamComparison?: () => void;
  onOpenLmsExport?: () => void;

  // Unified Pedagogical Hub Triggers (consolidated from duplicate workspace ribbons)
  onOpenTeacherSpaceHub?: () => void;
  onOpenPortfolio14208?: () => void;
  portfolioScorePercent?: number;
  onOpenDiagnosticQrStudio?: () => void;
  onOpenCentralFirebaseHub?: () => void;
  onOpenSystemAuditSandbox?: () => void;
  onOpenPrintLayoutTemplates?: () => void;
}

type TopDropdownId =
  | "EVAL_EXERCISES"
  | "PLANNING_DOCS"
  | "MATH_SYMBOLS"
  | "LABS"
  | "OVERLEAF"
  | "PRINT_CENTER"
  | null;

const TopNavigationHeaderInner: React.FC<TopNavigationHeaderProps> = ({
  prof,
  school,
  currentTrackCode,
  saveStatus = "saved",
  lastSavedTime,
  logoVariant,
  customLogoUrl,
  onOpenLogoStudio,
  activeModule,
  onSelectModule,
  dmSubType,
  onSelectDmSubType,
  dmNumber = "N° 1",
  onCreateNewHomeworkDoc,
  homeworkDocsList = [],
  activeHomeworkDocId,
  onSelectHomeworkDoc,
  ficheContentDetailLevel,
  onChangeFicheContentDetailLevel,
  isMission,
  activeExercisesCount = 3,
  educationSystem,
  onSystemChange,
  docLang,
  onChangeDocLang,
  bilingualLayout,
  onChangeBilingualLayout,
  examModel,
  onChangeExamModel,
  exportFormat,
  onChangeExportFormat,
  pageOrientation,
  onTogglePageOrientation,
  includeAnswerWorkspace,
  onToggleAnswerWorkspace,
  isInlineEditable = false,
  onToggleInlineEditable,
  totalPoints,
  auditScorePercent,
  auditIssueCount,
  showAuditPanel,
  onToggleAuditPanel,
  onOpenBaremeModal,
  onInsertMathSymbol,
  onOpenAdvancedPedagogyStudio,
  onOpenSpec2DMatrix,
  onOpenPythonLab,
  onOpenAiAssistant,
  onOpenAiPedagogicalAction,
  onOpenAiSettings,
  onOpenWolframVerifier,
  onOpenJsonConfigModal,
  onOpenSignTableStudio,
  onOpenIntegralAreaStudio,
  onOpenSpaceGeometry3DStudio,
  onOpenInteractiveCurveSpline,
  onOpenPdfHighlighterStudio,
  onOpenReprographicsStudio,
  onExportCompanionBridgeJson,
  selectedAiModel,
  isExamSimulationActive,
  onToggleImportedExamStudio,
  onOpenOcrScanner,
  isExportingPDF,
  onExportPDF,
  onExportInstitutionalFoldedA5,
  onDirectExportOverleafZip,
  onPrintA4,
  onOpenExportCenter,
  onOpenExportDashboard,
  exportHistoryCount,
  onOpenBatchPrint,
  driveConnected,
  isLoggingInDrive,
  driveUserDisplayName,
  onToggleDrivePanel,
  onDriveLogout,
  isConfigDeckCollapsed,
  onToggleConfigDeck,
  onResetPreferences,
  onOpenDidacticChecklist,
  onOpenWeeklyTimetable,
  onOpenGeoGebraLibrary,
  onOpenMassarGradebook,
  onOpenVoiceCommandStudio,
  isVoiceListening,
  showA4LivePageBreaks,
  onToggleA4LivePageBreaks,
  economicTwoUpPrintMode,
  onToggleEconomicTwoUpPrintMode,
  uiMode = "ESSENTIAL",
  onOpenClassDashboard,
  onOpenNewExamWizard,
  onToggleUiMode,
  onOpenCommandPalette,
  onOpenEvalGridTemplatesLibrary,
  onOpenCustomExamComposer,
  onOpenAsymptoteVisualizer,
  isReadingMode = false,
  onToggleReadingMode,
  onOpenFavorites,
  favoritesCount = 0,
  onOpenDualExamComparison,
  onOpenLmsExport,
  onOpenTeacherSpaceHub,
  onOpenPortfolio14208,
  portfolioScorePercent,
  onOpenDiagnosticQrStudio,
  onOpenCentralFirebaseHub,
  onOpenSystemAuditSandbox,
  onOpenPrintLayoutTemplates,
}) => {
  const [openMenu, setOpenMenu] = useState<TopDropdownId>(null);
  const [selectedSymbolCat, setSelectedSymbolCat] = useState<
    "ALL" | "ANALYSIS" | "GEOMETRY" | "SETS_LOGIC" | "GREEK"
  >("ALL");
  const [copyLatexMode, setCopyLatexMode] = useState<boolean>(false);
  const [copiedSymbolText, setCopiedSymbolText] = useState<string | null>(null);
  const menuContainerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isEvalGroupActive =
    activeModule === "DS_142_08" || activeModule === "DM_SERIE";

  const isPlanningGroupActive =
    activeModule === "REPARTITION_CERTIF" ||
    activeModule === "FICHE_OP2007" ||
    activeModule === "DIAGNOSTIC";

  const evalDropdownActiveLabel =
    activeModule === "DS_142_08"
      ? "الفروض المحروسة"
      : activeModule === "DM_SERIE"
      ? dmSubType === "SERIE_TD"
        ? "سلاسل التمارين"
        : `الفروض المنزلية (${dmNumber})`
      : "الفروض والسلاسل";

  const planningDropdownActiveLabel =
    activeModule === "REPARTITION_CERTIF"
      ? "التوزيع السنوي"
      : activeModule === "FICHE_OP2007"
      ? ficheContentDetailLevel === "SYNTHETIC_OFFICIAL"
        ? "ملخصات الدروس"
        : "الجذاذات التربوية"
      : activeModule === "DIAGNOSTIC"
      ? "الروائز التشخيصية"
      : "التوزيع والجذاذات";

  const toggleDropdown = (id: Exclude<TopDropdownId, null>) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  };

  const filteredMathSymbols =
    selectedSymbolCat === "ALL"
      ? MATH_SYMBOLS_LIBRARY
      : MATH_SYMBOLS_LIBRARY.filter((s) => s.category === selectedSymbolCat);

  const handleSelectMathSymbol = (item: MathSymbolItem) => {
    const textToCopy = copyLatexMode && item.latex ? item.latex : item.glyph;
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(textToCopy);
    }
    setCopiedSymbolText(textToCopy);
    window.setTimeout(() => {
      setCopiedSymbolText(null);
    }, 1600);
    if (onInsertMathSymbol) {
      onInsertMathSymbol(textToCopy, item.latex);
    }
  };

  const menuItemClass = (active = false) =>
    `w-full px-3 py-2 rounded-xl flex items-center justify-between gap-2 text-[12.5px] transition-colors cursor-pointer border ${
      active
        ? "bg-teal-50/90 text-teal-950 border-teal-200 font-bold"
        : "bg-transparent border-transparent hover:bg-slate-100/90 text-slate-800 font-semibold"
    }`;

  const toolsHubItems = (
    [
      // 1. مركز التقويم والقسم
      onOpenMassarGradebook && {
        id: "massar-gradebook",
        label: "دفتر نقط الفرض (مسار)",
        description: "إدخال نقط التمارين وتصديرها نحو مسار وتطبيق التدبير",
        icon: FileSpreadsheet,
        iconClassName: "text-teal-700",
        onClick: onOpenMassarGradebook,
        category: "ASSESSMENT_CLASS" as const,
      },
      onOpenPortfolio14208 && {
        id: "portfolio-14208",
        label: "حقيبة الأستاذ والمذكرة 142-08",
        description: "مرصد المطابقة الرسمي والوثائق التربوية السبع",
        icon: Scale,
        iconClassName: "text-slate-800",
        onClick: onOpenPortfolio14208,
        badge: portfolioScorePercent !== undefined ? `${portfolioScorePercent}%` : undefined,
        category: "ASSESSMENT_CLASS" as const,
      },
      onOpenWeeklyTimetable && {
        id: "timetable",
        label: "جدول الحصص الأسبوعي",
        description: "تنظيم جدول الحصص الأسبوعي وتصديره PDF",
        icon: Clock,
        iconClassName: "text-sky-700",
        onClick: onOpenWeeklyTimetable,
        category: "ASSESSMENT_CLASS" as const,
      },
      onOpenDualExamComparison && {
        id: "compare",
        label: "مقارنة فرضين (A / B)",
        description: "مقارنة التدرج البيداغوجي وتوزيع النقط جنباً إلى جنب",
        icon: Split,
        iconClassName: "text-slate-700",
        onClick: onOpenDualExamComparison,
        category: "ASSESSMENT_CLASS" as const,
      },
      // 2. مركز التصميم والقوالب
      onOpenPrintLayoutTemplates && {
        id: "print-templates",
        label: "مكتبة قوالب الطباعة (12 قالباً)",
        description: "قوالب الأستاذ قزيبر إبراهيم الأصيلة والهوامش الذكية",
        icon: LayoutTemplate,
        iconClassName: "text-teal-700",
        onClick: onOpenPrintLayoutTemplates,
        category: "DESIGN_TEMPLATES" as const,
      },
      onOpenFavorites && {
        id: "favorites",
        label: "المفضلة البيداغوجية",
        description: "الوصول السريع إلى النماذج والتمارين المحفوظة",
        icon: Star,
        iconClassName: "text-amber-600",
        onClick: onOpenFavorites,
        badge: favoritesCount,
        category: "DESIGN_TEMPLATES" as const,
      },
      // 3. المختبرات والذكاء البيداغوجي
      onOpenDiagnosticQrStudio && {
        id: "diagnostic-qr",
        label: "الروائز التشخيصية وبطاقات QR",
        description: "استوديو التقويم التشخيصي والمواصفات الديناميكية",
        icon: QrCode,
        iconClassName: "text-teal-700",
        onClick: onOpenDiagnosticQrStudio,
        category: "LABS_AI" as const,
      },
      onOpenVoiceCommandStudio && {
        id: "voice",
        label: isVoiceListening ? "الأوامر الصوتية (استماع...)" : "الأوامر والإملاء الصوتي",
        description: "التحكم في التبويبات وإملاء التمارين والرموز بالصوت",
        icon: Mic,
        iconClassName: "text-rose-600",
        onClick: onOpenVoiceCommandStudio,
        isActive: !!isVoiceListening,
        category: "LABS_AI" as const,
      },
      onOpenSystemAuditSandbox && {
        id: "system-audit",
        label: "الفحص البيداغوجي والتقني (8/8)",
        description: "تشخيص شامل للوثائق والمطابقة والتصدير",
        icon: Stethoscope,
        iconClassName: "text-emerald-700",
        onClick: onOpenSystemAuditSandbox,
        category: "LABS_AI" as const,
      },
      // 4. الأرشيف والتصدير السحابي
      onOpenCentralFirebaseHub && {
        id: "firebase-hub",
        label: "خزانة الفروض السحابية (Firebase)",
        description: "أرشفة واسترجاع الفروض وسلاسل LaTeX السحابية",
        icon: Cloud,
        iconClassName: "text-sky-700",
        onClick: onOpenCentralFirebaseHub,
        category: "ARCHIVE_EXPORT" as const,
      },
      onOpenLmsExport && {
        id: "lms",
        label: "تصدير للمنصات (LMS)",
        description: "Moodle و Google Classroom و IMS QTI",
        icon: GraduationCap,
        iconClassName: "text-slate-700",
        onClick: onOpenLmsExport,
        category: "ARCHIVE_EXPORT" as const,
      },
    ] as Array<ToolsLauncherItem | undefined | false>
  ).filter((item): item is ToolsLauncherItem => Boolean(item));

  return (
    <>
      {/* =====================================================================
          المستوى الأول: الشريط العلوي المؤسسي الموحّد (3 مناطق واضحة)
         ===================================================================== */}
      <header
        ref={menuContainerRef}
        className="top-navigation-header cool-header-gradient sticky top-0 z-40 print:hidden no-print text-white px-2.5 xl:px-4 py-1.5 min-h-[48px] flex flex-wrap items-center justify-between gap-2"
      >
        {/* المنطقة 1: الهوية المؤسسية + الاختصارات القيادية */}
        <div className="flex items-center gap-2.5 shrink-0 min-w-0">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onOpenLogoStudio}
              aria-label="تخصيص الهوية البصرية والشعار الأكاديمي للوثائق"
              className={`cursor-pointer w-8 h-8 ${
                logoVariant === "DOC2APP_MONO" ? "rounded-lg" : "rounded-full"
              } p-0.5 bg-slate-800 ring-1 ring-slate-600/80 hover:ring-teal-400/70 shrink-0 flex items-center justify-center transition`}
              title="تخصيص الهوية البصرية والشعار الأكاديمي للوثائق"
            >
              <TeacherLogo
                variant={logoVariant}
                size={24}
                customImageUrl={customLogoUrl}
              />
            </button>

            <div className="min-w-0 flex flex-col justify-center gap-0.5">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLogoStudio();
                }}
                className="text-[12.5px] font-black tracking-tight text-white hover:text-teal-300 transition-colors whitespace-nowrap leading-none flex items-center gap-1.5"
              >
                <span dir="ltr" className="font-mono text-[11.5px] font-black text-teal-300">
                  ∫DOC2APP
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="hidden md:inline">منصة الهندسة البيداغوجية</span>
                <span className="md:hidden">الهندسة البيداغوجية</span>
              </a>
              <div className="text-[11px] text-slate-300 flex items-center gap-1.5 whitespace-nowrap leading-none">
                <span className="font-semibold text-slate-100 truncate max-w-[110px]">
                  {prof}
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="hidden xl:inline truncate max-w-[115px] text-slate-400">
                  {school}
                </span>
                <span aria-hidden="true" className="hidden xl:inline text-slate-600">·</span>
                <span className="font-mono text-[11px] font-bold text-teal-300">
                  {currentTrackCode}
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                {saveStatus === "saving" ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-300">
                    <RefreshCw className="w-3 h-3 animate-spin shrink-0" />
                    <span>حفظ</span>
                  </span>
                ) : saveStatus === "error" ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300">
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    <span>تنبيه</span>
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300/95"
                    title={
                      lastSavedTime
                        ? `الوثيقة محفوظة تلقائياً (${lastSavedTime.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })})`
                        : "الوثيقة محفوظة تلقائياً"
                    }
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="hidden 2xl:inline">محفوظ</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <span aria-hidden="true" className="hidden sm:block w-px h-5 bg-slate-700/80" />

          {/* لوحة القسم + فرض جديد */}
          <div className="flex items-center gap-1.5 shrink-0">
            {onOpenClassDashboard && (
              <button
                type="button"
                onClick={onOpenClassDashboard}
                className="h-8 px-2.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-700 text-[12px] font-bold flex items-center gap-1.5 cursor-pointer"
                title="لوحة القسم: الأسبوع الحالي والفرض القادم حسب الرزنامة"
                data-testid="open-class-dashboard"
              >
                <CalendarDays className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span className="hidden sm:inline">لوحة القسم</span>
              </button>
            )}
            {onOpenNewExamWizard && (
              <button
                type="button"
                onClick={onOpenNewExamWizard}
                className="h-8 px-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-[12px] font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                title="فرض جديد في 3 خطوات من ملاحق المذكرة 142-08"
                data-testid="open-new-exam-wizard"
              >
                <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline">فرض جديد</span>
              </button>
            )}
          </div>
        </div>

        {/* المنطقة 2: القوائم المنسدلة الرئيسية (الوثائق والمختبرات) */}
        <nav
          aria-label="القوائم الرئيسية لإنتاج الوثائق البيداغوجية"
          className="flex flex-wrap items-center gap-1 shrink-0 max-w-full"
        >
          {/* 1. الفروض والسلاسل */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("EVAL_EXERCISES")}
              aria-expanded={openMenu === "EVAL_EXERCISES"}
              aria-haspopup="menu"
              className={`h-8 px-2.5 rounded-lg text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer border ${
                openMenu === "EVAL_EXERCISES" || isEvalGroupActive
                  ? "bg-white text-slate-950 border-white shadow-xs"
                  : "bg-slate-800/80 hover:bg-slate-700/90 text-slate-100 border-slate-700/80"
              }`}
              title="إنتاج الفروض المحروسة، السلاسل، والفروض المنزلية"
            >
              <FileCheck2
                className={`w-3.5 h-3.5 shrink-0 ${
                  openMenu === "EVAL_EXERCISES" || isEvalGroupActive
                    ? "text-teal-700"
                    : "text-teal-300"
                }`}
              />
              <span>{evalDropdownActiveLabel}</span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-150 ${
                  openMenu === "EVAL_EXERCISES" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === "EVAL_EXERCISES" && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.14 }}
                  className="studio-dropdown-panel absolute right-0 mt-2 w-84 rounded-2xl p-2.5 z-50 text-right space-y-1.5"
                >
                  <div className="px-2.5 py-1.5 text-[11.5px] font-bold text-slate-500 border-b border-slate-200/80 flex items-center justify-between">
                    <span>وثائق التقويم والتمارين</span>
                    <span className="font-mono text-teal-700 tabular-nums">
                      {activeExercisesCount} تمارين · {totalPoints.toFixed(1)}/20
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule("DS_142_08");
                      setOpenMenu(null);
                    }}
                    className={menuItemClass(activeModule === "DS_142_08")}
                  >
                    <div className="flex items-center gap-2.5">
                      <FileCheck2 className="w-4 h-4 text-teal-700 shrink-0" />
                      <div className="text-right">
                        <div>الفروض المحروسة (DS)</div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          مذكرة 142-08 · نماذج A/B وعناصر الإجابة
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-teal-700 font-bold shrink-0">
                      DS
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule("DM_SERIE");
                      onSelectDmSubType("SERIE_TD");
                      setOpenMenu(null);
                    }}
                    className={menuItemClass(
                      activeModule === "DM_SERIE" && dmSubType === "SERIE_TD"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <ListChecks
                        className="w-4 h-4 text-amber-700 shrink-0"
                        strokeWidth={1.75}
                      />
                      <div className="text-right">
                        <div>سلاسل التمارين (Séries TD)</div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          تدرج الكفايات N1→N2→N3 مع تذكير القواعد
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-amber-700 font-bold shrink-0">
                      TD
                    </span>
                  </button>

                  <div
                    className={`w-full p-1.5 rounded-xl flex items-center justify-between gap-2 text-[12.5px] transition-colors border ${
                      activeModule === "DM_SERIE" && dmSubType === "DEVOIR_MAISON"
                        ? "bg-teal-50/90 text-teal-950 border-teal-200"
                        : "bg-slate-50/70 hover:bg-slate-100/90 text-slate-800 border-slate-200/70"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onSelectModule("DM_SERIE");
                        onSelectDmSubType("DEVOIR_MAISON");
                        setOpenMenu(null);
                      }}
                      className="flex-1 flex items-center gap-2.5 text-right cursor-pointer py-1 px-1.5"
                    >
                      <NotebookPen
                        className="w-4 h-4 text-slate-700 shrink-0"
                        strokeWidth={1.75}
                      />
                      <div className="text-right">
                        <div className="font-bold flex items-center gap-1.5">
                          <span>الفروض المنزلية (DM)</span>
                          <span className="text-[11px] font-mono text-teal-700 font-bold">
                            {dmNumber}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          وظائف منزلية للبحث والتعمق وتاريخ الإرجاع
                        </div>
                      </div>
                    </button>

                    {onCreateNewHomeworkDoc && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCreateNewHomeworkDoc();
                          setOpenMenu(null);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11.5px] flex items-center gap-1 transition cursor-pointer shrink-0"
                        title="إنشاء وثيقة فرض منزلي جديدة مستقلة"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>جديد</span>
                      </button>
                    )}
                  </div>

                  {homeworkDocsList.length > 0 && onSelectHomeworkDoc && (
                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 px-1">
                        <span>وثائق الفروض المنزلية:</span>
                        <span className="font-mono text-teal-700">
                          {homeworkDocsList.length}
                        </span>
                      </div>
                      <div className="max-h-28 overflow-y-auto studio-scroll space-y-1">
                        {homeworkDocsList.map((hwDoc) => {
                          const isCurrentHw =
                            activeModule === "DM_SERIE" &&
                            dmSubType === "DEVOIR_MAISON" &&
                            activeHomeworkDocId === hwDoc.id;
                          return (
                            <button
                              key={hwDoc.id}
                              type="button"
                              onClick={() => {
                                onSelectHomeworkDoc(hwDoc.id);
                                setOpenMenu(null);
                              }}
                              className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-[12px] transition-colors cursor-pointer ${
                                isCurrentHw
                                  ? "bg-teal-100/80 text-teal-950 font-bold"
                                  : "hover:bg-white text-slate-700 font-medium"
                              }`}
                            >
                              <div className="flex items-center gap-1.5 truncate">
                                <NotebookPen
                                  className="w-3.5 h-3.5 text-teal-700 shrink-0"
                                  strokeWidth={2}
                                />
                                <span className="truncate">{hwDoc.titleAr}</span>
                              </div>
                              <span className="text-[11px] font-mono text-slate-500 shrink-0">
                                {hwDoc.dmNumber}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="border-t border-slate-200/80 pt-1.5 space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenBaremeModal();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <Scale className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>مدبر سلم التنقيط وتجزئة النقط</span>
                      </div>
                      <span className="text-[11px] font-mono text-teal-700 tabular-nums">
                        {totalPoints.toFixed(1)}/20
                      </span>
                    </button>

                    {onOpenSpec2DMatrix && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenSpec2DMatrix();
                        }}
                        className={menuItemClass()}
                      >
                        <div className="flex items-center gap-2">
                          <Table2 className="w-4 h-4 text-slate-700 shrink-0" />
                          <span>جدول التخصيص ثنائي الأبعاد (142-08)</span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">2D</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onToggleImportedExamStudio();
                      }}
                      className={menuItemClass(isExamSimulationActive)}
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>محاكاة فرض مستورد (PDF أو صورة)</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">
                        {isExamSimulationActive ? "نشط" : "محاكاة"}
                      </span>
                    </button>

                    {onOpenOcrScanner && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenOcrScanner();
                        }}
                        className="w-full px-3 py-2 rounded-xl bg-teal-50/80 hover:bg-teal-100/80 border border-teal-200 text-teal-950 flex items-center justify-between gap-2 text-[12.5px] font-bold transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          <ScanLine className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>التصحيح التلقائي للأوراق (OCR)</span>
                        </div>
                        <span className="text-[11px] font-mono text-teal-800">OCR</span>
                      </button>
                    )}

                    {onOpenCustomExamComposer && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenCustomExamComposer();
                        }}
                        className={menuItemClass()}
                      >
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-slate-700 shrink-0" />
                          <span>تأليف امتحان تركيبي هجين</span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">Σ 20</span>
                      </button>
                    )}

                    {onOpenEvalGridTemplatesLibrary && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenEvalGridTemplatesLibrary();
                        }}
                        className={menuItemClass()}
                      >
                        <div className="flex items-center gap-2">
                          <Table2 className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>مكتبة شبكات التقويم الرسمية (142-08)</span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">142-08</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. التوزيع والجذاذات */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("PLANNING_DOCS")}
              aria-expanded={openMenu === "PLANNING_DOCS"}
              aria-haspopup="menu"
              className={`h-8 px-2.5 rounded-lg text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer border ${
                openMenu === "PLANNING_DOCS" || isPlanningGroupActive
                  ? "bg-white text-slate-950 border-white shadow-xs"
                  : "bg-slate-800/80 hover:bg-slate-700/90 text-slate-100 border-slate-700/80"
              }`}
              title="التوزيع السنوي، الجذاذات، ملخصات الدروس، والروائز التشخيصية"
            >
              <BookOpen
                className={`w-3.5 h-3.5 shrink-0 ${
                  openMenu === "PLANNING_DOCS" || isPlanningGroupActive
                    ? "text-teal-700"
                    : "text-teal-300"
                }`}
              />
              <span>{planningDropdownActiveLabel}</span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-150 ${
                  openMenu === "PLANNING_DOCS" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === "PLANNING_DOCS" && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.14 }}
                  className="studio-dropdown-panel absolute right-0 mt-2 w-80 rounded-2xl p-2.5 z-50 text-right space-y-1.5"
                >
                  <div className="px-2.5 py-1.5 text-[11.5px] font-bold text-slate-500 border-b border-slate-200/80 flex items-center justify-between">
                    <span>التخطيط والسيناريو البيداغوجي</span>
                    <span className="font-mono text-teal-700">OP 2007</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule("REPARTITION_CERTIF");
                      setOpenMenu(null);
                    }}
                    className={menuItemClass(activeModule === "REPARTITION_CERTIF")}
                  >
                    <div className="flex items-center gap-2.5">
                      <CalendarRange className="w-4 h-4 text-teal-700 shrink-0" />
                      <div className="text-right">
                        <div>التوزيع السنوي (Progression)</div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          توزيع الأسابيع، الغلاف الزمني، ومحطات الفروض
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 shrink-0">S1/S2</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule("FICHE_OP2007");
                      onChangeFicheContentDetailLevel("FULL_WITH_PROOFS");
                      setOpenMenu(null);
                    }}
                    className={menuItemClass(
                      activeModule === "FICHE_OP2007" &&
                        ficheContentDetailLevel === "FULL_WITH_PROOFS"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <ClipboardList
                        className="w-4 h-4 text-indigo-700 shrink-0"
                        strokeWidth={1.75}
                      />
                      <div className="text-right">
                        <div>
                          {isMission ? "الجذاذات وأنشطة Python" : "الجذاذات التربوية (OP 2007)"}
                        </div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          السيناريو الديداكتيكي الكامل مع البراهين والأنشطة
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 shrink-0">Fiche</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule("FICHE_OP2007");
                      onChangeFicheContentDetailLevel("SYNTHETIC_OFFICIAL");
                      setOpenMenu(null);
                    }}
                    className={menuItemClass(
                      activeModule === "FICHE_OP2007" &&
                        ficheContentDetailLevel === "SYNTHETIC_OFFICIAL"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText
                        className="w-4 h-4 text-sky-700 shrink-0"
                        strokeWidth={1.75}
                      />
                      <div className="text-right">
                        <div>ملخصات الدروس (Résumés)</div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          الملخص الرسمي للتعاريف والخاصيات والمبرهنات
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 shrink-0">Résumé</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onSelectModule("DIAGNOSTIC");
                      setOpenMenu(null);
                    }}
                    className={menuItemClass(activeModule === "DIAGNOSTIC")}
                  >
                    <div className="flex items-center gap-2.5">
                      <Stethoscope className="w-4 h-4 text-emerald-700 shrink-0" />
                      <div className="text-right">
                        <div>الروائز التشخيصية (QR)</div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          رائز المكتسبات القبلية وشبكة التصحيح
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 shrink-0">Diag</span>
                  </button>

                  {onOpenDidacticChecklist && (
                    <div className="border-t border-slate-200/80 pt-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenDidacticChecklist();
                        }}
                        className={menuItemClass()}
                      >
                        <div className="flex items-center gap-2">
                          <FileCheck2 className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>بطاقة التأشير الديداكتيكي (142-08)</span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">Visa</span>
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. الرموز الرياضية (متاح في الوضع المتقدم، ويبقى قابلاً للوصول السريع عبر ⌘K) */}
          {uiMode === "EXPERT" && (
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleDropdown("MATH_SYMBOLS")}
                aria-expanded={openMenu === "MATH_SYMBOLS"}
                aria-haspopup="menu"
                className={`h-8 px-2.5 rounded-lg text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer border ${
                  openMenu === "MATH_SYMBOLS"
                    ? "bg-white text-slate-950 border-white"
                    : "bg-slate-800/80 hover:bg-slate-700/90 text-slate-100 border-slate-700/80"
                }`}
                title="لوحة الرموز والعمليات الرياضية السريعة"
              >
                <Sigma
                  className={`w-3.5 h-3.5 shrink-0 ${
                    openMenu === "MATH_SYMBOLS" ? "text-teal-700" : "text-teal-300"
                  }`}
                  strokeWidth={2}
                />
                <span>الرموز</span>
                <ChevronDown
                  className={`w-3 h-3 transition-transform duration-150 ${
                    openMenu === "MATH_SYMBOLS" ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openMenu === "MATH_SYMBOLS" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.985 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.985 }}
                    transition={{ duration: 0.14 }}
                    className="studio-dropdown-panel absolute right-0 sm:left-0 sm:right-auto mt-2 w-[360px] sm:w-[430px] rounded-2xl p-3 z-50 text-right space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
                      <div>
                        <div className="text-[13px] font-black text-slate-900">
                          لوحة الرموز والعمليات الرياضية
                        </div>
                        <div className="text-[11px] text-slate-500">
                          انقر على أي رمز لنسخه فوراً إلى الحافظة
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCopyLatexMode((v) => !v)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border transition cursor-pointer ${
                          copyLatexMode
                            ? "bg-slate-900 text-white border-slate-900"
                            : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200/80"
                        }`}
                      >
                        {copyLatexMode ? "LaTeX" : "رمز مباشر"}
                      </button>
                    </div>

                    {copiedSymbolText && (
                      <div className="px-2.5 py-1.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-[12px] font-bold flex items-center justify-between">
                        <span className="flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span>تم النسخ:</span>
                        </span>
                        <code dir="ltr" className="font-mono text-xs bg-white px-2 py-0.5 rounded border border-teal-200">
                          {copiedSymbolText}
                        </code>
                      </div>
                    )}

                    <div className="grid grid-cols-5 gap-1 p-1 bg-slate-100 rounded-xl text-[11.5px] font-bold">
                      {(
                        [
                          { id: "ALL", label: "الكل" },
                          { id: "ANALYSIS", label: "تحليل" },
                          { id: "GEOMETRY", label: "هندسة" },
                          { id: "SETS_LOGIC", label: "منطق" },
                          { id: "GREEK", label: "يوناني" },
                        ] as const
                      ).map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedSymbolCat(cat.id)}
                          className={`py-1 rounded-lg transition cursor-pointer whitespace-nowrap ${
                            selectedSymbolCat === cat.id
                              ? "bg-slate-900 text-white"
                              : "text-slate-600 hover:text-slate-900 hover:bg-white"
                          }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-6 sm:grid-cols-7 gap-1.5 max-h-60 overflow-y-auto studio-scroll p-0.5">
                      {filteredMathSymbols.map((item) => (
                        <button
                          key={item.glyph}
                          type="button"
                          onClick={() => handleSelectMathSymbol(item)}
                          title={`${item.nameAr} (${item.nameFr}) · LaTeX: ${item.latex || item.glyph}`}
                          className="h-9 px-1.5 rounded-xl bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 text-slate-900 hover:text-teal-900 text-xs font-bold flex items-center justify-center transition-all cursor-pointer active:scale-95"
                        >
                          <span className="font-serif text-sm leading-none">{item.glyph}</span>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* 4. المختبرات */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("LABS")}
              aria-expanded={openMenu === "LABS"}
              aria-haspopup="menu"
              className={`h-8 px-2.5 rounded-lg text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer border ${
                openMenu === "LABS"
                  ? "bg-white text-slate-950 border-white"
                  : "bg-slate-800/80 hover:bg-slate-700/90 text-slate-100 border-slate-700/80"
              }`}
              title="مختبرات التأليف الرياضي والرسوم المبيانية والهندسية"
            >
              <Layers className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span>المختبرات</span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-150 ${
                  openMenu === "LABS" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === "LABS" && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.14 }}
                  className="studio-dropdown-panel absolute left-0 mt-2 w-80 rounded-2xl p-2.5 z-50 text-right space-y-1 max-h-[75vh] overflow-y-auto studio-scroll"
                >
                  <div className="px-2.5 py-1.5 text-[11.5px] font-bold text-slate-500 border-b border-slate-200/80 flex items-center justify-between">
                    <span>مختبرات التأليف والرسوم</span>
                    <span className="font-mono text-teal-700">PLOTS · CAS</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenAdvancedPedagogyStudio();
                    }}
                    className={menuItemClass()}
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>المنحنيات C_f وجداول التغيرات</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">tkz-tab</span>
                  </button>

                  {onOpenInteractiveCurveSpline && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenInteractiveCurveSpline();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <Spline
                          className="w-4 h-4 text-teal-700 shrink-0"
                          strokeWidth={1.75}
                        />
                        <span>محرر المنحنى البياني (Spline)</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">تفاعلي</span>
                    </button>
                  )}

                  {onOpenSignTableStudio && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenSignTableStudio();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <Table2
                          className="w-4 h-4 text-slate-700 shrink-0"
                          strokeWidth={1.75}
                        />
                        <span>جدول الإشارة ومجموعة التعريف</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">MathJS</span>
                    </button>
                  )}

                  {onOpenIntegralAreaStudio && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenIntegralAreaStudio();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <AreaChart
                          className="w-4 h-4 text-teal-700 shrink-0"
                          strokeWidth={1.75}
                        />
                        <span>التكامل والمساحات المظللة</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">Aires</span>
                    </button>
                  )}

                  {onOpenSpaceGeometry3DStudio && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenSpaceGeometry3DStudio();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <Box
                          className="w-4 h-4 text-sky-700 shrink-0"
                          strokeWidth={1.75}
                        />
                        <span>المجسمات والهندسة الفضائية</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">SVG</span>
                    </button>
                  )}

                  {onOpenGeoGebraLibrary && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenGeoGebraLibrary();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-teal-50/80 hover:bg-teal-100/80 border border-teal-200 text-teal-950 flex items-center justify-between gap-2 text-[12.5px] font-bold transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>مكتبة قوالب GeoGebra التفاعلية</span>
                      </div>
                      <span className="text-[11px] font-mono text-teal-800">GGB</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenPythonLab();
                    }}
                    className={menuItemClass()}
                  >
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-slate-700 shrink-0" />
                      <span>مختبر خوارزميات Python</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">TICE</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenWolframVerifier();
                    }}
                    className={menuItemClass()}
                  >
                    <div className="flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>الحساب الرمزي (Wolfram CAS)</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">CAS</span>
                  </button>

                  <div className="border-t border-slate-200/80 pt-1.5 mt-1 space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenAiAssistant();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <BrainCircuit className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>المساعد الذكي لصياغة التمارين</span>
                      </div>
                      <span className="text-[11px] font-mono text-teal-700">
                        {selectedAiModel === "gemini-4-argon" ? "Argon" : "Flash"}
                      </span>
                    </button>

                    {onOpenAiPedagogicalAction && (
                      <div className="grid grid-cols-2 gap-1.5 px-1 py-0.5">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            onOpenAiPedagogicalAction("GENERATE_ISOMORPHIC_VARIANT");
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold bg-slate-100 hover:bg-slate-200/80 text-slate-800 flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                          <span>أسئلة موازية</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenu(null);
                            onOpenAiPedagogicalAction("SIMPLIFY_COMPLEX_WORDING");
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-[11.5px] font-bold bg-slate-100 hover:bg-slate-200/80 text-slate-800 flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-sky-700 shrink-0" />
                          <span>تبسيط المسائل</span>
                        </button>
                      </div>
                    )}

                    {onOpenPdfHighlighterStudio && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenPdfHighlighterStudio();
                        }}
                        className={menuItemClass()}
                      >
                        <div className="flex items-center gap-2">
                          <Highlighter className="w-4 h-4 text-amber-600 shrink-0" />
                          <span>عارض PDF والتوليد بالتظليل</span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">PDF→Ex</span>
                      </button>
                    )}

                    {onOpenAsymptoteVisualizer && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onOpenAsymptoteVisualizer();
                        }}
                        className={menuItemClass()}
                      >
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>المقاربات والفروع اللانهائية</span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-500">C_f</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenLogoStudio();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-slate-700 shrink-0" />
                        <span>الهوية والشعار الرسمي للوثائق</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">SVG</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 5. Overleaf / LaTeX */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("OVERLEAF")}
              aria-expanded={openMenu === "OVERLEAF"}
              aria-haspopup="menu"
              className={`h-8 px-2.5 rounded-lg text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer border ${
                openMenu === "OVERLEAF"
                  ? "bg-white text-slate-950 border-white"
                  : "bg-slate-800/80 hover:bg-slate-700/90 text-slate-100 border-slate-700/80"
              }`}
              title="Overleaf ومشاريع LaTeX وأرشيف الوثائق"
            >
              <FolderOpen className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>Overleaf</span>
              {exportHistoryCount > 0 && (
                <span className="font-mono tabular-nums text-[11px] text-slate-300">
                  ({exportHistoryCount})
                </span>
              )}
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-150 ${
                  openMenu === "OVERLEAF" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === "OVERLEAF" && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.14 }}
                  className="studio-dropdown-panel absolute left-0 mt-2 w-80 rounded-2xl p-2.5 z-50 text-right space-y-1"
                >
                  <div className="px-2.5 py-1.5 text-[11.5px] font-bold text-slate-500 border-b border-slate-200/80 flex items-center justify-between">
                    <span>Overleaf والأكواد المصدرية</span>
                    <span className="font-mono text-teal-700 tabular-nums">
                      XeLaTeX · {exportHistoryCount}
                    </span>
                  </div>

                  {onDirectExportOverleafZip && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onDirectExportOverleafZip();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-between gap-2 text-[12.5px] font-bold transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <FolderArchive className="w-4 h-4 text-teal-300 shrink-0" />
                        <span>تحميل مشروع Overleaf (.zip)</span>
                      </div>
                      <span className="text-[11px] font-mono text-teal-200">main.tex</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenExportDashboard();
                    }}
                    className={menuItemClass()}
                  >
                    <div className="flex items-center gap-2">
                      <FolderOpen className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>سجل الوثائق والحزم المصدّرة</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      {exportHistoryCount}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenExportCenter();
                    }}
                    className={menuItemClass()}
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-teal-700 shrink-0" />
                      <span>مركز الاستخراج المتعدد (LaTeX)</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">TikZ</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onChangeExportFormat("LATEX");
                      setOpenMenu(null);
                    }}
                    className={menuItemClass(exportFormat === "LATEX")}
                  >
                    <div className="flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-slate-700 shrink-0" />
                      <span>عرض كود LaTeX المصدري</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">.tex</span>
                  </button>

                  <div className="border-t border-slate-200/80 pt-1.5 mt-1 space-y-1">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenJsonConfigModal();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <FileJson className="w-4 h-4 text-amber-600 shrink-0" />
                        <span>حفظ أو استيراد القالب (.json)</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">v3</span>
                    </button>

                    {onExportCompanionBridgeJson && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          onExportCompanionBridgeJson();
                        }}
                        className={menuItemClass()}
                      >
                        <div className="flex items-center gap-2">
                          <Share2 className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>تصدير لتطبيق المواكبة والتدبير</span>
                        </div>
                        <span className="text-[11px] font-mono text-teal-700">Bridge</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onToggleDrivePanel();
                      }}
                      className={menuItemClass(driveConnected)}
                    >
                      <div className="flex items-center gap-2">
                        <Cloud className="w-4 h-4 text-sky-600 shrink-0" />
                        <span>
                          {driveConnected
                            ? `Google Drive (${driveUserDisplayName?.split(" ")[0] || "متصل"})`
                            : "ربط أرشيف Google Drive"}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">Cloud</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* المنطقة 3: البحث السريع + نمط الواجهة + الإجراء الرئيسي الوحيد (الطبع / PDF) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="hidden sm:flex items-center gap-1.5 h-8 px-2.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-[12px] font-semibold cursor-pointer"
              title="لوحة الأوامر السريعة الشاملة (Ctrl+K / ⌘K)"
            >
              <Search className="w-3.5 h-3.5 text-teal-300 shrink-0" />
              <span className="hidden 2xl:inline">بحث</span>
              <kbd className="font-mono text-[10.5px] bg-slate-950/70 border border-slate-700 text-teal-300 px-1.5 py-0.2 rounded">
                ⌘K
              </kbd>
            </button>
          )}

          {onToggleUiMode && (
            <button
              type="button"
              onClick={onToggleUiMode}
              className={`h-8 px-2.5 rounded-lg text-[12px] font-bold flex items-center gap-1 cursor-pointer border ${
                uiMode === "ESSENTIAL"
                  ? "bg-slate-800/90 hover:bg-slate-700 text-teal-200 border-teal-500/40"
                  : "bg-amber-400 text-slate-950 border-amber-300"
              }`}
              title={
                uiMode === "ESSENTIAL"
                  ? "الوضع اليومي السلس مفعّل — اضغط لإظهار الأدوات المتقدمة"
                  : "الوضع الاحترافي المتقدم مفعّل — اضغط للعودة للوضع اليومي السلس"
              }
            >
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>{uiMode === "ESSENTIAL" ? "سلس" : "متقدم"}</span>
            </button>
          )}

          {/* زر الطبع والتصدير الرئيسي (Primary CTA) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => toggleDropdown("PRINT_CENTER")}
              aria-expanded={openMenu === "PRINT_CENTER"}
              aria-haspopup="menu"
              className={`h-8 px-3 rounded-lg text-[12px] font-black whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer border shadow-xs ${
                openMenu === "PRINT_CENTER"
                  ? "bg-teal-400 text-slate-950 border-teal-300"
                  : "bg-teal-500 hover:bg-teal-400 text-slate-950 border-teal-400"
              }`}
              title="مركز الطبع والتصدير الورقي والمؤسسي (A4 / A5 مطوي / Batch)"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span>الطبع و PDF</span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-150 ${
                  openMenu === "PRINT_CENTER" ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === "PRINT_CENTER" && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.985 }}
                  transition={{ duration: 0.14 }}
                  className="studio-dropdown-panel absolute left-0 mt-2 w-84 rounded-2xl p-2.5 z-50 text-right space-y-1.5"
                >
                  <div className="px-2.5 py-1.5 text-[11.5px] font-bold text-slate-500 border-b border-slate-200/80 flex items-center justify-between">
                    <span>مركز الطبع والنسخ المؤسسي</span>
                    <span className="font-mono text-teal-700">A4 · A5 · Vector</span>
                  </div>

                  <button
                    type="button"
                    disabled={isExportingPDF}
                    onClick={() => {
                      setOpenMenu(null);
                      onExportPDF();
                    }}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-between gap-2 text-[12.5px] font-bold transition-all cursor-pointer disabled:opacity-60"
                  >
                    <div className="flex items-center gap-2">
                      <FileDown className="w-4 h-4 text-teal-300 shrink-0" />
                      <span>
                        {isExportingPDF ? "جاري توليد ملف PDF..." : "تصدير الوثيقة PDF (A4)"}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono bg-white/15 px-1.5 py-0.5 rounded">PDF</span>
                  </button>

                  {onExportInstitutionalFoldedA5 && (
                    <button
                      type="button"
                      disabled={isExportingPDF}
                      onClick={() => {
                        setOpenMenu(null);
                        onExportInstitutionalFoldedA5();
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-teal-50 hover:bg-teal-100/80 border border-teal-200 text-teal-950 flex items-center justify-between gap-2 text-[12.5px] font-bold transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>طباعة مؤسسية A5 مطوي</span>
                      </div>
                      <span className="text-[11px] font-mono text-teal-800">-50% ورق</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onPrintA4();
                    }}
                    className={menuItemClass()}
                  >
                    <div className="flex items-center gap-2">
                      <Printer className="w-4 h-4 text-slate-700 shrink-0" />
                      <span>طباعة فورية للورقة (A4)</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">Ctrl+P</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setOpenMenu(null);
                      onOpenBatchPrint();
                    }}
                    className={menuItemClass()}
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-slate-700 shrink-0" />
                      <span>الطباعة المجمعة للطابور (Batch)</span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500">Queue</span>
                  </button>

                  {onOpenReprographicsStudio && (
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenReprographicsStudio();
                      }}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        <Printer className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>إعدادات النسخ RISO وتدبيس +8mm</span>
                      </div>
                      <span className="text-[11px] font-mono text-slate-500">RISO</span>
                    </button>
                  )}

                  <div className="border-t border-slate-200/80 pt-1.5 space-y-1">
                    <button
                      type="button"
                      onClick={onTogglePageOrientation}
                      className={menuItemClass()}
                    >
                      <div className="flex items-center gap-2">
                        {pageOrientation === "LANDSCAPE" ? (
                          <RectangleHorizontal className="w-4 h-4 text-amber-600 shrink-0" />
                        ) : (
                          <RectangleVertical className="w-4 h-4 text-teal-700 shrink-0" />
                        )}
                        <span>اتجاه الورقة</span>
                      </div>
                      <span className="text-[11px] font-mono text-teal-700 font-bold">
                        {pageOrientation === "LANDSCAPE" ? "أفقي" : "عمودي"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={onToggleAnswerWorkspace}
                      className={menuItemClass(includeAnswerWorkspace)}
                    >
                      <div className="flex items-center gap-2">
                        <Edit3 className="w-4 h-4 text-teal-700 shrink-0" />
                        <span>حيز الإجابة المعاير للتلميذ</span>
                      </div>
                      <span className="text-[11px] font-mono font-bold">
                        {includeAnswerWorkspace ? "مفعّل" : "معطّل"}
                      </span>
                    </button>

                    {onToggleEconomicTwoUpPrintMode && (
                      <button
                        type="button"
                        onClick={onToggleEconomicTwoUpPrintMode}
                        className={menuItemClass(Boolean(economicTwoUpPrintMode))}
                      >
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-teal-700 shrink-0" />
                          <span>طباعة اقتصادية 2-في-1 (2-Up)</span>
                        </div>
                        <span className="text-[11px] font-mono font-bold">
                          {economicTwoUpPrintMode ? "مفعّل" : "معطّل"}
                        </span>
                      </button>
                    )}

                    {onToggleA4LivePageBreaks && (
                      <button
                        type="button"
                        onClick={onToggleA4LivePageBreaks}
                        className={menuItemClass(Boolean(showA4LivePageBreaks))}
                      >
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-sky-700 shrink-0" />
                          <span>إظهار فواصل الصفحات A4</span>
                        </div>
                        <span className="text-[11px] font-mono font-bold">
                          {showA4LivePageBreaks ? "مفعّل" : "معطّل"}
                        </span>
                      </button>
                    )}

                    {onToggleInlineEditable && (
                      <button
                        type="button"
                        onClick={onToggleInlineEditable}
                        className={menuItemClass(isInlineEditable)}
                      >
                        <div className="flex items-center gap-2">
                          <Edit3 className="w-4 h-4 text-slate-700 shrink-0" />
                          <span>التعديل النصي المباشر بالورقة</span>
                        </div>
                        <span className="text-[11px] font-mono font-bold">
                          {isInlineEditable ? "مفعّل" : "معطّل"}
                        </span>
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* =====================================================================
          المستوى الثاني: شريط التحكم السياقي الهادئ (صف واحد موحد دون تكرار)
         ===================================================================== */}
      <div className="bg-white/95 backdrop-blur-sm border-b border-slate-200/90 px-2.5 xl:px-4 py-1.5 print:hidden no-print">
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          {/* اليمين: المنظومة + اللغة + النموذج + صيغة العرض */}
          <div className="flex flex-wrap items-center gap-1.5">
            {/* المنظومة */}
            <div className="h-7 flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg border border-slate-200/80 text-[12px]">
              <button
                type="button"
                onClick={() => onSystemChange("MAROC_NATIONAL")}
                className={`h-6 px-2 rounded-md font-bold transition whitespace-nowrap cursor-pointer ${
                  educationSystem === "MAROC_NATIONAL"
                    ? "bg-slate-900 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                الوطنية
              </button>
              <button
                type="button"
                onClick={() => onSystemChange("MISSION_FRANCAISE")}
                className={`h-6 px-2 rounded-md font-bold transition whitespace-nowrap cursor-pointer ${
                  educationSystem === "MISSION_FRANCAISE"
                    ? "bg-slate-900 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-950"
                }`}
              >
                البعثة
              </button>
            </div>

            {/* اللغة */}
            <div className="h-7 flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg border border-slate-200/80 text-[12px]">
              <button
                type="button"
                onClick={() => onChangeDocLang("FR")}
                className={`h-6 px-2 rounded-md font-bold transition whitespace-nowrap cursor-pointer ${
                  docLang === "FR"
                    ? "bg-white text-slate-950 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                FR
              </button>
              {!isMission && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeDocLang("AR")}
                    className={`h-6 px-2 rounded-md font-bold transition whitespace-nowrap cursor-pointer ${
                      docLang === "AR"
                        ? "bg-white text-slate-950 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    AR
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeDocLang("BILINGUAL")}
                    className={`h-6 px-2 rounded-md font-bold transition whitespace-nowrap cursor-pointer ${
                      docLang === "BILINGUAL"
                        ? "bg-teal-700 text-white shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    مزدوج
                  </button>
                </>
              )}
            </div>

            {docLang === "BILINGUAL" && !isMission && (
              <select
                value={bilingualLayout}
                onChange={(e) =>
                  onChangeBilingualLayout(e.target.value as BilingualLayout)
                }
                aria-label="تخطيط العرض المزدوج"
                className="h-7 border border-teal-200 bg-teal-50/70 text-teal-950 rounded-lg px-2 text-[12px] font-bold"
              >
                <option value="SIDE_BY_SIDE">عمودان</option>
                <option value="QUESTION_BY_QUESTION">سؤال بسؤال</option>
                <option value="TWO_VERSIONS">نسختان</option>
              </select>
            )}

            {/* نموذج الفرض A / B / A+B عند التقويم */}
            {onChangeExamModel &&
              examModel &&
              (activeModule === "DS_142_08" || activeModule === "DM_SERIE") && (
                <div
                  className="h-7 flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg border border-slate-200/80 text-[12px]"
                  role="group"
                  aria-label="نموذج الفرض"
                >
                  {(
                    [
                      { id: "A", label: "A" },
                      { id: "B", label: "B" },
                      { id: "BOTH", label: "A+B" },
                    ] as const
                  ).map((mOpt) => (
                    <button
                      key={mOpt.id}
                      type="button"
                      onClick={() => onChangeExamModel(mOpt.id)}
                      className={`h-6 px-2 rounded-md font-mono font-bold transition cursor-pointer ${
                        examModel === mOpt.id
                          ? "bg-teal-700 text-white shadow-2xs"
                          : "text-slate-600 hover:text-slate-950"
                      }`}
                      title={`النموذج ${mOpt.label}`}
                    >
                      {mOpt.label}
                    </button>
                  ))}
                </div>
              )}

            {/* صيغة العرض PDF / LaTeX */}
            <div className="h-7 flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg border border-slate-200/80 font-mono text-[12px]">
              <button
                type="button"
                onClick={() => onChangeExportFormat("PDF")}
                className={`h-6 px-2 rounded-md font-bold transition flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                  exportFormat === "PDF"
                    ? "bg-slate-900 text-white shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <FileText className="w-3 h-3 shrink-0" />
                <span>A4</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeExportFormat("LATEX")}
                className={`h-6 px-2 rounded-md font-bold transition whitespace-nowrap cursor-pointer ${
                  exportFormat === "LATEX"
                    ? "bg-white text-slate-950 shadow-2xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                LaTeX
              </button>
            </div>

            {/* زر فضاء الأساتذة السريع (19 مسلكاً) */}
            {onOpenTeacherSpaceHub && (
              <button
                type="button"
                onClick={onOpenTeacherSpaceHub}
                className="h-7 px-2.5 rounded-lg bg-teal-50 hover:bg-teal-100/90 text-teal-900 border border-teal-200 text-[12px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer whitespace-nowrap"
                title="فضاء الأساتذة: مصفوفة المسالك الـ 19، السلاسل المتدرجة، وأرشيف الامتحانات الوطنية"
              >
                <GraduationCap className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span>فضاء الأساتذة</span>
              </button>
            )}
          </div>

          {/* اليسار: المساعد الذكي + مراكز الأدوات + التدقيق + Drive + القراءة + الإعدادات */}
          <div className="flex flex-wrap items-center gap-1.5 text-[12px]">
            {/* المساعد الذكي */}
            <div className="h-7 flex items-center rounded-lg bg-white border border-slate-200 overflow-hidden">
              <button
                type="button"
                onClick={onOpenAiAssistant}
                className="h-full px-2 text-[12px] font-bold text-slate-800 hover:bg-slate-50 transition flex items-center gap-1.5 cursor-pointer"
                title="المساعد الديداكتيكي الذكي لصياغة التمارين والوثائق"
              >
                <BrainCircuit className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span className="font-mono font-bold">
                  {selectedAiModel === "gemini-4-argon" ? "Argon" : "Flash"}
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenAiSettings}
                className="h-full px-1.5 hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition flex items-center justify-center cursor-pointer border-r border-slate-200"
                title="تفضيلات محرك الذكاء الاصطناعي"
                aria-label="تفضيلات محرك الذكاء الاصطناعي"
              >
                <Settings className="w-3 h-3" />
              </button>
            </div>

            {/* مراكز الأدوات الـ 4 المجمّعة */}
            <ToolsLauncherMenu items={toolsHubItems} label="مراكز الأدوات" />

            {/* أدوات الحالة الأساسية على الشاشات الأكبر */}
            <div className="hidden sm:flex items-center gap-1">
              <button
                type="button"
                onClick={onToggleAuditPanel}
                className={`h-7 px-2 rounded-lg font-bold border transition whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                  showAuditPanel
                    ? "bg-slate-900 text-white border-slate-900"
                    : auditIssueCount === 0
                    ? "bg-teal-50/90 text-teal-900 border-teal-200 hover:bg-teal-100/80"
                    : "bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100/80"
                }`}
                title="مرصد المراجعة والتدقيق البيداغوجي الشامل (142-08)"
              >
                <CheckCircle2
                  className={`w-3.5 h-3.5 shrink-0 ${
                    showAuditPanel
                      ? "text-teal-300"
                      : auditIssueCount === 0
                      ? "text-teal-700"
                      : "text-amber-600"
                  }`}
                />
                <span className="font-mono tabular-nums">{auditScorePercent}%</span>
              </button>

              {!driveConnected ? (
                <button
                  type="button"
                  onClick={onToggleDrivePanel}
                  disabled={isLoggingInDrive}
                  className="h-7 bg-white hover:bg-slate-50 text-slate-700 font-bold px-2 rounded-lg border border-slate-200 transition flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  title="أرشيف Google Drive"
                >
                  <Cloud className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                  <span>{isLoggingInDrive ? "..." : "Drive"}</span>
                </button>
              ) : (
                <div className="h-7 flex items-center gap-1 bg-teal-50 border border-teal-200 px-2 rounded-lg shrink-0">
                  <button
                    type="button"
                    onClick={onToggleDrivePanel}
                    className="flex items-center gap-1 text-teal-900 font-bold hover:text-teal-950 whitespace-nowrap cursor-pointer"
                  >
                    <Cloud className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                    <span>{driveUserDisplayName?.split(" ")[0] || "Drive"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onDriveLogout}
                    title="تسجيل الخروج من Google Drive"
                    aria-label="تسجيل الخروج من Google Drive"
                    className="text-slate-500 hover:text-rose-600 p-0.5 flex items-center justify-center cursor-pointer"
                  >
                    <LogOut
                      className="w-3.5 h-3.5 rtl:-scale-x-100"
                      strokeWidth={2}
                    />
                  </button>
                </div>
              )}

              {onToggleReadingMode && (
                <button
                  type="button"
                  onClick={onToggleReadingMode}
                  className={`h-7 px-2 rounded-lg font-bold border transition flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                    isReadingMode
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                  title="وضع القراءة والمراجعة المركّزة (Alt+R)"
                >
                  <BookOpen
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isReadingMode ? "text-teal-300" : "text-slate-600"
                    }`}
                  />
                  <span>{isReadingMode ? "إنهاء القراءة" : "القراءة"}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onToggleConfigDeck}
                className={`h-7 px-2 rounded-lg font-bold border transition flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer ${
                  isConfigDeckCollapsed
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                }`}
                title="طي أو إظهار لوحة الإعدادات الجانبية"
              >
                <Sliders className="w-3.5 h-3.5 shrink-0" />
                <span>{isConfigDeckCollapsed ? "إظهار الإعدادات" : "التركيز A4"}</span>
              </button>

              <button
                type="button"
                onClick={onResetPreferences}
                title="استعادة الإعدادات الافتراضية"
                aria-label="استعادة الإعدادات الافتراضية"
                className="h-7 w-7 text-slate-500 hover:text-rose-600 flex items-center justify-center rounded-lg border border-slate-200 hover:border-rose-200 hover:bg-rose-50 transition shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export const TopNavigationHeader = React.memo(TopNavigationHeaderInner);
