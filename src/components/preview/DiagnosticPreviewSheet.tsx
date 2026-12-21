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


export interface DiagnosticPreviewSheetProps {
  className?: string;
  ctx: any;
}

/**
 * عارض الروائز التشخيصية وشبكات التفريغ — مستخرج فعلياً ومحمّل كسولياً بـ React.lazy و React.memo.
 */
export const DiagnosticPreviewSheet: React.FC<DiagnosticPreviewSheetProps> = React.memo(
  ({ className = "", ctx }) => {
    const {
      customDiagnosticPaper,
      diagDuration,
      effectiveExerciseBoxClass,
      effectiveExerciseHeaderClass,
      examModel,
      includeAnswerWorkspace,
      includeDetailedSolutions,
      insertedFigures,
      isAnyKouziberSuiteActive,
      isFr,
      isInlineEditable,
      kouziberPalette,
      latexPackageTheme,
      onDeleteFigure,
      onOpenDiagnosticAndSpecStudio,
      onOpenInteractiveQuiz,
      onUpdateFigure,
      problemTcbStyles,
      prof,
      renderDocumentHeader,
      renderExerciseFigureDropZone,
      renderStudentAnswerWorkspace,
      school,
      showAnswerKey,
      tcolorboxConfig,
      track,
      year,
    } = ctx;

    return (
      <div
        data-preview-sheet="DIAGNOSTIC"
        className={`preview-sheet-diagnostic ${className}`}
      >
        {(() => {
        const activeDiagModel: "A" | "B" = examModel === "B" ? "B" : "A";
        const diagPaper =
          customDiagnosticPaper ||
          generateMoroccanDiagnosticPaper(
            track.code,
            diagDuration,
            activeDiagModel
          );
        const diagQrUrl = buildDiagnosticInteractiveQrUrl({
          trackCode: track.code,
          examModel: activeDiagModel,
        });
        const diagQrSvg = renderQrSvgString(
          diagQrUrl,
          88,
          "#1e1b4b",
          "#ffffff"
        );
        const diagVerificationPin = `DIAG-${track.code}-${activeDiagModel}`;

        return (
          <div className="space-y-5 text-xs md:text-sm">
            <div data-sync-section="HEADER">
              {renderDocumentHeader(activeDiagModel)}
            </div>

            {/* إطار التوجيهات الرسمية ومجالات الرائز التشخيصي + رمز QR التفاعلي */}
            <div
              data-sync-section="SPEC_TABLE"
              style={
                isAnyKouziberSuiteActive
                  ? {
                      borderColor: kouziberPalette.borderHex,
                      backgroundColor: kouziberPalette.softBgHex,
                    }
                  : undefined
              }
              className={`avoid-break rounded-xl p-4 space-y-3 shadow-2xs ${
                isAnyKouziberSuiteActive
                  ? "border-2 border-l-[5px] print-exact-color"
                  : "border-2 border-indigo-950 bg-indigo-50/40"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-indigo-200 pb-2">
                <div className="flex items-center gap-2">
                  <span
                    style={
                      isAnyKouziberSuiteActive
                        ? { backgroundColor: kouziberPalette.accentHex, color: "#ffffff" }
                        : undefined
                    }
                    className={`font-mono text-[11px] px-2.5 py-0.5 rounded font-black ${
                      isAnyKouziberSuiteActive ? "" : "bg-indigo-950 text-amber-300"
                    }`}
                  >
                    {isFr ? "CADRE PÉDAGOGIQUE" : "الإطار البيداغوجي"}
                  </span>
                  <h3 className="font-black text-sm text-slate-950">
                    {isFr ? diagPaper.titleFr : diagPaper.titleAr}
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-indigo-900 bg-white border border-indigo-200 px-2.5 py-1 rounded-lg">
                  <span>{isFr ? "Durée :" : "المدة :"} {diagPaper.duration}</span>
                  <span>·</span>
                  <span>{isFr ? "Seuil :" : "عتبة التحكم :"} {diagPaper.masteryThresholdPercent}%</span>
                  <span>·</span>
                  <span className="text-emerald-800">QR: {diagVerificationPin}</span>
                </div>
              </div>

              {/* بطاقة QR التفاعلي للرائز التشخيصي للمكتسبات القبلية */}
              <div className="bg-white border-2 border-indigo-900/80 rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="p-1.5 bg-white border border-slate-300 rounded-lg shrink-0"
                    dangerouslySetInnerHTML={{ __html: sanitizeTrustedSvgMarkup(diagQrSvg) }}
                  />
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-indigo-950 text-amber-300 text-[10px] font-black">
                        {isFr
                          ? "DIAGNOSTIC NUMÉRIQUE INTERACTIF (QR CODE)"
                          : "الرائز التشخيصي التفاعلي عبر QR Code (المكتسبات القبلية)"}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-indigo-900">
                        PIN: {diagVerificationPin}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 font-semibold leading-relaxed">
                      {isFr
                        ? "Scannez ce QR Code pour passer le test diagnostique interactif sur smartphone/tablette avec correction automatique et plan de remédiation par prérequis."
                        : "امسح رمز الاستجابة السريعة (QR Code) لإجراء الاختبار التشخيصي تفاعلياً على الهاتف أو اللوحة والحصول فوراً على بطاقة تشخيص المكتسبات القبلية وخطة الدعم الفردي."}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap sm:flex-col gap-1.5 no-print shrink-0">
                  {onOpenInteractiveQuiz && (
                    <button
                      type="button"
                      onClick={onOpenInteractiveQuiz}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black transition cursor-pointer whitespace-nowrap"
                    >
                      📱 تشغيل الرائز التفاعلي الآن
                    </button>
                  )}
                  {onOpenDiagnosticAndSpecStudio && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenDiagnosticAndSpecStudio("DIAGNOSTIC_STUDIO")
                      }
                      className="px-3 py-1.5 rounded-lg bg-indigo-900 hover:bg-indigo-800 text-white text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
                    >
                      🎯 تخصيص المكتسبات القبلية
                    </button>
                  )}
                </div>
              </div>

              {/* مجالات التقويم المستهدفة */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {diagPaper.domains.map((dom: any) => (
                  <div
                    key={dom.code}
                    className="p-2 rounded-lg bg-white border border-indigo-100 text-center space-y-0.5"
                  >
                    <div className="font-black text-indigo-950 text-[11px]">
                      {isFr ? dom.labelFr : dom.labelAr}
                    </div>
                    <div className="text-[10px] font-mono text-indigo-700 font-bold">
                      {dom.weightPercent}% {isFr ? "de l'épreuve" : "من الرائز"}
                    </div>
                  </div>
                ))}
              </div>

              {/* توجيهات الإنجاز */}
              <div className="bg-white/80 p-3 rounded-lg border border-indigo-100/80 text-[11px] text-slate-700 space-y-1">
                <div className="font-extrabold text-indigo-950">
                  {isFr ? "Directives officielles pour les élèves :" : "توجيهات رسمية للمتعلم(ة) :"}
                </div>
                <ul className="list-disc list-inside space-y-0.5">
                  {(isFr ? diagPaper.instructionsFr : diagPaper.instructionsAr).map((inst: any, i: any) => (
                    <li key={i}>{inst}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* الجزء الأول : أسئلة متعددة الاختيارات (QCM) وفحص المكتسبات الأساسية والتمثلات */}
            <div className="avoid-break border border-slate-300 rounded-xl p-4 space-y-4 bg-white shadow-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-amber-500 text-slate-950 text-[11px] px-2 py-0.5 rounded font-black">
                    PARTIE I
                  </span>
                  <h4 className="font-black text-sm text-slate-950">
                    {isFr
                      ? "Partie I : Questionnaire à Choix Multiples (QCM) & Diagnostic des représentations (4 pts)"
                      : "الجزء الأول : رائز الأسئلة متعددة الاختيارات (QCM) ورصد المفاهيم والتمثلات (4 نقط)"}
                  </h4>
                </div>
                <span className="font-mono text-xs text-indigo-950 font-bold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  4.0 {isFr ? "points" : "نقط"}
                </span>
              </div>

              <div className="space-y-4">
                {diagPaper.qcmItems.map((item: any, qIdx: any) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                  >
                    <div className="flex items-center justify-between font-extrabold text-xs text-slate-900 border-b border-slate-200/80 pb-1.5">
                      <span className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-indigo-950 text-white flex items-center justify-center text-[10px] font-mono shrink-0">
                          {qIdx + 1}
                        </span>
                        <span><MathText text={isFr ? item.questionFr : item.questionAr} inline /></span>
                      </span>
                      <span className="font-mono text-[11px] text-indigo-800 shrink-0">
                        [{item.points} {isFr ? "pt" : "ن"}]
                      </span>
                    </div>

                    {/* خيارات الإجابة الأربعة */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {(isFr ? item.optionsFr : item.optionsAr).map((opt: any) => (
                        <div
                          key={opt.code}
                          className="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200 font-medium"
                        >
                          <span className="font-mono font-bold text-slate-700 w-5 h-5 rounded border border-slate-300 flex items-center justify-center text-[11px] bg-slate-50 shrink-0">
                            {opt.code}
                          </span>
                          <span className="text-slate-800 overflow-x-auto"><MathText text={opt.text} inline /></span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* الجزء الثاني : تمارين التطبيق المباشر والاستدلال الرياضي */}
            <div data-sync-section="EXERCISES" className="space-y-4">
              {diagPaper.directExercises.map((ex: any) => (
                <div
                  key={ex.id}
                  className={`avoid-break space-y-3 ${effectiveExerciseBoxClass}`}
                >
                  <div className={effectiveExerciseHeaderClass}>
                    <div className="flex items-center gap-2">
                      <span className="bg-indigo-950 text-white text-[11px] px-2 py-0.5 rounded font-black">
                        EXERCICE {ex.number}
                      </span>
                      <h4 className="font-black text-sm">
                        {isFr ? ex.titleFr : ex.titleAr}
                      </h4>
                    </div>
                    <span className="font-mono text-xs font-bold text-indigo-950 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded">
                      {ex.totalPoints} {isFr ? "points" : "نقط"}
                    </span>
                  </div>

                  <div className="text-[11px] text-indigo-900 bg-indigo-50/50 p-2 rounded-lg font-bold border border-indigo-100">
                    🎯 {isFr ? "Prérequis ciblé : " : "المكتسب القبلي المستهدف : "}
                    <span className="text-slate-800 font-semibold">{isFr ? ex.prerequisiteFr : ex.prerequisiteAr}</span>
                  </div>

                  <ol className="list-none space-y-2 text-xs text-slate-800 leading-relaxed">
                    {(isFr ? ex.questionsFr : ex.questionsAr).map((q: any, qIdx: any) => (
                      <li key={qIdx} className="space-y-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-bold text-slate-950">{q.label}</span>
                          <span className="flex-1"><MathText text={q.text} /></span>
                          <span className="font-mono text-[10.5px] font-bold text-indigo-900">
                            [{q.points}]
                          </span>
                        </div>
                        {includeAnswerWorkspace &&
                          renderStudentAnswerWorkspace("N1", undefined, true, {
                            questionText: q.text,
                            solutionText: (isFr ? ex.solutionsFr : ex.solutionsAr)[qIdx],
                            points: q.points,
                            workspaceId: `diag_ex_${ex.id}_q_${qIdx}`,
                          })}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            {/* الجزء الثالث : المسألة التشخيصية التوليفية */}
            <div
              data-sync-section="SYNTHESIS_PROBLEM"
              className={`avoid-break space-y-3 ${
                latexPackageTheme === "TCOLORBOX" && tcolorboxConfig.applyToComplexProblems
                  ? problemTcbStyles.boxClass
                  : "border-2 border-indigo-900 rounded-xl p-4 bg-white shadow-xs"
              }`}
            >
              <div
                className={
                  latexPackageTheme === "TCOLORBOX" && tcolorboxConfig.applyToComplexProblems
                    ? problemTcbStyles.headerClass
                    : "flex flex-wrap items-center justify-between border-b-2 border-indigo-100 pb-2 gap-2"
                }
              >
                <div className="flex items-center gap-2">
                  <span className="bg-indigo-950 text-amber-300 text-[11px] px-2.5 py-0.5 rounded font-mono font-black">
                    PROBLÈME
                  </span>
                  <h4 className="font-black text-sm">
                    <MathText text={isFr ? diagPaper.synthesisProblem.titleFr : diagPaper.synthesisProblem.titleAr} inline />
                  </h4>
                </div>
                <span className="font-mono font-extrabold text-indigo-950 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded text-xs">
                  {diagPaper.synthesisProblem.totalPoints} {isFr ? "points" : "نقط"}
                </span>
              </div>

              <div className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg leading-relaxed italic border border-slate-200">
                <MathText text={isFr ? diagPaper.synthesisProblem.contextFr : diagPaper.synthesisProblem.contextAr} />
              </div>

              <div className="space-y-3">
                {(isFr ? diagPaper.synthesisProblem.partsFr : diagPaper.synthesisProblem.partsAr).map((part: any, pIdx: any) => (
                  <div key={pIdx} className="p-3 rounded-xl bg-slate-50/80 border border-slate-200 space-y-2">
                    <div className="font-extrabold text-xs text-indigo-950 border-b border-slate-200 pb-1 flex justify-between items-center">
                      <span><MathText text={part.partTitle} inline /></span>
                      <span className="font-mono text-[11px] text-indigo-800 tabular-nums">
                        ({part.points} {isFr ? "pts" : "ن"})
                      </span>
                    </div>
                    <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-800 leading-relaxed">
                      {part.questions.map((q: any, qIdx: any) => (
                        <li key={qIdx} className="space-y-1">
                          <span><MathText text={q} /></span>
                          {includeAnswerWorkspace &&
                            renderStudentAnswerWorkspace("N3", undefined, true, {
                              questionText: q,
                              points: (
                                parseFloat(String(part.points || "4")) /
                                Math.max(1, part.questions.length)
                              ).toFixed(2),
                              workspaceId: `diag_synth_${pIdx}_q_${qIdx}`,
                            })}
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

            {/* الأشكال والرسوم التوضيحية المندرجة في الرائز */}
            {insertedFigures
              .filter((f: any) => f.exerciseId.startsWith("diag") || f.exerciseId === "ex_diag")
              .map((fig: any) => (
                <InsertedFigureCard
                  key={fig.id}
                  figure={fig}
                  isInlineEditable={isInlineEditable}
                  isFr={isFr}
                  onUpdateFigure={onUpdateFigure}
                  onDeleteFigure={onDeleteFigure}
                />
              ))}

            {renderExerciseFigureDropZone("diag_main")}

            {/* ملحق عناصر الإجابة والتحليل الديداكتيكي للتعثرات (Corrigé & Grille Diagnostique) */}
            {(showAnswerKey || includeDetailedSolutions) && (
              <div data-sync-section="SOLUTIONS" className="page-break pt-4 space-y-4">
                <div className="border-2 border-emerald-800 rounded-xl p-4 bg-emerald-50/40 space-y-3 shadow-xs">
                  <div className="flex flex-wrap items-center justify-between border-b border-emerald-200 pb-2 gap-2">
                    <h4 className="font-black text-sm text-emerald-950">
                      {isFr
                        ? "Grille de Correction Détaillée, Analyse Didactique des Erreurs & Plan de Remédiation"
                        : "عناصر الإجابة وشبكة التحليل الديداكتيكي للتعثرات وخطة الدعم الاستدراكي"}
                    </h4>
                    <span className="font-mono text-xs font-bold text-emerald-900 bg-white border border-emerald-300 px-2.5 py-0.5 rounded-lg">
                      {isFr ? "Document du Professeur" : "خاص بالأستاذ وملف التقويم"}
                    </span>
                  </div>

                  {/* جدول تحليل أسئلة الـ QCM ورصد التمثلات والحلول */}
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-slate-400 text-xs bg-white">
                      <thead>
                        <tr className="bg-slate-100 text-slate-900 text-[11px]">
                          <th className="border border-slate-400 p-2 text-center w-24">
                            {isFr ? "Question / Domaine" : "السؤال والمجال"}
                          </th>
                          <th className="border border-slate-400 p-2 text-start w-52">
                            {isFr ? "Réponse & Justification" : "الجواب والتعليل"}
                          </th>
                          <th className="border border-slate-400 p-2 text-start">
                            {isFr ? "Erreur type & Obstacle" : "التمثل والخطأ الشائع"}
                          </th>
                          <th className="border border-slate-400 p-2 text-start w-48">
                            {isFr ? "Plan de Remédiation" : "خطة الدعم المقترحة"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {diagPaper.qcmItems.map((item: any) => (
                          <tr key={item.id} className="border-b border-slate-300 text-[11px]">
                            <td className="border border-slate-400 p-2 text-center font-bold">
                              <div className="font-mono text-indigo-950 font-black">{item.id.toUpperCase()}</div>
                              <div className="text-[10px] text-slate-500 font-normal">
                                {isFr ? item.domainFr : item.domainAr}
                              </div>
                            </td>
                            <td className="border border-slate-400 p-2">
                              <span className="inline-block bg-emerald-100 text-emerald-950 font-mono font-bold px-1.5 py-0.5 rounded text-[11px] mb-1">
                                {isFr ? "Option :" : "الخيار :"} {item.correctCode}
                              </span>
                              <div className="text-slate-800 leading-relaxed">
                                <MathText text={isFr ? item.justificationFr : item.justificationAr} />
                              </div>
                            </td>
                            <td className="border border-slate-400 p-2 text-slate-700">
                              <div className="font-bold text-rose-800 mb-0.5">
                                ⚠ <MathText text={isFr ? item.commonErrorFr : item.commonErrorAr} inline />
                              </div>
                              <div className="text-[10.5px] text-slate-500">
                                <strong>{isFr ? "Origine :" : "السبب :"}</strong> {isFr ? item.didacticalOriginFr : item.didacticalOriginAr}
                              </div>
                            </td>
                            <td className="border border-slate-400 p-2 font-semibold text-emerald-900 bg-emerald-50/20">
                              {isFr ? item.remediationPlanFr : item.remediationPlanAr}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* حلول التمارين التطبيقية والمسألة التوليفية */}
                  <div className="space-y-2 pt-2">
                    <h5 className="font-black text-xs text-emerald-950">
                      {isFr ? "Corrigé succinct des exercices d'application & problème :" : "عناصر الإجابة المختصرة للتمارين التطبيقية والمسألة :"}
                    </h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                      {diagPaper.directExercises.map((ex: any) => (
                        <div key={ex.id} className="p-3 rounded-lg bg-white border border-emerald-200 space-y-1">
                          <div className="font-bold text-emerald-950 border-b border-emerald-100 pb-1">
                            {isFr ? ex.titleFr : ex.titleAr}
                          </div>
                          <ul className="list-disc list-inside space-y-1 text-slate-700 text-[11px]">
                            {(isFr ? ex.solutionsFr : ex.solutionsAr).map((sol: any, sIdx: any) => (
                              <li key={sIdx}><MathText text={sol} inline /></li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* شبكة تفريغ نتائج التقويم التشخيصي للقسم */}
                <div className="border border-slate-300 rounded-xl p-4 bg-white space-y-3 avoid-break">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                    <h5 className="font-black text-xs text-slate-900">
                      {isFr
                        ? "Grille de Dépouillement Collectif du Test Diagnostique (Bilan de Classe)"
                        : "شبكة التفريغ الجماعي لنتائج التقويم التشخيصي للقسم (تقرير تركيبي)"}
                    </h5>
                    <span className="text-[11px] font-mono text-slate-600 font-bold">
                      {school} · {prof} · {year}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-slate-400 text-[11px]">
                      <thead>
                        <tr className="bg-slate-100 text-slate-950">
                          <th className="border border-slate-400 p-1.5 text-center w-12">N°</th>
                          <th className="border border-slate-400 p-1.5 text-start min-w-[140px]">
                            {isFr ? "Nom & Prénom de l'élève" : "الاسم والنسب للمتعلم(ة)"}
                          </th>
                          <th className="border border-slate-400 p-1.5 text-center">QCM /4</th>
                          <th className="border border-slate-400 p-1.5 text-center">Ex 1 /4</th>
                          <th className="border border-slate-400 p-1.5 text-center">Ex 2 /4</th>
                          <th className="border border-slate-400 p-1.5 text-center">Problème /8</th>
                          <th className="border border-slate-400 p-1.5 text-center font-black bg-indigo-50/70">Total /20</th>
                          <th className="border border-slate-400 p-1.5 text-center w-36">
                            {isFr ? "Décision de Soutien" : "قرار الدعم الاستدراكي"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((rowNum) => (
                          <tr key={rowNum} className="h-6">
                            <td className="border border-slate-400 p-1 text-center font-mono font-bold text-slate-700">
                              {rowNum}
                            </td>
                            <td className="border border-slate-400 p-1 text-slate-400">
                              ...................................................
                            </td>
                            <td className="border border-slate-400 p-1 text-center font-mono"></td>
                            <td className="border border-slate-400 p-1 text-center font-mono"></td>
                            <td className="border border-slate-400 p-1 text-center font-mono"></td>
                            <td className="border border-slate-400 p-1 text-center font-mono"></td>
                            <td className="border border-slate-400 p-1 text-center font-mono font-black bg-indigo-50/30"></td>
                            <td className="border border-slate-400 p-1 text-center text-[10px] text-slate-600">
                              [ ] A &nbsp; [ ] EC &nbsp; [ ] NA
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })()}
      </div>
    );
  }
);

DiagnosticPreviewSheet.displayName = "DiagnosticPreviewSheet";

export default DiagnosticPreviewSheet;
