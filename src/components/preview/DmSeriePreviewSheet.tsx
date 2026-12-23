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


export interface DmSeriePreviewSheetProps {
  className?: string;
  ctx: any;
}

/**
 * عارض السلاسل والفروض المنزلية (DM_SERIE) — مستخرج فعلياً ومحمّل كسولياً بـ React.lazy و React.memo.
 */
export const DmSeriePreviewSheet: React.FC<DmSeriePreviewSheetProps> = React.memo(
  ({ className = "", ctx }) => {
    const {
      baseDsLessons,
      modelsToRender,
      unlockFullSolutionEarly,
      setUnlockFullSolutionEarly,
      LessonHeaderIconBadge,
      activeHomeworkDocId,
      autoAttachGeoGebra,
      branchColorMode,
      customDocTitle,
      customExerciseTitles,
      dmDueDate,
      dmExactWeights,
      dmNumber,
      dmSubType,
      docLang,
      dsQuestionDensity,
      effectiveExerciseBoxClass,
      effectiveExerciseHeaderClass,
      enableBranchColorGradient,
      exerciseTitleCalligraphyClass,
      geoGebraResourcesMap,
      includeAnswerWorkspace,
      includeCustomEvalGridSheet,
      includeDMContract,
      includeDetailedSolutions,
      includeHints,
      includeLessonMemo,
      includeSelfEvalGrid,
      insertedFigures,
      isAnyKouziberSuiteActive,
      isBeforeDueDate,
      isBi,
      isDM,
      isFr,
      isInlineEditable,
      isMission,
      kouziberPalette,
      latexPackageTheme,
      moroccanDMType,
      n1,
      n2,
      n3,
      onDeleteFigure,
      onExitHomeworkSolutionOnlyMode,
      onOpenHomeworkSolutionPage,
      onUpdateFigure,
      onUpdateGeoGebraResource,
      onlyPrintSolutions,
      readingModeConfig,
      renderCustomEvaluationGridSheet,
      renderDMSerieAnnexesPage,
      renderDetailedCorrectionCard,
      renderDocumentHeader,
      renderExerciseFigureDropZone,
      renderExerciseSolutionQrElement,
      renderStudentAnswerWorkspace,
      sem,
      serieExerciseCount,
      showAnswerKey,
      showQuestionBareme,
      shuffleQuestions,
      solutionDisplayMode,
      system,
      track,
      variationSeed,
    } = ctx;

    return (
      <div
        data-preview-sheet="DM_SERIE"
        className={`preview-sheet-dm-serie ${className}`}
      >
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
                  {baseDsLessons.map((item: any, idx: any) => {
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
                (modelCode: any, modelIdx: any) => (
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
                                  : MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.badgeColor ||
                                    "bg-indigo-100 text-indigo-900 border-indigo-300"
                              }`}
                            >
                              {isFr ? "CADRE PÉDAGOGIQUE DU DEVOIR MAISON" : "الهندسة البيداغوجية للفرض المنزلي"}
                            </span>
                            <h5 className="font-black text-xs text-slate-950">
                              {isFr
                                ? MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.titleFr || "Devoir Maison"
                                : MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.titleAr || "فرض منزلي"}
                            </h5>
                          </div>
                          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                            <span>
                              ⏱️ {isFr ? "Temps estimé : " : "المدة التقديرية: "}
                              {MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.estimatedHours || "2h30"}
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
                              ? MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.descriptionFr
                              : MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.descriptionAr}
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
                                  (f: any) =>
                                    f.exerciseId === `serie_ex_${exIdx}` ||
                                    f.exerciseId === `ex_${exIdx}` ||
                                    f.exerciseId === associatedLesson.lessonFr
                                )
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
                        baseDsLessons.map((lesson: any, idx: any) => {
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
                                      ? MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.titleFr
                                      : MOROCCAN_DM_PRESETS[moroccanDMType as keyof typeof MOROCCAN_DM_PRESETS]?.titleAr}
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
                                  (f: any) =>
                                    f.exerciseId === `dm_${idx}` ||
                                    f.exerciseId === lesson.lessonFr
                                )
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
                              {baseDsLessons.map((l: any, lIdx: any) => {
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
                      : baseDsLessons.map((lesson: any, idx: any) => {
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
                {modelsToRender.map((m: any) => (
                  <React.Fragment key={`dm-annex-${m}`}>
                    {renderDMSerieAnnexesPage(m)}
                  </React.Fragment>
                ))}
              </div>
            )}

          {/* شبكة التقويم والتفريغ المخصصة للفرض المنزلي */}
          {includeCustomEvalGridSheet && !onlyPrintSolutions && renderCustomEvaluationGridSheet()}
        </div>
      </div>
    );
  }
);

DmSeriePreviewSheet.displayName = "DmSeriePreviewSheet";

export default DmSeriePreviewSheet;
