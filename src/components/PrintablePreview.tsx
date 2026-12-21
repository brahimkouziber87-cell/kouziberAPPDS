import React from "react";
import {
  BilingualLayout,
  BRANCH_COLOR_THEMES,
  BranchColorGradientMode,
  computeExactExerciseEffectiveWeights,
  detectLessonBranchTheme,
  DMSubType,
  DOC_FONT_OPTIONS,
  DocFontFamily,
  DocFontSize,
  DocLanguage,
  DSQuestionDensity,
  ExamModel,
  FRENCH_COMPETENCIES,
  generateMoroccanQCMExercise,
  generateMoroccanSynthesisProblem,
  GeoGebraResource,
  getAutoGeoGebraResourceForLesson,
  getDistinctLessonBranchThemes,
  getQuestionBaremesAndLevels,
  getSerieAndDMExercises,
  getVariantQuestions,
  HeaderStyle,
  LessonHeaderIconId,
  LessonItem,
  ModuleType,
  MoroccanDSStructureMode,
  QCMGeneratorConfig,
  resolveBranchColorTheme,
  resolveLessonHeaderIcon,
  resolveMultiLessonRibbonGradient,
  SemesterType,
  SolutionDisplayMode,
  TRADITIONAL_TITLE_FONT_OPTIONS,
  formatTitleWithCalligraphyOrnaments,
  getExamenBlanc2BacConfig,
  TrackData,
} from "../data/curriculum";
import { AdvancedPedagogyTabId } from "./AdvancedMathPedagogyModal";
import {
  AppliedTitleCalligraphyConfig,
  MoroccanHeaderSvgBanner,
} from "./ArabicCalligraphySimulator";
import { TeacherLogo, TeacherLogoVariant } from "./TeacherLogo";
import {
  getKouziberSuitePalette,
  isAnyKouziberTemplate,
} from "../utils/kouziberUnifiedSuite";
import { GeoGebraFigureCard } from "./GeoGebraFigureCard";
import { RichTextMathToolbar } from "./RichTextMathToolbar";
import { InsertedFigureCard } from "./InsertedFigureCard";
import { MathText } from "./MathRenderer";
import { SpecMatrix2DInspectorCard } from "./SpecMatrix2DInspectorCard";
import { InsertedFigure } from "../data/curriculum";
import {
  BookOpen,
  Code2,
  Compass,
  Image as ImageIcon,
  Layers,
  LayoutTemplate,
  MonitorPlay,
  Paperclip,
  Printer,
  Ruler,
  Scale,
  Search,
  Smartphone,
  Sparkles,
  TrendingUp,
  Upload,
  QrCode,
  Trash2,
  Zap,
} from "lucide-react";
import {
  PrintLayoutTemplateId,
  getPrintLayoutTemplate,
  SmartPageBreakConfig,
  DEFAULT_SMART_PAGE_BREAK_CONFIG,
  computeOptimizedPageBreakPlan,
  computeVisualizerOverlayLines,
  ReadingModeConfig,
  DEFAULT_READING_MODE_CONFIG,
  buildReadingModeStylesheet,
} from "../utils/printLayoutTemplates";
import {
  ExerciseSolutionQrMap,
  buildExerciseSolutionUrl,
  renderExerciseQrSvg,
  getQrPixelSizeFromPreset,
} from "../utils/exerciseSolutionQrEngine";
import {
  buildParabolaGraphReadingSvg,
  buildSarith20CircuitHeaderSvg,
  buildStudentCoordinateGridSvg,
  extractParallelMathSubItems,
  formatKouziberCommaPoints,
  highlightBoxedFunctionInText,
  isKouziberAuthenticTemplate,
  KouziberAuthenticThemeId,
  triggerKouziberVectorPrint,
} from "../utils/kouziberAuthenticExamEngine";
import {
  detectNeedsStudentCoordinateGrid,
  normalizeKouziberDsText,
  structureExerciseForKouziberPresentation,
} from "../utils/kouziberDsFormulationEngine";
import {
  buildCoursePedagogicalFigureSvg,
  getSemanticBlockMeta,
  isKouziberCoursSeriesTemplate,
  KouziberCoursSeriesScope,
  KouziberCoursSeriesThemeId,
  renderCourseInlineMathHtml,
  renderCourseRichMathHtml,
  triggerKouziberCoursSeriesVectorPrint,
} from "../utils/kouziberCoursAndSeriesEngine";
import { resolveAuthenticCourseAndSeriesChapter } from "../data/kouziberAuthenticCoursSeriesBank";
import {
  buildLettresPedagogicalFigureSvg,
  getLettresBlockMeta,
  isArtsAndHumanitiesTrack,
  isKouziberLettresWorkbookTemplate,
  renderLettresDottedLinesHtml,
  renderLettresWorkbookInlineHtml,
  renderLettresWorkbookRichHtml,
  triggerKouziberLettresWorkbookVectorPrint,
} from "../utils/kouziberLettresWorkbookEngine";
import { resolveLettresWorkbookChapter } from "../data/kouziberLettresWorkbookBank";

const LazyDSPreviewSheet = React.lazy(() => import("./preview/DSPreviewSheet"));
const LazyCoursSeriePreviewSheet = React.lazy(
  () => import("./preview/CoursSeriePreviewSheet")
);
const LazyFichePreviewSheet = React.lazy(
  () => import("./preview/FichePreviewSheet")
);
const LazySummaryPreviewSheet = React.lazy(
  () => import("./preview/SummaryPreviewSheet")
);
const LazyDiagnosticPreviewSheet = React.lazy(
  () => import("./preview/DiagnosticPreviewSheet")
);

const PreviewSheetSuspenseFallback: React.FC = () => (
  <div className="p-8 text-center text-xs font-bold text-slate-500 animate-pulse">
    جاري تحميل عارض الوثيقة...
  </div>
);
import { InteractiveExamQrFooter } from "./InteractiveExamQrFooter";
import { HomeworkSolutionQrCard } from "./HomeworkSolutionQrCard";
import {
  buildInteractiveQuizLinkForDocument,
  generateHomeworkAssignmentVerificationCode,
  renderQrSvgString,
} from "../utils/qrCodeHelper";
import { sanitizeTrustedSvgMarkup } from "../utils/pedagogicalIndexedDbEngine";
import {
  A4LayoutOverflowReport,
  analyzeA4LayoutMetrics,
  computePrintMediaQueryMetrics,
  PrintPageSizePreset,
} from "../utils/pdfExporter";
import { MemoizedDualModelABComparisonView } from "../context/PedagogicalStudioContext";
import type { StrategicProposalTabId } from "./SevenStrategicProposalsModal";
import {
  decomposeQuestionIntoSubQuestions,
  stripLeadingQuestionIndex,
  SubQuestionDecompositionMode,
} from "../utils/dsSupervisedExamEnhancements";
import {
  BindingAndCropConfig,
  DEFAULT_BINDING_AND_CROP_CONFIG,
  generateTriptychBlackboardPlan,
  generateCahierDeTextesSummary,
} from "../utils/reprographicsAndDidacticsEngine";
import {
  PrintableStapleAndCropMarksOverlay,
  PrintableReprographicsJobTicketBanner,
  PrintableQuarterPointMicroRubricCard,
  PrintableAlgebraicCounterExamplesCard,
} from "./PrintableReprographicsOverlays";
import type { ReprographicsStudioTabId } from "./ReprographicsAndTeacherStudioModal";
import {
  PythonAlgorithmPreset,
} from "../data/pythonAlgorithms";
import {
  analyzeFullAnswerWorkspaceRequirement,
  DEFAULT_TCOLORBOX_CONFIG,
  getTcolorboxClasses,
  LATEX_PACKAGE_OPTIONS,
  LatexPackageTheme,
  PAPER_SURFACE_OPTIONS,
  PaperSurfaceTexture,
  StudentGridStyle,
  TCOLORBOX_FRAME_OPTIONS,
  TCOLORBOX_PALETTE_OPTIONS,
  TCOLORBOX_SHADING_OPTIONS,
  TcolorboxCustomConfig,
} from "../utils/latexPackagesAndMath";
import {
  buildHighPrecisionSeyesCssStyle,
  SEYES_SPACING_OPTIONS,
  SeyesSpacingPreset,
} from "../utils/latexImporterAndSeyesEngine";
import {
  BAC_CERTIFIED_CURVE_PRESETS,
  buildCustomEvaluationGrid,
  calculateExamTimeBalance,
  GridGranularity,
  EvalGridCustomConfig142_08,
  applyEvalGridCustomConfigToGridData,
  formatMasteryScaleCheckboxText,
  getEvalGridTemplateById,
} from "../utils/evaluationGridExporter";
import {
  generateExerciseCorrection,
  generateSerieBlockCorrection,
  ExerciseCorrection,
} from "../utils/correctionGenerator";
import {
  generateMoroccanDiagnosticPaper,
  MoroccanDiagnosticPaper,
} from "../utils/diagnosticGenerator";
import { buildDiagnosticInteractiveQrUrl } from "../utils/diagnosticAndDynamicSpecMatrixEngine";
import {
  generateOMRGridData,
  getTypicalErrorsForLessons,
  ExtendedExamModelCode,
} from "../utils/advancedPedagogicalTools";
import {
  generateCustomCountSerieExercises,
  getMoroccanLessonMemo,
  MoroccanDMType,
  MOROCCAN_DM_PRESETS,
} from "../utils/seriesGenerator";
import { generateFullMoroccanPedagogicalFiche } from "../utils/ficheGenerator";
import { getOfficialNote14208TrackStandards } from "../utils/moroccanPedagogicalPortfolio14208Engine";
import type {
  DifferentiatedPathConfig,
  LongitudinalCohortTrackerConfig,
} from "../utils/mathjsValidator";

interface PrintablePreviewProps {
  track: TrackData;
  sem: SemesterType;
  dsKey: string;
  school: string;
  prof: string;
  year: string;
  academy: string;
  direction: string;
  headerStyle: HeaderStyle;
  includeStudentBox: boolean;
  includeGradeBox: boolean;
  examModel: ExamModel;
  shuffleQuestions: boolean;
  shuffleExercises: boolean;
  docLang: DocLanguage;
  bilingualLayout: BilingualLayout;
  activeModule: ModuleType;
  n1: number;
  n2: number;
  n3: number;
  fillBlanks: boolean;
  includeTICE: boolean;
  selectedLessonIdx: number;
  diagDuration: string;
  diagType: string;
  showAnswerKey: boolean;
  includeDetailedSolutions?: boolean;
  solutionDisplayMode?: SolutionDisplayMode;
  onlyPrintSolutions?: boolean;
  system?: "MAROC_NATIONAL" | "MISSION_FRANCAISE";
  calculatorAllowed?: boolean;
  includeCompetencies?: boolean;
  customLessons?: LessonItem[];
  dmSubType?: DMSubType;
  dmNumber?: string;
  dmDueDate?: string;
  serieExerciseCount?: number;
  includeHints?: boolean;
  includeTeacherLogo?: boolean;
  logoVariant?: TeacherLogoVariant;
  includeLogoWatermark?: boolean;
  /** نص العلامة المائية من ملف الأستاذ (اسم المؤسسة أو الأستاذ) */
  watermarkText?: string;
  /** الوضع المتقدم: شريط نماذج الهوامش وحزم LaTeX والأدوات المبتكرة فوق الورقة */
  showAdvancedTools?: boolean;
  customLogoUrl?: string | null;
  customDocTitle?: string;
  customDocSubtitle?: string;
  customHeaderNote?: string;
  customExerciseTitles?: Record<number, string>;
  docFontFamily?: DocFontFamily;
  docFontSize?: DocFontSize;
  isInlineEditable?: boolean;
  showQuestionBareme?: boolean;
  includeAnswerWorkspace?: boolean;
  studentGridStyle?: StudentGridStyle;
  seyesSpacingPreset?: SeyesSpacingPreset;
  onChangeSeyesSpacingPreset?: (preset: SeyesSpacingPreset) => void;
  workspaceHeightMode?: "ADAPTIVE" | "COMPACT" | "GENEROUS";
  includeGradingScaleTable?: boolean;
  includeSelfEvalGrid?: boolean;
  geoGebraResourcesMap?: Record<string, GeoGebraResource>;
  autoAttachGeoGebra?: boolean;
  includeCustomEvalGridSheet?: boolean;
  onlyPrintEvalGrid?: boolean;
  evalGridGranularity?: GridGranularity;
  evalGridStudentCount?: number;
  pageOrientation?: "PORTRAIT" | "LANDSCAPE";
  onUpdateGeoGebraResource?: (lessonKey: string, resource: GeoGebraResource) => void;
  insertedFigures?: InsertedFigure[];
  onAddFigure?: (fig: InsertedFigure) => void;
  onUpdateFigure?: (fig: InsertedFigure) => void;
  onDeleteFigure?: (id: string) => void;
  dsStructureMode?: MoroccanDSStructureMode;
  dsQuestionDensity?: DSQuestionDensity;
  includeMoroccanExamDirectives?: boolean;
  handwrittenSolutionsOnly?: boolean;
  onChangeDocFontFamily?: (font: DocFontFamily) => void;
  moroccanDMType?: MoroccanDMType;
  includeLessonMemo?: boolean;
  includeDMContract?: boolean;
  ficheScenarioDisplayMode?: "GRID_OFFICIAL" | "CARDS_BY_SESSION" | "BOTH";
  ficheContentDetailLevel?: "FULL_WITH_PROOFS" | "SYNTHETIC_OFFICIAL";
  includeFichePlanningMatrix?: boolean;
  includeFicheTICE?: boolean;
  includeFicheFormativeEval?: boolean;
  includeExamFormulaSheet?: boolean;
  includeDSStudentSelfCheck?: boolean;
  includePostExamRemediationSheet?: boolean;
  includeOfficialExamCoverSheet?: boolean;
  appliedTitleCalligraphy?: AppliedTitleCalligraphyConfig;
  latexPackageTheme?: LatexPackageTheme;
  onChangeLatexPackageTheme?: (pkg: LatexPackageTheme) => void;
  tcolorboxConfig?: TcolorboxCustomConfig;
  onChangeTcolorboxConfig?: (cfg: TcolorboxCustomConfig) => void;
  paperSurface?: PaperSurfaceTexture;
  onChangePaperSurface?: (surf: PaperSurfaceTexture) => void;
  onOpenWolframVerifier?: () => void;
  include2DSpecMatrix?: boolean;
  includeOMRBubbleSheet?: boolean;
  omrQuestionCount?: number;
  enableFourModelsABCD?: boolean;
  includeDidacticVigilanceSheet?: boolean;
  onOpenAdvancedPedagogyStudio?: (tab?: AdvancedPedagogyTabId) => void;
  activeSyncSection?: string | null;
  enableBranchColorGradient?: boolean;
  branchColorMode?: BranchColorGradientMode;
  onChangeEnableBranchColorGradient?: (enabled: boolean) => void;
  onChangeBranchColorMode?: (mode: BranchColorGradientMode) => void;
  qcmConfig?: QCMGeneratorConfig;
  attachedPythonAlgorithms?: PythonAlgorithmPreset[];
  onOpenPythonLab?: () => void;
  onOpenAiAssistant?: () => void;
  onExportOverleafZipDirect?: () => void;
  onRemovePythonAlgorithm?: (id: string) => void;
  onChangeStudentGridStyle?: (style: StudentGridStyle) => void;
  includeIndividualGradingStrip?: boolean;
  includeRescueHintsAndContinuity?: boolean;
  onOpenBatchPrint?: () => void;
  showA4LivePageBreaks?: boolean;
  onToggleA4LivePageBreaks?: () => void;
  economicTwoUpPrintMode?: boolean;
  onToggleEconomicTwoUpPrintMode?: () => void;
  onOpenDidacticChecklist?: () => void;
  onOpenRemedialExam?: () => void;
  includeInteractiveQrFooter?: boolean;
  onToggleInteractiveQrFooter?: () => void;
  interactiveExamUrl?: string;
  onOpenInteractiveQuiz?: () => void;
  differentiatedPathConfig?: DifferentiatedPathConfig;
  longitudinalCohortConfig?: LongitudinalCohortTrackerConfig;
  onOpenMathInspectorStudio?: () => void;
  onSwitchDocumentViewModel?: (module: ModuleType, dmSubType?: DMSubType) => void;
  customPageMarginsMm?: {
    topMm: number;
    bottomMm: number;
    xMm: number;
    modelId: DocumentViewMarginModelId;
  } | null;
  onChangePageMarginsMm?: (
    margins: {
      topMm: number;
      bottomMm: number;
      xMm: number;
      modelId: DocumentViewMarginModelId;
    } | null
  ) => void;
  printPageSizePreset?: PrintPageSizePreset;
  customPageWidthMm?: number;
  customPageHeightMm?: number;
  simulatePrintMediaQuery?: boolean;
  onChangePrintPageSizePreset?: (preset: PrintPageSizePreset) => void;
  onChangeCustomPageDimensionsMm?: (widthMm: number, heightMm: number) => void;
  onToggleSimulatePrintMediaQuery?: () => void;
  showDualABSplitView?: boolean;
  onToggleDualABSplitView?: () => void;
  onOpenSevenStrategicProposals?: (initialTab?: StrategicProposalTabId) => void;
  bindingAndCropConfig?: BindingAndCropConfig;
  onToggleEcoTonerMode?: () => void;
  onOpenReprographicsStudio?: (initialTab?: ReprographicsStudioTabId) => void;
  reproGroupsCount?: number;
  reproStudentsPerGroup?: number;
  reproDuplexMode?: "RECTO_ONLY" | "RECTO_VERSO" | "TWO_UP_A5";
  variationSeed?: number;
  printLayoutTemplateId?: PrintLayoutTemplateId;
  onChangePrintLayoutTemplate?: (templateId: PrintLayoutTemplateId) => void;
  onOpenPrintLayoutTemplatesModal?: () => void;
  exerciseSolutionQrs?: ExerciseSolutionQrMap;
  onOpenExerciseSolutionQrModal?: () => void;
  smartPageBreakConfig?: SmartPageBreakConfig;
  activeHomeworkDocId?: string;
  onOpenHomeworkSolutionPage?: () => void;
  onExitHomeworkSolutionOnlyMode?: () => void;
  sheetViewMode?: "CONTINUOUS" | "MULTIPAGE_CARDS";
  onToggleSheetViewMode?: () => void;
  evalGridCustomConfig?: EvalGridCustomConfig142_08;
  readingModeConfig?: ReadingModeConfig;
  subQuestionDecompositionMode?: SubQuestionDecompositionMode;
  onChangeSubQuestionDecompositionMode?: (mode: SubQuestionDecompositionMode) => void;
  customDiagnosticPaper?: MoroccanDiagnosticPaper | null;
  onOpenDiagnosticAndSpecStudio?: (
    initialTab?: "DIAGNOSTIC_STUDIO" | "DYNAMIC_SPEC_MATRIX"
  ) => void;
}

export type DocumentViewMarginModelId =
  | "DS_EXAM_OFFICIAL"
  | "SERIE_TD_COMPACT"
  | "DEVOIR_MAISON_BALANCED"
  | "DIAGNOSTIC_TEST"
  | "FICHE_PEDAGOGIQUE_WIDE";

export interface DocumentViewMarginModelSpec {
  id: DocumentViewMarginModelId;
  labelAr: string;
  labelFr: string;
  shortBadgeAr: string;
  shortBadgeFr: string;
  targetModule: ModuleType;
  targetDmSubType?: DMSubType;
  topMm: number;
  bottomMm: number;
  xMm: number;
  previewPadTopPx: number;
  previewPadBottomPx: number;
  previewPadXPx: number;
  verticalSpaceClass: string;
  descriptionAr: string;
  descriptionFr: string;
  accentColor: string;
}

export const DOC_VIEW_MARGIN_MODELS: DocumentViewMarginModelSpec[] = [
  {
    id: "DS_EXAM_OFFICIAL",
    labelAr: "نموذج الفرض المحروس",
    labelFr: "Modèle Devoir Surveillé (DS)",
    shortBadgeAr: "فرض محروس · هوامش رسمية (16×15mm)",
    shortBadgeFr: "DS Officiel (16×15mm)",
    targetModule: "DS_142_08",
    topMm: 16,
    bottomMm: 16,
    xMm: 15,
    previewPadTopPx: 32,
    previewPadBottomPx: 32,
    previewPadXPx: 36,
    verticalSpaceClass: "space-y-8",
    descriptionAr:
      "هوامش رسمية مريحة (1.6cm أعلى/أسفل · 1.5cm جانبياً) تمنح المتعلم مساحة بصرية واضحة لقراءة الأسئلة وسلم التنقيط والترويسة الوزارية.",
    descriptionFr:
      "Marges officielles aérées (1.6cm haut/bas · 1.5cm côtés) conformes à la note 142-08 pour le confort visuel en examen.",
    accentColor: "indigo",
  },
  {
    id: "SERIE_TD_COMPACT",
    labelAr: "نموذج سلسلة التمارين",
    labelFr: "Modèle Série d'Exercices (TD)",
    shortBadgeAr: "سلسلة تمارين · هوامش مدمجة (8×8mm)",
    shortBadgeFr: "Série TD Compacte (8×8mm)",
    targetModule: "DM_SERIE",
    targetDmSubType: "SERIE_TD",
    topMm: 8,
    bottomMm: 8,
    xMm: 8,
    previewPadTopPx: 14,
    previewPadBottomPx: 14,
    previewPadXPx: 16,
    verticalSpaceClass: "space-y-4",
    descriptionAr:
      "هوامش اقتصادية عالية الكثافة (0.8cm من جميع الجهات) تستثمر 87.4% من مساحة ورقة A4 لاستيعاب أكبر عدد من التمارين وتوفير حتى 35% من الورق.",
    descriptionFr:
      "Marges compactes haute densité (0.8cm partout) optimisant 87.4% de la feuille A4 pour regrouper un maximum d'exercices.",
    accentColor: "emerald",
  },
  {
    id: "DEVOIR_MAISON_BALANCED",
    labelAr: "نموذج الفرض المنزلي",
    labelFr: "Modèle Devoir Maison (DM)",
    shortBadgeAr: "فرض منزلي · هوامش متوازنة (12×12mm)",
    shortBadgeFr: "Devoir Maison (12×12mm)",
    targetModule: "DM_SERIE",
    targetDmSubType: "DEVOIR_MAISON",
    topMm: 12,
    bottomMm: 12,
    xMm: 12,
    previewPadTopPx: 22,
    previewPadBottomPx: 22,
    previewPadXPx: 24,
    verticalSpaceClass: "space-y-6",
    descriptionAr:
      "هوامش متوازنة (1.2cm من جميع الجهات) ملائمة للبحوث المنزلية، إرشادات التوجيه، وشبكة التقييم الذاتي للمتعلم.",
    descriptionFr:
      "Marges équilibrées (1.2cm) adaptées aux devoirs à la maison avec contrat didactique et auto-évaluation.",
    accentColor: "amber",
  },
  {
    id: "DIAGNOSTIC_TEST",
    labelAr: "نموذج الرائز التشخيصي",
    labelFr: "Modèle Test Diagnostique",
    shortBadgeAr: "رائز تشخيصي · هوامش قياسية (11×10mm)",
    shortBadgeFr: "Test Diagnostique (11×10mm)",
    targetModule: "DIAGNOSTIC",
    topMm: 11,
    bottomMm: 11,
    xMm: 10,
    previewPadTopPx: 18,
    previewPadBottomPx: 18,
    previewPadXPx: 20,
    verticalSpaceClass: "space-y-5",
    descriptionAr:
      "هوامش عملية (1.1cm أعلى/أسفل · 1.0cm جانبياً) مصممة لاحتواء أسئلة الروائز التشخيصية وخانات الإجابة السريعة في مطلع الموسم.",
    descriptionFr:
      "Marges fonctionnelles (1.1cm haut/bas · 1.0cm côtés) pour les tests diagnostiques de début d'année.",
    accentColor: "cyan",
  },
  {
    id: "FICHE_PEDAGOGIQUE_WIDE",
    labelAr: "نموذج الجذاذة التربوية",
    labelFr: "Modèle Fiche Pédagogique",
    shortBadgeAr: "جذاذة تربوية · هوامش عريضة (10×9mm)",
    shortBadgeFr: "Fiche OP 2007 (10×9mm)",
    targetModule: "FICHE_OP2007",
    topMm: 10,
    bottomMm: 10,
    xMm: 9,
    previewPadTopPx: 16,
    previewPadBottomPx: 16,
    previewPadXPx: 18,
    verticalSpaceClass: "space-y-4",
    descriptionAr:
      "هوامش عريضة للجداول الديداكتيكية (1.0cm أعلى/أسفل · 0.9cm جانبياً) لتوسيع أعمدة سيناريو الحصة وأنشطة الأستاذ والمتعلم.",
    descriptionFr:
      "Marges élargies (1.0cm haut/bas · 0.9cm côtés) pour maximiser la largeur des tableaux de scénario pédagogique.",
    accentColor: "violet",
  },
];

export function resolveAutoDocViewMarginModel(
  activeModule: ModuleType,
  dmSubType?: DMSubType
): DocumentViewMarginModelSpec {
  if (activeModule === "DS_142_08") {
    return DOC_VIEW_MARGIN_MODELS[0];
  }
  if (activeModule === "DM_SERIE") {
    return dmSubType === "SERIE_TD"
      ? DOC_VIEW_MARGIN_MODELS[1]
      : DOC_VIEW_MARGIN_MODELS[2];
  }
  if (activeModule === "DIAGNOSTIC") {
    return DOC_VIEW_MARGIN_MODELS[3];
  }
  return DOC_VIEW_MARGIN_MODELS[4];
}

export const LessonHeaderIconSvg: React.FC<{
  iconId: Exclude<LessonHeaderIconId, "AUTO" | "NONE">;
  className?: string;
}> = ({ iconId, className = "w-3.5 h-3.5 shrink-0" }) => {
  switch (iconId) {
    case "FUNCTION":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M3 12h18" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M12 3v18" strokeOpacity="0.45" strokeWidth="1.4" />
          <path d="M3 18C6.5 18 8.5 6 12 12C15.5 18 17.5 6 21 6" />
        </svg>
      );
    case "SEQUENCE":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M3 19h18" strokeOpacity="0.5" strokeWidth="1.5" />
          <path d="M4 19V5" strokeOpacity="0.5" strokeWidth="1.5" />
          <circle cx="7" cy="15" r="1.8" fill="currentColor" />
          <circle cx="11.5" cy="11" r="1.8" fill="currentColor" />
          <circle cx="16" cy="8.5" r="1.8" fill="currentColor" />
          <circle cx="20" cy="7" r="1.8" fill="currentColor" />
          <path d="M7 15l4.5-4 4.5-2.5 4-1.5" strokeDasharray="2 2" strokeWidth="1.4" />
        </svg>
      );
    case "GEOMETRY":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <polygon points="12 3 21 19 3 19" />
          <path d="M12 3v16" strokeDasharray="2 2" strokeWidth="1.4" />
          <rect x="12" y="15.5" width="3.5" height="3.5" strokeWidth="1.3" />
        </svg>
      );
    case "COMPLEX":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="8" strokeOpacity="0.55" strokeWidth="1.5" />
          <path d="M12 12L17.5 6.5" strokeWidth="2.2" />
          <circle cx="17.5" cy="6.5" r="1.7" fill="currentColor" />
          <path d="M4 12h16M12 4v16" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      );
    case "PROBABILITY":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
          <circle cx="8.5" cy="8.5" r="1.4" fill="currentColor" />
          <circle cx="15.5" cy="8.5" r="1.4" fill="currentColor" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" />
          <circle cx="8.5" cy="15.5" r="1.4" fill="currentColor" />
          <circle cx="15.5" cy="15.5" r="1.4" fill="currentColor" />
        </svg>
      );
    case "INTEGRAL":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M15 4c-2.2 0-3 1.5-3 4v8c0 2.5-.8 4-3 4" />
          <path d="M5 18h14" strokeOpacity="0.4" strokeWidth="1.3" />
          <path d="M14 9c2-1.5 4-1 5 1v8H14V9z" fill="currentColor" fillOpacity="0.18" stroke="none" />
        </svg>
      );
    case "ALGEBRA":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <path d="M18 4H6l6 8-6 8h12" />
        </svg>
      );
    case "LOGIC":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={className}
          aria-hidden="true"
        >
          <circle cx="9.5" cy="12" r="5.5" />
          <circle cx="14.5" cy="12" r="5.5" />
        </svg>
      );
  }
};

export const LessonHeaderIconBadge: React.FC<{
  lesson?: LessonItem;
  overrideIconId?: LessonHeaderIconId;
  isDarkHeader?: boolean;
  isFr?: boolean;
  accentHex?: string;
  bgHex?: string;
  borderHex?: string;
  showReadingModeTypeLabel?: boolean;
}> = ({
  lesson,
  overrideIconId,
  isDarkHeader = false,
  isFr = false,
  accentHex,
  bgHex,
  borderHex,
  showReadingModeTypeLabel = false,
}) => {
  const resolved = resolveLessonHeaderIcon(lesson, overrideIconId);
  if (!resolved || resolved.id === "NONE" || resolved.id === "AUTO") return null;

  return (
    <span
      title={isFr ? resolved.labelFr : resolved.labelAr}
      data-reading-exercise-icon-badge="true"
      data-icon-id={resolved.id}
      style={
        isDarkHeader
          ? undefined
          : {
              borderColor: borderHex || `${resolved.accentHex}55`,
              color: accentHex || resolved.accentHex,
              backgroundColor: bgHex || undefined,
            }
      }
      className={`inline-flex items-center gap-1.5 px-1.5 py-0.5 rounded-md border text-[11px] font-black shrink-0 print-exact-color ${
        isDarkHeader
          ? "bg-white/20 text-amber-200 border-white/35 shadow-2xs"
          : "bg-white/95 shadow-2xs"
      }`}
    >
      <LessonHeaderIconSvg iconId={resolved.id} className="w-3.5 h-3.5 shrink-0" />
      <span className="font-mono text-[10.5px] leading-none tracking-tight">
        {resolved.mathSymbol}
      </span>
      {showReadingModeTypeLabel && (
        <span className="no-print text-[10px] font-bold border-r border-current/25 pr-1">
          {isFr ? resolved.shortFr : resolved.shortAr}
        </span>
      )}
    </span>
  );
};

