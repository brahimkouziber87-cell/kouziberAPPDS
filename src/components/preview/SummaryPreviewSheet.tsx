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


export interface SummaryPreviewSheetProps {
  className?: string;
  children?: React.ReactNode;
  ctx?: any;
}

/**
 * عارض الملخصات والتوزيع الدوري السنوي (REPARTITION_CERTIF) — مستخرج فعلياً ومحمّل كسولياً بـ React.lazy و React.memo.
 */
export const SummaryPreviewSheet: React.FC<SummaryPreviewSheetProps> = React.memo(
  ({ className = "", children, ctx }) => {
    if (!ctx) {
      return (
        <div
          data-preview-sheet="SUMMARY"
          className={`preview-sheet-summary ${className}`}
        >
          {children}
        </div>
      );
    }
    const {
      allLessons,
      isFr,
      isMission,
      prof,
      renderDocumentHeader,
      school,
      sem,
      track,
    } = ctx;

    return (
      <div
        data-preview-sheet="REPARTITION_CERTIF"
        className={`preview-sheet-summary ${className}`}
      >
        {(() => {
        const is1Bac = track.cycle === "1BAC" || track.code.startsWith("1BAC");
        const is2Bac = track.cycle === "2BAC" || track.code.startsWith("2BAC");
        const officialStd = getOfficialNote14208TrackStandards(track.code);
        const officialHourNum = officialStd.weeklyHours.match(/(\d+)/)?.[1] || "4";

        const weeklyHours = isMission
          ? track.code === "TERM_EXP_FR"
            ? "9h / sem (6h Spé + 3h Expertes)"
            : track.code === "TERM_SPE_FR"
            ? "6 heures / semaine"
            : track.code === "TERM_COMPL_FR"
            ? "3 heures / semaine"
            : "4 heures / semaine"
          : isFr
          ? `${officialHourNum} heures / semaine`
          : officialStd.weeklyHours;

        const officialCoeff = isMission
          ? track.code.startsWith("TERM_SPE") || track.code.startsWith("TERM_EXP")
            ? "Coeff. 16 (Épreuve Finale Spécialité Bac)"
            : track.code.startsWith("TERM_COMPL")
            ? "Contrôle Continu LSL (Coeff. Bac)"
            : track.code.startsWith("1ERE_")
            ? "Contrôle Continu Bac & Épreuve Anticipée"
            : "Positionnement National 2nde & Orientation"
          : is2Bac
          ? isFr
            ? `Coefficient ${officialStd.officialCoefficient} (${officialStd.officialCoefficient === 1 ? "Contrôle Continu" : "Examen National"})`
            : `المعامل ${officialStd.officialCoefficient} (${officialStd.officialCoefficient === 1 ? "مراقبة مستمرة فقط" : "امتحان وطني موحد"})`
          : is1Bac
          ? isFr
            ? `Coefficient ${officialStd.officialCoefficient} (${officialStd.officialCoefficient === 1 ? "Examen Régional" : "Contrôle Continu"})`
            : `المعامل ${officialStd.officialCoefficient} (${officialStd.officialCoefficient === 1 ? "امتحان جهوي موحد" : "مراقبة مستمرة"})`
          : isFr
          ? `Coefficient ${officialStd.officialCoefficient} (Tronc Commun)`
          : `المعامل ${officialStd.officialCoefficient} (الجذع المشترك)`;

        const s1Lessons = Object.values(track.semesters.S1).flat();
        const s2Lessons = Object.values(track.semesters.S2).flat();

        return (
          <div className="space-y-6 text-xs md:text-sm">
            <div data-sync-section="HEADER">
              {renderDocumentHeader()}
            </div>

            {/* بطاقة الإطار الإداري والبيداغوجي للتوزيع السنوي */}
            <div data-sync-section="SPEC_TABLE" className="avoid-break bg-slate-900 text-white rounded-2xl p-4 md:p-5 border border-cyan-900/60 space-y-3.5 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-teal-500 text-slate-950 flex items-center justify-center font-serif text-base font-black shadow-sm">
                    ℝ
                  </span>
                  <div>
                    <span className="text-[10.5px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
                      {isFr
                        ? "RÉPARTITION PÉRIODIQUE ANNUELLE & CALENDRIER DES ÉVALUATIONS CERTIFICATIVES"
                        : "التوزيع الدوري السنوي والمحطات التقويمية والإشهادية (المقرر الوزاري 2026-2027)"}
                    </span>
                    <h3 className="font-black text-sm md:text-base text-white">
                      {isFr ? track.labelFr : track.labelAr}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="bg-slate-800 text-cyan-300 border border-slate-700 px-3 py-1 rounded-lg font-bold">
                    ⏱ {weeklyHours}
                  </span>
                  <span className="bg-slate-800 text-amber-300 border border-slate-700 px-3 py-1 rounded-lg font-bold">
                    ⚖️ {officialCoeff}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs text-slate-300">
                <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/80">
                  <span className="block text-[10px] text-slate-400 font-mono">
                    {isFr ? "CADRE RÉFÉRENTIEL" : "المرجعية البيداغوجية"}
                  </span>
                  <span className="font-bold text-white">
                    {isMission ? "Programmes BOEN & AEFE" : "التوجيهات التربوية 2007 & الأطر المرجعية"}
                  </span>
                </div>
                <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/80">
                  <span className="block text-[10px] text-slate-400 font-mono">
                    {isFr ? "VOLUME HORAIRE TOTAL" : "الحصيص الساعي الإجمالي"}
                  </span>
                  <span className="font-bold text-cyan-300 font-mono">
                    {allLessons.reduce((acc: any, l: any) => {
                      const m = l.hours.match(/(\d+)/);
                      return acc + (m ? parseInt(m[1], 10) : 10);
                    }, 0)}{" "}
                    {isFr ? "heures / an" : "ساعة / سنة"}
                  </span>
                </div>
                <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/80">
                  <span className="block text-[10px] text-slate-400 font-mono">
                    {isFr ? "UNITÉS DU PROGRAMME" : "الوحدات الدراسية"}
                  </span>
                  <span className="font-bold text-white">
                    {allLessons.length} {isFr ? "chapitres majeurs" : "دروس مقررة"}
                  </span>
                </div>
                <div className="bg-slate-800/70 p-2.5 rounded-xl border border-slate-700/80">
                  <span className="block text-[10px] text-slate-400 font-mono">
                    {isFr ? "CONTRÔLE CONTINU (NOTE 142-08)" : "المراقبة المستمرة (مذكرة 142-08)"}
                  </span>
                  <span className="font-bold text-emerald-300">
                    {track.dsCount * 2}{" "}
                    {isFr
                      ? `devoirs surveillés (${track.dsCount}/semestre · ${track.durationFr})`
                      : `فروض محروسة رسمية (${track.dsCount}/دورة · ${track.durationAr})`}
                  </span>
                </div>
              </div>
            </div>

            {/* جدول محطات المراقبة المستمرة والامتحانات الإشهادية الرسمية */}
            <div className="avoid-break bg-white border border-slate-300 rounded-2xl p-4 md:p-5 space-y-3 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <span className="bg-slate-900 text-amber-300 font-mono text-[11px] px-2.5 py-0.5 rounded font-black">
                    {isFr ? "CALENDRIER MINISTÉRIEL" : "البرمجة الزمنية للمحطات التقويمية والإشهادية"}
                  </span>
                  <h4 className="font-black text-xs md:text-sm text-slate-950">
                    {isFr
                      ? "Jalons du Contrôle Continu & Examens Certificatifs (Session 2026-2027)"
                      : "محطات الفروض المحروسة والامتحانات الإشهادية والمداولات (المقرر الوزاري 2026-2027)"}
                  </h4>
                </div>
                <span className="text-[10.5px] font-mono text-slate-600 font-bold bg-slate-100 px-2.5 py-0.5 rounded border border-slate-200">
                  {isMission ? "BOEN · LSL / Pronote (AEFE)" : `Note 142-08 (${track.dsCount} DS/Sem) · MASSAR`}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-300 text-[11px] bg-white">
                  <thead>
                    <tr className="bg-slate-100 text-slate-950 font-extrabold">
                      <th className="border border-slate-300 p-2 text-center w-20">
                        {isFr ? "Période" : "الفترة"}
                      </th>
                      <th className="border border-slate-300 p-2 text-start">
                        {isFr ? "Événement / Échéance Pédagogique" : "المحطة التربوية والتقويمية"}
                      </th>
                      <th className="border border-slate-300 p-2 text-center w-36">
                        {isFr ? "Semaine / Date indicative" : "الأسبوع / التاريخ التقديري"}
                      </th>
                      <th className="border border-slate-300 p-2 text-start">
                        {isFr ? "Dispositif didactique & Modalités" : "الإجراءات الديداكتيكية والتنظيمية"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-200 bg-indigo-50/30">
                      <td className="border border-slate-300 p-2 text-center font-mono font-bold text-indigo-950">
                        S1
                      </td>
                      <td className="border border-slate-300 p-2 font-bold text-slate-900">
                        {isFr ? "Évaluation Diagnostique & Soutien Prérequis" : "التقويم التشخيصي وعدة الدعم الاستدراكي للتعثرات"}
                      </td>
                      <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                        {isFr ? "Semaines 1-3 (Septembre)" : "الأسابيع 1 إلى 3 (شتنبر)"}
                      </td>
                      <td className="border border-slate-300 p-2 text-slate-700">
                        {isFr
                          ? "Passation du test diagnostique, analyse des bilans et remédiation ciblée"
                          : "تمرير الرائز التشخيصي، تفريغ النتائج في شبكة القسم، وإرساء حصص الدعم الوقائي"}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200">
                      <td className="border border-slate-300 p-2 text-center font-mono font-bold text-indigo-950">
                        S1
                      </td>
                      <td className="border border-slate-300 p-2 font-bold text-slate-900">
                        {isFr ? `Devoir Surveillé N° 1 (DS 1 — ${track.durationFr})` : `الفرض المحروس رقم 1 (الدورة الأولى — ${track.durationAr})`}
                      </td>
                      <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                        {isFr ? "Semaine 8-9 (Novembre)" : "الأسبوع 8-9 (نونبر)"}
                      </td>
                      <td className="border border-slate-300 p-2 text-slate-700">
                        {isFr
                          ? "Évaluation sommative Note 142-08 + Semaine de correction et de remédiation"
                          : "تقويم إجمالي للمكتسبات وفق المذكرة 142-08 يليه أسبوع تصحيح الفرض والدعم الفوري"}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200">
                      <td className="border border-slate-300 p-2 text-center font-mono font-bold text-indigo-950">
                        S1
                      </td>
                      <td className="border border-slate-300 p-2 font-bold text-slate-900">
                        {isFr ? `Devoir Surveillé N° 2 (DS 2 — ${track.durationFr})` : `الفرض المحروس رقم 2 (الدورة الأولى — ${track.durationAr})`}
                      </td>
                      <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                        {isFr ? "Semaine 13-14 (Décembre)" : "الأسبوع 13-14 (دجنبر)"}
                      </td>
                      <td className="border border-slate-300 p-2 text-slate-700">
                        {isFr
                          ? "Évaluation formative et sommative sur les chapitres d'approfondissement"
                          : "تقويم تكويني وإجمالي على دروس التحليل والجبر المتداخلة مع رصد التطور الفردي"}
                      </td>
                    </tr>
                    {track.dsCount >= 3 && (
                      <tr className="border-b border-slate-200 bg-slate-50/60">
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold text-indigo-950">
                          S1
                        </td>
                        <td className="border border-slate-300 p-2 font-bold text-slate-900">
                          {isFr
                            ? `Devoir Surveillé N° 3 (DS 3)${track.dsCount === 3 ? " & Bilan S1" : ""}`
                            : `الفرض المحروس رقم 3${track.dsCount === 3 ? " ومسك نقط الدورة 1 في مسار" : " (الدورة الأولى)"}`}
                        </td>
                        <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                          {isFr ? "Semaine 16-17 (Janvier)" : "الأسبوع 16-17 (يناير)"}
                        </td>
                        <td className="border border-slate-300 p-2 text-slate-700">
                          {isFr
                            ? "Synthèse semestrielle et vérification des attendus du cadre de référence"
                            : "تقويم توليفي لدروس الدورة الأولى وضبط مؤشرات التمكن"}
                        </td>
                      </tr>
                    )}
                    {track.dsCount >= 4 && (
                      <tr className="border-b border-slate-200 bg-indigo-50/40">
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold text-indigo-950">
                          S1
                        </td>
                        <td className="border border-slate-300 p-2 font-bold text-slate-900">
                          {isFr ? "Devoir Surveillé N° 4 (DS 4 — Spécial Sciences Math) & Bilan S1" : "الفرض المحروس رقم 4 (خاص بمسلك العلوم الرياضية) ومسك نقط الدورة 1"}
                        </td>
                        <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                          {isFr ? "Semaine 18 (Fin Janvier)" : "الأسبوع 18 (أواخر يناير)"}
                        </td>
                        <td className="border border-slate-300 p-2 text-slate-700">
                          {isFr
                            ? "4e DS officiel Note 142-08 (Arithmétique / Structures / Analyse) et saisie MASSAR"
                            : "الفرض الرابع الرسمي وفق المذكرة 142-08 للعلوم الرياضية واحتساب معدل الدورة 1"}
                        </td>
                      </tr>
                    )}
                    <tr className="border-b border-slate-200 bg-emerald-50/30">
                      <td className="border border-slate-300 p-2 text-center font-mono font-bold text-emerald-950">
                        S2
                      </td>
                      <td className="border border-slate-300 p-2 font-bold text-slate-900">
                        {isFr ? `Reprise des Apprentissages & Devoir Surveillé N° 1 (S2 — ${track.durationFr})` : `انطلاق الدورة 2 والفرض المحروس رقم 1 (${track.durationAr})`}
                      </td>
                      <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                        {isFr ? "Semaine 24-25 (Mars)" : "الأسبوع 24-25 (مارس)"}
                      </td>
                      <td className="border border-slate-300 p-2 text-slate-700">
                        {isFr
                          ? "Évaluation sur les nouvelles unités (Intégrales, Complexes, Géométrie)"
                          : "تقويم الوحدات الجديدة (التكامل، الأعداد العقدية، الفضاء، الاحتمالات)"}
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200">
                      <td className="border border-slate-300 p-2 text-center font-mono font-bold text-emerald-950">
                        S2
                      </td>
                      <td className="border border-slate-300 p-2 font-bold text-slate-900">
                        {isFr ? `Devoir Surveillé N° 2 (S2 — ${track.durationFr})` : `الفرض المحروس رقم 2 (الدورة الثانية — ${track.durationAr})`}
                      </td>
                      <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                        {isFr ? "Semaine 28-29 (Avril)" : "الأسبوع 28-29 (أبريل)"}
                      </td>
                      <td className="border border-slate-300 p-2 text-slate-700">
                        {isFr
                          ? "Contrôle continu de synthèse et consolidation des compétences du Bac"
                          : "تثبيت الكفايات الأساسية المستهدفة في الامتحان الوطني / الجهوي الموحد"}
                      </td>
                    </tr>
                    {track.dsCount >= 3 && (
                      <tr className="border-b border-slate-200 bg-amber-50/40">
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold text-amber-950">
                          S2
                        </td>
                        <td className="border border-slate-300 p-2 font-bold text-slate-900">
                          {isFr ? "Devoir Surveillé N° 3 / Examen Blanc (Bac Blanc)" : "الفرض المحروس رقم 3 / الامتحان التجريبي الموحد (Bac Blanc)"}
                        </td>
                        <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                          {isFr ? "Semaine 32-33 (Mai)" : "الأسبوع 32-33 (ماي)"}
                        </td>
                        <td className="border border-slate-300 p-2 text-slate-700">
                          {isFr
                            ? "Simulation en conditions réelles d'examen (Sujet national complet sur 20 pts)"
                            : "محاكاة واقعية لشروط الامتحان الوطني/الجهوي بموضوع توليفي شامل وتدبير الزمن"}
                        </td>
                      </tr>
                    )}
                    {track.dsCount >= 4 && (
                      <tr className="border-b border-slate-200 bg-emerald-50/50">
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold text-emerald-950">
                          S2
                        </td>
                        <td className="border border-slate-300 p-2 font-bold text-slate-900">
                          {isFr ? "Devoir Surveillé N° 4 (S2 — Synthèse Finale SM)" : "الفرض المحروس رقم 4 (الدورة الثانية — توليف شامل علوم رياضية)"}
                        </td>
                        <td className="border border-slate-300 p-2 text-center font-mono text-slate-700">
                          {isFr ? "Semaine 34 (Fin Mai)" : "الأسبوع 34 (أواخر ماي)"}
                        </td>
                        <td className="border border-slate-300 p-2 text-slate-700">
                          {isFr
                            ? "Dernier DS de synthèse (Structures algébriques, Probabilités & Analyse)"
                            : "الفرض الرابع للدورة الثانية (البنيات الجبرية والاحتمالات والتحليل) قبل الوطني"}
                        </td>
                      </tr>
                    )}
                    <tr className="bg-rose-50/40 font-bold">
                      <td className="border border-slate-300 p-2 text-center font-mono font-extrabold text-rose-950">
                        CERTIF
                      </td>
                      <td className="border border-slate-300 p-2 text-rose-950">
                        {isMission
                          ? track.code.startsWith("TERM_")
                            ? "🎓 Épreuves Finales de Spécialité du Baccalauréat & Grand Oral (AEFE)"
                            : track.code.startsWith("1ERE_")
                            ? "🎓 Épreuves Anticipées du Baccalauréat & Validation Annuelle LSL"
                            : "🎓 Conseil de Classe du 3e Trimestre & Passage en 1ère Générale"
                          : isFr
                          ? is2Bac
                            ? "🎓 Examen National du Baccalauréat (Session Normale)"
                            : is1Bac
                            ? "🎓 Examen Régional Unifié de la 1ère Année du Bac"
                            : "🎓 Conseils de Classe & Orientation vers le Cycle Baccalauréat"
                          : is2Bac
                          ? "🎓 الامتحان الوطني الموحد لنيل شهادة البكالوريا (الدورة العادية)"
                          : is1Bac
                          ? "🎓 الامتحان الجهوي الموحد للسنة الأولى من سلك البكالوريا"
                          : "🎓 مجالس الأقسام والتوجيه التربوي نحو مسالك السنة الأولى بكالوريا"}
                      </td>
                      <td className="border border-slate-300 p-2 text-center font-mono text-rose-950">
                        {isFr ? "Semaine 36 (Juin)" : "الأسبوع 36 (أوائل يونيو)"}
                      </td>
                      <td className="border border-slate-300 p-2 text-slate-800">
                        {isMission
                          ? "Épreuves terminales / Bilans LSL (Livret Scolaire du Lycée) et jurys académiques AEFE"
                          : isFr
                          ? "Épreuve certificative officielle suivie des délibérations et session de rattrapage (Juillet)"
                          : "الاستحقاق الإشهادي الرسمي يليه إعلان النتائج والدورة الاستدراكية (يوليوز)"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* تفصيل وحدات ومقرر الدورة الأولى (Semestre 1) */}
            <div data-sync-section="EXERCISES" className="space-y-3 avoid-break">
              <div className="flex items-center justify-between border-b border-slate-300 pb-1.5">
                <h4 className="font-black text-sm text-indigo-950 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-indigo-900 text-white flex items-center justify-center font-mono text-xs">
                    S1
                  </span>
                  <span>{isFr ? "Programme Détaillé du Premier Semestre (S1)" : "التوزيع البيداغوجي المفصل للدورة الأولى (S1)"}</span>
                </h4>
                <span className="font-mono text-xs text-indigo-900 font-bold">
                  {s1Lessons.length} {isFr ? "chapitres" : "دروس"}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-300 text-xs bg-white">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900 font-bold">
                      <th className="border border-slate-300 p-2 text-center w-12">N°</th>
                      <th className="border border-slate-300 p-2 text-start min-w-[180px]">
                        {isFr ? "Chapitre / Unité d'apprentissage" : "عنوان الدرس / الوحدة الدراسية"}
                      </th>
                      <th className="border border-slate-300 p-2 text-center w-24">
                        {isFr ? "Horaire" : "الغلاف الساعي"}
                      </th>
                      <th className="border border-slate-300 p-2 text-start">
                        {isFr ? "Capacités attendues & Compétences majeures" : "القدرات الأساسية والمهام الديداكتيكية المنتظرة"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {s1Lessons.map((lesson: any, idx: number) => (
                      <tr key={idx} className="border-b border-slate-200">
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold text-slate-700">
                          {idx + 1}
                        </td>
                        <td className="border border-slate-300 p-2 font-bold text-slate-900">
                          {isFr ? lesson.lessonFr : `${lesson.lessonAr} / ${lesson.lessonFr}`}
                        </td>
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold tabular-nums text-indigo-950">
                          {lesson.hours}
                        </td>
                        <td className="border border-slate-300 p-2 text-slate-700 leading-relaxed text-[11px]">
                          {(isFr ? lesson.capacitiesFr : lesson.capacitiesAr).join(" · ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* تفصيل وحدات ومقرر الدورة الثانية (Semestre 2) */}
            <div className="space-y-3 avoid-break">
              <div className="flex items-center justify-between border-b border-slate-300 pb-1.5">
                <h4 className="font-black text-sm text-emerald-950 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-emerald-800 text-white flex items-center justify-center font-mono text-xs">
                    S2
                  </span>
                  <span>{isFr ? "Programme Détaillé du Deuxième Semestre (S2)" : "التوزيع البيداغوجي المفصل للدورة الثانية (S2)"}</span>
                </h4>
                <span className="font-mono text-xs text-emerald-900 font-bold">
                  {s2Lessons.length} {isFr ? "chapitres" : "دروس"}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-300 text-xs bg-white">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900 font-bold">
                      <th className="border border-slate-300 p-2 text-center w-12">N°</th>
                      <th className="border border-slate-300 p-2 text-start min-w-[180px]">
                        {isFr ? "Chapitre / Unité d'apprentissage" : "عنوان الدرس / الوحدة الدراسية"}
                      </th>
                      <th className="border border-slate-300 p-2 text-center w-24">
                        {isFr ? "Horaire" : "الغلاف الساعي"}
                      </th>
                      <th className="border border-slate-300 p-2 text-start">
                        {isFr ? "Capacités attendues & Compétences majeures" : "القدرات الأساسية والمهام الديداكتيكية المنتظرة"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {s2Lessons.map((lesson: any, idx: number) => (
                      <tr key={idx} className="border-b border-slate-200">
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold text-slate-700">
                          {idx + 1}
                        </td>
                        <td className="border border-slate-300 p-2 font-bold text-slate-900">
                          {isFr ? lesson.lessonFr : `${lesson.lessonAr} / ${lesson.lessonFr}`}
                        </td>
                        <td className="border border-slate-300 p-2 text-center font-mono font-bold tabular-nums text-emerald-950">
                          {lesson.hours}
                        </td>
                        <td className="border border-slate-300 p-2 text-slate-700 leading-relaxed text-[11px]">
                          {(isFr ? lesson.capacitiesFr : lesson.capacitiesAr).join(" · ")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* توقيعات الاعتماد والمصادقة الإدارية والتفتيشية */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 text-xs avoid-break">
              <div className="border border-slate-300 rounded-xl p-3 h-24 bg-white">
                <div className="font-extrabold text-slate-900">
                  {isFr ? "Signature du Professeur :" : "توقيع الأستاذ(ة) المنسق:"}
                </div>
                <div className="text-[10px] text-slate-500 pt-1 font-mono">{prof}</div>
              </div>
              <div className="border border-slate-300 rounded-xl p-3 h-24 bg-white">
                <div className="font-extrabold text-slate-900">
                  {isFr ? "Visa du Chef d'Établissement :" : "تأشيرة السيد رئيس المؤسسة (المدير):"}
                </div>
                <div className="text-[10px] text-slate-500 pt-1 font-mono">{school}</div>
              </div>
              <div className="border border-slate-300 rounded-xl p-3 h-24 bg-white">
                <div className="font-extrabold text-slate-900">
                  {isFr ? "Visa de l'Inspecteur Pédagogique :" : "تأشيرة وملاحظات السيد(ة) المفتش(ة) التربوي(ة):"}
                </div>
                <div className="text-[10px] text-slate-400 italic pt-1">
                  {isFr ? "Approuvé et visé le ...................." : "تمت المعاينة والمصادقة بتاريخ ................"}
                </div>
              </div>
            </div>
          </div>
        );
      })()}
      </div>
    );
  }
);

SummaryPreviewSheet.displayName = "SummaryPreviewSheet";

export default SummaryPreviewSheet;
