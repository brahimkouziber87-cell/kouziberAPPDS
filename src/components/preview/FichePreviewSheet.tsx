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
} from "../../data/curriculum";
import { AdvancedPedagogyTabId } from ".././AdvancedMathPedagogyModal";
import {
  AppliedTitleCalligraphyConfig,
  MoroccanHeaderSvgBanner,
} from ".././ArabicCalligraphySimulator";
import { TeacherLogo, TeacherLogoVariant } from ".././TeacherLogo";
import {
  getKouziberSuitePalette,
  isAnyKouziberTemplate,
} from "../../utils/kouziberUnifiedSuite";
import { GeoGebraFigureCard } from ".././GeoGebraFigureCard";
import { RichTextMathToolbar } from ".././RichTextMathToolbar";
import { InsertedFigureCard } from ".././InsertedFigureCard";
import { MathText } from ".././MathRenderer";
import { SpecMatrix2DInspectorCard } from ".././SpecMatrix2DInspectorCard";
import { InsertedFigure } from "../../data/curriculum";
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
} from "../../utils/printLayoutTemplates";
import {
  ExerciseSolutionQrMap,
  buildExerciseSolutionUrl,
  renderExerciseQrSvg,
  getQrPixelSizeFromPreset,
} from "../../utils/exerciseSolutionQrEngine";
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
} from "../../utils/kouziberAuthenticExamEngine";
import {
  detectNeedsStudentCoordinateGrid,
  normalizeKouziberDsText,
  structureExerciseForKouziberPresentation,
} from "../../utils/kouziberDsFormulationEngine";
import {
  buildCoursePedagogicalFigureSvg,
  getSemanticBlockMeta,
  isKouziberCoursSeriesTemplate,
  KouziberCoursSeriesScope,
  KouziberCoursSeriesThemeId,
  renderCourseInlineMathHtml,
  renderCourseRichMathHtml,
  triggerKouziberCoursSeriesVectorPrint,
} from "../../utils/kouziberCoursAndSeriesEngine";
import { resolveAuthenticCourseAndSeriesChapter } from "../../data/kouziberAuthenticCoursSeriesBank";
import {
  buildLettresPedagogicalFigureSvg,
  getLettresBlockMeta,
  isArtsAndHumanitiesTrack,
  isKouziberLettresWorkbookTemplate,
  renderLettresDottedLinesHtml,
  renderLettresWorkbookInlineHtml,
  renderLettresWorkbookRichHtml,
  triggerKouziberLettresWorkbookVectorPrint,
} from "../../utils/kouziberLettresWorkbookEngine";
import { resolveLettresWorkbookChapter } from "../../data/kouziberLettresWorkbookBank";

import { InteractiveExamQrFooter } from ".././InteractiveExamQrFooter";
import { HomeworkSolutionQrCard } from ".././HomeworkSolutionQrCard";
import {
  buildInteractiveQuizLinkForDocument,
  generateHomeworkAssignmentVerificationCode,
  renderQrSvgString,
} from "../../utils/qrCodeHelper";
import { sanitizeTrustedSvgMarkup } from "../../utils/pedagogicalIndexedDbEngine";
import {
  A4LayoutOverflowReport,
  analyzeA4LayoutMetrics,
  computePrintMediaQueryMetrics,
  PrintPageSizePreset,
} from "../../utils/pdfExporter";
import { MemoizedDualModelABComparisonView } from "../../context/PedagogicalStudioContext";
import type { StrategicProposalTabId } from ".././SevenStrategicProposalsModal";
import {
  decomposeQuestionIntoSubQuestions,
  stripLeadingQuestionIndex,
  SubQuestionDecompositionMode,
} from "../../utils/dsSupervisedExamEnhancements";
import {
  BindingAndCropConfig,
  DEFAULT_BINDING_AND_CROP_CONFIG,
  generateTriptychBlackboardPlan,
  generateCahierDeTextesSummary,
} from "../../utils/reprographicsAndDidacticsEngine";
import {
  PrintableStapleAndCropMarksOverlay,
  PrintableReprographicsJobTicketBanner,
  PrintableQuarterPointMicroRubricCard,
  PrintableAlgebraicCounterExamplesCard,
} from ".././PrintableReprographicsOverlays";
import type { ReprographicsStudioTabId } from ".././ReprographicsAndTeacherStudioModal";
import {
  PythonAlgorithmPreset,
} from "../../data/pythonAlgorithms";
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
} from "../../utils/latexPackagesAndMath";
import {
  buildHighPrecisionSeyesCssStyle,
  SEYES_SPACING_OPTIONS,
  SeyesSpacingPreset,
} from "../../utils/latexImporterAndSeyesEngine";
import {
  BAC_CERTIFIED_CURVE_PRESETS,
  buildCustomEvaluationGrid,
  calculateExamTimeBalance,
  GridGranularity,
  EvalGridCustomConfig142_08,
  applyEvalGridCustomConfigToGridData,
  formatMasteryScaleCheckboxText,
  getEvalGridTemplateById,
} from "../../utils/evaluationGridExporter";
import {
  generateExerciseCorrection,
  generateSerieBlockCorrection,
  ExerciseCorrection,
} from "../../utils/correctionGenerator";
import {
  generateMoroccanDiagnosticPaper,
  MoroccanDiagnosticPaper,
} from "../../utils/diagnosticGenerator";
import { buildDiagnosticInteractiveQrUrl } from "../../utils/diagnosticAndDynamicSpecMatrixEngine";
import {
  generateOMRGridData,
  getTypicalErrorsForLessons,
  ExtendedExamModelCode,
} from "../../utils/advancedPedagogicalTools";
import {
  generateCustomCountSerieExercises,
  getMoroccanLessonMemo,
  MoroccanDMType,
  MOROCCAN_DM_PRESETS,
} from "../../utils/seriesGenerator";
import { generateFullMoroccanPedagogicalFiche } from "../../utils/ficheGenerator";
import { getOfficialNote14208TrackStandards } from "../../utils/moroccanPedagogicalPortfolio14208Engine";
import type {
  DifferentiatedPathConfig,
  LongitudinalCohortTrackerConfig,
} from "../../utils/mathjsValidator";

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


export interface FichePreviewSheetProps {
  variant: "KOUZIBER" | "STANDARD";
  className?: string;
  ctx: any;
}

/**
 * عارض الجذاذات التربوية (الكوزيبري cours.sty/Fiche Chapitre والرسمية OP 2007)
 * مستخرج فعلياً ومحمّل كسولياً بـ React.lazy و React.memo.
 */
