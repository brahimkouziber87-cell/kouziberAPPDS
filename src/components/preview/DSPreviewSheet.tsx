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


export interface DSPreviewSheetProps {
  sheetKind?: "DS_142_08";
  className?: string;
  ctx: any;
}

/**
 * عارض الفروض المحروسة الموحّد (DS 142-08) — مستخرج فعلياً ومحمّل كسولياً بـ React.lazy و React.memo.
 */
export const DSPreviewSheet: React.FC<DSPreviewSheetProps> = React.memo(
  ({ sheetKind = "DS_142_08", className = "", ctx }) => {
    const {
      LessonHeaderIconBadge,
      hideLessonTitleInKouziberDs,
      academy,
      activeHeaderBranchTheme,
      activePrintTemplate,
      activeSyncSection,
      attachedPythonAlgorithms,
      autoAttachGeoGebra,
      baseDsLessons,
      bilingualLayout,
      branchColorMode,
      calculatorAllowed,
      customExerciseTitles,
      customTcbStyles,
      direction,
      dsKey,
      dsQuestionDensity,
      dsStructureMode,
      effectiveExerciseBoxClass,
      effectiveExerciseHeaderClass,
      enableBranchColorGradient,
      enableFourModelsABCD,
      examModel,
      exerciseTitleCalligraphyClass,
      fillBlanks,
      geoGebraResourcesMap,
      getArabicModelLetter,
      include2DSpecMatrix,
      includeAnswerWorkspace,
      includeCustomEvalGridSheet,
      includeDSStudentSelfCheck,
      includeDetailedSolutions,
      includeDidacticVigilanceSheet,
      includeExamFormulaSheet,
      includeGradingScaleTable,
      includeIndividualGradingStrip,
      includeMoroccanExamDirectives,
      includeOMRBubbleSheet,
      includeOfficialExamCoverSheet,
      includePostExamRemediationSheet,
      includeRescueHintsAndContinuity,
      insertedFigures,
      isAr,
      isBi,
      isFr,
      isInlineEditable,
      isKouziberThemeActive,
      isMission,
      latexPackageTheme,
      liveExamGridSummary,
      modelsToRender,
      n1,
      n2,
      n3,
      omrQuestionCount,
      onDeleteFigure,
      onRemovePythonAlgorithm,
      onUpdateFigure,
      onUpdateGeoGebraResource,
      onlyPrintSolutions,
      printLayoutTemplateId,
      problemTcbStyles,
      prof,
      qcmConfig,
      readingModeConfig,
      renderAnnexesPage,
      renderCustomEvaluationGridSheet,
      renderDetailedCorrectionCard,
      renderDocumentHeader,
      renderExerciseFigureDropZone,
      renderExerciseSolutionQrElement,
      renderStudentAnswerWorkspace,
      school,
      sem,
      showAnswerKey,
      showQuestionBareme,
      showStudentCoordinateGrid,
      shuffleExercises,
      shuffleQuestions,
      smartPageBreakConfig,
      smartPageBreakPlan,
      solutionDisplayMode,
      solutionHandwritingClass,
      subQuestionDecompositionMode,
      tcolorboxConfig,
      track,
      variationSeed,
      year,
    } = ctx;

    return (
      <div
        data-preview-sheet={sheetKind}
        className={`preview-sheet-ds ${className}`}
      >
        <div className="space-y-8">
          {/* أ. شبكة التخصيص أو الكفايات ومصفوفة التخصيص ثنائية الأبعاد 2D (قابلة للإظهار أو الإخفاء عند الطباعة) */}
          {!onlyPrintSolutions && (includeGradingScaleTable || include2DSpecMatrix) && (
          <div
            data-sync-section="SPEC_TABLE"
            className={`space-y-3 avoid-break transition-all duration-300 ${
              activeSyncSection === "SPEC_TABLE"
                ? "ring-2 ring-cyan-500/80 bg-cyan-50/20 rounded-xl p-2 -mx-2"
                : ""
            }`}
          >
            {includeGradingScaleTable && (
              <>
                <h4 className="font-extrabold text-sm text-indigo-950 border-b border-slate-200 pb-1.5 flex flex-wrap items-center justify-between gap-2">
                  <span>
                    {isMission
                      ? "1. Grille d'évaluation par compétences mathématiques (Programme National Français & AEFE)"
                      : isFr
                      ? "1. Grille de spécification et d'évaluation (Note Ministérielle N° 142-08 & OP 2007)"
                      : "1. شبكة التخصيص والتقويم المعيارية (طبقاً للمذكرة الوزارية رقم 142-08 والتوجيهات التربوية 2007)"}
                  </span>
                  <span className="text-xs font-bold text-slate-600 tabular-nums">
                    {baseDsLessons.length} {isFr ? "chapitres · Pas : 0.25 pt" : "دروس · تدرج السلم: 0.25 ن"}
                  </span>
                </h4>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse border border-slate-400 text-xs">
                    <thead>
                      <tr className="bg-slate-100 text-slate-900">
                        <th className="border border-slate-400 p-2 text-start">
                          {isMission
                            ? "Thème & Chapitre du programme"
                            : isFr
                            ? "Chapitre / Unité"
                            : "الوحدة / الدرس"}
                        </th>
                        <th className="border border-slate-400 p-2 text-start">
                          {isMission
                            ? "Attendus de fin d'année & Compétences ciblées (BOEN)"
                            : isFr
                            ? "Capacités attendues (OP 2007)"
                            : "القدرات المنتظرة (التوجيهات التربوية 2007)"}
                        </th>
                        <th className="border border-slate-400 p-2 text-center w-24">
                          {isFr ? "Pondération" : "نسبة الأهمية"}
                        </th>
                        <th className="border border-slate-400 p-2 text-center w-24">
                          {isFr ? "Barème" : "سلم التنقيط"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(() => {
                        const hasQcmTable =
                          !isMission &&
                          (dsStructureMode === "QCM_ET_EXERCICES" ||
                            dsStructureMode === "COMPLETE_EXAM_MAROC");
                        const hasProbTable =
                          dsStructureMode === "EXERCICES_ET_PROBLEME" ||
                          dsStructureMode === "COMPLETE_EXAM_MAROC" ||
                          dsStructureMode === "EXAMEN_BLANC_2BAC";
                        const qcmPtsTable = hasQcmTable
                          ? Number(((qcmConfig?.questionCount || 4) * 1.0).toFixed(2))
                          : 0;
                        const probPtsTable = hasProbTable ? 8.5 : 0;
                        const exBudgetTable = Math.max(4, 20 - qcmPtsTable - probPtsTable);
                        const exactTableWeights = computeExactExerciseEffectiveWeights(
                          baseDsLessons,
                          exBudgetTable
                        );

                        let runningPointsTotal = qcmPtsTable + probPtsTable;

                        const rows = baseDsLessons.map((item: any, i: any) => {
                          const v = getVariantQuestions(item, "A", false, variationSeed, dsQuestionDensity);
                          const effW = exactTableWeights[i] ?? item.weight;
                          const metas = getQuestionBaremesAndLevels(
                            effW,
                            v.questionsFr.length,
                            n1,
                            n2,
                            n3,
                            item.customQuestionBaremes,
                            item.customQuestionLevels
                          );
                          const rowPtsNum = metas.reduce(
                            (s, m) => s + parseFloat(m.points || "0"),
                            0
                          );
                          runningPointsTotal += rowPtsNum;
                          const pts = rowPtsNum
                            .toFixed(2)
                            .replace(/\.00$/, ".0")
                            .replace(/(\.\d)0$/, "$1");

                          return (
                            <tr key={i} className="border-b border-slate-300">
                              <td className="border border-slate-400 p-2 font-bold">
                                {isFr
                                  ? item.lessonFr
                                  : isAr
                                  ? item.lessonAr
                                  : `${item.lessonAr} / ${item.lessonFr}`}
                              </td>
                              <td className="border border-slate-400 p-2">
                                <ul className="list-disc list-inside space-y-0.5">
                                  {(isFr ? item.capacitiesFr : item.capacitiesAr).map((c: any, idx: any) => (
                                    <li key={idx}>
                                      <MathText text={c} inline />
                                      {isBi && item.capacitiesFr[idx]
                                        ? ` — ${item.capacitiesFr[idx]}`
                                        : ""}
                                    </li>
                                  ))}
                                </ul>
                              </td>
                              <td className="border border-slate-400 p-2 text-center font-mono font-bold tabular-nums">
                                {effW}%
                              </td>
                              <td className="border border-slate-400 p-2 text-center font-mono font-extrabold text-indigo-950 tabular-nums">
                                {pts} / 20
                              </td>
                            </tr>
                          );
                        });

                        return (
                          <>
                            {hasQcmTable && (
                              <tr className="border-b border-slate-300 bg-slate-50/60">
                                <td className="border border-slate-400 p-2 font-bold">
                                  {isFr
                                    ? "QCM & Vrai/Faux avec justification"
                                    : "تمرين الاختيار من متعدد (QCM) مع التعليل"}
                                </td>
                                <td className="border border-slate-400 p-2 text-slate-700">
                                  {isFr
                                    ? "Vérification des acquis fondamentaux et justification rapide (N1)"
                                    : "التحقق من المكتسبات الأساسية وسرعة التعليل الرياضي (N1)"}
                                </td>
                                <td className="border border-slate-400 p-2 text-center font-mono font-bold tabular-nums">
                                  {Number(((qcmPtsTable / 20) * 100).toFixed(1))}%
                                </td>
                                <td className="border border-slate-400 p-2 text-center font-mono font-extrabold text-indigo-950 tabular-nums">
                                  {qcmPtsTable.toFixed(1)} / 20
                                </td>
                              </tr>
                            )}
                            {rows}
                            {hasProbTable && (
                              <tr className="border-b border-slate-300 bg-slate-50/60">
                                <td className="border border-slate-400 p-2 font-bold">
                                  {isFr
                                    ? "Problème de Synthèse (Format Bac)"
                                    : "المسألة التوليفية الشاملة (نمط البكالوريا)"}
                                </td>
                                <td className="border border-slate-400 p-2 text-slate-700">
                                  {isFr
                                    ? "Mobilisation conjointe, étude de fonction et suite associée (N2/N3)"
                                    : "توليف الموارد، دراسة دالة عددية ومتتالية مرتبطة بها (N2/N3)"}
                                </td>
                                <td className="border border-slate-400 p-2 text-center font-mono font-bold tabular-nums">
                                  42.5%
                                </td>
                                <td className="border border-slate-400 p-2 text-center font-mono font-extrabold text-indigo-950 tabular-nums">
                                  8.5 / 20
                                </td>
                              </tr>
                            )}
                            <tr className="bg-slate-50 font-extrabold">
                              <td colSpan={2} className="border border-slate-400 p-2 text-end">
                                {isFr ? "Total de l'évaluation" : "مجموع الفرض المحروس"}
                              </td>
                              <td className="border border-slate-400 p-2 text-center font-mono tabular-nums">
                                {Math.round((runningPointsTotal / 20) * 100)}%
                              </td>
                              <td className="border border-slate-400 p-2 text-center font-mono tabular-nums text-indigo-950">
                                {runningPointsTotal
                                  .toFixed(2)
                                  .replace(/\.00$/, ".0")
                                  .replace(/(\.\d)0$/, "$1")}{" "}
                                / 20
                              </td>
                            </tr>
                          </>
                        );
                      })()}
                    </tbody>
                  </table>
                </div>

                {/* بطاقة الأطر المرجعية الوطنية الموحدة للامتحان التجريبي للبكالوريا (Examen Blanc 2BAC) */}
                {dsStructureMode === "EXAMEN_BLANC_2BAC" && (() => {
                  const bacSpec = getExamenBlanc2BacConfig(track.code);
                  return (
                    <div className="border-2 border-amber-600/80 rounded-xl p-3 bg-amber-50/60 space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-300/80 pb-1.5">
                        <span className="font-black text-amber-950">
                          🎓 {isFr ? bacSpec.cadreReferenceTitleFr : bacSpec.cadreReferenceTitleAr}
                        </span>
                        <span className="font-mono font-extrabold bg-amber-900 text-amber-100 px-2 py-0.5 rounded text-[10.5px]">
                          {isFr
                            ? `Durée officielle : ${bacSpec.officialDurationFr} · Coeff : ${bacSpec.coefficient}`
                            : `المدة الرسمية: ${bacSpec.officialDurationAr} · المعامل: ${bacSpec.coefficient}`}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                        {bacSpec.domains.map((dom, dIdx) => (
                          <div
                            key={dIdx}
                            className="bg-white/95 border border-amber-200 rounded-lg p-2 space-y-0.5"
                          >
                            <div className="flex items-center justify-between gap-1 font-extrabold text-slate-900 text-[11px]">
                              <span>{isFr ? dom.domainFr : dom.domainAr}</span>
                              <span className="font-mono text-amber-900 bg-amber-100 px-1.5 py-0.2 rounded shrink-0">
                                {dom.targetPoints} / 20 ({dom.percentage}%)
                              </span>
                            </div>
                            <div className="text-[10px] text-slate-600">{dom.detailsAr}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* تفصيل المستويات المهارية أو الكفايات */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 pt-1 text-xs">
                  <div className="border border-slate-300 rounded-lg p-2 bg-slate-50 flex justify-between items-center">
                    <span className="font-bold text-slate-700">
                      {isFr ? "Niveau N1 (Application directe)" : "المستوى 1 (تطبيق مباشر - N1)"}
                    </span>
                    <span className="font-mono font-extrabold text-slate-900 tabular-nums">
                      {n1}% ({((n1 * 20) / 100).toFixed(1)} pts)
                    </span>
                  </div>
                  <div className="border border-slate-300 rounded-lg p-2 bg-slate-50 flex justify-between items-center">
                    <span className="font-bold text-slate-700">
                      {isFr
                        ? "Niveau N2 (Mobilisation & Raisonnement)"
                        : "المستوى 2 (تعبئة وتوليف - N2)"}
                    </span>
                    <span className="font-mono font-extrabold text-slate-900 tabular-nums">
                      {n2}% ({((n2 * 20) / 100).toFixed(1)} pts)
                    </span>
                  </div>
                  <div className="border border-slate-300 rounded-lg p-2 bg-slate-50 flex justify-between items-center">
                    <span className="font-bold text-slate-700">
                      {isFr
                        ? "Niveau N3 (Approfondissement & Synthèse)"
                        : "المستوى 3 (تعمق ومبادرة - N3)"}
                    </span>
                    <span className="font-mono font-extrabold text-slate-900 tabular-nums">
                      {n3}% ({((n3 * 20) / 100).toFixed(1)} pts)
                    </span>
                  </div>
                </div>
              </>
            )}

            {/* مكون مصفوفة التخصيص ثنائية البعد (Tableau de Spécification 2D - Bloom × Chapitres) */}
            {include2DSpecMatrix && (
              <SpecMatrix2DInspectorCard
                lessons={baseDsLessons}
                n1={n1}
                n2={n2}
                n3={n3}
                dsStructureMode={dsStructureMode}
                isMission={isMission}
                isFr={isFr}
                dsQuestionDensity={dsQuestionDensity}
                qcmQuestionCount={qcmConfig?.questionCount || 4}
                examDurationMinutes={
                  track.durationFr.includes("4")
                    ? 240
                    : track.durationFr.includes("3")
                    ? 180
                    : track.durationFr.includes("1")
                    ? 60
                    : 120
                }
                variant="print"
              />
            )}
          </div>
          )}

          {/* ب. أوراق الفرض المحروس لكل نموذج مختار (A / B / A+B أو النماذج الأربعة A / B / C / D) */}
          {!onlyPrintSolutions &&
            (enableFourModelsABCD
              ? (["A", "B", "C", "D"] as const)
              : modelsToRender
            ).map((modelCode: any, modelIdx: any) => {
              const orderedLessons =
                shuffleExercises && (modelCode === "B" || modelCode === "D")
                  ? [...baseDsLessons].reverse()
                  : baseDsLessons;

              const hasQCM =
                dsStructureMode === "QCM_ET_EXERCICES" ||
                dsStructureMode === "COMPLETE_EXAM_MAROC";
              const hasSynthesisProblem =
                dsStructureMode === "EXERCICES_ET_PROBLEME" ||
                dsStructureMode === "COMPLETE_EXAM_MAROC" ||
                dsStructureMode === "EXAMEN_BLANC_2BAC";
              const qcmBlock = hasQCM
                ? generateMoroccanQCMExercise(orderedLessons, modelCode, track.cycle, {
                    ...qcmConfig,
                    isMission,
                  })
                : null;
              const synthesisProblem = hasSynthesisProblem
                ? generateMoroccanSynthesisProblem(orderedLessons, modelCode, track.cycle, isMission)
                : null;
              const exerciseNumOffset = hasQCM ? 1 : 0;

              return (
                <div
                  key={modelCode}
                  data-sync-section="HEADER"
                  className={`space-y-4 pt-4 border-t border-slate-300 ${
                    modelIdx > 0 ? "page-break" : ""
                  } ${
                    activeSyncSection === "HEADER"
                      ? "ring-2 ring-indigo-500/50 rounded-xl p-2 -mx-2 transition-all"
                      : ""
                  }`}
                >
                  {renderDocumentHeader(modelCode)}

                  {/* الشريط الفردي المصغر لتنقيط الأسئلة على ورقة التلميذ (Mini-Barème Individuel par Question) */}
                  {!isKouziberThemeActive && includeIndividualGradingStrip && liveExamGridSummary.allQuestions.length > 0 && (
                    <div className="avoid-break border-2 border-indigo-950/80 rounded-xl p-2.5 bg-white shadow-2xs space-y-1.5 text-[10.5px]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-1">
                        <span className="font-black text-indigo-950 flex items-center gap-1.5">
                          <span className="bg-indigo-950 text-white font-mono text-[9.5px] px-1.5 py-0.5 rounded">
                            BARÈME INDIVIDUEL
                          </span>
                          <span>
                            {isFr
                              ? "Grille de notation individuelle par question (réservée au professeur correcteur) :"
                              : "شبكة التنقيط الفردية المصغرة حسب الأسئلة (خاصة بالأستاذ المصحح لتفادي أخطاء الجمع):"}
                          </span>
                        </span>
                        <span className="font-mono text-[10px] text-slate-600 font-bold tabular-nums">
                          {liveExamGridSummary.allQuestions.length}{" "}
                          {isFr ? "questions évaluées · Total /20" : "سؤالاً مقيّماً · المجموع /20"}
                        </span>
                      </div>

                      <div className="overflow-x-auto space-y-1">
                        {Array.from(
                          {
                            length: Math.max(
                              1,
                              Math.ceil(liveExamGridSummary.allQuestions.length / 11)
                            ),
                          },
                          (_, chunkIdx) => {
                            const chunk = liveExamGridSummary.allQuestions.slice(
                              chunkIdx * 11,
                              (chunkIdx + 1) * 11
                            );
                            const isLastChunk =
                              (chunkIdx + 1) * 11 >=
                              liveExamGridSummary.allQuestions.length;
                            return (
                              <table
                                key={chunkIdx}
                                className="w-full border-collapse border border-slate-400 text-center font-mono text-[10px]"
                              >
                                <thead>
                                  <tr className="bg-slate-100 text-slate-900">
                                    <th className="border border-slate-400 px-1.5 py-0.5 text-start font-sans font-extrabold bg-indigo-50/70 w-20">
                                      {isFr ? "Question" : "السؤال"}
                                    </th>
                                    {chunk.map((q: any, qIdx: any) => (
                                      <th
                                        key={qIdx}
                                        className="border border-slate-400 px-1 py-0.5 font-extrabold"
                                      >
                                        <div>
                                          {isFr ? q.questionLabelFr : q.questionLabelAr}
                                        </div>
                                        <div className="text-[9px] text-indigo-800 font-normal">
                                          /{q.points}
                                        </div>
                                      </th>
                                    ))}
                                    {isLastChunk && (
                                      <th className="border border-slate-400 px-1.5 py-0.5 bg-amber-50 font-black text-indigo-950">
                                        <div>{isFr ? "TOTAL" : "المجموع"}</div>
                                        <div className="text-[9px]">/20</div>
                                      </th>
                                    )}
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr className="h-6 bg-white">
                                    <td className="border border-slate-400 px-1.5 py-1 text-start font-sans font-bold text-slate-700 bg-slate-50">
                                      {isFr ? "Note obtenue" : "النقطة المحصلة"}
                                    </td>
                                    {chunk.map((_: any, qIdx: any) => (
                                      <td
                                        key={qIdx}
                                        className="border border-slate-400 px-1 py-1"
                                      />
                                    ))}
                                    {isLastChunk && (
                                      <td className="border border-slate-400 px-1.5 py-1 bg-amber-50/30 font-bold" />
                                    )}
                                  </tr>
                                </tbody>
                              </table>
                            );
                          }
                        )}
                      </div>
                    </div>
                  )}

                  {/* إطار التوجيهات والإرشادات الرسمية للمترشح وفق المذكرة الوزارية 142-08 والأطر المرجعية المغربية */}
                  {!isKouziberThemeActive && !isMission && includeMoroccanExamDirectives && (
                    <div className="avoid-break bg-slate-50/90 border border-slate-300 rounded-xl px-4 py-2.5 text-[11px] text-slate-800 space-y-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold text-indigo-950 border-b border-slate-200 pb-1">
                        <span>
                          {isFr
                            ? "📋 Consignes et directives officielles aux candidats (Note Ministérielle N° 142-08 & Cadre de Référence) :"
                            : "📋 توجيهات وإرشادات تربوية رسمية للمترشح(ة) (طبقاً للمذكرة الوزارية 142-08 والإطار المرجعي):"}
                        </span>
                        <span className="font-mono text-[10.5px] bg-indigo-100/80 text-indigo-950 px-2 py-0.5 rounded">
                          {calculatorAllowed
                            ? isFr
                              ? "✓ Calculatrice scientifique non programmable autorisée"
                              : "✓ الآلة الحاسبة العلمية غير القابلة للبرمجة مسموحة"
                            : isFr
                            ? "✗ Calculatrice non autorisée"
                            : "✗ لا يُسمح باستعمال الآلة الحاسبة"}
                        </span>
                      </div>
                      <ul className="list-disc list-inside grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-0.5 text-[10.5px] text-slate-700 font-medium">
                        <li>
                          {isFr
                            ? "Le candidat peut traiter les exercices dans l'ordre qui lui convient en numérotant soigneusement chaque question."
                            : "يُمكن للمترشح(ة) إنجاز تمارين الفرض حسب الترتيب الذي يناسبه شريطة ترقيم كل تمرين وسؤال بدقة."}
                        </li>
                        <li>
                          {isFr
                            ? "Toute réponse doit être rigoureusement justifiée ; les étapes du raisonnement sont prises en compte dans le barème."
                            : "يُراعى في التقويم وتوزيع النقط وضوح الاستدلال الرياضي، تعليل النتائج، وسلامة التحرير والإنشاء الهندسي."}
                        </li>
                        <li>
                          {isFr
                            ? "La présentation de la copie, la clarté de la rédaction et la rigueur des notations sont valorisées (0,50 pt)."
                            : "يُخصص جزء من التنقيط (0.50 ن) لسلامة التحرير الرياضي، وضوح الخط، وتنظيم ورقة التحرير."}
                        </li>
                        <li>
                          {isFr
                            ? "L'échange de matériel (calculatrice, règle, gomme...) entre les candidats est strictement interdit."
                            : "يُمنع تبادل اللوازم الهندسية أو الآلة الحاسبة بين المترشحين طيلة حصة الإنجاز."}
                        </li>
                      </ul>
                    </div>
                  )}

                  {/* المقترح البيداغوجي 1: تذكرة الصيغ والمعطيات المرجعية المسموحة (Formulaire Mathématique & Aide-Mémoire Autorisé) */}
                  {includeExamFormulaSheet && baseDsLessons.length > 0 && (
                    <div className="avoid-break border border-slate-300 rounded-xl p-3.5 bg-slate-50/70 space-y-2 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                        <div className="flex items-center gap-2 font-black text-slate-950">
                          <span className="bg-slate-900 text-cyan-300 font-mono text-[10.5px] px-2 py-0.5 rounded">
                            {isFr ? "FORMULAIRE" : "تذكرة الصيغ المرجعية"}
                          </span>
                          <span>
                            {isFr
                              ? "Formulaire mathématique et rappels de référence autorisés pour l'épreuve :"
                              : "تذكرة الصيغ والعلاقات المرجعية المسموح بتوظيفها في الفرض:"}
                          </span>
                        </div>
                        <span className="text-[10.5px] font-mono font-bold text-slate-600">
                          {isFr ? "Données non exhaustives" : "معطيات مرجعية مساعدة"}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {baseDsLessons.map((lesson: any, lIdx: any) => {
                          const memo = getMoroccanLessonMemo(lesson);
                          const formulas = (
                            isFr ? memo.essentialFormulasFr : memo.essentialFormulasAr
                          ).slice(0, 2);
                          return (
                            <div
                              key={lIdx}
                              className="bg-white border border-slate-200 rounded-lg p-2.5 space-y-1"
                            >
                              <div className="font-extrabold text-[11px] text-slate-900 border-b border-slate-100 pb-0.5">
                                {lIdx + 1}. {isFr ? lesson.lessonFr : lesson.lessonAr}
                              </div>
                              <div className="space-y-0.5 font-mono text-[10.5px] text-slate-700">
                                {formulas.map((f, fIdx) => (
                                  <div key={fIdx} className="flex items-start gap-1.5">
                                    <span className="text-cyan-700 font-bold">·</span>
                                    <span className="overflow-x-auto select-text"><MathText text={f} inline /></span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* شارة النماذج الأربعة المتوازية (Modèles A / B / C / D) وورقة الإجابة والتصحيح البصري السريع (OMR Bubble Grid) */}
                  {(enableFourModelsABCD || includeOMRBubbleSheet) && (
                    <div className="avoid-break border-2 border-slate-900 rounded-xl p-3.5 bg-white space-y-2.5 text-xs relative">
                      {/* علامات الضبط البصري OMR Fiducial Marks في الأركان الأربعة */}
                      {includeOMRBubbleSheet && (
                        <>
                          <span className="absolute top-1.5 left-1.5 w-2.5 h-2.5 bg-slate-950 inline-block" />
                          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-slate-950 inline-block" />
                          <span className="absolute bottom-1.5 left-1.5 w-2.5 h-2.5 bg-slate-950 inline-block" />
                          <span className="absolute bottom-1.5 right-1.5 w-2.5 h-2.5 bg-slate-950 inline-block" />
                        </>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-300 pb-2 px-2">
                        <div className="font-black text-slate-950 flex items-center gap-2">
                          <span className="bg-slate-950 text-white font-mono text-[10.5px] px-2 py-0.5 rounded">
                            OMR / QCM
                          </span>
                          <span>
                            {isFr
                              ? "Grille de Réponse Optique & Identification du Modèle d'Épreuve :"
                              : "ورقة الإجابة والتصحيح البصري السريع (OMR) وتحديد نموذج الفرض:"}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 font-mono text-[11px]" dir="ltr">
                          <span className="font-bold text-slate-700">Modèle :</span>
                          {(["A", "B", "C", "D"] as ExtendedExamModelCode[]).map((m) => (
                            <span
                              key={m}
                              className={`px-2 py-0.5 rounded border font-black ${
                                m === modelCode
                                  ? "bg-slate-950 text-white border-slate-950"
                                  : "bg-slate-50 text-slate-600 border-slate-400"
                              }`}
                            >
                              [{m === modelCode ? "●" : "○"} {m}]
                            </span>
                          ))}
                        </div>
                      </div>

                      {includeOMRBubbleSheet && (() => {
                        const omrGrid = generateOMRGridData(baseDsLessons, omrQuestionCount);
                        return (
                          <div className="px-2 space-y-2">
                            <div className="text-[10.5px] text-slate-600 font-semibold flex flex-wrap justify-between gap-2">
                              <span>
                                {isFr
                                  ? "Consigne OMR : Noircir complètement un seul cercle par question au stylo noir ou bleu foncé."
                                  : "تعليمة التصحيح الآلي: ظلل دائرة واحدة فقط لكل سؤال بقلم جاف أسود أو أزرق داكن دون تشطيب."}
                              </span>
                              <span className="font-mono font-bold text-slate-800">
                                Code Massar / CNE : [ _ ][ _ ][ _ ][ _ ][ _ ][ _ ][ _ ][ _ ][ _ ][ _ ]
                              </span>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1" dir="ltr">
                              {omrGrid.map((qItem) => {
                                const correctChoice = qItem.correctByModel[modelCode as ExtendedExamModelCode] || "A";
                                return (
                                  <div
                                    key={qItem.questionNum}
                                    className="border border-slate-300 rounded-lg px-2 py-1.5 flex items-center justify-between bg-slate-50/50"
                                  >
                                    <span className="font-mono font-black text-[11px] text-slate-900 mr-1.5">
                                      Q{qItem.questionNum}
                                    </span>
                                    <div className="flex items-center gap-1">
                                      {(["A", "B", "C", "D"] as const).map((opt) => {
                                        const isCorrectMarked =
                                          (showAnswerKey || includeDetailedSolutions) &&
                                          correctChoice === opt;
                                        return (
                                          <span
                                            key={opt}
                                            className={`w-4 h-4 rounded-full border flex items-center justify-center font-mono text-[9.5px] font-bold ${
                                              isCorrectMarked
                                                ? "bg-emerald-700 text-white border-emerald-900"
                                                : "bg-white text-slate-700 border-slate-500"
                                            }`}
                                          >
                                            {opt}
                                          </span>
                                        );
                                      })}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  <div
                    data-sync-section="EXERCISES-CONTAINER"
                    className={`exercises-container ${
                      activePrintTemplate.columnsCount === 2
                        ? "columns-1 md:columns-2 print:columns-2 gap-5 [column-rule:1px_dashed_#cbd5e1] space-y-4"
                        : "space-y-4"
                    }`}
                  >
                    {/* التمرين التمهيدي: QCM وصواب/خطأ مع التعليل (وفق المنهاج المغربي) */}
                    {qcmBlock && (
                      <div
                        style={
                          !isKouziberThemeActive && activeHeaderBranchTheme
                            ? { borderColor: activeHeaderBranchTheme.borderHex }
                            : undefined
                        }
                        className={`avoid-break p-4 space-y-3 bg-white ${
                          isKouziberThemeActive
                            ? effectiveExerciseBoxClass
                            : `border border-indigo-300 rounded-xl shadow-2xs ${
                                activeHeaderBranchTheme ? "branch-themed-card" : ""
                              }`
                        }`}
                      >
                        {printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT" ? (
                          <div
                            className="mb-1"
                            dangerouslySetInnerHTML={{
                              __html: sanitizeTrustedSvgMarkup(
                                buildSarith20CircuitHeaderSvg({
                                  title: isFr ? qcmBlock.titleFr : qcmBlock.titleAr,
                                  pointsBadge: formatKouziberCommaPoints(
                                    qcmBlock.totalPoints,
                                    isFr,
                                    true
                                  ),
                                  isRtl: !isFr,
                                })
                              ),
                            }}
                          />
                        ) : (
                        <div
                          style={
                            isKouziberThemeActive
                              ? undefined
                              : activeHeaderBranchTheme
                              ? latexPackageTheme === "TCOLORBOX"
                                ? {
                                    backgroundImage:
                                      activeHeaderBranchTheme.vividBannerGradientCss,
                                    borderColor: activeHeaderBranchTheme.borderHex,
                                  }
                                : {
                                    backgroundImage:
                                      activeHeaderBranchTheme.headerGradientCss,
                                    borderColor: activeHeaderBranchTheme.borderHex,
                                  }
                              : undefined
                          }
                          className={`font-extrabold text-sm flex flex-wrap justify-between items-center gap-2 print-exact-color ${
                            isKouziberThemeActive
                              ? effectiveExerciseHeaderClass
                              : activeHeaderBranchTheme
                              ? latexPackageTheme === "TCOLORBOX"
                                ? "text-white rounded-lg px-3 py-2 border shadow-2xs"
                                : "text-slate-900 rounded-lg px-3 py-1.5 border"
                              : "text-indigo-950 border-b border-indigo-100 pb-1.5"
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            {printLayoutTemplateId === "KOUZIBER_ARABESQUE_RIBBON" && (
                              <span className="text-rose-600 font-black">✎</span>
                            )}
                            <span style={isKouziberThemeActive ? { color: "#1d4ed8" } : undefined}>
                              {isFr ? qcmBlock.titleFr : qcmBlock.titleAr}
                            </span>
                            {!isKouziberThemeActive && activeHeaderBranchTheme && (
                              <span
                                style={
                                  latexPackageTheme === "TCOLORBOX"
                                    ? undefined
                                    : {
                                        backgroundColor:
                                          activeHeaderBranchTheme.softBgHex,
                                        color: activeHeaderBranchTheme.accentColorHex,
                                        borderColor: activeHeaderBranchTheme.borderHex,
                                      }
                                }
                                className={
                                  latexPackageTheme === "TCOLORBOX"
                                    ? "text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/15 text-amber-200 border border-white/25"
                                    : "text-[10px] font-extrabold px-2 py-0.5 rounded border"
                                }
                              >
                                {activeHeaderBranchTheme.iconSymbol}{" "}
                                {isFr
                                  ? activeHeaderBranchTheme.shortLabelFr
                                  : activeHeaderBranchTheme.shortLabelAr}
                              </span>
                            )}
                          </div>
                          <span
                            className={`font-mono font-bold tabular-nums text-xs ${
                              isKouziberThemeActive
                                ? "text-red-600 font-black"
                                : activeHeaderBranchTheme &&
                                  latexPackageTheme === "TCOLORBOX"
                                ? "px-2.5 py-0.5 rounded border bg-white/15 text-amber-300 border-white/25"
                                : "px-2.5 py-0.5 rounded border text-indigo-950 bg-indigo-50 border-indigo-200"
                            }`}
                          >
                            {isKouziberThemeActive
                              ? `(${formatKouziberCommaPoints(qcmBlock.totalPoints, isFr, true)})`
                              : `${qcmBlock.totalPoints} ${isFr ? "points" : "نقط"} · QCM / Vrai-Faux`}
                          </span>
                        </div>
                        )}

                        <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                          {isFr ? qcmBlock.instructionFr : qcmBlock.instructionAr}
                        </p>

                        <div className="space-y-2.5">
                          {qcmBlock.items.map((item) => {
                            const stmtText = isKouziberThemeActive
                              ? highlightBoxedFunctionInText(
                                  normalizeKouziberDsText(
                                    isFr ? item.statementFr : item.statementAr,
                                    isFr
                                  )
                                )
                              : isFr
                              ? item.statementFr
                              : item.statementAr;
                            return (
                            <div
                              key={item.num}
                              className={
                                isKouziberThemeActive
                                  ? "py-1.5 space-y-1.5 text-xs border-b border-dashed border-slate-200 last:border-b-0"
                                  : "p-2.5 rounded-lg bg-slate-50/70 border border-slate-200/90 space-y-1.5 text-xs"
                              }
                            >
                              <div className="flex items-baseline gap-1.5 font-bold text-slate-900">
                                <span
                                  className={
                                    printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT"
                                      ? "bg-purple-700 text-white rounded px-1.5 py-0.5 font-mono text-[10.5px] font-black shrink-0"
                                      : isKouziberThemeActive
                                      ? "font-mono font-black text-purple-800 shrink-0"
                                      : "shrink-0"
                                  }
                                >
                                  {item.num}.
                                </span>
                                <span className={isKouziberThemeActive ? "" : "flex-1"}>
                                  <MathText text={stmtText} inline />
                                </span>
                                {showQuestionBareme &&
                                  (isKouziberThemeActive ? (
                                    <>
                                      <span className="flex-1 border-b border-dotted border-slate-400 mx-1 min-w-[16px]" />
                                      <span className="font-mono text-[11px] font-black text-blue-700 shrink-0 tabular-nums">
                                        ({formatKouziberCommaPoints(item.points, isFr)})
                                      </span>
                                    </>
                                  ) : (
                                    <span className="font-mono text-[10.5px] font-bold text-indigo-900 shrink-0 tabular-nums">
                                      [{item.points} {isFr ? "pt" : "ن"} · N1]
                                    </span>
                                  ))}
                              </div>
                              {isBi && (
                                <div dir="ltr" className="text-left text-slate-600 italic text-[11px]">
                                  {item.num}. <MathText text={item.statementFr} inline />
                                </div>
                              )}
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-1 font-mono text-[11.5px] font-semibold text-slate-800">
                                  {(isFr ? item.optionsFr : item.optionsAr).map((opt, oIdx) => (
                                    <div
                                      key={oIdx}
                                      className="bg-white border border-slate-300 rounded px-2.5 py-1 flex items-center gap-1.5"
                                    >
                                      <span className="w-3 h-3 rounded-xs border border-slate-400 inline-block shrink-0" />
                                      <span className="overflow-x-auto"><MathText text={opt} inline /></span>
                                    </div>
                                  ))}
                                </div>
                                {includeAnswerWorkspace &&
                                  (!qcmConfig?.scoringMode ||
                                    qcmConfig.scoringMode === "JUSTIFICATION_REQUIRED") &&
                                  renderStudentAnswerWorkspace(
                                    "N1",
                                    isFr
                                      ? "Justification mathématique du choix QCM :"
                                      : "تعليل الجواب الصحيح والخطوات الحسابية :",
                                    true,
                                    {
                                      questionText: isFr ? item.statementFr : item.statementAr,
                                      solutionText: isFr
                                        ? item.justificationFr
                                        : item.justificationAr,
                                      points: item.points,
                                      workspaceId: `ds_${modelCode}_qcm_${item.num}`,
                                    }
                                  )}
                                </div>
                              );
                            })}
                          </div>

                        {includeDetailedSolutions &&
                          solutionDisplayMode === "INLINE_PER_EXERCISE" && (
                            <div
                              className={`mt-3 bg-emerald-50/50 border border-emerald-300 rounded-xl p-3.5 space-y-2 ${solutionHandwritingClass}`}
                            >
                              <div className="font-black text-xs text-emerald-950 flex items-center justify-between border-b border-emerald-200 pb-1">
                                <span>
                                  {isFr
                                    ? "Correction détaillée du QCM (avec justification) :"
                                    : "عناصر الإجابة والتعليل لتمرين QCM :"}
                                </span>
                                <span className="font-mono text-[11px] text-emerald-800">
                                  [{qcmBlock.totalPoints} {isFr ? "pts" : "ن"}]
                                </span>
                              </div>
                              <div className="space-y-1.5 text-xs text-slate-800">
                                {qcmBlock.items.map((item) => (
                                  <div key={item.num} className="bg-white p-2 rounded border border-emerald-100">
                                    <span className="font-extrabold text-emerald-900">
                                      {item.num}) <MathText text={isFr ? item.correctAnswerFr : item.correctAnswerAr} inline /> :{" "}
                                    </span>
                                    <span><MathText text={isFr ? item.justificationFr : item.justificationAr} /></span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                      </div>
                    )}

                    {/* ج. تمارين الخوارزميات والبرمجة بلغة بايثون المرفقة (Python Algorithm Exercises) */}
                    {attachedPythonAlgorithms && attachedPythonAlgorithms.length > 0 && (
                      <div className="space-y-4">
                        {attachedPythonAlgorithms.map((pyAlgo: any, pyIdx: any) => {
                          const pyExNum = hasQCM ? 2 + pyIdx : 1 + pyIdx;
                          return (
                            <div
                              key={pyAlgo.id}
                              className="avoid-break border-2 border-emerald-700/80 rounded-2xl p-4 bg-white shadow-xs space-y-3 relative"
                            >
                              {/* شريط عنوان تمرين بايثون مع تدرج لوني */}
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-100 pb-2">
                                <div className="flex items-center gap-2">
                                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-700 to-teal-800 text-white flex items-center justify-center font-mono text-sm shadow-xs shrink-0">
                                    <Code2 className="w-4 h-4" />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <h4 className="font-black text-sm text-emerald-950">
                                        {isFr
                                          ? `Exercice ${pyExNum} : Algorithme Python & ${pyAlgo.categoryFr}`
                                          : `تمرين ${pyExNum} : الخوارزميات والبرمجة بلغة بايثون (${pyAlgo.categoryAr})`}
                                      </h4>
                                      <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-full border border-emerald-300">
                                        Python 3.10+ · {pyAlgo.levelBadgeAr.split(" / ")[0]}
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-slate-600 font-medium">
                                      {isFr ? pyAlgo.titleFr : pyAlgo.titleAr}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  {showQuestionBareme && (
                                    <span className="font-mono text-xs font-black text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                                      [3.0 {isFr ? "pts" : "ن"} · N2]
                                    </span>
                                  )}
                                  {onRemovePythonAlgorithm && (
                                    <button
                                      type="button"
                                      onClick={() => onRemovePythonAlgorithm(pyAlgo.id)}
                                      className="no-print p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                                      title="حذف هذا التمرين البرمجي من الورقة"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {/* الهدف والتمهيد الرياضي */}
                              <div className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
                                <strong className="text-emerald-900 font-bold">
                                  {isFr ? "Contexte & Objectif :" : "السياق والهدف الرياضي :"}
                                </strong>{" "}
                                {isFr ? pyAlgo.objectiveFr : pyAlgo.objectiveAr}
                              </div>

                              {/* كود بايثون المنسق والمرقم برمجياً */}
                              <div className="rounded-xl overflow-hidden border border-slate-800 shadow-inner bg-slate-950 text-slate-100 font-mono text-xs" dir="ltr">
                                <div className="bg-slate-900 px-3 py-1.5 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                                  <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                                    <span className="font-bold text-slate-300 ml-1">
                                      {pyAlgo.id}.py
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-emerald-400 font-mono">
                                    Langage Python (circulaire TICE)
                                  </span>
                                </div>

                                <div className="p-3.5 overflow-x-auto studio-scroll leading-relaxed text-emerald-300">
                                  <pre className="font-mono text-xs">{pyAlgo.pythonCode}</pre>
                                </div>
                              </div>

                              {/* شبكة أسئلة التقويم الموجهة للتلميذ */}
                              <div className="space-y-1.5 pt-1">
                                <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                                  <span className="text-emerald-700 font-black">✍️</span>
                                  <span>
                                    {isFr
                                      ? "Questions d'évaluation et d'analyse algorithmique :"
                                      : "أسئلة التقويم والتحليل الخوارزمي الموجهة للتلميذ(ة):"}
                                  </span>
                                </div>

                                <div className="grid grid-cols-1 gap-1.5 text-xs text-slate-800">
                                  {(isFr
                                    ? pyAlgo.pedagogicalQuestionsFr
                                    : pyAlgo.pedagogicalQuestionsAr
                                  ).map((q: any, qIdx: any) => (
                                    <div
                                      key={qIdx}
                                      className="p-2 rounded-lg bg-slate-50 border border-slate-200/90 leading-relaxed space-y-1.5"
                                    >
                                      <div><MathText text={q} /></div>
                                      {includeAnswerWorkspace &&
                                        renderStudentAnswerWorkspace("N2", undefined, true, {
                                          questionText: q,
                                          solutionText: isFr
                                            ? pyAlgo.expectedOutputFr
                                            : pyAlgo.expectedOutputAr,
                                          points: 1.0,
                                          workspaceId: `ds_${modelCode}_py_${pyAlgo.id}_${qIdx}`,
                                        })}
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* عناصر إجابة تمرين بايثون عند تفعيل الحلول */}
                              {includeDetailedSolutions && (
                                <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-300 text-xs text-emerald-950 space-y-1">
                                  <div className="font-bold border-b border-emerald-200 pb-1">
                                    {isFr
                                      ? "Corrigé & Trace d'exécution attendue :"
                                      : "عناصر الإجابة والأثر العددي المتوقع :"}
                                  </div>
                                  <p><MathText text={isFr ? pyAlgo.expectedOutputFr : pyAlgo.expectedOutputAr} /></p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {orderedLessons.map((lesson: any, idx: any) => {
                      const pythonOffset = attachedPythonAlgorithms?.length || 0;
                      const displayExNum = idx + 1 + exerciseNumOffset + pythonOffset;
                      const fixedQcmPts =
                        hasQCM && qcmBlock ? parseFloat(qcmBlock.totalPoints) || 4.0 : 0;
                      const fixedProbPts = hasSynthesisProblem ? 8.5 : 0;
                      const exBudget = Math.max(4, 20 - fixedQcmPts - fixedProbPts);
                      const exactWeightsForModel = computeExactExerciseEffectiveWeights(
                        orderedLessons,
                        exBudget
                      );
                      const effectiveWeight = exactWeightsForModel[idx] ?? lesson.weight;
                      const lessonBranchTheme = enableBranchColorGradient
                        ? branchColorMode === "AUTO_BY_LESSON"
                          ? detectLessonBranchTheme(lesson)
                          : resolveBranchColorTheme(branchColorMode, [lesson])
                        : null;
                      const { questionsAr, questionsFr } = getVariantQuestions(
                        lesson,
                        modelCode,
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
                      const exPointsNum = qMetas.reduce(
                        (s, m) => s + parseFloat(m.points || "0"),
                        0
                      );
                      const exPoints = exPointsNum
                        .toFixed(2)
                        .replace(/\.00$/, ".0")
                        .replace(/(\.\d)0$/, "$1");
                      const lessonForCorr: LessonItem = {
                        ...lesson,
                        weight: effectiveWeight,
                        customQuestionBaremes: qMetas.map((m) =>
                          parseFloat(m.points || "0")
                        ),
                      };
                      const corr = generateExerciseCorrection(
                        lessonForCorr,
                        idx,
                        modelCode,
                        questionsAr,
                        questionsFr
                      );
                      const ggbResource = getAutoGeoGebraResourceForLesson(
                        lesson,
                        geoGebraResourcesMap,
                        autoAttachGeoGebra
                      );

                      if (isBi && bilingualLayout === "SIDE_BY_SIDE") {
                        const resolvedBiIcon = resolveLessonHeaderIcon(lesson)?.id || "FUNCTION";
                        return (
                          <div
                            key={idx}
                            id={`reading-mode-exercise-${idx + 1}`}
                            data-reading-exercise-anchor={`reading-mode-exercise-${idx + 1}`}
                            data-exercise-icon-type={resolvedBiIcon}
                            style={
                              lessonBranchTheme
                                ? { borderColor: lessonBranchTheme.borderHex }
                                : undefined
                            }
                            className={`avoid-break border border-slate-300 rounded-xl p-4 space-y-3 bg-white ${
                              lessonBranchTheme ? "branch-themed-card" : ""
                            }`}
                          >
                            {lessonBranchTheme && (
                              <div
                                style={{
                                  backgroundImage:
                                    lessonBranchTheme.vividBannerGradientCss,
                                }}
                                className="rounded-lg px-3 py-1.5 text-white flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold shadow-2xs print-exact-color"
                              >
                                <span className="flex items-center gap-1.5">
                                  <span className="font-serif text-amber-200 text-sm">
                                    {lessonBranchTheme.iconSymbol}
                                  </span>
                                  <span>{lessonBranchTheme.branchBadgeAr}</span>
                                </span>
                                <span className="font-mono text-[11px] bg-white/15 px-2 py-0.5 rounded border border-white/25 text-amber-200">
                                  {lessonBranchTheme.branchBadgeFr}
                                </span>
                              </div>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div
                                dir="ltr"
                                className="text-left space-y-2 border-b md:border-b-0 md:border-r border-slate-200 pb-3 md:pb-0 md:pr-4"
                              >
                                <div
                                  style={
                                    lessonBranchTheme
                                      ? {
                                          backgroundImage:
                                            lessonBranchTheme.headerGradientCss,
                                          borderColor: lessonBranchTheme.borderHex,
                                        }
                                      : undefined
                                  }
                                  className={`font-extrabold text-sm text-slate-900 flex justify-between items-center pb-1 print-exact-color ${
                                    lessonBranchTheme
                                      ? "rounded-lg px-2.5 py-1.5 border"
                                      : "border-b border-slate-100"
                                  }`}
                                >
                                  <span
                                    style={
                                      lessonBranchTheme
                                        ? { color: lessonBranchTheme.accentColorHex }
                                        : undefined
                                    }
                                    className="inline-flex items-center gap-1.5"
                                  >
                                    <LessonHeaderIconBadge lesson={lesson} isFr={true} />
                                    <span>Exercice {displayExNum} : {lesson.lessonFr}</span>
                                  </span>
                                  <span className="font-mono tabular-nums text-xs text-indigo-950">
                                    ({exPoints} pts · {effectiveWeight}%)
                                  </span>
                                </div>
                                <ol className="list-decimal list-inside text-xs space-y-2.5 text-slate-800 leading-relaxed">
                                  {questionsFr.map((q, qIdx) => {
                                    const meta = qMetas[qIdx];
                                    const parentPt = parseFloat(meta?.points || "1");
                                    const decomp = decomposeQuestionIntoSubQuestions({
                                      questionAr: questionsAr[qIdx] || q,
                                      questionFr: q,
                                      parentPoints: parentPt,
                                      parentLevel: meta?.level || "N2",
                                      mode: subQuestionDecompositionMode,
                                      questionIndex: qIdx,
                                      lessonTitleAr: lesson.lessonAr,
                                      lessonTitleFr: lesson.lessonFr,
                                    });
                                    return (
                                      <li key={qIdx} className="space-y-1.5">
                                        {decomp.isDecomposed &&
                                  decomp.subQuestions.length > 0 &&
                                  (!isKouziberThemeActive ||
                                    !decomp.subQuestions.some((sq) =>
                                      /résultat algébrique ou géométrique correspondant|النتيجة الجبرية أو الهندسية الموافقة/i.test(
                                        `${sq.textFr} ${sq.textAr}`
                                      )
                                    )) ? (
                                          <>
                                            <div className="inline">
                                              <span className="font-semibold">
                                                <MathText
                                                  text={
                                                    decomp.stemFr ||
                                                    "Répondre aux sous-questions suivantes :"
                                                  }
                                                />
                                              </span>
                                              {showQuestionBareme && meta && (
                                                <span className="inline-block ml-2 font-mono text-[10.5px] font-bold text-indigo-900 tabular-nums">
                                                  [{meta.points} pt · {meta.level}]
                                                </span>
                                              )}
                                            </div>
                                            <ul className="pl-4 mt-1 space-y-1 border-l-2 border-indigo-200">
                                              {decomp.subQuestions.map((sub) => (
                                                <li
                                                  key={sub.id}
                                                  className="flex items-baseline justify-between gap-2 text-[11.5px]"
                                                >
                                                  <div>
                                                    <span className="font-mono font-extrabold text-indigo-950 mr-1.5">
                                                      {`${sub.labelFr}) `}
                                                    </span>
                                                    <MathText text={sub.textFr} />
                                                  </div>
                                                  {showQuestionBareme && (
                                                    <span className="font-mono text-[10px] font-bold text-indigo-800 bg-indigo-50/80 px-1.5 py-0.2 rounded border border-indigo-200 shrink-0 tabular-nums">
                                                      [{sub.pointsFormatted} pt · {sub.level}]
                                                    </span>
                                                  )}
                                                </li>
                                              ))}
                                            </ul>
                                          </>
                                        ) : (
                                          <>
                                            <span><MathText text={stripLeadingQuestionIndex(q)} /></span>
                                            {showQuestionBareme && meta && (
                                              <span className="inline-block ml-2 font-mono text-[10.5px] font-bold text-indigo-900 tabular-nums">
                                                [{meta.points} pt · {meta.level}]
                                              </span>
                                            )}
                                          </>
                                        )}
                                      </li>
                                    );
                                  })}
                                </ol>
                              </div>

                              <div dir="rtl" className="text-right space-y-2">
                                <div
                                  style={
                                    lessonBranchTheme
                                      ? {
                                          backgroundImage:
                                            lessonBranchTheme.headerGradientCss,
                                          borderColor: lessonBranchTheme.borderHex,
                                        }
                                      : undefined
                                  }
                                  className={`font-extrabold text-sm text-slate-900 flex justify-between items-center pb-1 print-exact-color ${
                                    lessonBranchTheme
                                      ? "rounded-lg px-2.5 py-1.5 border"
                                      : "border-b border-slate-100"
                                  }`}
                                >
                                  <span
                                    style={
                                      lessonBranchTheme
                                        ? { color: lessonBranchTheme.accentColorHex }
                                        : undefined
                                    }
                                    className="inline-flex items-center gap-1.5"
                                  >
                                    <LessonHeaderIconBadge
                                      lesson={lesson}
                                      isFr={false}
                                      showReadingModeTypeLabel={readingModeConfig.enabled}
                                    />
                                    <span>التمرين {displayExNum} : {lesson.lessonAr}</span>
                                  </span>
                                  <div className="flex items-center gap-2">
                                    <span className="font-mono tabular-nums text-xs text-indigo-950">
                                      ({exPoints} ن · {effectiveWeight}%)
                                    </span>
                                    {renderExerciseSolutionQrElement(`ex_${idx}`, idx, "HEADER")}
                                  </div>
                                </div>
                                <ol className="list-decimal list-inside text-xs space-y-2.5 text-slate-800 leading-relaxed">
                                  {questionsAr.map((q, qIdx) => {
                                    const meta = qMetas[qIdx];
                                    const parentPt = parseFloat(meta?.points || "1");
                                    const decomp = decomposeQuestionIntoSubQuestions({
                                      questionAr: q,
                                      questionFr: questionsFr[qIdx] || q,
                                      parentPoints: parentPt,
                                      parentLevel: meta?.level || "N2",
                                      mode: subQuestionDecompositionMode,
                                      questionIndex: qIdx,
                                      lessonTitleAr: lesson.lessonAr,
                                      lessonTitleFr: lesson.lessonFr,
                                    });
                                    return (
                                      <li key={qIdx} className="space-y-1.5">
                                        {decomp.isDecomposed &&
                                  decomp.subQuestions.length > 0 &&
                                  (!isKouziberThemeActive ||
                                    !decomp.subQuestions.some((sq) =>
                                      /résultat algébrique ou géométrique correspondant|النتيجة الجبرية أو الهندسية الموافقة/i.test(
                                        `${sq.textFr} ${sq.textAr}`
                                      )
                                    )) ? (
                                          <>
                                            <div className="inline">
                                              <span className="font-semibold">
                                                <MathText
                                                  text={
                                                    decomp.stemAr ||
                                                    "أجب عن الأسئلة الفرعية التالية بتدرج منهجي:"
                                                  }
                                                />
                                              </span>
                                              {showQuestionBareme && meta && (
                                                <span className="inline-block mr-2 font-mono text-[10.5px] font-bold text-indigo-900 tabular-nums">
                                                  [{meta.points} ن · {meta.level}]
                                                </span>
                                              )}
                                            </div>
                                            <ul className="pr-4 mt-1 space-y-1 border-r-2 border-indigo-200">
                                              {decomp.subQuestions.map((sub) => (
                                                <li
                                                  key={sub.id}
                                                  className="flex items-baseline justify-between gap-2 text-[11.5px]"
                                                >
                                                  <div>
                                                    <span className="font-mono font-extrabold text-indigo-950 ml-1.5">
                                                      {`${sub.labelAr}) `}
                                                    </span>
                                                    <MathText text={sub.textAr} />
                                                  </div>
                                                  {showQuestionBareme && (
                                                    <span className="font-mono text-[10px] font-bold text-indigo-800 bg-indigo-50/80 px-1.5 py-0.2 rounded border border-indigo-200 shrink-0 tabular-nums">
                                                      [{sub.pointsFormatted} ن · {sub.level}]
                                                    </span>
                                                  )}
                                                </li>
                                              ))}
                                            </ul>
                                          </>
                                        ) : (
                                          <>
                                            <span><MathText text={stripLeadingQuestionIndex(q)} /></span>
                                            {showQuestionBareme && meta && (
                                              <span className="inline-block mr-2 font-mono text-[10.5px] font-bold text-indigo-900 tabular-nums">
                                                [{meta.points} ن · {meta.level}]
                                              </span>
                                            )}
                                          </>
                                        )}
                                      </li>
                                    );
                                  })}
                                </ol>
                              </div>
                            </div>

                            {ggbResource && (
                              <GeoGebraFigureCard
                                resource={ggbResource}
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

                            {/* الأشكال الهندسية والرسوم التوضيحية المندرجة في التمرين */}
                            {insertedFigures
                              .filter((f: any) => f.exerciseId === `ex_${idx}` || f.exerciseId === lesson.lessonFr)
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

                            {renderExerciseFigureDropZone(`ex_${idx}`)}

                            {includeAnswerWorkspace &&
                              questionsAr.map((qAr, qIdx) => {
                                const meta = qMetas[qIdx];
                                const sol = corr.solutions[qIdx];
                                return (
                                  <div key={qIdx}>
                                    {renderStudentAnswerWorkspace(
                                      meta?.level || "N2",
                                      isFr
                                        ? `Réponse complète — Question ${qIdx + 1} :`
                                        : `حيز الإجابة الكاملة — السؤال ${qIdx + 1} :`,
                                      true,
                                      {
                                        questionText: `${qAr} ${questionsFr[qIdx] || ""}`,
                                        solutionText: sol?.solutionTextAr,
                                        points: meta?.points,
                                        workspaceId: `ds_bi_${modelCode}_ex_${idx}_q_${qIdx}`,
                                      }
                                    )}
                                  </div>
                                );
                              })}

                            {includeDetailedSolutions &&
                              solutionDisplayMode === "INLINE_PER_EXERCISE" &&
                              renderDetailedCorrectionCard(corr, true)}

                            {renderExerciseSolutionQrElement(`ex_${idx}`, idx, "BOTTOM")}
                          </div>
                        );
                      }

                      const activeQuestions = isFr ? questionsFr : questionsAr;
                      const structuredEx = isKouziberThemeActive
                        ? structureExerciseForKouziberPresentation(activeQuestions, isFr)
                        : null;
                      const structuredExFr =
                        isKouziberThemeActive && isBi
                          ? structureExerciseForKouziberPresentation(questionsFr, true)
                          : null;
                      const kouziberTitleText = customExerciseTitles[idx]?.trim()
                        ? customExerciseTitles[idx].trim()
                        : hideLessonTitleInKouziberDs
                        ? isFr
                          ? `Exercice ${displayExNum}`
                          : `التمرين ${displayExNum}`
                        : isMission || isFr
                        ? `Exercice ${displayExNum} : ${lesson.lessonFr}`
                        : isAr
                        ? `التمرين ${displayExNum} : ${lesson.lessonAr}`
                        : `التمرين ${displayExNum} / Exercice ${displayExNum} : ${lesson.lessonAr} — ${lesson.lessonFr}`;
                      const hasSmartPageBreakBefore =
                        smartPageBreakConfig.enabled &&
                        smartPageBreakPlan.recommendedBreakIndices.includes(idx);

                      return (
                        <React.Fragment key={idx}>
                          {hasSmartPageBreakBefore && (
                            <div className="no-print flex items-center gap-2 my-2 select-none">
                              <div className="flex-1 border-t border-dashed border-emerald-500/70" />
                              <span className="bg-emerald-50 text-emerald-900 border border-emerald-300 px-2.5 py-0.5 rounded-full text-[10px] font-bold font-sans shadow-2xs">
                                {isFr
                                  ? `✂️ Saut de page optimisé (${smartPageBreakConfig.paperFormat}) — Équations & Tableaux protégés`
                                  : `✂️ فاصل صفحة ذكي (${smartPageBreakConfig.paperFormat}) — منع انشطار المعادلات والجداول`}
                              </span>
                              <div className="flex-1 border-t border-dashed border-emerald-500/70" />
                            </div>
                          )}
                          <div
                            id={`reading-mode-exercise-${idx + 1}`}
                            data-reading-exercise-anchor={`reading-mode-exercise-${idx + 1}`}
                            data-exercise-icon-type={resolveLessonHeaderIcon(lesson)?.id || "FUNCTION"}
                            data-sync-section="EXERCISES"
                            style={
                              lessonBranchTheme
                                ? { borderColor: lessonBranchTheme.borderHex }
                                : undefined
                            }
                            className={`avoid-break p-4 space-y-3 ${effectiveExerciseBoxClass} ${
                              hasSmartPageBreakBefore ? "smart-forced-page-break" : ""
                            } ${
                              lessonBranchTheme ? "branch-themed-card" : ""
                            } ${
                              activeSyncSection === "EXERCISES" && idx === 0
                                ? "ring-2 ring-cyan-500/70 transition-all"
                                : ""
                            }`}
                          >
                          {printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT" ? (
                            <div
                              className="mb-1"
                              dangerouslySetInnerHTML={{
                                __html: sanitizeTrustedSvgMarkup(
                                  buildSarith20CircuitHeaderSvg({
                                    title: kouziberTitleText,
                                    pointsBadge: formatKouziberCommaPoints(exPoints, isFr, true),
                                    isRtl: !isFr,
                                  })
                                ),
                              }}
                            />
                          ) : (
                          <div
                            style={
                              isKouziberThemeActive
                                ? undefined
                                : lessonBranchTheme
                                ? latexPackageTheme === "TCOLORBOX"
                                  ? {
                                      backgroundImage:
                                        lessonBranchTheme.vividBannerGradientCss,
                                      borderColor: lessonBranchTheme.borderHex,
                                    }
                                  : {
                                      backgroundImage:
                                        lessonBranchTheme.headerGradientCss,
                                      borderColor: lessonBranchTheme.borderHex,
                                    }
                                : undefined
                            }
                            className={`font-extrabold text-sm flex flex-wrap justify-between items-center gap-2 print-exact-color ${effectiveExerciseHeaderClass} ${
                              !isKouziberThemeActive && lessonBranchTheme
                                ? latexPackageTheme === "TCOLORBOX"
                                  ? "rounded-lg px-3 py-2 border text-white shadow-2xs"
                                  : "rounded-lg px-2.5 py-1.5 border"
                                : ""
                            }`}
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              {printLayoutTemplateId === "KOUZIBER_ARABESQUE_RIBBON" && (
                                <span className="text-rose-600 font-black">✎</span>
                              )}
                              {latexPackageTheme === "BCLOGO" && (
                                <span className="text-amber-700 font-black">★</span>
                              )}
                              {!isKouziberThemeActive && (
                                <LessonHeaderIconBadge
                                  lesson={lesson}
                                  isDarkHeader={
                                    Boolean(lessonBranchTheme) &&
                                    latexPackageTheme === "TCOLORBOX"
                                  }
                                  isFr={isFr}
                                  showReadingModeTypeLabel={readingModeConfig.enabled}
                                />
                              )}
                              {!isKouziberThemeActive && lessonBranchTheme && !resolveLessonHeaderIcon(lesson) && (
                                <span
                                  className={`w-6 h-6 rounded-md inline-flex items-center justify-center font-serif text-xs font-black shrink-0 ${
                                    latexPackageTheme === "TCOLORBOX"
                                      ? "bg-white/20 text-amber-200 border border-white/30"
                                      : "text-white shadow-2xs"
                                  }`}
                                  style={
                                    latexPackageTheme === "TCOLORBOX"
                                      ? undefined
                                      : {
                                          backgroundImage:
                                            lessonBranchTheme.vividBannerGradientCss,
                                        }
                                  }
                                >
                                  {lessonBranchTheme.iconSymbol}
                                </span>
                              )}
                              <span
                                style={
                                  isKouziberThemeActive
                                    ? { color: "#1d4ed8" }
                                    : lessonBranchTheme
                                    ? latexPackageTheme === "TCOLORBOX"
                                      ? { color: "#ffffff" }
                                      : { color: lessonBranchTheme.accentColorHex }
                                    : undefined
                                }
                                className={exerciseTitleCalligraphyClass}
                              >
                                {isKouziberThemeActive
                                  ? kouziberTitleText
                                  : customExerciseTitles[idx]?.trim()
                                  ? customExerciseTitles[idx].trim()
                                  : isMission
                                  ? `Exercice ${displayExNum} : ${lesson.lessonFr}`
                                  : isFr
                                  ? `Exercice ${displayExNum} : ${lesson.lessonFr}`
                                  : isAr
                                  ? `التمرين ${displayExNum} : ${lesson.lessonAr}`
                                  : `التمرين ${displayExNum} / Exercice ${displayExNum} : ${lesson.lessonAr} — ${lesson.lessonFr}`}
                              </span>
                              {!isKouziberThemeActive && lesson.subCategory && (
                                <span
                                  className={`text-[11px] font-normal ${
                                    latexPackageTheme === "TCOLORBOX"
                                      ? "text-white/85"
                                      : "text-slate-600"
                                  }`}
                                >
                                  · {isFr ? lesson.subCategoryFr || lesson.category : lesson.subCategory}
                                </span>
                              )}
                              {!isKouziberThemeActive && lessonBranchTheme && (
                                <span
                                  style={
                                    latexPackageTheme === "TCOLORBOX"
                                      ? undefined
                                      : {
                                          backgroundColor: lessonBranchTheme.softBgHex,
                                          color: lessonBranchTheme.accentColorHex,
                                          borderColor: lessonBranchTheme.borderHex,
                                        }
                                  }
                                  className={
                                    latexPackageTheme === "TCOLORBOX"
                                      ? "text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/15 text-amber-200 border border-white/25"
                                      : "text-[10px] font-extrabold px-2 py-0.5 rounded border"
                                  }
                                >
                                  {isFr
                                    ? lessonBranchTheme.branchBadgeFr
                                    : lessonBranchTheme.branchBadgeAr}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono font-bold tabular-nums text-xs ${
                                  isKouziberThemeActive
                                    ? "text-red-600 font-black"
                                    : latexPackageTheme === "TCOLORBOX"
                                    ? customTcbStyles.badgeClass
                                    : latexPackageTheme === "EXAM_OFFICIAL"
                                    ? "border-2 border-slate-900 px-2 py-0.5 bg-slate-50 text-slate-950"
                                    : "text-indigo-950"
                                }`}
                              >
                                {isKouziberThemeActive
                                  ? `(${formatKouziberCommaPoints(exPoints, isFr, true)})`
                                  : `${exPoints} ${isFr ? "points" : "نقط"} · ${effectiveWeight}%`}
                              </span>
                              {renderExerciseSolutionQrElement(`ex_${idx}`, idx, "HEADER")}
                            </div>
                          </div>
                          )}

                          {isKouziberThemeActive && structuredEx?.exerciseIntro && (
                            <div className="text-xs text-slate-900 font-semibold leading-relaxed px-1.5 pb-1.5 border-b border-dashed border-slate-200/90">
                              <MathText
                                text={highlightBoxedFunctionInText(
                                  structuredEx.exerciseIntro
                                )}
                              />
                              {isBi && structuredExFr?.exerciseIntro && (
                                <div
                                  dir="ltr"
                                  className="text-left text-slate-600 italic font-normal text-[11px] mt-0.5"
                                >
                                  <MathText
                                    text={highlightBoxedFunctionInText(
                                      structuredExFr.exerciseIntro
                                    )}
                                  />
                                </div>
                              )}
                            </div>
                          )}

                          {isKouziberThemeActive && structuredEx ? (
                            <div className="space-y-2 text-xs text-slate-800 leading-relaxed">
                              {structuredEx.items.map((kzItem, qIdx) => {
                                const origQ = activeQuestions[qIdx] || "";
                                const meta = qMetas[qIdx];
                                const parentPt = parseFloat(meta?.points || "1");
                                const kzBody = kzItem.questionBody;
                                const kzBodyFr =
                                  structuredExFr?.items[qIdx]?.questionBody ||
                                  normalizeKouziberDsText(
                                    questionsFr[qIdx] || "",
                                    true
                                  );
                                const decomp = decomposeQuestionIntoSubQuestions({
                                  questionAr: isFr ? normalizeKouziberDsText(questionsAr[qIdx] || origQ, false) : kzBody,
                                  questionFr: isFr ? kzBody : kzBodyFr,
                                  parentPoints: parentPt,
                                  parentLevel: meta?.level || "N2",
                                  mode: subQuestionDecompositionMode,
                                  questionIndex: qIdx,
                                  lessonTitleAr: lesson.lessonAr,
                                  lessonTitleFr: lesson.lessonFr,
                                });
                                const prefix =
                                  fillBlanks && idx === 0 && qIdx === 0
                                    ? isFr
                                      ? "(Preuve guidée à trous) "
                                      : "(برهان موجه بملء الفراغات) "
                                    : "";
                                const useDecomp =
                                  decomp.isDecomposed &&
                                  decomp.subQuestions.length > 0 &&
                                  !decomp.subQuestions.some((sq) =>
                                    /résultat algébrique ou géométrique correspondant|النتيجة الجبرية أو الهندسية الموافقة/i.test(
                                      `${sq.textFr} ${sq.textAr}`
                                    )
                                  );
                                const styledQ = highlightBoxedFunctionInText(kzBody);
                                const parallelItems = useDecomp
                                  ? null
                                  : extractParallelMathSubItems(styledQ);
                                const numBadgeClass =
                                  printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT"
                                    ? "bg-purple-700 text-white rounded px-1.5 py-0.5 font-mono text-[10.5px] font-black shrink-0"
                                    : "font-mono font-black text-purple-800 shrink-0";
                                return (
                                  <div key={qIdx} className="space-y-1.5">
                                    {kzItem.partBanner && (
                                      <div className="pt-1.5 first:pt-0">
                                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-teal-900 font-black text-[11.5px]">
                                          <span>❖</span>
                                          <span>{kzItem.partBanner}</span>
                                        </div>
                                      </div>
                                    )}
                                    {kzItem.partIntro && (
                                      <div className="text-xs text-slate-900 font-semibold leading-relaxed px-1">
                                        <MathText
                                          text={highlightBoxedFunctionInText(
                                            kzItem.partIntro
                                          )}
                                        />
                                        {isBi &&
                                          structuredExFr?.items[qIdx]?.partIntro && (
                                            <div
                                              dir="ltr"
                                              className="text-left text-slate-600 italic font-normal text-[11px] mt-0.5"
                                            >
                                              <MathText
                                                text={highlightBoxedFunctionInText(
                                                  structuredExFr.items[qIdx].partIntro!
                                                )}
                                              />
                                            </div>
                                          )}
                                      </div>
                                    )}

                                    {useDecomp ? (
                                      <div className="space-y-1">
                                        <div className="flex items-baseline gap-1.5">
                                          <span className={numBadgeClass}>{qIdx + 1}.</span>
                                          <span>
                                            {prefix && (
                                              <span className="font-semibold">{prefix}</span>
                                            )}
                                            <MathText
                                              text={
                                                isFr
                                                  ? decomp.stemFr ||
                                                    "Répondre méthodiquement aux sous-questions suivantes :"
                                                  : decomp.stemAr ||
                                                    "أجب عن الأسئلة الفرعية التالية بتدرج منهجي:"
                                              }
                                            />
                                          </span>
                                        </div>
                                        <ul
                                          className={`mt-1 space-y-1 ${
                                            isFr
                                              ? "pl-5 border-l-2 border-teal-300/80"
                                              : "pr-5 border-r-2 border-teal-300/80"
                                          }`}
                                        >
                                          {decomp.subQuestions.map((sub) => (
                                            <li
                                              key={sub.id}
                                              className="flex items-baseline gap-1.5 text-xs py-0.5"
                                            >
                                              <div>
                                                <span className="font-mono font-black text-purple-800 mx-1">
                                                  {isFr ? `${sub.labelFr}) ` : `${sub.labelAr}) `}
                                                </span>
                                                <MathText
                                                  text={highlightBoxedFunctionInText(
                                                    isFr ? sub.textFr : sub.textAr
                                                  )}
                                                />
                                                {isBi && (
                                                  <div
                                                    dir="ltr"
                                                    className="text-left text-slate-600 italic text-[11px] mt-0.5 pl-3"
                                                  >
                                                    <span className="font-mono font-bold mr-1">
                                                      {`${sub.labelFr}) `}
                                                    </span>
                                                    <MathText text={sub.textFr} />
                                                  </div>
                                                )}
                                              </div>
                                              {showQuestionBareme && (
                                                <>
                                                  <span className="flex-1 border-b border-dotted border-slate-400 mx-1 min-w-[16px]" />
                                                  <span className="font-mono text-[11px] font-black text-blue-700 shrink-0 tabular-nums">
                                                    ({formatKouziberCommaPoints(sub.pointsFormatted, isFr)})
                                                  </span>
                                                </>
                                              )}
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ) : (
                                      <div className="space-y-1">
                                        <div className="flex items-baseline gap-1.5">
                                          <span className={numBadgeClass}>{qIdx + 1}.</span>
                                          <span>
                                            {prefix && (
                                              <span className="font-semibold">{prefix}</span>
                                            )}
                                            <MathText
                                              text={parallelItems ? parallelItems.stem : styledQ}
                                            />
                                          </span>
                                          {showQuestionBareme && meta && (
                                            <>
                                              <span className="flex-1 border-b border-dotted border-slate-400 mx-1 min-w-[16px]" />
                                              <span className="font-mono text-[11px] font-black text-blue-700 shrink-0 tabular-nums">
                                                ({formatKouziberCommaPoints(meta.points, isFr)})
                                              </span>
                                            </>
                                          )}
                                        </div>
                                        {parallelItems && (
                                          <div
                                            className={`grid gap-1.5 pt-0.5 px-5 ${
                                              parallelItems.columns === 3
                                                ? "grid-cols-1 sm:grid-cols-3"
                                                : "grid-cols-1 sm:grid-cols-2"
                                            }`}
                                          >
                                            {parallelItems.items.map((pIt, pIdx) => (
                                              <div key={pIdx} className="text-xs">
                                                • <MathText text={pIt} />
                                              </div>
                                            ))}
                                          </div>
                                        )}
                                        {/قراءة مبيانية لشلجم|lecture graphique de la parabole/i.test(
                                          styledQ
                                        ) && (
                                          <div
                                            className="pt-1"
                                            dangerouslySetInnerHTML={{
                                              __html: sanitizeTrustedSvgMarkup(
                                                buildParabolaGraphReadingSvg(
                                                  modelCode === "B" ? 1 : 0
                                                )
                                              ),
                                            }}
                                          />
                                        )}
                                        {isBi && kzBodyFr && (
                                          <div
                                            dir="ltr"
                                            className="text-left text-slate-600 italic mt-0.5 pl-4"
                                          >
                                            <MathText
                                              text={highlightBoxedFunctionInText(kzBodyFr)}
                                            />
                                          </div>
                                        )}
                                      </div>
                                    )}

                                    {includeRescueHintsAndContinuity && meta?.level === "N3" && (
                                      <div className="mt-1 px-2.5 py-1 rounded-lg bg-amber-50/80 border border-amber-300/90 text-[10.5px] text-amber-950 flex flex-wrap items-center justify-between gap-2">
                                        <span>
                                          <strong>
                                            {isFr
                                              ? "💡 Continuité & Coup de pouce (N3) :"
                                              : "💡 استمرارية البحث وتلميح الإنقاذ (سؤال توليفي N3) :"}
                                          </strong>{" "}
                                          {isFr
                                            ? "En cas de blocage sur cette démonstration, le candidat peut admettre le résultat annoncé pour traiter les questions suivantes (ou solliciter l'indication méthodologique auprès du professeur contre -0,25 pt)."
                                            : "في حال تعذر إثبات هذه النتيجة، يُسمح للمترشح(ة) بقبولها (Admettre le résultat) ومواصلة الإجابة عن الأسئلة الموالية دون ضياع نقطها."}
                                        </span>
                                      </div>
                                    )}
                                    {includeAnswerWorkspace &&
                                      renderStudentAnswerWorkspace(
                                        meta?.level || "N1",
                                        undefined,
                                        true,
                                        {
                                          questionText: origQ,
                                          solutionText: isFr
                                            ? corr.solutions[qIdx]?.solutionTextFr
                                            : corr.solutions[qIdx]?.solutionTextAr,
                                          points: meta?.points,
                                          workspaceId: `ds_${modelCode}_ex_${idx}_q_${qIdx}`,
                                        }
                                      )}
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                          <ol className="list-decimal list-inside space-y-2.5 text-xs text-slate-800 leading-relaxed">
                            {activeQuestions.map((q, qIdx) => {
                              const meta = qMetas[qIdx];
                              const parentPt = parseFloat(meta?.points || "1");
                              const decomp = decomposeQuestionIntoSubQuestions({
                                questionAr: questionsAr[qIdx] || q,
                                questionFr: questionsFr[qIdx] || q,
                                parentPoints: parentPt,
                                parentLevel: meta?.level || "N2",
                                mode: subQuestionDecompositionMode,
                                questionIndex: qIdx,
                                lessonTitleAr: lesson.lessonAr,
                                lessonTitleFr: lesson.lessonFr,
                              });
                              const prefix =
                                fillBlanks && idx === 0 && qIdx === 0
                                  ? isFr
                                    ? "(Preuve guidée à trous) "
                                    : "(برهان موجه بملء الفراغات) "
                                  : "";
                              return (
                                <li key={qIdx} className="space-y-1.5">
                                  {decomp.isDecomposed &&
                                  decomp.subQuestions.length > 0 ? (
                                    <>
                                      <div className="inline">
                                        <span>
                                          {prefix && (
                                            <span className="font-semibold">{prefix}</span>
                                          )}
                                          <MathText
                                            text={
                                              isFr
                                                ? decomp.stemFr ||
                                                  "Répondre méthodiquement aux sous-questions suivantes :"
                                                : decomp.stemAr ||
                                                  "أجب عن الأسئلة الفرعية التالية بتدرج منهجي:"
                                            }
                                          />
                                        </span>
                                        {showQuestionBareme && meta && (
                                          <span className="inline-block mx-2 font-mono text-[11px] font-bold text-indigo-900 tabular-nums">
                                            [{meta.points} {isFr ? "pt" : "ن"} · {meta.level} ·{" "}
                                            {decomp.subQuestions.length}{" "}
                                            {isFr ? "sous-questions" : "فروع"}]
                                          </span>
                                        )}
                                      </div>

                                      <ul
                                        className={`mt-1 space-y-1 ${
                                          isFr
                                            ? "pl-4 border-l-2 border-teal-300/80"
                                            : "pr-4 border-r-2 border-teal-300/80"
                                        }`}
                                      >
                                        {decomp.subQuestions.map((sub) => (
                                          <li
                                            key={sub.id}
                                            className="flex items-baseline justify-between gap-2 text-xs bg-slate-50/65 rounded-lg px-2.5 py-1 border border-slate-200/75"
                                          >
                                            <div>
                                              <span className="font-mono font-black text-indigo-950 mx-1">
                                                {isFr ? `${sub.labelFr}) ` : `${sub.labelAr}) `}
                                              </span>
                                              <MathText
                                                text={isFr ? sub.textFr : sub.textAr}
                                              />
                                              {isBi && (
                                                <div
                                                  dir="ltr"
                                                  className="text-left text-slate-600 italic text-[11px] mt-0.5 pl-3"
                                                >
                                                  <span className="font-mono font-bold mr-1">
                                                    {`${sub.labelFr}) `}
                                                  </span>
                                                  <MathText text={sub.textFr} />
                                                </div>
                                              )}
                                            </div>
                                            {showQuestionBareme && (
                                              <span className="font-mono text-[10.5px] font-bold text-indigo-900 bg-white px-2 py-0.5 rounded border border-indigo-200 shrink-0 tabular-nums">
                                                [{sub.pointsFormatted} {isFr ? "pt" : "ن"} ·{" "}
                                                {sub.level}]
                                              </span>
                                            )}
                                          </li>
                                        ))}
                                      </ul>
                                    </>
                                  ) : (
                                    <>
                                      <div className="inline">
                                        <span>
                                          {prefix && (
                                            <span className="font-semibold">{prefix}</span>
                                          )}
                                          <MathText text={stripLeadingQuestionIndex(q)} />
                                        </span>
                                        {showQuestionBareme && meta && (
                                          <span className="inline-block mx-2 font-mono text-[11px] font-bold text-indigo-900 tabular-nums">
                                            [{meta.points} {isFr ? "pt" : "ن"} · {meta.level}]
                                          </span>
                                        )}
                                      </div>
                                      {isBi && questionsFr[qIdx] && (
                                        <div
                                          dir="ltr"
                                          className="text-left text-slate-600 italic mt-0.5 pl-4"
                                        >
                                          <MathText text={stripLeadingQuestionIndex(questionsFr[qIdx])} />
                                        </div>
                                      )}
                                    </>
                                  )}
                                  {includeRescueHintsAndContinuity && meta?.level === "N3" && (
                                    <div className="mt-1 px-2.5 py-1 rounded-lg bg-amber-50/80 border border-amber-300/90 text-[10.5px] text-amber-950 flex flex-wrap items-center justify-between gap-2">
                                      <span>
                                        <strong>
                                          {isFr
                                            ? "💡 Continuité & Coup de pouce (N3) :"
                                            : "💡 استمرارية البحث وتلميح الإنقاذ (سؤال توليفي N3) :"}
                                        </strong>{" "}
                                        {isFr
                                          ? "En cas de blocage sur cette démonstration, le candidat peut admettre le résultat annoncé pour traiter les questions suivantes (ou solliciter l'indication méthodologique auprès du professeur contre -0,25 pt)."
                                          : "في حال تعذر إثبات هذه النتيجة، يُسمح للمترشح(ة) بقبولها (Admettre le résultat) ومواصلة الإجابة عن الأسئلة الموالية دون ضياع نقطها."}
                                      </span>
                                    </div>
                                  )}
                                  {includeAnswerWorkspace &&
                                    renderStudentAnswerWorkspace(
                                      meta?.level || "N1",
                                      undefined,
                                      true,
                                      {
                                        questionText: q,
                                        solutionText: isFr
                                          ? corr.solutions[qIdx]?.solutionTextFr
                                          : corr.solutions[qIdx]?.solutionTextAr,
                                        points: meta?.points,
                                        workspaceId: `ds_${modelCode}_ex_${idx}_q_${qIdx}`,
                                      }
                                    )}
                                </li>
                              );
                            })}
                          </ol>
                          )}

                          {ggbResource && (
                            <GeoGebraFigureCard
                              resource={ggbResource}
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

                          {/* الأشكال الهندسية والرسوم التوضيحية المندرجة في التمرين */}
                          {insertedFigures
                            .filter((f: any) => f.exerciseId === `ex_${idx}` || f.exerciseId === lesson.lessonFr)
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

                          {renderExerciseFigureDropZone(`ex_${idx}`)}

                          {includeDetailedSolutions &&
                            solutionDisplayMode === "INLINE_PER_EXERCISE" &&
                            renderDetailedCorrectionCard(corr, true)}

                          {renderExerciseSolutionQrElement(`ex_${idx}`, idx, "BOTTOM")}
                        </div>
                        </React.Fragment>
                      );
                    })}

                    {/* المسألة التوليفية الشاملة (Problème de Synthèse - نمط الامتحان الوطني والفرض المحروس المغربي) */}
                    {synthesisProblem && (() => {
                      const synthBranchTheme = enableBranchColorGradient
                        ? branchColorMode === "AUTO_BY_LESSON"
                          ? BRANCH_COLOR_THEMES.ANALYSIS_BLUE
                          : resolveBranchColorTheme(branchColorMode, baseDsLessons)
                        : null;
                      return (
                      <div
                        id="reading-mode-synthesis-problem"
                        data-reading-exercise-anchor="reading-mode-synthesis-problem"
                        data-exercise-icon-type="FUNCTION"
                        data-sync-section="SYNTHESIS_PROBLEM"
                        style={
                          !isKouziberThemeActive && synthBranchTheme
                            ? { borderColor: synthBranchTheme.borderHex }
                            : undefined
                        }
                        className={`avoid-break p-4 space-y-4 ${
                          isKouziberThemeActive
                            ? effectiveExerciseBoxClass
                            : `${synthBranchTheme ? "branch-themed-card" : ""} ${
                                latexPackageTheme === "TCOLORBOX" &&
                                tcolorboxConfig.applyToComplexProblems
                                  ? problemTcbStyles.boxClass
                                  : "border-2 border-indigo-900/80 rounded-xl bg-white shadow-xs"
                              }`
                        } ${
                          activeSyncSection === "SYNTHESIS_PROBLEM"
                            ? "ring-2 ring-amber-500/80 transition-all"
                            : ""
                        }`}
                      >
                        {printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT" ? (
                          <div
                            className="mb-1"
                            dangerouslySetInnerHTML={{
                              __html: sanitizeTrustedSvgMarkup(
                                buildSarith20CircuitHeaderSvg({
                                  title: isFr
                                    ? synthesisProblem.titleFr
                                    : synthesisProblem.titleAr,
                                  pointsBadge: formatKouziberCommaPoints(
                                    synthesisProblem.totalPoints,
                                    isFr,
                                    true
                                  ),
                                  isRtl: !isFr,
                                })
                              ),
                            }}
                          />
                        ) : (
                        <div
                          style={
                            isKouziberThemeActive
                              ? undefined
                              : synthBranchTheme
                              ? latexPackageTheme === "TCOLORBOX" &&
                                tcolorboxConfig.applyToComplexProblems
                                ? {
                                    backgroundImage:
                                      synthBranchTheme.vividBannerGradientCss,
                                    borderColor: synthBranchTheme.borderHex,
                                  }
                                : {
                                    backgroundImage:
                                      synthBranchTheme.headerGradientCss,
                                    borderColor: synthBranchTheme.borderHex,
                                  }
                              : undefined
                          }
                          className={`font-black text-sm flex flex-wrap justify-between items-center gap-2 print-exact-color ${
                            isKouziberThemeActive
                              ? effectiveExerciseHeaderClass
                              : latexPackageTheme === "TCOLORBOX" &&
                                tcolorboxConfig.applyToComplexProblems
                              ? problemTcbStyles.headerClass
                              : synthBranchTheme
                              ? "text-slate-950 rounded-lg px-3 py-2 border"
                              : "text-indigo-950 border-b-2 border-indigo-100 pb-2"
                          }`}
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            {isKouziberThemeActive ? (
                              <>
                                {printLayoutTemplateId === "KOUZIBER_ARABESQUE_RIBBON" && (
                                  <span className="text-rose-600 font-black">✎</span>
                                )}
                                <span style={{ color: "#1d4ed8" }}>
                                  {isFr ? synthesisProblem.titleFr : synthesisProblem.titleAr}
                                </span>
                              </>
                            ) : (
                              <>
                                <span
                                  className={
                                    latexPackageTheme === "TCOLORBOX" &&
                                    tcolorboxConfig.applyToComplexProblems
                                      ? "bg-white/20 text-amber-300 text-[11px] px-2.5 py-0.5 rounded font-mono border border-white/25"
                                      : "bg-indigo-950 text-amber-300 text-[11px] px-2.5 py-0.5 rounded font-mono"
                                  }
                                >
                                  {isFr ? "PROBLÈME (tcolorbox)" : "مسألة توليفية"}
                                </span>
                                <span>
                                  {isFr ? synthesisProblem.titleFr : synthesisProblem.titleAr}
                                </span>
                                {synthBranchTheme && (
                                  <span
                                    style={
                                      latexPackageTheme === "TCOLORBOX" &&
                                      tcolorboxConfig.applyToComplexProblems
                                        ? undefined
                                        : {
                                            backgroundColor: synthBranchTheme.softBgHex,
                                            color: synthBranchTheme.accentColorHex,
                                            borderColor: synthBranchTheme.borderHex,
                                          }
                                    }
                                    className={
                                      latexPackageTheme === "TCOLORBOX" &&
                                      tcolorboxConfig.applyToComplexProblems
                                        ? "text-[10px] font-extrabold px-2 py-0.5 rounded bg-white/15 text-amber-200 border border-white/25"
                                        : "text-[10px] font-extrabold px-2 py-0.5 rounded border"
                                    }
                                  >
                                    {synthBranchTheme.iconSymbol}{" "}
                                    {isFr
                                      ? synthBranchTheme.branchBadgeFr
                                      : synthBranchTheme.branchBadgeAr}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                          <span
                            className={
                              isKouziberThemeActive
                                ? "font-mono font-black text-red-600 tabular-nums text-xs"
                                : latexPackageTheme === "TCOLORBOX" &&
                                  tcolorboxConfig.applyToComplexProblems
                                ? `${problemTcbStyles.badgeClass} tabular-nums text-xs`
                                : "font-mono font-extrabold text-indigo-950 bg-amber-50 border border-amber-300 px-2.5 py-0.5 rounded tabular-nums text-xs"
                            }
                          >
                            {isKouziberThemeActive
                              ? `(${formatKouziberCommaPoints(synthesisProblem.totalPoints, isFr, true)})`
                              : `${synthesisProblem.totalPoints} ${isFr ? "points" : "نقط"}`}
                          </span>
                        </div>
                        )}

                        <div className="space-y-3">
                          {synthesisProblem.parts.map((part, pIdx) => {
                            const partQs = isFr ? part.questionsFr : part.questionsAr;
                            const partStructured = isKouziberThemeActive
                              ? structureExerciseForKouziberPresentation(partQs, isFr)
                              : null;
                            const perPartPt = (
                              parseFloat(part.partPoints || "3") /
                              Math.max(1, partQs.length)
                            ).toFixed(2);
                            return (
                            <div
                              key={pIdx}
                              className={
                                isKouziberThemeActive
                                  ? "space-y-2 pt-1"
                                  : `p-3 rounded-xl space-y-2 ${
                                      latexPackageTheme === "TCOLORBOX" &&
                                      tcolorboxConfig.applyToComplexProblems
                                        ? problemTcbStyles.partBoxClass
                                        : "bg-slate-50/80 border border-slate-200"
                                    }`
                              }
                            >
                              <div
                                className={
                                  isKouziberThemeActive
                                    ? "font-black text-xs text-teal-900 border-b border-dashed border-teal-200 pb-1 flex justify-between items-center"
                                    : "font-extrabold text-xs text-indigo-950 border-b border-slate-200 pb-1 flex justify-between items-center"
                                }
                              >
                                <span className={isKouziberThemeActive ? "inline-flex items-center gap-1.5" : ""}>
                                  {isKouziberThemeActive && <span>❖</span>}
                                  <MathText text={isFr ? part.partTitleFr : part.partTitleAr} />
                                </span>
                                <span
                                  className={
                                    isKouziberThemeActive
                                      ? "font-mono text-[11px] font-black text-red-600 tabular-nums"
                                      : "font-mono text-[11px] text-indigo-800 tabular-nums"
                                  }
                                >
                                  {isKouziberThemeActive
                                    ? `(${formatKouziberCommaPoints(part.partPoints, isFr, true)})`
                                    : `(${part.partPoints} ${isFr ? "pts" : "ن"})`}
                                </span>
                              </div>
                              {isKouziberThemeActive && partStructured?.exerciseIntro && (
                                <div className="text-xs text-slate-900 font-semibold leading-relaxed px-1">
                                  <MathText
                                    text={highlightBoxedFunctionInText(
                                      partStructured.exerciseIntro
                                    )}
                                  />
                                </div>
                              )}
                              <div className="space-y-1.5 text-xs text-slate-800 leading-relaxed">
                                {partQs.map((q, qIdx) => {
                                  const kzItem = partStructured?.items[qIdx];
                                  const displayQ = isKouziberThemeActive
                                    ? highlightBoxedFunctionInText(
                                        kzItem?.questionBody ||
                                          normalizeKouziberDsText(q, isFr)
                                      )
                                    : q;
                                  return (
                                  <div key={qIdx} className="space-y-1">
                                    {isKouziberThemeActive ? (
                                      <div className="flex items-baseline gap-1.5">
                                        <span
                                          className={
                                            printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT"
                                              ? "bg-purple-700 text-white rounded px-1.5 py-0.5 font-mono text-[10.5px] font-black shrink-0"
                                              : "font-mono font-black text-purple-800 shrink-0"
                                          }
                                        >
                                          {qIdx + 1}.
                                        </span>
                                        <span>
                                          <MathText text={displayQ} />
                                        </span>
                                        {showQuestionBareme && (
                                          <>
                                            <span className="flex-1 border-b border-dotted border-slate-400 mx-1 min-w-[16px]" />
                                            <span className="font-mono text-[11px] font-black text-blue-700 shrink-0 tabular-nums">
                                              ({formatKouziberCommaPoints(perPartPt, isFr)})
                                            </span>
                                          </>
                                        )}
                                      </div>
                                    ) : (
                                      <div><MathText text={displayQ} /></div>
                                    )}
                                    {isBi && part.questionsFr[qIdx] && (
                                      <div
                                        dir="ltr"
                                        className="text-left text-slate-600 italic text-[11px] pl-3"
                                      >
                                        <MathText text={part.questionsFr[qIdx]} />
                                      </div>
                                    )}
                                    {includeAnswerWorkspace &&
                                      renderStudentAnswerWorkspace(
                                        pIdx === 0 ? "N2" : "N3",
                                        undefined,
                                        true,
                                        {
                                          questionText: q,
                                          solutionText: isFr
                                            ? part.correctionFr[qIdx]
                                            : part.correctionAr[qIdx],
                                          points: perPartPt,
                                          workspaceId: `ds_${modelCode}_synth_${pIdx}_q_${qIdx}`,
                                        }
                                      )}
                                  </div>
                                  );
                                })}
                              </div>
                              {includeRescueHintsAndContinuity && pIdx < synthesisProblem.parts.length - 1 && (
                                <div className="mt-1.5 px-2.5 py-1 rounded-lg bg-indigo-50/80 border border-indigo-200 text-[10.5px] text-indigo-950">
                                  <strong>
                                    {isFr
                                      ? "🔗 Note de continuité (Style Baccalauréat) :"
                                      : "🔗 ملحوظة استمرارية المسألة (ضمان تكافؤ الفرص) :"}
                                  </strong>{" "}
                                  {isFr
                                    ? "Les résultats de cette partie peuvent être admis et utilisés librement dans les parties suivantes du problème."
                                    : "يُمكن للمترشح(ة) قبول نتائج هذا الجزء وتوظيفها مباشرة في معالجة الأجزاء الموالية من المسألة التوليفية."}
                                </div>
                              )}
                            </div>
                            );
                          })}
                        </div>

                        {insertedFigures
                          .filter((f: any) => f.exerciseId === "ex_probleme_synthese")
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

                        {renderExerciseFigureDropZone("ex_probleme_synthese")}

                        {includeDetailedSolutions &&
                          solutionDisplayMode === "INLINE_PER_EXERCISE" && (
                            <div
                              className={`mt-3 bg-emerald-50/50 border border-emerald-300 rounded-xl p-3.5 space-y-2.5 ${solutionHandwritingClass}`}
                            >
                              <div className="font-black text-xs text-emerald-950 flex items-center justify-between border-b border-emerald-200 pb-1">
                                <span>
                                  {isFr
                                    ? "Éléments de réponse & Corrigé du Problème de Synthèse :"
                                    : "عناصر الإجابة والحل المفصل للمسألة التوليفية الشاملة :"}
                                </span>
                                <span className="font-mono text-[11px] text-emerald-800">
                                  [{synthesisProblem.totalPoints} {isFr ? "pts" : "ن"}]
                                </span>
                              </div>
                              {synthesisProblem.parts.map((part, pIdx) => (
                                <div
                                  key={pIdx}
                                  className="bg-white p-2.5 rounded-lg border border-emerald-100 space-y-1 text-xs"
                                >
                                  <div className="font-extrabold text-emerald-950">
                                    {isFr ? part.partTitleFr : part.partTitleAr}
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
                      );
                    })()}

                    {/* المقترح البيداغوجي 2: شبكة التقويم الذاتي وتدبير زمن الإنجاز للمترشح أسفل ورقة الفرض */}
                    {includeDSStudentSelfCheck && (() => {
                      const durMatch = (track.durationFr || track.durationAr || "2h").match(/(\d+)/);
                      const hoursNum = durMatch ? Math.max(1, parseInt(durMatch[1], 10)) : 2;
                      const totalMinutes = hoursNum <= 4 ? hoursNum * 60 : hoursNum;
                      const reviewMinutes = 10;
                      const workingMinutes = Math.max(30, totalMinutes - reviewMinutes);
                      const fixedQcmPts =
                        hasQCM && qcmBlock ? parseFloat(qcmBlock.totalPoints) || 4.0 : 0;
                      const fixedProbPts = hasSynthesisProblem ? 8.5 : 0;
                      const exBudget = Math.max(4, 20 - fixedQcmPts - fixedProbPts);
                      const exactTimeWeights = computeExactExerciseEffectiveWeights(
                        orderedLessons,
                        exBudget
                      );

                      const timeRows: Array<{
                        label: string;
                        pts: number;
                        mins: number;
                      }> = [];

                      if (hasQCM && qcmBlock) {
                        timeRows.push({
                          label: isFr ? "Ex 1 : QCM & Justification" : "التمرين 1 : أسئلة QCM مع التعليل",
                          pts: fixedQcmPts,
                          mins: Math.round((fixedQcmPts / 20) * workingMinutes),
                        });
                      }

                      orderedLessons.forEach((lesson: any, idx: any) => {
                        const displayExNum = idx + 1 + exerciseNumOffset;
                        const effectiveWeight = exactTimeWeights[idx] ?? lesson.weight;
                        const { questionsFr } = getVariantQuestions(
                          lesson,
                          modelCode,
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
                        const ptsNum = Number(
                          qMetas
                            .reduce((s, m) => s + parseFloat(m.points || "0"), 0)
                            .toFixed(2)
                        );
                        timeRows.push({
                          label: isFr
                            ? `Exercice ${displayExNum} : ${lesson.lessonFr}`
                            : `التمرين ${displayExNum} : ${lesson.lessonAr}`,
                          pts: ptsNum,
                          mins: Math.max(5, Math.round((ptsNum / 20) * workingMinutes)),
                        });
                      });

                      if (hasSynthesisProblem && synthesisProblem) {
                        timeRows.push({
                          label: isFr
                            ? "Problème de Synthèse"
                            : "المسألة التوليفية الشاملة",
                          pts: 8.5,
                          mins: Math.round((8.5 / 20) * workingMinutes),
                        });
                      }

                      return (
                        <div className="avoid-break border border-slate-300 rounded-xl p-3.5 bg-slate-50/70 space-y-2 text-[11px]">
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-1.5">
                            <span className="font-black text-slate-950">
                              {isFr
                                ? "⏱️ Grille de Gestion du Temps & Auto-vérification du Candidat (avant remise de la copie) :"
                                : "⏱️ شبكة تدبير زمن الإنجاز والمراجعة الذاتية للمترشح(ة) (قبل تسليم ورقة التحرير):"}
                            </span>
                            <span className="font-mono font-bold text-slate-700 tabular-nums">
                              {isFr
                                ? `Durée totale : ${totalMinutes} min (dont ${reviewMinutes} min de relecture)`
                                : `الحصيص الإجمالي: ${totalMinutes} د (منها ${reviewMinutes} دقائق للمراجعة النهائية)`}
                            </span>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse border border-slate-300 bg-white text-[10.5px]">
                              <thead>
                                <tr className="bg-slate-100 text-slate-900 font-bold">
                                  <th className="border border-slate-300 p-1.5 text-start">
                                    {isFr ? "Composante de l'épreuve" : "مكونات الفرض المحروس"}
                                  </th>
                                  <th className="border border-slate-300 p-1.5 text-center w-20">
                                    {isFr ? "Barème" : "التنقيط"}
                                  </th>
                                  <th className="border border-slate-300 p-1.5 text-center w-28">
                                    {isFr ? "Temps conseillé" : "الزمن المقترح"}
                                  </th>
                                  <th className="border border-slate-300 p-1.5 text-center w-36">
                                    {isFr ? "Vérification (Copie)" : "التحقق من التحرير"}
                                  </th>
                                  <th className="border border-slate-300 p-1.5 text-center w-40">
                                    {isFr ? "Auto-évaluation" : "تقدير التحكم الذاتي"}
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {timeRows.map((tr, rIdx) => (
                                  <tr key={rIdx} className="border-b border-slate-200">
                                    <td className="border border-slate-300 p-1.5 font-bold text-slate-800">
                                      {tr.label}
                                    </td>
                                    <td className="border border-slate-300 p-1.5 text-center font-mono font-extrabold text-slate-900 tabular-nums">
                                      {tr.pts.toFixed(2)} {isFr ? "pts" : "ن"}
                                    </td>
                                    <td className="border border-slate-300 p-1.5 text-center font-mono text-cyan-900 font-bold tabular-nums">
                                      ≈ {tr.mins} {isFr ? "min" : "دقيقة"}
                                    </td>
                                    <td className="border border-slate-300 p-1.5 text-center font-mono text-[10px] text-slate-600">
                                      {isFr ? "[ ] Traité  [ ] Relu" : "[ ] أُنجز  [ ] روجع"}
                                    </td>
                                    <td className="border border-slate-300 p-1.5 text-center font-mono text-[10px] text-slate-600">
                                      {isFr ? "[ ] Maîtrisé [ ] Moyen [ ] Difficile" : "[ ] متحكم [ ] متوسط [ ] صعب"}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    })()}

                    {isKouziberThemeActive && (
                      <div className="avoid-break pt-2 space-y-2 print-exact-color">
                        <div className="text-center text-xs font-black text-purple-800">
                          {isFr
                            ? "« N'abandonnez pas, faites confiance à vos capacités — Bonne chance ! »"
                            : "« لا تستسلم، ثق بقدراتك — حظاً موفقاً ! »"}
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-purple-700 pt-1.5 text-[11px] font-extrabold text-purple-800">
                          <span className="px-2.5 py-0.5 rounded-full border border-purple-700 bg-purple-50">
                            {prof}
                          </span>
                          <span>
                            {isFr ? "Mathématiques" : "مادة الرياضيات"} —{" "}
                            {isFr ? track.labelFr : track.cycleAr || track.labelAr} ({year})
                          </span>
                          <span className="px-2.5 py-0.5 rounded bg-purple-700 text-white">
                            {isFr
                              ? `Modèle ${modelCode} — Page 1 / 1`
                              : `النموذج ${getArabicModelLetter(modelCode)} — صفحة 1 / 1`}
                          </span>
                        </div>
                      </div>
                    )}

                    {showStudentCoordinateGrid && (
                      <div className="page-break avoid-break mt-4 p-4 rounded-xl border-2 border-teal-700 bg-white space-y-2.5 print-exact-color">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-double border-slate-700 pb-2 text-xs font-extrabold text-slate-900">
                          <span>
                            {isFr
                              ? "Nom & Prénom : .................................................."
                              : "الاسم الكامل : .................................................."}
                          </span>
                          <span>
                            {isFr ? "N° : ..................." : "الرقم الترتيبي : ..................."}
                          </span>
                          <span>
                            {isFr ? "Classe : ..................." : "القسم : ..................."}
                          </span>
                        </div>
                        <div className="text-center text-xs font-black text-teal-900">
                          {isFr
                            ? `Annexe Graphique — Repère orthonormé (O, i⃗, j⃗) pour la construction de (C_f) (Modèle ${modelCode})`
                            : `ملحق الإنشاء المبياني — معلم متعامد ممنظم (O, i⃗, j⃗) لتمثيل المنحنى (C_f) (النموذج ${getArabicModelLetter(modelCode)})`}
                        </div>
                        <div
                          dangerouslySetInnerHTML={{
                            __html: sanitizeTrustedSvgMarkup(
                              buildStudentCoordinateGridSvg({
                                xmin: -7,
                                xmax: 9,
                                ymin: -5,
                                ymax: 7,
                                isFr,
                              })
                            ),
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

          {/* ج. عناصر الإجابة وسلم التنقيط المفصل المدمج (متوافق 100% مع بنية الفرض وتجزئة النقط) */}
          {!onlyPrintSolutions && showAnswerKey && (() => {
            const hasQCM =
              dsStructureMode === "QCM_ET_EXERCICES" ||
              dsStructureMode === "COMPLETE_EXAM_MAROC";
            const hasSynthesisProblem =
              dsStructureMode === "EXERCICES_ET_PROBLEME" ||
              dsStructureMode === "COMPLETE_EXAM_MAROC";
            const fixedQcmPts = hasQCM
              ? Number(((qcmConfig?.questionCount || 4) * 1.0).toFixed(2))
              : 0;
            const fixedProbPts = hasSynthesisProblem ? 8.5 : 0;
            const exBudget = Math.max(4, 20 - fixedQcmPts - fixedProbPts);
            const exactAnswerKeyWeights = computeExactExerciseEffectiveWeights(
              baseDsLessons,
              exBudget
            );
            const exNumOffset = hasQCM ? 1 : 0;

            return (
              <div className="page-break avoid-break space-y-3 pt-4 border-t-2 border-dashed border-slate-300">
                <h4 className="font-extrabold text-sm text-emerald-950 flex items-center justify-between">
                  <span>
                    {isMission
                      ? "Corrigé type et barème détaillé (Conforme à l'épreuve du Baccalauréat)"
                      : isFr
                      ? "Éléments de réponse et barème détaillé (Cahier de textes)"
                      : "عناصر الإجابة وسلم التنقيط المفصل (خاص بدفتر النصوص وملف الأستاذ)"}
                  </span>
                  <span className="text-xs text-emerald-700 font-bold bg-emerald-50 px-2.5 py-0.5 rounded">
                    {examModel === "BOTH" ? "Modèles A & B" : `Modèle ${examModel}`}
                  </span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {hasQCM && (
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="font-bold text-slate-900 flex justify-between">
                        <span>
                          {isFr
                            ? "Corrigé Exercice 1 : QCM & Vrai/Faux avec justification"
                            : "تصحيح التمرين 1 : أسئلة الاختيار من متعدد (QCM) مع التعليل"}
                        </span>
                        <span className="font-mono text-emerald-800 font-extrabold tabular-nums">
                          {fixedQcmPts.toFixed(2)} pts ({Math.round((fixedQcmPts / 20) * 100)}%)
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-[11px]">
                        {isFr
                          ? "1.00 pt par item (0.50 pt pour le choix exact + 0.50 pt pour la justification rigoureuse)."
                          : "1.00 نقطة لكل سؤال (0.50 ن للاختيار الصحيح + 0.50 ن لسلامة التعليل الرياضي)."}
                      </p>
                    </div>
                  )}

                  {baseDsLessons.map((lesson: any, idx: any) => {
                    const effectiveWeight = exactAnswerKeyWeights[idx] ?? lesson.weight;
                    const { questionsFr } = getVariantQuestions(
                      lesson,
                      "A",
                      false,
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
                    const exPointsNum = qMetas.reduce(
                      (s, m) => s + parseFloat(m.points || "0"),
                      0
                    );
                    const exPoints = exPointsNum.toFixed(2);
                    const displayExNum = idx + 1 + exNumOffset;
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                      >
                        <div className="font-bold text-slate-900 flex justify-between">
                          <span>
                            {isFr
                              ? `Corrigé Exercice ${displayExNum} (${lesson.lessonFr})`
                              : `تصحيح التمرين ${displayExNum} (${lesson.lessonAr})`}
                          </span>
                          <span className="font-mono text-emerald-800 font-extrabold tabular-nums">
                            {exPoints} pts ({effectiveWeight}%)
                          </span>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-[11px]">
                          {isMission
                            ? `Barème fractionné (${qMetas.map((m) => `${m.points}p`).join(" + ")}) par étape de démonstration pour les Sujets A et B.`
                            : isFr
                            ? `Barème détaillé par question (${qMetas.map((m) => `${m.points} pt`).join(" · ")}) sur ${exPoints} pts.`
                            : `توزيع مجزأ على ${qMetas.length} أسئلة (${qMetas.map((m) => `${m.points} ن`).join(" + ")}) بمجموع ${exPoints} نقط.`}
                        </p>
                      </div>
                    );
                  })}

                  {hasSynthesisProblem && (
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="font-bold text-slate-900 flex justify-between">
                        <span>
                          {isFr
                            ? "Corrigé du Problème de Synthèse (Parties I, II, III)"
                            : "تصحيح المسألة التوليفية الشاملة (الأجزاء I و II و III)"}
                        </span>
                        <span className="font-mono text-emerald-800 font-extrabold tabular-nums">
                          8.50 pts (42.5%)
                        </span>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-[11px]">
                        {isFr
                          ? "Partie I (2.50 pts · N1) + Partie II (3.50 pts · N2) + Partie III (2.50 pts · N3)."
                          : "الجزء الأول (2.50 ن · N1) + الجزء الثاني (3.50 ن · N2) + الجزء الثالث (2.50 ن · N3)."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {/* د. ملحق عناصر الإجابة والحل المفصل في صفحة منفصلة (Annexes) */}
          {includeDetailedSolutions &&
            (solutionDisplayMode === "SEPARATE_PAGE_ANNEXES" || onlyPrintSolutions) && (
              <div
                data-sync-section="SOLUTIONS"
                className={`space-y-6 ${
                  activeSyncSection === "SOLUTIONS"
                    ? "ring-2 ring-emerald-500/70 rounded-xl p-2 -mx-2 transition-all"
                    : ""
                }`}
              >
                {(enableFourModelsABCD
                  ? (["A", "B", "C", "D"] as const)
                  : modelsToRender
                ).map((m: any) => (
                  <React.Fragment key={`annex-${m}`}>
                    {renderAnnexesPage(m)}
                  </React.Fragment>
                ))}
              </div>
            )}

          {/* المقترح البيداغوجي 3: ملحق خطة الدعم والمعالجة التربوية لما بعد الفرض (Fiche de Remédiation Post-DS 142-08) */}
          {includePostExamRemediationSheet && !onlyPrintSolutions && (
            <div className="page-break pt-4 space-y-4">
              <div className="border-2 border-slate-900 rounded-xl p-4 bg-slate-50/70 space-y-2">
                <div className="flex flex-wrap justify-between items-center text-xs border-b border-slate-300 pb-2 gap-2">
                  <div className="font-extrabold text-slate-950">
                    {isFr
                      ? `${school} · ${prof} · Année Scolaire ${year}`
                      : `${school} · ${prof} · الموسم الدراسي ${year}`}
                  </div>
                  <span className="bg-slate-900 text-cyan-300 font-mono text-[11px] font-black px-3 py-1 rounded-md">
                    {isFr
                      ? "Dispositif de Remédiation Post-DS (Note 142-08)"
                      : "بطاقة الاستثمار الديداكتيكي وخطة الدعم والمعالجة (مذكرة 142-08)"}
                  </span>
                </div>
                <div className="text-center py-1">
                  <h3 className="text-base font-black text-slate-950">
                    {isFr
                      ? `Fiche de Diagnostic des Erreurs & Plan de Remédiation Différenciée — ${dsKey} (${sem})`
                      : `شبكة تشخيص التعثرات وخطة الدعم والمعالجة التربوية الفارقية — الفرض ${dsKey} (${sem === "S1" ? "الدورة 1" : "الدورة 2"})`}
                  </h3>
                  <p className="text-xs text-slate-600 font-bold">
                    {isFr
                      ? `${track.labelFr} · Séance de compte-rendu et de consolidation`
                      : `${track.labelAr} · حصة تصحيح الفرض المحروس واستثمار النتائج`}
                  </p>
                </div>
              </div>

              {/* 1. تشخيص الصعوبات والأخطاء الشائعة المرتبطة بدروس الفرض */}
              <div className="space-y-2 avoid-break">
                <h4 className="font-black text-xs text-slate-950">
                  {isFr
                    ? "I. Diagnostic des difficultés fréquentes et obstacles didactiques observés :"
                    : "أولاً: تشخيص الأخطاء الشائعة والعوائق الديداكتيكية المرصودة في أوراق التحرير:"}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {baseDsLessons.map((lesson: any, lIdx: any) => {
                    const memo = getMoroccanLessonMemo(lesson);
                    return (
                      <div
                        key={lIdx}
                        className="p-3 rounded-xl border border-slate-300 bg-white space-y-1.5"
                      >
                        <div className="font-extrabold text-slate-950 border-b border-slate-200 pb-1 flex justify-between">
                          <span>
                            {lIdx + 1}. {isFr ? lesson.lessonFr : lesson.lessonAr}
                          </span>
                          <span className="font-mono text-[10.5px] text-cyan-800">
                            {lesson.weight}%
                          </span>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-[11px] text-slate-700">
                          {(isFr ? memo.commonPitfallsFr : memo.commonPitfallsAr).map(
                            (pit, pIdx) => (
                              <li key={pIdx}>{pit}</li>
                            )
                          )}
                        </ul>
                        <div className="pt-1 text-[10.5px] text-teal-900 bg-teal-50/70 p-2 rounded border border-teal-200 font-semibold">
                          <span className="font-black">
                            {isFr ? "Remédiation ciblée : " : "التدخل العلاجي المقترح: "}
                          </span>
                          <span>{isFr ? memo.inspectorAdviceFr : memo.inspectorAdviceAr}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. تفييء المتعلمين والأنشطة العلاجية الفارقية حسب المجموعات الثلاث */}
              <div className="space-y-2 avoid-break">
                <h4 className="font-black text-xs text-slate-950">
                  {isFr
                    ? "II. Groupes de besoin et exercices de remédiation différenciée :"
                    : "ثانياً: تفييء المتعلمين حسب فئات التحكم والأنشطة العلاجية المبرمجة:"}
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl border border-rose-300 bg-rose-50/30 space-y-1.5">
                    <div className="font-black text-rose-950 flex justify-between items-center border-b border-rose-200 pb-1">
                      <span>
                        {isFr ? "Groupe A (Note < 08/20)" : "المجموعة أ (النقطة < 08/20)"}
                      </span>
                      <span className="font-mono text-[10px] bg-rose-100 text-rose-900 px-1.5 py-0.5 rounded">
                        N1 · {n1}%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 leading-relaxed">
                      {isFr
                        ? "Objectif : Réappropriation des définitions, formules de base et calculs directs sur :"
                        : "الهدف العلاجي: تثبيت القواعد الأساسية والتطبيق المباشر للمبرهنات في:"}
                    </p>
                    <div className="bg-white p-2 rounded border border-rose-200 text-[10.5px] text-slate-800 font-medium">
                      {baseDsLessons[0]
                        ? isFr
                          ? baseDsLessons[0].sampleExerciseFr?.[0] ||
                            baseDsLessons[0].capacitiesFr[0] ||
                            baseDsLessons[0].lessonFr
                          : baseDsLessons[0].sampleExerciseAr?.[0] ||
                            baseDsLessons[0].capacitiesAr[0] ||
                            baseDsLessons[0].lessonAr
                        : ""}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-amber-300 bg-amber-50/30 space-y-1.5">
                    <div className="font-black text-amber-950 flex justify-between items-center border-b border-amber-200 pb-1">
                      <span>
                        {isFr ? "Groupe B (08 ≤ Note < 13)" : "المجموعة ب (08 ≤ النقطة < 13)"}
                      </span>
                      <span className="font-mono text-[10px] bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded">
                        N2 · {n2}%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 leading-relaxed">
                      {isFr
                        ? "Objectif : Maîtrise de la rédaction démonstrative et enchaînement des étapes méthodologiques :"
                        : "الهدف العلاجي: تجويد التحرير الاستدلالي والربط بين أسئلة التمرين:"}
                    </p>
                    <div className="bg-white p-2 rounded border border-amber-200 text-[10.5px] text-slate-800 font-medium">
                      {baseDsLessons[0]
                        ? isFr
                          ? baseDsLessons[0].sampleExerciseFr?.[1] ||
                            baseDsLessons[0].capacitiesFr[0] ||
                            baseDsLessons[0].lessonFr
                          : baseDsLessons[0].sampleExerciseAr?.[1] ||
                            baseDsLessons[0].capacitiesAr[0] ||
                            baseDsLessons[0].lessonAr
                        : ""}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-teal-300 bg-teal-50/30 space-y-1.5">
                    <div className="font-black text-teal-950 flex justify-between items-center border-b border-teal-200 pb-1">
                      <span>
                        {isFr ? "Groupe C (Note ≥ 13/20)" : "المجموعة ج (النقطة ≥ 13/20)"}
                      </span>
                      <span className="font-mono text-[10px] bg-teal-100 text-teal-900 px-1.5 py-0.5 rounded">
                        N3 · {n3}%
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-700 leading-relaxed">
                      {isFr
                        ? "Objectif : Approfondissement, prise d'initiative et résolution de problèmes ouverts :"
                        : "هدف الإغناء والتميز: حل وضعيات غير نمطية ومسائل توليفية مركبة:"}
                    </p>
                    <div className="bg-white p-2 rounded border border-teal-200 text-[10.5px] text-slate-800 font-medium">
                      {baseDsLessons[baseDsLessons.length - 1]
                        ? isFr
                          ? baseDsLessons[baseDsLessons.length - 1].sampleExerciseFr?.slice(-1)[0] ||
                            baseDsLessons[baseDsLessons.length - 1].capacitiesFr.slice(-1)[0] ||
                            baseDsLessons[baseDsLessons.length - 1].lessonFr
                          : baseDsLessons[baseDsLessons.length - 1].sampleExerciseAr?.slice(-1)[0] ||
                            baseDsLessons[baseDsLessons.length - 1].capacitiesAr.slice(-1)[0] ||
                            baseDsLessons[baseDsLessons.length - 1].lessonAr
                        : ""}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* المقترح البيداغوجي 4: البطاقة التقنية والإحصائية للفرض المحروس ودفتر النصوص (Fiche Technique & Bilan Statistique) */}
          {includeOfficialExamCoverSheet && !onlyPrintSolutions && (
            <div className="page-break pt-4 space-y-4">
              <div className="border-2 border-slate-900 rounded-xl p-4 bg-white space-y-3">
                <div className="flex flex-wrap justify-between items-center text-xs border-b-2 border-slate-900 pb-2.5 gap-2">
                  <div>
                    <div className="font-black text-slate-950">
                      {isFr
                        ? `Royaume du Maroc · ${academy} · ${direction}`
                        : `المملكة المغربية · ${academy} · ${direction}`}
                    </div>
                    <div className="text-[11px] text-slate-600 font-bold">
                      {school} · {prof} · {year}
                    </div>
                  </div>
                  <span className="bg-slate-900 text-cyan-300 font-mono text-xs font-black px-3 py-1 rounded-md">
                    {isFr
                      ? "Dossier Officiel d'Évaluation & Cahier de Textes"
                      : "بطاقة تقنية وإحصائية للفرض المحروس (دفتر النصوص وملف التفتيش)"}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-slate-500 block text-[10.5px]">
                      {isFr ? "Filière / Niveau :" : "المسلك والمستوى:"}
                    </span>
                    <span className="font-black text-slate-950">
                      {isFr ? track.labelFr : track.labelAr}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10.5px]">
                      {isFr ? "Épreuve & Horaire Officiel :" : "الفرض والتوقيت الرسمي (08:00):"}
                    </span>
                    <span className="font-black text-slate-950 font-mono">
                      {dsKey} ({sem}) · 08:00 -{" "}
                      {(track.durationAr || "").includes("ساعتان") ||
                      (track.durationFr || "").includes("2h")
                        ? "10:00"
                        : "09:00"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10.5px]">
                      {isFr ? "Date & Séance de passation :" : "تاريخ وحصة الإجراء (08:00 صباحاً):"}
                    </span>
                    <span className="font-mono font-bold text-slate-800">
                      .... / .... / 202.. (08:00)
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10.5px]">
                      {isFr ? "Date & Séance de correction :" : "تاريخ وحصة التصحيح (دفتر النصوص):"}
                    </span>
                    <span className="font-mono font-bold text-slate-800">
                      .... / .... / 202.. (08:00 - 09:00)
                    </span>
                  </div>
                </div>

                {/* جدول مطابقة التمارين مع الأطر المرجعية والمذكرة 142-08 */}
                <div className="space-y-1.5">
                  <h4 className="font-black text-xs text-slate-950">
                    {isFr
                      ? "I. Matrice de Conformité Didactique des Exercices (Note 142-08) :"
                      : "أولاً: مصفوفة مطابقة تمارين الفرض المحروس مع الأطر المرجعية والمذكرة 142-08:"}
                  </h4>
                  <table className="w-full border-collapse border border-slate-400 text-[10.5px] bg-white">
                    <thead>
                      <tr className="bg-slate-900 text-white font-bold">
                        <th className="border border-slate-700 p-1.5 text-center">
                          {isFr ? "Exercice" : "التمرين"}
                        </th>
                        <th className="border border-slate-700 p-1.5">
                          {isFr ? "Chapitre & Domaine" : "الدرس والمجال المضموني"}
                        </th>
                        <th className="border border-slate-700 p-1.5">
                          {isFr ? "Capacités Visées (OP 2007)" : "القدرات والمهارات المستهدفة"}
                        </th>
                        <th className="border border-slate-700 p-1.5 text-center">
                          {isFr ? "Taxonomie" : "المستوى المهاري"}
                        </th>
                        <th className="border border-slate-700 p-1.5 text-center">
                          {isFr ? "Barème" : "التنقيط"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {baseDsLessons.map((les: any, idx: any) => (
                        <tr key={idx} className="border-b border-slate-300">
                          <td className="border border-slate-300 p-1.5 text-center font-mono font-black text-slate-900">
                            Ex {idx + 1}
                          </td>
                          <td className="border border-slate-300 p-1.5 font-bold text-slate-900">
                            {isFr ? les.lessonFr : les.lessonAr}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-slate-700">
                            {(isFr ? les.capacitiesFr : les.capacitiesAr)?.[0] ||
                              (isFr ? les.lessonFr : les.lessonAr)}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center font-mono text-[10px]">
                            {idx === 0
                              ? isFr
                                ? "Application (50%)"
                                : "تطبيق مباشر (50%)"
                              : idx === baseDsLessons.length - 1
                              ? isFr
                                ? "Synthèse (15%)"
                                : "توليف ومبادرة (15%)"
                              : isFr
                              ? "Maîtrise (35%)"
                              : "استحضار وترييض (35%)"}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center font-mono font-black text-indigo-950">
                            {((les.weight * 20) / 100).toFixed(1)} pts ({les.weight}%)
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* جدول الإحصائيات البعدية لنتائج الفرض المحروس */}
                <div className="space-y-2">
                  <h4 className="font-black text-xs text-slate-950">
                    {isFr
                      ? "II. Bilan Statistique des Notes de la Classe (après correction) :"
                      : "ثانياً: الحصيلة الإحصائية لنتائج القسم بعد تصحيح الفرض المحروس:"}
                  </h4>
                  <table className="w-full border-collapse border border-slate-400 text-[11px] text-center bg-white">
                    <thead>
                      <tr className="bg-slate-100 text-slate-950 font-extrabold">
                        <th className="border border-slate-400 p-1.5">
                          {isFr ? "Effectif Présents" : "عدد الحاضرين"}
                        </th>
                        <th className="border border-slate-400 p-1.5">
                          {isFr ? "Note Max" : "أعلى نقطة"}
                        </th>
                        <th className="border border-slate-400 p-1.5">
                          {isFr ? "Note Min" : "أدنى نقطة"}
                        </th>
                        <th className="border border-slate-400 p-1.5">
                          {isFr ? "Moyenne Classe" : "معدل القسم"}
                        </th>
                        <th className="border border-slate-400 p-1.5">
                          {isFr ? "Notes ≥ 10/20 (%)" : "نسبة التحكم (≥ 10/20)"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="h-9 font-mono text-slate-600">
                        <td className="border border-slate-400 p-1.5">.... / ....</td>
                        <td className="border border-slate-400 p-1.5">.... / 20</td>
                        <td className="border border-slate-400 p-1.5">.... / 20</td>
                        <td className="border border-slate-400 p-1.5">.... / 20</td>
                        <td className="border border-slate-400 p-1.5">.... %</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* توزيع فئات النقط */}
                <div className="space-y-2">
                  <h4 className="font-black text-xs text-slate-950">
                    {isFr
                      ? "III. Répartition des élèves par tranches de notes :"
                      : "ثالثاً: توزيع المتعلمين حسب فئات النقط المحصل عليها وتفييء الدعم:"}
                  </h4>
                  <table className="w-full border-collapse border border-slate-400 text-[11px] text-center bg-white">
                    <thead>
                      <tr className="bg-slate-100 text-slate-900 font-bold font-mono">
                        <th className="border border-slate-400 p-1.5">[0 ; 5[</th>
                        <th className="border border-slate-400 p-1.5">[5 ; 8[</th>
                        <th className="border border-slate-400 p-1.5">[8 ; 10[</th>
                        <th className="border border-slate-400 p-1.5">[10 ; 12[</th>
                        <th className="border border-slate-400 p-1.5">[12 ; 14[</th>
                        <th className="border border-slate-400 p-1.5">[14 ; 16[</th>
                        <th className="border border-slate-400 p-1.5">[16 ; 20]</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="h-8 font-mono text-slate-500">
                        <td className="border border-slate-400 p-1.5">....</td>
                        <td className="border border-slate-400 p-1.5">....</td>
                        <td className="border border-slate-400 p-1.5">....</td>
                        <td className="border border-slate-400 p-1.5">....</td>
                        <td className="border border-slate-400 p-1.5">....</td>
                        <td className="border border-slate-400 p-1.5">....</td>
                        <td className="border border-slate-400 p-1.5">....</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* توقيع الأستاذ وملاحظات الإدارة التربوية والتفتيش */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
                  <div className="border border-slate-300 rounded-lg p-3 h-20">
                    <div className="font-bold text-slate-800">
                      {isFr ? "Signature du Professeur :" : "توقيع الأستاذ(ة) وملاحظاته:"}
                    </div>
                  </div>
                  <div className="border border-slate-300 rounded-lg p-3 h-20">
                    <div className="font-bold text-slate-800">
                      {isFr ? "Visa de la Direction Pédagogique :" : "تأشيرة الإدارة التربوية:"}
                    </div>
                  </div>
                  <div className="border border-slate-300 rounded-lg p-3 h-20">
                    <div className="font-bold text-slate-800">
                      {isFr ? "Visa de l'Inspecteur Pédagogique :" : "تأشيرة وتوجيهات السيد(ة) المفتش(ة):"}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* هـ. شبكة التقويم والتفريغ المخصصة (Grille d'évaluation PDF/A4) */}
          {includeCustomEvalGridSheet && !onlyPrintSolutions && renderCustomEvaluationGridSheet()}

          {/* و. ملحق مكتبة الأخطاء الشائعة للمتعلمين وبطاقات اليقظة الديداكتيكية (Banque d'Erreurs Typiques & Vigilance Didactique) */}
          {includeDidacticVigilanceSheet && !onlyPrintSolutions && (() => {
            const errorCards = getTypicalErrorsForLessons(baseDsLessons);
            return (
              <div className="page-break pt-4 space-y-4">
                <div className="border-2 border-rose-900 rounded-xl p-4 bg-rose-50/40 space-y-3">
                  <div className="flex flex-wrap justify-between items-center text-xs border-b border-rose-200 pb-2 gap-2">
                    <div className="font-black text-rose-950">
                      {isFr
                        ? `Banque d'Erreurs Typiques & Fiche de Vigilance Didactique — ${dsKey} (${sem})`
                        : `بطاقة اليقظة الديداكتيكية والأخطاء الشائعة للمتعلمين — الفرض ${dsKey} (${sem})`}
                    </div>
                    <span className="bg-rose-900 text-white font-mono text-[10.5px] font-bold px-2.5 py-0.5 rounded">
                      {isFr ? "Guide du Correcteur & Remédiation" : "دليل الأستاذ المصحح ووقاية التعثرات"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                    {errorCards.map((c) => (
                      <div
                        key={c.id}
                        className="bg-white border border-rose-200 rounded-xl p-3 space-y-2 avoid-break shadow-2xs"
                      >
                        <div className="font-extrabold text-slate-950 border-b border-slate-100 pb-1 flex justify-between items-center">
                          <span>{isFr ? c.lessonTitleFr : c.lessonTitleAr}</span>
                          <span className="font-mono text-[10px] bg-rose-100 text-rose-900 px-2 py-0.5 rounded font-bold">
                            {c.severity}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-800 leading-relaxed">
                          <strong className="text-rose-800">
                            {isFr ? "⚠ Erreur fréquente : " : "⚠ الخطأ الشائع المرصود: "}
                          </strong>
                          {isFr ? c.frequentMistakeFr : c.frequentMistakeAr}
                        </p>
                        <div className="grid grid-cols-2 gap-2 font-mono text-[10.5px]" dir="ltr">
                          <div className="bg-rose-50 border border-rose-200 rounded p-1.5 text-rose-900">
                            <span className="font-bold block text-[9.5px]">✗ Erreur :</span>
                            {c.wrongExpressionLatex}
                          </div>
                          <div className="bg-emerald-50 border border-emerald-200 rounded p-1.5 text-emerald-900">
                            <span className="font-bold block text-[9.5px]">✓ Correct :</span>
                            {c.correctExpressionLatex}
                          </div>
                        </div>
                        <div className="text-[10.5px] text-slate-600">
                          <strong>{isFr ? "Origine : " : "السبب المعرفي: "}</strong>
                          {isFr ? c.cognitiveOriginFr : c.cognitiveOriginAr}
                        </div>
                        <div className="bg-indigo-50/70 border border-indigo-200 rounded p-1.5 text-[10.5px] text-indigo-950 font-semibold">
                          <strong>{isFr ? "💡 Conseil : " : "💡 توجيه ديداكتيكي: "}</strong>
                          {isFr ? c.teacherRemediationTipFr : c.teacherRemediationTipAr}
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

DSPreviewSheet.displayName = "DSPreviewSheet";

export default DSPreviewSheet;