export const PrintablePreview: React.FC<PrintablePreviewProps> = React.memo(({
  track,
  sem,
  dsKey,
  school,
  prof,
  year,
  academy,
  direction,
  headerStyle,
  includeStudentBox,
  includeGradeBox,
  examModel,
  shuffleQuestions,
  shuffleExercises,
  docLang,
  bilingualLayout,
  activeModule,
  n1,
  n2,
  n3,
  fillBlanks,
  includeTICE,
  selectedLessonIdx,
  diagDuration,
  showAnswerKey,
  includeDetailedSolutions = false,
  solutionDisplayMode = "SEPARATE_PAGE_ANNEXES",
  onlyPrintSolutions = false,
  system,
  calculatorAllowed = true,
  includeCompetencies = true,
  customLessons,
  dmSubType = "DEVOIR_MAISON",
  dmNumber = "N° 1",
  dmDueDate = "................",
  serieExerciseCount = 6,
  includeHints = true,
  includeTeacherLogo = true,
  logoVariant = "ROYAL_GOLD",
  includeLogoWatermark = false,
  watermarkText = "",
  customLogoUrl = null,
  customDocTitle = "",
  customDocSubtitle = "",
  customHeaderNote = "",
  customExerciseTitles = {},
  docFontFamily = "ACADEMIC_SERIF",
  docFontSize = "NORMAL",
  isInlineEditable = false,
  showQuestionBareme = true,
  includeAnswerWorkspace = false,
  studentGridStyle = "SEYES_FRENCH",
  seyesSpacingPreset = "BILINGUAL_10MM",
  onChangeSeyesSpacingPreset,
  workspaceHeightMode = "ADAPTIVE",
  includeGradingScaleTable = true,
  includeSelfEvalGrid = true,
  geoGebraResourcesMap = {},
  autoAttachGeoGebra = true,
  includeCustomEvalGridSheet = false,
  onlyPrintEvalGrid = false,
  evalGridGranularity = "BY_QUESTION",
  evalGridStudentCount = 15,
  pageOrientation = "PORTRAIT",
  onUpdateGeoGebraResource,
  insertedFigures = [],
  onAddFigure,
  onUpdateFigure,
  onDeleteFigure,
  dsStructureMode = "EXERCICES_ET_PROBLEME",
  dsQuestionDensity = "INTENSIVE",
  includeMoroccanExamDirectives = true,
  handwrittenSolutionsOnly = false,
  onChangeDocFontFamily,
  moroccanDMType = "RECHERCHE_SYNTHESE",
  includeLessonMemo = true,
  includeDMContract = true,
  ficheScenarioDisplayMode = "BOTH",
  ficheContentDetailLevel = "FULL_WITH_PROOFS",
  includeFichePlanningMatrix = true,
  includeFicheTICE = true,
  includeFicheFormativeEval = true,
  includeExamFormulaSheet = false,
  includeDSStudentSelfCheck = true,
  includePostExamRemediationSheet = false,
  includeOfficialExamCoverSheet = false,
  appliedTitleCalligraphy,
  latexPackageTheme = "TCOLORBOX",
  onChangeLatexPackageTheme,
  tcolorboxConfig = DEFAULT_TCOLORBOX_CONFIG,
  onChangeTcolorboxConfig,
  paperSurface = "PLAIN_WHITE",
  onChangePaperSurface,
  onOpenWolframVerifier,
  include2DSpecMatrix = true,
  includeOMRBubbleSheet = false,
  omrQuestionCount = 10,
  enableFourModelsABCD = false,
  includeDidacticVigilanceSheet = false,
  onOpenAdvancedPedagogyStudio,
  activeSyncSection = null,
  enableBranchColorGradient = true,
  branchColorMode = "AUTO_BY_LESSON",
  onChangeEnableBranchColorGradient,
  onChangeBranchColorMode,
  qcmConfig,
  attachedPythonAlgorithms = [],
  onOpenPythonLab,
  onOpenAiAssistant,
  onExportOverleafZipDirect,
  onRemovePythonAlgorithm,
  onChangeStudentGridStyle,
  onOpenBatchPrint,
  includeIndividualGradingStrip = true,
  includeRescueHintsAndContinuity = true,
  showA4LivePageBreaks,
  onToggleA4LivePageBreaks,
  economicTwoUpPrintMode,
  onToggleEconomicTwoUpPrintMode,
  onOpenDidacticChecklist,
  onOpenRemedialExam,
  includeInteractiveQrFooter,
  onToggleInteractiveQrFooter,
  interactiveExamUrl,
  onOpenInteractiveQuiz,
  differentiatedPathConfig,
  longitudinalCohortConfig,
  onOpenMathInspectorStudio,
  onSwitchDocumentViewModel,
  customPageMarginsMm = null,
  onChangePageMarginsMm,
  printPageSizePreset = "A4",
  customPageWidthMm = 210,
  customPageHeightMm = 297,
  simulatePrintMediaQuery = false,
  onChangePrintPageSizePreset,
  onChangeCustomPageDimensionsMm,
  onToggleSimulatePrintMediaQuery,
  showDualABSplitView,
  onToggleDualABSplitView,
  onOpenSevenStrategicProposals,
  bindingAndCropConfig = DEFAULT_BINDING_AND_CROP_CONFIG,
  onToggleEcoTonerMode,
  onOpenReprographicsStudio,
  reproGroupsCount = 3,
  reproStudentsPerGroup = 36,
  reproDuplexMode = "RECTO_VERSO",
  variationSeed = 0,
  printLayoutTemplateId = "STANDARD_ACADEMIC",
  onChangePrintLayoutTemplate,
  onOpenPrintLayoutTemplatesModal,
  exerciseSolutionQrs,
  onOpenExerciseSolutionQrModal,
  smartPageBreakConfig = DEFAULT_SMART_PAGE_BREAK_CONFIG,
  activeHomeworkDocId = "dm_doc_1",
  onOpenHomeworkSolutionPage,
  onExitHomeworkSolutionOnlyMode,
  sheetViewMode = "CONTINUOUS",
  onToggleSheetViewMode,
  evalGridCustomConfig,
  readingModeConfig = DEFAULT_READING_MODE_CONFIG,
  showAdvancedTools = true,
  subQuestionDecompositionMode = "STRUCTURED_ABC_ALL",
  onChangeSubQuestionDecompositionMode,
  customDiagnosticPaper = null,
  onOpenDiagnosticAndSpecStudio,
}) => {
  const [unlockFullSolutionEarly, setUnlockFullSolutionEarly] = React.useState<boolean>(false);
  const [showMarginGuides, setShowMarginGuides] = React.useState<boolean>(false);
  const [internalShowA4PageBreaks, setInternalShowA4PageBreaks] = React.useState<boolean>(false);
  const [internalEconomicTwoUpMode, setInternalEconomicTwoUpMode] = React.useState<boolean>(false);
  const [internalIncludeInteractiveQr, setInternalIncludeInteractiveQr] = React.useState<boolean>(true);
  const [internalShowDualABSplitView, setInternalShowDualABSplitView] = React.useState<boolean>(false);
  const [syncDocTypeOnModelClick, setSyncDocTypeOnModelClick] = React.useState<boolean>(true);
  const [showCustomMarginSliders, setShowCustomMarginSliders] = React.useState<boolean>(false);
  const [measuredSheetDims, setMeasuredSheetDims] = React.useState<{
    widthPx: number;
    heightPx: number;
  }>({ widthPx: 794, heightPx: 1122 });
  const [internalMarginOverride, setInternalMarginOverride] = React.useState<{
    topMm: number;
    bottomMm: number;
    xMm: number;
    modelId: DocumentViewMarginModelId;
  } | null>(null);

  const autoDocMarginModel = React.useMemo(
    () => resolveAutoDocViewMarginModel(activeModule, dmSubType),
    [activeModule, dmSubType]
  );

  const isBeforeDueDate = React.useMemo(() => {
    if (!dmDueDate || !/^\d{4}-\d{2}-\d{2}$/.test(dmDueDate)) return false;
    const today = new Date().toISOString().split("T")[0];
    return today < dmDueDate;
  }, [dmDueDate]);

  const activePrintTemplate = React.useMemo(
    () => getPrintLayoutTemplate(printLayoutTemplateId),
    [printLayoutTemplateId]
  );

  const [studentCoordinateGridOverride, setStudentCoordinateGridOverride] =
    React.useState<boolean | null>(null);
  const [hideLessonTitleInKouziberDs, setHideLessonTitleInKouziberDs] =
    React.useState<boolean>(false);
  const [includeSeriesWithCours, setIncludeSeriesWithCours] =
    React.useState<boolean>(true);
  const [lettresProfModeOverride, setLettresProfModeOverride] =
    React.useState<boolean | null>(null);
  const isKouziberThemeActive = isKouziberAuthenticTemplate(printLayoutTemplateId);
  const isKouziberCoursSeriesActive =
    isKouziberCoursSeriesTemplate(printLayoutTemplateId);
  const isAnyKouziberSuiteActive = isAnyKouziberTemplate(printLayoutTemplateId);
  const kouziberPalette = React.useMemo(
    () => getKouziberSuitePalette(printLayoutTemplateId),
    [printLayoutTemplateId]
  );
  const autoNeedsCoordinateGrid = React.useMemo(() => {
    if (!isKouziberThemeActive || activeModule !== "DS_142_08") return false;
    const activeLessons =
      customLessons && customLessons.length > 0
        ? customLessons
        : track.semesters[sem]?.[dsKey] || [];
    const allAr: string[] = [];
    const allFr: string[] = [];
    for (const les of activeLessons) {
      const qs = getVariantQuestions(
        les,
        "A",
        false,
        variationSeed,
        dsQuestionDensity
      );
      allAr.push(...qs.questionsAr);
      allFr.push(...qs.questionsFr);
    }
    return detectNeedsStudentCoordinateGrid(allAr, allFr);
  }, [
    isKouziberThemeActive,
    activeModule,
    customLessons,
    track,
    sem,
    dsKey,
    variationSeed,
    dsQuestionDensity,
  ]);
  const isKouziberLettresActive =
    isKouziberLettresWorkbookTemplate(printLayoutTemplateId);
  const effectiveLettresProfEdition =
    lettresProfModeOverride ?? Boolean(includeDetailedSolutions || showAnswerKey);
  const showStudentCoordinateGrid =
    studentCoordinateGridOverride !== null
      ? studentCoordinateGridOverride
      : printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT" ||
        autoNeedsCoordinateGrid;

  const smartPageBreakPlan = React.useMemo(
    () =>
      computeOptimizedPageBreakPlan(
        customLessons && customLessons.length > 0
          ? customLessons
          : track.semesters[sem]?.[dsKey] || [],
        smartPageBreakConfig,
        {
          columnsCount: activePrintTemplate.columnsCount,
          includeAnswerWorkspace:
            includeAnswerWorkspace || activePrintTemplate.hasAnswerWorkspaceProminent,
          includeDetailedSolutions,
        }
      ),
    [
      customLessons,
      track,
      sem,
      dsKey,
      smartPageBreakConfig,
      activePrintTemplate.columnsCount,
      activePrintTemplate.hasAnswerWorkspaceProminent,
      includeAnswerWorkspace,
      includeDetailedSolutions,
    ]
  );

  const visualizerOverlayLines = React.useMemo(
    () =>
      computeVisualizerOverlayLines(
        smartPageBreakPlan,
        measuredSheetDims.heightPx
      ),
    [smartPageBreakPlan, measuredSheetDims.heightPx]
  );

  const renderExerciseSolutionQrElement = (
    exId: string,
    idx: number,
    position: "HEADER" | "BOTTOM"
  ) => {
    const cfg = exerciseSolutionQrs?.[exId];
    if (!cfg || !cfg.enabled) return null;

    const targetUrl = buildExerciseSolutionUrl(cfg);

    if (position === "HEADER" && cfg.badgePosition === "HEADER_RIGHT") {
      return (
        <div
          className="inline-flex items-center gap-1.5 bg-white text-slate-900 border border-slate-300 rounded-md px-1.5 py-0.5 shadow-2xs shrink-0 select-none avoid-break"
          title={isFr ? "Scanner pour la solution détaillée" : "امسح للاطلاع على التصحيح النموذجي"}
        >
          <div
            className="w-5 h-5 shrink-0 flex items-center justify-center"
            dangerouslySetInnerHTML={{
              __html: sanitizeTrustedSvgMarkup(renderExerciseQrSvg(targetUrl, 20)),
            }}
          />
          <span className="text-[9px] font-bold text-slate-700 hidden sm:inline">
            {isFr
              ? cfg.customLabelFr || "Solution QR"
              : cfg.customLabelAr || "الحل (QR)"}
          </span>
        </div>
      );
    }

    if (
      position === "BOTTOM" &&
      (cfg.badgePosition === "BOTTOM_BANNER" ||
        cfg.badgePosition === "INLINE_CALLOUT")
    ) {
      const pxSize = getQrPixelSizeFromPreset(cfg.badgeSize);
      return (
        <div className="avoid-break mt-3 pt-2.5 border-t border-dashed border-slate-300 select-none">
          <div className="bg-gradient-to-r from-slate-50 via-white to-indigo-50/40 border border-slate-300 rounded-xl p-2.5 flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-3">
              <div
                className="bg-white p-1 rounded-lg border border-slate-400 shadow-2xs shrink-0 flex items-center justify-center"
                dangerouslySetInnerHTML={{
                  __html: sanitizeTrustedSvgMarkup(renderExerciseQrSvg(targetUrl, pxSize)),
                }}
              />
              <div>
                <div className="text-xs font-black text-indigo-950 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-indigo-600" />
                  <span>
                    {isFr
                      ? cfg.customLabelFr || "Solution détaillée & Barème officiel :"
                      : cfg.customLabelAr || "عناصر الإجابة وسلم التنقيط المفصل :"}
                  </span>
                </div>
                <p className="text-[10px] text-slate-600 mt-0.5 leading-snug">
                  {isFr
                    ? "Scannez avec votre smartphone pour consulter la correction étape par étape."
                    : "امسح رمز الاستجابة السريعة (QR) بكاميرا هاتفك للاطلاع الفوري على خطوات الحل والتعليل."}
                </p>
              </div>
            </div>
            <span className="text-[9.5px] font-mono font-bold text-indigo-800 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full shrink-0">
              Ex.{idx + 1}
            </span>
          </div>
        </div>
      );
    }

    return null;
  };

  const effectiveMarginOverride =
    customPageMarginsMm !== undefined ? customPageMarginsMm : internalMarginOverride;

  const updateMarginOverride = React.useCallback(
    (
      next: {
        topMm: number;
        bottomMm: number;
        xMm: number;
        modelId: DocumentViewMarginModelId;
      } | null
    ) => {
      if (onChangePageMarginsMm) {
        onChangePageMarginsMm(next);
      } else {
        setInternalMarginOverride(next);
      }
    },
    [onChangePageMarginsMm]
  );

  const activeMarginModelSpec = React.useMemo(() => {
    if (effectiveMarginOverride) {
      const baseSpec =
        DOC_VIEW_MARGIN_MODELS.find((m) => m.id === effectiveMarginOverride.modelId) ||
        autoDocMarginModel;
      return {
        ...baseSpec,
        topMm: effectiveMarginOverride.topMm,
        bottomMm: effectiveMarginOverride.bottomMm,
        xMm: effectiveMarginOverride.xMm,
        previewPadTopPx: Math.round(effectiveMarginOverride.topMm * 2),
        previewPadBottomPx: Math.round(effectiveMarginOverride.bottomMm * 2),
        previewPadXPx: Math.round(effectiveMarginOverride.xMm * 2.25),
      };
    }
    return autoDocMarginModel;
  }, [effectiveMarginOverride, autoDocMarginModel]);

  const handleSelectDocumentViewModel = React.useCallback(
    (model: DocumentViewMarginModelSpec) => {
      if (syncDocTypeOnModelClick && onSwitchDocumentViewModel) {
        onSwitchDocumentViewModel(model.targetModule, model.targetDmSubType);
        updateMarginOverride(null);
      } else {
        updateMarginOverride({
          topMm: model.topMm,
          bottomMm: model.bottomMm,
          xMm: model.xMm,
          modelId: model.id,
        });
      }
    },
    [syncDocTypeOnModelClick, onSwitchDocumentViewModel, updateMarginOverride]
  );

  const resolvedMarginTopMm =
    smartPageBreakConfig.marginTopMm !== undefined
      ? smartPageBreakConfig.marginTopMm
      : activeMarginModelSpec.topMm;
  const resolvedMarginBottomMm =
    smartPageBreakConfig.marginBottomMm !== undefined
      ? smartPageBreakConfig.marginBottomMm
      : activeMarginModelSpec.bottomMm;
  const resolvedMarginLeftMm =
    (smartPageBreakConfig.marginLeftMm !== undefined
      ? smartPageBreakConfig.marginLeftMm
      : activeMarginModelSpec.xMm) +
    (bindingAndCropConfig.enableStapleBindingGutter &&
    (bindingAndCropConfig.stapleCorner === "TOP_LEFT_LTR" ||
      bindingAndCropConfig.stapleCorner === "LEFT_TWO_HOLES")
      ? bindingAndCropConfig.gutterExtraMm
      : 0);
  const resolvedMarginRightMm =
    (smartPageBreakConfig.marginRightMm !== undefined
      ? smartPageBreakConfig.marginRightMm
      : activeMarginModelSpec.xMm) +
    (bindingAndCropConfig.enableStapleBindingGutter &&
    bindingAndCropConfig.stapleCorner === "TOP_RIGHT_RTL"
      ? bindingAndCropConfig.gutterExtraMm
      : 0);

  const printMediaMetrics = React.useMemo(
    () =>
      computePrintMediaQueryMetrics({
        preset: printPageSizePreset,
        orientation: pageOrientation,
        customWidthMm: customPageWidthMm,
        customHeightMm: customPageHeightMm,
        marginTopMm: resolvedMarginTopMm,
        marginBottomMm: resolvedMarginBottomMm,
        marginXMm: activeMarginModelSpec.xMm,
        marginLeftMm: resolvedMarginLeftMm,
        marginRightMm: resolvedMarginRightMm,
        contentWidthPx: measuredSheetDims.widthPx,
        contentHeightPx: measuredSheetDims.heightPx,
      }),
    [
      printPageSizePreset,
      pageOrientation,
      customPageWidthMm,
      customPageHeightMm,
      resolvedMarginTopMm,
      resolvedMarginBottomMm,
      activeMarginModelSpec.xMm,
      resolvedMarginLeftMm,
      resolvedMarginRightMm,
      measuredSheetDims.widthPx,
      measuredSheetDims.heightPx,
    ]
  );

  const safePrintWidthMm = printMediaMetrics.printableWidthMm;
  const safePrintHeightMm = printMediaMetrics.printableHeightMm;
  const printableAreaUtilizationPct = printMediaMetrics.printableAreaPercent;

  const effectiveShowA4Breaks =
    (showA4LivePageBreaks ?? internalShowA4PageBreaks) || simulatePrintMediaQuery;
  const effectiveShowMarginGuides =
    showMarginGuides || effectiveShowA4Breaks || simulatePrintMediaQuery;
  const isPrintLayoutActive =
    effectiveShowA4Breaks && effectiveShowMarginGuides;
  const effectiveEconomicMode = economicTwoUpPrintMode ?? internalEconomicTwoUpMode;
  const effectiveIncludeInteractiveQr = includeInteractiveQrFooter ?? internalIncludeInteractiveQr;

  const handleToggleA4Breaks = () => {
    if (onToggleA4LivePageBreaks) onToggleA4LivePageBreaks();
    else setInternalShowA4PageBreaks((v) => !v);
  };

  const handleToggleUnifiedPrintLayout = () => {
    const nextState = !isPrintLayoutActive;
    setShowMarginGuides(nextState);
    if (onToggleA4LivePageBreaks) {
      if (Boolean(showA4LivePageBreaks) !== nextState) {
        onToggleA4LivePageBreaks();
      }
    } else {
      setInternalShowA4PageBreaks(nextState);
    }
    if (onToggleSimulatePrintMediaQuery && Boolean(simulatePrintMediaQuery) !== nextState) {
      onToggleSimulatePrintMediaQuery();
    }
  };

  const handleToggleEconomicMode = () => {
    if (onToggleEconomicTwoUpPrintMode) onToggleEconomicTwoUpPrintMode();
    else setInternalEconomicTwoUpMode((v) => !v);
  };

  const handleToggleInteractiveQr = () => {
    if (onToggleInteractiveQrFooter) onToggleInteractiveQrFooter();
    else setInternalIncludeInteractiveQr((v) => !v);
  };

  const effectiveShowDualABSplitView =
    showDualABSplitView ?? internalShowDualABSplitView;

  const handleToggleDualABSplit = () => {
    if (onToggleDualABSplitView) onToggleDualABSplitView();
    else setInternalShowDualABSplitView((v) => !v);
  };

  const resolvedInteractiveQuizUrl = React.useMemo(() => {
    if (interactiveExamUrl && interactiveExamUrl.trim().length > 0) {
      return interactiveExamUrl;
    }
    return buildInteractiveQuizLinkForDocument({
      system: system === "MISSION_FRANCAISE" ? "MISSION_FRANCAISE" : "MAROC_NATIONAL",
      trackCode: track.code,
      semester: sem,
      dsNumber: dsKey.replace("DS", "") || "1",
      examModel: examModel === "B" ? "B" : "A",
      docType: activeModule,
      title: track.labelAr,
    });
  }, [interactiveExamUrl, system, track.code, track.labelAr, sem, dsKey, examModel, activeModule]);

  const [autoFitCompactionScale, setAutoFitCompactionScale] = React.useState<number>(1);
  const [a4LayoutReport, setA4LayoutReport] = React.useState<A4LayoutOverflowReport>(() =>
    analyzeA4LayoutMetrics({
      contentWidthPx: 794,
      scrollWidthPx: 794,
      contentHeightPx: 1050,
      orientation: pageOrientation === "LANDSCAPE" ? "landscape" : "portrait",
      currentMarginTopMm: activeMarginModelSpec.topMm,
      currentMarginBottomMm: activeMarginModelSpec.bottomMm,
      currentMarginXMm: activeMarginModelSpec.xMm,
      includeFooterQrCode: effectiveIncludeInteractiveQr,
    })
  );

  React.useEffect(() => {
    const measureSheet = () => {
      const el = document.getElementById("printable-document-sheet");
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const wPx = Math.max(320, Math.round(rect.width || el.clientWidth || 794));
      const hPx = Math.max(240, Math.round(el.scrollHeight || rect.height || 1050));
      setMeasuredSheetDims((prev) =>
        Math.abs(prev.widthPx - wPx) > 2 || Math.abs(prev.heightPx - hPx) > 2
          ? { widthPx: wPx, heightPx: hPx }
          : prev
      );
      let effectiveScrollW = wPx;
      const rawScrollW = Math.max(320, Math.round(el.scrollWidth || rect.width || 794));
      if (rawScrollW > wPx + 4) {
        let maxOverflowPx = 0;
        const children = el.querySelectorAll("table, pre, img, .katex-display-block");
        children.forEach((child) => {
          const scrollableParent = child.closest(".overflow-x-auto");
          if (scrollableParent && el.contains(scrollableParent)) {
            return;
          }
          const tRect = child.getBoundingClientRect();
          const rightExcess = Math.max(0, tRect.right - rect.right);
          const leftExcess = Math.max(0, rect.left - tRect.left);
          const excess = Math.round(Math.max(rightExcess, leftExcess));
          if (excess > maxOverflowPx) {
            maxOverflowPx = excess;
          }
        });
        effectiveScrollW = wPx + maxOverflowPx;
      }
      const report = analyzeA4LayoutMetrics({
        contentWidthPx: wPx,
        scrollWidthPx: effectiveScrollW,
        contentHeightPx: hPx,
        orientation: pageOrientation === "LANDSCAPE" ? "landscape" : "portrait",
        currentMarginTopMm: activeMarginModelSpec.topMm,
        currentMarginBottomMm: activeMarginModelSpec.bottomMm,
        currentMarginXMm: activeMarginModelSpec.xMm,
        includeFooterQrCode: effectiveIncludeInteractiveQr,
      });
      setA4LayoutReport(report);
    };

    const timer = window.setTimeout(measureSheet, 120);
    window.addEventListener("resize", measureSheet);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", measureSheet);
    };
  }, [
    activeModule,
    dmSubType,
    pageOrientation,
    printPageSizePreset,
    customPageWidthMm,
    customPageHeightMm,
    simulatePrintMediaQuery,
    activeMarginModelSpec.topMm,
    activeMarginModelSpec.bottomMm,
    activeMarginModelSpec.xMm,
    effectiveIncludeInteractiveQr,
    n1,
    n2,
    n3,
    docFontSize,
    docFontFamily,
    solutionDisplayMode,
    autoFitCompactionScale,
  ]);

  const handleApplyAutoA4LayoutFit = React.useCallback(() => {
    updateMarginOverride({
      topMm: a4LayoutReport.recommendedMarginTopMm,
      bottomMm: a4LayoutReport.recommendedMarginBottomMm,
      xMm: a4LayoutReport.recommendedMarginXMm,
      modelId: activeMarginModelSpec.id,
    });
    if (a4LayoutReport.hasTrailingOrphanOverflow || a4LayoutReport.hasHorizontalOverflow) {
      setAutoFitCompactionScale(a4LayoutReport.recommendedScaleFactor);
    } else {
      setAutoFitCompactionScale(1);
    }
  }, [a4LayoutReport, activeMarginModelSpec.id, updateMarginOverride]);

  const [showBacCurvesLibrary, setShowBacCurvesLibrary] = React.useState<boolean>(false);
  const [customWorkspaceLineDeltas, setCustomWorkspaceLineDeltas] = React.useState<
    Record<string, number>
  >({});
  const selectedLatexPkg =
    LATEX_PACKAGE_OPTIONS.find((p) => p.id === latexPackageTheme) ||
    LATEX_PACKAGE_OPTIONS[0];
  const customTcbStyles = getTcolorboxClasses(tcolorboxConfig, false);
  const problemTcbStyles = getTcolorboxClasses(tcolorboxConfig, true);
  const effectiveExerciseBoxClass = isKouziberThemeActive
    ? activePrintTemplate.exerciseCardClass
    : latexPackageTheme === "TCOLORBOX"
    ? customTcbStyles.boxClass
    : selectedLatexPkg.exerciseBoxClass;
  const effectiveExerciseHeaderClass = isKouziberThemeActive
    ? activePrintTemplate.exerciseHeaderClass
    : latexPackageTheme === "TCOLORBOX"
    ? customTcbStyles.headerClass
    : selectedLatexPkg.exerciseHeaderClass;
  const selectedPaperSurf =
    PAPER_SURFACE_OPTIONS.find((s) => s.id === paperSurface) ||
    PAPER_SURFACE_OPTIONS[0];
  const isMission =
    track.system === "MISSION_FRANCAISE" || system === "MISSION_FRANCAISE";
  const baseDsLessons: LessonItem[] =
    customLessons && customLessons.length > 0
      ? customLessons
      : track.semesters[sem][dsKey] || [];
  const dmExactWeights = React.useMemo(
    () => computeExactExerciseEffectiveWeights(baseDsLessons, 20),
    [baseDsLessons]
  );
  const allLessons = React.useMemo<LessonItem[]>(
    () => [
      ...Object.values(track.semesters.S1).flat(),
      ...Object.values(track.semesters.S2).flat(),
    ],
    [track]
  );
  const ficheLesson = allLessons[selectedLessonIdx] || allLessons[0];
  const isFr = docLang === "FR" || isMission;
  // شريط الأدوات المتقدمة جزء من واجهة الأستاذ (عربية)، فلا يتبع لغة الوثيقة
  const toolbarFr = false;
  const isAr = docLang === "AR" && !isMission;
  const isBi = docLang === "BILINGUAL" && !isMission;
  const isDM = dmSubType === "DEVOIR_MAISON";

  const modelsToRender: Array<"A" | "B"> =
    examModel === "BOTH" ? ["A", "B"] : [examModel];

  const handleTriggerKouziberVectorPrint = () => {
    const modelsList: Array<"A" | "B"> =
      examModel === "BOTH" ? ["A", "B"] : [examModel === "B" ? "B" : "A"];
    const activeTheme: KouziberAuthenticThemeId = isKouziberAuthenticTemplate(
      printLayoutTemplateId
    )
      ? printLayoutTemplateId
      : "KOUZIBER_PURPLE_MODERN_AB";
    const hasQCM =
      dsStructureMode === "QCM_ET_EXERCICES" ||
      dsStructureMode === "COMPLETE_EXAM_MAROC";
    const hasSynth =
      dsStructureMode === "EXERCICES_ET_PROBLEME" ||
      dsStructureMode === "COMPLETE_EXAM_MAROC";
    const qPts = hasQCM
      ? Number(((qcmConfig?.questionCount || 4) * 1.0).toFixed(2))
      : 0;
    const pPts = hasSynth ? 8.5 : 0;
    const budget = Math.max(4, 20 - qPts - pPts);
    const weights = computeExactExerciseEffectiveWeights(baseDsLessons, budget);

    const builtModels = modelsList.map((mc) => {
      const lessonsForM =
        shuffleExercises && mc === "B"
          ? [...baseDsLessons].reverse()
          : baseDsLessons;
      const exs = lessonsForM.map((les, eIdx) => {
        const rawQs = getVariantQuestions(
          les,
          mc,
          shuffleQuestions,
          variationSeed,
          dsQuestionDensity
        );
        const effW = weights[eIdx] ?? les.weight;
        const metas = getQuestionBaremesAndLevels(
          effW,
          rawQs.questionsFr.length,
          n1,
          n2,
          n3,
          les.customQuestionBaremes,
          les.customQuestionLevels
        );
        const totalPts = Number(
          metas
            .reduce((acc, mt) => acc + (parseFloat(mt.points) || 0), 0)
            .toFixed(2)
        );
        const hasInlineParabola =
          /قراءة مبيانية لشلجم|lecture graphique de la parabole/i.test(
            `${rawQs.questionsAr.join(" ")} ${rawQs.questionsFr.join(" ")}`
          );
        return {
          number: eIdx + 1,
          titleAr: customExerciseTitles[eIdx]?.trim()
            ? customExerciseTitles[eIdx].trim()
            : hideLessonTitleInKouziberDs
            ? ""
            : les.lessonAr,
          titleFr: customExerciseTitles[eIdx]?.trim()
            ? customExerciseTitles[eIdx].trim()
            : hideLessonTitleInKouziberDs
            ? ""
            : les.lessonFr,
          totalPoints: totalPts || Number(((effW * 20) / 100).toFixed(2)),
          inlineGraphVariant: hasInlineParabola
            ? ((mc === "B" ? 1 : 0) as 0 | 1)
            : null,
          questions: rawQs.questionsAr.map((qa, qi) => ({
            textAr: stripLeadingQuestionIndex(qa),
            textFr: stripLeadingQuestionIndex(rawQs.questionsFr[qi] || qa),
            points: parseFloat(metas[qi]?.points || "1") || 1,
          })),
        };
      });
      return { modelCode: mc, exercises: exs };
    });

    const docTitleBase =
      customDocTitle?.trim() ||
      (isFr
        ? `Devoir Surveillé n° ${dsKey.replace("DS", "")} — Semestre ${
            sem === "S1" ? "I" : "II"
          }`
        : `الفرض المحروس رقم ${dsKey.replace("DS", "")} — ${
            sem === "S1" ? "الدورة الأولى" : "الدورة الثانية"
          }`);

    triggerKouziberVectorPrint({
      themeId: activeTheme,
      isFr,
      school,
      direction,
      prof,
      year,
      trackLabel: isFr ? track.labelFr : track.cycleAr || track.labelAr,
      durationLabel: isFr
        ? track.durationFr
        : track.durationAr || track.durationFr,
      docTitleBase,
      headerNote: customHeaderNote,
      includeStudentCoordinateGrid: showStudentCoordinateGrid,
      models: builtModels,
    });
  };

  const liveExamGridSummary = React.useMemo(
    () =>
      buildCustomEvaluationGrid({
        track,
        sem,
        dsKey,
        dmSubType,
        dmNumber,
        activeModule,
        lessons: baseDsLessons,
        n1,
        n2,
        n3,
        modelCode: examModel === "B" ? "B" : "A",
        shuffleQuestions,
        customExerciseTitles,
        serieExerciseCount,
        dsQuestionDensity,
        dsStructureMode,
        isMission,
      }),
    [
      track,
      sem,
      dsKey,
      dmSubType,
      dmNumber,
      activeModule,
      baseDsLessons,
      n1,
      n2,
      n3,
      examModel,
      shuffleQuestions,
      customExerciseTitles,
      serieExerciseCount,
      dsQuestionDensity,
      dsStructureMode,
      isMission,
    ]
  );

  const examTimeBalance = React.useMemo(
    () =>
      calculateExamTimeBalance({
        durationStr:
          activeModule === "DIAGNOSTIC"
            ? diagDuration
            : track.durationFr || track.durationAr || "2h00",
        questions: liveExamGridSummary.allQuestions,
        hasQcm:
          dsStructureMode === "QCM_ET_EXERCICES" ||
          dsStructureMode === "COMPLETE_EXAM_MAROC",
        hasSynthesisProblem:
          dsStructureMode === "EXERCICES_ET_PROBLEME" ||
          dsStructureMode === "COMPLETE_EXAM_MAROC" ||
          dsStructureMode === "EXAMEN_BLANC_2BAC",
      }),
    [
      liveExamGridSummary.allQuestions,
      activeModule,
      diagDuration,
      track.durationFr,
      track.durationAr,
      dsStructureMode,
    ]
  );

  const [showCommonStudentErrorsCard, setShowCommonStudentErrorsCard] =
    React.useState<boolean>(true);

  const isHandwrittenFontActive = Boolean(
    DOC_FONT_OPTIONS.find((f) => f.id === docFontFamily)?.isHandwritten
  );
  const solutionHandwritingClass =
    handwrittenSolutionsOnly && !isHandwrittenFontActive ? "doc-font-handwritten" : "";

  const activeCalligraphyOption =
    appliedTitleCalligraphy && appliedTitleCalligraphy.fontId !== "DEFAULT_DOC"
      ? TRADITIONAL_TITLE_FONT_OPTIONS.find(
          (f) => f.id === appliedTitleCalligraphy.fontId
        ) || null
      : null;

  const activeCalligraphyCss = activeCalligraphyOption?.cssClass || "";
  const isMoroccanHeaderOrnamentEnabled =
    appliedTitleCalligraphy?.enableMoroccanHeaderOrnament ?? true;
  const isMoroccanAndalusiHeaderActive = Boolean(
    !isMission &&
      isMoroccanHeaderOrnamentEnabled &&
      (activeCalligraphyOption?.moroccanHeaderFramePreset ||
        appliedTitleCalligraphy?.ornament === "ANDALUSI_MOROCCAN")
  );
  const effectiveHeaderLetterSpacing =
    appliedTitleCalligraphy?.customLetterSpacingEm !== undefined
      ? `${appliedTitleCalligraphy.customLetterSpacingEm.toFixed(3)}em`
      : activeCalligraphyOption?.letterSpacing;

  const mainTitleCalligraphyClass = activeCalligraphyCss;
  const headerSubCalligraphyClass =
    appliedTitleCalligraphy &&
    appliedTitleCalligraphy.scope !== "MAIN_TITLE_ONLY"
      ? activeCalligraphyCss
      : "";
  const exerciseTitleCalligraphyClass =
    appliedTitleCalligraphy && appliedTitleCalligraphy.scope === "ALL_TITLES"
      ? activeCalligraphyCss
      : "";
  const mainTitleScaleClass =
    !activeCalligraphyCss
      ? "text-base"
      : appliedTitleCalligraphy?.scale === "GRAND"
      ? "text-2xl"
      : appliedTitleCalligraphy?.scale === "COMPACT"
      ? "text-lg"
      : "text-xl";

  const headerScopeLessons = React.useMemo<LessonItem[]>(
    () =>
      activeModule === "FICHE_OP2007" && ficheLesson
        ? [ficheLesson]
        : baseDsLessons,
    [activeModule, ficheLesson, baseDsLessons]
  );

  const activeHeaderBranchTheme = enableBranchColorGradient
    ? resolveBranchColorTheme(branchColorMode, headerScopeLessons)
    : null;

  const distinctHeaderBranchThemes = React.useMemo(
    () =>
      enableBranchColorGradient
        ? getDistinctLessonBranchThemes(branchColorMode, headerScopeLessons)
        : [],
    [enableBranchColorGradient, branchColorMode, headerScopeLessons]
  );

  const headerRibbonGradientCss = React.useMemo(
    () =>
      enableBranchColorGradient
        ? resolveMultiLessonRibbonGradient(branchColorMode, headerScopeLessons)
        : "",
    [enableBranchColorGradient, branchColorMode, headerScopeLessons]
  );

  const getArabicModelLetter = (code?: string): string => {
    if (!code) return "";
    if (code === "A") return "أ";
    if (code === "B") return "ب";
    if (code === "C") return "ج";
    if (code === "D") return "د";
    return code;
  };

  const renderDetailedCorrectionCard = (
    corr: ExerciseCorrection,
    isInline: boolean = false,
    explicitLesson?: LessonItem
  ) => {
    const matchedLesson =
      explicitLesson ||
      baseDsLessons.find(
        (l) =>
          corr.exerciseTitleAr.includes(l.lessonAr) ||
          corr.exerciseTitleFr.includes(l.lessonFr)
      );
    const didacticErrorCard =
      showCommonStudentErrorsCard && matchedLesson
        ? getTypicalErrorsForLessons([matchedLesson])[0]
        : null;

    return (
      <div
        className={`avoid-break rounded-xl overflow-hidden border ${solutionHandwritingClass} ${
          isInline
            ? "mt-3 bg-emerald-50/40 border-emerald-300 p-3.5 space-y-2.5"
            : "bg-white border-slate-300 p-4 space-y-3 shadow-2xs"
        }`}
      >
        <div className="flex flex-wrap justify-between items-center border-b border-emerald-200/80 pb-1.5 gap-2">
          <div className="font-black text-xs text-emerald-950 flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            <span>
              {isFr
                ? `Correction Détaillée : ${corr.exerciseTitleFr}`
                : `عناصر الإجابة والحل المفصل : ${corr.exerciseTitleAr}`}
            </span>
            {(handwrittenSolutionsOnly || isHandwrittenFontActive) && (
              <span className="text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300 px-1.5 py-0.5 rounded">
                {isFr ? "✍️ Manuscrit Professeur" : "✍️ خط يد الأستاذ"}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCommonStudentErrorsCard((v) => !v)}
              className={`no-print px-2 py-0.5 rounded text-[10px] font-bold border transition cursor-pointer ${
                showCommonStudentErrorsCard
                  ? "bg-rose-50 text-rose-900 border-rose-300"
                  : "bg-slate-100 text-slate-600 border-slate-300"
              }`}
              title={
                isFr
                  ? "Afficher/Masquer la grille des erreurs fréquentes des élèves"
                  : "إظهار/إخفاء بطاقة تشخيص الأخطاء الشائعة للمتعلمين"
              }
            >
              {showCommonStudentErrorsCard
                ? isFr
                  ? "⚠️ Erreurs fréquentes : ON"
                  : "⚠️ تشخيص الأخطاء الشائعة: مفعل"
                : isFr
                ? "Erreurs fréquentes : OFF"
                : "تشخيص الأخطاء الشائعة: مخفي"}
            </button>
            <span className="font-mono font-extrabold text-emerald-900 bg-emerald-100/80 px-2 py-0.5 rounded text-[11px] tabular-nums">
              {isFr ? `Barème : ${corr.totalPoints} pts` : `سلم التنقيط : ${corr.totalPoints} ن`}
            </span>
            <span className="text-[10px] font-bold text-slate-500 font-mono">
              ({corr.weight}%)
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          {corr.solutions.map((sol, sIdx) => (
            <div
              key={sIdx}
              className="bg-white/95 rounded-lg p-2.5 border border-emerald-100 space-y-1.5 shadow-2xs"
            >
              <div className="flex justify-between items-center text-xs font-bold text-emerald-950">
                <span className="underline decoration-emerald-400 decoration-2 font-mono">
                  {isFr ? `Question ${sol.questionNumber}` : `السؤال ${sol.questionNumber}`}
                </span>
                <span className="font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded text-[11px] font-extrabold tabular-nums">
                  [{sol.bareme}]
                </span>
              </div>

              <div className="whitespace-pre-line text-slate-800 text-[11.5px] leading-relaxed font-normal select-text">
                <MathText text={isFr ? sol.solutionTextFr : sol.solutionTextAr} />
              </div>

              {/* تفصيل سلم التنقيط الجزئي البيداغوجي */}
              <div className="pt-1.5 border-t border-slate-100 flex flex-wrap gap-1.5 text-[10.5px]">
                {(isFr ? sol.baremeBreakdownFr : sol.baremeBreakdownAr).map(
                  (b, bIdx) => (
                    <span
                      key={bIdx}
                      className="bg-slate-100/90 text-slate-700 px-2 py-0.5 rounded font-medium"
                    >
                      <MathText text={b} inline />
                    </span>
                  )
                )}
              </div>

              {/* ملاحظات ديداكتيكية للأستاذ المصحح */}
              {(isFr ? sol.pedagogicalNoteFr : sol.pedagogicalNoteAr) && (
                <div className="text-[10px] text-amber-900 bg-amber-50/70 border border-amber-200/60 rounded p-1.5 font-medium">
                  ⚠️ <MathText text={isFr ? sol.pedagogicalNoteFr : sol.pedagogicalNoteAr} inline />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* بطاقة تشخيص الأخطاء الشائعة للمتعلمين واليقظة الديداكتيكية */}
        {didacticErrorCard && (
          <div className="avoid-break rounded-lg border border-rose-300 bg-rose-50/70 p-2.5 space-y-1.5 text-[10.5px]">
            <div className="flex flex-wrap items-center justify-between gap-1 font-black text-rose-950">
              <span>
                {isFr
                  ? "🚨 Grille des Erreurs Fréquentes des Élèves & Vigilance Didactique"
                  : "🚨 بطاقة تشخيص الأخطاء الشائعة للمتعلمين واليقظة الديداكتيكية"}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-rose-200/80 text-rose-950 text-[9.5px] font-bold">
                {isFr ? didacticErrorCard.lessonTitleFr : didacticErrorCard.lessonTitleAr}
              </span>
            </div>
            <div className="text-slate-800 font-semibold">
              {isFr ? didacticErrorCard.frequentMistakeFr : didacticErrorCard.frequentMistakeAr}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-0.5">
              <div className="bg-white/90 border border-rose-200 rounded px-2 py-1 text-rose-900">
                <span className="font-black">
                  {isFr ? "❌ Formulation erronée : " : "❌ الخطأ الشائع لدى المتعلم : "}
                </span>
                <MathText text={didacticErrorCard.wrongExpressionLatex} inline />
              </div>
              <div className="bg-white/90 border border-emerald-200 rounded px-2 py-1 text-emerald-950">
                <span className="font-black">
                  {isFr ? "✅ Formulation mathématique exacte : " : "✅ الصياغة الرياضية السليمة : "}
                </span>
                <MathText text={didacticErrorCard.correctExpressionLatex} inline />
              </div>
            </div>
            <div className="text-[10px] text-indigo-950 bg-indigo-50/80 border border-indigo-200/80 rounded px-2 py-1 font-medium">
              🎯{" "}
              <strong>
                {isFr ? "Piste de remédiation pédagogique : " : "توجيه بيداغوجي للدعم والمعالجة : "}
              </strong>
              {isFr
                ? didacticErrorCard.teacherRemediationTipFr
                : didacticErrorCard.teacherRemediationTipAr}
            </div>
          </div>
        )}

        <div className="pt-1 border-t border-emerald-200/80 text-[10.5px] text-emerald-900 font-semibold">
          💡 {isFr ? corr.generalAdviceFr : corr.generalAdviceAr}
        </div>
      </div>
    );
  };

  const renderAnnexesPage = (modelCode?: ExtendedExamModelCode | "A" | "B" | "C" | "D" | string) => {
    const mCode = ((modelCode as ExtendedExamModelCode) || "A");
    const orderedLessons =
      shuffleExercises && (mCode === "B" || mCode === "D")
        ? [...baseDsLessons].reverse()
        : baseDsLessons;

    const hasQCM =
      dsStructureMode === "QCM_ET_EXERCICES" ||
      dsStructureMode === "COMPLETE_EXAM_MAROC";
    const hasProblem =
      dsStructureMode === "EXERCICES_ET_PROBLEME" ||
      dsStructureMode === "COMPLETE_EXAM_MAROC" ||
      dsStructureMode === "EXAMEN_BLANC_2BAC";
    const qcmBlock = hasQCM
      ? generateMoroccanQCMExercise(orderedLessons, mCode, track.cycle, {
          ...qcmConfig,
          isMission,
        })
      : null;
    const synthesisProblem = hasProblem
      ? generateMoroccanSynthesisProblem(orderedLessons, mCode, track.cycle, isMission)
      : null;
    const exNumOffset = hasQCM ? 1 : 0;

    return (
      <div className={`page-break space-y-5 pt-4 ${solutionHandwritingClass}`}>
        {/* ترويسة الملحق الرسمي لعناصر الإجابة (متناسقة تلقائياً مع منظومة قزيبر الموحدة عند التفعيل) */}
        <div
          style={
            isAnyKouziberSuiteActive
              ? {
                  borderColor: kouziberPalette.borderHex,
                  backgroundColor: kouziberPalette.softBgHex,
                }
              : undefined
          }
          className={
            isAnyKouziberSuiteActive
              ? "border-2 border-l-[5px] rounded-xl p-4 space-y-2.5 print-exact-color"
              : "border-2 border-emerald-900 rounded-xl p-4 bg-emerald-50/30 space-y-2.5"
          }
        >
          <div
            style={
              isAnyKouziberSuiteActive
                ? { borderColor: kouziberPalette.borderHex }
                : undefined
            }
            className={`flex flex-wrap justify-between items-center text-xs border-b pb-2 gap-2 ${
              isAnyKouziberSuiteActive ? "" : "border-emerald-200"
            }`}
          >
            <div
              style={
                isAnyKouziberSuiteActive
                  ? { color: kouziberPalette.accentHex }
                  : undefined
              }
              className={
                isAnyKouziberSuiteActive
                  ? "font-extrabold"
                  : "font-extrabold text-emerald-950"
              }
            >
              {isMission ? (
                <>Enseignement Français au Maroc (AEFE / OSUI) · Discipline : Mathématiques</>
              ) : isFr ? (
                <>Royaume du Maroc · Ministère de l'Éducation Nationale</>
              ) : (
                <>المملكة المغربية · وزارة التربية الوطنية والتعليم الأولي والرياضة</>
              )}
              <div className="text-[11px] text-slate-600 font-normal">
                {school} · {prof} · {year}
              </div>
            </div>
            <div className="flex items-center gap-2 text-right">
              {isAnyKouziberSuiteActive && (
                <span
                  style={{ backgroundColor: kouziberPalette.accentHex }}
                  className="text-white px-2.5 py-0.5 rounded-full text-[10px] font-black tracking-wider"
                >
                  α • β • π • γ
                </span>
              )}
              <span
                style={
                  isAnyKouziberSuiteActive
                    ? { backgroundColor: kouziberPalette.secondaryHex }
                    : undefined
                }
                className={`inline-block text-white font-extrabold px-3 py-1 rounded-md text-xs shadow-2xs ${
                  isAnyKouziberSuiteActive ? "" : "bg-emerald-800"
                }`}
              >
                {isFr ? `Modèle (${mCode})` : `النموذج (${getArabicModelLetter(mCode)})`}
              </span>
            </div>
          </div>

          <div className="text-center py-1">
            <h2
              style={
                isAnyKouziberSuiteActive
                  ? { color: kouziberPalette.accentHex }
                  : undefined
              }
              className={`text-base font-black ${
                isAnyKouziberSuiteActive ? "" : "text-emerald-950"
              }`}
            >
              {isAnyKouziberSuiteActive ? "❖ " : ""}
              {isMission
                ? "Cahier de Correction & Barème Détaillé (Annexe Officielle)"
                : isFr
                ? "Annexe Officielle : Corrigé Détaillé et Barème de Notation"
                : "الملحق الرسمي: عناصر الإجابة النموذجية وسلم التنقيط المفصل"}
              {isAnyKouziberSuiteActive ? " ❖" : ""}
            </h2>
            <p className="text-xs text-slate-700 font-bold">
              {activeModule === "DM_SERIE" && isDM
                ? isFr
                  ? `${track.labelFr} · Devoir Maison ${dmNumber} (${sem})`
                  : `${track.labelAr} · الفرض المنزلي ${dmNumber} (${sem === "S1" ? "الدورة 1" : "الدورة 2"})`
                : isFr
                ? `${track.labelFr} · Devoir Surveillé ${dsKey} (${sem})`
                : `${track.labelAr} · الفرض المحروس ${dsKey} (${sem === "S1" ? "الدورة 1" : "الدورة 2"})`}
            </p>
          </div>

          {/* توجيهات الأطر المرجعية المغربية ومواقع الرياضيات */}
          <div className="p-2.5 rounded-lg bg-white/95 border border-emerald-200 text-[11px] text-slate-700 leading-relaxed space-y-1">
            <div className="font-bold text-emerald-950">
              {isFr
                ? "Directives officielles de correction et critères d'évaluation (Cadre de référence) :"
                : "توجيهات التصحيح وسلم التنقيط المعتمد (وفق الأطر المرجعية ومذكرات التقويم):"}
            </div>
            <ul className="list-disc list-inside space-y-0.5 text-[10.5px]">
              <li>
                {isFr
                  ? "Toute démarche mathématique rigoureuse et cohérente doit être valorisée."
                  : "قبول أي طريقة رياضية واستدلالية سليمة تؤدي إلى النتيجة الصحيحة."}
              </li>
              <li>
                {isFr
                  ? "Ne pas pénaliser deux fois pour une erreur de calcul intermédiaire."
                  : "عدم معاقبة المترشح مرتين على نفس الخطأ الحسابي إذا كانت المنهجية اللاحقة صحيحة."}
              </li>
              <li>
                {isFr
                  ? "0.5 point réservé au soin de la copie, la lisibilité et la rigueur de rédaction."
                  : "تخصيص 0.5 نقطة لحسن تنظيم ورقة التحرير ونظافتها وجودة التعبير الرياضي."}
              </li>
            </ul>
          </div>
        </div>

        {/* شبكة التمارين والحلول المفصلة للملحق */}
        <div className="space-y-4">
          {qcmBlock && (
            <div className="avoid-break border border-emerald-700 rounded-xl p-3.5 bg-emerald-50/40 space-y-2">
              <div className="font-black text-xs text-emerald-950 border-b border-emerald-200 pb-1">
                {isFr
                  ? `Corrigé ${qcmBlock.titleFr}`
                  : `تصحيح ${qcmBlock.titleAr}`}
              </div>
              <ul className="space-y-1 text-xs text-slate-800">
                {qcmBlock.items.map((item) => (
                  <li key={item.num}>
                    <span className="font-bold text-emerald-950">
                      {item.num}) <MathText text={isFr ? item.correctAnswerFr : item.correctAnswerAr} inline /> :{" "}
                    </span>
                    <span>
                      <MathText text={isFr ? item.justificationFr : item.justificationAr} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(() => {
            const fixedQcmPts =
              hasQCM && qcmBlock ? parseFloat(qcmBlock.totalPoints) || 4.0 : 0;
            const fixedProbPts = hasProblem ? 8.5 : 0;
            const exBudget = Math.max(4, 20 - fixedQcmPts - fixedProbPts);
            const exactWeights = computeExactExerciseEffectiveWeights(
              orderedLessons,
              exBudget
            );
            return orderedLessons.map((lesson, idx) => {
              const effectiveWeight = exactWeights[idx] ?? lesson.weight;
              const { questionsAr, questionsFr } = getVariantQuestions(
                lesson,
                mCode,
                shuffleQuestions,
                variationSeed,
                dsQuestionDensity
              );
            const qMetas = getQuestionBaremesAndLevels(
              effectiveWeight,
              questionsFr.length,
              n1,
              n2,
              n3,
              lesson.customQuestionBaremes,
              lesson.customQuestionLevels
            );
            const lessonForCorr: LessonItem = {
              ...lesson,
              weight: effectiveWeight,
              customQuestionBaremes: qMetas.map((m) => parseFloat(m.points || "0")),
            };
            const corr = generateExerciseCorrection(
              lessonForCorr,
              idx + exNumOffset,
              mCode,
              questionsAr,
              questionsFr
            );
              return (
                <div key={idx} className="avoid-break">
                  {renderDetailedCorrectionCard(corr, false)}
                </div>
              );
            });
          })()}

          {synthesisProblem && (
            <div className="avoid-break border border-emerald-700 rounded-xl p-3.5 bg-emerald-50/40 space-y-2.5">
              <div className="font-black text-xs text-emerald-950 border-b border-emerald-200 pb-1">
                {isFr
                  ? `Éléments de corrigé — ${synthesisProblem.titleFr}`
                  : `عناصر إجابة المسألة التوليفية — ${synthesisProblem.titleAr}`}
              </div>
              {synthesisProblem.parts.map((part, pIdx) => (
                <div
                  key={pIdx}
                  className="bg-white p-2.5 rounded-lg border border-emerald-100 space-y-1 text-xs"
                >
                  <div className="font-extrabold text-emerald-950">
                    <MathText text={isFr ? part.partTitleFr : part.partTitleAr} />
                  </div>
                  {(isFr ? part.correctionFr : part.correctionAr).map(
                    (cLine, cIdx) => (
                      <div key={cIdx} className="text-slate-800 leading-relaxed">
                        <MathText text={cLine} />
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderDMSerieAnnexesPage = (modelCode: ExtendedExamModelCode | "A" | "B" | "C" | "D" | string = "A") => {
    const arModelLetter = getArabicModelLetter(modelCode);
    return (
      <div className="page-break space-y-5 pt-4">
        {/* ترويسة ملحق الفرض المنزلي أو سلسلة التمارين */}
        <div className="border-2 border-emerald-900 rounded-xl p-4 bg-emerald-50/30 space-y-2.5">
          <div className="flex flex-wrap justify-between items-center text-xs border-b border-emerald-200 pb-2 gap-2">
            <div className="font-extrabold text-emerald-950">
              {isMission ? (
                <>AEFE / OSUI · Discipline : Mathématiques</>
              ) : isFr ? (
                <>Royaume du Maroc · Ministère de l'Éducation Nationale</>
              ) : (
                <>المملكة المغربية · وزارة التربية الوطنية والتعليم الأولي والرياضة</>
              )}
              <div className="text-[11px] text-slate-600 font-normal">
                {school} · {prof} · {year}
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block bg-emerald-800 text-white font-extrabold px-3 py-1 rounded-md text-xs shadow-2xs">
                {isDM ? `Corrigé Devoir Maison (${modelCode})` : `Corrigé Série TD (${modelCode})`}
              </span>
            </div>
          </div>

          <div className="text-center py-1">
            <h2 className="text-base font-black text-emerald-950">
              {isDM
                ? isFr
                  ? `Annexe : Corrigé Détaillé du Devoir Maison (${dmNumber}) — Modèle ${modelCode}`
                  : `الملحق الرسمي: عناصر الإجابة والحل المفصل للفرض المنزلي (${dmNumber}) — النموذج ${arModelLetter}`
                : isFr
                ? `Annexe : Corrigé Détaillé de la Série d'Exercices (${dmNumber}) — Modèle ${modelCode}`
                : `الملحق الرسمي: عناصر الإجابة والحل المفصل لسلسلة التمارين (${dmNumber}) — النموذج ${arModelLetter}`}
            </h2>
            <p className="text-xs text-emerald-800 font-bold">
              {isFr
                ? `${track.labelFr} · Semestre ${sem}`
                : `${track.labelAr} · ${sem === "S1" ? "الدورة الأولى" : "الدورة الثانية"}`}
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {!isDM ? (
            generateCustomCountSerieExercises(
              baseDsLessons,
              serieExerciseCount,
              modelCode === "B" || modelCode === "D" ? "B" : "A"
            ).map((block, exIdx) => {
              const associatedLesson = baseDsLessons[exIdx % Math.max(1, baseDsLessons.length)];
              const blockCorr = generateSerieBlockCorrection(
                block,
                exIdx,
                associatedLesson,
                modelCode === "B" || modelCode === "D" ? "B" : "A"
              );
              return (
                <div key={exIdx} className="space-y-2 avoid-break">
                  <div className="font-black text-sm text-emerald-950 border-b border-emerald-200 pb-1 flex justify-between items-center">
                    <span>
                      {customExerciseTitles[exIdx]?.trim() || (isFr ? block.badgeFr : block.badgeAr)}
                    </span>
                    <span className="font-mono text-xs text-amber-600 font-bold">
                      {block.stars}
                    </span>
                  </div>
                  {renderDetailedCorrectionCard(blockCorr, false)}
                </div>
              );
            })
          ) : (
            baseDsLessons.map((lesson, idx) => {
              const abModel: "A" | "B" =
                modelCode === "B" || modelCode === "D" ? "B" : "A";
              const blocks = getSerieAndDMExercises(
                lesson,
                dmSubType,
                abModel,
                variationSeed,
                dsQuestionDensity,
                shuffleQuestions
              );
              return (
                <div key={idx} className="space-y-3 avoid-break">
                  <div className="font-black text-sm text-emerald-950 border-b border-emerald-200 pb-1">
                    {customExerciseTitles[idx]?.trim()
                      ? customExerciseTitles[idx].trim()
                      : isFr
                      ? `Correction Problème ${idx + 1} : ${lesson.lessonFr}`
                      : `تصحيح التمرين التوليفي ${idx + 1} : ${lesson.lessonAr}`}
                  </div>
                  {blocks.map((block, bIdx) => (
                    <div key={bIdx}>
                      {renderDetailedCorrectionCard(
                        generateSerieBlockCorrection(block, bIdx, lesson, abModel),
                        false
                      )}
                    </div>
                  ))}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  };

  const renderCustomEvaluationGridSheet = () => {
    const rawGridData = buildCustomEvaluationGrid({
      track,
      sem,
      dsKey,
      dmSubType,
      dmNumber,
      activeModule,
      lessons: baseDsLessons,
      n1,
      n2,
      n3,
      modelCode: examModel === "B" ? "B" : "A",
      shuffleQuestions,
      customExerciseTitles,
      serieExerciseCount,
      dsQuestionDensity,
      dsStructureMode,
      isMission,
    });

    const gridData = applyEvalGridCustomConfigToGridData(
      rawGridData,
      evalGridCustomConfig
    );

    const activeTplPreset = evalGridCustomConfig
      ? getEvalGridTemplateById(evalGridCustomConfig.templateId)
      : null;

    const showCapCol = evalGridCustomConfig?.showCapacityColumn ?? true;
    const showLevelCol = evalGridCustomConfig?.showSkillLevelColumn ?? true;
    const showMasteryCol = evalGridCustomConfig?.showMasteryColumn ?? true;
    const showRemediationCol = evalGridCustomConfig?.showRemediationColumn ?? true;
    const showTaxonomicBanner =
      evalGridCustomConfig?.showTaxonomicSummaryBanner ?? true;
    const showInspectorFooter =
      evalGridCustomConfig?.showInspectorVisaFooter ?? true;

    const masteryCheckboxString = evalGridCustomConfig
      ? formatMasteryScaleCheckboxText(evalGridCustomConfig, isFr)
      : "[ ] A   [ ] EC   [ ] NA";

    const dynamicCols =
      evalGridGranularity === "BY_QUESTION"
        ? gridData.allQuestions.map((q) => ({
            code: isFr ? q.questionLabelFr : q.questionLabelAr,
            pts: q.points,
          }))
        : gridData.exercises.map((ex) => ({
            code: isFr ? `Ex ${ex.exerciseNumber}` : `تمرين ${ex.exerciseNumber}`,
            pts: ex.totalPoints,
          }));

    const rowsCount = Math.min(
      35,
      Math.max(
        5,
        evalGridCustomConfig?.printableMatrixRowsCount || evalGridStudentCount
      )
    );

    const leadingColSpan =
      2 + (showCapCol ? 1 : 0) + (showLevelCol ? 1 : 0);

    return (
      <div
        id="printable-evaluation-grid-section"
        className={`${onlyPrintEvalGrid ? "" : "page-break pt-4"} space-y-5`}
      >
        {/* ترويسة وثيقة شبكة التقويم الرسمية (المذكرة 142-08) */}
        <div className="border-2 border-indigo-950 rounded-xl p-4 bg-indigo-50/30 space-y-2.5">
          <div className="flex flex-wrap justify-between items-center text-xs border-b border-indigo-200 pb-2 gap-2">
            <div className="font-extrabold text-indigo-950">
              {isMission ? (
                <>Enseignement Français au Maroc (AEFE / OSUI) · Mathématiques</>
              ) : isFr ? (
                <>Royaume du Maroc · Ministère de l&apos;Éducation Nationale · {academy}</>
              ) : (
                <>المملكة المغربية · وزارة التربية الوطنية · {academy} · {direction}</>
              )}
              <div className="text-[11px] text-slate-600 font-normal">
                {school} · {prof} · {year}
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              {activeTplPreset && (
                <span className="inline-block bg-cyan-950 text-cyan-200 font-mono font-bold px-2.5 py-1 rounded-md text-[10.5px] border border-cyan-700/50">
                  {isFr ? activeTplPreset.badgeFr : activeTplPreset.badgeAr}
                </span>
              )}
              <span className="inline-block bg-indigo-950 text-white font-extrabold px-3 py-1 rounded-md text-xs">
                {isFr
                  ? "Document Officiel : Grille d'Évaluation (142-08)"
                  : "وثيقة تربوية رسمية : شبكة التقويم (142-08)"}
              </span>
            </div>
          </div>

          <div className="text-center py-1 space-y-1">
            <h2 className="text-base font-black text-indigo-950">
              {isFr ? gridData.titleFr : gridData.titleAr}
            </h2>
            <p className="text-xs text-indigo-800 font-bold tabular-nums">
              {isFr ? gridData.subtitleFr : gridData.subtitleAr}
            </p>
            {evalGridCustomConfig &&
              (evalGridCustomConfig.pedagogicalDirectiveAr ||
                evalGridCustomConfig.pedagogicalDirectiveFr) && (
                <p className="text-[11px] text-slate-700 bg-white/90 border border-indigo-200/80 rounded-lg px-3 py-1.5 mx-auto max-w-3xl font-medium">
                  {isFr
                    ? evalGridCustomConfig.pedagogicalDirectiveFr
                    : evalGridCustomConfig.pedagogicalDirectiveAr}
                </p>
              )}
          </div>

          {/* شريط حصيلة التوازن المهاري (N1 / N2 / N3) وفق المذكرة 142-08 */}
          {showTaxonomicBanner && (
            <div className="grid grid-cols-3 gap-2 pt-1 text-center text-[10.5px]">
              <div className="bg-white border border-indigo-200 rounded-lg p-1.5">
                <div className="font-bold text-slate-700">
                  {isFr
                    ? "Niveau N1 (Application directe)"
                    : "المستوى المهاري الأول N1 (تطبيق مباشر)"}
                </div>
                <div className="font-mono font-black text-indigo-950 tabular-nums">
                  {n1}% · {((n1 * 20) / 100).toFixed(2)} / 20
                </div>
              </div>
              <div className="bg-white border border-indigo-200 rounded-lg p-1.5">
                <div className="font-bold text-slate-700">
                  {isFr
                    ? "Niveau N2 (Mobilisation & Raisonnement)"
                    : "المستوى المهاري الثاني N2 (تعبئة واستدلال)"}
                </div>
                <div className="font-mono font-black text-teal-900 tabular-nums">
                  {n2}% · {((n2 * 20) / 100).toFixed(2)} / 20
                </div>
              </div>
              <div className="bg-white border border-indigo-200 rounded-lg p-1.5">
                <div className="font-bold text-slate-700">
                  {isFr
                    ? "Niveau N3 (Synthèse & Initiative)"
                    : "المستوى المهاري الثالث N3 (توليف ومبادرة)"}
                </div>
                <div className="font-mono font-black text-amber-900 tabular-nums">
                  {n3}% · {((n3 * 20) / 100).toFixed(2)} / 20
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 1. الجدول التحليلي أو الإجمالي لشبكة التقويم وفق القالب المختار */}
        <div className="space-y-2 avoid-break">
          <h4 className="font-extrabold text-xs text-slate-900 flex items-center justify-between">
            <span>
              {isFr
                ? "I. Grille Officielle d'Évaluation des Capacités et Barème Détaillé (Note 142-08)"
                : "أولاً: شبكة تقويم القدرات المنتظرة وسلم التنقيط المفصل (المذكرة الوزارية 142-08)"}
            </span>
            <span className="font-mono text-[11px] text-indigo-900 font-bold tabular-nums">
              Σ = {gridData.totalPoints.toFixed(2)} / 20
            </span>
          </h4>

          <div className="overflow-x-auto">
            {evalGridGranularity === "BY_EXERCISE" ? (
              <table className="w-full border-collapse border border-slate-400 text-[11px] bg-white">
                <thead>
                  <tr className="bg-slate-100 text-slate-950">
                    <th className="border border-slate-400 p-1.5 text-center w-24">
                      {isFr ? "Exercice" : "التمرين"}
                    </th>
                    <th className="border border-slate-400 p-1.5 text-start w-52">
                      {isFr ? "Chapitre & Domaine" : "الدرس والمجال الرياضياتي"}
                    </th>
                    {showCapCol && (
                      <th className="border border-slate-400 p-1.5 text-start">
                        {isFr
                          ? "Capacités attendues ciblées"
                          : "القدرات المنتظرة والكفايات المستهدفة"}
                      </th>
                    )}
                    <th className="border border-slate-400 p-1.5 text-center w-24">
                      {isFr ? "Barème" : "التنقيط"}
                    </th>
                    {showMasteryCol && (
                      <th className="border border-slate-400 p-1.5 text-center w-44">
                        {isFr ? "Indicateur de Maîtrise" : "مؤشر التمكن / التقويم"}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {gridData.exercises.map((ex, idx) => (
                    <tr key={idx} className="border-b border-slate-300">
                      <td className="border border-slate-400 p-1.5 text-center font-mono font-bold text-indigo-950">
                        {isFr
                          ? `Exercice ${ex.exerciseNumber}`
                          : `التمرين ${ex.exerciseNumber}`}
                      </td>
                      <td className="border border-slate-400 p-1.5 font-bold text-slate-900">
                        <div>{isFr ? ex.titleFr : ex.titleAr}</div>
                        <div className="text-[10px] text-slate-500 font-normal">
                          {isFr ? ex.subCategoryFr : ex.subCategoryAr} ({ex.questionCount}{" "}
                          {isFr ? "questions" : "أسئلة"})
                        </div>
                      </td>
                      {showCapCol && (
                        <td className="border border-slate-400 p-1.5 text-slate-700">
                          <ul className="list-disc list-inside space-y-0.5 text-[10.5px]">
                            {(isFr ? ex.capacitiesFr : ex.capacitiesAr)
                              .slice(0, 3)
                              .map((c, cIdx) => (
                                <li key={cIdx}>{c}</li>
                              ))}
                          </ul>
                        </td>
                      )}
                      <td className="border border-slate-400 p-1.5 text-center font-mono font-extrabold text-emerald-900 tabular-nums bg-emerald-50/40">
                        {ex.totalPoints.toFixed(2)} {isFr ? "pts" : "ن"}
                      </td>
                      {showMasteryCol && (
                        <td className="border border-slate-400 p-1.5 text-center font-mono text-[10px] text-slate-700">
                          {masteryCheckboxString}
                        </td>
                      )}
                    </tr>
                  ))}
                  <tr className="bg-slate-100 font-extrabold">
                    <td
                      colSpan={2 + (showCapCol ? 1 : 0)}
                      className="border border-slate-400 p-1.5 text-end"
                    >
                      {isFr
                        ? "Total général de l'évaluation"
                        : "المجموع العام للوثيقة التقويمية"}
                    </td>
                    <td className="border border-slate-400 p-1.5 text-center font-mono text-indigo-950 tabular-nums">
                      {gridData.totalPoints.toFixed(2)} / 20
                    </td>
                    {showMasteryCol && (
                      <td className="border border-slate-400 p-1.5 text-center font-mono text-xs">
                        100%
                      </td>
                    )}
                  </tr>
                </tbody>
              </table>
            ) : (
              <table className="w-full border-collapse border border-slate-400 text-[11px] bg-white">
                <thead>
                  <tr className="bg-slate-100 text-slate-950">
                    <th className="border border-slate-400 p-1.5 text-center w-20">
                      {isFr ? "Question" : "السؤال"}
                    </th>
                    <th className="border border-slate-400 p-1.5 text-start w-40">
                      {isFr ? "Exercice & Chapitre" : "التمرين والدرس"}
                    </th>
                    {showCapCol && (
                      <th className="border border-slate-400 p-1.5 text-start">
                        {isFr
                          ? "Capacité attendue & Critère d'évaluation"
                          : "القدرة المنتظرة ومعيار التقويم في السؤال"}
                      </th>
                    )}
                    {showLevelCol && (
                      <th className="border border-slate-400 p-1.5 text-center w-28">
                        {isMission
                          ? "Compétence"
                          : isFr
                          ? "Niveau (142-08)"
                          : "المستوى المهاري"}
                      </th>
                    )}
                    <th className="border border-slate-400 p-1.5 text-center w-20">
                      {isFr ? "Barème" : "التنقيط"}
                    </th>
                    {showMasteryCol && (
                      <th className="border border-slate-400 p-1.5 text-center w-40">
                        {isFr ? "Degré de Maîtrise" : "درجة التمكن / التشخيص"}
                      </th>
                    )}
                    {showRemediationCol && (
                      <th className="border border-slate-400 p-1.5 text-start w-40">
                        {isFr
                          ? "Critère / Remédiation"
                          : "معيار التصحيح / إرشاد الدعم"}
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {gridData.allQuestions.map((q, idx) => {
                    const qOv =
                      evalGridCustomConfig?.questionOverrides[q.questionCode];
                    return (
                      <tr key={idx} className="border-b border-slate-300">
                        <td className="border border-slate-400 p-1.5 text-center font-mono font-bold text-indigo-950 tabular-nums">
                          {isFr ? q.questionLabelFr : q.questionLabelAr}
                        </td>
                        <td className="border border-slate-400 p-1.5 font-bold text-slate-900">
                          {isFr ? q.exerciseTitleFr : q.exerciseTitleAr}
                        </td>
                        {showCapCol && (
                          <td className="border border-slate-400 p-1.5 text-slate-700">
                            <div className="font-semibold text-slate-900">
                              {isFr ? q.capacityFr : q.capacityAr}
                            </div>
                            <div className="text-[10px] text-slate-500 truncate max-w-md">
                              {isFr ? q.questionSnippetFr : q.questionSnippetAr}
                            </div>
                          </td>
                        )}
                        {showLevelCol && (
                          <td className="border border-slate-400 p-1.5 text-center font-mono text-[10.5px] font-bold">
                            {isMission
                              ? `${q.boenCompetencyFr} (${q.levelCode})`
                              : isFr
                              ? q.levelLabelFr
                              : q.levelLabelAr}
                          </td>
                        )}
                        <td className="border border-slate-400 p-1.5 text-center font-mono font-extrabold text-emerald-900 tabular-nums bg-emerald-50/40">
                          {q.points.toFixed(2)} {isFr ? "pt" : "ن"}
                        </td>
                        {showMasteryCol && (
                          <td className="border border-slate-400 p-1.5 text-center font-mono text-[10px] text-slate-700">
                            {masteryCheckboxString}
                          </td>
                        )}
                        {showRemediationCol && (
                          <td className="border border-slate-400 p-1.5 text-[10px] text-slate-600">
                            {qOv?.remediationCriterionAr?.trim()
                              ? qOv.remediationCriterionAr
                              : isFr
                              ? "Démarche rigoureuse + résultat exact"
                              : "سلامة الاستدلال + دقة النتيجة"}
                          </td>
                        )}
                      </tr>
                    );
                  })}
                  <tr className="bg-slate-100 font-extrabold">
                    <td
                      colSpan={leadingColSpan}
                      className="border border-slate-400 p-1.5 text-end"
                    >
                      {isFr ? "Total général de l'évaluation" : "المجموع العام للفرض"}
                    </td>
                    <td className="border border-slate-400 p-1.5 text-center font-mono text-indigo-950 tabular-nums">
                      {gridData.totalPoints.toFixed(2)} / 20
                    </td>
                    {showMasteryCol && (
                      <td className="border border-slate-400 p-1.5 text-center font-mono text-xs">
                        {gridData.totalWeight}%
                      </td>
                    )}
                    {showRemediationCol && (
                      <td className="border border-slate-400 p-1.5 text-center text-[10px] text-emerald-900">
                        {isFr ? "Conforme 142-08" : "مطابق للمذكرة 142-08"}
                      </td>
                    )}
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* 2. استمارة تفريغ النقط واستثمار النتائج المرفقة بملف الفرض المحروس (وثيقة جاهزة للطباعة) */}
        <div className="space-y-2 avoid-break">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-extrabold text-xs text-slate-900 flex items-center gap-2">
              <span>
                {isFr
                  ? "II. Fiche Imprimable de Dépouillement et d'Exploitation Didactique des Résultats"
                  : "ثانياً: الوثيقة المطبوعة لتفريغ نقط الأسئلة/التمارين واستثمار النتائج الديداكتيكية"}
              </span>
              <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                {evalGridGranularity === "BY_QUESTION"
                  ? isFr
                    ? "Par Question"
                    : "تفريغ تفصيلي حسب الأسئلة"
                  : isFr
                  ? "Par Exercice"
                  : "تفريغ إجمالي حسب التمارين"}
              </span>
            </h4>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-slate-400 text-[10.5px] bg-white">
              <thead>
                <tr className="bg-slate-100 text-slate-950">
                  <th className="border border-slate-400 p-1 text-center w-8">
                    {isFr ? "N°" : "ر.ت"}
                  </th>
                  <th className="border border-slate-400 p-1.5 text-start min-w-[155px]">
                    {isFr
                      ? "Nom & Prénom / Identifiant"
                      : "الاسم الكامل للمتعلم(ة) / الرقم الترتيبي"}
                  </th>
                  {dynamicCols.map((c, cIdx) => (
                    <th
                      key={cIdx}
                      className="border border-slate-400 p-1 text-center font-mono"
                    >
                      <div>{c.code}</div>
                      <div className="text-[9.5px] text-indigo-800 font-bold tabular-nums">
                        /{c.pts}
                      </div>
                    </th>
                  ))}
                  <th className="border border-slate-400 p-1 text-center w-16 bg-indigo-50/60 font-mono">
                    {isFr ? "Total /20" : "المجموع /20"}
                  </th>
                  <th className="border border-slate-400 p-1 text-center w-36">
                    {isFr
                      ? "Profil & Besoin de Soutien"
                      : "مؤشر التمكن وتوجيه وثيقة الدعم"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: rowsCount }, (_, rIdx) => (
                  <tr key={rIdx} className="h-6">
                    <td className="border border-slate-400 p-1 text-center font-mono font-bold text-slate-700 tabular-nums">
                      {rIdx + 1}
                    </td>
                    <td className="border border-slate-400 p-1 font-semibold text-slate-400">
                      ........................................................................
                    </td>
                    {dynamicCols.map((_, cIdx) => (
                      <td
                        key={cIdx}
                        className="border border-slate-400 p-1 text-center font-mono"
                      />
                    ))}
                    <td className="border border-slate-400 p-1 text-center bg-indigo-50/20 font-mono font-bold" />
                    <td className="border border-slate-400 p-1 text-center text-[9.5px] text-slate-600 font-mono">
                      {masteryCheckboxString}
                    </td>
                  </tr>
                ))}
                <tr className="bg-amber-50/60 font-bold">
                  <td colSpan={2} className="border border-slate-400 p-1.5 text-end">
                    {isFr
                      ? "Taux de réussite par question/exercice (%)"
                      : "نسبة التحكم المسجلة في كل عنصر (%) لتوجيه وثيقة الدعم"}
                  </td>
                  {dynamicCols.map((_, cIdx) => (
                    <td key={cIdx} className="border border-slate-400 p-1 text-center" />
                  ))}
                  <td className="border border-slate-400 p-1 text-center" />
                  <td className="border border-slate-400 p-1 text-center" />
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 3. إطار التوثيق الرسمي وتوقيع الأستاذ وتأشيرة المفتش التربوي (المذكرة 142-08) */}
        {showInspectorFooter && (
          <div className="grid grid-cols-3 gap-3 pt-2 text-[11px] avoid-break">
            <div className="border border-slate-400 rounded-xl p-3 bg-white min-h-[78px] flex flex-col justify-between">
              <div className="font-extrabold text-slate-900">
                {isFr ? "Signature du Professeur :" : "توقيع أستاذ(ة) المادة :"}
              </div>
              <div className="text-[10px] text-slate-500">
                {prof} · {school}
              </div>
            </div>

            <div className="border border-slate-400 rounded-xl p-3 bg-white min-h-[78px] flex flex-col justify-between">
              <div className="font-extrabold text-slate-900">
                {isFr
                  ? "Synthèse & Décision de Remédiation :"
                  : "خلاصة الاستثمار وتاريخ حصة التصحيح والدعم :"}
              </div>
              <div className="text-[10px] text-slate-500">
                {isFr
                  ? "Date de correction : .... / .... / 202.."
                  : "تاريخ حصة التصحيح والدعم : .... / .... / 202.."}
              </div>
            </div>

            <div className="border border-slate-400 rounded-xl p-3 bg-white min-h-[78px] flex flex-col justify-between">
              <div className="font-extrabold text-slate-900">
                {isFr
                  ? "Visa de l'Inspecteur Pédagogique :"
                  : "تأشيرة السيد(ة) المفتش(ة) التربوي(ة) :"}
              </div>
              <div className="text-[10px] text-slate-500">
                {isFr ? "Réf : Note 142-08" : "المذكرة الوزارية رقم 142-08"}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderDocumentHeader = (modelBadge?: ExtendedExamModelCode | "A" | "B" | "C" | "D" | string) => {
    const arLetter = getArabicModelLetter(modelBadge);
    const modelText = modelBadge
      ? isMission
        ? ` — Sujet ${modelBadge}`
        : isFr
        ? ` — Sujet ${modelBadge}`
        : isAr
        ? ` — النموذج (${arLetter})`
        : ` — النموذج ${arLetter} / Sujet ${modelBadge}`
      : "";

    if (
      isAnyKouziberSuiteActive &&
      (activeModule === "DS_142_08" ||
        activeModule === "DM_SERIE" ||
        activeModule === "DIAGNOSTIC" ||
        activeModule === "REPARTITION_CERTIF")
    ) {
      const kzAccent = kouziberPalette.accentHex;
      const kzModelLabel = modelBadge
        ? isFr
          ? ` (Modèle ${modelBadge})`
          : ` (النموذج ${arLetter})`
        : "";
      const kzDefaultTitle =
        activeModule === "DS_142_08"
          ? isFr
            ? `Devoir Surveillé n° ${dsKey.replace("DS", "")} — Semestre ${sem === "S1" ? "I" : "II"}`
            : `الفرض المحروس رقم ${dsKey.replace("DS", "")} — ${sem === "S1" ? "الدورة الأولى" : "الدورة الثانية"}`
          : activeModule === "DIAGNOSTIC"
          ? isFr
            ? "Évaluation Diagnostique des Prérequis"
            : "الرائز التشخيصي لتقويم المستلزمات والمكتسبات القبلية"
          : activeModule === "REPARTITION_CERTIF"
          ? isFr
            ? "Répartition Annuelle Officielle (Note 142-08)"
            : "التوزيع الدوري السنوي الرسمي (المذكرة 142-08)"
          : isDM
          ? isFr
            ? `Devoir Maison n° ${dmNumber} — Semestre ${sem === "S1" ? "I" : "II"}`
            : `الفرض المنزلي رقم ${dmNumber} — ${sem === "S1" ? "الدورة الأولى" : "الدورة الثانية"}`
          : isFr
          ? `Série d'Exercices — ${sem}`
          : `سلسلة تمارين — ${sem}`;
      const kzLeftBox =
        activeModule === "DM_SERIE" && isDM
          ? isFr
            ? `À rendre : ${dmDueDate}`
            : `الإرجاع : ${dmDueDate}`
          : activeModule === "DIAGNOSTIC"
          ? isFr
            ? `Durée : ${diagDuration}`
            : `المدة : ${diagDuration}`
          : activeModule === "REPARTITION_CERTIF"
          ? isFr
            ? `Année : ${year}`
            : `الموسم : ${year}`
          : isFr
          ? `Durée : ${track.durationFr}`
          : `المدة : ${track.durationAr || track.durationFr}`;
      const kzNote =
        customHeaderNote?.trim() ||
        (activeModule === "DM_SERIE" && isDM
          ? isFr
            ? "Travail individuel soigné à rédiger sur copie double. Justifiez rigoureusement chaque étape de calcul et de raisonnement."
            : "عمل منزلي فردي منظم يُحرر بعناية على ورقة مزدوجة، مع تعليل جميع خطوات الحساب والاستدلال."
          : activeModule === "DIAGNOSTIC"
          ? isFr
            ? "Évaluation formative non sanctionnée permettant d'identifier les acquis et d'adapter le plan de soutien."
            : "تقويم تشخيصي تكويني لرصد التعثرات وبرمجة حصص الدعم الاستدراكي في مستهل السنة الدراسية."
          : activeModule === "REPARTITION_CERTIF"
          ? isFr
            ? "Programmation annuelle conforme aux orientations pédagogiques officielles et à la Note Ministérielle 142-08."
            : "برمجة دورية سنوية مطابقة للتوجيهات التربوية الرسمية وجداول المذكرة الوزارية 142-08."
          : isFr
          ? "Il sera tenu compte de la bonne présentation des réponses, de la clarté de la rédaction et du raisonnement logique."
          : "يؤخذ بعين الاعتبار حسن تقديم الأجوبة: تنظيمها، سلامة التحرير والتسلسل المنطقي.");

      return (
        <div className="avoid-break space-y-2 print-exact-color">
          <div
            style={{ borderColor: kzAccent, color: kzAccent }}
            className="flex flex-wrap items-center justify-between gap-2 border-b-2 pb-1.5 text-xs font-extrabold"
          >
            <span>{school}</span>
            <span
              style={{ backgroundColor: kzAccent }}
              className="text-white px-3 py-0.5 rounded-full text-[11px] font-black tracking-wider"
            >
              α &nbsp;•&nbsp; β &nbsp;•&nbsp; π &nbsp;•&nbsp; γ
            </span>
            <span
              style={{ backgroundColor: kzAccent }}
              className="text-white px-3 py-0.5 rounded-full text-[11px] font-extrabold"
            >
              {direction}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-stretch text-xs">
            <div
              style={{ color: kzAccent }}
              className="md:col-span-2 bg-slate-50 border border-amber-900 border-x-[3px] rounded px-2 py-1.5 flex items-center justify-center text-center font-black"
            >
              {kzLeftBox}
            </div>
            <div className="md:col-span-7 bg-slate-50 border border-amber-900 border-x-[3px] rounded px-3 py-1.5 flex items-center justify-center text-center font-black text-emerald-900 text-sm">
              ❖ {customDocTitle?.trim() || kzDefaultTitle}
              {kzModelLabel} ❖
            </div>
            <div className="md:col-span-3 bg-slate-50 border border-amber-900 border-x-[3px] rounded px-2 py-1.5 flex items-center justify-center text-center font-extrabold text-slate-900">
              {isFr ? track.labelFr : track.cycleAr || track.labelAr}
            </div>
          </div>

          <div className="text-center text-[11px] italic font-bold text-amber-950">
            {kzNote}
          </div>
        </div>
      );
    }

    return (
      <div
        style={
          activeHeaderBranchTheme
            ? {
                backgroundImage: activeHeaderBranchTheme.headerGradientCss,
                borderColor: activeHeaderBranchTheme.borderHex,
              }
            : undefined
        }
        className={`avoid-break rounded-xl overflow-hidden shadow-xs print-exact-color ${
          activeHeaderBranchTheme ? "branch-themed-card" : ""
        } ${
          isMoroccanAndalusiHeaderActive ? "andalusi-maghribi-official-header " : ""
        }${
          isMission
            ? "border-2 border-indigo-950 bg-white"
            : headerStyle === "CLASSIC_BORDERED"
            ? "border-2 border-slate-900 bg-white"
            : headerStyle === "MODERN_COMPACT"
            ? "border border-slate-300 bg-slate-50/70"
            : "border-2 border-indigo-950 bg-white"
        }`}
      >
        {/* الشريط اللوني العلوي الحيوي حسب تخصص الدروس المدرجة (تحليل / هندسة / جبر / احتمالات) */}
        {activeHeaderBranchTheme && headerRibbonGradientCss && (
          <div
            style={{ backgroundImage: headerRibbonGradientCss }}
            className="h-2 w-full print-exact-color"
          />
        )}
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-center text-xs">
          {/* العمود الأول: المؤسسة / الوزارة / البعثة */}
          <div className={isFr ? "text-left space-y-1" : "text-right space-y-1"}>
            {isMission ? (
              <>
                <div className="font-extrabold text-blue-900 text-[11px] tracking-tight">
                  Enseignement Français au Maroc (AEFE / OSUI)
                </div>
                <div className="font-black text-slate-950 text-sm">{school}</div>
                <div className="text-[11px] text-slate-600 font-semibold">
                  {calculatorAllowed
                    ? "✓ Calculatrice autorisée (mode examen actif - circ. 2015-178)"
                    : "✗ Calculatrice interdite"}
                </div>
              </>
            ) : (
              <>
                {headerStyle === "OFFICIAL_AREF" && (
                  <>
                    <div
                      style={
                        isMoroccanAndalusiHeaderActive && effectiveHeaderLetterSpacing
                          ? {
                              letterSpacing: effectiveHeaderLetterSpacing,
                              ["--title-letter-spacing" as string]: effectiveHeaderLetterSpacing,
                            }
                          : undefined
                      }
                      className={`font-extrabold text-slate-900 ${
                        isMoroccanAndalusiHeaderActive ? headerSubCalligraphyClass : ""
                      }`}
                    >
                      {isFr
                        ? "Royaume du Maroc · Ministère de l'Éducation Nationale, du Préscolaire et des Sports"
                        : isMoroccanAndalusiHeaderActive
                        ? "❁ المملكة المغربية · وزارة التربية الوطنية والتعليم الأولي والرياضة"
                        : "المملكة المغربية · وزارة التربية الوطنية والتعليم الأولي والرياضة"}
                    </div>
                    <div className="text-[11px] font-semibold text-slate-700">{academy}</div>
                    <div className="text-[11px] text-slate-600">{direction}</div>
                  </>
                )}
                <div
                  style={
                    headerSubCalligraphyClass && effectiveHeaderLetterSpacing
                      ? {
                          letterSpacing: effectiveHeaderLetterSpacing,
                          ["--title-letter-spacing" as string]: effectiveHeaderLetterSpacing,
                        }
                      : undefined
                  }
                  className={`font-extrabold text-indigo-950 pt-0.5 text-sm ${headerSubCalligraphyClass}`}
                >
                  {school}
                </div>
              </>
            )}
            <div className="text-slate-600 font-semibold tabular-nums text-[11px] flex flex-wrap items-center gap-1.5">
              <span>{isFr ? `Année Scolaire : ${year}` : `السنة الدراسية: ${year}`}</span>
              {!isMission && (
                <span className="text-[10px] font-mono font-bold text-indigo-900 bg-indigo-50 border border-indigo-200/80 px-1.5 py-0.2 rounded">
                  {isFr ? "Note 142-08 · OP 2007" : "مذكرة 142-08 · OP 2007"}
                </span>
              )}
            </div>
          </div>

          {/* العمود الأوسط: عنوان الوثيقة والنموذج والمدة */}
          <div className="text-center space-y-1 border-y md:border-y-0 md:border-x border-slate-200 py-2 md:py-0 px-3">
            {isMoroccanHeaderOrnamentEnabled &&
              appliedTitleCalligraphy?.svgHeaderFrame &&
              appliedTitleCalligraphy.svgHeaderFrame !== "NONE" && (
                <MoroccanHeaderSvgBanner
                  frame={appliedTitleCalligraphy.svgHeaderFrame}
                  position="TOP"
                />
              )}
            {isMoroccanAndalusiHeaderActive && !isFr && (
              <div className="text-[9.5px] font-bold text-amber-800/85 tracking-widest select-none">
                ─── ❁ المملكة المغربية · الخط الأندلسي المغربي ❁ ───
              </div>
            )}
            <div
              style={{
                ...(activeCalligraphyOption || effectiveHeaderLetterSpacing
                  ? {
                      letterSpacing: effectiveHeaderLetterSpacing,
                      ["--title-letter-spacing" as string]: effectiveHeaderLetterSpacing,
                      wordSpacing: activeCalligraphyOption?.wordSpacing,
                      lineHeight: activeCalligraphyOption?.lineHeight,
                    }
                  : {}),
                ...(activeHeaderBranchTheme
                  ? {
                      backgroundImage: activeHeaderBranchTheme.titleGradientCss,
                      WebkitBackgroundClip: "text",
                      backgroundClip: "text",
                      color: "transparent",
                    }
                  : {}),
              }}
              className={`font-black text-indigo-950 ${mainTitleScaleClass} ${mainTitleCalligraphyClass}`}
            >
              {(() => {
                const rawResolvedTitle = customDocTitle.trim()
                  ? `${customDocTitle.trim()}${modelText}`
                  : activeModule === "DS_142_08"
                  ? dsStructureMode === "EXAMEN_BLANC_2BAC"
                    ? isFr
                      ? `Examen Blanc du Baccalauréat (${track.code})${modelText}`
                      : isAr
                      ? `الامتحان التجريبي الموحد للبكالوريا (${track.labelAr})${modelText}`
                      : `الامتحان التجريبي للبكالوريا / Examen Blanc (${track.code})${modelText}`
                    : isMission
                    ? `Devoir Surveillé N° ${dsKey.replace("DS", "")} (${sem})${modelText}`
                    : isFr
                    ? `Devoir Surveillé N° ${dsKey.replace("DS", "")} (${sem})${modelText}`
                    : isAr
                    ? `الفرض المحروس رقم ${dsKey.replace("DS", "")} (${sem === "S1" ? "الدورة 1" : "الدورة 2"})${modelText}`
                    : `الفرض المحروس ${dsKey} / Devoir Surveillé ${dsKey}${modelText}`
                  : activeModule === "DM_SERIE"
                  ? isDM
                    ? isFr
                      ? `Devoir Maison ${dmNumber} (${sem})${modelText}`
                      : isAr
                      ? `الفرض المنزلي ${dmNumber} (${sem === "S1" ? "الدورة 1" : "الدورة 2"})${modelText}`
                      : `الفرض المنزلي ${dmNumber} / Devoir Maison ${dmNumber}${modelText}`
                    : isFr
                    ? `Série d'Exercices & Travaux Dirigés ${dmNumber} (${sem})`
                    : isAr
                    ? `سلسلة تمارين تطبيقية وتوليفية ${dmNumber} (${sem === "S1" ? "الدورة 1" : "الدورة 2"})`
                    : `سلسلة تمارين ${dmNumber} / Série d'Exercices ${dmNumber}`
                  : activeModule === "FICHE_OP2007"
                  ? isMission
                    ? "Fiche de Séquence Pédagogique (Programme Officiel)"
                    : isFr
                    ? "Fiche Pédagogique (Programme Officiel)"
                    : "جذاذة تربوية وفق التوجيهات التربوية 2007"
                  : activeModule === "DIAGNOSTIC"
                  ? isMission
                    ? "Test de Positionnement & Diagnostic"
                    : isFr
                    ? "Test d'Évaluation Diagnostique"
                    : "رائز التقويم التشخيصي للمكتسبات القبلية"
                  : isMission
                  ? "Progression Annuelle & Calendrier AEFE"
                  : isFr
                  ? "Répartition Annuelle & Programme"
                  : "التوزيع السنوي للمقرر والأطر المرجعية";

                return appliedTitleCalligraphy &&
                  isMoroccanHeaderOrnamentEnabled &&
                  appliedTitleCalligraphy.ornament !== "NONE" &&
                  !isFr
                  ? formatTitleWithCalligraphyOrnaments(
                      rawResolvedTitle,
                      appliedTitleCalligraphy.ornament
                    )
                  : rawResolvedTitle;
              })()}
            </div>
            {isMoroccanHeaderOrnamentEnabled &&
              appliedTitleCalligraphy?.svgHeaderFrame === "ZELLIGE_FEZ" && (
                <MoroccanHeaderSvgBanner frame="ZELLIGE_FEZ" position="BOTTOM" />
              )}
            <div
              style={
                headerSubCalligraphyClass && effectiveHeaderLetterSpacing
                  ? {
                      letterSpacing: effectiveHeaderLetterSpacing,
                      ["--title-letter-spacing" as string]: effectiveHeaderLetterSpacing,
                    }
                  : undefined
              }
              className={`text-xs font-bold text-slate-700 tabular-nums ${headerSubCalligraphyClass}`}
            >
              {customDocSubtitle.trim()
                ? customDocSubtitle.trim()
                : activeModule === "DIAGNOSTIC"
                ? isFr
                  ? `Durée : ${diagDuration}`
                  : `المدة: ${diagDuration}`
                : activeModule === "DM_SERIE"
                ? isDM
                  ? isFr
                    ? `À rendre le : ${dmDueDate} · Barème : 20 points`
                    : `تاريخ الإرجاع: ${dmDueDate} · سلم التنقيط: 20 نقطة`
                  : isFr
                  ? "Exercices progressifs (★ Application · ★★ Méthodes · ★★★ Approfondissement)"
                  : "تمارين متدرجة الصعوبة (★ تطبيق · ★★ توليف · ★★★ تعمق وتحدي)"
                : activeModule === "FICHE_OP2007"
                ? isFr
                  ? `Fiche pédagogique · ${track.labelFr}`
                  : `جذاذة تربوية · ${track.labelAr}`
                : isFr
                ? `Durée de l'épreuve : ${track.durationFr}`
                : `المدة الزمنية: ${track.durationAr}`}
            </div>
            {distinctHeaderBranchThemes.length > 0 && (
              <div className="pt-1 flex flex-wrap items-center justify-center gap-1.5">
                {distinctHeaderBranchThemes.map((bTheme) => (
                  <span
                    key={bTheme.id}
                    style={{
                      backgroundImage: bTheme.vividBannerGradientCss,
                      borderColor: bTheme.borderHex,
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[10px] font-black text-white shadow-2xs print-exact-color"
                  >
                    <span className="font-serif text-[11px] text-amber-200">
                      {bTheme.iconSymbol}
                    </span>
                    <span>
                      {isFr ? bTheme.branchBadgeFr : bTheme.branchBadgeAr}
                    </span>
                  </span>
                ))}
              </div>
            )}
            {customHeaderNote.trim() ? (
              <div className="text-[11px] text-indigo-900 font-semibold italic pt-0.5">
                {customHeaderNote.trim()}
              </div>
            ) : (
              isMission &&
              (activeModule === "DS_142_08" || (activeModule === "DM_SERIE" && isDM)) && (
                <div className="text-[10px] text-slate-500 italic">
                  La clarté des raisonnements et la rigueur de la rédaction sont prises en compte
                </div>
              )
            )}
          </div>

          {/* العمود الثالث: المادة والأستاذ والشعبة + شعار الأستاذ المطوّر */}
          <div
            className={`flex items-center gap-3 ${
              isFr ? "justify-end text-right" : "justify-end text-left"
            }`}
          >
            <div className="space-y-1">
              <div className="font-bold text-slate-800">
                {isFr ? "Discipline : Mathématiques" : "المادة: الرياضيات"}
              </div>
              <div className="font-extrabold text-slate-950">{prof}</div>
              <div className="text-indigo-900 font-bold">
                {isFr ? track.labelFr : track.labelAr}
              </div>
              {isBi && <div className="text-[11px] text-slate-500">{track.labelFr}</div>}
            </div>
            {includeTeacherLogo && (
              <div className="shrink-0">
                <TeacherLogo
                  variant={logoVariant}
                  size={60}
                  customImageUrl={customLogoUrl}
                  className="shadow-xs rounded-full"
                />
              </div>
            )}
          </div>
        </div>

        {/* سطر الكفايات الرياضية الرسمية للبعثة الفرنسية */}
        {isMission &&
          includeCompetencies &&
          (activeModule === "DS_142_08" || activeModule === "DM_SERIE") && (
            <div className="border-t border-indigo-200 bg-indigo-50/70 px-4 py-2 text-[11px] text-indigo-950 font-bold">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-indigo-900 font-extrabold">
                  Compétences mathématiques évaluées (BOEN) :
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {FRENCH_COMPETENCIES.map((c) => (
                    <span key={c.id} className="inline-flex items-center gap-1">
                      <span className="w-3 h-3 border border-indigo-400 bg-white rounded-xs inline-block"></span>
                      <span>{c.label}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

        {/* شريط تعريف التلميذ والنقطة في الفروض والروائز */}
        {(activeModule === "DS_142_08" ||
          activeModule === "DIAGNOSTIC" ||
          (activeModule === "DM_SERIE" && isDM)) &&
          (includeStudentBox || includeGradeBox) && (
            <div className="border-t border-slate-300 bg-slate-50 px-4 py-2.5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              {includeStudentBox && (
                <div className="md:col-span-2 flex flex-wrap items-center gap-4 font-semibold text-slate-800">
                  <span>
                    {isFr
                      ? "Nom & Prénom : .................................................."
                      : "الاسم والنسب: .................................................."}
                  </span>
                  <span>
                    {isFr ? "Classe : ................" : "القسم: ................"}
                  </span>
                  <span>{isFr ? "N° : ........" : "الرقم الترتيبي: ........"}</span>
                </div>
              )}
              {includeGradeBox && (
                <div
                  className={`font-extrabold text-indigo-950 flex items-center justify-between md:justify-end gap-4 tabular-nums ${
                    !includeStudentBox ? "md:col-span-3" : ""
                  }`}
                >
                  <span className="bg-white border border-slate-300 px-3 py-1 rounded-md text-sm">
                    {isFr ? "Note : ........ / 20" : "النقطة: ........ / 20"}
                  </span>
                  <span className="text-slate-600 font-normal">
                    {isFr ? "Appréciation : ................" : "الملاحظة: ................"}
                  </span>
                </div>
              )}
            </div>
          )}
      </div>
    );
  };

  const fontClass =
    DOC_FONT_OPTIONS.find((f) => f.id === docFontFamily)?.cssClass || "doc-font-academic";

  const scaleClass =
    docFontSize === "COMPACT"
      ? "doc-scale-compact"
      : docFontSize === "LARGE"
      ? "doc-scale-large"
      : "doc-scale-normal";

  const orientationClass =
    pageOrientation === "LANDSCAPE"
      ? "sheet-landscape page-landscape"
      : "sheet-portrait page-portrait";

  const handleProcessDroppedFile = (file: File, exerciseId: string) => {
    if (file.name.endsWith(".ggb")) {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = typeof reader.result === "string" ? reader.result : "";
        try {
          const res = await fetch("/api/geogebra/upload", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              fileName: file.name,
              fileBase64: base64,
              fileSize: file.size,
              targetExerciseTitle: isFr
                ? `Figure GeoGebra (${file.name})`
                : `شكل هندسي تفاعلي (${file.name})`,
            }),
          });
          const data = await res.json();
          if (data.success && data.resource) {
            onUpdateGeoGebraResource?.(exerciseId, data.resource);
            return;
          }
        } catch {
          // fallback
        }
      };
      reader.readAsDataURL(file);
      return;
    }

    if (!file.type.startsWith("image/") && !/\.(png|jpe?g|svg|webp|gif)$/i.test(file.name)) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === "string" ? reader.result : "";
      const cleanName = file.name.replace(/\.[^/.]+$/, "");
      const newFig: InsertedFigure = {
        id: `fig_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        exerciseId,
        titleAr: `شكل توضيحي: ${cleanName}`,
        titleFr: `Figure : ${cleanName}`,
        dataUrl,
        widthPercent: 60,
        alignment: "center",
      };
      onAddFigure?.(newFig);
    };
    reader.readAsDataURL(file);
  };

  const renderExerciseFigureDropZone = (exerciseId: string) => {
    if (!isInlineEditable) return null;
    return (
      <div
        onDragOver={(e) => {
          e.preventDefault();
          e.currentTarget.classList.add("figure-drop-active");
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.currentTarget.classList.remove("figure-drop-active");
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.currentTarget.classList.remove("figure-drop-active");
          const file = e.dataTransfer.files?.[0];
          if (file) handleProcessDroppedFile(file, exerciseId);
        }}
        className="no-print my-2 border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl p-2.5 text-center bg-slate-50/70 hover:bg-indigo-50/60 transition cursor-pointer group"
      >
        <input
          type="file"
          id={`fig-drop-${exerciseId}`}
          accept="image/*,.ggb"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleProcessDroppedFile(f, exerciseId);
            e.target.value = "";
          }}
        />
        <label
          htmlFor={`fig-drop-${exerciseId}`}
          className="cursor-pointer flex flex-col items-center gap-1 text-slate-500 group-hover:text-indigo-900"
        >
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <Upload className="w-3.5 h-3.5 text-indigo-600" />
            <span>
              {isFr
                ? "Déposer ici une image / figure géométrique ou cliquer pour insérer"
                : "اسحب وأفلت هنا صورة أو شكلاً هندسياً توضيحياً أو انقر للإدراج"}
            </span>
          </div>
          <span className="text-[10px] text-slate-400">
            PNG, JPG, SVG, WebP, GeoGebra (.ggb)
          </span>
        </label>
      </div>
    );
  };

  // دالة تصيير كراسة التلميذ / حيز الإجابة الكاملة المعاير ذكياً (Full-Answer Calibrated Student Workspace)
  const renderStudentAnswerWorkspace = (
    difficultyLevel: "N1" | "N2" | "N3" | number | string = "N1",
    customPrompt?: string,
    showMargin = true,
    options?: {
      questionText?: string;
      solutionText?: string;
      points?: number | string;
      workspaceId?: string;
    }
  ) => {
    if (!includeAnswerWorkspace) return null;

    const wsId =
      options?.workspaceId ||
      `ws_${String(difficultyLevel)}_${(options?.questionText || customPrompt || "").slice(0, 24)}`;
    const lineDelta = customWorkspaceLineDeltas[wsId] || 0;

    const wsSpec = analyzeFullAnswerWorkspaceRequirement({
      questionText: options?.questionText,
      solutionText: options?.solutionText,
      difficultyLevel,
      points: options?.points,
      workspaceHeightMode,
      customLineDelta: lineDelta,
    });

    let baseHeight = wsSpec.heightPx;
    const levelStr = String(difficultyLevel).toUpperCase();

    // تحديد خلفية التسطير بحسب النمط المختار (أو التبديل التلقائي للورق الميليمتري في أسئلة الإنشاء الهندسي عند اختيار الكراسة)
    let gridBackgroundStyle: React.CSSProperties = {};
    let gridLabel = "";

    const effectiveGridStyle =
      wsSpec.taskType === "CURVE_GRAPH" && studentGridStyle === "PLAIN_BOX"
        ? "MILLIMETER_GRID"
        : studentGridStyle;

    switch (effectiveGridStyle) {
      case "SEYES_HD_PRO":
      case "SEYES_FRENCH": {
        const isHdPro = effectiveGridStyle === "SEYES_HD_PRO";
        const { style: seyesCss, option: seyesOpt } =
          buildHighPrecisionSeyesCssStyle(seyesSpacingPreset, isHdPro);
        gridBackgroundStyle = seyesCss;
        // مواءمة ارتفاع الحيز مع تباعد الأسطر المختار للعربية/الفرنسية
        const spacingRatio = seyesOpt.lineHeightPx / 32;
        baseHeight = Math.max(
          132,
          Math.round(wsSpec.heightPx * Math.max(0.82, Math.min(1.38, spacingRatio)))
        );
        gridLabel = isFr
          ? `${isHdPro ? "Seyès HD Pro" : "Seyès"} (${seyesOpt.majorStepMm}mm / ${seyesOpt.subStepMm}mm) · ${wsSpec.recommendedLines} lignes`
          : `مسطرة السيري ${isHdPro ? "HD عالية الدقة" : "Seyès"} (${seyesOpt.majorStepMm}mm / فرعي ${seyesOpt.subStepMm}mm) · ${wsSpec.recommendedLines} أسطر`;
        break;
      }

      case "LINED_RULED":
        gridBackgroundStyle = {
          backgroundImage: `repeating-linear-gradient(to bottom, rgba(148, 163, 184, 0.42) 0px, rgba(148, 163, 184, 0.42) 1px, transparent 1px, transparent 26px)`,
          backgroundColor: "#ffffff",
        };
        gridLabel = isFr
          ? `Ligné 8mm · ${wsSpec.recommendedLines} lignes calibrées`
          : `مسطر 8mm · ${wsSpec.recommendedLines} أسطر معايرة للإجابة الكاملة`;
        break;

      case "MILLIMETER_GRID":
        gridBackgroundStyle = {
          backgroundImage: `
            repeating-linear-gradient(to right, rgba(234, 88, 12, 0.28) 0px, rgba(234, 88, 12, 0.28) 1px, transparent 1px, transparent 20px),
            repeating-linear-gradient(to bottom, rgba(234, 88, 12, 0.28) 0px, rgba(234, 88, 12, 0.28) 1px, transparent 1px, transparent 20px),
            repeating-linear-gradient(to right, rgba(234, 88, 12, 0.1) 0px, rgba(234, 88, 12, 0.1) 1px, transparent 1px, transparent 4px),
            repeating-linear-gradient(to bottom, rgba(234, 88, 12, 0.1) 0px, rgba(234, 88, 12, 0.1) 1px, transparent 1px, transparent 4px)
          `,
          backgroundColor: "#fffdf9",
        };
        gridLabel = isFr
          ? `Papier millimétré · ${wsSpec.recommendedLines} lignes + Tracé`
          : `ورق ميليمتري · ${wsSpec.recommendedLines} أسطر + إنشاء هندسي`;
        break;

      case "DOTTED_BOX":
        gridBackgroundStyle = {
          backgroundImage: `radial-gradient(rgba(100, 116, 139, 0.35) 1.2px, transparent 1.2px)`,
          backgroundSize: "16px 16px",
          backgroundColor: "#ffffff",
        };
        gridLabel = isFr
          ? `Grille pointée 5mm · ${wsSpec.recommendedLines} lignes`
          : `شبكة نقطية 5mm · ${wsSpec.recommendedLines} أسطر`;
        break;

      case "PLAIN_BOX":
      default:
        gridBackgroundStyle = {
          backgroundColor: "#ffffff",
        };
        gridLabel = isFr
          ? `Cadre blanc · ${wsSpec.recommendedLines} lignes`
          : `إطار أبيض · ${wsSpec.recommendedLines} أسطر`;
        break;
    }

    const isLtr = isFr || isMission;
    const activeSteps = isLtr ? wsSpec.methodStepsFr : wsSpec.methodStepsAr;

    return (
      <div className="mt-2.5 mb-3 w-full select-none avoid-break">
        <div className="rounded-xl border border-slate-300/95 overflow-hidden shadow-2xs flex bg-white">
          {/* عمود الهامش مع خط أحمر رسمي كلاسيكي لتقويم الأستاذ */}
          {showMargin && (
            <div
              className={`w-16 sm:w-20 shrink-0 bg-rose-50/30 flex flex-col justify-between p-1.5 text-[9px] font-bold text-rose-900/85 text-center ${
                isLtr ? "border-r-2 border-rose-400" : "border-l-2 border-rose-400 order-last"
              }`}
            >
              <div className="space-y-0.5">
                <span className="tracking-tight uppercase block font-extrabold">
                  {isFr ? "Marge" : "الهامش"}
                </span>
                <span className="inline-block px-1.5 py-0.2 rounded bg-rose-100/80 text-rose-900 font-mono text-[8px]">
                  {levelStr.includes("3") ? "N3" : levelStr.includes("2") ? "N2" : "N1"}
                </span>
              </div>

              <div className="border border-rose-300/90 rounded-md bg-white/90 p-1 text-[8.5px] leading-tight shadow-2xs space-y-1">
                <span className="block text-rose-950 font-black">
                  {isFr ? "Note" : "النقطة"}
                </span>
                <div className="h-4 border-b border-dotted border-rose-300" />
                {options?.points && (
                  <span className="block font-mono text-[8px] text-slate-600">
                    / {options.points}
                  </span>
                )}
              </div>

              <div className="space-y-0.5 text-[7.5px] text-rose-700/80 font-mono">
                <span className="block font-bold">
                  {wsSpec.recommendedLines} {isFr ? "lignes" : "أسطر"}
                </span>
                <span className="block text-[7px] text-slate-400">
                  ({wsSpec.heightCmLatex})
                </span>
              </div>
            </div>
          )}

          {/* حيز التحرير الرئيسي المعاير للإجابة الكاملة مع القوالب المنهجية المساعدة */}
          <div
            className="flex-1 relative flex flex-col justify-between p-2.5"
            style={{
              minHeight: `${baseHeight}px`,
              ...gridBackgroundStyle,
            }}
          >
            {/* الشريط المنهجي العلوي لتوجيه التلميذ نحو الإجابة الكاملة */}
            <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-200/80 bg-white/85 backdrop-blur-xs px-2 py-1 rounded-md text-[9px] text-slate-600">
              <div className="flex items-center gap-1.5 font-bold text-indigo-950">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                <span>
                  {customPrompt || (isLtr ? wsSpec.taskBadgeFr : wsSpec.taskBadgeAr)}
                </span>
                {wsSpec.subQuestionsCount > 1 && (
                  <span className="font-mono text-[8px] bg-indigo-50 text-indigo-800 px-1.5 py-0.2 rounded border border-indigo-200">
                    {wsSpec.subQuestionsCount}{" "}
                    {isLtr ? "sous-parties détectées" : "شطور فرعية"}
                  </span>
                )}
              </div>

              {/* أزرار تعديل عدد الأسطر يدوياً لكل سؤال (تظهر على الشاشة فقط) */}
              <div className="no-print flex items-center gap-1 font-mono text-[8.5px]">
                <button
                  type="button"
                  onClick={() =>
                    setCustomWorkspaceLineDeltas((prev) => ({
                      ...prev,
                      [wsId]: (prev[wsId] || 0) - 2,
                    }))
                  }
                  className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 cursor-pointer transition"
                  title={isFr ? "Réduire l'espace (-2 lignes)" : "تقليص الفراغ بسطرين (-2)"}
                >
                  -2 {isFr ? "lig." : "أسطر"}
                </button>
                <span className="px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-900 font-bold border border-indigo-200">
                  {wsSpec.recommendedLines} {isFr ? "lignes" : "أسطر"}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setCustomWorkspaceLineDeltas((prev) => ({
                      ...prev,
                      [wsId]: (prev[wsId] || 0) + 2,
                    }))
                  }
                  className="px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 cursor-pointer transition"
                  title={isFr ? "Agrandir l'espace (+2 lignes)" : "توسيع الفراغ بسطرين (+2)"}
                >
                  +2 {isFr ? "lig." : "أسطر"}
                </button>
              </div>
            </div>

            {/* خطوات التحرير الكامل الاسترشادية */}
            <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-3 gap-1 text-[8.5px] text-slate-500/90 font-medium px-1">
              {activeSteps.map((step, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-white/75 border border-dashed border-slate-300/80 rounded px-1.5 py-0.5 truncate"
                >
                  {step}
                </div>
              ))}
            </div>

            {/* قوالب بيداغوجية مدمجة حسب طبيعة السؤال (البرهان بالترجع / جدول التغيرات / إنشاء المنحنى) */}
            {wsSpec.taskType === "RECURRENCE_PROOF" && (
              <div className="my-2 space-y-2 px-1.5 text-[9.5px] text-slate-600/90 font-semibold">
                <div className="border-b border-dotted border-slate-300 pb-4">
                  • {isLtr ? "Étape 1 (Initialisation) :" : "المرحلة 1 (التحقق الأساسي من أجل الحد الأول) :"}
                </div>
                <div className="border-b border-dotted border-slate-300 pb-10">
                  • {isLtr ? "Étape 2 (Hérédité — Soit n fixé, supposons que... et montrons que...) :" : "المرحلة 2 (افتراض الترجع لـ n والبرهان على صحة الخاصية من أجل n + 1) :"}
                </div>
                <div className="border-b border-dotted border-slate-300 pb-3">
                  • {isLtr ? "Étape 3 (Conclusion d'après le principe de récurrence) :" : "المرحلة 3 (الاستنتاج النهائي حسب مبدأ الترجع) :"}
                </div>
              </div>
            )}

            {wsSpec.taskType === "VARIATION_TABLE" && (
              <div className="my-2 bg-white/95 border border-slate-400 rounded-lg overflow-hidden shadow-2xs">
                <div className="bg-slate-100/90 px-2 py-0.5 border-b border-slate-300 text-[8.5px] font-bold text-slate-700 flex justify-between">
                  <span>
                    {isLtr
                      ? "Cadre pré-tracée du Tableau de Signe & de Variations :"
                      : "إطار مهيأ لجدول الإشارة والتغيرات الكامل للدالة :"}
                  </span>
                  <span className="font-mono text-slate-500" dir="ltr">
                    x | f&apos;(x) | f(x)
                  </span>
                </div>
                <table className="w-full border-collapse text-[9.5px] font-mono" dir="ltr">
                  <tbody>
                    <tr className="border-b border-slate-400 h-6 bg-slate-50/60">
                      <td className="border-r border-slate-400 w-20 text-center font-bold text-slate-800">
                        x
                      </td>
                      <td className="px-3 text-slate-400 flex items-center justify-between h-6">
                        <span>-∞</span>
                        <span>................</span>
                        <span>+∞</span>
                      </td>
                    </tr>
                    <tr className="border-b border-slate-400 h-7">
                      <td className="border-r border-slate-400 w-20 text-center font-bold text-slate-800">
                        Signe f&apos;(x)
                      </td>
                      <td className="px-3 text-center text-slate-300">
                        | &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 0 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; |
                      </td>
                    </tr>
                    <tr className="h-16">
                      <td className="border-r border-slate-400 w-20 text-center font-bold text-slate-800">
                        Variations de f(x)
                      </td>
                      <td className="px-3 text-slate-300 text-center align-middle text-[8.5px]">
                        {isLtr
                          ? "(Flèches de croissance/décroissance, limites aux bornes et extremums)"
                          : "(أسهم الرتابة والتزايد/التناقص مع النهايات عند المحدات والمطارف)"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {wsSpec.taskType === "CURVE_GRAPH" && (
              <div className="my-2 flex flex-col sm:flex-row items-stretch gap-2.5">
                <div className="flex-1 border border-dashed border-slate-300 rounded-lg p-2 bg-white/60 flex flex-col justify-between text-[9px] text-slate-500">
                  <span className="font-bold text-slate-700">
                    {isLtr
                      ? "Éléments géométriques préparatoires au tracé :"
                      : "العناصر الهندسية الممهدة لإنشاء المنحنى :"}
                  </span>
                  <div className="space-y-2 my-auto py-2">
                    <div className="border-b border-dotted border-slate-300 pb-1">
                      • {isLtr ? "Asymptotes / Branches infinies :" : "المقاربات والفروع اللانهائية :"}
                    </div>
                    <div className="border-b border-dotted border-slate-300 pb-1">
                      • {isLtr ? "Tangentes horizontales / obliques :" : "المماسات الأفقية والمائلة :"}
                    </div>
                    <div className="border-b border-dotted border-slate-300 pb-1">
                      • {isLtr ? "Points particuliers & intersections :" : "نقط التقاطع مع المحورين والانعطاف :"}
                    </div>
                  </div>
                </div>

                {/* معلم متعامد ممنظم (O, i, j) مرسوم بدقة شعاعية لإنشاء المنحنى */}
                <div className="w-full sm:w-64 h-44 bg-white border border-slate-400 rounded-lg p-1.5 flex flex-col items-center justify-center relative shrink-0 shadow-2xs">
                  <span
                    className="absolute top-1 left-2 text-[8px] font-mono font-bold text-slate-600 bg-white/90 px-1 rounded"
                    dir="ltr"
                  >
                    Repère orthonormé (O, i⃗, j⃗)
                  </span>
                  <svg
                    viewBox="-110 -75 220 150"
                    className="w-full h-full overflow-visible"
                  >
                    <defs>
                      <pattern
                        id={`grid_${wsId.replace(/[^a-zA-Z0-9]/g, "")}`}
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 20 0 L 0 0 0 20"
                          fill="none"
                          stroke="#e2e8f0"
                          strokeWidth="0.7"
                        />
                      </pattern>
                    </defs>
                    <rect
                      x="-100"
                      y="-65"
                      width="200"
                      height="130"
                      fill={`url(#grid_${wsId.replace(/[^a-zA-Z0-9]/g, "")})`}
                    />
                    {/* المحور الأفقي Ox */}
                    <line
                      x1="-100"
                      y1="0"
                      x2="102"
                      y2="0"
                      stroke="#334155"
                      strokeWidth="1.2"
                    />
                    <polygon points="105,0 99,-3 99,3" fill="#334155" />
                    <text x="96" y="11" fontSize="8" fontWeight="bold" fill="#0f172a">
                      x
                    </text>
                    {/* المحور العمودي Oy */}
                    <line
                      x1="0"
                      y1="65"
                      x2="0"
                      y2="-65"
                      stroke="#334155"
                      strokeWidth="1.2"
                    />
                    <polygon points="0,-68 -3,-62 3,-62" fill="#334155" />
                    <text x="5" y="-58" fontSize="8" fontWeight="bold" fill="#0f172a">
                      y
                    </text>
                    {/* المتجهتان الواحديتان i و j وأصل المعلم O */}
                    <line
                      x1="0"
                      y1="0"
                      x2="20"
                      y2="0"
                      stroke="#4f46e5"
                      strokeWidth="1.8"
                    />
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="-20"
                      stroke="#4f46e5"
                      strokeWidth="1.8"
                    />
                    <text x="-9" y="10" fontSize="7.5" fontWeight="bold" fill="#1e293b">
                      O
                    </text>
                    <text x="9" y="10" fontSize="7.5" fontWeight="bold" fill="#4f46e5">
                      i⃗
                    </text>
                    <text x="-10" y="-8" fontSize="7.5" fontWeight="bold" fill="#4f46e5">
                      j⃗
                    </text>
                  </svg>
                </div>
              </div>
            )}

            {/* مساحة التسطير الفارغة الإضافية لضمان استيعاب التحرير الكامل للتلميذ */}
            <div className="flex-1 min-h-[64px]" />

            {/* شريط تأطير النتيجة النهائية وشارة التسطير في الأسفل */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-dashed border-slate-300/80">
              <div className="border border-indigo-300/90 bg-white/90 rounded-md px-2.5 py-1 text-[9px] font-bold text-indigo-950 min-w-[210px] sm:min-w-[260px] flex items-center justify-between">
                <span>
                  {isLtr
                    ? "Conclusion / Résultat final encadré :"
                    : "تأطير النتيجة النهائية والاستنتاج :"}
                </span>
                <span className="text-slate-300 font-mono">........................</span>
              </div>

              <div className="no-print text-[8px] font-mono text-slate-400/90 bg-white/80 px-1.5 py-0.5 rounded border border-slate-200 pointer-events-none">
                {gridLabel}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full space-y-3">
      {/* شريط الورقة المختصر الهادئ في الوضع اليومي السلس (Essential Mode) */}
      {!readingModeConfig.enabled && !showAdvancedTools && (
        <div className="no-print bg-white/95 backdrop-blur-sm border border-slate-200/90 rounded-2xl px-3 py-2 shadow-2xs flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-1.5">
            {onOpenPrintLayoutTemplatesModal && (
              <button
                type="button"
                onClick={onOpenPrintLayoutTemplatesModal}
                className="h-8 px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition flex items-center gap-1.5 cursor-pointer"
                title={toolbarFr ? "Bibliothèque de gabarits de mise en page (12 modèles)" : "مكتبة قوالب الطباعة (12 قالباً)"}
              >
                <LayoutTemplate className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span>{toolbarFr ? activePrintTemplate.shortBadgeFr : activePrintTemplate.shortBadgeAr}</span>
              </button>
            )}

            {onChangePrintLayoutTemplate && activeModule === "DS_142_08" && (
              <button
                type="button"
                onClick={() => {
                  const cycle: PrintLayoutTemplateId[] = [
                    "KOUZIBER_PURPLE_MODERN_AB",
                    "KOUZIBER_SARITH20_CIRCUIT",
                    "KOUZIBER_ARABESQUE_RIBBON",
                    "STANDARD_ACADEMIC",
                  ];
                  const curIdx = cycle.indexOf(printLayoutTemplateId);
                  onChangePrintLayoutTemplate(cycle[(curIdx + 1) % cycle.length]);
                }}
                className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                  isKouziberThemeActive
                    ? "bg-teal-700 text-white border-teal-700 hover:bg-teal-800"
                    : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                }`}
                title="التبديل السريع بين قوالب الأستاذ قزيبر إبراهيم الثلاثة للفروض المحروسة"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isKouziberThemeActive
                    ? toolbarFr
                      ? "Style KOUZIBER Actif"
                      : "قالب قزيبر مفعّل"
                    : toolbarFr
                    ? "Style KOUZIBER (1p A/B)"
                    : "قالب قزيبر الأصيل"}
                </span>
              </button>
            )}

            {onChangePrintLayoutTemplate &&
              (activeModule === "FICHE_OP2007" ||
                (activeModule === "DM_SERIE" && !isDM)) && (
                <button
                  type="button"
                  onClick={() => {
                    const cycle: PrintLayoutTemplateId[] = [
                      "KOUZIBER_COURS_STY",
                      "KOUZIBER_FICHE_CHAPITRE_RIBBON",
                      "STANDARD_ACADEMIC",
                    ];
                    const curIdx = cycle.indexOf(printLayoutTemplateId);
                    onChangePrintLayoutTemplate(cycle[(curIdx + 1) % cycle.length]);
                  }}
                  className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                    isKouziberCoursSeriesActive
                      ? "bg-teal-700 text-white border-teal-700 hover:bg-teal-800"
                      : "bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {printLayoutTemplateId === "KOUZIBER_COURS_STY"
                      ? "قالب cours.sty"
                      : printLayoutTemplateId === "KOUZIBER_FICHE_CHAPITRE_RIBBON"
                      ? "قالب Fiche Chapitre"
                      : "قالب قزيبر للدرس/السلسلة"}
                  </span>
                </button>
              )}

            {activeModule === "DS_142_08" && (
              <button
                type="button"
                onClick={() =>
                  setStudentCoordinateGridOverride(!showStudentCoordinateGrid)
                }
                className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                  showStudentCoordinateGrid
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>{toolbarFr ? "Repère (O,i,j)" : "شبكة المعلم"}</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {activeModule === "DS_142_08" && (
              <button
                type="button"
                onClick={handleTriggerKouziberVectorPrint}
                className="h-8 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                title="طباعة أو حفظ PDF متجهي فائق الحدة 1200 DPI"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>{toolbarFr ? "PDF Vectoriel 1200 DPI" : "طباعة متجهية 1200 DPI"}</span>
              </button>
            )}

            {(activeModule === "FICHE_OP2007" ||
              (activeModule === "DM_SERIE" && !isDM)) && (
              <button
                type="button"
                onClick={() => {
                  const targetLes =
                    activeModule === "FICHE_OP2007"
                      ? ficheLesson
                      : baseDsLessons[0] || ficheLesson;
                  const ficheObj = generateFullMoroccanPedagogicalFiche(targetLes, track);
                  const chapObj = resolveAuthenticCourseAndSeriesChapter(
                    targetLes,
                    ficheObj,
                    serieExerciseCount,
                    examModel === "B" ? "B" : "A"
                  );
                  const activeTheme: KouziberCoursSeriesThemeId =
                    isKouziberCoursSeriesTemplate(printLayoutTemplateId)
                      ? printLayoutTemplateId
                      : "KOUZIBER_COURS_STY";
                  const scope: KouziberCoursSeriesScope =
                    activeModule === "FICHE_OP2007"
                      ? includeSeriesWithCours
                        ? "COURS_ET_SERIE"
                        : "COURS_SEUL"
                      : "SERIE_SEULE";
                  triggerKouziberCoursSeriesVectorPrint({
                    themeId: activeTheme,
                    scope,
                    chapter: chapObj,
                    school,
                    direction,
                    academy,
                    prof,
                    trackLabel: isFr ? track.labelFr : track.labelAr,
                    year,
                    isAr: !isFr,
                    isPureFr: isFr,
                    includeDetailedSolutions: includeDetailedSolutions || showAnswerKey,
                    targetSeriesCount:
                      activeModule === "DM_SERIE" ? serieExerciseCount : undefined,
                  });
                }}
                className="h-8 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>{toolbarFr ? "PDF Vectoriel 1200 DPI" : "طباعة متجهية 1200 DPI"}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* شريط تجويد المعاينة الحية وحزم LaTeX الاحترافية + مختبر WolframAlpha (يُخفى تلقائياً في وضع القراءة وفي الوضع السلس) */}
      {!readingModeConfig.enabled && showAdvancedTools && (
      <div className="no-print bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl p-3 shadow-xs space-y-2.5">
        {/* شريط التبديل الفوري بين نماذج عرض الوثيقة والضبط التلقائي للهوامش (نموذج الفرض المحروس مقابل نموذج سلسلة التمارين وغيرها) */}
        <div className="bg-gradient-to-l from-indigo-50/90 via-slate-50 to-emerald-50/70 border border-indigo-200/80 rounded-xl p-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-950 text-amber-300 shadow-2xs">
                <Layers className="w-3.5 h-3.5" />
              </span>
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11.5px] font-black text-slate-900">
                    نماذج العرض والضبط التلقائي للهوامش (A4):
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-indigo-950 text-amber-300 font-mono text-[10px] font-bold">
                    {toolbarFr ? activeMarginModelSpec.shortBadgeFr : activeMarginModelSpec.shortBadgeAr}
                  </span>
                  {effectiveMarginOverride ? (
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[9.5px] font-extrabold">
                      تخصيص يدوي مفعّل
                    </span>
                  ) : (
                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300 text-[9.5px] font-extrabold">
                      مقترن تلقائياً بالوثيقة
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-slate-600 font-medium mt-0.5">
                  {toolbarFr ? activeMarginModelSpec.descriptionFr : activeMarginModelSpec.descriptionAr}
                </p>
              </div>
            </div>

            {/* مؤشرات القياس الحي للهوامش والمساحة الصافية للطباعة */}
            <div className="flex flex-wrap items-center gap-1.5">
              <div
                className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[10px] font-mono font-bold text-slate-700 flex items-center gap-1.5 shadow-2xs"
                title="المساحة الصافية للطباعة داخل ورقة A4 ونسبة استغلال الورقة"
              >
                <span className="text-indigo-700 font-extrabold">
                  المساحة الصافية: {safePrintWidthMm}×{safePrintHeightMm}mm
                </span>
                <span className="text-slate-300">|</span>
                <span className="text-emerald-700 font-extrabold">
                  استغلال A4: {printableAreaUtilizationPct}%
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowMarginGuides((v) => !v)}
                className={`px-2 py-1 rounded-lg text-[10px] font-extrabold border transition-all cursor-pointer flex items-center gap-1 ${
                  showMarginGuides
                    ? "bg-cyan-900 text-cyan-100 border-cyan-800 shadow-2xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-cyan-50 hover:border-cyan-300"
                }`}
                title="إظهار أو إخفاء خطوط حدود الهوامش الحية بالـ mm فوق الورقة"
              >
                <Compass className="w-3 h-3 text-cyan-500" />
                <span>معاينة حدود الهوامش</span>
              </button>

              <button
                type="button"
                onClick={() => setShowCustomMarginSliders((v) => !v)}
                className={`px-2 py-1 rounded-lg text-[10px] font-extrabold border transition-all cursor-pointer flex items-center gap-1 ${
                  showCustomMarginSliders
                    ? "bg-indigo-900 text-amber-200 border-indigo-800 shadow-2xs"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-indigo-50 hover:border-indigo-300"
                }`}
                title="ضبط يدوي دقيق للهوامش بالمليمتر (mm)"
              >
                <span>ضبط دقيق (mm)</span>
              </button>
            </div>
          </div>

          {/* أزرار التبديل السريع بين النماذج (نموذج الفرض المحروس مقابل نموذج سلسلة التمارين وبقية النماذج) */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-indigo-100/80">
            <div className="flex flex-wrap items-center gap-1.5">
              {DOC_VIEW_MARGIN_MODELS.map((model) => {
                const isSelected = activeMarginModelSpec.id === model.id;
                const isPrimaryPair =
                  model.id === "DS_EXAM_OFFICIAL" || model.id === "SERIE_TD_COMPACT";
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => handleSelectDocumentViewModel(model)}
                    title={toolbarFr ? model.descriptionFr : model.descriptionAr}
                    className={`px-2.5 py-1.5 rounded-xl text-[11px] font-extrabold border transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? model.id === "SERIE_TD_COMPACT"
                          ? "bg-emerald-900 text-amber-200 border-emerald-800 shadow-xs ring-2 ring-emerald-400/60"
                          : "bg-indigo-950 text-amber-300 border-indigo-900 shadow-xs ring-2 ring-indigo-400/60"
                        : isPrimaryPair
                        ? "bg-white text-slate-800 border-indigo-200 hover:border-indigo-400 hover:bg-indigo-50/60 shadow-2xs"
                        : "bg-white/80 text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-white"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isSelected
                          ? "bg-amber-300"
                          : model.id === "DS_EXAM_OFFICIAL"
                          ? "bg-indigo-600"
                          : model.id === "SERIE_TD_COMPACT"
                          ? "bg-emerald-600"
                          : model.id === "DEVOIR_MAISON_BALANCED"
                          ? "bg-amber-500"
                          : model.id === "DIAGNOSTIC_TEST"
                          ? "bg-cyan-600"
                          : "bg-violet-600"
                      }`}
                    />
                    <span>{toolbarFr ? model.labelFr : model.labelAr}</span>
                    <span
                      className={`font-mono text-[9.5px] px-1.5 py-0.2 rounded ${
                        isSelected
                          ? "bg-black/25 text-amber-100"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {model.topMm}×{model.xMm}mm
                    </span>
                  </button>
                );
              })}
            </div>

            {/* خيار ربط التبديل بنوع الوثيقة أو تطبيق الهوامش فقط */}
            <div className="flex items-center gap-2">
              {onSwitchDocumentViewModel && (
                <label
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-700 bg-white/90 px-2.5 py-1 rounded-lg border border-slate-200 cursor-pointer select-none"
                  title="عند التفعيل، يؤدي النقر على النموذج إلى تبديل نوع الوثيقة ومحتواها مع ضبط الهوامش تلقائياً. وعند الإلغاء، يتم تطبيق هوامش النموذج فقط على الوثيقة الحالية."
                >
                  <input
                    type="checkbox"
                    checked={syncDocTypeOnModelClick}
                    onChange={(e) => setSyncDocTypeOnModelClick(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                  />
                  <span>تبديل نوع الوثيقة والهوامش معاً</span>
                </label>
              )}

              {effectiveMarginOverride && (
                <button
                  type="button"
                  onClick={() => updateMarginOverride(null)}
                  className="px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-[10px] font-extrabold cursor-pointer transition-colors"
                  title="إعادة الضبط إلى الهوامش التلقائية المقترنة بنوع الوثيقة الحالي"
                >
                  استعادة الضبط التلقائي
                </button>
              )}
            </div>
          </div>

          {/* لوحة أشرطة التمرير للضبط اليدوي الدقيق للهوامش بالمليمتر (mm) */}
          {showCustomMarginSliders && (
            <div className="pt-2 border-t border-indigo-200/70 grid grid-cols-1 md:grid-cols-4 gap-2.5 items-center bg-white/90 rounded-xl p-2.5">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-700">
                  <span>الهامش العلوي (Top):</span>
                  <span className="font-mono text-indigo-700">
                    {activeMarginModelSpec.topMm} mm (
                    {(activeMarginModelSpec.topMm / 10).toFixed(1)} cm)
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={activeMarginModelSpec.topMm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    updateMarginOverride({
                      topMm: val,
                      bottomMm: activeMarginModelSpec.bottomMm,
                      xMm: activeMarginModelSpec.xMm,
                      modelId: activeMarginModelSpec.id,
                    });
                  }}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-700">
                  <span>الهامش السفلي (Bottom):</span>
                  <span className="font-mono text-indigo-700">
                    {activeMarginModelSpec.bottomMm} mm (
                    {(activeMarginModelSpec.bottomMm / 10).toFixed(1)} cm)
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={activeMarginModelSpec.bottomMm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    updateMarginOverride({
                      topMm: activeMarginModelSpec.topMm,
                      bottomMm: val,
                      xMm: activeMarginModelSpec.xMm,
                      modelId: activeMarginModelSpec.id,
                    });
                  }}
                  className="w-full accent-indigo-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-700">
                  <span>الهامش الجانبي (Left/Right):</span>
                  <span className="font-mono text-emerald-700">
                    {activeMarginModelSpec.xMm} mm (
                    {(activeMarginModelSpec.xMm / 10).toFixed(1)} cm)
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={25}
                  step={1}
                  value={activeMarginModelSpec.xMm}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    updateMarginOverride({
                      topMm: activeMarginModelSpec.topMm,
                      bottomMm: activeMarginModelSpec.bottomMm,
                      xMm: val,
                      modelId: activeMarginModelSpec.id,
                    });
                  }}
                  className="w-full accent-emerald-600 cursor-pointer h-1.5 bg-slate-200 rounded-lg"
                />
              </div>

              <div className="bg-slate-900 text-slate-100 rounded-lg p-2 font-mono text-[9.5px] leading-relaxed">
                <div className="text-amber-300 font-bold mb-0.5">
                  LaTeX Sync:
                </div>
                <div className="truncate">
                  \geometry&#123;top={(activeMarginModelSpec.topMm / 10).toFixed(1)}cm,
                  bottom={(activeMarginModelSpec.bottomMm / 10).toFixed(1)}cm, x=
                  {(activeMarginModelSpec.xMm / 10).toFixed(1)}cm&#125;
                </div>
              </div>
            </div>
          )}

          {/* شريط الفحص والضبط التلقائي لتخطيط A4 ومنع تجاوز الصفحات + رمز QR في تذييل PDF */}
          <div className="mt-2 pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-extrabold border ${
                  a4LayoutReport.hasTrailingOrphanOverflow || a4LayoutReport.hasHorizontalOverflow
                    ? "bg-amber-50 text-amber-900 border-amber-300"
                    : "bg-emerald-50 text-emerald-900 border-emerald-200"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    a4LayoutReport.hasTrailingOrphanOverflow || a4LayoutReport.hasHorizontalOverflow
                      ? "bg-amber-500 animate-pulse"
                      : "bg-emerald-500"
                  }`}
                />
                <span>
                  {a4LayoutReport.hasTrailingOrphanOverflow
                    ? `تنبيه تجاوز A4: صفحة ${a4LayoutReport.rawPageCount} ممتلئة بـ ${a4LayoutReport.lastPageFillPercentBefore}% فقط`
                    : a4LayoutReport.hasHorizontalOverflow
                    ? `تنبيه عرض A4: تجاوز أفقي بمقدار ${a4LayoutReport.horizontalOverflowPx}px`
                    : `تخطيط A4 متوازن للطباعة (${a4LayoutReport.rawPageCount} ص · امتلاء ${a4LayoutReport.lastPageFillPercentBefore}%)`}
                </span>
              </span>

              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 font-mono text-[10px]">
                هوامش PDF التلقائية: {a4LayoutReport.recommendedMarginMm}mm
              </span>

              {autoFitCompactionScale < 1 && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 font-bold text-[10px]">
                  ضغط ذكي نشط: {Math.round(autoFitCompactionScale * 100)}%
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleApplyAutoA4LayoutFit}
                className="px-2.5 py-1 rounded-lg text-[10.5px] font-black bg-indigo-600 hover:bg-indigo-500 text-white shadow-2xs transition-all cursor-pointer flex items-center gap-1"
                title="ضبط الهوامش والمسافات تلقائياً لمنع تجاوز الصفحات وتأمين هوامش طباعة A4 مثالية"
              >
                <Sparkles className="w-3 h-3" />
                <span>ضبط تلقائي لصفحات A4</span>
              </button>

              {autoFitCompactionScale < 1 && (
                <button
                  type="button"
                  onClick={() => setAutoFitCompactionScale(1)}
                  className="px-2 py-1 rounded-lg text-[10px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 cursor-pointer"
                >
                  إلغاء الضغط
                </button>
              )}

              <button
                type="button"
                onClick={handleToggleInteractiveQr}
                className={`px-2.5 py-1 rounded-lg text-[10.5px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                  effectiveIncludeInteractiveQr
                    ? "bg-emerald-900 text-emerald-100 border-emerald-800"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
                title="تضمين رمز QR للاختبار التفاعلي تلقائياً في تذييل كل صفحة عند تصدير PDF"
              >
                <QrCode className="w-3 h-3" />
                <span>
                  {effectiveIncludeInteractiveQr
                    ? "QR تفاعلي بتذييل PDF: مفعّل"
                    : "QR تفاعلي بتذييل PDF: معطّل"}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* اختيار حزمة تنسيق LaTeX المباشرة */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-extrabold text-slate-700 flex items-center gap-1 px-1.5">
              <Code2 className="w-3.5 h-3.5 text-indigo-600" />
              حزمة تنسيق LaTeX:
            </span>
            {LATEX_PACKAGE_OPTIONS.map((pkg) => {
              const isActive = latexPackageTheme === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => onChangeLatexPackageTheme?.(pkg.id)}
                  title={toolbarFr ? pkg.descriptionFr : pkg.descriptionAr}
                  className={`px-2.5 py-1 rounded-xl font-mono text-[11px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                    isActive
                      ? "bg-indigo-950 text-amber-300 border-indigo-900 shadow-xs ring-1 ring-indigo-400"
                      : "bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40"
                  }`}
                >
                  <span>{pkg.badge}</span>
                </button>
              );
            })}
          </div>

          {/* اختيار خامة الورق ومسطرة الهوامش وفواصل الصفحات */}
          <div className="flex flex-wrap items-center gap-1.5">
            {/* خامة الورق */}
            <div className="flex items-center bg-slate-100 rounded-xl p-0.5 border border-slate-200">
              {PAPER_SURFACE_OPTIONS.map((surf) => (
                <button
                  key={surf.id}
                  type="button"
                  onClick={() => onChangePaperSurface?.(surf.id)}
                  className={`px-2 py-1 rounded-lg text-[10.5px] font-bold transition-colors cursor-pointer ${
                    paperSurface === surf.id
                      ? "bg-white text-indigo-950 shadow-2xs font-black"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                  title={toolbarFr ? surf.labelFr : surf.labelAr}
                >
                  {surf.id === "PLAIN_WHITE"
                    ? "أبيض A4"
                    : surf.id === "MILLIMETER_GRID"
                    ? "مليمتري"
                    : surf.id === "SEYES_FRENCH"
                    ? "دفتر Seyès"
                    : "عاجي"}
                </button>
              ))}
            </div>

            {/* زر تخطيط الطباعة الحي الموحد (Print Layout: Page Breaks & Margins by PDF Size Preset) */}
            <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={handleToggleUnifiedPrintLayout}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-black border flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  isPrintLayoutActive
                    ? "bg-teal-900 text-teal-100 border-teal-800 shadow-2xs"
                    : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
                }`}
                title="تخطيط الطباعة الحي (Print Layout): عرض فواصل الصفحات والهوامش الحية بالوقت الفعلي حسب مقاس PDF المختار (A4 / US Letter / Custom)"
              >
                <Ruler className={`w-3.5 h-3.5 shrink-0 ${isPrintLayoutActive ? "text-amber-300" : "text-teal-700"}`} />
                <span>تخطيط الطباعة</span>
                <span
                  className={`text-[9.5px] font-mono tabular-nums px-1.5 py-0.2 rounded ${
                    isPrintLayoutActive
                      ? "bg-teal-950 text-amber-300 border border-teal-700"
                      : "bg-slate-100 text-slate-700 border border-slate-200"
                  }`}
                >
                  {printPageSizePreset} · {a4LayoutReport.rawPageCount}p
                </span>
              </button>

              {onChangePrintPageSizePreset && (
                <div className="hidden sm:flex items-center gap-0.5 px-1">
                  {(
                    [
                      { id: "A4" as PrintPageSizePreset, label: "A4" },
                      { id: "LETTER" as PrintPageSizePreset, label: "Letter" },
                      { id: "CUSTOM" as PrintPageSizePreset, label: "Custom" },
                    ] as const
                  ).map((presetBtn) => {
                    const active = printPageSizePreset === presetBtn.id;
                    return (
                      <button
                        key={presetBtn.id}
                        type="button"
                        onClick={() => onChangePrintPageSizePreset(presetBtn.id)}
                        className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] font-bold transition cursor-pointer ${
                          active
                            ? "bg-slate-900 text-white shadow-2xs"
                            : "text-slate-600 hover:bg-slate-200/70"
                        }`}
                        title={`ضبط مقاس PDF على ${presetBtn.label} وتحديث الهوامش وفواصل الصفحات فوراً`}
                      >
                        {presetBtn.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* مسطرة الهوامش الفردية */}
            <button
              type="button"
              onClick={() => setShowMarginGuides(!showMarginGuides)}
              className={`px-2 py-1 rounded-xl text-[10.5px] font-bold border flex items-center gap-1 transition-colors cursor-pointer ${
                effectiveShowMarginGuides
                  ? "bg-cyan-900 text-cyan-100 border-cyan-800"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
              title={`إظهار مسطرة الهوامش المليمترية لمقاس ${printPageSizePreset} (${printMediaMetrics.widthMm}×${printMediaMetrics.heightMm}mm)`}
            >
              <Ruler className="w-3 h-3" />
              <span>هوامش {printPageSizePreset}</span>
            </button>

            {/* فواصل الصفحات الحية */}
            <button
              type="button"
              onClick={handleToggleA4Breaks}
              className={`px-2 py-1 rounded-xl text-[10.5px] font-bold border flex items-center gap-1 transition-colors cursor-pointer ${
                effectiveShowA4Breaks
                  ? "bg-cyan-900 text-cyan-200 border-cyan-800 shadow-xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
              title={`إظهار فواصل الصفحات الحية لمقاس ${printPageSizePreset} لمعرفة حدود كل صفحة وتفادي تقطيع التمارين والجداول`}
            >
              <Layers className="w-3 h-3 text-cyan-600" />
              <span>فواصل {printPageSizePreset}</span>
            </button>

            {/* الطباعة الاقتصادية 2-في-1 */}
            <button
              type="button"
              onClick={handleToggleEconomicMode}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border flex items-center gap-1 transition-colors cursor-pointer ${
                effectiveEconomicMode
                  ? "bg-emerald-900 text-emerald-200 border-emerald-800 shadow-xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
              title="الطباعة الاقتصادية 2-في-1 (صفحتين A5 في ورقة A4 واحدة بالعرض) لخفض مصاريف السحب بنسبة 50%"
            >
              <span className="font-mono text-xs font-black">2-Up</span>
              <span>طباعة 2-في-1</span>
            </button>

            {/* مكتبة منحنيات الباكالوريا */}
            {onAddFigure && (
              <button
                type="button"
                onClick={() => setShowBacCurvesLibrary((v) => !v)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-black shadow-2xs flex items-center gap-1.5 transition-all cursor-pointer border ${
                  showBacCurvesLibrary
                    ? "bg-amber-600 text-white border-amber-500"
                    : "bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300"
                }`}
                title="مكتبة منحنيات الباكالوريا الجاهزة بدقة Vector SVG و TikZ (ln, exp, المتتاليات، الأعداد العقدية)"
              >
                <ImageIcon className="w-3.5 h-3.5 text-amber-700" />
                <span>منحنيات الباكالوريا</span>
              </button>
            )}

            {/* زر إظهار/إخفاء رمز QR للنسخة التفاعلية أسفل الوثيقة */}
            <button
              type="button"
              onClick={handleToggleInteractiveQr}
              className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border flex items-center gap-1.5 transition-colors cursor-pointer ${
                effectiveIncludeInteractiveQr
                  ? "bg-indigo-900 text-amber-300 border-indigo-800 shadow-xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
              title="إدراج رمز الاستجابة السريعة (QR Code) للنسخة التفاعلية الرقمية للفرض في أسفل وثيقة PDF"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>رمز QR التفاعلي</span>
            </button>
          </div>
        </div>

        {/* محاكي الزمن الحقيقي لإنجاز الفرض (قاعدة 1 × 3 بين الأستاذ والتلميذ) */}
        {activeModule === "DS_142_08" && (
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-900 text-white text-[11px] border border-slate-700">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-black text-amber-300 flex items-center gap-1.5">
                <span>⏱️ محاكي زمن الإنجاز (قاعدة 1×3) :</span>
              </span>
              <span className="font-mono bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                زمن الأستاذ: <strong className="text-cyan-300">{examTimeBalance.teacherMinutes} د</strong>
              </span>
              <span className="font-mono bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                زمن المترشح المتوقع: <strong className="text-amber-300">{examTimeBalance.estimatedStudentMinutes} د</strong>
              </span>
              <span className="font-mono bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                الحصيص الرسمي: <strong className="text-white">{examTimeBalance.officialMinutes} د</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded-full font-extrabold text-[10.5px] ${
                  examTimeBalance.status === "OPTIMAL"
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : examTimeBalance.status === "DENSE"
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                    : examTimeBalance.status === "OVERLOAD"
                    ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                    : "bg-sky-500/20 text-sky-300 border border-sky-500/40"
                }`}
              >
                {examTimeBalance.status === "OPTIMAL"
                  ? "✓ توازن زمني مثالي"
                  : examTimeBalance.status === "DENSE"
                  ? "⚠️ فرض مكثف"
                  : examTimeBalance.status === "OVERLOAD"
                  ? "🚨 يتجاوز الحصيص الزمني"
                  : "ℹ️ فرض خفيف"}
              </span>
              <span className="text-[10.5px] text-slate-300 hidden xl:inline">
                {toolbarFr ? examTimeBalance.adviceFr : examTimeBalance.adviceAr}
              </span>
            </div>
          </div>
        )}

        {/* درج مكتبة المنحنيات الشعاعية الجاهزة للباكالوريا (Vector SVG + TikZ) */}
        {showBacCurvesLibrary && onAddFigure && (
          <div className="p-3 rounded-xl bg-amber-50/90 border-2 border-amber-300 space-y-2.5 text-xs">
            <div className="flex items-center justify-between border-b border-amber-200 pb-1.5">
              <div className="font-black text-amber-950 flex items-center gap-2">
                <span className="bg-amber-900 text-amber-200 font-mono text-[10px] px-2 py-0.5 rounded">
                  TIKZ / SVG VECTOR
                </span>
                <span>
                  مكتبة المنحنيات المرجعية المعتمدة في الباكالوريا المغربية والبعثة (إدراج فوري بضغطة واحدة مع كود TikZ):
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowBacCurvesLibrary(false)}
                className="text-amber-900 hover:text-rose-700 font-bold text-[11px] cursor-pointer"
              >
                إغلاق ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {BAC_CERTIFIED_CURVE_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  className="bg-white border border-amber-300 rounded-xl p-2.5 flex flex-col justify-between gap-2 shadow-2xs hover:border-indigo-500 transition"
                >
                  <div className="space-y-1.5">
                    <div className="h-24 w-full bg-slate-50 border border-slate-200 rounded-lg overflow-hidden flex items-center justify-center p-1">
                      <img
                        src={preset.svgDataUrl}
                        alt={preset.titleFr}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="font-extrabold text-[11px] text-slate-900">
                      {toolbarFr ? preset.titleFr : preset.titleAr}
                    </div>
                    <p className="text-[10px] text-slate-600 line-clamp-2">
                      {toolbarFr ? preset.captionFr : preset.captionAr}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onAddFigure({
                          id: `bac_svg_${preset.id}_${Date.now()}`,
                          titleAr: preset.titleAr,
                          titleFr: preset.titleFr,
                          caption: toolbarFr ? preset.captionFr : preset.captionAr,
                          dataUrl: preset.svgDataUrl,
                          widthPercent: 72,
                          alignment: "center",
                          exerciseId: "ex_0",
                          borderStyle: "academic",
                        });
                      }}
                      className="flex-1 py-1 px-2 rounded-lg bg-indigo-900 hover:bg-indigo-800 text-white font-extrabold text-[10.5px] transition cursor-pointer text-center"
                    >
                      + إدراج في التمرين 1
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onAddFigure({
                          id: `bac_svg_prob_${preset.id}_${Date.now()}`,
                          titleAr: preset.titleAr,
                          titleFr: preset.titleFr,
                          caption: toolbarFr ? preset.captionFr : preset.captionAr,
                          dataUrl: preset.svgDataUrl,
                          widthPercent: 75,
                          alignment: "center",
                          exerciseId: "ex_probleme_synthese",
                          borderStyle: "academic",
                        });
                      }}
                      className="py-1 px-2 rounded-lg bg-amber-700 hover:bg-amber-800 text-white font-extrabold text-[10.5px] transition cursor-pointer text-center"
                      title="إدراج المنحنى في المسألة التوليفية الشاملة"
                    >
                      + للمسألة
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* شريط تخصيص كراسة التلميذ والتسطير تحت الأسئلة */}
        {includeAnswerWorkspace && (
          <div className="flex flex-col gap-2 p-2.5 bg-purple-50/75 border border-purple-200/90 rounded-xl text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-extrabold text-purple-950 flex items-center gap-1">
                  <span>📝</span>
                  <span>تسطير كراسة التلميذ (Cahier / Devoir) :</span>
                </span>
                <div className="flex flex-wrap items-center gap-1">
                  {[
                    {
                      id: "SEYES_HD_PRO",
                      label: "مسطرة السيري عالية الدقة (Seyès HD Pro)",
                    },
                    {
                      id: "SEYES_FRENCH",
                      label: "كراسة فرنسية (Seyès تقليدي)",
                    },
                    { id: "LINED_RULED", label: "أسطر متوازية (Ligné)" },
                    { id: "MILLIMETER_GRID", label: "ورق ميليمتري (منحنيات)" },
                    { id: "DOTTED_BOX", label: "شبكة نقطية" },
                    { id: "PLAIN_BOX", label: "إطار أبيض" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() =>
                        onChangeStudentGridStyle?.(s.id as StudentGridStyle)
                      }
                      className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold transition cursor-pointer ${
                        studentGridStyle === s.id
                          ? "bg-purple-900 text-white shadow-2xs"
                          : "bg-white text-purple-900 border border-purple-200 hover:bg-purple-100/60"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
              <span className="text-[10px] text-purple-700 font-medium">
                ارتفاع الأسطر يتكيف تلقائياً مع صعوبة السؤال (N1: 3 أسطر · N2: 6 أسطر · N3: 10 أسطر)
              </span>
            </div>

            {(studentGridStyle === "SEYES_HD_PRO" ||
              studentGridStyle === "SEYES_FRENCH") && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-purple-200/70">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-extrabold text-indigo-950 text-[11px]">
                    📏 تباعد أسطر السيري (Seyès) للكتابة العربية والفرنسية:
                  </span>
                  {SEYES_SPACING_OPTIONS.map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => onChangeSeyesSpacingPreset?.(sp.id)}
                      title={sp.descriptionAr}
                      className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold transition cursor-pointer ${
                        seyesSpacingPreset === sp.id
                          ? "bg-indigo-900 text-white shadow-2xs"
                          : "bg-white text-indigo-900 border border-indigo-200 hover:bg-indigo-50"
                      }`}
                    >
                      {sp.shortBadgeAr}
                    </button>
                  ))}
                </div>
                <span className="text-[10px] text-indigo-800 font-semibold">
                  {
                    SEYES_SPACING_OPTIONS.find(
                      (o) => o.id === seyesSpacingPreset
                    )?.descriptionAr
                  }
                </span>
              </div>
            )}
          </div>
        )}

        {/* سطر وصفي للحزمة المختارة وكود LaTeX المضمن */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80">
          <span className="text-slate-700 font-semibold">
            <strong className="text-indigo-950">
              {toolbarFr ? selectedLatexPkg.labelFr : selectedLatexPkg.labelAr}:
            </strong>{" "}
            {toolbarFr ? selectedLatexPkg.descriptionFr : selectedLatexPkg.descriptionAr}
          </span>
          <code
            dir="ltr"
            className="font-mono text-[10.5px] bg-indigo-950 text-cyan-300 px-2 py-0.5 rounded"
          >
            {selectedLatexPkg.packageCmd}
          </code>
        </div>

        {/* شريط تخصيص حزمة tcolorbox للمسائل الرياضية المعقدة (الألوان، التظليل، ونمط الإطار) */}
        {latexPackageTheme === "TCOLORBOX" && onChangeTcolorboxConfig && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 bg-indigo-50/50 border border-indigo-200/80 rounded-xl px-3 py-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-black text-indigo-950 flex items-center gap-1">
                <span>🎨 تخصيص tcolorbox للمسائل المعقدة:</span>
              </span>
              <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-slate-200">
                {TCOLORBOX_PALETTE_OPTIONS.map((pal) => {
                  const active = tcolorboxConfig.palette === pal.id;
                  return (
                    <button
                      key={pal.id}
                      type="button"
                      onClick={() =>
                        onChangeTcolorboxConfig({
                          ...tcolorboxConfig,
                          palette: pal.id,
                        })
                      }
                      title={toolbarFr ? pal.labelFr : pal.labelAr}
                      className={`px-2 py-0.5 rounded text-[10.5px] font-bold transition flex items-center gap-1 cursor-pointer ${
                        active
                          ? "bg-slate-900 text-white shadow-2xs"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full inline-block border border-white/50 shrink-0"
                        style={{ backgroundColor: pal.swatchHex }}
                      />
                      <span className="hidden md:inline">
                        {pal.labelAr.split(" (")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 bg-white px-2 py-0.5 rounded-lg border border-slate-200">
                <span className="text-[10px] font-bold text-slate-600">التظليل (colback):</span>
                {TCOLORBOX_SHADING_OPTIONS.map((sh) => {
                  const active = tcolorboxConfig.shading === sh.id;
                  return (
                    <button
                      key={sh.id}
                      type="button"
                      onClick={() =>
                        onChangeTcolorboxConfig({
                          ...tcolorboxConfig,
                          shading: sh.id,
                        })
                      }
                      title={toolbarFr ? sh.labelFr : sh.labelAr}
                      className={`px-1.5 py-0.5 rounded font-mono text-[10px] font-bold transition cursor-pointer ${
                        active
                          ? "bg-indigo-900 text-amber-300"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {sh.percentLabel}
                    </button>
                  );
                })}
              </div>

              <select
                value={tcolorboxConfig.frameStyle}
                onChange={(e) =>
                  onChangeTcolorboxConfig({
                    ...tcolorboxConfig,
                    frameStyle: e.target.value as TcolorboxCustomConfig["frameStyle"],
                  })
                }
                className="border border-slate-300 rounded-lg px-2 py-1 text-[10.5px] bg-white font-bold text-slate-800"
              >
                {TCOLORBOX_FRAME_OPTIONS.map((fr) => (
                  <option key={fr.id} value={fr.id}>
                    {toolbarFr ? fr.labelFr : fr.labelAr}
                  </option>
                ))}
              </select>

              <label className="flex items-center gap-1 font-bold text-indigo-950 cursor-pointer">
                <input
                  type="checkbox"
                  checked={tcolorboxConfig.applyToComplexProblems}
                  onChange={(e) =>
                    onChangeTcolorboxConfig({
                      ...tcolorboxConfig,
                      applyToComplexProblems: e.target.checked,
                    })
                  }
                  className="rounded text-indigo-700 w-3.5 h-3.5 accent-indigo-700"
                />
                <span>تأطير المسألة التوليفية</span>
              </label>
            </div>
          </div>
        )}

        {/* شريط التدرج اللوني التلقائي للترويسات بناءً على تخصص الدرس (تحليل أزرق، هندسة أخضر، جبر عنبري، احتمالات بنفسجي) */}
        <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-1.5 font-extrabold text-slate-900 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={enableBranchColorGradient}
                onChange={(e) =>
                  onChangeEnableBranchColorGradient?.(e.target.checked)
                }
                className="rounded text-indigo-700 w-3.5 h-3.5 accent-indigo-700"
              />
              <span className="flex items-center gap-1">
                <span>🎨</span>
                <span>التدرج اللوني التلقائي للترويسات حسب تخصص الدرس :</span>
              </span>
            </label>

            {enableBranchColorGradient && (
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    {
                      mode: "AUTO_BY_LESSON" as BranchColorGradientMode,
                      label: "⚡ تلقائي حيوي (حسب كل درس)",
                      dotClass:
                        "bg-gradient-to-r from-blue-600 via-emerald-600 to-amber-500",
                    },
                    {
                      mode: "ANALYSIS_BLUE" as BranchColorGradientMode,
                      label: "∫ التحليل (أزرق)",
                      dotClass: "bg-blue-600",
                    },
                    {
                      mode: "GEOMETRY_GREEN" as BranchColorGradientMode,
                      label: "⌖ الهندسة (أخضر)",
                      dotClass: "bg-emerald-600",
                    },
                    {
                      mode: "ALGEBRA_AMBER" as BranchColorGradientMode,
                      label: "ℂ الجبر والعقدية (عنبري)",
                      dotClass: "bg-amber-600",
                    },
                    {
                      mode: "PROBABILITY_PURPLE" as BranchColorGradientMode,
                      label: "ℙ الاحتمالات (بنفسجي)",
                      dotClass: "bg-purple-600",
                    },
                  ] as const
                ).map((item) => {
                  const active = branchColorMode === item.mode;
                  return (
                    <button
                      key={item.mode}
                      type="button"
                      onClick={() => onChangeBranchColorMode?.(item.mode)}
                      className={`px-2 py-0.5 rounded-lg border text-[10.5px] font-bold transition flex items-center gap-1 cursor-pointer ${
                        active
                          ? "bg-slate-900 text-white border-slate-900 shadow-2xs"
                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full inline-block ${item.dotClass}`}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* معاينة حية لتخصصات الدروس المكتشفة في الورقة الحالية */}
          {enableBranchColorGradient && headerScopeLessons.length > 0 && (
            <div className="flex flex-wrap items-center gap-1">
              {headerScopeLessons.map((les, lIdx) => {
                const detected =
                  branchColorMode === "AUTO_BY_LESSON"
                    ? detectLessonBranchTheme(les)
                    : resolveBranchColorTheme(branchColorMode, [les]);
                if (!detected) return null;
                return (
                  <span
                    key={`${les.lessonFr}-${lIdx}`}
                    style={{
                      backgroundColor: detected.softBgHex,
                      color: detected.accentColorHex,
                      borderColor: detected.borderHex,
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-extrabold"
                    title={`${les.lessonAr} — ${detected.branchBadgeAr}`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: detected.accentColorHex }}
                    />
                    <span>
                      ت{lIdx + 1}: {toolbarFr ? detected.shortLabelFr : detected.shortLabelAr}
                    </span>
                  </span>
                );
              })}
            </div>
          )}
        </div>

        {/* شريط أدوات الورقة المتقدمة بأسلوب موحد وهادئ (بدون رموز عشوائية أو تعدد ألوان مشتت) */}
        <div className="pt-2.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleDualABSplit}
              className={`h-8 px-2.5 rounded-xl font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                effectiveShowDualABSplitView
                  ? "bg-slate-900 text-white border-slate-900"
                  : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
              }`}
              title="مقارنة فورية جنب-إلى-جنب بين النموذج A والنموذج B"
            >
              <Scale className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              <span>
                {effectiveShowDualABSplitView
                  ? "إخفاء مقارنة A | B"
                  : "مقارنة A | B"}
              </span>
            </button>

            {onOpenSevenStrategicProposals && (
              <>
                <button
                  type="button"
                  onClick={() => onOpenSevenStrategicProposals("CURVE_DESIGNER")}
                  className="h-8 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                  <span>مصمم المنحنيات</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSevenStrategicProposals("QUESTION_BANK")}
                  className="h-8 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>بنك الفروض (19 مسلكاً)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSevenStrategicProposals("BEAMER_SLIDES")}
                  className="h-8 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <MonitorPlay className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>عرض السبورة Beamer</span>
                </button>
              </>
            )}
            {onOpenReprographicsStudio && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onToggleEcoTonerMode
                      ? onToggleEcoTonerMode()
                      : onOpenReprographicsStudio("ECO_TONER_SIMULATOR")
                  }
                  className={`h-8 px-2.5 rounded-xl font-bold border transition flex items-center gap-1.5 cursor-pointer ${
                    bindingAndCropConfig.enableEcoTonerBlackMode
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white hover:bg-slate-50 text-slate-700 border-slate-200"
                  }`}
                  title="وضع الحبر الاقتصادي الأسود النقي 100% لآلات الاستنساخ RISO"
                >
                  <Printer className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>
                    {bindingAndCropConfig.enableEcoTonerBlackMode
                      ? "RISO مفعّل"
                      : "وضع RISO الاقتصادي"}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenReprographicsStudio("REPROGRAPHICS_JOB_TICKET")}
                  className="h-8 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold transition flex items-center gap-1.5 cursor-pointer"
                  title="بطاقة الأمر بالسحب لمصلحة الطبع والاستنساخ"
                >
                  <Paperclip className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>مصلحة النسخ</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenReprographicsStudio("QUARTER_POINT_RUBRIC")}
                  className="h-8 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold transition flex items-center gap-1.5 cursor-pointer"
                  title="سلم التنقيط الذري 0.25ن وجداول التغيرات"
                >
                  <Ruler className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>سلم 0.25ن · جدول ||</span>
                </button>
              </>
            )}

            {onOpenPrintLayoutTemplatesModal && (
              <button
                type="button"
                onClick={onOpenPrintLayoutTemplatesModal}
                className="h-8 px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-900 font-bold transition flex items-center gap-1.5 cursor-pointer"
                title={toolbarFr ? "Bibliothèque de gabarits de mise en page (12 formats)" : "مكتبة قوالب وهياكل الطباعة (12 هيكلاً)"}
              >
                <LayoutTemplate className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                <span>{toolbarFr ? activePrintTemplate.shortBadgeFr : activePrintTemplate.shortBadgeAr}</span>
              </button>
            )}

            {onChangePrintLayoutTemplate && activeModule === "DS_142_08" && (
              <button
                type="button"
                onClick={() => {
                  const cycle: PrintLayoutTemplateId[] = [
                    "KOUZIBER_PURPLE_MODERN_AB",
                    "KOUZIBER_SARITH20_CIRCUIT",
                    "KOUZIBER_ARABESQUE_RIBBON",
                    "STANDARD_ACADEMIC",
                  ];
                  const curIdx = cycle.indexOf(printLayoutTemplateId);
                  const nextTpl = cycle[(curIdx + 1) % cycle.length];
                  onChangePrintLayoutTemplate(nextTpl);
                }}
                className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                  isKouziberThemeActive
                    ? "bg-teal-700 text-white border-teal-700 hover:bg-teal-800"
                    : "bg-teal-50/80 text-teal-900 border-teal-200 hover:bg-teal-100/80"
                }`}
                title="التبديل السريع بين قوالب الأستاذ قزيبر إبراهيم الثلاثة"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>
                  {isKouziberThemeActive
                    ? toolbarFr
                      ? "Style KOUZIBER Actif"
                      : "قالب قزيبر مفعّل"
                    : toolbarFr
                    ? "Style KOUZIBER (1p A/B)"
                    : "قالب قزيبر الأصيل (1p A/B)"}
                </span>
              </button>
            )}

            {activeModule === "DS_142_08" && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setStudentCoordinateGridOverride(!showStudentCoordinateGrid)
                  }
                  className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                    showStudentCoordinateGrid
                      ? "bg-slate-900 text-white border-slate-900"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                  title="إرفاق ورقة المعلم المتعامد الممنظم (O, i, j) للتلميذ (تُفعّل تلقائياً عند وجود سؤال إنشاء منحنى)"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>{toolbarFr ? "Repère Élève (O,i,j)" : "شبكة المعلم للتلميذ"}</span>
                </button>

                {isKouziberThemeActive && (
                  <button
                    type="button"
                    onClick={() => setHideLessonTitleInKouziberDs((v) => !v)}
                    className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                      hideLessonTitleInKouziberDs
                        ? "bg-purple-800 text-white border-purple-800"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                    title="أسلوب الأستاذ قزيبر: عرض رقم التمرين ونقطته فقط دون كشف عنوان الدرس للتلميذ"
                  >
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {toolbarFr
                        ? hideLessonTitleInKouziberDs
                          ? "Titres neutres"
                          : "Masquer chapitres"
                        : hideLessonTitleInKouziberDs
                        ? "عناوين محايدة مفعّلة"
                        : "عنوان التمرين محايد"}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleTriggerKouziberVectorPrint}
                  className="h-8 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white border border-teal-700 font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  title="طباعة أو حفظ PDF متجهي فائق الحدة 1200 DPI (صفحة A4 مستقلة لكل نموذج A/B)"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>{toolbarFr ? "PDF Vectoriel 1200 DPI (1p)" : "طباعة متجهية 1200 DPI"}</span>
                </button>
              </>
            )}

            {(activeModule === "FICHE_OP2007" ||
              (activeModule === "DM_SERIE" && !isDM)) && (
              <>
                {onChangePrintLayoutTemplate && (
                  <button
                    type="button"
                    onClick={() => {
                      const cycle: PrintLayoutTemplateId[] = isArtsAndHumanitiesTrack(
                        track.code
                      )
                        ? [
                            "KOUZIBER_LETTRES_WORKBOOK",
                            "KOUZIBER_COURS_STY",
                            "KOUZIBER_FICHE_CHAPITRE_RIBBON",
                            "STANDARD_ACADEMIC",
                          ]
                        : [
                            "KOUZIBER_COURS_STY",
                            "KOUZIBER_FICHE_CHAPITRE_RIBBON",
                            "KOUZIBER_LETTRES_WORKBOOK",
                            "STANDARD_ACADEMIC",
                          ];
                      const curIdx = cycle.indexOf(printLayoutTemplateId);
                      const nextTpl = cycle[(curIdx + 1) % cycle.length];
                      onChangePrintLayoutTemplate(nextTpl);
                    }}
                    className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                      isKouziberLettresActive
                        ? "bg-rose-700 text-white border-rose-900 hover:bg-rose-800"
                        : isKouziberCoursSeriesActive
                        ? printLayoutTemplateId === "KOUZIBER_FICHE_CHAPITRE_RIBBON"
                          ? "bg-orange-600 text-white border-orange-800 hover:bg-orange-700"
                          : "bg-teal-700 text-white border-teal-700 hover:bg-teal-800"
                        : "bg-teal-50/80 text-teal-900 border-teal-200 hover:bg-teal-100/80"
                    }`}
                    title="التبديل بين كراسة سلك الآداب (نسخة التلميذ/الأستاذ) وقالب cours.sty وقالب Fiche Chapitre"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isKouziberLettresActive
                        ? toolbarFr
                          ? "Cahier Lettres Actif ↻"
                          : "كراسة سلك الآداب مفعّلة ↻"
                        : printLayoutTemplateId === "KOUZIBER_COURS_STY"
                        ? toolbarFr
                          ? "Style cours.sty Actif"
                          : "قالب cours.sty مفعّل"
                        : printLayoutTemplateId === "KOUZIBER_FICHE_CHAPITRE_RIBBON"
                        ? toolbarFr
                          ? "Fiche Chapitre Active"
                          : "قالب Fiche Chapitre مفعّل"
                        : isArtsAndHumanitiesTrack(track.code)
                        ? toolbarFr
                          ? "Cahier Lettres (Élève / Prof)"
                          : "كراسة سلك الآداب (تلميذ / أستاذ)"
                        : toolbarFr
                        ? "Style KOUZIBER (cours.sty / Fiche)"
                        : "قالب قزيبر (cours.sty / Fiche)"}
                    </span>
                  </button>
                )}

                {isKouziberLettresActive && (
                  <button
                    type="button"
                    onClick={() =>
                      setLettresProfModeOverride(!effectiveLettresProfEdition)
                    }
                    className={`px-2.5 py-1.5 rounded-xl font-extrabold transition flex items-center gap-1.5 cursor-pointer border shadow-2xs ${
                      effectiveLettresProfEdition
                        ? "bg-rose-100 text-rose-950 border-rose-500 hover:bg-rose-200"
                        : "bg-blue-700 text-white border-blue-900 hover:bg-blue-800"
                    }`}
                    title="التبديل بين نسخة التلميذ (فراغات وأسطر منقطة للإجابة) ونسخة الأستاذ (الحلول المفصلة بالأحمر وتوجيهات الأستاذ)"
                  >
                    <span>{effectiveLettresProfEdition ? "👨‍🏫" : "📝"}</span>
                    <span>
                      {effectiveLettresProfEdition
                        ? toolbarFr
                          ? "Version Professeur (Corrigée)"
                          : "نسخة الأستاذ (الحلول بالأحمر)"
                        : toolbarFr
                        ? "Version Élève (À trous)"
                        : "نسخة التلميذ (فراغات منقطة)"}
                    </span>
                  </button>
                )}

                {activeModule === "FICHE_OP2007" &&
                  (isKouziberCoursSeriesActive || isKouziberLettresActive) && (
                  <button
                    type="button"
                    onClick={() => setIncludeSeriesWithCours((v) => !v)}
                    className={`h-8 px-2.5 rounded-xl font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                      includeSeriesWithCours
                        ? "bg-slate-900 text-white border-slate-900"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                    }`}
                    title="إرفاق سلسلة التمارين الموضوعاتية المتدرجة مباشرة بعد خلاصة الدرس"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    <span>
                      {includeSeriesWithCours
                        ? toolbarFr
                          ? "Cours + Série"
                          : "الدرس + السلسلة"
                        : toolbarFr
                        ? "Cours seul"
                        : "الدرس فقط"}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const targetLes =
                      activeModule === "FICHE_OP2007"
                        ? ficheLesson
                        : baseDsLessons[0] || ficheLesson;
                    const ficheObj = generateFullMoroccanPedagogicalFiche(
                      targetLes,
                      track
                    );
                    if (isKouziberLettresActive) {
                      const lettresChap = resolveLettresWorkbookChapter(
                        targetLes,
                        ficheObj,
                        track.code,
                        serieExerciseCount
                      );
                      triggerKouziberLettresWorkbookVectorPrint({
                        chapter: lettresChap,
                        isProfEdition: effectiveLettresProfEdition,
                        includeSeriesWithCours:
                          activeModule === "FICHE_OP2007"
                            ? includeSeriesWithCours
                            : true,
                        seriesOnly: activeModule === "DM_SERIE",
                        school,
                        direction,
                        prof,
                        trackLabel: isFr ? track.labelFr : track.labelAr,
                        year,
                        isAr: !isFr,
                        isPureFr: isFr,
                        targetExerciseCount:
                          activeModule === "DM_SERIE"
                            ? serieExerciseCount
                            : undefined,
                      });
                      return;
                    }
                    const chapObj = resolveAuthenticCourseAndSeriesChapter(
                      targetLes,
                      ficheObj,
                      serieExerciseCount,
                      examModel === "B" ? "B" : "A"
                    );
                    const activeTheme: KouziberCoursSeriesThemeId =
                      isKouziberCoursSeriesTemplate(printLayoutTemplateId)
                        ? printLayoutTemplateId
                        : "KOUZIBER_COURS_STY";
                    const scope: KouziberCoursSeriesScope =
                      activeModule === "FICHE_OP2007"
                        ? includeSeriesWithCours
                          ? "COURS_ET_SERIE"
                          : "COURS_SEUL"
                        : "SERIE_SEULE";
                    triggerKouziberCoursSeriesVectorPrint({
                      themeId: activeTheme,
                      scope,
                      chapter: chapObj,
                      school,
                      direction,
                      academy,
                      prof,
                      trackLabel: isFr ? track.labelFr : track.labelAr,
                      year,
                      isAr: !isFr,
                      isPureFr: isFr,
                      includeDetailedSolutions:
                        includeDetailedSolutions || showAnswerKey,
                      targetSeriesCount:
                        activeModule === "DM_SERIE"
                          ? serieExerciseCount
                          : undefined,
                    });
                  }}
                  className="h-8 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white border border-teal-700 font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                  title="طباعة متجهية عالية الدقة 1200 DPI للدرس الكامل و/أو سلسلة التمارين"
                >
                  <Printer className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {toolbarFr
                      ? "PDF Vectoriel 1200 DPI"
                      : "طباعة متجهية 1200 DPI"}
                  </span>
                </button>
              </>
            )}

            {onOpenExerciseSolutionQrModal && (
              <button
                type="button"
                onClick={onOpenExerciseSolutionQrModal}
                className="h-8 px-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-bold transition flex items-center gap-1.5 cursor-pointer"
                title={toolbarFr ? "Générer et personnaliser les QR codes de solutions" : "توليد وتخصيص رموز QR لحلول التمارين الفردية"}
              >
                <QrCode className="w-3.5 h-3.5 text-teal-700 shrink-0" />
                <span>{toolbarFr ? "QR Solutions" : "رموز QR للحلول"}</span>
                {exerciseSolutionQrs && (
                  <span className="bg-teal-50 text-teal-800 border border-teal-200 text-[11px] px-1.5 rounded-md font-mono font-bold">
                    {Object.values(exerciseSolutionQrs).filter((c) => c.enabled).length}
                  </span>
                )}
              </button>
            )}
          </div>

          {onOpenSevenStrategicProposals && (
            <button
              type="button"
              onClick={() => onOpenSevenStrategicProposals("ARCHITECTURE_STORE")}
              className="h-8 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 text-[11.5px] font-bold border border-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-teal-700 shrink-0" />
              <span>الأدوات المبتكرة السبع</span>
            </button>
          )}
        </div>
      </div>
      )}

      {/* عرض المقارنة المزدوجة للنموذجين A و B جنب-إلى-جنب المعزول بـ React.memo */}
      {effectiveShowDualABSplitView && !readingModeConfig.enabled && (
        <MemoizedDualModelABComparisonView
          lessons={baseDsLessons}
          isFr={isFr}
          school={school}
          prof={prof}
          year={year}
          trackLabel={isFr ? track.labelFr : track.labelAr}
          onCloseSplitView={handleToggleDualABSplit}
        />
      )}

      {/* شريط الأدوات الذكي للتحرير النصي الغني والرموز الرياضية يظهر عند تفعيل التعديل المباشر */}
      {isInlineEditable && !readingModeConfig.enabled && (
        <div className="no-print sticky top-2 z-40 shadow-sm rounded-xl overflow-hidden">
          <RichTextMathToolbar
            isArabic={!isFr}
            docFontFamily={docFontFamily}
            onChangeDocFontFamily={onChangeDocFontFamily}
            onInsertMathSymbol={(sym: string) => {
              document.execCommand("insertText", false, sym);
            }}
            onInsertImageFile={(file) => {
              handleProcessDroppedFile(file, "sheet-global");
            }}
          />
        </div>
      )}

      {/* حقن قاعدة @media print و @page الفورية لمطابقة مقاس الورقة المختار أثناء الطباعة */}
      <style>{printMediaMetrics.cssMediaPrintBlock}</style>

      {/* شريط تخطيط الطباعة الفوري (Print Layout & @page Real-Time Inspector) عند تفعيله */}
      {!readingModeConfig.enabled &&
        (isPrintLayoutActive ||
          simulatePrintMediaQuery ||
          printPageSizePreset !== "A4" ||
          effectiveShowA4Breaks ||
          effectiveShowMarginGuides) && (
        <div
          dir="rtl"
          className="no-print bg-slate-950 text-white rounded-2xl px-3.5 py-2.5 border border-teal-500/40 shadow-md flex flex-wrap items-center justify-between gap-2 text-[11px]"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-200 border border-teal-500/40 font-mono font-black text-[10.5px]">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span>تخطيط الطباعة الحي</span>
            </span>
            <code
              dir="ltr"
              className="px-2 py-0.5 rounded bg-slate-900 text-amber-300 border border-slate-800 font-mono tabular-nums text-[10px]"
            >
              {printMediaMetrics.cssPageRule}
            </code>
            <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-mono tabular-nums text-[10px] border border-slate-700">
              المقاس: {printMediaMetrics.widthMm}×{printMediaMetrics.heightMm}mm · منطقة الطباعة الآمنة:{" "}
              {printMediaMetrics.printableWidthMm}×{printMediaMetrics.printableHeightMm}mm ({printMediaMetrics.printableAreaPercent}%) · فاصل الصفحة:{" "}
              {printMediaMetrics.pageBreakIntervalPx}px ({a4LayoutReport.rawPageCount} صفحات)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "A4" as PrintPageSizePreset, label: "A4 (210×297mm)" },
                { id: "LETTER" as PrintPageSizePreset, label: "US Letter (215.9×279.4mm)" },
                { id: "CUSTOM" as PrintPageSizePreset, label: `Custom (${customPageWidthMm}×${customPageHeightMm}mm)` },
              ] as const
            ).map((presetBtn) => {
              const active = printPageSizePreset === presetBtn.id;
              return (
                <button
                  key={presetBtn.id}
                  type="button"
                  onClick={() => onChangePrintPageSizePreset?.(presetBtn.id)}
                  className={`px-2 py-1 rounded-lg font-mono tabular-nums text-[10px] font-bold border transition cursor-pointer ${
                    active
                      ? "bg-teal-400 text-slate-950 border-teal-300 font-black"
                      : "bg-slate-900 text-slate-300 border-slate-700 hover:bg-slate-800"
                  }`}
                >
                  {presetBtn.label}
                </button>
              );
            })}

            {printPageSizePreset === "CUSTOM" && onChangeCustomPageDimensionsMm && (
              <div className="flex items-center gap-1 bg-slate-900 border border-slate-700 rounded-lg px-2 py-0.5 font-mono text-[10px]">
                <span className="text-slate-400">W:</span>
                <input
                  type="number"
                  min={120}
                  max={350}
                  value={customPageWidthMm}
                  onChange={(e) =>
                    onChangeCustomPageDimensionsMm(
                      Math.max(120, Math.min(350, Number(e.target.value) || 210)),
                      customPageHeightMm
                    )
                  }
                  className="w-12 bg-slate-950 text-amber-300 border border-slate-700 rounded px-1 py-0.2 text-center"
                />
                <span className="text-slate-400">× H:</span>
                <input
                  type="number"
                  min={160}
                  max={450}
                  value={customPageHeightMm}
                  onChange={(e) =>
                    onChangeCustomPageDimensionsMm(
                      customPageWidthMm,
                      Math.max(160, Math.min(450, Number(e.target.value) || 297))
                    )
                  }
                  className="w-12 bg-slate-950 text-amber-300 border border-slate-700 rounded px-1 py-0.2 text-center"
                />
                <span className="text-slate-400">mm</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleToggleUnifiedPrintLayout}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-black border transition cursor-pointer ${
                isPrintLayoutActive
                  ? "bg-amber-400 text-slate-950 border-amber-300"
                  : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
              }`}
            >
              {isPrintLayoutActive ? "إغلاق تخطيط الطباعة" : "تفعيل تخطيط الطباعة الكامل"}
            </button>

            {onToggleSheetViewMode && (
              <button
                type="button"
                onClick={onToggleSheetViewMode}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black border transition cursor-pointer flex items-center gap-1 ${
                  sheetViewMode === "MULTIPAGE_CARDS"
                    ? "bg-emerald-400 text-slate-950 border-emerald-300 shadow-sm"
                    : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
                }`}
                title="التبديل بين الورقة الممتدة وعرض الصفحات الفيزيائية المنفصلة"
              >
                <span>
                  {sheetViewMode === "MULTIPAGE_CARDS"
                    ? `📄 صفحات ${printPageSizePreset} منفصلة`
                    : "📜 ورقة ممتدة"}
                </span>
              </button>
            )}
          </div>
        </div>
      )}

      <div
        id="printable-document-sheet"
        dir={isFr ? "ltr" : "rtl"}
        contentEditable={isInlineEditable}
        suppressContentEditableWarning={true}
        style={{
          paddingTop: `${Math.round(
            (smartPageBreakConfig.marginTopMm !== undefined
              ? smartPageBreakConfig.marginTopMm * 2.2
              : activeMarginModelSpec.previewPadTopPx) * autoFitCompactionScale
          )}px`,
          paddingBottom: `${Math.round(
            (smartPageBreakConfig.marginBottomMm !== undefined
              ? smartPageBreakConfig.marginBottomMm * 2.2
              : activeMarginModelSpec.previewPadBottomPx) * autoFitCompactionScale
          )}px`,
          paddingLeft: `${Math.round(
            ((smartPageBreakConfig.marginLeftMm !== undefined
              ? smartPageBreakConfig.marginLeftMm * 2.25
              : activeMarginModelSpec.previewPadXPx) +
              (bindingAndCropConfig.enableStapleBindingGutter &&
              (bindingAndCropConfig.stapleCorner === "TOP_LEFT_LTR" ||
                bindingAndCropConfig.stapleCorner === "LEFT_TWO_HOLES")
                ? bindingAndCropConfig.gutterExtraMm * 2.5
                : 0)) *
              autoFitCompactionScale
          )}px`,
          paddingRight: `${Math.round(
            ((smartPageBreakConfig.marginRightMm !== undefined
              ? smartPageBreakConfig.marginRightMm * 2.25
              : activeMarginModelSpec.previewPadXPx) +
              (bindingAndCropConfig.enableStapleBindingGutter &&
              bindingAndCropConfig.stapleCorner === "TOP_RIGHT_RTL"
                ? bindingAndCropConfig.gutterExtraMm * 2.5
                : 0)) *
              autoFitCompactionScale
          )}px`,
          ...(printPageSizePreset !== "A4" || simulatePrintMediaQuery
            ? {
                width: `${printMediaMetrics.widthMm}mm`,
                maxWidth: "100%",
                minHeight: `${printMediaMetrics.heightMm}mm`,
              }
            : {}),
          ...(autoFitCompactionScale < 1
            ? { fontSize: `${Math.round(autoFitCompactionScale * 100)}%` }
            : {}),
        }}
        data-margin-model={activeMarginModelSpec.id}
        data-custom-margins-mm={`${printMediaMetrics.marginTopMm}/${printMediaMetrics.marginBottomMm}/${printMediaMetrics.marginLeftMm}/${printMediaMetrics.marginRightMm}`}
        data-vertical-density={smartPageBreakConfig.verticalDensityPreset || "BALANCED"}
        data-page-size-preset={printPageSizePreset}
        data-page-dimensions-mm={`${printMediaMetrics.widthMm}x${printMediaMetrics.heightMm}`}
        data-print-layout-active={isPrintLayoutActive ? "true" : "false"}
        data-interactive-quiz-url={resolvedInteractiveQuizUrl}
        data-a4-auto-fit={autoFitCompactionScale < 1 ? "compacted" : "standard"}
        data-eco-toner-mode={bindingAndCropConfig.enableEcoTonerBlackMode ? "true" : "false"}
        data-layout-template={activePrintTemplate.id}
        data-smart-page-break={smartPageBreakConfig.enabled ? smartPageBreakConfig.paperFormat : "off"}
        data-reading-mode={readingModeConfig.enabled ? "true" : "false"}
        data-reading-scale={readingModeConfig.exerciseScalePercent}
        data-reading-spread={readingModeConfig.spreadLayoutMode || "SINGLE_PAGE"}
        className={`print-sheet printable-document-sheet ${
          smartPageBreakConfig.enabled ? "smart-page-guard-active" : ""
        } ${fontClass} ${scaleClass} ${orientationClass} ${
          activePrintTemplate.hasOfficialBorder || activePrintTemplate.hasAccentRibbon
            ? "print-keep-border"
            : ""
        } ${
          activePrintTemplate.hasOfficialBorder
            ? "border-4 border-double border-slate-950 p-2.5 ring-1 ring-slate-900/30"
            : ""
        } ${
          activePrintTemplate.hasAccentRibbon
            ? isFr
              ? "border-l-4 border-rose-600 pl-4"
              : "border-r-4 border-rose-600 pr-4"
            : ""
        } ${
          bindingAndCropConfig.enableEcoTonerBlackMode
            ? "bg-white text-black border-black"
            : `${selectedLatexPkg.sheetSkinClass} ${selectedPaperSurf.cssClass}`
        } ${
          effectiveEconomicMode ? "mode-two-up-print" : ""
        } ${
          simulatePrintMediaQuery || isPrintLayoutActive
            ? "ring-4 ring-teal-500/50 shadow-2xl mx-auto"
            : ""
        } ${
          isInlineEditable ? "editable-sheet ring-2 ring-indigo-500/40" : ""
        } relative overflow-hidden text-slate-900 border border-slate-300 rounded-2xl shadow-md transition-all duration-200 ${
          autoFitCompactionScale < 1
            ? a4LayoutReport.recommendedVerticalGapClass
            : activeMarginModelSpec.verticalSpaceClass
        }`}
      >
      {/* حقن قواعد وضع القراءة وتكبير نصوص التمارين والمعادلات عند التفعيل */}
      {readingModeConfig.enabled && (
        <style>{buildReadingModeStylesheet(readingModeConfig)}</style>
      )}
      {/* حقن قواعد منع انشطار المعادلات وأسطر الجداول وضبط مقاس A4 / US Letter والهوامش والتباعد العمودي */}
      {smartPageBreakPlan.cssRules && (
        <style>{smartPageBreakPlan.cssRules}</style>
      )}
      {/* نمط الحبر الاقتصادي الأسود النقي 100% K-Black لآلات الاستنساخ RISO / Ricoh */}
      {bindingAndCropConfig.enableEcoTonerBlackMode && (
        <style>{`
          #printable-document-sheet[data-eco-toner-mode="true"],
          #printable-document-sheet[data-eco-toner-mode="true"] * {
            color: #000000 !important;
            border-color: #000000 !important;
            text-shadow: none !important;
            box-shadow: none !important;
          }
          #printable-document-sheet[data-eco-toner-mode="true"] table,
          #printable-document-sheet[data-eco-toner-mode="true"] th,
          #printable-document-sheet[data-eco-toner-mode="true"] td,
          #printable-document-sheet[data-eco-toner-mode="true"] div,
          #printable-document-sheet[data-eco-toner-mode="true"] section {
            background-color: transparent !important;
            background-image: none !important;
          }
          #printable-document-sheet[data-eco-toner-mode="true"] {
            background-color: #ffffff !important;
          }
        `}</style>
      )}

      {/* طبقة دلائل التدبيس الميكانيكي وخط القص بالمقصلة على ورقة A4 */}
      <PrintableStapleAndCropMarksOverlay
        config={bindingAndCropConfig}
        isFr={isFr}
      />

      {/* طبقة عارض خطوط فواصل الصفحات شبه الشفافة الحية على ورقة المعاينة A4 (Live Page Break Visualizer Overlay) */}
      {smartPageBreakConfig.enabled &&
        smartPageBreakConfig.showLivePageBreakVisualizer !== false &&
        visualizerOverlayLines.length > 0 && (
          <div
            className="no-print pointer-events-none absolute inset-0 z-20 overflow-hidden select-none"
            aria-hidden="true"
          >
            {visualizerOverlayLines.map((line) => {
              const vStyle = smartPageBreakConfig.visualizerLineStyle || "SAFETY_BAND";
              const vOpacity = smartPageBreakConfig.visualizerOpacity ?? 0.85;
              return (
                <div
                  key={line.breakIndex}
                  style={{
                    top: `${line.percentageOfTotalHeight}%`,
                    opacity: vOpacity,
                  }}
                  className={`absolute inset-x-0 -translate-y-1/2 transition-all duration-300 ${
                    vStyle === "SAFETY_BAND"
                      ? "bg-gradient-to-r from-cyan-500/15 via-emerald-500/20 to-indigo-500/15 border-y-2 border-dashed border-emerald-600/80 py-1.5 px-3 backdrop-blur-[0.5px]"
                      : vStyle === "RULER_GRID"
                      ? "bg-amber-500/15 border-y-2 border-amber-600/80 py-1 px-3"
                      : "border-t-2 border-dashed border-cyan-600/90 py-0.5 px-3"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[9.5px] font-sans font-extrabold">
                    <span className="bg-emerald-950/90 text-emerald-100 border border-emerald-500/50 px-2 py-0.5 rounded-full shadow-xs">
                      ✂️ {toolbarFr ? line.badgeLabelFr : line.badgeLabelAr}
                    </span>
                    <span className="bg-white/95 text-slate-900 border border-emerald-400/70 px-2 py-0.5 rounded-full font-mono text-[9px] shadow-xs">
                      🛡️ {toolbarFr ? line.subLabelFr : line.subLabelAr}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      {/* بطاقة الأمر بالسحب لمصلحة الطبع والاستنساخ في أعلى الورقة عند تفعيلها */}
      {bindingAndCropConfig.includeReprographicsJobTicket && (
        <PrintableReprographicsJobTicketBanner
          school={school}
          prof={prof}
          year={year}
          trackLabelAr={track.labelAr}
          trackLabelFr={track.labelFr}
          dsKey={dsKey}
          semester={sem}
          groupsCount={reproGroupsCount}
          studentsPerGroup={reproStudentsPerGroup}
          pagesPerCopy={Math.max(1, a4LayoutReport.rawPageCount)}
          duplexMode={reproDuplexMode}
          ecoTonerActive={bindingAndCropConfig.enableEcoTonerBlackMode}
          isFr={isFr}
        />
      )}
      {/* فواصل الصفحات الحية لمعاينة حدود @page (A4 / Letter / Custom) وهوامش أعلى وأسفل كل صفحة بالوقت الفعلي */}
      {effectiveShowA4Breaks && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute inset-0 z-30"
        >
          {printMediaMetrics.pageBreakOffsetsPx
            .filter(
              (topOffset) =>
                topOffset <=
                Math.max(
                  measuredSheetDims.heightPx + printMediaMetrics.marginBufferPx,
                  printMediaMetrics.pageBreakIntervalPx * 1.15
                )
            )
            .map((topOffset, idx) => {
              const pageNum = idx + 1;
              const bottomMarginPx = printMediaMetrics.marginBottomPx;
              const topMarginPx = printMediaMetrics.marginTopPx;
              const cutMm = Number((pageNum * printMediaMetrics.heightMm).toFixed(1));
              return (
                <div
                  key={`page-break-${printPageSizePreset}-${pageNum}`}
                  style={{
                    top: `${Math.max(0, topOffset - bottomMarginPx)}px`,
                    height: `${bottomMarginPx + topMarginPx}px`,
                  }}
                  className="absolute left-0 right-0 flex flex-col justify-between bg-gradient-to-b from-amber-500/12 via-teal-500/20 to-amber-500/12 border-y border-dashed border-teal-600/60"
                >
                  {/* منطقة الهامش السفلي للصفحة السابقة */}
                  <div className="px-3 py-0.5 text-[8.5px] font-mono tabular-nums font-bold text-amber-900 flex items-center justify-between">
                    <span>
                      ▲ هامش سفلي ص {pageNum} ({printMediaMetrics.marginBottomMm}mm / {bottomMarginPx}px)
                    </span>
                    <span>
                      منطقة قابلة للطباعة ص {pageNum}: {printMediaMetrics.printableWidthMm}×{printMediaMetrics.printableHeightMm}mm
                    </span>
                  </div>

                  {/* خط القص الفيزيائي الفاصل بين الصفحتين */}
                  <div className="w-full border-b-2 border-dashed border-teal-700 flex flex-wrap items-center justify-between px-3 py-0.5 bg-white/90 backdrop-blur-2xs shadow-2xs">
                    <span className="bg-slate-950 text-teal-200 text-[10px] font-mono tabular-nums font-black px-2.5 py-0.5 rounded shadow-xs flex items-center gap-1.5 border border-teal-500/40">
                      <span>✂</span>
                      <span>
                        فاصل صفحة @page ({printPageSizePreset}): نهاية ص {pageNum} / بداية ص{" "}
                        {pageNum + 1}
                      </span>
                    </span>
                    <span className="bg-teal-950 text-amber-300 text-[9.5px] font-mono tabular-nums font-bold px-2 py-0.5 rounded border border-teal-700">
                      {printPageSizePreset} ({printMediaMetrics.widthMm}×{printMediaMetrics.heightMm}mm) · Cut @{" "}
                      {cutMm}mm (~{topOffset}px)
                    </span>
                  </div>

                  {/* منطقة الهامش العلوي للصفحة التالية */}
                  <div className="px-3 py-0.5 text-[8.5px] font-mono tabular-nums font-bold text-teal-950 flex items-center justify-between">
                    <span>
                      ▼ هامش علوي ص {pageNum + 1} ({printMediaMetrics.marginTopMm}mm / {topMarginPx}px)
                    </span>
                    <span>
                      Page {pageNum + 1} of {printMediaMetrics.estimatedPageCount}
                    </span>
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {/* مسطرة القياس العلوية والجانبية وهوامش الأمان الحية حسب مقاس PDF المختار (A4 / US Letter / Custom) */}
      {effectiveShowMarginGuides && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none absolute inset-0 z-20 select-none"
        >
          {/* تظليل مناطق الهوامش الأربعة غير القابلة للطباعة بالبيكسل الدقيق */}
          <div
            style={{ height: `${printMediaMetrics.marginTopPx}px` }}
            className="absolute top-0 inset-x-0 bg-teal-500/[0.045] border-b border-dashed border-teal-600/60"
          />
          <div
            style={{ height: `${printMediaMetrics.marginBottomPx}px` }}
            className="absolute bottom-0 inset-x-0 bg-teal-500/[0.045] border-t border-dashed border-teal-600/60"
          />
          <div
            style={{
              top: `${printMediaMetrics.marginTopPx}px`,
              bottom: `${printMediaMetrics.marginBottomPx}px`,
              width: `${printMediaMetrics.marginLeftPx}px`,
            }}
            className="absolute left-0 bg-teal-500/[0.045] border-r border-dashed border-teal-600/60"
          />
          <div
            style={{
              top: `${printMediaMetrics.marginTopPx}px`,
              bottom: `${printMediaMetrics.marginBottomPx}px`,
              width: `${printMediaMetrics.marginRightPx}px`,
            }}
            className="absolute right-0 bg-teal-500/[0.045] border-l border-dashed border-teal-600/60"
          />

          {/* الإطار الداخلي لمنطقة الطباعة الآمنة مع شارات القياس المليمترية */}
          <div
            style={{
              top: `${printMediaMetrics.marginTopPx}px`,
              bottom: `${printMediaMetrics.marginBottomPx}px`,
              left: `${printMediaMetrics.marginLeftPx}px`,
              right: `${printMediaMetrics.marginRightPx}px`,
            }}
            className="absolute border-2 border-dashed border-teal-600/75 rounded-md flex flex-col justify-between p-1.5"
          >
            <div className="flex flex-wrap justify-between items-center gap-1 text-[9px] font-mono tabular-nums font-bold text-teal-950 bg-teal-50/95 border border-teal-300 px-2 py-0.5 rounded shadow-2xs">
              <span>
                {printPageSizePreset} ({printMediaMetrics.widthMm}×{printMediaMetrics.heightMm}mm) · Top:{" "}
                {printMediaMetrics.marginTopMm}mm ({printMediaMetrics.marginTopPx}px) / Bottom:{" "}
                {printMediaMetrics.marginBottomMm}mm ({printMediaMetrics.marginBottomPx}px)
              </span>
              <span>
                Safe Area: {safePrintWidthMm}mm × {safePrintHeightMm}mm ({printableAreaUtilizationPct}%{" "}
                {printPageSizePreset})
              </span>
              <span>
                Pages: {a4LayoutReport.rawPageCount} · {selectedLatexPkg.badge}
              </span>
            </div>
            <div className="flex flex-wrap justify-between items-center gap-1 text-[9px] font-mono tabular-nums font-bold text-teal-950 bg-teal-50/95 border border-teal-300 px-2 py-0.5 rounded shadow-2xs">
              <span>
                Margin Left: {printMediaMetrics.marginLeftMm}mm ({printMediaMetrics.marginLeftPx}px)
              </span>
              <span>
                \geometry&#123;paper={printPageSizePreset.toLowerCase()}, top=
                {(printMediaMetrics.marginTopMm / 10).toFixed(2)}cm, bottom=
                {(printMediaMetrics.marginBottomMm / 10).toFixed(2)}cm, left=
                {(printMediaMetrics.marginLeftMm / 10).toFixed(2)}cm, right=
                {(printMediaMetrics.marginRightMm / 10).toFixed(2)}cm&#125;
              </span>
              <span>
                Margin Right: {printMediaMetrics.marginRightMm}mm ({printMediaMetrics.marginRightPx}px)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* ترويسة حزمة fancyhdr الجارية في أعلى الورقة (\pagestyle{fancy}) */}
      {latexPackageTheme === "FANCYHDR" && (
        <div className="border-b-2 border-double border-slate-900 pb-1.5 mb-2 flex items-center justify-between text-[11px] font-mono font-bold text-slate-800">
          <span>
            {school} · {isFr ? track.labelFr : track.labelAr}
          </span>
          <span className="uppercase tracking-wider text-indigo-950">
            \pagestyle&#123;fancy&#125; · {dsKey} ({sem})
          </span>
          <span>
            {prof} · {year}
          </span>
        </div>
      )}

      {/* العلامة المائية النصية من ملف الأستاذ */}
      {watermarkText.trim() && (
        <div
          aria-hidden="true"
          data-testid="teacher-text-watermark"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0 overflow-hidden"
        >
          <span className="text-[64px] font-black text-slate-900 opacity-[0.05] -rotate-[25deg] whitespace-nowrap">
            {watermarkText}
          </span>
        </div>
      )}
      {/* العلامة المائية الاختيارية لشعار الأستاذ في خلفية الورقة */}
      {includeLogoWatermark && (
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center z-0 opacity-[0.055]"
        >
          <TeacherLogo
            variant={logoVariant}
            size={380}
            customImageUrl={customLogoUrl}
          />
        </div>
      )}
      {/* في حال اختيار طباعة أو تصدير شبكة التقويم المخصصة فقط */}
      {onlyPrintEvalGrid && renderCustomEvaluationGridSheet()}

      {/* 1. وحدة الفروض المحروسة وشبكة التقويم 142-08 (مع دعم النماذج المتعددة A / B والأوزان المخصصة) */}
      {!onlyPrintEvalGrid && activeModule === "DS_142_08" && (
        <React.Suspense fallback={<PreviewSheetSuspenseFallback />}>
        <LazyDSPreviewSheet sheetKind="DS_142_08" ctx={{ LessonHeaderIconBadge, hideLessonTitleInKouziberDs, academy, activeHeaderBranchTheme, activePrintTemplate, activeSyncSection, attachedPythonAlgorithms, autoAttachGeoGebra, baseDsLessons, bilingualLayout, branchColorMode, calculatorAllowed, customExerciseTitles, customTcbStyles, direction, dsKey, dsQuestionDensity, dsStructureMode, effectiveExerciseBoxClass, effectiveExerciseHeaderClass, enableBranchColorGradient, enableFourModelsABCD, examModel, exerciseTitleCalligraphyClass, fillBlanks, geoGebraResourcesMap, getArabicModelLetter, include2DSpecMatrix, includeAnswerWorkspace, includeCustomEvalGridSheet, includeDSStudentSelfCheck, includeDetailedSolutions, includeDidacticVigilanceSheet, includeExamFormulaSheet, includeGradingScaleTable, includeIndividualGradingStrip, includeMoroccanExamDirectives, includeOMRBubbleSheet, includeOfficialExamCoverSheet, includePostExamRemediationSheet, includeRescueHintsAndContinuity, insertedFigures, isAr, isBi, isFr, isInlineEditable, isKouziberThemeActive, isMission, latexPackageTheme, liveExamGridSummary, modelsToRender, n1, n2, n3, omrQuestionCount, onDeleteFigure, onRemovePythonAlgorithm, onUpdateFigure, onUpdateGeoGebraResource, onlyPrintSolutions, printLayoutTemplateId, problemTcbStyles, prof, qcmConfig, readingModeConfig, renderAnnexesPage, renderCustomEvaluationGridSheet, renderDetailedCorrectionCard, renderDocumentHeader, renderExerciseFigureDropZone, renderExerciseSolutionQrElement, renderStudentAnswerWorkspace, school, sem, showAnswerKey, showQuestionBareme, showStudentCoordinateGrid, shuffleExercises, shuffleQuestions, smartPageBreakConfig, smartPageBreakPlan, solutionDisplayMode, solutionHandwritingClass, subQuestionDecompositionMode, tcolorboxConfig, track, variationSeed, year }} />
        </React.Suspense>
      )}

      {/* 2. وحدة الفروض المنزلية وسلاسل التمارين (DM & Séries d'exercices TD) */}
      {!onlyPrintEvalGrid &&
        activeModule === "DM_SERIE" &&
        !isDM &&
        isKouziberCoursSeriesActive && (() => {
          const targetLes = baseDsLessons[0] || ficheLesson;
          const ficheObj = generateFullMoroccanPedagogicalFiche(targetLes, track);
          const chap = resolveAuthenticCourseAndSeriesChapter(
            targetLes,
            ficheObj,
            serieExerciseCount,
            examModel === "B" ? "B" : "A"
          );
          const isRibbon =
            printLayoutTemplateId === "KOUZIBER_FICHE_CHAPITRE_RIBBON";

          return (
            <React.Suspense fallback={<PreviewSheetSuspenseFallback />}>
              <LazyCoursSeriePreviewSheet
                chapter={chap}
                direction={direction}
                school={school}
                prof={prof}
                year={year}
                trackLabel={isFr ? track.labelFr : track.labelAr}
                isFr={isFr}
                isRibbon={isRibbon}
                serieExerciseCount={serieExerciseCount}
                includeDetailedSolutions={Boolean(
                  includeDetailedSolutions || showAnswerKey
                )}
              />
            </React.Suspense>
          );
        })()}

      {!onlyPrintEvalGrid &&
        isKouziberLettresActive &&
        (activeModule === "FICHE_OP2007" ||
          (activeModule === "DM_SERIE" && !isDM)) && (() => {
          const targetLes =
            activeModule === "FICHE_OP2007"
              ? ficheLesson
              : baseDsLessons[0] || ficheLesson;
          const ficheObj = generateFullMoroccanPedagogicalFiche(
            targetLes,
            track
          );
          const chap = resolveLettresWorkbookChapter(
            targetLes,
            ficheObj,
            track.code,
            serieExerciseCount
          );
          const isArDoc = !isFr;
          const seriesOnly = activeModule === "DM_SERIE";
          const exList = seriesOnly
            ? chap.exercises.slice(0, Math.max(1, serieExerciseCount))
            : chap.exercises;
          let actCnt = 0;
          let appCnt = 0;

          return (
            <div className="space-y-4 text-xs md:text-sm border-[3px] border-blue-700 rounded-2xl p-4 md:p-5 bg-white">
              {/* ترويسة كراسة سلك الآداب (نسخة التلميذ / نسخة الأستاذ) */}
              <div
                data-sync-section="HEADER"
                className="avoid-break rounded-xl border-2 border-sky-600 bg-white p-4 shadow-2xs space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-amber-950 border-b border-slate-200 pb-1.5">
                  <span>
                    {direction} · {school}
                  </span>
                  <span>
                    {isFr ? track.labelFr : track.labelAr} ·{" "}
                    {isFr ? `Prof. : ${prof}` : `الأستاذ : ${prof}`}
                  </span>
                </div>
                <div className="text-center space-y-1">
                  <span className="inline-block bg-rose-700 text-white text-[10.5px] font-black px-3 py-0.5 rounded-full">
                    {isArDoc
                      ? chap.lessonNumberLabelAr
                      : chap.lessonNumberLabelFr}
                  </span>
                  <h2 className="text-xl md:text-2xl font-black text-rose-900">
                    {isArDoc ? chap.chapterTitleAr : chap.chapterTitleFr}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-extrabold">
                  <span className="text-slate-700">
                    {isFr ? `Année : ${year}` : `السنة الدراسية : ${year}`} | ⏱{" "}
                    {isArDoc ? chap.hoursLabelAr : chap.hoursLabelFr}
                  </span>
                  <span
                    className={`px-3 py-0.5 rounded-full border ${
                      effectiveLettresProfEdition
                        ? "bg-rose-100 text-rose-900 border-rose-400"
                        : "bg-blue-100 text-blue-900 border-blue-400"
                    }`}
                  >
                    {effectiveLettresProfEdition
                      ? isFr
                        ? "👨‍🏫 Version Professeur (Corrigée en rouge)"
                        : "👨‍🏫 نسخة الأستاذ (الحلول بالأحمر + توجيهات)"
                      : isFr
                      ? "📝 Version Élève (Cahier à trous)"
                      : "📝 نسخة التلميذ (فراغات وأسطر منقطة للإجابة)"}
                  </span>
                </div>
              </div>

              {!seriesOnly && (
                <>
                  {/* التوجيهات التربوية والقدرات المنتظرة لسلك الآداب */}
                  <div
                    data-sync-section="SPEC_TABLE"
                    className="avoid-break grid grid-cols-1 md:grid-cols-2 gap-3"
                  >
                    <div className="rounded-xl border-2 border-slate-900 bg-slate-50/70 p-3 space-y-1.5">
                      <div className="font-black text-slate-950 border-b border-slate-300 pb-1">
                        {isFr
                          ? "Orientations pédagogiques (Filières Littéraires)"
                          : "توجيهات تربوية (سلك الآداب والعلوم الإنسانية)"}
                      </div>
                      <ul className="space-y-1 text-slate-800">
                        {(isArDoc
                          ? chap.orientationsAr
                          : chap.orientationsFr
                        ).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <span className="text-blue-700 font-black">✍</span>
                            <div
                              dangerouslySetInnerHTML={{
                                __html: renderLettresWorkbookInlineHtml(
                                  item,
                                  effectiveLettresProfEdition
                                ),
                              }}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border-2 border-rose-700 bg-rose-50/50 p-3 space-y-1.5">
                      <div className="font-black text-rose-900 border-b border-rose-200 pb-1">
                        {isFr ? "Capacités attendues" : "القدرات المنتظرة"}
                      </div>
                      <ul className="space-y-1 text-slate-800">
                        {(isArDoc ? chap.capacitiesAr : chap.capacitiesFr).map(
                          (item, idx) => (
                            <li key={idx} className="flex items-start gap-1.5">
                              <span className="text-rose-700 font-black">
                                ✍
                              </span>
                              <div
                                dangerouslySetInnerHTML={{
                                  __html: renderLettresWorkbookInlineHtml(
                                    item,
                                    effectiveLettresProfEdition
                                  ),
                                }}
                              />
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* فقرات الدرس التفاعلية */}
                  <div data-sync-section="EXERCISES" className="space-y-5">
                    {chap.sections.map((sec, sIdx) => (
                      <div key={sIdx} className="space-y-3">
                        <h3 className="font-black text-base text-rose-800 border-b-2 border-blue-700 pb-1">
                          {sIdx + 1}.{" "}
                          <span
                            dangerouslySetInnerHTML={{
                              __html: renderLettresWorkbookInlineHtml(
                                isArDoc ? sec.titleAr : sec.titleFr,
                                effectiveLettresProfEdition
                              ),
                            }}
                          />
                        </h3>

                        {sec.blocks.map((blk, bIdx) => {
                          if (blk.kind === "ACT") actCnt++;
                          if (blk.kind === "APP") appCnt++;
                          const cnt =
                            blk.kind === "ACT"
                              ? actCnt
                              : blk.kind === "APP"
                              ? appCnt
                              : undefined;
                          const meta = getLettresBlockMeta(
                            blk.kind,
                            isArDoc,
                            cnt
                          );
                          const sub = isArDoc ? blk.titleAr : blk.titleFr;
                          const items = isArDoc ? blk.itemsAr : blk.itemsFr;
                          const solRaw = isArDoc
                            ? blk.solutionAr
                            : blk.solutionFr;
                          const profNoteRaw = isArDoc
                            ? blk.profNoteAr
                            : blk.profNoteFr;

                          return (
                            <div key={bIdx} className="space-y-2 avoid-break">
                              <div
                                style={{
                                  borderColor: meta.borderHex,
                                  backgroundColor: meta.bgHex,
                                }}
                                className="rounded-xl border border-s-[5px] p-3.5 space-y-2"
                              >
                                <div
                                  style={{
                                    backgroundColor: meta.badgeBgHex,
                                    color: meta.badgeTextHex,
                                  }}
                                  className="inline-block font-black text-xs px-3 py-0.5 rounded-md"
                                  dangerouslySetInnerHTML={{
                                    __html: renderLettresWorkbookInlineHtml(
                                      sub
                                        ? `${meta.label} — ${sub}`
                                        : meta.label,
                                      effectiveLettresProfEdition
                                    ),
                                  }}
                                />
                                <div
                                  className="text-slate-900 leading-relaxed"
                                  dangerouslySetInnerHTML={{
                                    __html: renderLettresWorkbookRichHtml(
                                      isArDoc ? blk.contentAr : blk.contentFr,
                                      effectiveLettresProfEdition
                                    ),
                                  }}
                                />
                                {items && items.length > 0 && (
                                  <div
                                    className={`grid gap-2 pt-1 ${
                                      blk.multicolsCount === 3
                                        ? "grid-cols-1 md:grid-cols-3"
                                        : blk.multicolsCount === 2
                                        ? "grid-cols-1 md:grid-cols-2"
                                        : "grid-cols-1"
                                    }`}
                                  >
                                    {items.map((it, iIdx) => (
                                      <div
                                        key={iIdx}
                                        className="flex items-start gap-1.5 bg-white/80 rounded-lg px-2.5 py-1.5 border border-slate-200"
                                      >
                                        <span className="font-black text-rose-700 shrink-0">
                                          {iIdx + 1})
                                        </span>
                                        <div
                                          dangerouslySetInnerHTML={{
                                            __html:
                                              renderLettresWorkbookInlineHtml(
                                                it,
                                                effectiveLettresProfEdition
                                              ),
                                          }}
                                        />
                                      </div>
                                    ))}
                                  </div>
                                )}
                                {blk.figureKind && (
                                  <div
                                    className="pt-2"
                                    dangerouslySetInnerHTML={{
                                      __html: sanitizeTrustedSvgMarkup(
                                        buildLettresPedagogicalFigureSvg(
                                          blk.figureKind,
                                          isArDoc
                                        )
                                      ),
                                    }}
                                  />
                                )}
                              </div>

                              {/* منطقة الحل (أسطر منقطة للتلميذ أو الحل الأحمر للأستاذ) */}
                              {blk.answerLinesCount && solRaw && (
                                <div className="rounded-lg border border-rose-300 border-s-4 border-s-rose-600 bg-rose-50/40 p-3">
                                  <div className="font-black text-xs text-rose-900 mb-1">
                                    {isFr ? "Solution ✍" : "الحــل ✍"}
                                  </div>
                                  {effectiveLettresProfEdition ? (
                                    <div
                                      className="text-rose-800 font-semibold"
                                      dangerouslySetInnerHTML={{
                                        __html: renderLettresWorkbookRichHtml(
                                          solRaw,
                                          true
                                        ),
                                      }}
                                    />
                                  ) : (
                                    <div
                                      dangerouslySetInnerHTML={{
                                        __html: renderLettresDottedLinesHtml(
                                          blk.answerLinesCount
                                        ),
                                      }}
                                    />
                                  )}
                                </div>
                              )}

                              {/* توجيه للأستاذ في نسخة الأستاذ فقط */}
                              {effectiveLettresProfEdition && profNoteRaw && (
                                <div className="rounded-lg border border-blue-400 border-s-4 border-s-blue-700 bg-blue-50/80 p-2.5 text-blue-950">
                                  <strong>
                                    {isFr
                                      ? "👨‍🏫 Note pour le professeur : "
                                      : "👨‍🏫 توجيه للأستاذ (المدة / الأخطاء الشائعة) : "}
                                  </strong>
                                  <span
                                    dangerouslySetInnerHTML={{
                                      __html: renderLettresWorkbookInlineHtml(
                                        profNoteRaw,
                                        true
                                      ),
                                    }}
                                  />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ))}

                    {/* جدول خلاصة الدرس المقارن */}
                    <div className="avoid-break rounded-xl border-2 border-blue-800 overflow-hidden bg-white">
                      <div className="bg-rose-700 text-white font-black px-4 py-2 text-sm">
                        {isFr ? "Résumé du chapitre" : "خلاصـة الـدرس"}
                      </div>
                      <table className="w-full border-collapse text-xs md:text-sm">
                        <thead>
                          <tr className="bg-blue-50 text-blue-950 border-b border-blue-200">
                            {(isArDoc
                              ? chap.summaryTable.headersAr
                              : chap.summaryTable.headersFr
                            ).map((h, hIdx) => (
                              <th
                                key={hIdx}
                                className="p-2.5 border-e border-blue-200 text-center font-black"
                                dangerouslySetInnerHTML={{
                                  __html: renderLettresWorkbookInlineHtml(
                                    h,
                                    true
                                  ),
                                }}
                              />
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {(isArDoc
                            ? chap.summaryTable.rowsAr
                            : chap.summaryTable.rowsFr
                          ).map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className={
                                rIdx % 2 === 0 ? "bg-white" : "bg-slate-50"
                              }
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`p-2.5 border-t border-e border-slate-200 text-center ${
                                    cIdx === 0
                                      ? "font-black text-slate-950 bg-slate-50"
                                      : ""
                                  }`}
                                  dangerouslySetInnerHTML={{
                                    __html: renderLettresWorkbookInlineHtml(
                                      cell,
                                      true
                                    ),
                                  }}
                                />
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {/* سلسلة التمارين والامتحانات الجهوية/الوطنية */}
              {(seriesOnly || includeSeriesWithCours) && (
                <div
                  data-sync-section={seriesOnly ? "EXERCISES" : "SOLUTIONS"}
                  className="pt-4 border-t-2 border-dashed border-blue-300 space-y-3"
                >
                  <div className="rounded-xl border-2 border-blue-700 bg-gradient-to-r from-blue-50 to-pink-50 p-3.5">
                    <div className="font-black text-sm md:text-base text-blue-950">
                      {isFr
                        ? "Série d'exercices (Examens Régionaux & Nationaux)"
                        : "سلسلة التمارين (تدريبية ومقتبسة من الامتحانات الجهوية والوطنية)"}
                    </div>
                    <p className="text-xs text-slate-700 mt-1">
                      {isArDoc ? chap.seriesBannerAr : chap.seriesBannerFr}
                    </p>
                  </div>

                  {exList.map((ex, idx) => (
                    <div
                      key={idx}
                      className="avoid-break rounded-xl border-2 border-teal-700 bg-blue-50/20 p-3.5 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 bg-rose-100/80 border border-rose-300 rounded-lg px-3 py-1">
                        <span className="font-black text-slate-950">
                          {isFr ? `Exercice ${idx + 1}` : `تمريـن ${idx + 1}`}
                        </span>
                        <span className="text-xs font-extrabold text-rose-900">
                          {isArDoc ? ex.tagAr : ex.tagFr}
                        </span>
                      </div>
                      <div
                        className="text-slate-900"
                        dangerouslySetInnerHTML={{
                          __html: renderLettresWorkbookRichHtml(
                            isArDoc ? ex.introAr : ex.introFr,
                            effectiveLettresProfEdition
                          ),
                        }}
                      />
                      <ol className="list-decimal list-inside space-y-1 text-slate-900">
                        {(isArDoc ? ex.questionsAr : ex.questionsFr).map(
                          (q, qIdx) => (
                            <li
                              key={qIdx}
                              className="leading-relaxed"
                              dangerouslySetInnerHTML={{
                                __html: renderLettresWorkbookInlineHtml(
                                  q,
                                  effectiveLettresProfEdition
                                ),
                              }}
                            />
                          )
                        )}
                      </ol>

                      {effectiveLettresProfEdition ? (
                        <div className="rounded-lg border border-rose-300 border-s-4 border-s-rose-600 bg-rose-50/70 p-3 space-y-1 text-rose-900">
                          <div className="font-black text-xs">
                            {isFr ? "Corrigé détaillé ✍" : "الحــل المفصل ✍"}
                          </div>
                          <ol className="list-decimal list-inside space-y-1">
                            {(isArDoc ? ex.solutionsAr : ex.solutionsFr).map(
                              (s, sIdx) => (
                                <li
                                  key={sIdx}
                                  className="leading-relaxed"
                                  dangerouslySetInnerHTML={{
                                    __html: renderLettresWorkbookInlineHtml(
                                      s,
                                      true
                                    ),
                                  }}
                                />
                              )
                            )}
                          </ol>
                        </div>
                      ) : (
                        <div
                          dangerouslySetInnerHTML={{
                            __html: renderLettresDottedLinesHtml(
                              ex.answerLinesCount
                            ),
                          }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })()}

      {!onlyPrintEvalGrid &&
        activeModule === "DM_SERIE" &&
        (isDM || (!isKouziberCoursSeriesActive && !isKouziberLettresActive)) && (
        <div className="space-y-8">
          {!onlyPrintSolutions && (
            <>
              {/* جدول توزيع الدروس والأوزان المختارة في الفرض المنزلي أو السلسلة */}
              <div className="space-y-2.5 avoid-break">
                <h4 className="font-extrabold text-sm text-indigo-950 border-b border-slate-200 pb-1.5 flex items-center justify-between">
                  <span>
                    {isDM
                      ? isFr
                        ? `Répartition des chapitres et barème du Devoir Maison (${dmNumber})`
                        : `توزيع الدروس وسلم تنقيط الفرض المنزلي (${dmNumber})`
                      : isFr
                      ? `Chapitres et objectifs ciblés par la Série d'exercices (${dmNumber})`
                      : `الدروس والقدرات المستهدفة في سلسلة التمارين (${dmNumber})`}
                  </span>
                  <span className="text-xs font-bold text-slate-600 tabular-nums">
                    {isDM
                      ? isFr
                        ? `À rendre le : ${dmDueDate}`
                        : `تاريخ الإرجاع: ${dmDueDate}`
                      : isFr
                      ? "Progression ★ / ★★ / ★★★"
                      : "تدرج ★ / ★★ / ★★★"}
                  </span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs">
                  {baseDsLessons.map((item, idx) => {
                    const effW = dmExactWeights[idx] ?? item.weight;
                    const pts = ((effW * 20) / 100)
                      .toFixed(2)
                      .replace(/\.00$/, ".0")
                      .replace(/(\.\d)0$/, "$1");
                    return (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
                      >
                        <div className="font-bold text-slate-900 truncate">
                          {idx + 1}. {isFr ? item.lessonFr : item.lessonAr}
                        </div>
                        <span className="font-mono font-extrabold text-indigo-900 tabular-nums shrink-0">
                          {Math.round(effW)}% {isDM ? `· ${pts} pts` : ""}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {(isDM ? modelsToRender : (["A"] as Array<"A" | "B">)).map(
                (modelCode, modelIdx) => (
                  <div
                    key={modelCode}
                    className={`space-y-6 pt-4 border-t border-slate-300 ${
                      modelIdx > 0 ? "page-break" : ""
                    }`}
                  >
                    <div data-sync-section="HEADER">
                      {renderDocumentHeader(isDM ? modelCode : undefined)}
                    </div>

                    {/* ترويسة نمط الفرض المنزلي والأهداف التكوينية + شارة رمز QR الفريد لصفحة الحل */}
                    {isDM && !isMission && (
                      <div
                        data-sync-section="SPEC_TABLE"
                        style={
                          isAnyKouziberSuiteActive
                            ? {
                                backgroundColor: kouziberPalette.softBgHex,
                                borderColor: kouziberPalette.borderHex,
                              }
                            : undefined
                        }
                        className={`avoid-break rounded-xl p-3.5 space-y-2 ${
                          isAnyKouziberSuiteActive
                            ? "border-2 border-l-[4px] print-exact-color"
                            : "bg-indigo-50/50 border border-indigo-200/90"
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200 pb-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              style={
                                isAnyKouziberSuiteActive
                                  ? {
                                      backgroundColor: kouziberPalette.accentHex,
                                      color: "#ffffff",
                                      borderColor: kouziberPalette.accentHex,
                                    }
                                  : undefined
                              }
                              className={`text-[10.5px] font-black px-2.5 py-0.5 rounded-md border font-mono ${
                                isAnyKouziberSuiteActive
                                  ? ""
                                  : MOROCCAN_DM_PRESETS[moroccanDMType]?.badgeColor ||
                                    "bg-indigo-100 text-indigo-900 border-indigo-300"
                              }`}
                            >
                              {isFr ? "CADRE PÉDAGOGIQUE DU DEVOIR MAISON" : "الهندسة البيداغوجية للفرض المنزلي"}
                            </span>
                            <h5 className="font-black text-xs text-slate-950">
                              {isFr
                                ? MOROCCAN_DM_PRESETS[moroccanDMType]?.titleFr || "Devoir Maison"
                                : MOROCCAN_DM_PRESETS[moroccanDMType]?.titleAr || "فرض منزلي"}
                            </h5>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                            <span>
                              ⏱️ {isFr ? "Temps estimé : " : "المدة التقديرية: "}
                              {MOROCCAN_DM_PRESETS[moroccanDMType]?.estimatedHours || "2h30"}
                            </span>
                            <span>·</span>
                            <span className="text-indigo-900 font-mono">
                              📅 {isFr ? "À rendre le : " : "تاريخ الإرجاع: "}
                              {dmDueDate}
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                          <p className="text-xs text-slate-700 leading-relaxed font-medium flex-1">
                            {isFr
                              ? MOROCCAN_DM_PRESETS[moroccanDMType]?.descriptionFr
                              : MOROCCAN_DM_PRESETS[moroccanDMType]?.descriptionAr}
                          </p>
                          <HomeworkSolutionQrCard
                            homeworkId={activeHomeworkDocId}
                            dmNumber={dmNumber}
                            titleAr={customDocTitle || `الفرض المنزلي ${dmNumber}`}
                            dueDate={dmDueDate}
                            trackCode={track.code}
                            trackTitleAr={track.labelAr}
                            trackTitleFr={track.labelFr}
                            semester={sem}
                            moroccanDMType={moroccanDMType}
                            docLang={isFr ? "FR" : "AR"}
                            variationSeed={variationSeed}
                            system={system}
                            compactHeaderBadge={true}
                            onOpenSolutionPage={onOpenHomeworkSolutionPage}
                          />
                        </div>
                      </div>
                    )}

                    {/* كبسولة ملخص الدرس التذكيري (Fiche Mémo Express) في مقدمة سلسلة التمارين بألوان هادئة وباردة */}
                    {!isDM && includeLessonMemo && baseDsLessons.length > 0 && (() => {
                      const memo = getMoroccanLessonMemo(baseDsLessons[0]);
                      return (
                        <div className="avoid-break border border-slate-300 rounded-xl p-4 bg-slate-50/60 space-y-3 shadow-2xs">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                            <div className="flex items-center gap-2">
                              <span className="bg-slate-900 text-cyan-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black flex items-center gap-1">
                                <span className="font-serif">∫</span>
                                <span>{isFr ? "FICHE MÉMO" : "كبسولة التذكير بالدرس"}</span>
                              </span>
                              <h4 className="font-black text-xs text-slate-950">
                                {isFr
                                  ? `Rappel Essentiel du Cours & Formules Clés : ${memo.lessonTitleFr}`
                                  : `تذكير مركز بالمعارف والخاصيات الأساسية: ${memo.lessonTitleAr}`}
                              </h4>
                            </div>
                            <span className="text-[11px] font-bold text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded">
                              {isFr ? "Cadre de Référence MEN" : "وفق الأطر المرجعية المغربية"}
                            </span>
                          </div>

                          {/* المفهوم والتعريف المحوري */}
                          <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-800 leading-relaxed font-medium">
                            <span className="font-black text-slate-950 ml-1">
                              {isFr ? "📌 Définition & Concept clé : " : "📌 المفهوم والتعريف المحوري: "}
                            </span>
                            <span><MathText text={isFr ? memo.coreDefinitionFr : memo.coreDefinitionAr} /></span>
                          </div>

                          {/* الصيغ والخاصيات الأساسية */}
                          <div className="space-y-1.5">
                            <div className="font-extrabold text-[11.5px] text-slate-900 flex items-center gap-1.5">
                              <span className="font-serif text-cyan-700 font-black">∑</span>
                              <span>
                                {isFr
                                  ? "Formules et propriétés fondamentales à mobiliser :"
                                  : "الصيغ والخاصيات الجوهرية للدرس:"}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                              {(isFr ? memo.essentialFormulasFr : memo.essentialFormulasAr).map((f, fIdx) => (
                                <div
                                  key={fIdx}
                                  className="bg-white p-2 rounded-lg border border-slate-200 text-slate-800 font-mono text-[11px] flex items-center gap-1.5"
                                >
                                  <span className="text-teal-600 font-bold shrink-0">✓</span>
                                  <span className="overflow-x-auto select-text"><MathText text={f} inline /></span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* الهفوات الشائعة وتوجيه المفتش */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 text-[11px]">
                            <div className="bg-rose-50/70 border border-rose-200 rounded-lg p-2.5 space-y-1 text-rose-950">
                              <div className="font-black flex items-center gap-1">
                                <span>⚠️</span>
                                <span>{isFr ? "Erreurs fréquentes à éviter :" : "أخطاء وهفوات شائعة ينبغي تجنبها:"}</span>
                              </div>
                              <ul className="list-disc list-inside space-y-0.5 text-[10.5px] text-rose-900">
                                {(isFr ? memo.commonPitfallsFr : memo.commonPitfallsAr).map((p, pIdx) => (
                                  <li key={pIdx}>{p}</li>
                                ))}
                              </ul>
                            </div>

                            <div className="bg-teal-50/70 border border-teal-200 rounded-lg p-2.5 space-y-1 text-teal-950">
                              <div className="font-black flex items-center gap-1">
                                <span className="font-serif font-black text-teal-700">∂</span>
                                <span>{isFr ? "Conseil de l'Inspecteur Pédagogique :" : "توجيه وتوصية المفتش التربوي:"}</span>
                              </div>
                              <div className="text-[10.5px] text-teal-900 leading-relaxed font-medium">
                                <MathText text={isFr ? memo.inspectorAdviceFr : memo.inspectorAdviceAr} />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    <div
                      data-sync-section="EXERCISES-CONTAINER"
                      className="exercises-container space-y-6"
                    >
                      {!isDM && (
                        /* كبسولة المسارات الفارقية A/B/C لتوجيه المتعلمين داخل السلسلة */
                        <div className="avoid-break p-3 rounded-xl bg-slate-900 text-white space-y-2 border border-slate-700">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-1.5 text-xs font-black">
                            <span className="text-amber-300 flex items-center gap-1.5">
                              <span>🎯</span>
                              <span>{isFr ? "Parcours d'Apprentissage Différenciés (Série TD) :" : "المسارات الفارقية الموجهة للسلسلة (حسب مستوى التحكم):"}</span>
                            </span>
                            <span className="font-mono text-[10px] text-slate-400">Socle → Maîtrise → Excellence</span>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[10.5px]">
                            <div className="bg-slate-800/90 p-2 rounded-lg border border-sky-800 space-y-0.5">
                              <span className="font-bold text-sky-300 block">{isFr ? "Parcours A (Socle) :" : "مسار الأساسيات (A):"}</span>
                              <span className="text-slate-300">{isFr ? "Exercices 1, 2 et 3 — Automatismes" : "التمارين 1 و 2 و 3 — أوتوماتيزمات وتطبيق مباشر"}</span>
                            </div>
                            <div className="bg-slate-800/90 p-2 rounded-lg border border-emerald-800 space-y-0.5">
                              <span className="font-bold text-emerald-300 block">{isFr ? "Parcours B (Maîtrise) :" : "مسار التمكين (B):"}</span>
                              <span className="text-slate-300">{isFr ? "Exercices 2, 3, 4 et 5 — Méthodes types" : "التمارين 2 و 3 و 4 و 5 — طرائق ونمط الامتحان"}</span>
                            </div>
                            <div className="bg-slate-800/90 p-2 rounded-lg border border-amber-800 space-y-0.5">
                              <span className="font-bold text-amber-300 block">{isFr ? "Parcours C (Excellence) :" : "مسار التميز (C):"}</span>
                              <span className="text-slate-300">{isFr ? "Exercices 4, 5 et 6 — Défis & Olympiades" : "التمارين 4 و 5 و 6 — استمثال وتحدي الأولمبياد"}</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {!isDM ? (
                        /* نمط سلسلة التمارين (Série TD) : توليد وعرض التمارين بالعدد الذي حدده الأستاذ (serieExerciseCount) */
                        generateCustomCountSerieExercises(baseDsLessons, serieExerciseCount, modelCode).map((block, exIdx) => {
                          const activeQs = isFr ? block.questionsFr : block.questionsAr;
                          const associatedLesson = baseDsLessons[exIdx % Math.max(1, baseDsLessons.length)];
                          const blockCorr = generateSerieBlockCorrection(
                            block,
                            exIdx,
                            associatedLesson,
                            modelCode
                          );
                          const dmGgbResource = getAutoGeoGebraResourceForLesson(
                            associatedLesson,
                            geoGebraResourcesMap,
                            autoAttachGeoGebra
                          );

                          const customTitle = customExerciseTitles[exIdx]?.trim();
                          const defaultTitle = isFr
                            ? (block.badgeFr || `Exercice ${exIdx + 1} : ${associatedLesson.lessonFr}`)
                            : (block.badgeAr || `التمرين ${exIdx + 1} : ${associatedLesson.lessonAr}`);

                          const serieBranchTheme = enableBranchColorGradient
                            ? branchColorMode === "AUTO_BY_LESSON"
                              ? detectLessonBranchTheme(associatedLesson)
                              : resolveBranchColorTheme(branchColorMode, [associatedLesson])
                            : null;

                          return (
                            <div
                              key={exIdx}
                              id={`reading-mode-exercise-${exIdx + 1}`}
                              data-reading-exercise-anchor={`reading-mode-exercise-${exIdx + 1}`}
                              data-exercise-icon-type={resolveLessonHeaderIcon(associatedLesson)?.id || "FUNCTION"}
                              style={
                                serieBranchTheme
                                  ? { borderColor: serieBranchTheme.borderHex }
                                  : undefined
                              }
                              className={`avoid-break space-y-4 ${effectiveExerciseBoxClass} ${
                                serieBranchTheme ? "branch-themed-card" : ""
                              }`}
                            >
                              <div
                                style={
                                  serieBranchTheme
                                    ? latexPackageTheme === "TCOLORBOX"
                                      ? {
                                          backgroundImage:
                                            serieBranchTheme.vividBannerGradientCss,
                                          borderColor: serieBranchTheme.borderHex,
                                        }
                                      : {
                                          backgroundImage:
                                            serieBranchTheme.headerGradientCss,
                                          borderColor: serieBranchTheme.borderHex,
                                        }
                                    : undefined
                                }
                                className={`${effectiveExerciseHeaderClass} print-exact-color ${
                                  serieBranchTheme
                                    ? latexPackageTheme === "TCOLORBOX"
                                      ? "rounded-lg px-3 py-2 border text-white shadow-2xs"
                                      : "rounded-lg px-2.5 py-1.5 border"
                                    : ""
                                }`}
                              >
                                <div className="flex flex-wrap items-center gap-2">
                                  <LessonHeaderIconBadge
                                    lesson={associatedLesson}
                                    isDarkHeader={
                                      Boolean(serieBranchTheme) &&
                                      latexPackageTheme === "TCOLORBOX"
                                    }
                                    isFr={isFr}
                                    showReadingModeTypeLabel={readingModeConfig.enabled}
                                  />
                                  <span className="bg-indigo-950 text-amber-300 text-[11px] font-mono px-2.5 py-0.5 rounded font-black">
                                    {isFr ? `EX ${exIdx + 1}` : `التمرين ${exIdx + 1}`}
                                  </span>
                                  <span
                                    style={
                                      serieBranchTheme
                                        ? latexPackageTheme === "TCOLORBOX"
                                          ? { color: "#ffffff" }
                                          : { color: serieBranchTheme.accentColorHex }
                                        : undefined
                                    }
                                    className={`text-sm font-extrabold ${exerciseTitleCalligraphyClass}`}
                                  >
                                    {customTitle || defaultTitle}
                                  </span>
                                  {serieBranchTheme && (
                                    <span
                                      style={
                                        latexPackageTheme === "TCOLORBOX"
                                          ? undefined
                                          : {
                                              backgroundColor: serieBranchTheme.softBgHex,
                                              color: serieBranchTheme.accentColorHex,
                                              borderColor: serieBranchTheme.borderHex,
                                            }
                                      }
                                      className={
                                        latexPackageTheme === "TCOLORBOX"
                                          ? "text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/15 text-amber-200 border border-white/25"
                                          : "text-[10px] font-extrabold px-2 py-0.5 rounded border"
                                      }
                                    >
                                      {serieBranchTheme.iconSymbol}{" "}
                                      {isFr
                                        ? serieBranchTheme.shortLabelFr
                                        : serieBranchTheme.shortLabelAr}
                                    </span>
                                  )}
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-amber-400 font-mono tracking-widest text-xs font-black">
                                    {block.stars}
                                  </span>
                                  {block.partPoints && (
                                    <span className="font-mono text-xs font-bold text-indigo-900 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                                      {block.partPoints} {isFr ? "pts" : "ن"}
                                    </span>
                                  )}
                                </div>
                              </div>

                              <ol className="list-none space-y-2 text-xs text-slate-800 leading-relaxed">
                                {activeQs.map((q, qIdx) => (
                                  <li key={qIdx} className="space-y-1">
                                    <span className="font-medium"><MathText text={q} /></span>
                                    {isBi && block.questionsFr[qIdx] && (
                                      <div
                                        dir="ltr"
                                        className="text-left text-slate-600 italic mt-0.5 pl-4 font-normal"
                                      >
                                        <MathText text={block.questionsFr[qIdx]} />
                                      </div>
                                    )}
                                    {includeAnswerWorkspace &&
                                      renderStudentAnswerWorkspace(
                                        qIdx === 0 ? "N1" : qIdx === 1 ? "N2" : "N3",
                                        undefined,
                                        true,
                                        {
                                          questionText: q,
                                          solutionText: isFr
                                            ? blockCorr.solutions[qIdx]?.solutionTextFr
                                            : blockCorr.solutions[qIdx]?.solutionTextAr,
                                          points: blockCorr.solutions[qIdx]?.bareme,
                                          workspaceId: `serie_ex_${exIdx}_q_${qIdx}`,
                                        }
                                      )}
                                  </li>
                                ))}
                              </ol>

                              {includeHints && block.hintAr && (
                                <div className="pt-2 border-t border-slate-200/80 text-[11px] text-indigo-900 italic font-medium flex items-center gap-1.5 bg-indigo-50/50 p-2 rounded-lg">
                                  <span>💡</span>
                                  <span><MathText text={isFr ? block.hintFr : block.hintAr} inline /></span>
                                </div>
                              )}

                              {dmGgbResource && (
                                <GeoGebraFigureCard
                                  resource={dmGgbResource}
                                  lesson={associatedLesson}
                                  exerciseNumber={exIdx + 1}
                                  isFr={isFr}
                                  isBi={isBi}
                                  onResourceUpdated={(updated) =>
                                    onUpdateGeoGebraResource?.(
                                      associatedLesson.lessonFr || `${associatedLesson.weight}-${exIdx}`,
                                      updated
                                    )
                                  }
                                />
                              )}

                              {/* الأشكال الهندسية والرسوم التوضيحية المندرجة في تمرين السلسلة */}
                              {insertedFigures
                                .filter(
                                  (f) =>
                                    f.exerciseId === `serie_ex_${exIdx}` ||
                                    f.exerciseId === `ex_${exIdx}` ||
                                    f.exerciseId === associatedLesson.lessonFr
                                )
                                .map((fig) => (
                                  <InsertedFigureCard
                                    key={fig.id}
                                    figure={fig}
                                    isInlineEditable={isInlineEditable}
                                    isFr={isFr}
                                    onUpdateFigure={onUpdateFigure}
                                    onDeleteFigure={onDeleteFigure}
                                  />
                                ))}

                              {renderExerciseFigureDropZone(`serie_ex_${exIdx}`)}

                              {includeDetailedSolutions &&
                                solutionDisplayMode === "INLINE_PER_EXERCISE" &&
                                renderDetailedCorrectionCard(blockCorr, true)}

                              {renderExerciseSolutionQrElement(`serie_ex_${exIdx}`, exIdx, "BOTTOM") ||
                                renderExerciseSolutionQrElement(`ex_${exIdx}`, exIdx, "BOTTOM")}
                            </div>
                          );
                        })
                      ) : (
                        /* نمط الفرض المنزلي (Devoir Maison) : تنظيم بيداغوجي شامل يربط الدروس بمسائل توليفية */
                        baseDsLessons.map((lesson, idx) => {
                          const effW = dmExactWeights[idx] ?? lesson.weight;
                          const exPoints = ((effW * 20) / 100)
                            .toFixed(2)
                            .replace(/\.00$/, ".0")
                            .replace(/(\.\d)0$/, "$1");
                          const blocks = getSerieAndDMExercises(
                            lesson,
                            dmSubType,
                            modelCode,
                            variationSeed,
                            dsQuestionDensity,
                            shuffleQuestions
                          );
                          const dmGgbResource = getAutoGeoGebraResourceForLesson(
                            lesson,
                            geoGebraResourcesMap,
                            autoAttachGeoGebra
                          );

                          const dmBranchTheme = enableBranchColorGradient
                            ? branchColorMode === "AUTO_BY_LESSON"
                              ? detectLessonBranchTheme(lesson)
                              : resolveBranchColorTheme(branchColorMode, [lesson])
                            : null;

                          return (
                            <div
                              key={idx}
                              id={`reading-mode-exercise-${idx + 1}`}
                              data-reading-exercise-anchor={`reading-mode-exercise-${idx + 1}`}
                              data-exercise-icon-type={resolveLessonHeaderIcon(lesson)?.id || "FUNCTION"}
                              style={
                                dmBranchTheme
                                  ? { borderColor: dmBranchTheme.borderHex }
                                  : undefined
                              }
                              className={`avoid-break space-y-4 ${effectiveExerciseBoxClass} ${
                                dmBranchTheme ? "branch-themed-card" : ""
                              }`}
                            >
                              <div
                                style={
                                  dmBranchTheme
                                    ? latexPackageTheme === "TCOLORBOX"
                                      ? {
                                          backgroundImage:
                                            dmBranchTheme.vividBannerGradientCss,
                                          borderColor: dmBranchTheme.borderHex,
                                        }
                                      : {
                                          backgroundImage:
                                            dmBranchTheme.headerGradientCss,
                                          borderColor: dmBranchTheme.borderHex,
                                        }
                                    : undefined
                                }
                                className={`${effectiveExerciseHeaderClass} print-exact-color ${
                                  dmBranchTheme
                                    ? latexPackageTheme === "TCOLORBOX"
                                      ? "rounded-lg px-3 py-2 border text-white shadow-2xs"
                                      : "rounded-lg px-2.5 py-1.5 border"
                                    : ""
                                }`}
                              >
                                <div className="flex flex-wrap items-center gap-2">
                                  <LessonHeaderIconBadge
                                    lesson={lesson}
                                    isDarkHeader={
                                      Boolean(dmBranchTheme) &&
                                      latexPackageTheme === "TCOLORBOX"
                                    }
                                    isFr={isFr}
                                    showReadingModeTypeLabel={readingModeConfig.enabled}
                                  />
                                  {dmBranchTheme && !resolveLessonHeaderIcon(lesson) && (
                                    <span className="w-6 h-6 rounded-md bg-white/20 text-amber-200 border border-white/30 inline-flex items-center justify-center font-serif text-xs font-black">
                                      {dmBranchTheme.iconSymbol}
                                    </span>
                                  )}
                                  <span
                                    style={
                                      dmBranchTheme
                                        ? latexPackageTheme === "TCOLORBOX"
                                          ? { color: "#ffffff" }
                                          : { color: dmBranchTheme.accentColorHex }
                                        : undefined
                                    }
                                    className={exerciseTitleCalligraphyClass}
                                  >
                                    {customExerciseTitles[idx]?.trim()
                                      ? customExerciseTitles[idx].trim()
                                      : isFr
                                      ? `Problème ${idx + 1} : ${lesson.lessonFr}`
                                      : `التمرين التوليفي ${idx + 1} : ${lesson.lessonAr}`}
                                  </span>
                                  {dmBranchTheme && (
                                    <span
                                      style={
                                        latexPackageTheme === "TCOLORBOX"
                                          ? undefined
                                          : {
                                              backgroundColor: dmBranchTheme.softBgHex,
                                              color: dmBranchTheme.accentColorHex,
                                              borderColor: dmBranchTheme.borderHex,
                                            }
                                      }
                                      className={
                                        latexPackageTheme === "TCOLORBOX"
                                          ? "text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/15 text-amber-200 border border-white/25"
                                          : "text-[10px] font-extrabold px-2 py-0.5 rounded border"
                                      }
                                    >
                                      {isFr
                                        ? dmBranchTheme.branchBadgeFr
                                        : dmBranchTheme.branchBadgeAr}
                                    </span>
                                  )}
                                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200">
                                    {isFr
                                      ? MOROCCAN_DM_PRESETS[moroccanDMType]?.titleFr
                                      : MOROCCAN_DM_PRESETS[moroccanDMType]?.titleAr}
                                  </span>
                                </div>
                                <span className="font-mono font-bold text-indigo-900 bg-indigo-50 px-2.5 py-0.5 rounded-md tabular-nums text-xs">
                                  {exPoints} {isFr ? "points" : "نقط"} ({lesson.weight}%)
                                </span>
                              </div>

                              <div className="space-y-4">
                                {blocks.map((block, bIdx) => {
                                  const activeQs = isFr
                                    ? block.questionsFr
                                    : block.questionsAr;
                                  const blockCorr = generateSerieBlockCorrection(
                                    block,
                                    bIdx,
                                    lesson,
                                    modelCode
                                  );

                                  return (
                                    <div
                                      key={bIdx}
                                      className="p-3.5 rounded-lg bg-slate-50/70 border border-slate-200/90 space-y-2"
                                    >
                                      <div className="flex items-center justify-between text-xs font-extrabold text-slate-900 border-b border-slate-200/70 pb-1.5">
                                        <span>
                                          {isFr ? block.badgeFr : block.badgeAr}
                                        </span>
                                        <span className="text-amber-600 font-mono tracking-widest">
                                          {block.stars}
                                        </span>
                                      </div>

                                      <ol className="list-decimal list-inside space-y-2 text-xs text-slate-800 leading-relaxed">
                                        {activeQs.map((q, qIdx) => {
                                          const rawPartPts = isDM
                                            ? Number(block.partPoints || ((effW * 20) / 100) * (bIdx === 0 ? 0.25 : bIdx === 1 ? 0.45 : 0.3))
                                            : (bIdx === 0 ? 2.5 : bIdx === 1 ? 3.0 : bIdx === 2 ? 3.5 : 4.5);
                                          const roundedPartPts = Math.max(0.25, Math.round(rawPartPts * 4) / 4);
                                          const partWeightPct = roundedPartPts * 5;
                                          const partQMetas = getQuestionBaremesAndLevels(
                                            partWeightPct,
                                            Math.max(1, activeQs.length),
                                            n1,
                                            n2,
                                            n3,
                                            bIdx === 0 ? lesson.customQuestionBaremes : undefined,
                                            bIdx === 0 ? lesson.customQuestionLevels : undefined
                                          );
                                          const qMeta = partQMetas[qIdx];
                                          const rawFallbackPts = (blockCorr.solutions[qIdx]?.bareme || "1.0")
                                            .replace(/\s*(?:pt|pts|ن)\s*$/i, "")
                                            .trim();
                                          const fallbackLvl =
                                            qMeta?.level ||
                                            (bIdx === 0 ? "N1" : bIdx === 1 ? "N2" : "N3");
                                          const displayPts = qMeta?.points || rawFallbackPts;
                                          return (
                                          <li key={qIdx} className="space-y-1">
                                            <div className="inline">
                                              <span><MathText text={q} /></span>
                                              {showQuestionBareme && (
                                                <span className="inline-block mx-2 font-mono text-[10.5px] font-bold text-indigo-900 tabular-nums">
                                                  [{displayPts} {isFr ? "pt" : "ن"} · {fallbackLvl}]
                                                </span>
                                              )}
                                            </div>
                                            {isBi && block.questionsFr[qIdx] && (
                                              <div
                                                dir="ltr"
                                                className="text-left text-slate-600 italic mt-0.5 pl-4"
                                              >
                                                <MathText text={block.questionsFr[qIdx]} />
                                              </div>
                                            )}
                                            {includeAnswerWorkspace &&
                                              renderStudentAnswerWorkspace(
                                                fallbackLvl,
                                                undefined,
                                                true,
                                                {
                                                  questionText: q,
                                                  solutionText: isFr
                                                    ? blockCorr.solutions[qIdx]?.solutionTextFr
                                                    : blockCorr.solutions[qIdx]?.solutionTextAr,
                                                  points: displayPts,
                                                  workspaceId: `dm_ex_${idx}_b_${bIdx}_q_${qIdx}`,
                                                }
                                              )}
                                          </li>
                                          );
                                        })}
                                      </ol>

                                      {includeHints && (
                                        <div className="pt-1.5 border-t border-slate-200/80 text-[11px] text-indigo-900 italic font-medium">
                                          💡 <MathText text={isFr ? block.hintFr : block.hintAr} inline />
                                        </div>
                                      )}

                                      {includeDetailedSolutions &&
                                        solutionDisplayMode === "INLINE_PER_EXERCISE" &&
                                        renderDetailedCorrectionCard(blockCorr, true)}
                                    </div>
                                  );
                                })}
                              </div>

                              {dmGgbResource && (
                                <GeoGebraFigureCard
                                  resource={dmGgbResource}
                                  lesson={lesson}
                                  exerciseNumber={idx + 1}
                                  isFr={isFr}
                                  isBi={isBi}
                                  onResourceUpdated={(updated) =>
                                    onUpdateGeoGebraResource?.(
                                      lesson.lessonFr || `${lesson.weight}-${idx}`,
                                      updated
                                    )
                                  }
                                />
                              )}

                              {/* الأشكال الهندسية والرسوم التوضيحية المندرجة في الفرض المنزلي */}
                              {insertedFigures
                                .filter(
                                  (f) =>
                                    f.exerciseId === `dm_${idx}` ||
                                    f.exerciseId === lesson.lessonFr
                                )
                                .map((fig) => (
                                  <InsertedFigureCard
                                    key={fig.id}
                                    figure={fig}
                                    isInlineEditable={isInlineEditable}
                                    isFr={isFr}
                                    onUpdateFigure={onUpdateFigure}
                                    onDeleteFigure={onDeleteFigure}
                                  />
                                ))}

                              {renderExerciseFigureDropZone(`dm_${idx}`)}

                              {renderExerciseSolutionQrElement(`dm_${idx}`, idx, "BOTTOM") ||
                                renderExerciseSolutionQrElement(`ex_${idx}`, idx, "BOTTOM")}
                            </div>
                          );
                        })
                      )}
                    </div>

                    {/* شبكة التقويم الذاتي للمتعلم وبطاقة تسليم الفرض المنزلي (تطوير إنتاج الفروض المنزلية) */}
                    {includeSelfEvalGrid && (
                      <div className="avoid-break border border-slate-300 rounded-xl p-4 bg-slate-50/50 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                          <h5 className="font-extrabold text-xs text-indigo-950">
                            {isDM
                              ? isFr
                                ? "Grille d'Auto-Évaluation de l'Élève & Coupon de Remise du Devoir Maison"
                                : "شبكة التقويم الذاتي للتلميذ وبطاقة تتبع وتسليم الفرض المنزلي"
                              : isFr
                              ? "Bilan d'Auto-Positionnement par Compétences (Série TD)"
                              : "شبكة التقويم الذاتي لتتبع التحكم في قدرات السلسلة"}
                          </h5>
                          <span className="text-[11px] font-mono font-bold text-slate-600 tabular-nums">
                            {isDM
                              ? isFr
                                ? `Date limite : ${dmDueDate}`
                                : `آخر أجل للإرجاع: ${dmDueDate}`
                              : "Auto-Diagnostic"}
                          </span>
                        </div>

                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse border border-slate-300 text-[11px] bg-white">
                            <thead>
                              <tr className="bg-slate-100 text-slate-900">
                                <th className="border border-slate-300 p-1.5 text-start">
                                  {isFr
                                    ? "Capacité / Compétence mathématique ciblée"
                                    : dmSubType === "SERIE_TD"
                                  ? "القدرة الرياضياتية المستهدفة في سلسلة التمارين"
                                  : "القدرة الرياضياتية المستهدفة في الفرض المنزلي"}
                                </th>
                                <th className="border border-slate-300 p-1.5 text-center w-24">
                                  {isFr ? "Acquis (A)" : "متحكم (أ)"}
                                </th>
                                <th className="border border-slate-300 p-1.5 text-center w-28">
                                  {isFr ? "En cours (EC)" : "في طور التحكم"}
                                </th>
                                <th className="border border-slate-300 p-1.5 text-center w-24">
                                  {isFr ? "Non acquis" : "يحتاج لدعم"}
                                </th>
                                {isDM && (
                                  <th className="border border-slate-300 p-1.5 text-center w-24">
                                    {isFr ? "Note Prof." : "نقطة الأستاذ"}
                                  </th>
                                )}
                              </tr>
                            </thead>
                            <tbody>
                              {baseDsLessons.map((l, lIdx) => {
                                const effW = dmExactWeights[lIdx] ?? l.weight;
                                const pts = ((effW * 20) / 100)
                                  .toFixed(2)
                                  .replace(/\.00$/, ".0")
                                  .replace(/(\.\d)0$/, "$1");
                                const cap = isFr
                                  ? l.capacitiesFr[0] || l.lessonFr
                                  : l.capacitiesAr[0] || l.lessonAr;
                                return (
                                  <tr key={lIdx}>
                                    <td className="border border-slate-300 p-1.5 font-medium text-slate-800">
                                      <span className="font-bold text-slate-950">
                                        {lIdx + 1}. {isFr ? l.lessonFr : l.lessonAr} :
                                      </span>{" "}
                                      {cap}
                                    </td>
                                    <td className="border border-slate-300 p-1.5 text-center font-mono text-slate-400">
                                      [ &nbsp; ]
                                    </td>
                                    <td className="border border-slate-300 p-1.5 text-center font-mono text-slate-400">
                                      [ &nbsp; ]
                                    </td>
                                    <td className="border border-slate-300 p-1.5 text-center font-mono text-slate-400">
                                      [ &nbsp; ]
                                    </td>
                                    {isDM && (
                                      <td className="border border-slate-300 p-1.5 text-center font-mono font-bold tabular-nums text-indigo-950">
                                        .... / {pts}
                                      </td>
                                    )}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>

                        {isDM && (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-[11px] text-slate-700 font-semibold">
                            <div>
                              {isFr
                                ? "Engagement d'intégrité (Travail personnel) : [  ] Oui"
                                : "التزام العمل الشخصي والأمانة العلمية: [  ] نعم"}
                            </div>
                            <div>
                              {isFr
                                ? "Difficultés rencontrées : ........................................"
                                : "الصعوبات المصادفة أثناء الإنجاز: ............................"}
                            </div>
                            <div className="text-end">
                              {isFr
                                ? "Visa du Professeur / Parents : ...................."
                                : "توقيع الأستاذ / ولي الأمر: ...................."}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* ميثاق الفرض المنزلي وعقد الالتزام بالعمل الذاتي والتكويني */}
                    {includeDMContract && isDM && (
                      <div className="avoid-break border border-slate-300 rounded-xl p-4 bg-white space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                          <h5 className="font-black text-xs text-indigo-950 flex items-center gap-1.5">
                            <span>📜</span>
                            <span>
                              {isFr
                                ? "Charte d'Engagement & Contrat de Travail Personnel à Domicile"
                                : "ميثاق الفرض المنزلي وعقد الالتزام بالعمل الذاتي"}
                            </span>
                          </h5>
                          <span className="text-[10.5px] text-slate-500 font-mono">
                            {isFr
                              ? "Orientations Pédagogiques & Critères Formatifs"
                              : "التوجيهات التربوية الرسمية ومعايير التقويم التكويني"}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-bold text-slate-900">
                              1. {isFr ? "Rigueur & Rédaction" : "جودة التحرير والتنظيم"}
                            </div>
                            <p className="text-[10.5px] text-slate-600 leading-relaxed">
                              {isFr
                                ? "Soigner la clarté des raisonnements, encadrer les résultats et numéroter rigoureusement chaque question."
                                : "احترام تسلسل الأسئلة وتأطير النتائج النهائية والكتابة بخط واضح مقروء وتجنب التشطيب."}
                            </p>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-bold text-slate-900">
                              2. {isFr ? "Autonomie & Recherche" : "البحث والتكوين الذاتي"}
                            </div>
                            <p className="text-[10.5px] text-slate-600 leading-relaxed">
                              {isFr
                                ? "Exploiter les ressources officielles, GeoGebra et formuler des démarches déductives personnelles."
                                : "توظيف الكتاب المدرسي والبرمجيات التفاعلية للتحقق من التخمينات قبل صياغة البرهان الجبري."}
                            </p>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                            <div className="font-bold text-slate-900">
                              3. {isFr ? "Feedback Formatif de l'Enseignant" : "الملاحظات التكوينية وتوجيه الأستاذ"}
                            </div>
                            <div className="h-10 border-b border-dotted border-slate-300 text-[10px] text-slate-400 italic flex items-end">
                              {isFr
                                ? "Points forts constatés & pistes de remédiation..."
                                : "المكتسبات المتحكم فيها ومجالات المعالجة والدعم..."}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                    {/* بطاقة رمز الاستجابة السريعة (QR Code) الفريد الخاص بالفرض المنزلي للولوج المباشر لصفحة الحل النموذجي */}
                    {isDM && (
                      <HomeworkSolutionQrCard
                        homeworkId={activeHomeworkDocId}
                        dmNumber={dmNumber}
                        titleAr={customDocTitle || `الفرض المنزلي ${dmNumber}`}
                        dueDate={dmDueDate}
                        trackCode={track.code}
                        trackTitleAr={track.labelAr}
                        trackTitleFr={track.labelFr}
                        semester={sem}
                        moroccanDMType={moroccanDMType}
                        docLang={isFr ? "FR" : "AR"}
                        variationSeed={variationSeed}
                        system={system}
                        onOpenSolutionPage={onOpenHomeworkSolutionPage}
                      />
                    )}
                  </div>
                )
              )}

              {(showAnswerKey || onlyPrintSolutions) && (
                <div
                  id="homework-solution-sheet"
                  data-sync-section="SOLUTIONS"
                  className="avoid-break space-y-3 pt-4 border-t-2 border-dashed border-slate-300"
                >
                  {/* شريط ترويسة صفحة الحل النموذجي للفرض المنزلي عند فتحها مباشرة عبر مسح رمز QR */}
                  {isDM && (
                    <div className="bg-emerald-950 text-white rounded-xl p-3.5 border-2 border-emerald-700 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded font-mono">
                            {generateHomeworkAssignmentVerificationCode({
                              homeworkId: activeHomeworkDocId,
                              dmNumber,
                              dueDate: dmDueDate,
                              trackCode: track.code,
                              semester: sem,
                              moroccanDMType,
                              variationSeed,
                            })}
                          </span>
                          <h4 className="font-black text-sm text-white">
                            {isFr
                              ? `Page Officielle du Corrigé Détaillé — Devoir Maison (${dmNumber})`
                              : `صفحة التصحيح النموذجي المفصل وسلم التنقيط — الفرض المنزلي (${dmNumber})`}
                          </h4>
                        </div>
                        <p className="text-[11px] text-emerald-200">
                          {isFr
                            ? `${track.labelFr} · Semestre ${sem} · Date de remise : ${dmDueDate}`
                            : `${track.labelAr} · الدورة ${sem === "S1" ? "الأولى" : "الثانية"} · تاريخ الإرجاع: ${dmDueDate}`}
                        </p>
                      </div>

                      {onlyPrintSolutions && onExitHomeworkSolutionOnlyMode && (
                        <button
                          type="button"
                          onClick={onExitHomeworkSolutionOnlyMode}
                          className="no-print px-3 py-1.5 rounded-lg bg-white hover:bg-emerald-50 text-emerald-950 text-xs font-black transition cursor-pointer shadow-xs"
                        >
                          {isFr
                            ? "← Afficher le Sujet Complet du Devoir Maison"
                            : "← العودة لعرض موضوع الفرض المنزلي كاملاً"}
                        </button>
                      )}
                    </div>
                  )}

                  {isDM && isBeforeDueDate && !unlockFullSolutionEarly && (
                    <div className="p-4 rounded-xl bg-amber-50 border-2 border-amber-300 text-slate-800 space-y-3 no-print mb-2">
                      <div className="flex items-center justify-between gap-2 border-b border-amber-200 pb-2">
                        <div className="flex items-center gap-2 text-amber-900 font-black text-xs sm:text-sm">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping shrink-0" />
                          <span>
                            {isFr
                              ? `🔒 Solution complète verrouillée jusqu'au : ${dmDueDate}`
                              : `🔒 الحل النموذجي المفصل مقفل مؤقتاً إلى غاية أجل الإرجاع: ${dmDueDate}`}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setUnlockFullSolutionEarly(true)}
                          className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-[10.5px] cursor-pointer shadow-xs"
                          title="كشف الحل النموذجي الكامل للأستاذ"
                        >
                          {isFr ? "Déverrouiller pour l'Enseignant" : "كشف الحل للأستاذ (Teacher Override)"}
                        </button>
                      </div>
                      <p className="text-[11.5px] text-amber-950 leading-relaxed">
                        {isFr
                          ? "Conformément aux directives pédagogiques, les indices méthodologiques progressifs sont affichés ci-dessous pour guider l'élève dans sa recherche sans divulguer la solution complète avant la remise des copies."
                          : "طبقاً للتوجيهات البيداغوجية، يتم عرض الإرشادات المنهجية والتلميحات المتدرجة لمساعدة التلميذ على التفكير والبحث الشخصي دون إفساد فرصة الإنجاز الذاتي للفرض المنزلي."}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
                        <div className="p-2.5 rounded-lg bg-white border border-amber-200 shadow-2xs space-y-1">
                          <div className="font-black text-amber-900 text-[11px]">💡 إرشاد 1: فكرة الانطلاق</div>
                          <div className="text-[10.5px] text-slate-600">حدد مجموعة التعريف وحاول كتابة المتطابقة أو التعبير بشكل مبسط قبل الحساب.</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white border border-amber-200 shadow-2xs space-y-1">
                          <div className="font-black text-amber-900 text-[11px]">🔍 إرشاد 2: الخاصية المستهدفة</div>
                          <div className="text-[10.5px] text-slate-600">استحضر مبرهنة القيم الوسيطية أو إشارة المشتقة لدراسة رتابة الدالة وتغيراتها.</div>
                        </div>
                        <div className="p-2.5 rounded-lg bg-white border border-amber-200 shadow-2xs space-y-1">
                          <div className="font-black text-amber-900 text-[11px]">🎯 إرشاد 3: التعليل والاستنتاج</div>
                          <div className="text-[10.5px] text-slate-600">اربط النتيجة السابقة بفرع المنحنى اللانهائي أو بالوضع النسبي للمستقيم المقارب.</div>
                        </div>
                      </div>
                    </div>
                  )}

                  <h4 className="font-extrabold text-sm text-emerald-950">
                    {isFr
                      ? "Éléments de correction et pistes de résolution détaillée"
                      : "عناصر الإجابة وتوجيهات الحل المفصل"}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {!isDM
                      ? generateCustomCountSerieExercises(
                          baseDsLessons,
                          serieExerciseCount,
                          "A"
                        ).map((block, bIdx) => {
                          const lessonForEx =
                            baseDsLessons[bIdx % Math.max(1, baseDsLessons.length)] ||
                            baseDsLessons[0];
                          const blockCorr = generateSerieBlockCorrection(
                            block,
                            bIdx,
                            lessonForEx,
                            "A"
                          );
                          return (
                            <div
                              key={bIdx}
                              className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-1.5"
                            >
                              <div className="font-bold text-emerald-950 flex justify-between gap-2 border-b border-emerald-200/70 pb-1">
                                <span>
                                  {isFr ? block.badgeFr : block.badgeAr}
                                </span>
                                <span className="font-mono font-bold tabular-nums text-emerald-800">
                                  {blockCorr.totalPoints}
                                </span>
                              </div>
                              <ul className="space-y-1 text-slate-700 text-[11px] leading-relaxed">
                                {blockCorr.solutions.map((sol, sIdx) => (
                                  <li key={sIdx} className="flex items-start gap-1.5">
                                    <span className="font-mono font-bold text-emerald-800 shrink-0">
                                      ({sol.bareme})
                                    </span>
                                    <span>
                                      <MathText
                                        text={
                                          isFr
                                            ? sol.solutionTextFr
                                            : sol.solutionTextAr
                                        }
                                      />
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })
                      : baseDsLessons.map((lesson, idx) => {
                          const effW = dmExactWeights[idx] ?? lesson.weight;
                          const exPoints = ((effW * 20) / 100)
                            .toFixed(2)
                            .replace(/\.00$/, ".0")
                            .replace(/(\.\d)0$/, "$1");
                          const dmBlocks = getSerieAndDMExercises(
                            lesson,
                            dmSubType,
                            "A",
                            variationSeed,
                            dsQuestionDensity,
                            shuffleQuestions
                          );
                          return (
                            <div
                              key={idx}
                              className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2"
                            >
                              <div className="font-bold text-emerald-950 flex justify-between border-b border-emerald-200/70 pb-1">
                                <span>
                                  {isFr
                                    ? `Corrigé — Problème ${idx + 1} (${lesson.lessonFr})`
                                    : `تصحيح — التمرين التوليفي ${idx + 1} (${lesson.lessonAr})`}
                                </span>
                                <span className="font-mono font-bold tabular-nums">
                                  {exPoints} pts
                                </span>
                              </div>
                              {dmBlocks.map((b, bIdx) => {
                                const corr = generateSerieBlockCorrection(
                                  b,
                                  bIdx,
                                  lesson,
                                  "A"
                                );
                                return (
                                  <div key={bIdx} className="space-y-1">
                                    <div className="text-[10.5px] font-bold text-emerald-900">
                                      {isFr ? b.badgeFr : b.badgeAr}
                                    </div>
                                    <ul className="space-y-1 text-slate-700 text-[11px] leading-relaxed">
                                      {corr.solutions.map((sol, sIdx) => (
                                        <li
                                          key={sIdx}
                                          className="flex items-start gap-1.5"
                                        >
                                          <span className="font-mono font-bold text-emerald-800 shrink-0">
                                            ({sol.bareme})
                                          </span>
                                          <span>
                                            <MathText
                                              text={
                                                isFr
                                                  ? sol.solutionTextFr
                                                  : sol.solutionTextAr
                                              }
                                            />
                                          </span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })}
                  </div>
                </div>
              )}
            </>
          )}

          {/* ملحق عناصر الإجابة للـ DM وسلاسل التمارين في صفحة منفصلة */}
          {includeDetailedSolutions &&
            (solutionDisplayMode === "SEPARATE_PAGE_ANNEXES" || onlyPrintSolutions) && (
              <div data-sync-section="SOLUTIONS" className="space-y-6">
                {modelsToRender.map((m) => (
                  <React.Fragment key={`dm-annex-${m}`}>
                    {renderDMSerieAnnexesPage(m)}
                  </React.Fragment>
                ))}
              </div>
            )}

          {/* شبكة التقويم والتفريغ المخصصة للفرض المنزلي */}
          {includeCustomEvalGridSheet && !onlyPrintSolutions && renderCustomEvaluationGridSheet()}
        </div>
      )}

      {/* 3. محتوى الجذاذة التربوية الشاملة أو الدرس الكامل الأصيل (cours.sty / Fiche Chapitre) */}
      {!onlyPrintEvalGrid &&
        activeModule === "FICHE_OP2007" &&
        isKouziberCoursSeriesActive && (
          <React.Suspense fallback={<PreviewSheetSuspenseFallback />}>
            <LazyFichePreviewSheet variant="KOUZIBER" ctx={{ direction, examModel, ficheContentDetailLevel, ficheLesson, ficheScenarioDisplayMode, includeFicheFormativeEval, includeFichePlanningMatrix, includeFicheTICE, includeSeriesWithCours, isFr, isKouziberCoursSeriesActive, isKouziberLettresActive, isMission, printLayoutTemplateId, prof, renderDocumentHeader, school, sem, track, year }} />
          </React.Suspense>
        )}

      {!onlyPrintEvalGrid &&
        activeModule === "FICHE_OP2007" &&
        !isKouziberCoursSeriesActive &&
        !isKouziberLettresActive && (
          <React.Suspense fallback={<PreviewSheetSuspenseFallback />}>
            <LazyFichePreviewSheet variant="STANDARD" ctx={{ direction, examModel, ficheContentDetailLevel, ficheLesson, ficheScenarioDisplayMode, includeFicheFormativeEval, includeFichePlanningMatrix, includeFicheTICE, includeSeriesWithCours, isFr, isKouziberCoursSeriesActive, isKouziberLettresActive, isMission, printLayoutTemplateId, prof, renderDocumentHeader, school, sem, track, year }} />
          </React.Suspense>
        )}

      {/* 4. محتوى الرائز التشخيصي وشبكة التفريغ والتحليل الديداكتيكي للتعثرات وفق المنهاج المغربي */}
      {!onlyPrintEvalGrid && activeModule === "DIAGNOSTIC" && (
        <React.Suspense fallback={<PreviewSheetSuspenseFallback />}>
        <LazyDiagnosticPreviewSheet ctx={{ customDiagnosticPaper, diagDuration, effectiveExerciseBoxClass, effectiveExerciseHeaderClass, examModel, includeAnswerWorkspace, includeDetailedSolutions, insertedFigures, isAnyKouziberSuiteActive, isFr, isInlineEditable, kouziberPalette, latexPackageTheme, onDeleteFigure, onOpenDiagnosticAndSpecStudio, onOpenInteractiveQuiz, onUpdateFigure, problemTcbStyles, prof, renderDocumentHeader, renderExerciseFigureDropZone, renderStudentAnswerWorkspace, school, showAnswerKey, tcolorboxConfig, track, year }} />
        </React.Suspense>
      )}

      {/* 5. وحدة التوزيع الدوري السنوي وتدبير المحطات الإشهادية والتقويمية وفق المقرر الوزاري */}
      {!onlyPrintEvalGrid && activeModule === "REPARTITION_CERTIF" && (
        <React.Suspense fallback={<PreviewSheetSuspenseFallback />}>
        <LazySummaryPreviewSheet ctx={{ allLessons, isFr, isMission, prof, renderDocumentHeader, school, sem, track }} />
        </React.Suspense>
      )}
      {/* سلم التنقيط التفصيلي المعاير بـ 0.25 ن وجسور الإنقاذ الديداكتيكية عند تفعيله */}
      {bindingAndCropConfig.includeQuarterPointRubric && (
        <PrintableQuarterPointMicroRubricCard
          lessons={baseDsLessons}
          isFr={isFr}
        />
      )}

      {/* بطاقة اليقظة الجبرية والأمثلة المضادة الحاسمة عند تفعيلها */}
      {bindingAndCropConfig.includeCounterExamplesCard && (
        <PrintableAlgebraicCounterExamplesCard
          lessons={baseDsLessons}
          isFr={isFr}
        />
      )}

      {/* صندوق رمز الاستجابة السريعة (QR Code) للنسخة التفاعلية الرقمية للفرض في أسفل وثيقة PDF */}
      {effectiveIncludeInteractiveQr &&
        (activeModule === "DS_142_08" ||
          activeModule === "DM_SERIE" ||
          activeModule === "DIAGNOSTIC") && (
        <InteractiveExamQrFooter
          url={resolvedInteractiveQuizUrl}
          docLang={isFr ? "FR" : "AR"}
          trackTitleAr={track.labelAr}
          trackTitleFr={track.labelFr}
          trackCode={track.code}
          semester={sem}
          dsNumber={dsKey.replace("DS", "") || "1"}
          examModel={examModel === "B" ? "B" : "A"}
          durationAr={track.durationAr}
          durationFr={track.durationFr}
          n1={n1}
          n2={n2}
          n3={n3}
          onOpenInteractiveQuiz={onOpenInteractiveQuiz}
          onToggleVisibility={handleToggleInteractiveQr}
        />
      )}

      {/* تذييل الصفحة الجاري لحزمة fancyhdr (\fancyfoot) */}
      {latexPackageTheme === "FANCYHDR" && (
        <div className="border-t border-slate-900 pt-2 mt-6 flex items-center justify-between text-[10.5px] font-mono font-bold text-slate-700">
          <span>{school}</span>
          <span>{isFr ? "— Document A4 Officiel —" : "— وثيقة رسمية A4 —"}</span>
          <span>Barème Officiel : 20 / 20</span>
        </div>
      )}
      </div>
    </div>
  );
});

PrintablePreview.displayName = "PrintablePreview";