export const FichePreviewSheet: React.FC<FichePreviewSheetProps> = React.memo(
  ({ variant, className = "", ctx }) => {
    const {
      direction,
      examModel,
      ficheContentDetailLevel,
      ficheLesson,
      ficheScenarioDisplayMode,
      includeFicheFormativeEval,
      includeFichePlanningMatrix,
      includeFicheTICE,
      includeSeriesWithCours,
      isFr,
      isKouziberCoursSeriesActive,
      isKouziberLettresActive,
      isMission,
      printLayoutTemplateId,
      prof,
      renderDocumentHeader,
      school,
      sem,
      track,
      year,
    } = ctx;

    if (variant === "KOUZIBER") {
      const fiche = generateFullMoroccanPedagogicalFiche(ficheLesson, track);
      const chap = resolveAuthenticCourseAndSeriesChapter(
        ficheLesson,
        fiche,
        8,
        examModel === "B" ? "B" : "A"
      );
      const isRibbon = printLayoutTemplateId === "KOUZIBER_FICHE_CHAPITRE_RIBBON";
      const isArDoc = !isFr;
      const chapTitle = isArDoc ? chap.chapterTitleAr : chap.chapterTitleFr;
      const volHoraire = isArDoc ? chap.volumeHoraireAr : chap.volumeHoraireFr;
      let prevSerieTheme = "";

      return (
        <div
          data-preview-sheet="FICHE_OP2007"
          className={`preview-sheet-fiche ${className}`}
        >
            <div
              className={`relative space-y-5 text-xs md:text-sm ${
                isRibbon
                  ? isFr
                    ? "border-l-[12px] border-orange-600 pl-4"
                    : "border-r-[12px] border-orange-600 pr-4"
                  : ""
              }`}
            >
              {/* ترويسة cours.sty أو ترويسة Fiche Chapitre */}
              <div
                data-sync-section="HEADER"
                className={`avoid-break rounded-xl p-4 border-2 shadow-2xs ${
                  isRibbon
                    ? "border-orange-600 bg-gradient-to-r from-orange-50 via-amber-50/70 to-rose-50"
                    : "border-teal-800 bg-white"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 border-b border-slate-200/80 pb-2">
                  <span>
                    {direction} · {school}
                  </span>
                  <span>
                    {isFr ? track.labelFr : track.labelAr} ·{" "}
                    {isFr ? `Prof. : ${prof}` : `الأستاذ : ${prof}`}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span
                      className={`text-[10.5px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded ${
                        isRibbon
                          ? "bg-orange-600 text-white"
                          : "bg-teal-900 text-teal-100"
                      }`}
                    >
                      {isRibbon
                        ? isFr
                          ? "FICHE CHAPITRE COMPLÈTE"
                          : "جذاذة الفصل الكاملة"
                        : isFr
                        ? "COURS COMPLET & SYNTHÈSE (STYLE COURS.STY)"
                        : "الدرس الكامل والخلاصة (نمط cours.sty)"}
                    </span>
                    <h2
                      className={`text-xl md:text-2xl font-black mt-1 ${
                        isRibbon ? "text-orange-950" : "text-teal-950"
                      }`}
                    >
                      {chapTitle}
                    </h2>
                  </div>
                  <div className="text-end text-xs font-bold text-slate-600">
                    <div>
                      {isFr ? `Année : ${year}` : `السنة الدراسية : ${year}`}
                    </div>
                    <div
                      className={
                        isRibbon ? "text-orange-800 font-black" : "text-teal-800 font-black"
                      }
                    >
                      ⏱ {isFr ? `Volume horaire : ${volHoraire}` : `الغلاف الزمني : ${volHoraire}`}
                    </div>
                  </div>
                </div>
              </div>

              {/* مصفوفة التأطير البيداغوجي 2×2 الملونة (Orientations | Capacités / Pré-requis | Extensions) */}
              <div
                data-sync-section="SPEC_TABLE"
                className="avoid-break grid grid-cols-1 md:grid-cols-2 gap-2.5"
              >
                <div className="rounded-xl border border-red-200 bg-red-50/70 p-3 space-y-1.5">
                  <div className="font-black text-red-800 border-b border-red-200 pb-1">
                    {isFr
                      ? "Les orientations pédagogiques"
                      : "التوجيهات التربوية"}
                  </div>
                  <ul className="space-y-1 text-slate-800">
                    {(isArDoc ? chap.orientationsAr : chap.orientationsFr).map(
                      (item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-1.5"
                        >
                          <span className="text-red-700 font-black">•</span>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: renderCourseRichMathHtml(item),
                            }}
                          />
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-1.5">
                  <div className="font-black text-emerald-800 border-b border-emerald-200 pb-1">
                    {isFr ? "Capacités attendues" : "القدرات المنتظرة"}
                  </div>
                  <ul className="space-y-1 text-slate-800">
                    {(isArDoc ? chap.capacitiesAr : chap.capacitiesFr).map(
                      (item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-emerald-700 font-black">•</span>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: renderCourseRichMathHtml(item),
                            }}
                          />
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 space-y-1.5">
                  <div className="font-black text-amber-900 border-b border-amber-200 pb-1">
                    {isFr ? "Les pré-requis" : "المكتسبات القبلية"}
                  </div>
                  <ul className="space-y-1 text-slate-800">
                    {(isArDoc ? chap.prerequisitesAr : chap.prerequisitesFr).map(
                      (item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-amber-700 font-black">•</span>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: renderCourseRichMathHtml(item),
                            }}
                          />
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 space-y-1.5">
                  <div className="font-black text-blue-900 border-b border-blue-200 pb-1">
                    {isFr ? "Les extensions" : "الامتدادات"}
                  </div>
                  <ul className="space-y-1 text-slate-800">
                    {(isArDoc ? chap.extensionsAr : chap.extensionsFr).map(
                      (item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="text-blue-700 font-black">•</span>
                          <div
                            dangerouslySetInnerHTML={{
                              __html: renderCourseRichMathHtml(item),
                            }}
                          />
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>

              {/* فهرس محاور الدرس (في نمط cours.sty) + لمحة تاريخية وإبستيمولوجية */}
              {!isRibbon && (
                <div className="avoid-break rounded-xl border border-teal-700/60 bg-teal-50/40 p-3">
                  <div className="font-black text-teal-950 mb-1.5">
                    {isFr ? "Sommaire du chapitre :" : "فهرس محاور الدرس :"}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 text-slate-800 font-bold">
                    {chap.sections.map((s, idx) => (
                      <div key={idx}>
                        {idx + 1}.{" "}
                        <span
                          dangerouslySetInnerHTML={{
                            __html: renderCourseInlineMathHtml(
                              isArDoc ? s.titleAr : s.titleFr
                            ),
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="avoid-break rounded-xl border border-orange-300 border-s-4 border-s-orange-600 bg-orange-50/60 p-3.5">
                <div className="font-black text-orange-900 mb-1">
                  {isFr
                    ? "Observation historique & épistémologique :"
                    : "لمحة تاريخية وإبستيمولوجية :"}
                </div>
                <div
                  className="text-slate-800 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: renderCourseRichMathHtml(
                      isArDoc
                        ? chap.historicalObservationAr
                        : chap.historicalObservationFr
                    ),
                  }}
                />
              </div>

              {/* فقرات الدرس الكاملة مع الخطاطات المتجهية SVG والصناديق الدلالية */}
              <div data-sync-section="EXERCISES" className="space-y-6">
                {chap.sections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-3">
                    <div
                      className={`rounded-lg px-3.5 py-2 text-white font-black text-sm md:text-base flex items-center gap-2 shadow-xs ${
                        isRibbon
                          ? "bg-gradient-to-r from-orange-600 to-rose-600"
                          : "bg-teal-900"
                      }`}
                    >
                      <span className="bg-white/20 px-2 py-0.5 rounded font-mono text-xs">
                        {sIdx + 1}
                      </span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: renderCourseInlineMathHtml(
                            isArDoc ? sec.titleAr : sec.titleFr
                          ),
                        }}
                      />
                    </div>

                    {sec.activity && (
                      <div className="avoid-break rounded-xl border-2 border-violet-600/80 bg-violet-50/60 p-3.5 space-y-2">
                        <div
                          className="inline-block bg-violet-700 text-white font-black text-xs px-2.5 py-0.5 rounded-md"
                          dangerouslySetInnerHTML={{
                            __html: renderCourseInlineMathHtml(
                              isFr
                                ? `Activité — ${sec.activity.titleFr}`
                                : `نشاط بنائي — ${sec.activity.titleAr}`
                            ),
                          }}
                        />
                        <div
                          className={`grid gap-4 items-center ${
                            sec.activity.figureKind
                              ? "grid-cols-1 md:grid-cols-12"
                              : "grid-cols-1"
                          }`}
                        >
                          <div
                            className={
                              sec.activity.figureKind
                                ? "md:col-span-7 space-y-2"
                                : "space-y-2"
                            }
                          >
                            <div
                              className="text-slate-800"
                              dangerouslySetInnerHTML={{
                                __html: renderCourseRichMathHtml(
                                  isArDoc
                                    ? sec.activity.bodyAr
                                    : sec.activity.bodyFr
                                ),
                              }}
                            />
                            <ol className="list-decimal list-inside space-y-1 text-slate-900">
                              {(isArDoc
                                ? sec.activity.questionsAr
                                : sec.activity.questionsFr
                              ).map((q, qIdx) => (
                                <li
                                  key={qIdx}
                                  className="leading-relaxed"
                                  dangerouslySetInnerHTML={{
                                    __html: renderCourseRichMathHtml(q),
                                  }}
                                />
                              ))}
                            </ol>
                          </div>
                          {sec.activity.figureKind && (
                            <div
                              className="md:col-span-5"
                              dangerouslySetInnerHTML={{
                                __html: sanitizeTrustedSvgMarkup(
                                  buildCoursePedagogicalFigureSvg(
                                    sec.activity.figureKind,
                                    isArDoc
                                  )
                                ),
                              }}
                            />
                          )}
                        </div>
                      </div>
                    )}

                    {sec.blocks.map((blk, bIdx) => {
                      const meta = getSemanticBlockMeta(blk.kind, isArDoc);
                      const subTitle = isArDoc ? blk.titleAr : blk.titleFr;
                      const drillList = isArDoc
                        ? blk.drillItemsAr
                        : blk.drillItemsFr;
                      return (
                        <div
                          key={bIdx}
                          style={{
                            borderColor: meta.borderHex,
                            backgroundColor: meta.bgHex,
                          }}
                          className="avoid-break rounded-xl border border-s-[5px] p-3.5 space-y-2 shadow-2xs"
                        >
                          <div
                            style={{ backgroundColor: meta.headerBgHex }}
                            className={`inline-block text-white font-black text-xs px-2.5 py-0.5 ${
                              isRibbon ? "rounded-t-lg rounded-e-lg" : "rounded"
                            }`}
                            dangerouslySetInnerHTML={{
                              __html: renderCourseInlineMathHtml(
                                subTitle
                                  ? `${meta.label} — ${subTitle}`
                                  : meta.label
                              ),
                            }}
                          />

                          <div
                            className={`grid gap-4 items-center ${
                              blk.figureKind
                                ? "grid-cols-1 md:grid-cols-12"
                                : "grid-cols-1"
                            }`}
                          >
                            <div
                              className={
                                blk.figureKind
                                  ? "md:col-span-7 space-y-2"
                                  : "space-y-2"
                              }
                            >
                              <div
                                className="text-slate-900 leading-relaxed"
                                dangerouslySetInnerHTML={{
                                  __html: renderCourseRichMathHtml(
                                    isArDoc ? blk.contentAr : blk.contentFr
                                  ),
                                }}
                              />
                              {drillList && drillList.length > 0 && (
                                <div
                                  style={{ borderColor: meta.borderHex }}
                                  className={`grid gap-2 bg-white border rounded-lg p-2.5 ${
                                    blk.drillColumns === 3
                                      ? "grid-cols-1 md:grid-cols-3"
                                      : blk.drillColumns === 2
                                      ? "grid-cols-1 md:grid-cols-2"
                                      : "grid-cols-1"
                                  }`}
                                >
                                  {drillList.map((item, dIdx) => (
                                    <div
                                      key={dIdx}
                                      className="flex items-start gap-1.5 border-b md:border-b-0 border-slate-100 pb-1 md:pb-0"
                                    >
                                      <span className="font-black text-rose-700 shrink-0">
                                        {dIdx + 1})
                                      </span>
                                      <div
                                        dangerouslySetInnerHTML={{
                                          __html:
                                            renderCourseRichMathHtml(item),
                                        }}
                                      />
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {blk.figureKind && (
                              <div
                                className="md:col-span-5"
                                dangerouslySetInnerHTML={{
                                  __html: sanitizeTrustedSvgMarkup(
                                    buildCoursePedagogicalFigureSvg(
                                      blk.figureKind,
                                      isArDoc
                                    )
                                  ),
                                }}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}

                {/* جدول خلاصة الدرس (L'essentiel du chapitre / Résumé) */}
                <div className="avoid-break rounded-xl border-2 border-slate-800 overflow-hidden bg-white">
                  <div
                    className={`px-4 py-2 text-white font-black text-sm ${
                      isRibbon ? "bg-orange-700" : "bg-teal-900"
                    }`}
                  >
                    {isFr
                      ? "L'essentiel du chapitre — Tableau récapitulatif des formules"
                      : "خلاصة الدرس — جدول الصيغ والخاصيات الأساسية"}
                  </div>
                  <table className="w-full text-xs md:text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
                        <th className="p-2.5 text-start w-1/3 border-e border-slate-300 font-black">
                          {isFr ? "Notion / Théorème" : "المفهوم أو الخاصية"}
                        </th>
                        <th className="p-2.5 text-start font-black">
                          {isFr
                            ? "Formule / Caractérisation clé"
                            : "الصيغة الرياضية الأساسية"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {chap.resumeTable.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className={
                            rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/70"
                          }
                        >
                          <td className="p-2.5 border-t border-e border-slate-200 font-bold text-slate-900">
                            <div
                              dangerouslySetInnerHTML={{
                                __html: renderCourseRichMathHtml(
                                  isArDoc ? row.notionAr : row.notionFr
                                ),
                              }}
                            />
                          </td>
                          <td className="p-2.5 border-t border-slate-200 text-slate-900">
                            <div
                              dangerouslySetInnerHTML={{
                                __html: renderCourseRichMathHtml(
                                  isArDoc ? row.formulaAr : row.formulaFr
                                ),
                              }}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* المقولة الرياضية الختامية */}
                <div className="text-center italic text-slate-600 py-2">
                  «{" "}
                  {isArDoc
                    ? chap.closingQuote.quoteAr
                    : chap.closingQuote.quoteFr}{" "}
                  » —{" "}
                  <strong className="text-slate-900 not-italic">
                    {isArDoc
                      ? chap.closingQuote.authorAr
                      : chap.closingQuote.authorFr}
                  </strong>
                </div>

                {/* سلسلة التمارين الموضوعاتية المرفقة بالدرس عند تفعيل (الدرس + السلسلة) */}
                {includeSeriesWithCours && (
                  <div className="pt-5 border-t-2 border-dashed border-slate-400 space-y-3">
                    <div className="rounded-xl bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
                      <h3 className="font-black text-sm md:text-base">
                        {isFr
                          ? `Série d'exercices d'application et d'approfondissement — ${chapTitle}`
                          : `سلسلة التمارين التطبيقية والتوليفية — ${chapTitle}`}
                      </h3>
                      <span className="text-xs font-mono text-cyan-300 font-bold">
                        {chap.thematicSeries.length}{" "}
                        {isFr ? "exercices" : "تمارين"}
                      </span>
                    </div>

                    {chap.thematicSeries.map((ex, idx) => {
                      const theme = isArDoc ? ex.themeAr : ex.themeFr;
                      const showTheme = theme !== prevSerieTheme;
                      prevSerieTheme = theme;
                      const qs = isArDoc ? ex.questionsAr : ex.questionsFr;
                      const cols =
                        ex.columns && ex.columns >= 2 && qs.length >= 2
                          ? ex.columns
                          : 1;
                      return (
                        <React.Fragment key={idx}>
                          {showTheme && (
                            <div
                              className={`font-black text-xs md:text-sm border-b pb-1 pt-1.5 ${
                                isRibbon
                                  ? "text-orange-800 border-orange-400"
                                  : "text-teal-900 border-teal-600"
                              }`}
                            >
                              ◆{" "}
                              <span
                                dangerouslySetInnerHTML={{
                                  __html: renderCourseInlineMathHtml(theme),
                                }}
                              />
                            </div>
                          )}
                          <div
                            className={`avoid-break rounded-xl border bg-white p-3.5 space-y-2 ${
                              isRibbon
                                ? "border-orange-300 border-s-4 border-s-orange-600"
                                : "border-slate-300 border-s-4 border-s-teal-700"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-black text-slate-950">
                                {isFr
                                  ? `Exercice ${String(idx + 1).padStart(2, "0")}`
                                  : `التمرين ${String(idx + 1).padStart(2, "0")}`}
                              </span>
                              <span className="text-xs font-black text-teal-800">
                                {ex.stars} · {ex.level}
                              </span>
                            </div>
                            {(isArDoc ? ex.introAr : ex.introFr) && (
                              <div
                                dangerouslySetInnerHTML={{
                                  __html: renderCourseRichMathHtml(
                                    (isArDoc ? ex.introAr : ex.introFr) || ""
                                  ),
                                }}
                              />
                            )}
                            <div
                              className={`grid gap-2 ${
                                cols === 2
                                  ? "grid-cols-1 md:grid-cols-2"
                                  : "grid-cols-1"
                              }`}
                            >
                              {qs.map((q, qIdx) => (
                                <div
                                  key={qIdx}
                                  className="flex items-start gap-1.5"
                                >
                                  <span className="font-black text-slate-900">
                                    {qIdx + 1}.
                                  </span>
                                  <div
                                    dangerouslySetInnerHTML={{
                                      __html: renderCourseRichMathHtml(q),
                                    }}
                                  />
                                </div>
                              ))}
                            </div>
                          </div>
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
        </div>
      );
    }

    const fiche = generateFullMoroccanPedagogicalFiche(ficheLesson, track);
    return (
      <div
        data-preview-sheet="FICHE_OP2007"
        className={`preview-sheet-fiche ${className}`}
      >
          <div className="space-y-6 text-xs md:text-sm">
            <div data-sync-section="HEADER">
              {renderDocumentHeader()}
            </div>

            {/* بطاقة التوصيف والترويسة البيداغوجية الرسمية للجذاذة أو ملخص الدرس */}
            <div data-sync-section="SPEC_TABLE" className="avoid-break bg-slate-900 text-white rounded-2xl p-4 md:p-5 border border-cyan-900/50 space-y-3.5 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-teal-500 text-slate-950 flex items-center justify-center font-serif text-base font-black shadow-sm">
                    ∂
                  </span>
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold tracking-wider uppercase">
                      {ficheContentDetailLevel === "SYNTHETIC_OFFICIAL"
                        ? isFr
                          ? "FICHE RÉSUMÉ DE COURS, FORMULAIRE & MÉTHODES TYPES (AIDE-MÉMOIRE OFFICIEL)"
                          : "ملخص الدرس الرسمي المركز وبطاقة الطرائق المنهجية للتحرير الرياضي (Fiche Résumé & Méthodes)"
                        : isMission
                        ? "FICHE DE SÉQUENCE PÉDAGOGIQUE & INGÉNIERIE DIDACTIQUE (BOEN / AEFE)"
                        : isFr
                        ? "FICHE PÉDAGOGIQUE OFFICIELLE & SCÉNARIO DIDACTIQUE COMPLET"
                        : "الجذاذة التربوية الرسمية والسيناريو الديداكتيكي المتكامل للدرس"}
                    </span>
                    <h3 className="text-base md:text-lg font-black text-white">
                      {isFr ? fiche.lessonTitleFr : `${fiche.lessonTitleAr} (${fiche.lessonTitleFr})`}
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-black text-cyan-300">
                    {isFr ? fiche.trackLabelFr : fiche.trackLabelAr} ({fiche.trackCode})
                  </div>
                  <div className="text-[10.5px] font-mono text-slate-400">
                    {isMission
                      ? "Lycée Français (AEFE / OSUI)"
                      : isFr
                      ? "Cycle Secondaire Qualifiant"
                      : "السلك الثانوي التأهيلي"}{" "}
                    · {sem === "S1" ? (isFr ? "Semestre 1" : "الدورة الأولى") : (isFr ? "Semestre 2" : "الدورة الثانية")}
                  </div>
                </div>
              </div>

              {/* شبكة توزيع الغلاف الزمني والحصص الديداكتيكية للدرس */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <span className="font-serif text-cyan-400">⏱</span>
                    <span>{isFr ? "Distribution horaire officielle des séances :" : "التوزيع الزمني الديداكتيكي للحصص (الغلاف الإجمالي: " + fiche.hoursGlobal + "):"}</span>
                  </span>
                  <span className="font-mono text-cyan-300 font-bold">{fiche.hoursGlobal}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-[10.5px]">
                  <div className="bg-slate-800/80 p-2 rounded-xl border border-slate-700/80">
                    <div className="text-slate-400 text-[10px]">{isFr ? "Activités d'intro" : "الأنشطة الاستكشافية"}</div>
                    <div className="font-mono font-bold text-cyan-300">{fiche.sessionsDistribution.activitiesHours}</div>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-xl border border-slate-700/80">
                    <div className="text-slate-400 text-[10px]">{isFr ? "Cours & Notions" : "مأسسة وبناء الدرس"}</div>
                    <div className="font-mono font-bold text-teal-300">{fiche.sessionsDistribution.courseHours}</div>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-xl border border-slate-700/80">
                    <div className="text-slate-400 text-[10px]">{isFr ? "Exercices & Méthodes" : "الترييض وبناء الطرائق"}</div>
                    <div className="font-mono font-bold text-sky-300">{fiche.sessionsDistribution.exercisesHours}</div>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-xl border border-slate-700/80">
                    <div className="text-slate-400 text-[10px]">{isFr ? "TICE & Python" : "إدماج TICE والبايثون"}</div>
                    <div className="font-mono font-bold text-emerald-300">{fiche.sessionsDistribution.ticeHours}</div>
                  </div>
                  <div className="bg-slate-800/80 p-2 rounded-xl border border-slate-700/80 col-span-2 sm:col-span-1">
                    <div className="text-slate-400 text-[10px]">{isFr ? "Éval & Soutien" : "التقويم التكويني والدعم"}</div>
                    <div className="font-mono font-bold text-cyan-200">{fiche.sessionsDistribution.evalRemediationHours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* الكفايات والقدرات والمكتسبات القبلية والامتدادات الرسمية (OP 2007) */}
            <div className="avoid-break grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* الكفايات المستهدفة */}
              <div className="bg-white border border-slate-300 rounded-xl p-3.5 space-y-2 shadow-2xs">
                <div className="flex items-center gap-1.5 font-black text-xs text-slate-950 border-b border-slate-200 pb-1.5">
                  <span className="text-cyan-700 font-serif font-black">1.</span>
                  <span>{isFr ? "Compétences mathématiques visées" : "الكفايات الرياضية المستهدفة"}</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-700 font-medium">
                  {(isFr ? fiche.targetCompetenciesFr : fiche.targetCompetenciesAr).map((comp, idx) => (
                    <li key={idx} className="leading-relaxed">{comp}</li>
                  ))}
                </ul>
              </div>

              {/* القدرات والمهارات المنتظرة الرسمية */}
              <div className="bg-white border border-slate-300 rounded-xl p-3.5 space-y-2 shadow-2xs">
                <div className="flex items-center gap-1.5 font-black text-xs text-slate-950 border-b border-slate-200 pb-1.5">
                  <span className="text-teal-700 font-serif font-black">2.</span>
                  <span>
                    {isMission
                      ? "Capacités & Attendus du Programme (BOEN)"
                      : isFr
                      ? "Capacités & Habiletés attendues (OP 2007)"
                      : "القدرات والمهارات المنتظرة (التوجيهات 2007)"}
                  </span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-700 font-medium">
                  {(isFr ? fiche.expectedCapacitiesFr : fiche.expectedCapacitiesAr).map((cap, idx) => (
                    <li key={idx} className="leading-relaxed">{cap}</li>
                  ))}
                </ul>
              </div>

              {/* المكتسبات القبلية والامتدادات */}
              <div className="bg-white border border-slate-300 rounded-xl p-3.5 space-y-2 shadow-2xs">
                <div className="flex items-center gap-1.5 font-black text-xs text-slate-950 border-b border-slate-200 pb-1.5">
                  <span className="text-sky-700 font-serif font-black">3.</span>
                  <span>{isFr ? "Prérequis & Prolongements" : "المكتسبات القبلية والامتدادات"}</span>
                </div>
                <div className="space-y-2 text-[11px]">
                  <div>
                    <span className="font-bold text-slate-900 block mb-0.5">{isFr ? "Prérequis :" : "المكتسبات القبلية:"}</span>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      {(isFr ? fiche.prerequisitesFr : fiche.prerequisitesAr).slice(0, 3).map((p, idx) => (
                        <li key={idx}>{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block mb-0.5">{isFr ? "Prolongements :" : "الامتدادات والآفاق:"}</span>
                    <ul className="list-disc list-inside text-slate-600 space-y-0.5">
                      {(isFr ? fiche.extensionsFr : fiche.extensionsAr).slice(0, 2).map((ext, idx) => (
                        <li key={idx}>{ext}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* الدعامات الديداكتيكية والمراجع الرسمية المعتمدة */}
            <div className="avoid-break bg-slate-50 border border-slate-300 rounded-xl p-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
              <div>
                <span className="font-bold text-slate-900 block mb-1">
                  🛠 {isFr ? "Supports et matériel didactique :" : "الوسائل والدعامات الديداكتيكية المعتمدة:"}
                </span>
                <p className="text-slate-600 leading-relaxed">
                  {(isFr ? fiche.didacticToolsFr : fiche.didacticToolsAr).join(" · ")}
                </p>
              </div>
              <div>
                <span className="font-bold text-slate-900 block mb-1">
                  📚 {isFr ? "Références officielles & bibliographie :" : "المراجع التربوية والوثائق الرسمية المؤطرة:"}
                </span>
                <p className="text-slate-600 leading-relaxed">
                  {(isFr ? fiche.pedagogicalReferencesFr : fiche.pedagogicalReferencesAr).join(" · ")}
                </p>
              </div>
            </div>

            {/* مصفوفة التخطيط الزمني الشامل لحصص الدرس (Grille de Planification Globale) */}
            {includeFichePlanningMatrix && fiche.globalPlanningSessions && fiche.globalPlanningSessions.length > 0 && (
              <div className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3 shadow-2xs">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-900 text-cyan-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                      📅 {isFr ? "PLANIFICATION GLOBALE" : "مصفوفة التخطيط"}
                    </span>
                    <h4 className="font-black text-sm text-slate-950">
                      {isFr ? "Planification Globale et Répartition des Séances du Cours" : "مصفوفة التخطيط الزمني العام وتوزيع حصص الدرس"}
                    </h4>
                  </div>
                  <span className="text-[10.5px] font-mono text-slate-500 font-bold">
                    {fiche.globalPlanningSessions.length} {isFr ? "séances prévues" : "حصص ديداكتيكية"}
                  </span>
                </div>

                <div className="overflow-x-auto max-w-full studio-scroll border border-slate-200 rounded-xl">
                  <table className="w-full table-fixed text-right text-[11px] border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white font-black border-b border-slate-800 text-[10.5px]">
                        <th className="p-2 border-l border-slate-800 w-14 text-center">{isFr ? "Séance" : "الحصة"}</th>
                        <th className="p-2 border-l border-slate-800 w-[28%]">{isFr ? "Thème & Objectif de la séance" : "موضوع وهدف الحصة"}</th>
                        <th className="p-2 border-l border-slate-800 w-24 text-center">{isFr ? "Nature" : "طبيعة الحصة"}</th>
                        <th className="p-2 border-l border-slate-800 w-16 text-center">{isFr ? "Durée" : "الغلاف"}</th>
                        <th className="p-2">{isFr ? "Notions clés & Capacités" : "المفاهيم المحورية والقدرات"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {fiche.globalPlanningSessions.map((plan) => (
                        <tr key={plan.sessionNumber} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-2 font-mono font-bold text-cyan-900 bg-slate-50/60 border-l border-slate-200 text-center">
                            #{plan.sessionNumber}
                          </td>
                          <td className="p-2 border-l border-slate-200 font-bold text-slate-900 break-words">
                            {isFr ? plan.themeFr : plan.themeAr}
                          </td>
                          <td className="p-2 border-l border-slate-200 text-slate-600 font-semibold text-center">
                            <span className="inline-block bg-slate-100 px-1.5 py-0.5 rounded text-[10px] break-words">
                              {isFr ? plan.sessionTypeFr : plan.sessionTypeAr}
                            </span>
                          </td>
                          <td className="p-2 border-l border-slate-200 font-mono text-cyan-800 font-bold text-center">
                            {plan.allocatedHours}
                          </td>
                          <td className="p-2 text-slate-600 text-[10.5px] leading-relaxed break-words">
                            {isFr ? plan.keyConceptsFr : plan.keyConceptsAr}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* جدول السير الديداكتيكي المقترح (4 مراحل: وضعية الانطلاق · البناء · المأسسة · التطبيق) + جدول الإنجاز ذو 4 أعمدة (OP 2007) */}
            {includeFichePlanningMatrix && (
              <div className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-teal-900 text-amber-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                      🧭 {isFr ? "DÉROULEMENT DIDACTIQUE (OP 2007)" : "السير الديداكتيكي الرسمي (OP 2007)"}
                    </span>
                    <h4 className="font-black text-sm text-slate-950">
                      {isFr
                        ? "Déroulement didactique proposé & Grille d'exécution à 4 colonnes"
                        : "السير الديداكتيكي المقترح وجدول الإنجاز ذو الأربعة أعمدة (الهدف · الأنشطة · الدرس · التطبيقات)"}
                    </h4>
                  </div>
                </div>

                {/* 1. جدول السير الديداكتيكي المقترح (المرحلة | دور الأستاذ | نشاط التلميذ | صيغة العمل) */}
                <div className="overflow-x-auto max-w-full border border-slate-200 rounded-xl">
                  <table className="w-full table-fixed text-right text-[10.5px] border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white font-black border-b border-slate-800">
                        <th className="p-2 border-l border-slate-800 w-28">{isFr ? "Phase" : "المرحلة"}</th>
                        <th className="p-2 border-l border-slate-800 w-[34%]">{isFr ? "Rôle de l'enseignant" : "دور الأستاذ"}</th>
                        <th className="p-2 border-l border-slate-800 w-[34%]">{isFr ? "Activité de l'élève" : "نشاط التلميذ"}</th>
                        <th className="p-2 w-28">{isFr ? "Modalité" : "صيغة العمل"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {[
                        {
                          stageAr: "1. وضعية الانطلاق",
                          stageFr: "1. Situation de départ",
                          teacherAr: "تقديم النشاط التمهيدي، ربط المكتسبات القبلية بالدرس الجديد، والتأكد من فهم التعليمات.",
                          teacherFr: "Présentation de l'activité de départ et rappel des prérequis nécessaires.",
                          studentAr: "قراءة المعطيات، استحضار الأدوات القبلية، وصياغة تخمينات أولية.",
                          studentFr: "Lecture de l'énoncé, mobilisation des prérequis et formulation de conjectures.",
                          formAr: "فردي ثم ثنائي (10 د)",
                          formFr: "Individuel / Binômes (10 min)",
                        },
                        {
                          stageAr: "2. البناء والتقصي",
                          stageFr: "2. Construction",
                          teacherAr: "مواكبة أعمال المجموعات، توجيه النقاش الرياضي، وتدبير الأخطاء البنائية.",
                          teacherFr: "Accompagnement de la recherche, gestion des obstacles et débat mathématique.",
                          studentAr: "البحث والمحاولة، مقارنة الطرائق، وبناء الحجج الرياضية.",
                          studentFr: "Recherche active, confrontation des pistes et justification des étapes.",
                          formAr: "مجموعات مصغرة (20 د)",
                          formFr: "Groupes (20 min)",
                        },
                        {
                          stageAr: "3. المأسسة والتركيب",
                          stageFr: "3. Institutionnalisation",
                          teacherAr: "صياغة التعريف والخاصية بدقة على السبورة وإنجاز المثال التطبيقي المحلول.",
                          teacherFr: "Formalisation de la définition/propriété au tableau et rédaction de l'exemple résolu.",
                          studentAr: "المشاركة في الصياغة، تدوين الملخص، واستيعاب طريقة التحرير.",
                          studentFr: "Participation à la synthèse et prise de notes structurée.",
                          formAr: "جماعي تفاعلي (15 د)",
                          formFr: "Collectif (15 min)",
                        },
                        {
                          stageAr: "4. التطبيق والتقويم",
                          stageFr: "4. Application",
                          teacherAr: "اقتراح تطبيق فوري، مراقبة الدفاتر، وتحديد تمارين السلسلة للإنجاز المنزلي.",
                          teacherFr: "Proposition d'une application immédiate et indication des exercices de la série.",
                          studentAr: "إنجاز التطبيق الفوري على الدفتر، التصحيح على السبورة، وتدوين التمارين.",
                          studentFr: "Résolution de l'application immédiate et correction au tableau.",
                          formAr: "فردي وتقويمي (10 د)",
                          formFr: "Individuel (10 min)",
                        },
                      ].map((row, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/70">
                          <td className="p-2 font-black text-teal-900 bg-slate-50 border-l border-slate-200">
                            {isFr ? row.stageFr : row.stageAr}
                          </td>
                          <td className="p-2 text-slate-700 border-l border-slate-200">
                            {isFr ? row.teacherFr : row.teacherAr}
                          </td>
                          <td className="p-2 text-slate-700 border-l border-slate-200">
                            {isFr ? row.studentFr : row.studentAr}
                          </td>
                          <td className="p-2 font-bold text-slate-800">
                            {isFr ? row.formFr : row.formAr}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* 2. جدول الإنجاز ذو الـ 4 أعمدة (الهدف التعلمي | الأنشطة | محتوى الدرس | التطبيقات والإحالة على السلسلة) */}
                <div className="overflow-x-auto max-w-full border border-slate-300 rounded-xl">
                  <table className="w-full table-fixed text-right text-[10.5px] border-collapse">
                    <thead>
                      <tr className="bg-teal-950 text-white font-black">
                        <th className="p-2 border-l border-teal-900 w-[20%]">
                          {isFr ? "Objectif d'apprentissage & Durée" : "الهدف التعلمي والمدة"}
                        </th>
                        <th className="p-2 border-l border-teal-900 w-[26%]">
                          {isFr ? "Activités de découverte & Corrigé" : "الأنشطة البنائية وحلولها"}
                        </th>
                        <th className="p-2 border-l border-teal-900 w-[28%]">
                          {isFr ? "Contenu du cours & Exemples" : "محتوى الدرس والأمثلة المحلولة"}
                        </th>
                        <th className="p-2 w-[26%]">
                          {isFr ? "Applications & Exercices Série" : "التطبيقات الفورية والإحالة على السلسلة"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {fiche.fullCourseContent.map((sec, sIdx) => {
                        const firstDef = sec.definitions[0];
                        const firstTheo = sec.theorems[0];
                        const firstEx = sec.solvedExamples[0];
                        const exStart = sIdx * 3 + 1;
                        return (
                          <tr key={sec.sectionNum} className="align-top hover:bg-slate-50/70">
                            <td className="p-2 border-l border-slate-200 bg-slate-50/70">
                              <div className="font-mono font-black text-teal-900">
                                {isFr ? `Phase ${sec.sectionNum} (45 min)` : `المرحلة ${sec.sectionNum} (45 د)`}
                              </div>
                              <div className="font-bold text-slate-900 mt-1">
                                <MathText text={isFr ? sec.titleFr : sec.titleAr} />
                              </div>
                            </td>
                            <td className="p-2 border-l border-slate-200 space-y-1">
                              <div className="font-black text-amber-950">
                                🔍 {isFr ? `Activité ${sIdx + 1}` : `نشاط بنائي ${sIdx + 1}`}
                              </div>
                              <div className="text-slate-700">
                                <MathText
                                  text={
                                    isFr
                                      ? fiche.introductoryActivity.questionsFr[sIdx % fiche.introductoryActivity.questionsFr.length] || fiche.introductoryActivity.problemContextFr
                                      : fiche.introductoryActivity.questionsAr[sIdx % fiche.introductoryActivity.questionsAr.length] || fiche.introductoryActivity.problemContextAr
                                  }
                                />
                              </div>
                            </td>
                            <td className="p-2 border-l border-slate-200 space-y-1">
                              {firstDef && (
                                <div className="text-slate-800">
                                  <strong className="text-teal-900">{isFr ? firstDef.termFr : firstDef.termAr}: </strong>
                                  <MathText text={isFr ? firstDef.contentFr : firstDef.contentAr} />
                                </div>
                              )}
                              {firstTheo && (
                                <div className="text-slate-700">
                                  <strong className="text-indigo-900">{isFr ? firstTheo.nameFr : firstTheo.nameAr}: </strong>
                                  <MathText text={isFr ? firstTheo.statementFr : firstTheo.statementAr} />
                                </div>
                              )}
                            </td>
                            <td className="p-2 space-y-1">
                              {firstEx && (
                                <div className="text-slate-800">
                                  <strong className="text-emerald-900">
                                    ✍️ {isFr ? "Application :" : "تطبيق فوري:"}{" "}
                                  </strong>
                                  <MathText text={isFr ? firstEx.statementFr : firstEx.statementAr} />
                                </div>
                              )}
                              <div className="inline-block px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-950 font-black">
                                🎯{" "}
                                {isFr
                                  ? `Exercices à faire : Ex ${exStart} et Ex ${exStart + 1} de la série`
                                  : `تمارين للإنجاز: التمرين ${exStart} والتمرين ${exStart + 1} من السلسلة`}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 1. المحطة الأولى: الوضعية الانطلاقية والنشاط البنائي الاستكشافي */}
            <div className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3.5 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-900 text-cyan-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                    {isFr ? "ÉTAPE 1" : "المحطة الأولى"}
                  </span>
                  <h4 className="font-black text-sm text-slate-950">
                    {isFr ? fiche.introductoryActivity.titleFr : fiche.introductoryActivity.titleAr}
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-slate-600 font-bold bg-slate-100 px-2 py-0.5 rounded">
                  ⏱ {fiche.sessionsDistribution.activitiesHours}
                </span>
              </div>

              {/* سياق المسألة ونص النشاط */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2 text-xs">
                <div className="font-bold text-slate-900">
                  📌 {isFr ? "Situation-problème & Contexte mathématique :" : "سياق المسألة ونص النشاط البنائي:"}
                </div>
                <p className="text-slate-700 leading-relaxed font-medium">
                  <MathText text={isFr ? fiche.introductoryActivity.problemContextFr : fiche.introductoryActivity.problemContextAr} />
                </p>
                <div className="space-y-1.5 pt-1.5 border-t border-slate-200/80">
                  {(isFr ? fiche.introductoryActivity.questionsFr : fiche.introductoryActivity.questionsAr).map((q, qIdx) => (
                    <div key={qIdx} className="text-slate-800 text-[11.5px] bg-white p-2 rounded-lg border border-slate-200 font-semibold">
                      <MathText text={q} />
                    </div>
                  ))}
                </div>
              </div>

              {/* التخمينات المنتظرة والعوائق الإبستمولوجية */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                <div className="bg-cyan-50/70 border border-cyan-200 rounded-xl p-3 space-y-1 text-cyan-950">
                  <span className="font-bold block">💡 {isFr ? "Conjectures attendues des élèves :" : "التخمينات والفرضيات المنتظرة من المتعلمين:"}</span>
                  <ul className="list-disc list-inside space-y-0.5 text-cyan-900">
                    {(isFr ? fiche.introductoryActivity.expectedConjecturesFr : fiche.introductoryActivity.expectedConjecturesAr).map((c, cIdx) => (
                      <li key={cIdx}><MathText text={c} inline /></li>
                    ))}
                  </ul>
                </div>
                <div className="bg-rose-50/70 border border-rose-200 rounded-xl p-3 space-y-1 text-rose-950">
                  <span className="font-bold block">⚠️ {isFr ? "Obstacles épistémologiques et didactiques :" : "العوائق الإبستمولوجية والتمثلات الشائعة:"}</span>
                  <p className="text-rose-900 leading-relaxed">
                    <MathText text={isFr ? fiche.introductoryActivity.epistemologicalObstaclesFr : fiche.introductoryActivity.epistemologicalObstaclesAr} />
                  </p>
                </div>
              </div>
            </div>

            {/* 2. المحطة الثانية: محتوى الدرس كامل مع التعاريف، المبرهنات، البراهين التأسيسية، والأمثلة المحلولة */}
            <div data-sync-section="EXERCISES" className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-900 text-teal-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                    {isFr ? "ÉTAPE 2" : "المحطة الثانية"}
                  </span>
                  <h4 className="font-black text-sm text-slate-950">
                    {isFr ? "Contenu Intégral du Cours & Formalisation Théorique" : "محتوى الدرس الكامل: التعاريف، المبرهنات مع البراهين، والأمثلة المحلولة خطوة بخطوة"}
                  </h4>
                </div>
                <span className="text-[10.5px] font-mono text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded font-bold">
                  {isFr ? "Théorie & Démonstrations" : "المتن النظري والبراهين"}
                </span>
              </div>

              {fiche.fullCourseContent.map((sec) => (
                <div key={sec.sectionNum} className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-4 shadow-2xs">
                  <div className="border-b border-slate-200 pb-2">
                    <h5 className="font-black text-xs md:text-sm text-slate-950 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-lg bg-teal-50 border border-teal-200 text-teal-800 flex items-center justify-center font-bold text-xs">
                        {sec.sectionNum}
                      </span>
                      <span>{isFr ? sec.titleFr : sec.titleAr}</span>
                    </h5>
                    {(sec.axisSummaryAr || sec.axisSummaryFr) && (
                      <p className="text-[11px] text-slate-500 font-medium mt-1 mr-8">
                        {isFr ? sec.axisSummaryFr : sec.axisSummaryAr}
                      </p>
                    )}
                  </div>

                  {/* التعاريف الرياضية */}
                  {sec.definitions.length > 0 && (
                    <div className="space-y-2">
                      <span className="font-extrabold text-[11px] text-teal-950 uppercase tracking-wide block">
                        {isFr ? "Définitions formelles :" : "التعاريف الرياضية المؤسسة:"}
                      </span>
                      {sec.definitions.map((def, dIdx) => (
                        <div key={dIdx} className="p-3.5 rounded-xl bg-teal-50/50 border border-teal-200/90 space-y-1.5 text-xs">
                          <div className="font-black text-teal-950 flex items-center gap-1.5">
                            <span className="font-serif text-teal-700">📖</span>
                            <span>{isFr ? def.termFr : def.termAr}</span>
                          </div>
                          <div className="text-slate-800 leading-relaxed font-medium">
                            <MathText text={isFr ? def.contentFr : def.contentAr} />
                          </div>
                          {def.notationMath && (
                            <div className="pt-1 font-mono text-center text-teal-900 font-bold bg-white/90 p-2 rounded-lg border border-teal-200 text-[11.5px] select-all overflow-x-auto max-w-full">
                              <MathText text={def.notationMath} inline />
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* المبرهنات والقواعد والخاصيات الأساسية مع البراهين */}
                  {sec.theorems.length > 0 && (
                    <div className="space-y-2.5">
                      <span className="font-extrabold text-[11px] text-slate-900 uppercase tracking-wide block">
                        {isFr ? "Théorèmes officiels et démonstrations au programme :" : "المبرهنات والخاصيات الجوهرية والبراهين التأسيسية المقررة:"}
                      </span>
                      {sec.theorems.map((theo, tIdx) => (
                        <div key={tIdx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-300 space-y-2.5 text-xs">
                          <div className="font-black text-slate-950 flex items-center justify-between border-b border-slate-200 pb-1.5">
                            <span className="flex items-center gap-1.5">
                              <span className="text-cyan-700 font-serif">⚡</span>
                              <span>{isFr ? theo.nameFr : theo.nameAr}</span>
                            </span>
                            <span className="text-[10px] font-mono text-slate-500 font-bold bg-white px-2 py-0.5 rounded border border-slate-200">
                              {isFr ? "Théorème officiel" : "مبرهنة رسمية"}
                            </span>
                          </div>
                          <div className="text-slate-900 leading-relaxed font-semibold">
                            <MathText text={isFr ? theo.statementFr : theo.statementAr} />
                          </div>
                          {theo.conditionsAr && theo.conditionsAr.length > 0 && (
                            <div className="text-[10.5px] text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                              <span className="font-bold text-slate-900 block">
                                🔍 {isFr ? "Conditions préalables d'application (Hypothèses) :" : "شروط وفرضيات التطبيق الضرورية:"}
                              </span>
                              <ul className="list-disc list-inside space-y-0.5">
                                {(isFr ? theo.conditionsFr : theo.conditionsAr)?.map((cond, cIdx) => (
                                  <li key={cIdx}><MathText text={cond} inline /></li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* عناصر البرهان التأسيسي المقررة رسمياً */}
                          {(theo.proofAr || theo.proofFr) && ficheContentDetailLevel !== "SYNTHETIC_OFFICIAL" && (
                            <div className="text-[10.5px] text-slate-800 bg-cyan-50/40 p-2.5 rounded-lg border border-cyan-200/80 leading-relaxed space-y-1">
                              <span className="font-bold text-cyan-950 flex items-center gap-1">
                                <span>✍️</span>
                                <span>{isFr ? "Démonstration formelle (au programme) :" : "البرهان التأسيسي المقابل (مقرر رسمياً):"}</span>
                              </span>
                              <div className="font-medium text-slate-700">
                                <MathText text={isFr ? theo.proofFr : theo.proofAr} />
                              </div>
                            </div>
                          )}

                          {/* النتيجة المباشرة للمبرهنة إن وجدت */}
                          {(theo.corollaryAr || theo.corollaryFr) && (
                            <div className="text-[10.5px] text-teal-900 bg-teal-50/60 p-2 rounded-lg border border-teal-200">
                              <span className="font-bold">{isFr ? "Corollaire direct :" : "نتيجة مباشرة:"} </span>
                              <span><MathText text={isFr ? theo.corollaryFr : theo.corollaryAr} /></span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* الأمثلة التطبيقية المحلولة خطوة بخطوة */}
                  {sec.solvedExamples.length > 0 && (
                    <div className="space-y-2">
                      <span className="font-extrabold text-[11px] text-cyan-950 uppercase tracking-wide block">
                        {isFr ? "Exemples d'application résolus pas à pas :" : "أمثلة تطبيقية نموذجية محلولة خطوة بخطوة:"}
                      </span>
                      {sec.solvedExamples.map((ex, eIdx) => (
                        <div key={eIdx} className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2.5 text-xs shadow-2xs">
                          <div className="font-black text-slate-950 flex items-center justify-between border-b border-slate-100 pb-1.5">
                            <span className="flex items-center gap-1.5">
                              <span className="w-5 h-5 rounded bg-slate-900 text-white flex items-center justify-center text-[10px] font-mono">
                                {ex.difficultyLevel || "N1"}
                              </span>
                              <span>{isFr ? ex.titleFr : ex.titleAr}</span>
                            </span>
                            <span className="text-[10px] font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-bold">
                              {isFr ? "Méthode pas à pas" : "خطوات الحل"}
                            </span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80 font-medium text-slate-800">
                            <MathText text={isFr ? ex.statementFr : ex.statementAr} />
                          </div>
                          <div className="space-y-1 text-[11.5px]">
                            <span className="font-bold text-slate-900 block">{isFr ? "Démarche de résolution :" : "مسار الحل والاستدلال الديداكتيكي:"}</span>
                            {(isFr ? ex.solutionStepsFr : ex.solutionStepsAr).map((step, sIdx) => (
                              <div key={sIdx} className="text-slate-700 leading-relaxed font-mono text-[11px] bg-slate-50/50 p-1.5 rounded border border-slate-100">
                                <MathText text={step} />
                              </div>
                            ))}
                          </div>
                          <div className="text-[10.5px] text-teal-950 bg-teal-50/80 p-2 rounded-lg border border-teal-200 font-medium">
                            🧑‍🏫 <strong>{isFr ? "Conseil de l'enseignant :" : "توجيه تربوي للمدرس:"}</strong>{" "}
                            <MathText text={isFr ? ex.pedagogicalNoteFr : ex.pedagogicalNoteAr} inline />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* الأخطاء الشائعة والمنزلقات الواجب تفاديها */}
                  {sec.commonMistakesAr && sec.commonMistakesAr.length > 0 && (
                    <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3 text-[11px] space-y-1 text-amber-950">
                      <span className="font-bold block flex items-center gap-1">
                        <span>⚠️</span>
                        <span>{isFr ? "Erreurs courantes des élèves & Pièges à éviter :" : "الأخطاء الشائعة لدى المتعلمين والمنزلقات الواجب تفاديها:"}</span>
                      </span>
                      <ul className="list-disc list-inside space-y-0.5 text-amber-900 font-medium">
                        {(isFr ? sec.commonMistakesFr : sec.commonMistakesAr)?.map((mistake, mIdx) => (
                          <li key={mIdx}><MathText text={mistake} inline /></li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* كبسولة جدول الصيغ والقواعد الرسمية المركزة */}
              {fiche.officialFormulasSummary && fiche.officialFormulasSummary.length > 0 && (
                <div className="avoid-break bg-slate-900 text-white rounded-2xl p-4 md:p-5 space-y-3 shadow-md">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-cyan-400 font-black text-base">∑</span>
                      <h5 className="font-black text-xs md:text-sm text-cyan-300">
                        {isFr ? "Formulaire de Synthèse des Relations et Formules Officielles" : "جدول القوانين والصيغ والترميزات الرياضية الرسمية المركزة"}
                      </h5>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">
                      {isFr ? "Aide-mémoire didactique" : "تذكرة رياضية مركزة"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                    {fiche.officialFormulasSummary.map((f, fIdx) => (
                      <div key={fIdx} className="min-w-0 bg-slate-800/80 p-2.5 rounded-xl border border-slate-700 space-y-1">
                        <div className="text-cyan-300 font-bold text-[10.5px]">
                          {isFr ? f.titleFr : f.titleAr}
                        </div>
                        <div className="font-mono text-white text-center font-bold bg-slate-950 p-1.5 rounded border border-slate-800 text-[11px] overflow-x-auto max-w-full">
                          <MathText text={f.latex} inline />
                        </div>
                        <div className="text-slate-400 text-[10px] overflow-x-auto max-w-full">
                          <MathText text={f.domainOrCondition} inline />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* بطاقة الطرائق المنهجية للتحرير الرياضي وشبكة التملك الذاتي (Fiches Méthodes & Checklist) */}
              <div className="avoid-break bg-white border-2 border-indigo-900 rounded-2xl p-4 md:p-5 space-y-3.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-indigo-950 text-amber-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                      {isFr ? "FICHES MÉTHODES & RÉDACTION" : "بطاقة الطرائق ومنهجية التحرير"}
                    </span>
                    <h5 className="font-black text-xs md:text-sm text-indigo-950">
                      {isFr
                        ? "Stratégies de Rédaction Mathématique aux Devoirs Surveillés & Examen"
                        : "دليل الطرائق المنهجية للإجابة على الأسئلة النمطية في الفروض والامتحانات"}
                    </h5>
                  </div>
                  <span className="text-[10px] font-mono text-indigo-800 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded font-bold">
                    {isFr ? "Comment démontrer que... ?" : "كيف نبرهن بدقة أن...؟"}
                  </span>
                </div>

                <div className="overflow-x-auto max-w-full border border-slate-200 rounded-xl">
                  <table className="w-full table-fixed text-right text-[11px] border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white font-bold">
                        <th className="p-2 border-l border-slate-800 w-[30%]">
                          {isFr ? "Capacité / Question Type au DS" : "المهارة المستهدفة / السؤال النمطي في الفرض"}
                        </th>
                        <th className="p-2 border-l border-slate-800 w-[32%]">
                          {isFr ? "Outil & Hypothèses à vérifier" : "الأداة الرياضية والشروط القبلية اللازمة"}
                        </th>
                        <th className="p-2 w-[38%]">
                          {isFr ? "Schéma de Rédaction Officielle" : "قالب التحرير النموذجي لضمان النقطة الكاملة"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {(isFr ? fiche.expectedCapacitiesFr : fiche.expectedCapacitiesAr)
                        .slice(0, 4)
                        .map((capText, cIdx) => {
                          const isPlanarVec =
                            ficheLesson.subCategory === "هندسة مستوية" ||
                            /متجه|إسقاط|vector|projection/i.test(
                              `${fiche.lessonTitleAr} ${fiche.lessonTitleFr}`
                            );
                          const toolText = isFr
                            ? isPlanarVec
                              ? "Relation de Chasles, base (AB⃗, AC⃗) et facteur de colinéarité k ∈ ℝ."
                              : "Vérifier les conditions et hypothèses du théorème applicable."
                            : isPlanarVec
                            ? "توظيف علاقة شال وتوحيد الأساس المتجهي (AB⃗, AC⃗) والبحث عن معامل الاستقامية k."
                            : "التحقق الصريح من الشروط والفرضيات اللازمة لتطبيق الخاصية أو المبرهنة.";
                          const templateText = isFr
                            ? isPlanarVec
                              ? "« D'après la relation de Chasles, on a u⃗ = k·v⃗, donc les vecteurs sont colinéaires et les points sont alignés. »"
                              : "« Les hypothèses étant vérifiées, d'après le théorème officiel, on conclut que [Résultat]. »"
                            : isPlanarVec
                            ? "« باستعمال علاقة شال نجد أن u⃗ = k·v⃗، ومنه المتجهتان مستقيميتان والنقط المطلوبة مستقيمية. »"
                            : "« بما أن الشروط محققة، فإنه حسب الخاصية الرسمية نستنتج أن النتيجة المطلوبة محققة. »";
                          return (
                            <tr key={cIdx} className="hover:bg-slate-50">
                              <td className="p-2 border-l border-slate-200 font-bold text-slate-900 break-words">
                                {cIdx + 1}. {capText}
                              </td>
                              <td className="p-2 border-l border-slate-200 text-slate-700 break-words">
                                <MathText text={toolText} inline />
                              </td>
                              <td className="p-2 text-indigo-950 font-medium bg-indigo-50/40 break-words">
                                <MathText text={templateText} inline />
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 3. المحطة الثالثة: السيناريو الديداكتيكي وتدبير الحصص (تُعرض في الجذاذة الكاملة فقط) */}
            {ficheContentDetailLevel !== "SYNTHETIC_OFFICIAL" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-900 text-sky-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                    {isFr ? "ÉTAPE 3" : "المحطة الثالثة"}
                  </span>
                  <h4 className="font-black text-sm text-slate-950">
                    {isFr ? "Tableau Didactique Officiel & Déroulement Séquentiel des Séances" : "جدول السيناريو الديداكتيكي وتدبير مراحل الحصص (Séance par séance)"}
                  </h4>
                </div>
                <span className="text-[10.5px] font-mono text-slate-500 font-bold">
                  {isFr ? "Gestion de classe & Postures" : "تدبير القسم وأدوار الأستاذ والمتعلم"}
                </span>
              </div>

              {/* الجدول الديداكتيكي الرسمي المعتمد من المفتشية */}
              {(ficheScenarioDisplayMode === "GRID_OFFICIAL" || ficheScenarioDisplayMode === "BOTH") && (
                <div className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3.5 shadow-2xs">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                    <span className="font-black text-xs text-slate-900 flex items-center gap-1.5">
                      <span>📋</span>
                      <span>{isFr ? "Grille d'ingénierie didactique officielle (5 phases)" : "الجدول الديداكتيكي الرسمي لتدبير المحطات الخمس للدرس"}</span>
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">
                      {isMission ? "Programme Officiel BOEN & AEFE" : "Note 142-08 & OP 2007"}
                    </span>
                  </div>

                  <div className="overflow-x-auto max-w-full studio-scroll border border-slate-200 rounded-xl">
                    <table className="w-full table-auto text-right text-[10.5px] leading-snug border-collapse">
                      <thead>
                        <tr className="bg-slate-900 text-white font-black border-b border-slate-800">
                          <th className="p-2 border-l border-slate-800">{isFr ? "Étape / Durée" : "المرحلة والمدة"}</th>
                          <th className="p-2 border-l border-slate-800">{isFr ? "Objectifs didactiques" : "الأهداف الإجرائية"}</th>
                          <th className="p-2 border-l border-slate-800">{isFr ? "Rôle de l'enseignant" : "مهام الأستاذ وتدبير القسم"}</th>
                          <th className="p-2 border-l border-slate-800">{isFr ? "Rôle de l'élève" : "مهام ونشاط المتعلم"}</th>
                          <th className="p-2">{isFr ? "Modalités" : "صيغ العمل"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {fiche.didacticSteps.map((step) => (
                          <tr key={step.stepNum} className="hover:bg-slate-50 transition-colors">
                            <td className="p-2.5 font-bold text-slate-950 border-l border-slate-200 bg-slate-50/70 align-top break-words">
                              <div className="font-black text-cyan-900">{isFr ? step.phaseFr : step.phaseAr}</div>
                              <div className="font-mono text-[10px] text-slate-500 font-bold mt-1">⏱ {step.durationMinutes} min</div>
                            </td>
                            <td className="p-2.5 border-l border-slate-200 align-top text-slate-700 break-words">
                              <ul className="list-disc list-inside space-y-0.5">
                                {(isFr ? step.objectifsFr : step.objectifsAr).map((obj, oIdx) => (
                                  <li key={oIdx}>{obj}</li>
                                ))}
                              </ul>
                            </td>
                            <td className="p-2.5 border-l border-slate-200 align-top text-slate-700 leading-relaxed break-words">
                              {isFr ? step.teacherRoleFr : step.teacherRoleAr}
                            </td>
                            <td className="p-2.5 border-l border-slate-200 align-top text-slate-700 leading-relaxed break-words">
                              {isFr ? step.studentRoleFr : step.studentRoleAr}
                            </td>
                            <td className="p-2.5 align-top text-slate-600 text-[10.5px] break-words">
                              {isFr ? step.modalitiesFr : step.modalitiesAr}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* السيناريو البيداغوجي التفصيلي حصة بحصة (Séance par séance) */}
              {(ficheScenarioDisplayMode === "CARDS_BY_SESSION" || ficheScenarioDisplayMode === "BOTH") &&
                fiche.detailedSessionScenarios &&
                fiche.detailedSessionScenarios.length > 0 && (
                  <div className="space-y-4">
                    <div className="border-b border-slate-200 pb-1.5 flex items-center justify-between">
                      <span className="font-black text-xs text-slate-900 flex items-center gap-1.5">
                        <span>🗓</span>
                        <span>{isFr ? "Scénario détaillé séance par séance (Micro-ingénierie)" : "السيناريو الديداكتيكي التفصيلي لكل حصة دراسية على حدة"}</span>
                      </span>
                      <span className="text-[10px] font-mono text-cyan-800 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded font-bold">
                        {fiche.detailedSessionScenarios.length} {isFr ? "séances détaillées" : "حصص مفصلة بدقة"}
                      </span>
                    </div>

                    {fiche.detailedSessionScenarios.map((session) => (
                      <div key={session.sessionNum} className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3.5 shadow-2xs">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-slate-900 text-cyan-300 flex items-center justify-center font-mono font-bold text-xs">
                              S{session.sessionNum}
                            </span>
                            <div>
                              <h5 className="font-black text-xs md:text-sm text-slate-950">
                                {isFr ? session.sessionTitleFr : session.sessionTitleAr}
                              </h5>
                              <span className="text-[10.5px] text-slate-500 font-medium">
                                {isFr ? session.sessionTypeFr : session.sessionTypeAr}
                              </span>
                            </div>
                          </div>
                          <span className="text-[11px] font-mono font-bold text-cyan-800 bg-cyan-50 px-2.5 py-1 rounded-lg border border-cyan-200">
                            ⏱ {session.durationLabel}
                          </span>
                        </div>

                        {/* الأهداف الإجرائية للحصة */}
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-1 text-[11px]">
                          <span className="font-bold text-slate-900 block">
                            🎯 {isFr ? "Objectifs opérationnels de la séance :" : "الأهداف الإجرائية الدقيقة للحصة:"}
                          </span>
                          <ul className="list-disc list-inside text-slate-700 space-y-0.5 font-medium">
                            {(isFr ? session.operationalObjectivesFr : session.operationalObjectivesAr).map((obj, idx) => (
                              <li key={idx}>{obj}</li>
                            ))}
                          </ul>
                        </div>

                        {/* المقاطع الديداكتيكية الدقيقة للحصة */}
                        <div className="space-y-2">
                          <span className="font-extrabold text-[11px] text-slate-900 block">
                            {isFr ? "Déroulement minuté des moments didactiques :" : "المسار الزمني الدقيق للمقاطع الديداكتيكية للحصة:"}
                          </span>
                          <div className="grid grid-cols-1 gap-2">
                            {session.moments.map((m, mIdx) => (
                              <div key={mIdx} className="p-3 rounded-xl bg-white border border-slate-200/90 space-y-2 text-[11px] shadow-2xs">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                                  <span className="font-bold text-slate-950">
                                    {isFr ? m.momentTitleFr : m.momentTitleAr}
                                  </span>
                                  <span className="font-mono text-cyan-700 font-bold bg-cyan-50 px-2 py-0.5 rounded text-[10px]">
                                    ⏱ {m.durationMin} min
                                  </span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-slate-700">
                                  <div>
                                    <span className="font-bold text-slate-900">🧑‍🏫 {isFr ? "Professeur :" : "تدخلات الأستاذ:"} </span>
                                    <span>{isFr ? m.teacherRoleFr : m.teacherRoleAr}</span>
                                  </div>
                                  <div>
                                    <span className="font-bold text-slate-900">👨‍🎓 {isFr ? "Élève :" : "أنشطة التلميذ:"} </span>
                                    <span>{isFr ? m.studentRoleFr : m.studentRoleAr}</span>
                                  </div>
                                </div>
                                <div className="flex flex-wrap items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-100">
                                  <span><strong>{isFr ? "Modalité :" : "صيغة العمل:"}</strong> {isFr ? m.workModalityFr : m.workModalityAr}</span>
                                  <span><strong>{isFr ? "Supports :" : "المعينات:"}</strong> {isFr ? m.materialsFr : m.materialsAr}</span>
                                  <span className="text-emerald-700 font-semibold"><strong>{isFr ? "Indicateur :" : "مؤشر التملك:"}</strong> {isFr ? m.assessmentIndicatorFr : m.assessmentIndicatorAr}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* خلاصة الحصة والتكليف المنزلي */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[10.5px]">
                          <div>
                            <span className="font-bold text-slate-900">📌 {isFr ? "Bilan de fin de séance :" : "خلاصة الحصة:"} </span>
                            <span className="text-slate-700">{isFr ? session.summaryRuleFr : session.summaryRuleAr}</span>
                          </div>
                          {(session.homeworkTaskAr || session.homeworkTaskFr) && (
                            <div className="text-cyan-950 bg-cyan-50/80 px-2.5 py-1 rounded-lg border border-cyan-200 font-medium">
                              <strong>🏠 {isFr ? "Travail personnel :" : "التكليف المنزلي:"}</strong> {isFr ? session.homeworkTaskFr : session.homeworkTaskAr}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
            </div>
            )}

            {/* 4. المحطة الرابعة: إدماج TICE وبرمجة بايثون (GeoGebra & Python Script) */}
            {includeFicheTICE && (
              <div className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-900 text-teal-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                      {isFr ? "ÉTAPE 4" : "المحطة الرابعة"}
                    </span>
                    <h4 className="font-black text-sm text-slate-950">
                      {isFr ? "Intégration des TICE & Algorithmique Python" : "إدماج التكنولوجيا TICE والبرمجة بالبايثون (GeoGebra & Python)"}
                    </h4>
                  </div>
                  <span className="text-[10.5px] font-mono text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                    NumWorks · Python 3.x · GeoGebra 6
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* نشاط GeoGebra */}
                  <div className="min-w-0 p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <div className="font-black text-slate-950 flex items-center gap-1.5 border-b border-slate-200 pb-1.5">
                      <span className="font-serif text-teal-700 font-black">📐</span>
                      <span>{isFr ? fiche.ticeIntegration.geogebraActivity.titleFr : fiche.ticeIntegration.geogebraActivity.titleAr}</span>
                    </div>
                    <p className="text-slate-700 leading-relaxed font-medium">
                      <MathText text={isFr ? fiche.ticeIntegration.geogebraActivity.goalFr : fiche.ticeIntegration.geogebraActivity.goalAr} inline />
                    </p>
                    <div className="space-y-1 pt-1 text-[11px]">
                      <span className="font-bold text-slate-900 block">{isFr ? "Protocole de manipulation :" : "خطوات الإنجاز والمحاكاة على GeoGebra:"}</span>
                      {(isFr ? fiche.ticeIntegration.geogebraActivity.stepsFr : fiche.ticeIntegration.geogebraActivity.stepsAr).map((step, sIdx) => (
                        <div key={sIdx} className="bg-white p-1.5 rounded border border-slate-200 text-slate-700 font-mono text-[10.5px] break-words">
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* كود وخوارزمية بايثون */}
                  <div className="min-w-0 p-3.5 rounded-xl bg-slate-950 text-slate-100 border border-slate-800 space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1.5 text-cyan-300 font-sans font-black">
                      <span>🐍 {isFr ? fiche.ticeIntegration.pythonScript.titleFr : fiche.ticeIntegration.pythonScript.titleAr}</span>
                      <span className="text-[10px] text-slate-400 font-mono">script.py</span>
                    </div>
                    <pre dir="ltr" className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 overflow-x-auto max-w-full text-[11px] leading-relaxed text-teal-200 select-all font-mono">
                      {fiche.ticeIntegration.pythonScript.code}
                    </pre>
                    <div className="text-[10.5px] font-sans text-slate-300 leading-relaxed pt-1">
                      <span className="font-bold text-cyan-300">{isFr ? "Explication :" : "شرح الخوارزمية:"} </span>
                      <MathText text={isFr ? fiche.ticeIntegration.pythonScript.explanationFr : fiche.ticeIntegration.pythonScript.explanationAr} inline />
                    </div>
                    <div className="text-[10px] font-mono text-emerald-400 bg-slate-900/90 p-1.5 rounded border border-emerald-900/50">
                      <span>Output : </span>
                      <span>{fiche.ticeIntegration.pythonScript.sampleOutput}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. المحطة الخامسة: التقويم التكويني والدعم الفوري والعمل المنزلي */}
            {includeFicheFormativeEval && (
              <div data-sync-section="SOLUTIONS" className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3.5 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-slate-900 text-cyan-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                      {isFr ? "ÉTAPE 5" : "المحطة الخامسة"}
                    </span>
                    <h4 className="font-black text-sm text-slate-950">
                      {isFr ? fiche.formativeEvaluation.titleFr : fiche.formativeEvaluation.titleAr}
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-slate-600 font-bold bg-slate-100 px-2 py-0.5 rounded">
                    ⏱ 20 min · {isFr ? "Bilan & Remédiation" : "تفييء ودعم"}
                  </span>
                </div>

                {/* تمرين التقويم التكويني الوجيز */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                  <div className="font-bold text-slate-900">
                    🎯 <MathText text={isFr ? fiche.formativeEvaluation.testExerciseFr.statement : fiche.formativeEvaluation.testExerciseAr.statement} />
                  </div>
                  <div className="space-y-1.5">
                    {(isFr ? fiche.formativeEvaluation.testExerciseFr.questions : fiche.formativeEvaluation.testExerciseAr.questions).map((q, qIdx) => (
                      <div key={qIdx} className="flex justify-between items-center bg-white p-2 rounded-lg border border-slate-200 text-[11px]">
                        <span className="font-semibold text-slate-800"><MathText text={q} /></span>
                        <span className="font-mono text-cyan-800 font-bold text-[10.5px]">
                          {(isFr ? fiche.formativeEvaluation.testExerciseFr.markingScheme : fiche.formativeEvaluation.testExerciseAr.markingScheme)[qIdx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* استراتيجيات المعالجة والعمل المنزلي */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
                  <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-3 space-y-1 text-teal-950">
                    <span className="font-bold block">💡 {isFr ? "Dispositif de remédiation immédiate :" : "خطة المعالجة والدعم الفوري للتعثرات:"}</span>
                    <ul className="list-disc list-inside space-y-0.5 text-teal-900">
                      {(isFr ? fiche.formativeEvaluation.remediationStrategiesFr : fiche.formativeEvaluation.remediationStrategiesAr).map((rem, rIdx) => (
                        <li key={rIdx}>{rem}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-100/80 border border-slate-300 rounded-xl p-3 space-y-1 text-slate-900">
                    <span className="font-bold block">🏠 {isFr ? "Prescriptions de travail personnel hors classe :" : "التكليفات والعمل المنزلي الذاتي (دفتر النصوص):"}</span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-700">
                      {(isFr ? fiche.formativeEvaluation.homeworkAssignmentsFr : fiche.formativeEvaluation.homeworkAssignmentsAr).map((hw, hIdx) => (
                        <li key={hIdx}>{hw}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* 6. المحطة السادسة: مخطط تدبير السبورة الثلاثية وملخص دفتر النصوص الرسمي (ينطلق 08:00 صباحاً) */}
            {(() => {
              const bbPlan = generateTriptychBlackboardPlan(ficheLesson);
              const cahierSummary = generateCahierDeTextesSummary(ficheLesson, 4);
              return (
                <div className="avoid-break space-y-4 pt-2">
                  {/* مخطط تدبير السبورة الثلاثية */}
                  <div className="bg-slate-900 text-white rounded-2xl p-4 md:p-5 space-y-3 border border-slate-700 shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-serif text-amber-300 font-black text-base">☵</span>
                        <h5 className="font-black text-xs md:text-sm text-amber-200">
                          {isFr ? "Plan de Gestion du Tableau Noir Triptyque (Ingénierie Didactique) :" : "مخطط تدبير السبورة الثلاثية لحصة الرياضيات (الهندسة الديداكتيكية):"}
                        </h5>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">
                        {isFr ? "Organisation visuelle de classe" : "التنظيم البصري لفضاء السبورة"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px]">
                      <div className="bg-emerald-950/80 border border-emerald-800/80 p-3 rounded-xl space-y-1.5">
                        <span className="font-black text-amber-300 block border-b border-emerald-800 pb-1">
                          1. {isFr ? bbPlan.leftPanelFr : bbPlan.leftPanelAr}
                        </span>
                        <ul className="space-y-0.5 text-emerald-200 text-[10.5px]">
                          {(isFr ? bbPlan.leftPanelItemsFr : bbPlan.leftPanelItemsAr).map((item, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span>•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-700 space-y-1.5">
                        <span className="font-black text-cyan-300 block border-b border-slate-800 pb-1">
                          2. {isFr ? bbPlan.centerPanelFr : bbPlan.centerPanelAr}
                        </span>
                        <ul className="space-y-0.5 text-slate-300 text-[10.5px]">
                          {(isFr ? bbPlan.centerPanelItemsFr : bbPlan.centerPanelItemsAr).map((item, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span>•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-indigo-950/80 border border-indigo-800/80 p-3 rounded-xl space-y-1.5">
                        <span className="font-black text-teal-300 block border-b border-indigo-800 pb-1">
                          3. {isFr ? bbPlan.rightPanelFr : bbPlan.rightPanelAr}
                        </span>
                        <ul className="space-y-0.5 text-indigo-200 text-[10.5px]">
                          {(isFr ? bbPlan.rightPanelItemsFr : bbPlan.rightPanelItemsAr).map((item, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span>•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* ملخص دفتر النصوص الرسمي (ينطلق على الساعة 08:00 صباحاً) */}
                  <div className="bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3 shadow-2xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                      <span className="font-black text-xs md:text-sm text-slate-950 flex items-center gap-1.5">
                        <span>📖</span>
                        <span>
                          {isFr
                            ? "Cahier de Textes Officiel — Synthèse des Séances (Démarrage 08:00) :"
                            : "ملخص سجل دفتر النصوص الرسمي — توزيع الحصص والتكليفات (ينطلق 08:00 صباحاً):"}
                        </span>
                      </span>
                      <span className="text-[10px] font-mono text-indigo-900 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded font-bold">
                        {isFr ? "Horaire Officiel : dès 08:00" : "التوقيت الرسمي: ابتداءً من 08:00 صباحاً"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {cahierSummary.map((cs) => (
                        <div key={cs.sessionNumber} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1.5">
                          <div className="flex flex-wrap justify-between items-center gap-1 border-b border-slate-200 pb-1 text-slate-900 font-bold">
                            <span className="flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-slate-900 text-cyan-300 font-mono text-[10px]">
                                {cs.timeSlotLabel}
                              </span>
                              <span>{isFr ? cs.courseTitleFr : cs.courseTitleAr}</span>
                            </span>
                            <span className="font-mono text-[10px] text-indigo-800 bg-indigo-50 border border-indigo-200 px-1.5 py-0.5 rounded">
                              {cs.curriculumRefCode}
                            </span>
                          </div>
                          <div className="text-[10.5px] font-semibold text-teal-800">
                            {isFr ? cs.sessionTypeFr : cs.sessionTypeAr}
                          </div>
                          <div className="text-[11px] text-slate-700 space-y-0.5">
                            <span className="font-semibold block">{isFr ? "Activités conduites :" : "الأنشطة المنجزة:"}</span>
                            <ul className="list-disc list-inside text-[10.5px] text-slate-600">
                              {(isFr ? cs.activitiesConductedFr : cs.activitiesConductedAr).map((act, idx) => (
                                <li key={idx}>{act}</li>
                              ))}
                            </ul>
                          </div>
                          <div className="text-[10.5px] text-indigo-900 font-medium pt-1 border-t border-slate-200/60">
                            <strong>{isFr ? "Devoirs :" : "التكليفات:"} </strong>
                            <span>{isFr ? cs.homeworkAssignedFr : cs.homeworkAssignedAr}</span>
                          </div>
                          <div className="text-[10px] text-emerald-800 font-mono">
                            ✓ {isFr ? cs.absencesRecordFr : cs.absencesRecordAr}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
      </div>
    );
  }
);

FichePreviewSheet.displayName = "FichePreviewSheet";

export default FichePreviewSheet;
