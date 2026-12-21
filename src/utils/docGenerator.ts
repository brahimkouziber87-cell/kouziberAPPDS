import {
  BilingualLayout,
  computeExactExerciseEffectiveWeights,
  DMSubType,
  DocLanguage,
  DSQuestionDensity,
  ExamModel,
  ExportFormat,
  generateMoroccanQCMExercise,
  generateMoroccanSynthesisProblem,
  GeoGebraResource,
  getAutoGeoGebraResourceForLesson,
  getQuestionBaremesAndLevels,
  getSerieAndDMExercises,
  getVariantQuestions,
  HeaderStyle,
  LessonItem,
  ModuleType,
  MoroccanDSStructureMode,
  QCMGeneratorConfig,
  resolveLessonHeaderIcon,
  SemesterType,
  SolutionDisplayMode,
  TrackData,
} from "../data/curriculum";
import {
  generateExerciseCorrection,
  generateSerieBlockCorrection,
} from "./correctionGenerator";
import {
  generateCustomCountSerieExercises,
  MoroccanDMType,
} from "./seriesGenerator";
import {
  StudentGridStyle,
  analyzeFullAnswerWorkspaceRequirement,
  buildCustomTcolorboxLatexPreamble,
  DEFAULT_TCOLORBOX_CONFIG,
  LATEX_PACKAGE_OPTIONS,
  LatexPackageTheme,
  TcolorboxCustomConfig,
} from "./latexPackagesAndMath";
import { generateFullMoroccanPedagogicalFiche } from "./ficheGenerator";
import { generateMoroccanDiagnosticPaper } from "./diagnosticGenerator";
import {
  build2DSpecificationMatrix,
  generate2DSpecMatrixLatex,
  getTypicalErrorsForLessons,
} from "./advancedPedagogicalTools";
import { PythonAlgorithmPreset } from "../data/pythonAlgorithms";
import { sanitizeAndValidateQuestionsList } from "./mathjsValidator";
import { AppliedTitleCalligraphyConfig } from "../components/ArabicCalligraphySimulator";
import {
  PrintLayoutTemplateId,
  getPrintLayoutTemplate,
  SmartPageBreakConfig,
  DEFAULT_SMART_PAGE_BREAK_CONFIG,
  computeOptimizedPageBreakPlan,
  generateSmartPageBreakLatexCommands,
} from "./printLayoutTemplates";
import {
  ExerciseSolutionQrMap,
  buildExerciseSolutionUrl,
} from "./exerciseSolutionQrEngine";
import {
  buildHomeworkSolutionLink,
  generateHomeworkAssignmentVerificationCode,
} from "./qrCodeHelper";
import {
  decomposeQuestionIntoSubQuestions,
  stripLeadingQuestionIndex,
  SubQuestionDecompositionMode,
} from "./dsSupervisedExamEnhancements";
import {
  buildKouziberAuthenticLatexPreamble,
  buildKouziberBoxoneCartoucheLatex,
  buildStudentCoordinateGridLatex,
  extractParallelMathSubItems,
  formatKouziberCommaPoints,
  highlightBoxedFunctionInText,
  isKouziberAuthenticTemplate,
} from "./kouziberAuthenticExamEngine";
import {
  detectNeedsStudentCoordinateGrid,
  normalizeKouziberDsText,
  structureExerciseForKouziberPresentation,
} from "./kouziberDsFormulationEngine";
import {
  buildKouziberCoursAndSeriesLatex,
  isKouziberCoursSeriesTemplate,
} from "./kouziberCoursAndSeriesEngine";
import { resolveAuthenticCourseAndSeriesChapter } from "../data/kouziberAuthenticCoursSeriesBank";
import {
  buildKouziberLettresWorkbookLatex,
  isKouziberLettresWorkbookTemplate,
} from "./kouziberLettresWorkbookEngine";
import { resolveLettresWorkbookChapter } from "../data/kouziberLettresWorkbookBank";

export interface GeneratorParams {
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
  exportFormat: ExportFormat;
  activeModule: ModuleType;
  n1: number;
  n2: number;
  n3: number;
  fillBlanks: boolean;
  includeTICE: boolean;
  selectedLessonIdx: number;
  diagDuration: string;
  diagType?: string;
  customTopicNote?: string;
  system?: "MAROC_NATIONAL" | "MISSION_FRANCAISE";
  calculatorAllowed?: boolean;
  includeCompetencies?: boolean;
  customLessons?: LessonItem[];
  dmSubType?: DMSubType;
  dmNumber?: string;
  dmDueDate?: string;
  includeHints?: boolean;
  includeTeacherLogo?: boolean;
  customDocTitle?: string;
  customDocSubtitle?: string;
  customHeaderNote?: string;
  customExerciseTitles?: Record<number, string>;
  includeDetailedSolutions?: boolean;
  solutionDisplayMode?: SolutionDisplayMode;
  showQuestionBareme?: boolean;
  includeSelfEvalGrid?: boolean;
  geoGebraResourcesMap?: Record<string, GeoGebraResource>;
  autoAttachGeoGebra?: boolean;
  serieExerciseCount?: number;
  dsStructureMode?: MoroccanDSStructureMode;
  dsQuestionDensity?: DSQuestionDensity;
  includeMoroccanExamDirectives?: boolean;
  includeGradingScaleTable?: boolean;
  include2DSpecMatrix?: boolean;
  includeAnswerWorkspace?: boolean;
  studentGridStyle?: StudentGridStyle;
  seyesSpacingPreset?: "FR_STANDARD_8MM" | "BILINGUAL_10MM" | "ARABIC_COMFORT_12MM" | "COMPACT_EXAM_6_4MM";
  moroccanDMType?: MoroccanDMType;
  includeLessonMemo?: boolean;
  includeDMContract?: boolean;
  latexPackageTheme?: LatexPackageTheme;
  tcolorboxConfig?: TcolorboxCustomConfig;
  qcmConfig?: QCMGeneratorConfig;
  includeInteractiveQrFooter?: boolean;
  interactiveExamUrl?: string;
  attachedPythonAlgorithms?: PythonAlgorithmPreset[];
  appliedTitleCalligraphy?: AppliedTitleCalligraphyConfig;
  includeCommonErrorsInSolutions?: boolean;
  pageMarginsMm?: {
    topMm: number;
    bottomMm: number;
    xMm: number;
  } | null;
  variationSeed?: number;
  printLayoutTemplateId?: PrintLayoutTemplateId;
  exerciseSolutionQrs?: ExerciseSolutionQrMap;
  smartPageBreakConfig?: SmartPageBreakConfig;
  subQuestionDecompositionMode?: SubQuestionDecompositionMode;
}

function formatQuarterPoints(pts: number): string {
  const rounded = Math.round(pts * 4) / 4;
  return rounded
    .toFixed(2)
    .replace(/\.00$/, ".0")
    .replace(/(\.\d)0$/, "$1");
}

/**
 * يحول الرموز الرياضية اليونيكود (ℝ, ℕ, √, ≤, ≥, ≠, ∞, π, Δ, i⃗, ², ³...) إلى أوامر LaTeX قياسية
 * حتى يتم تجميع ملفات .tex مباشرة في Overleaf (pdflatex / xelatex) بدون أخطاء.
 */
// رموز يونيكود داخل عبارة رياضية مُحاطة بـ $...$ (أوامر بدون علامات دولار)
const INLINE_MATH_UNICODE: Array<[RegExp, string]> = [
  [/([A-Za-z]{2})\u20d7/g, "\\overrightarrow{$1}"],
  [/([a-zA-Z])\u20d7/g, "\\vec{$1}"],
  [/√\(([^)]+)\)/g, "\\sqrt{$1}"],
  [/√([0-9a-zA-Z]+)/g, "\\sqrt{$1}"],
  [/ℝ/g, "\\mathbb{R}"], [/ℕ/g, "\\mathbb{N}"], [/ℤ/g, "\\mathbb{Z}"], [/ℂ/g, "\\mathbb{C}"], [/ℚ/g, "\\mathbb{Q}"],
  [/≤/g, "\\le "], [/≥/g, "\\ge "], [/≠/g, "\\neq "], [/≈/g, "\\approx "], [/∞/g, "\\infty "],
  [/∈/g, "\\in "], [/→/g, "\\to "], [/↦/g, "\\mapsto "], [/±/g, "\\pm "], [/×/g, "\\times "],
  [/π/g, "\\pi "], [/Δ/g, "\\Delta "], [/α/g, "\\alpha "], [/β/g, "\\beta "], [/θ/g, "\\theta "], [/λ/g, "\\lambda "],
  [/∀/g, "\\forall "], [/∃/g, "\\exists "], [/∉/g, "\\notin "], [/⊂/g, "\\subset "], [/∪/g, "\\cup "], [/∩/g, "\\cap "],
  [/⇒/g, "\\Rightarrow "], [/⇔/g, "\\Leftrightarrow "], [/÷/g, "\\div "], [/Ω/g, "\\Omega "], [/Γ/g, "\\Gamma "],
  [/∫/g, "\\int"], [/∑/g, "\\sum"], [/∏/g, "\\prod"], [/≡/g, "\\equiv "],
  [/⁻¹/g, "^{-1}"], [/²/g, "^2"], [/³/g, "^3"], [/⁴/g, "^4"],
  [/(?<![\\A-Za-z])(lim|sup|inf|max|min)(?=_)/g, "\\$1"],
];

/** يلف كلمة واحدة تحتوي _ أو ^ خارج الوضع الرياضي بـ $...$ (مثل u_{n+1} أو (C_{f⁻¹}) أو lim_{x→0^+}) */
function wrapStrayMathToken(token: string): string {
  if (!/(?<!\\)[_^]/.test(token)) return token;
  if (/\\[A-Za-z]/.test(token)) return token; // أمر LaTeX صريح: لا نتدخل
  const lead = (token.match(/^[\u0600-\u06FF«"'“]+/) || [""])[0];
  let rest = token.slice(lead.length);
  // علامات الترقيم والنص العربي و\\ (سطر جديد) في آخر الكلمة تبقى خارج $...$
  let trail = (rest.match(/(?:[؀-ۿ.,;:،؛!?»"'”]|\\)+$/) || [""])[0];
  let core = rest.slice(0, rest.length - trail.length);
  const count = (str: string, ch: string) => str.split(ch).length - 1;
  while (core.endsWith(")") && count(core, "(") < count(core, ")")) {
    core = core.slice(0, -1);
    trail = ")" + trail;
  }
  let leadParen = "";
  while (core.startsWith("(") && count(core, "(") > count(core, ")")) {
    core = core.slice(1);
    leadParen += "(";
  }
  if (!core || count(core, "{") !== count(core, "}") || count(core, "(") !== count(core, ")") || !/[_^]/.test(core) || /[\u0600-\u06FF]/.test(core)) return token;
  for (const [re, rep] of INLINE_MATH_UNICODE) core = core.replace(re, rep);
  return lead + leadParen + "$" + core.trim() + "$" + trail;
}

// التعليقات اللاحقة الوحيدة في المتن هي مؤشرات المزامنة؛ كل % أخرى نص يُهرّب في sanitizeLatexDocumentBody
const TRAILING_MARKER_COMMENT = /\s*%\s*\[(?:SYNC_SECTION|SMART_PAGE_BREAK)/;

const STRAY_MATH_SKIP_ENVS = "equation\\*?|align\\*?|gather\\*?|multline\\*?|displaymath|tikzpicture|axis|verbatim|lstlisting|minted";

/**
 * يحمي متن الوثيقة من العبارات الرياضية المكتوبة خارج $...$ في نصوص بنك التمارين:
 * أي «كلمة» تحتوي _ أو ^ خارج الوضع الرياضي تُلف بـ $...$ (وإلا توقف تجميع LaTeX بخطأ Missing $ inserted).
 */
export function wrapStrayInlineMath(body: string): string {
  const begin = new RegExp("\\\\begin\\{(" + STRAY_MATH_SKIP_ENVS + ")\\}");
  const end = new RegExp("\\\\end\\{(" + STRAY_MATH_SKIP_ENVS + ")\\}");
  let skipDepth = 0;
  return body
    .split("\n")
    .map((line) => {
      if (/^\s*%/.test(line)) return line;
      const opens = begin.test(line);
      const closes = end.test(line);
      if (opens && !closes) skipDepth++;
      if (skipDepth > 0) {
        if (closes && !opens) skipDepth = Math.max(0, skipDepth - 1);
        return line;
      }
      if (opens || /\\\[|\$\$/.test(line) || !/[_^]/.test(line)) return line;
      // فصل التعليق اللاحق (مثل % [SMART_PAGE_BREAK ...])
      const commentAt = line.search(TRAILING_MARKER_COMMENT); // % الخام (مثل 5%) يُهرّب لاحقاً: ليس تعليقاً
      const main = commentAt >= 0 ? line.slice(0, commentAt) : line;
      const comment = commentAt >= 0 ? line.slice(commentAt) : "";
      const parts = main.split(/(?<!\\)\$/);
      if ((parts.length - 1) % 2 !== 0) return line;
      const fixed = parts
        // تقطيع يحترم الأقواس المعقوفة: lim_{x → 0} كلمة واحدة رغم المسافات
        .map((p, i) =>
          i % 2 === 1
            ? p
            : (p.match(/\s+|(?:\{[^{}]*\}|[^\s{}]|[{}])+/g) || []).map((tok) => (/^\s+$/.test(tok) ? tok : wrapStrayMathToken(tok))).join("")
        )
        .join("$");
      return fixed + comment;
    })
    .join("\n");
}


/** يحوّل رموز يونيكود داخل عبارة رياضية (بدون علامات دولار) */
const MATH_UNICODE_PRESENT = /[⃗≡√ℝℕℤℂℚ≤≥≠≈∞∀∃∈∉⊂∪∩⇒⇔↦→±×÷πΔΩΓαβθλ∫∑∏⁻¹²³⁴]|(?<![\\A-Za-z])(?:lim|sup|inf|max|min)_/;

function toInlineMathUnicode(input: string): string {
  if (!MATH_UNICODE_PRESENT.test(input)) return input;
  let out = input;
  for (const [re, rep] of INLINE_MATH_UNICODE) out = out.replace(re, rep);
  return out;
}

const SEG_MATH_ENVS = "equation\\*?|align\\*?|alignat\\*?|gather\\*?|multline\\*?|displaymath|eqnarray\\*?";
const SEG_VERB_ENVS = "verbatim|lstlisting|minted";
const SEG_ALIGN_ENVS =
  "tabular\\*?|tabularx|longtable|array|align\\*?|alignat\\*?|eqnarray\\*?|matrix|pmatrix|bmatrix|vmatrix|Bmatrix|cases|split|aligned|alignedat|tikzpicture|tikzcd|tabu";

const COUNT_ENV_CACHE = new Map<string, RegExp>();
function countEnv(line: string, kind: "begin" | "end", envs: string): number {
  if (!line.includes("\\" + kind + "{")) return 0;
  const key = kind + "|" + envs;
  let re = COUNT_ENV_CACHE.get(key);
  if (!re) {
    re = new RegExp("\\\\" + kind + "\\{(?:" + envs + ")\\}", "g");
    COUNT_ENV_CACHE.set(key, re);
  }
  return (line.match(re) || []).length;
}

/** يهرّب & في نص يُدرج داخل جدول أو ترويسة LaTeX (مثل «Stats & Probas») */
const latexAmp = (text: string): string => String(text ?? "").replace(/(?<!\\)&/g, "\\&");

const TEXT_ARG_COMMANDS = new Set([
  "textbf", "textit", "emph", "underline", "textsc", "textsf", "texttt", "text", "mbox", "fbox",
  "section", "subsection", "subsubsection", "paragraph", "caption", "textarabic", "textfrench", "footnote",
]);

/** يهرّب & الواقعة داخل وسيط أمر نصي (مثل \textbf{Phase 1 : ... & ...}) خارج الوضع الرياضي */
function escapeAmpInTextArguments(line: string): string {
  if (!line.includes("&")) return line;
  const stack: boolean[] = [];
  let inMath = false;
  let out = "";
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const escaped = i > 0 && line[i - 1] === "\\";
    if (ch === "$" && !escaped) inMath = !inMath;
    else if (ch === "{" && !escaped) {
      const before = line.slice(0, i).match(/\\([A-Za-z]+)\*?(?:\[[^\]]*\])?$/);
      stack.push(!!before && TEXT_ARG_COMMANDS.has(before[1]));
    } else if (ch === "}" && !escaped) stack.pop();
    else if (ch === "&" && !escaped && !inMath && stack.some(Boolean)) {
      out += "\\&";
      continue;
    }
    out += ch;
  }
  return out;
}

/** يلف ما تبقى من أسس ومؤشرات خارج الوضع الرياضي: u_n ← $u_n$ ، ]_1^e ← ]$_1^e$ ، lim_{x → 0} ← $\lim_{x → 0}$ */
function wrapRemainingScripts(text: string): string {
  return text.replace(
    /(?<![\\$A-Za-z])(lim|[A-Za-z0-9])?((?:(?<!\\)[_^](?:\{[^{}$]*\}|[A-Za-z0-9+\-]+|[∞→]))+)/g,
    (_m: string, base: string | undefined, scripts: string) => {
      const inner = toInlineMathUnicode(scripts);
      if (base === "lim") return "$\\lim" + inner + "$";
      return "$" + (base || "") + inner + "$";
    }
  );
}

/**
 * تحويل رموز يونيكود في متن الوثيقة مع مراعاة السياق:
 * - داخل الوضع الرياضي ($...$ أو بيئات المعادلات): أوامر بدون علامات دولار (تفادي $\sqrt{x$^2$}$)،
 * - في النص: الأوامر مُحاطة بـ $...$، مع تهريب & الشاردة خارج الجداول والمحاذاة (تفادي Misplaced alignment tab).
 */
export function latexifyBodySegments(body: string, textConvert: (s: string) => string): string {
  let mathDepth = 0;
  let verbDepth = 0;
  let alignDepth = 0;
  let displayBracket = false;
  return body
    .split("\n")
    .map((line) => {
      if (/^\s*%/.test(line)) return line;
      const vOpen = countEnv(line, "begin", SEG_VERB_ENVS);
      const vClose = countEnv(line, "end", SEG_VERB_ENVS);
      if (verbDepth > 0 || vOpen > 0) {
        verbDepth = Math.max(0, verbDepth + vOpen - vClose);
        return line;
      }
      const mOpen = countEnv(line, "begin", SEG_MATH_ENVS);
      const mClose = countEnv(line, "end", SEG_MATH_ENVS);
      const aOpen = countEnv(line, "begin", SEG_ALIGN_ENVS);
      const aClose = countEnv(line, "end", SEG_ALIGN_ENVS);
      const bracketOpen = /(?<!\\)\\\[/.test(line);
      const bracketClose = /(?<!\\)\\\]/.test(line);
      const inMath = mathDepth > 0 || mOpen > 0 || displayBracket || bracketOpen;
      const inAlign = alignDepth > 0 || aOpen > 0;
      mathDepth = Math.max(0, mathDepth + mOpen - mClose);
      alignDepth = Math.max(0, alignDepth + aOpen - aClose);
      if (bracketOpen && !bracketClose) displayBracket = true;
      else if (bracketClose) displayBracket = false;

      const commentAt = line.search(TRAILING_MARKER_COMMENT); // % الخام (مثل 5%) يُهرّب لاحقاً: ليس تعليقاً
      const main = commentAt >= 0 ? line.slice(0, commentAt) : line;
      const comment = commentAt >= 0 ? line.slice(commentAt) : "";
      if (inMath) return toInlineMathUnicode(main) + comment;

      const escapeAmp = (t: string) => (inAlign ? t : t.replace(/(?<!\\)&/g, "\\&"));
      // داخل الجداول: & الواقعة داخل وسيط أمر نصي (\textbf{... & ...}) ليست فاصل أعمدة
      const mainSafe = inAlign ? escapeAmpInTextArguments(main) : main;
      const processText = (p: string): string => {
        // آخر خط دفاع: _ أو ^ متبقية في النص تُلف بـ $...$ ثم تُعالج الأجزاء من جديد
        const wrapped = /(?<!\\)[_^]/.test(p) && !/\\(?:url|href|includegraphics|label|ref|input|include)\{/.test(p) ? wrapRemainingScripts(p) : p;
        return wrapped
          .split(/(?<!\\)\$/)
          .map((q, k) => (k % 2 === 1 ? toInlineMathUnicode(q) : escapeAmp(MATH_UNICODE_PRESENT.test(q) ? textConvert(q) : q)))
          .join("$");
      };
      const parts = mainSafe.split(/(?<!\\)\$/);
      if ((parts.length - 1) % 2 !== 0) return escapeAmp(textConvert(mainSafe)) + comment;
      return (
        parts.map((p, i) => (i % 2 === 1 ? toInlineMathUnicode(p) : processText(p))).join("$").replace(/\$\$/g, "") + comment
      );
    })
    .join("\n");
}


export function sanitizeLatexDocumentBody(latexSource: string): string {
  if (!latexSource) return "";
  const verbatimBlocks: string[] = [];
  const withProtectedVerbatim = latexSource.replace(
    /\\begin\{verbatim\}[\s\S]*?\\end\{verbatim\}/g,
    (match) => {
      const idx = verbatimBlocks.length;
      verbatimBlocks.push(match);
      return `@@VERBATIM_BLOCK_${idx}@@`;
    }
  );
  // لفّ العبارات الرياضية الشاردة في المتن فقط (الترويسة لا تُمس)
  const bodyStartIdx = withProtectedVerbatim.indexOf("\\begin{document}");
  const withWrappedMath =
    bodyStartIdx >= 0
      ? withProtectedVerbatim.slice(0, bodyStartIdx) + wrapStrayInlineMath(withProtectedVerbatim.slice(bodyStartIdx))
      : wrapStrayInlineMath(withProtectedVerbatim);
  const convertTextUnicode = (input: string): string =>
    input
    .replace(/([A-Za-z]{2})\u20d7/g, "$\\overrightarrow{$1}$")
    .replace(/([a-zA-Z])\u20d7/g, "$\\vec{$1}$")
    .replace(/√\(([^)]+)\)/g, (_m: string, inner: string) => "$\\sqrt{" + toInlineMathUnicode(inner) + "}$")
    .replace(/√([0-9a-zA-Z]+)/g, "$\\sqrt{$1}$")
    .replace(/ℝ/g, "$\\mathbb{R}$")
    .replace(/ℕ/g, "$\\mathbb{N}$")
    .replace(/ℤ/g, "$\\mathbb{Z}$")
    .replace(/ℂ/g, "$\\mathbb{C}$")
    .replace(/ℚ/g, "$\\mathbb{Q}$")
    .replace(/≤/g, "$\\le$")
    .replace(/≥/g, "$\\ge$")
    .replace(/≠/g, "$\\neq$")
    .replace(/≈/g, "$\\approx$")
    .replace(/∞/g, "$\\infty$")
    .replace(/∀/g, "$\\forall$")
    .replace(/∃/g, "$\\exists$")
    .replace(/∈/g, "$\\in$")
    .replace(/∉/g, "$\\notin$")
    .replace(/⊂/g, "$\\subset$")
    .replace(/∪/g, "$\\cup$")
    .replace(/∩/g, "$\\cap$")
    .replace(/⇒/g, "$\\Rightarrow$")
    .replace(/⇔/g, "$\\Leftrightarrow$")
    .replace(/↦/g, "$\\mapsto$")
    .replace(/→/g, "$\\to$")
    .replace(/±/g, "$\\pm$")
    .replace(/×/g, "$\\times$")
    .replace(/÷/g, "$\\div$")
    .replace(/π/g, "$\\pi$")
    .replace(/Δ/g, "$\\Delta$")
    .replace(/Ω/g, "$\\Omega$")
    .replace(/Γ/g, "$\\Gamma$")
    .replace(/α/g, "$\\alpha$")
    .replace(/β/g, "$\\beta$")
    .replace(/θ/g, "$\\theta$")
    .replace(/λ/g, "$\\lambda$")
    .replace(/∫/g, "$\\int$")
    .replace(/∑/g, "$\\sum$")
    .replace(/∏/g, "$\\prod$")
    .replace(/⁻¹/g, "$^{-1}$")
    .replace(/²/g, "$^2$")
    .replace(/³/g, "$^3$")
    .replace(/⁴/g, "$^4$")
    // دمج علامات الدولار المتتالية الناتجة عن استبدال رمزين متجاورين
    .replace(/\$\$/g, "");

  const sanitizedUnicode =
    bodyStartIdx >= 0
      ? convertTextUnicode(withWrappedMath.slice(0, bodyStartIdx)) +
        latexifyBodySegments(withWrappedMath.slice(bodyStartIdx), convertTextUnicode)
      : latexifyBodySegments(withWrappedMath, convertTextUnicode);

  // حماية التعليقات الصريحة وتأمين الرمز % داخل متن الوثيقة حتى لا يعلق ما تبقى من السطر في LaTeX
  const docStartMarker = "\\begin{document}";
  const docStartIdx = sanitizedUnicode.indexOf(docStartMarker);
  const preamblePart = docStartIdx >= 0 ? sanitizedUnicode.slice(0, docStartIdx) : "";
  const bodyPart = docStartIdx >= 0 ? sanitizedUnicode.slice(docStartIdx) : sanitizedUnicode;

  const safeBody = bodyPart
    .split("\n")
    .map((line) => {
      if (/^\s*%/.test(line)) return line;
      const markerMatch = line.match(/(\s*%\s*\[(?:SYNC_SECTION|SMART_PAGE_BREAK)[^\n]*)$/);
      const mainPortion = markerMatch ? line.slice(0, line.length - markerMatch[1].length) : line;
      const trailingComment = markerMatch ? markerMatch[1] : "";
      return mainPortion.replace(/(?<!\\)%/g, "\\%") + trailingComment;
    })
    .join("\n");

  return (preamblePart + safeBody).replace(
    /@@VERBATIM_BLOCK_(\d+)@@/g,
    (_, idxStr) => verbatimBlocks[Number(idxStr)] || ""
  );
}

export function generateOfflineSourceCode(params: GeneratorParams): string {
  const {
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
    bilingualLayout = "QUESTION_BY_QUESTION",
    activeModule,
    n1,
    n2,
    n3,
    fillBlanks,
    includeTICE,
    selectedLessonIdx,
    diagDuration = "1h30",
    customLessons,
    dmSubType = "DEVOIR_MAISON",
    dmNumber = "N° 1",
    dmDueDate = "................",
    includeHints = true,
    includeTeacherLogo = true,
    customDocTitle = "",
    customDocSubtitle = "",
    customHeaderNote = "",
    customExerciseTitles = {},
    includeDetailedSolutions = false,
    showQuestionBareme = true,
    include2DSpecMatrix = true,
    includeAnswerWorkspace = false,
    studentGridStyle = "SEYES_FRENCH",
    seyesSpacingPreset = "BILINGUAL_10MM",
    geoGebraResourcesMap = {},
    autoAttachGeoGebra = true,
    serieExerciseCount = 6,
    dsStructureMode = "EXERCICES_ET_PROBLEME",
    dsQuestionDensity = "INTENSIVE",
    latexPackageTheme = "TCOLORBOX",
    tcolorboxConfig = DEFAULT_TCOLORBOX_CONFIG,
    qcmConfig,
    attachedPythonAlgorithms = [],
    pageMarginsMm = null,
    variationSeed = 0,
    printLayoutTemplateId = "STANDARD_ACADEMIC",
    exerciseSolutionQrs,
    smartPageBreakConfig = DEFAULT_SMART_PAGE_BREAK_CONFIG,
    subQuestionDecompositionMode = "NONE",
  } = params;

  const activeLayoutTpl = getPrintLayoutTemplate(printLayoutTemplateId);

  // تحديد هوامش الصفحة تلقائياً بناءً على نوع الوثيقة (فرض محروس: 16×15mm، سلسلة تمارين: 8×8mm، فرض منزلي: 12×12mm، رائز: 11×10mm، جذاذة: 10×9mm) أو التخصيص اليدوي
  const defaultMarginsMm =
    activeModule === "DS_142_08"
      ? { topMm: 16, bottomMm: 16, xMm: 15 }
      : activeModule === "DM_SERIE"
      ? dmSubType === "SERIE_TD"
        ? { topMm: 8, bottomMm: 8, xMm: 8 }
        : { topMm: 12, bottomMm: 12, xMm: 12 }
      : activeModule === "DIAGNOSTIC"
      ? { topMm: 11, bottomMm: 11, xMm: 10 }
      : { topMm: 10, bottomMm: 10, xMm: 9 };

  const activeMarginsMm = pageMarginsMm || defaultMarginsMm;
  const resolvedTopCm = (
    (smartPageBreakConfig?.marginTopMm ?? activeMarginsMm.topMm) / 10
  ).toFixed(2);
  const resolvedBottomCm = (
    (smartPageBreakConfig?.marginBottomMm ?? activeMarginsMm.bottomMm) / 10
  ).toFixed(2);
  const resolvedLeftCm = (
    (smartPageBreakConfig?.marginLeftMm ?? activeMarginsMm.xMm) / 10
  ).toFixed(2);
  const resolvedRightCm = (
    (smartPageBreakConfig?.marginRightMm ?? activeMarginsMm.xMm) / 10
  ).toFixed(2);

  const isMission =
    track.system === "MISSION_FRANCAISE" || params.system === "MISSION_FRANCAISE";
  const baseDsLessons: LessonItem[] =
    customLessons && customLessons.length > 0
      ? customLessons
      : track.semesters[sem][dsKey] || [];
  const allLessons: LessonItem[] = [
    ...Object.values(track.semesters.S1).flat(),
    ...Object.values(track.semesters.S2).flat(),
  ];
  const ficheLesson = allLessons[selectedLessonIdx] || allLessons[0];
  const isAr = docLang === "AR" && !isMission;
  const isPureFr = docLang === "FR" || isMission;
  const isDM = dmSubType === "DEVOIR_MAISON";
  const seyesDimLabel =
    seyesSpacingPreset === "FR_STANDARD_8MM"
      ? "8mm/2mm"
      : seyesSpacingPreset === "ARABIC_COMFORT_12MM"
      ? "12mm/3mm"
      : seyesSpacingPreset === "COMPACT_EXAM_6_4MM"
      ? "6.4mm/1.6mm"
      : "10mm/2.5mm";
  const gridStyleBadge =
    studentGridStyle === "SEYES_HD_PRO"
      ? `Seyès HD (${seyesDimLabel})`
      : studentGridStyle === "SEYES_FRENCH"
      ? `Seyès (${seyesDimLabel})`
      : studentGridStyle === "LINED_RULED"
      ? "Ligné"
      : studentGridStyle === "MILLIMETER_GRID"
      ? "Millimétré"
      : studentGridStyle === "DOTTED_BOX"
      ? "Pointé"
      : "Cadre";

  const modelsToRender: Array<"A" | "B"> =
    examModel === "BOTH" ? ["A", "B"] : [examModel];

  const modelArabicLabel = (m: "A" | "B") => (m === "A" ? "أ" : "ب");

  const hasQCMGlobal =
    activeModule === "DS_142_08" &&
    (dsStructureMode === "QCM_ET_EXERCICES" ||
      dsStructureMode === "COMPLETE_EXAM_MAROC");
  const hasSynthesisProblemGlobal =
    activeModule === "DS_142_08" &&
    (dsStructureMode === "EXERCICES_ET_PROBLEME" ||
      dsStructureMode === "COMPLETE_EXAM_MAROC" ||
      dsStructureMode === "EXAMEN_BLANC_2BAC");
  const fixedQcmPts = hasQCMGlobal
    ? Number(((qcmConfig?.questionCount || 4) * 1.0).toFixed(1))
    : 0;
  const fixedProbPts = hasSynthesisProblemGlobal ? 8.5 : 0;
  const exBudget = Math.max(4, 20 - fixedQcmPts - fixedProbPts);

  // توزيع دقيق بمضاعفات 0.25 نقطة يضمن أن المجموع يساوي 20.00 / 20 دائماً
  const baseExactWeightsPct = computeExactExerciseEffectiveWeights(
    baseDsLessons,
    exBudget
  );
  const getLessonExactWeightPct = (
    lesson: LessonItem,
    idx?: number,
    list?: LessonItem[]
  ): number => {
    if (list && idx !== undefined) {
      const weights = computeExactExerciseEffectiveWeights(list, exBudget);
      if (weights[idx] !== undefined) return weights[idx];
    }
    const foundIdx = baseDsLessons.indexOf(lesson);
    if (foundIdx >= 0 && baseExactWeightsPct[foundIdx] !== undefined) {
      return baseExactWeightsPct[foundIdx];
    }
    const rawSum = Math.max(
      1,
      baseDsLessons.reduce((acc, l) => acc + l.weight, 0)
    );
    const pts = Math.max(0.5, Math.round(((lesson.weight / rawSum) * exBudget) * 4) / 4);
    return Number(((pts / 20) * 100).toFixed(2));
  };
  const getScaledLessonPoints = (
    rawWeight: number,
    lesson?: LessonItem,
    idx?: number,
    list?: LessonItem[]
  ): number => {
    if (lesson) {
      const pct = getLessonExactWeightPct(lesson, idx, list);
      return Math.round(((pct * 20) / 100) * 4) / 4;
    }
    const totalRaw = Math.max(
      1,
      baseDsLessons.reduce((acc, l) => acc + l.weight, 0)
    );
    return Math.max(0.5, Math.round(((rawWeight / totalRaw) * exBudget) * 4) / 4);
  };
  const getScaledLessonWeightPercent = (
    rawWeight: number,
    lesson?: LessonItem,
    idx?: number,
    list?: LessonItem[]
  ): number => {
    if (lesson) {
      return getLessonExactWeightPct(lesson, idx, list);
    }
    return Number(((getScaledLessonPoints(rawWeight) / 20) * 100).toFixed(2));
  };

  const spec2DMatrix =
    activeModule === "DS_142_08" && include2DSpecMatrix
      ? build2DSpecificationMatrix(
          baseDsLessons,
          n1,
          n2,
          n3,
          dsStructureMode,
          isMission,
          dsQuestionDensity,
          qcmConfig?.questionCount || 4,
          120,
          track.cycle
        )
      : null;

  // ================= ب. توليد كود LATEX / XELATEX (.tex) =================
  const selectedLatexPkg =
    LATEX_PACKAGE_OPTIONS.find((p) => p.id === latexPackageTheme) ||
    LATEX_PACKAGE_OPTIONS[0];

  const activeLatexPkgSnippet =
    latexPackageTheme === "TCOLORBOX"
      ? buildCustomTcolorboxLatexPreamble(tcolorboxConfig)
      : selectedLatexPkg.latexPreambleSnippet;

  const titleCalligraphyCfg = params.appliedTitleCalligraphy;
  const xeLatexLetterSpace = Number(
    ((titleCalligraphyCfg?.customLetterSpacingEm ?? 0.025) * 100).toFixed(1)
  );
  const xeLatexFontFamilyName =
    titleCalligraphyCfg?.fontId === "KUFI_GEOMETRIC"
      ? "Reem Kufi"
      : titleCalligraphyCfg?.fontId === "DIWANI_JALI"
      ? "Rakkas"
      : titleCalligraphyCfg?.fontId === "DIWANI_SULTANI" ||
        titleCalligraphyCfg?.fontId === "RUQAA_INK"
      ? "Aref Ruqaa"
      : "Amiri";

  const layoutTemplateLatexPreamble =
    activeLayoutTpl.columnsCount === 2
      ? `\n% --- قالب العمودين المكثف (${activeLayoutTpl.labelFr}) ---\n${activeLayoutTpl.latexEquivalentPreamble}`
      : "";

  const smartPageBreakLatexPreamble = smartPageBreakConfig?.enabled
    ? `\n${generateSmartPageBreakLatexCommands(smartPageBreakConfig)}`
    : "";

  const latexPaperOption =
    smartPageBreakConfig?.paperFormat === "LETTER" ? "letterpaper" : "a4paper";

  const isKouziberTheme = isKouziberAuthenticTemplate(printLayoutTemplateId);

  if (
    isKouziberLettresWorkbookTemplate(printLayoutTemplateId) &&
    (activeModule === "FICHE_OP2007" || (activeModule === "DM_SERIE" && !isDM))
  ) {
    const targetLesson =
      activeModule === "FICHE_OP2007"
        ? ficheLesson
        : baseDsLessons[0] || ficheLesson;
    const ficheForChap = generateFullMoroccanPedagogicalFiche(
      targetLesson,
      track
    );
    const lettresChap = resolveLettresWorkbookChapter(
      targetLesson,
      ficheForChap,
      track.code,
      serieExerciseCount
    );
    return sanitizeLatexDocumentBody(
      buildKouziberLettresWorkbookLatex({
        chapter: lettresChap,
        isProfEdition: Boolean(includeDetailedSolutions),
        includeSeriesWithCours: activeModule === "FICHE_OP2007",
        seriesOnly: activeModule === "DM_SERIE",
        school: latexAmp(school),
        direction: latexAmp(direction),
        prof: latexAmp(prof),
        trackLabel: latexAmp(isAr ? track.labelAr : track.labelFr),
        year,
        isAr,
        isPureFr,
        targetExerciseCount:
          activeModule === "DM_SERIE" ? serieExerciseCount : undefined,
      })
    );
  }

  if (
    isKouziberCoursSeriesTemplate(printLayoutTemplateId) &&
    (activeModule === "FICHE_OP2007" || (activeModule === "DM_SERIE" && !isDM))
  ) {
    const targetLesson =
      activeModule === "FICHE_OP2007"
        ? ficheLesson
        : baseDsLessons[0] || ficheLesson;
    const ficheForChap = generateFullMoroccanPedagogicalFiche(
      targetLesson,
      track
    );
    const authenticChap = resolveAuthenticCourseAndSeriesChapter(
      targetLesson,
      ficheForChap,
      serieExerciseCount,
      examModel === "B" ? "B" : "A"
    );
    return sanitizeLatexDocumentBody(
      buildKouziberCoursAndSeriesLatex({
        themeId: printLayoutTemplateId,
        scope:
          activeModule === "FICHE_OP2007" ? "COURS_ET_SERIE" : "SERIE_SEULE",
        chapter: authenticChap,
        school: latexAmp(school),
        direction: latexAmp(direction),
        academy: latexAmp(academy),
        prof: latexAmp(prof),
        trackLabel: latexAmp(isAr ? track.labelAr : track.labelFr),
        year,
        isAr,
        isPureFr,
        includeDetailedSolutions,
        targetSeriesCount:
          activeModule === "DM_SERIE" ? serieExerciseCount : undefined,
      })
    );
  }

  const preamble = isKouziberTheme
    ? buildKouziberAuthenticLatexPreamble({
        themeId: printLayoutTemplateId,
        school,
        direction,
        prof,
        trackLabel: latexAmp(isAr ? track.labelAr : track.labelFr),
        year,
        isPureFr,
        docLang,
        isDualModelAB: examModel === "BOTH",
      })
    : isPureFr
    ? `\\documentclass[11pt,${latexPaperOption}]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}
\\usepackage{amsmath,amssymb,amsfonts,mathrsfs}
\\usepackage{geometry,array,multirow,booktabs,fancyhdr,xcolor}
\\geometry{top=${resolvedTopCm}cm, bottom=${resolvedBottomCm}cm, left=${resolvedLeftCm}cm, right=${resolvedRightCm}cm}
${activeLatexPkgSnippet}${layoutTemplateLatexPreamble}${smartPageBreakLatexPreamble}`
    : `% ============================================================================
% ملاحظة هامة: يُترجم هذا الملف باستخدام محرك XeLaTeX لدعم العربية والفرنسية معاً
% الحزمة التنسيقية المختارة: ${selectedLatexPkg.packageCmd}
% هيكل الطباعة المعتمد: ${activeLayoutTpl.labelAr} (${activeLayoutTpl.id})
% قالب خط الترويسة المغربية: ${titleCalligraphyCfg?.fontId || "ANDALUSI_MAGHRIBI_SCRIPT"} (LetterSpace=${xeLatexLetterSpace})
% ============================================================================
\\documentclass[11pt,${latexPaperOption}]{article}
\\usepackage{amsmath,amssymb,amsfonts,mathrsfs}
\\usepackage{geometry,array,multirow,booktabs,fancyhdr,xcolor}
\\usepackage{fontspec}
\\usepackage{polyglossia}
% توافق bidi مع array في توزيعات TeX Live الحديثة (يمنع خطأ \\UseMathForPositioningText داخل الجداول)
\\providecommand\\UseMathForPositioningText{}
\\geometry{top=${resolvedTopCm}cm, bottom=${resolvedBottomCm}cm, left=${resolvedLeftCm}cm, right=${resolvedRightCm}cm}
${activeLatexPkgSnippet}${layoutTemplateLatexPreamble}${smartPageBreakLatexPreamble}
${
  docLang === "AR"
    ? `\\setmainlanguage{arabic}\n\\setotherlanguage{french}\n\\newfontfamily\\arabicfont[Script=Arabic]{Amiri}\n\\newfontfamily\\arabicfonttt[Script=Arabic]{Amiri}\n\\newfontfamily\\maghribititlefont[Script=Arabic,LetterSpace=${xeLatexLetterSpace}]{${xeLatexFontFamilyName}}`
    : `\\setmainlanguage{french}\n\\setotherlanguage{arabic}\n\\newfontfamily\\arabicfont[Script=Arabic]{Amiri}\n\\newfontfamily\\arabicfonttt[Script=Arabic]{Amiri}\n\\newfontfamily\\maghribititlefont[Script=Arabic,LetterSpace=${xeLatexLetterSpace}]{${xeLatexFontFamilyName}}`
}`;

  const renderLatexCartouche = (modelLabel?: "A" | "B") => {
    const sujTitle = modelLabel ? ` — \\textbf{Sujet ${modelLabel}}` : "";
    const defaultLatexDocTitle =
      activeModule === "DS_142_08"
        ? dsStructureMode === "EXAMEN_BLANC_2BAC"
          ? `Examen Blanc du Baccalauréat (${track.code})${sujTitle}`
          : isMission
          ? `Devoir Surveillé N° ${dsKey.replace("DS", "")} (${sem})${sujTitle}`
          : `Devoir Surveillé ${dsKey} (${sem})${sujTitle}`
        : activeModule === "DM_SERIE"
        ? isDM
          ? `Devoir Maison (DM ${dmNumber} — ${sem})${sujTitle}`
          : `Série d'Exercices \\& Travaux Dirigés (${dmNumber} — ${sem})`
        : activeModule === "FICHE_OP2007"
        ? isMission
          ? "Fiche de Séquence Pédagogique (BOEN / AEFE)"
          : "Fiche Pédagogique Officielle (OP 2007)"
        : activeModule === "DIAGNOSTIC"
        ? `Test Diagnostique (${diagDuration})`
        : "Répartition Annuelle du Programme";

    const sujTitleAr = modelLabel ? ` — \\textbf{الموضوع ${modelLabel}}` : "";
    const defaultLatexDocTitleAr =
      activeModule === "DS_142_08"
        ? dsStructureMode === "EXAMEN_BLANC_2BAC"
          ? `الامتحان التجريبي للبكالوريا${sujTitleAr}`
          : `الفرض المحروس رقم ${dsKey.replace("DS", "")} (${sem === "S1" ? "الدورة الأولى" : "الدورة الثانية"})${sujTitleAr}`
        : activeModule === "DM_SERIE"
        ? isDM
          ? `الفرض المنزلي ${dmNumber}${sujTitleAr}`
          : `سلسلة تمارين وأعمال موجهة (${dmNumber})`
        : activeModule === "FICHE_OP2007"
        ? "جذاذة درس (التوجيهات التربوية 2007)"
        : activeModule === "DIAGNOSTIC"
        ? `روائز التقويم التشخيصي (${diagDuration})`
        : "التوزيع السنوي للبرنامج";
    const rawLatexDocTitle = customDocTitle.trim()
      ? `${customDocTitle.trim()}${isAr ? sujTitleAr : sujTitle}`
      : isAr
      ? defaultLatexDocTitleAr
      : defaultLatexDocTitle;
    const isOrnamentActive =
      (titleCalligraphyCfg?.enableMoroccanHeaderOrnament ?? true) &&
      titleCalligraphyCfg?.ornament !== "NONE";
    const latexDocTitle =
      !isPureFr && isOrnamentActive
        ? `{\\maghribititlefont ❁ ﴾ ${rawLatexDocTitle} ﴿ ❁}`
        : rawLatexDocTitle;

    const defaultLatexSubMeta =
      activeModule === "DM_SERIE"
        ? isDM
          ? `\\textbf{Date de remise : ${dmDueDate}}`
          : `\\textbf{Exercices gradués (Niveaux 1, 2 et 3)}`
        : activeModule === "DIAGNOSTIC"
        ? `\\textbf{Durée : ${diagDuration}}`
        : activeModule === "REPARTITION_CERTIF" || activeModule === "FICHE_OP2007"
        ? `\\textbf{${latexAmp(track.labelFr)}}`
        : `\\textbf{Durée : ${track.durationFr}}`;

    const defaultLatexSubMetaAr =
      activeModule === "DM_SERIE"
        ? isDM
          ? `\\textbf{تاريخ التسليم : ${dmDueDate}}`
          : `\\textbf{تمارين متدرجة (المستويات 1 و 2 و 3)}`
        : activeModule === "DIAGNOSTIC"
        ? `\\textbf{مدة الإنجاز : ${diagDuration}}`
        : activeModule === "REPARTITION_CERTIF" || activeModule === "FICHE_OP2007"
        ? `\\textbf{${track.labelAr}}`
        : `\\textbf{مدة الإنجاز : ${track.durationAr || track.durationFr}}`;
    const latexSubMeta = customDocSubtitle.trim()
      ? `\\textbf{${customDocSubtitle.trim()}}`
      : isAr
      ? defaultLatexSubMetaAr
      : defaultLatexSubMeta;

    if (
      isKouziberTheme &&
      (activeModule === "DS_142_08" ||
        activeModule === "DM_SERIE" ||
        activeModule === "DIAGNOSTIC" ||
        activeModule === "REPARTITION_CERTIF")
    ) {
      const kzModelSuffix = modelLabel
        ? isAr
          ? ` (النموذج ${modelLabel === "B" ? "ب" : "أ"})`
          : ` (Modèle ${modelLabel})`
        : "";
      const kzDefaultTitle =
        activeModule === "DS_142_08"
          ? isAr
            ? `الفرض المحروس رقم ${dsKey.replace("DS", "")} --- ${sem === "S1" ? "الدورة الأولى" : "الدورة الثانية"}${kzModelSuffix}`
            : `Devoir Surveillé n$^\\circ$ ${dsKey.replace("DS", "")} --- Semestre ${sem === "S1" ? "I" : "II"}${kzModelSuffix}`
          : activeModule === "DIAGNOSTIC"
          ? isAr
            ? `الرائز التشخيصي لتقويم المستلزمات والمكتسبات القبلية${kzModelSuffix}`
            : `Test Diagnostique des Prérequis${kzModelSuffix}`
          : activeModule === "REPARTITION_CERTIF"
          ? isAr
            ? "التوزيع الدوري السنوي الرسمي (المذكرة 142-08)"
            : "Répartition Annuelle Officielle (Note 142-08)"
          : isDM
          ? isAr
            ? `الفرض المنزلي رقم ${dmNumber} --- ${sem === "S1" ? "الدورة الأولى" : "الدورة الثانية"}${kzModelSuffix}`
            : `Devoir Maison n$^\\circ$ ${dmNumber} --- Semestre ${sem === "S1" ? "I" : "II"}${kzModelSuffix}`
          : isAr
          ? `سلسلة تمارين --- ${sem}`
          : `Série d'Exercices --- ${sem}`;
      const kzTitle = customDocTitle.trim()
        ? `${customDocTitle.trim()}${kzModelSuffix}`
        : kzDefaultTitle;
      const kzDurationLabel =
        activeModule === "DM_SERIE" && isDM
          ? isAr
            ? `الإرجاع: ${dmDueDate}`
            : `Pour le ${dmDueDate}`
          : activeModule === "REPARTITION_CERTIF"
          ? year
          : isAr
          ? track.durationAr || track.durationFr
          : track.durationFr;
      const kzNote =
        customHeaderNote.trim() ||
        (activeModule === "DM_SERIE" && isDM
          ? isAr
            ? "عمل منزلي فردي منظم يُحرر بعناية مع تعليل جميع خطوات الحساب والاستدلال."
            : "Travail individuel soigné à rédiger sur copie double en justifiant chaque étape."
          : isAr
          ? "يؤخذ بعين الاعتبار حسن تقديم الأجوبة: تنظيمها، سلامة التحرير والتسلسل المنطقي."
          : "Il sera tenu compte de la bonne présentation des réponses, de la clarté de la rédaction et du raisonnement logique.");
      return buildKouziberBoxoneCartoucheLatex({
        durationLabel: kzDurationLabel,
        docTitle: kzTitle,
        trackShortLabel: latexAmp(isAr ? track.cycleAr || track.labelAr : track.labelFr),
        headerNote: kzNote,
        isAr,
      });
    }

    return `\\noindent
\\renewcommand{\\arraystretch}{1.25}
\\begin{tabular}{|p{5.4cm}|p{6.4cm}|p{5.2cm}|}
\\hline
${
  isMission
    ? `\\textbf{AEFE / OSUI — Mission Française} \\\\ \\textbf{${school}} \\\\ ${params.calculatorAllowed !== false ? "{\\footnotesize \\textit{Calculatrice mode examen autorisée}}" : "{\\footnotesize \\textit{Calculatrice interdite}}"} \\\\ Année : ${year}`
    : headerStyle === "OFFICIAL_AREF" && isAr
    ? `\\textbf{المملكة المغربية} \\\\ وزارة التربية الوطنية والتعليم الأولي والرياضة \\\\ \\textit{${academy}} \\\\ \\textit{${direction}} \\\\ \\textbf{${school}}`
    : isAr
    ? `\\textbf{${school}}`
    : headerStyle === "OFFICIAL_AREF"
    ? `\\textbf{Royaume du Maroc} \\\\ Ministère de l'Éducation Nationale \\\\ \\textit{${academy}} \\\\ \\textit{${direction}} \\\\ \\textbf{${school}}`
    : `\\textbf{${school}} \\\\ Année Scolaire : ${year}`
} &
\\centering \\textbf{\\large ${latexDocTitle}} \\\\ \\vspace{0.1cm} ${latexSubMeta}${
      customHeaderNote.trim() ? ` \\\\ {\\footnotesize \\textit{${customHeaderNote.trim()}}}` : ""
    } \\\\ ${isAr ? "السنة الدراسية" : "Année"} : ${year} &
\\raggedleft ${
      includeTeacherLogo
        ? `\\fbox{\\footnotesize $\\sqrt{\\mathbf{MATHEMATICS}}$ \\textbf{Prof Kouziber}} \\\\ `
        : ""
    }${isAr ? "\\textbf{المادة : الرياضيات}" : "\\textbf{Matière : Mathématiques}"} \\\\ \\textbf{${prof}} \\\\ ${latexAmp(isAr ? track.labelAr : track.labelFr)} \\tabularnewline
\\hline
${
  isMission && params.includeCompetencies !== false
    ? `\\multicolumn{3}{|l|}{\\textbf{Compétences évaluées (BOEN) :} [ ] Chercher \\quad [ ] Modéliser \\quad [ ] Représenter \\quad [ ] Raisonner \\quad [ ] Calculer \\quad [ ] Communiquer} \\\\ \\hline`
    : ""
}
${
  (activeModule === "DS_142_08" || (activeModule === "DM_SERIE" && isDM)) &&
  (includeStudentBox || includeGradeBox)
    ? `\\multicolumn{2}{|l|}{${
        includeStudentBox
          ? isAr
            ? "\\textbf{الاسم والنسب :} \\dotfill \\textbf{القسم :} \\dots\\dots \\textbf{الرقم :} \\dots"
            : "\\textbf{Nom \\& Prénom :} \\dotfill \\textbf{Classe :} \\dots\\dots \\textbf{N$^\\circ$ :} \\dots"
          : ""
      }} & ${
        includeGradeBox
          ? isAr
            ? "\\textbf{النقطة :} \\dots\\dots / 20 \\\\ \\textbf{ملاحظات :} \\dotfill"
            : "\\textbf{Note :} \\dots\\dots / 20 \\\\ \\textbf{Obs. :} \\dotfill"
          : ""
      } \\tabularnewline \\hline`
    : ""
}
\\end{tabular}
\\vspace{0.35cm}`;
  };

  const renderLatexDSModel = (m: "A" | "B") => {
    const orderedLessons =
      shuffleExercises && m === "B"
        ? [...baseDsLessons].reverse()
        : baseDsLessons;

    const hasQCM = hasQCMGlobal;
    const hasSynthesisProblem = hasSynthesisProblemGlobal;
    const qcmBlock = hasQCM
      ? generateMoroccanQCMExercise(orderedLessons, m, track.cycle, {
          ...qcmConfig,
          isMission,
        })
      : null;
    const synthesisProblem = hasSynthesisProblem
      ? generateMoroccanSynthesisProblem(orderedLessons, m, track.cycle, isMission)
      : null;
    const exOffset = hasQCM ? 1 : 0;

    const gradingStripItemsLatex: string[] = [];
    if (qcmBlock) {
      gradingStripItemsLatex.push(
        `\\textbf{Ex 1 (QCM) :} \\dots/${qcmBlock.totalPoints}`
      );
    }
    orderedLessons.forEach((l, idx) => {
      const pts = getScaledLessonPoints(l.weight, l, idx, orderedLessons);
      gradingStripItemsLatex.push(
        `\\textbf{Ex ${idx + 1 + exOffset} :} \\dots/${formatQuarterPoints(pts)}`
      );
    });
    if (synthesisProblem) {
      gradingStripItemsLatex.push(
        `\\textbf{${isMission || isPureFr ? "Problème" : "المسألة"} :} \\dots/${synthesisProblem.totalPoints}`
      );
    }
    gradingStripItemsLatex.push(`\\textbf{Total :} \\dots/20`);
    const gradingStripLatex =
      params.includeGradingScaleTable !== false
        ? `\n\\noindent\\fbox{\\parbox{0.98\\textwidth}{\\footnotesize \\textbf{${
            isMission || isPureFr
              ? "Barème \\& Relevé par exercice :"
              : "سلم التنقيط وتوزيع نقط التمارين :"
          }} \\quad ${gradingStripItemsLatex.join(" \\quad | \\quad ")}}}\n\\vspace{0.2cm}\n`
        : "";

    const qcmHeader = qcmBlock
      ? isKouziberTheme
        ? `${
            isMission || isPureFr ? qcmBlock.titleFr : qcmBlock.titleAr
          } \\hfill \\textcolor{red!80!black}{\\small (${formatKouziberCommaPoints(
            qcmBlock.totalPoints,
            isMission || isPureFr,
            true
          )})}`
        : `${isMission || isPureFr ? qcmBlock.titleFr : qcmBlock.titleAr} (${
            qcmBlock.totalPoints
          } pts)`
      : "";
    const qcmInner = qcmBlock
      ? `\\noindent\\textit{${
          isMission || isPureFr ? qcmBlock.instructionFr : qcmBlock.instructionAr
        }}\n\\begin{enumerate}\n` +
        qcmBlock.items
          .map((item) => {
            const rawStmt =
              isMission || isPureFr ? item.statementFr : item.statementAr;
            const stmt = isKouziberTheme
              ? highlightBoxedFunctionInText(
                  normalizeKouziberDsText(rawStmt, isMission || isPureFr)
                )
              : rawStmt;
            const ptPart = isKouziberTheme
              ? ` \\dotfill \\textcolor{mainblue}{\\textbf{(${formatKouziberCommaPoints(
                  item.points,
                  isMission || isPureFr
                )})}}`
              : ` \\hfill \\textbf{[${item.points} pt]}`;
            return `  \\item \\textbf{${stmt}}${ptPart}\n  \\newline ${(
              isMission || isPureFr ? item.optionsFr : item.optionsAr
            ).join(" \\quad | \\quad ")}`;
          })
          .join("\n") +
        `\n\\end{enumerate}`
      : "";

    const qcmLatex = qcmBlock
      ? isKouziberTheme || latexPackageTheme === "TCOLORBOX"
        ? `\n\\begin{exoBox}{${qcmHeader}}\n${qcmInner}\n\\end{exoBox}\n\\vspace{0.2cm}\n`
        : `\n\\subsection*{${qcmHeader}}\n${qcmInner}\n\\vspace{0.2cm}\n`
      : "";

    const synthBody = synthesisProblem
      ? synthesisProblem.parts
          .map((p, pIdx) => {
            const partQs = isMission || isPureFr ? p.questionsFr : p.questionsAr;
            const partStructured = isKouziberTheme
              ? structureExerciseForKouziberPresentation(
                  partQs,
                  isMission || isPureFr
                )
              : null;
            const perPartPt = (
              parseFloat(p.partPoints || "3") / Math.max(1, partQs.length)
            ).toFixed(2);
            const partHeaderLatex = isKouziberTheme
              ? `\\noindent\\textbf{\\textcolor{teal!80!black}{\\underline{${
                  isMission || isPureFr ? p.partTitleFr : p.partTitleAr
                }}}} \\hfill \\textcolor{red!80!black}{\\footnotesize\\textbf{(${formatKouziberCommaPoints(
                  p.partPoints,
                  isMission || isPureFr,
                  true
                )})}}\\par\\vspace{0.08cm}\n`
              : `\\subsubsection*{${
                  isMission || isPureFr ? p.partTitleFr : p.partTitleAr
                }}\n`;
            const partIntroLatex =
              isKouziberTheme && partStructured?.exerciseIntro
                ? `\\noindent ${highlightBoxedFunctionInText(
                    partStructured.exerciseIntro
                  )}\\par\\vspace{0.08cm}\n`
                : "";
            return (
              `${partHeaderLatex}${partIntroLatex}\\begin{enumerate}\n` +
              partQs
                .map((q, qIdx) => {
                  const wsSpec = analyzeFullAnswerWorkspaceRequirement({
                    questionText: q,
                    difficultyLevel: pIdx === 0 ? "N2" : "N3",
                    points: 1.5,
                  });
                  const wsLatex = includeAnswerWorkspace
                    ? `\n  \\par\\vspace{0.12cm}\\noindent\\fcolorbox{gray!45}{white}{\\parbox{0.95\\linewidth}{\\vspace{0.1cm}{\\tiny\\color{gray} [${gridStyleBadge} $\\cdot$ ${
                        isMission || isPureFr
                          ? wsSpec.taskBadgeFr
                          : wsSpec.taskBadgeAr
                      } $\\cdot$ ${wsSpec.recommendedLines} ${
                        isMission || isPureFr ? "lignes" : "أسطر"
                      }]}\\vspace{${wsSpec.heightCmLatex}}}}\\vspace{0.12cm}`
                    : "";
                  const qBodyLatex = isKouziberTheme
                    ? highlightBoxedFunctionInText(
                        partStructured?.items[qIdx]?.questionBody ||
                          normalizeKouziberDsText(q, isMission || isPureFr)
                      )
                    : stripLeadingQuestionIndex(q);
                  const ptSuffix =
                    isKouziberTheme && showQuestionBareme
                      ? ` \\dotfill \\textcolor{mainblue}{\\textbf{(${formatKouziberCommaPoints(
                          perPartPt,
                          isMission || isPureFr
                        )})}}`
                      : "";
                  return `  \\item ${qBodyLatex}${ptSuffix}${wsLatex}`;
                })
                .join("\n") +
              `\n\\end{enumerate}`
            );
          })
          .join("\n\\vspace{0.15cm}\n")
      : "";

    const synthLatex = synthesisProblem
      ? isKouziberTheme
        ? `\n\n% [SYNC_SECTION:SYNTHESIS_PROBLEM]\n\\vspace{0.2cm}\n\\begin{exoBox}{${
            isMission || isPureFr
              ? synthesisProblem.titleFr
              : synthesisProblem.titleAr
          } \\hfill \\textcolor{red!80!black}{\\small (${formatKouziberCommaPoints(
            synthesisProblem.totalPoints,
            isMission || isPureFr,
            true
          )})}}\n${synthBody}\n\\end{exoBox}`
        : latexPackageTheme === "TCOLORBOX" && tcolorboxConfig.applyToComplexProblems
        ? `\n\n% [SYNC_SECTION:SYNTHESIS_PROBLEM]\n\\vspace{0.25cm}\n\\begin{problemeComplexeBox}{${isMission || isPureFr ? synthesisProblem.titleFr : synthesisProblem.titleAr} (${synthesisProblem.totalPoints} ${isAr ? "ن" : "pts"})}\n${synthBody}\n\\end{problemeComplexeBox}`
        : `\n\n% [SYNC_SECTION:SYNTHESIS_PROBLEM]\n\\vspace{0.25cm}\n\\subsection*{${isMission || isPureFr ? synthesisProblem.titleFr : synthesisProblem.titleAr} (${synthesisProblem.totalPoints} ${isAr ? "ن" : "pts"})}\n${synthBody}`
      : "";

    const smartBreakPlan = smartPageBreakConfig?.enabled
      ? computeOptimizedPageBreakPlan(orderedLessons, smartPageBreakConfig, {
          columnsCount: activeLayoutTpl.columnsCount,
          includeAnswerWorkspace,
          includeDetailedSolutions,
          hasQcmBlock: Boolean(qcmBlock),
          hasSynthesisProblem: Boolean(synthesisProblem),
        })
      : null;

    const allModelQuestionsAr: string[] = [];
    const allModelQuestionsFr: string[] = [];
    if (synthesisProblem) {
      for (const p of synthesisProblem.parts) {
        allModelQuestionsAr.push(...p.questionsAr);
        allModelQuestionsFr.push(...p.questionsFr);
      }
    }

    const exercisesLatexJoined = orderedLessons
      .map((l, idx) => {
        const rawVariantQs = getVariantQuestions(
          l,
          m,
          shuffleQuestions,
          variationSeed,
          dsQuestionDensity
        );
        const questionsAr = sanitizeAndValidateQuestionsList(
          rawVariantQs.questionsAr
        ).sanitizedQuestions;
        const questionsFr = sanitizeAndValidateQuestionsList(
          rawVariantQs.questionsFr
        ).sanitizedQuestions;
        allModelQuestionsAr.push(...questionsAr);
        allModelQuestionsFr.push(...questionsFr);
        const activeQs = isMission || isPureFr ? questionsFr : questionsAr;
        const structuredEx = isKouziberTheme
          ? structureExerciseForKouziberPresentation(
              activeQs,
              isMission || isPureFr
            )
          : null;
        const scaledPts = getScaledLessonPoints(l.weight, l, idx, orderedLessons);
        const scaledWeightPct = getScaledLessonWeightPercent(
          l.weight,
          l,
          idx,
          orderedLessons
        );
        const qMetas = getQuestionBaremesAndLevels(
          scaledWeightPct,
          activeQs.length,
          n1,
          n2,
          n3,
          l.customQuestionBaremes,
          l.customQuestionLevels
        );
        const ggbRes = getAutoGeoGebraResourceForLesson(
          l,
          geoGebraResourcesMap,
          autoAttachGeoGebra
        );
        const ggbLatex = ggbRes
          ? `\n\\noindent\\fbox{\\parbox{0.97\\textwidth}{\\footnotesize \\textbf{Support GeoGebra :} ${
              isMission || isPureFr ? ggbRes.titleFr : ggbRes.titleAr
            } ${
              ggbRes.fileName
                ? `(\\texttt{${ggbRes.fileName}})`
                : ggbRes.interactiveUrl
                ? `--- \\texttt{${ggbRes.interactiveUrl}}`
                : ""
            }}}`
          : "";

        const displayExNum = idx + 1 + exOffset;
        const customExTitle = customExerciseTitles[idx]?.trim();
        const ptsStr = formatQuarterPoints(scaledPts);
        const resolvedIcon = resolveLessonHeaderIcon(l);
        const iconLatex = resolvedIcon?.latexPrefix ? `${resolvedIcon.latexPrefix} ` : "";
        const kzPtsBadge = formatKouziberCommaPoints(
          scaledPts,
          isMission || isPureFr,
          true
        );
        const exHeader = isKouziberTheme
          ? customExTitle
            ? `${customExTitle} \\hfill \\textcolor{red!80!black}{\\small (${kzPtsBadge})}`
            : isMission || isPureFr
            ? `Exercice ${displayExNum} : ${l.lessonFr} \\hfill \\textcolor{red!80!black}{\\small (${kzPtsBadge})}`
            : `التمرين ${displayExNum} : ${l.lessonAr} \\hfill \\textcolor{red!80!black}{\\small (${kzPtsBadge})}`
          : customExTitle
          ? `${iconLatex}${customExTitle} (${ptsStr} points — ${scaledWeightPct}\\%)`
          : isMission || isPureFr
          ? `${iconLatex}Exercice ${displayExNum} : ${l.lessonFr} (${ptsStr} points — ${scaledWeightPct}\\%)`
          : `${iconLatex}التمرين ${displayExNum} : ${l.lessonAr} (${ptsStr} نقط — ${scaledWeightPct}\\%)`;

        const exQrConfig = exerciseSolutionQrs?.[`ex_${idx}`];
        const exQrLatex =
          exQrConfig && exQrConfig.enabled
            ? `\n\\par\\vspace{0.15cm}\\noindent\\fbox{\\parbox{0.97\\linewidth}{\\footnotesize \\textbf{${
                isMission || isPureFr
                  ? exQrConfig.customLabelFr || "Solution détaillée (QR Code) :"
                  : exQrConfig.customLabelAr || "الحل النموذجي المفصل (رمز QR) :"
              }} \\texttt{${buildExerciseSolutionUrl(exQrConfig).replace(
                /([%&#_])/g,
                "\\$1"
              )}}}}`
            : "";

        const exIntroLatex =
          isKouziberTheme && structuredEx?.exerciseIntro
            ? `\\noindent ${highlightBoxedFunctionInText(
                structuredEx.exerciseIntro
              )}\\par\\vspace{0.08cm}\n`
            : "";

        const enumItems = `${exIntroLatex}\\begin{enumerate}
${activeQs
  .map((q, qIdx) => {
    const meta = qMetas[qIdx];
    const parentPts = Number(meta?.points) || 1.0;
    const parentLvl = (meta?.level || "N1") as "N1" | "N2" | "N3";
    const kzItem = structuredEx?.items[qIdx];
    const effectiveQAr =
      isKouziberTheme && !(isMission || isPureFr) && kzItem
        ? kzItem.questionBody
        : questionsAr[qIdx] || q;
    const effectiveQFr =
      isKouziberTheme && (isMission || isPureFr) && kzItem
        ? kzItem.questionBody
        : questionsFr[qIdx] || q;
    const decompRaw =
      subQuestionDecompositionMode !== "NONE"
        ? decomposeQuestionIntoSubQuestions({
            questionAr: effectiveQAr,
            questionFr: effectiveQFr,
            parentPoints: parentPts,
            parentLevel: parentLvl,
            mode: subQuestionDecompositionMode,
            questionIndex: qIdx,
            lessonTitleAr: l.lessonAr,
            lessonTitleFr: l.lessonFr,
          })
        : null;
    const decomp =
      decompRaw &&
      isKouziberTheme &&
      decompRaw.subQuestions.some((sq) =>
        /résultat algébrique ou géométrique correspondant|النتيجة الجبرية أو الهندسية الموافقة/i.test(
          `${sq.textFr} ${sq.textAr}`
        )
      )
        ? null
        : decompRaw;
    const subItemsLatex =
      decomp && decomp.isDecomposed && decomp.subQuestions.length > 1
        ? `\n  \\begin{itemize}\n${decomp.subQuestions
            .map(
              (sq) =>
                `    \\item[\\textbf{${
                  isMission || isPureFr ? sq.labelFr : sq.labelAr
                })}] ${
                  isKouziberTheme
                    ? highlightBoxedFunctionInText(
                        normalizeKouziberDsText(
                          isMission || isPureFr ? sq.textFr : sq.textAr,
                          isMission || isPureFr
                        )
                      )
                    : isMission || isPureFr
                    ? sq.textFr
                    : sq.textAr
                }${
                  showQuestionBareme
                    ? isKouziberTheme
                      ? ` \\dotfill \\textcolor{mainblue}{\\textbf{(${formatKouziberCommaPoints(
                          sq.points,
                          isMission || isPureFr
                        )})}}`
                      : ` \\hfill \\textbf{[${sq.points} pt $\\cdot$ ${sq.level}]}`
                    : ""
                }`
            )
            .join("\n")}\n  \\end{itemize}`
        : "";
    const baremeLatex =
      showQuestionBareme && meta
        ? isKouziberTheme
          ? ` \\dotfill \\textcolor{mainblue}{\\textbf{(${formatKouziberCommaPoints(
              meta.points,
              isMission || isPureFr
            )})}}`
          : ` \\hfill \\textbf{[${meta.points} pt $\\cdot$ ${meta.level}]}`
        : "";
    const wsSpec = analyzeFullAnswerWorkspaceRequirement({
      questionText: q,
      difficultyLevel: meta?.level || "N1",
      points: meta?.points,
    });
    const workspaceLatex = includeAnswerWorkspace
      ? `\n  \\par\\vspace{0.12cm}\\noindent\\fcolorbox{gray!45}{white}{\\parbox{0.95\\linewidth}{\\vspace{0.1cm}{\\tiny\\color{gray} [${gridStyleBadge} $\\cdot$ ${
          isMission || isPureFr ? wsSpec.taskBadgeFr : wsSpec.taskBadgeAr
        } $\\cdot$ ${wsSpec.recommendedLines} ${
          isMission || isPureFr ? "lignes" : "أسطر"
        } $\\cdot$ ${meta?.level || "N1"}]}\\vspace{${wsSpec.heightCmLatex}}}}\\vspace{0.12cm}`
      : "";
    const rawStrippedQ = kzItem
      ? kzItem.questionBody
      : stripLeadingQuestionIndex(q);
    const styledStrippedQ = isKouziberTheme
      ? highlightBoxedFunctionInText(rawStrippedQ)
      : rawStrippedQ;
    const parallelSub =
      isKouziberTheme &&
      !(decomp && decomp.isDecomposed && decomp.subQuestions.length > 1)
        ? extractParallelMathSubItems(styledStrippedQ)
        : null;
    const itemMainTextLatex =
      decomp && decomp.isDecomposed && decomp.subQuestions.length > 1
        ? (isMission || isPureFr ? decomp.stemFr : decomp.stemAr) ||
          (isMission || isPureFr
            ? "Répondre méthodiquement aux sous-questions suivantes :"
            : "أجب عن الأسئلة الفرعية التالية بتدرج منهجي:")
        : parallelSub
        ? `\\textbf{${parallelSub.stem}}`
        : styledStrippedQ;
    const parallelMulticolLatex = parallelSub
      ? `\n  \\begin{multicols}{${parallelSub.columns}}\n  \\begin{itemize}\n${parallelSub.items
          .map((it) => `    \\item ${it}`)
          .join("\n")}\n  \\end{itemize}\n  \\end{multicols}`
      : "";
    const partHeaderPrefixLatex = isKouziberTheme
      ? `${
          kzItem?.partBanner
            ? `  \\item[] \\textbf{\\textcolor{teal!80!black}{\\underline{${kzItem.partBanner}}}}\n`
            : ""
        }${
          kzItem?.partIntro
            ? `  \\item[] ${highlightBoxedFunctionInText(kzItem.partIntro)}\n`
            : ""
        }`
      : "";
    return `${partHeaderPrefixLatex}  \\item ${
      fillBlanks && idx === 0 && qIdx === 0
        ? `\\textit{(${isMission || isPureFr ? "Preuve guidée à trous" : "برهان موجه بملء الفراغات"})} ${itemMainTextLatex}`
        : itemMainTextLatex
    }${baremeLatex}${parallelMulticolLatex}${subItemsLatex}${workspaceLatex}`;
  })
  .join("\n")}
\\end{enumerate}${ggbLatex}${exQrLatex}`;

        const smartPageBreakPrefix =
          smartBreakPlan && smartBreakPlan.recommendedBreakIndices.includes(idx)
            ? `\\newpage % [SMART_PAGE_BREAK_${smartPageBreakConfig.paperFormat}]\n`
            : "";

        if (isKouziberTheme || latexPackageTheme === "TCOLORBOX") {
          return `${smartPageBreakPrefix}\\begin{exoBox}{${exHeader}}
${enumItems}
\\end{exoBox}`;
        }

        return `${smartPageBreakPrefix}\\subsection*{${exHeader}}
${enumItems}`;
      })
      .join(isKouziberTheme ? "\n\n" : "\n\n\\vspace{0.25cm}\n");

    const needsAutoGridLatex =
      isKouziberTheme &&
      (printLayoutTemplateId === "KOUZIBER_SARITH20_CIRCUIT" ||
        detectNeedsStudentCoordinateGrid(
          allModelQuestionsAr,
          allModelQuestionsFr
        ));

    return `% [SYNC_SECTION:HEADER]
${renderLatexCartouche(m)}
${isKouziberTheme ? "" : gradingStripLatex}
% [SYNC_SECTION:EXERCISES]
${
  isKouziberTheme
    ? ""
    : `\\section*{${
        isAr
          ? `نص الفرض المحروس (${dsKey} - ${sem}) — النموذج (${modelArabicLabel(m)})`
          : `Énoncé du Devoir Surveillé (${dsKey} - ${sem}) — Modèle ${m} ${
              docLang === "BILINGUAL"
                ? `(Bilingue : ${
                    bilingualLayout === "SIDE_BY_SIDE"
                      ? "côte à côte"
                      : bilingualLayout === "QUESTION_BY_QUESTION"
                      ? "question par question"
                      : "deux versions"
                  })`
                : ""
            }`
      }}\n`
}${qcmLatex}${
      activeLayoutTpl.columnsCount === 2 ? "\n\\begin{multicols}{2}\n" : ""
    }
${exercisesLatexJoined}${
      activeLayoutTpl.columnsCount === 2 ? "\n\\end{multicols}\n" : ""
    }${synthLatex}${
      isKouziberTheme
        ? `\n\\begin{center}\n  \\footnotesize\\textbf{\\textcolor{mainpurple}{${
            isAr
              ? "« لا تستسلم، ثق بقدراتك --- حظاً موفقاً ! »"
              : "« N'abandonnez pas, faites confiance à vos capacités --- Bonne chance ! »"
          }}}\n\\end{center}${
            needsAutoGridLatex
              ? `\n\\newpage\n${buildStudentCoordinateGridLatex({
                  isFr: isMission || isPureFr,
                })}`
              : ""
          }`
        : ""
    }`;
  };

  const renderLatexDMSerieModel = (m: "A" | "B") => {
    const bodyLatex = !isDM
      ? generateCustomCountSerieExercises(
          baseDsLessons,
          serieExerciseCount,
          m
        )
          .map((b, exIdx) => {
            const associatedLesson =
              baseDsLessons[exIdx % Math.max(1, baseDsLessons.length)];
            const resolvedIcon = resolveLessonHeaderIcon(associatedLesson);
            const iconLatex = resolvedIcon?.latexPrefix ? `${resolvedIcon.latexPrefix} ` : "";
            const customTitle = customExerciseTitles[exIdx]?.trim();
            const header = `${iconLatex}${
              customTitle ||
              (isMission || isPureFr ? b.badgeFr : b.badgeAr)
            } (${b.stars})`;
            const qs = isMission || isPureFr ? b.questionsFr : b.questionsAr;
            const hint = isMission || isPureFr ? b.hintFr : b.hintAr;
            const inner = `\\begin{enumerate}
${qs.map((q) => `  \\item ${q}`).join("\n")}
\\end{enumerate}${
              includeHints && hint
                ? `\n\\noindent\\textit{\\small ${hint}}\n`
                : ""
            }`;
            if (latexPackageTheme === "TCOLORBOX") {
              return `\\begin{exoBox}{${header}}\n${inner}\n\\end{exoBox}`;
            }
            return `\\subsection*{${header}}\n${inner}`;
          })
          .join("\n\n\\vspace{0.25cm}\n")
      : baseDsLessons
          .map((l, idx) => {
            const blocks = getSerieAndDMExercises(l, dmSubType, m);
            const scaledPts = getScaledLessonPoints(l.weight, l, idx, baseDsLessons);
            const scaledWeightPct = getScaledLessonWeightPercent(
              l.weight,
              l,
              idx,
              baseDsLessons
            );
            const pts = formatQuarterPoints(scaledPts);
            const resolvedIcon = resolveLessonHeaderIcon(l);
            const iconLatex = resolvedIcon?.latexPrefix ? `${resolvedIcon.latexPrefix} ` : "";
            const customTitle = customExerciseTitles[idx]?.trim();
            const probHeader = customTitle
              ? `${iconLatex}${customTitle} (${pts} points — ${scaledWeightPct}\\%)`
              : isMission || isPureFr
              ? `${iconLatex}Problème ${idx + 1} : ${l.lessonFr} (${pts} points — ${scaledWeightPct}\\%)`
              : `${iconLatex}التمرين التوليفي ${idx + 1} : ${l.lessonAr} (${pts} نقط — ${scaledWeightPct}\\%)`;
            const probInner = blocks
              .map(
                (b) => `\\subsubsection*{${isMission || isPureFr ? b.badgeFr : b.badgeAr}}
\\begin{enumerate}
${(isMission || isPureFr ? b.questionsFr : b.questionsAr).map((q) => `  \\item ${q}`).join("\n")}
\\end{enumerate}${
                  includeHints
                    ? `\n\\noindent\\textit{\\small ${isMission || isPureFr ? b.hintFr : b.hintAr}}\n`
                    : ""
                }`
              )
              .join("\n\\vspace{0.15cm}\n");

            if (latexPackageTheme === "TCOLORBOX") {
              return `\\begin{exoBox}{${probHeader}}\n${probInner}\n\\end{exoBox}`;
            }
            return `\\subsection*{${probHeader}}\n${probInner}`;
          })
          .join("\n\n\\vspace{0.3cm}\\hrule\\vspace{0.3cm}\n");

    const dmSerieSolutionsLatex = includeDetailedSolutions
      ? `\n\n% [SYNC_SECTION:SOLUTIONS]\n\\newpage\n\\section*{${
          isMission || isPureFr
            ? `Annexe : Corrigé Détaillé (${isDM ? `Devoir Maison ${dmNumber} - Sujet ${m}` : `Série TD ${dmNumber}`})`
            : `الملحق الرسمي: عناصر الإجابة والحل المفصل (${isDM ? `الفرض المنزلي ${dmNumber}` : `سلسلة التمارين ${dmNumber}`})`
        }}\n` +
        (!isDM
          ? generateCustomCountSerieExercises(
              baseDsLessons,
              serieExerciseCount,
              m
            )
              .map((block, exIdx) => {
                const associatedLesson =
                  baseDsLessons[exIdx % Math.max(1, baseDsLessons.length)];
                const corr = generateSerieBlockCorrection(
                  block,
                  exIdx,
                  associatedLesson,
                  m
                );
                return (
                  `\\subsection*{${
                    customExerciseTitles[exIdx]?.trim() ||
                    (isMission || isPureFr ? block.badgeFr : block.badgeAr)
                  }}\n\\begin{enumerate}\n` +
                  corr.solutions
                    .map(
                      (s) =>
                        `  \\item \\textbf{${isMission || isPureFr ? `Question ${s.questionNumber}` : `السؤال ${s.questionNumber}`}} \\hfill \\textbf{[${s.bareme}]} \\newline\n  ${(
                          isMission || isPureFr
                            ? s.solutionTextFr
                            : s.solutionTextAr
                        ).replace(/\n/g, "\n  \\newline ")}`
                    )
                    .join("\n\n") +
                  `\n\\end{enumerate}`
                );
              })
              .join("\n\n\\vspace{0.25cm}\n")
          : baseDsLessons
              .map((l, idx) => {
                const blocks = getSerieAndDMExercises(l, dmSubType, m);
                return (
                  `\\subsection*{${
                    isMission || isPureFr
                      ? `Corrigé Problème ${idx + 1} : ${l.lessonFr}`
                      : `تصحيح التمرين التوليفي ${idx + 1} : ${l.lessonAr}`
                  }}\n` +
                  blocks
                    .map((b, bIdx) => {
                      const corr = generateSerieBlockCorrection(b, bIdx, l, m);
                      return (
                        `\\begin{enumerate}\n` +
                        corr.solutions
                          .map(
                            (s) =>
                              `  \\item \\textbf{${isMission || isPureFr ? `Question ${s.questionNumber}` : `السؤال ${s.questionNumber}`}} \\hfill \\textbf{[${s.bareme}]} \\newline\n  ${(
                                isMission || isPureFr
                                  ? s.solutionTextFr
                                  : s.solutionTextAr
                              ).replace(/\n/g, "\n  \\newline ")}`
                          )
                          .join("\n\n") +
                        `\n\\end{enumerate}`
                      );
                    })
                    .join("\n\\vspace{0.15cm}\n")
                );
              })
              .join("\n\n\\vspace{0.3cm}\n"))
      : "";

    const hwQrLatexBlock = isDM
      ? (() => {
          const hwUrl = buildHomeworkSolutionLink({
            homeworkId: `dm_${dmNumber.replace(/[^0-9A-Za-z]/g, "") || "1"}`,
            dmNumber,
            dueDate: dmDueDate,
            trackCode: track.code,
            semester: sem,
            docLang: isAr ? "AR" : "FR",
            variationSeed,
          });
          const hwPin = generateHomeworkAssignmentVerificationCode({
            homeworkId: `dm_${dmNumber.replace(/[^0-9A-Za-z]/g, "") || "1"}`,
            dmNumber,
            dueDate: dmDueDate,
            trackCode: track.code,
            semester: sem,
            variationSeed,
          });
          const escapedUrl = hwUrl.replace(/([_%&#])/g, "\\$1");
          return `\n\n\\vspace{0.35cm}\n\\noindent\\fbox{\\parbox{0.97\\textwidth}{\\small \\textbf{QR Code Unique — Page Corrigé du Devoir Maison (${dmNumber}) [PIN: \\texttt{${hwPin}}] :}\\\\ \\texttt{${escapedUrl}}}}\n`;
        })()
      : "";

    return `% [SYNC_SECTION:HEADER]
${renderLatexCartouche(isDM ? m : undefined)}

% [SYNC_SECTION:EXERCISES]
\\section*{${
      isDM
        ? isMission || isPureFr
          ? `Devoir Maison (${dmNumber} - ${sem}) — Sujet ${m} (À rendre le : ${dmDueDate})`
          : `الفرض المنزلي (${dmNumber} - ${sem}) — النموذج (${modelArabicLabel(m)}) (تاريخ الإرجاع : ${dmDueDate})`
        : isMission || isPureFr
        ? `Série d'Exercices \\& Travaux Dirigés (${dmNumber} - ${sem})`
        : `سلسلة التمارين التطبيقية والتوليفية (${dmNumber} - ${sem})`
    }}

${bodyLatex}${hwQrLatexBlock}${dmSerieSolutionsLatex}`;
  };

  return sanitizeLatexDocumentBody(`${preamble}

${
  isKouziberTheme
    ? ""
    : `\\pagestyle{fancy}
\\fancyhf{}
\\lhead{\\small \\textbf{${school}} (${year})}
\\chead{\\small \\textbf{${latexAmp(isAr ? track.labelAr : track.labelFr)}}}
\\rhead{\\small \\textbf{${prof}}}
\\renewcommand{\\headrulewidth}{0.4pt}`
}

\\begin{document}

${
  activeModule === "DS_142_08"
    ? `% ============================================================================
% [SYNC_SECTION:SPEC_TABLE]
% PARTIE 1 : ${isMission ? "GRILLE D'ÉVALUATION PAR COMPÉTENCES (PROGRAMME FRANÇAIS & AEFE)" : "GRILLE DE SPÉCIFICATION ET D'ÉVALUATION (NOTE MINISTÉRIELLE 142-08)"}
% ============================================================================
\\section*{1. ${isMission ? "Grille d'évaluation par compétences mathématiques (Programme Français)" : isAr ? "جدول التخصيص وشبكة التقويم (وفق المذكرة 142-08)" : "Grille de spécification et d'évaluation (Conforme à la Note 142-08)"}}

\\begin{center}
\\renewcommand{\\arraystretch}{1.3}
\\begin{tabular}{|p{4.2cm}|p{7.5cm}|c|c|}
\\hline
\\textbf{${isMission ? "Thème / Chapitre" : isAr ? "الدرس / الوحدة" : "Chapitre / Unité"}} & \\textbf{${isMission ? "Attendus du programme (BOEN)" : isAr ? "القدرات المنتظرة (التوجيهات التربوية 2007)" : "Capacités attendues (OP 2007)"}} & \\textbf{${isAr ? "الأهمية" : "Pondération"}} & \\textbf{${isAr ? "التنقيط" : "Barème"}} \\\\
\\hline
${
  hasQCMGlobal
    ? `\\textbf{${isAr ? "التمرين 1 : أسئلة متعددة الاختيارات" : "Exercice 1 : QCM de synthèse"}} & ${isAr ? "التحكم في المفاهيم الأساسية والحساب السريع" : "Maîtrise des concepts fondamentaux et calculs rapides"} & ${Math.round((fixedQcmPts / 20) * 100)}\\% & \\textbf{${formatQuarterPoints(fixedQcmPts)} ${isAr ? "ن" : "pts"}} \\\\ \\hline\n`
    : ""
}${baseDsLessons
  .map((l, idx) => {
    const scaledPts = getScaledLessonPoints(l.weight, l, idx, baseDsLessons);
    const scaledPct = getScaledLessonWeightPercent(l.weight, l, idx, baseDsLessons);
    return `\\textbf{${isPureFr ? l.lessonFr : isAr ? l.lessonAr : `${l.lessonFr} \\newline (\\textarabic{${l.lessonAr}})`}} & ${(isAr && l.capacitiesAr?.length ? l.capacitiesAr : l.capacitiesFr).join(isAr ? " ؛ " : " ; ")} & ${scaledPct}\\% & \\textbf{${formatQuarterPoints(scaledPts)} ${isAr ? "ن" : "pts"}} \\\\ \\hline`;
  })
  .join("\n")}${
  hasSynthesisProblemGlobal
    ? isAr
      ? `\n\\textbf{المسألة التوليفية (نموذج البكالوريا)} & النمذجة والدراسة التحليلية والتأويل الهندسي & 42.5\\% & \\textbf{8.5 ن} \\\\ \\hline`
      : `\n\\textbf{Problème de Synthèse (Type Bac)} & Modélisation, étude analytique et interprétation géométrique & 42.5\\% & \\textbf{8.5 pts} \\\\ \\hline`
    : ""
}
\\multicolumn{2}{|r|}{\\textbf{${isAr ? "مجموع الفرض المحروس" : "Total du Devoir Surveillé"}}} & \\textbf{100\\%} & \\textbf{20 / 20} \\\\
\\hline
\\end{tabular}
\\end{center}

\\noindent\\textbf{${isMission ? "Pondération formative des niveaux :" : isAr ? "توزيع مستويات المهارات (المذكرة 142-08) :" : "Répartition des niveaux taxonomiques (Note 142-08) :"}}
${isAr ? "م1 (التطبيق المباشر)" : "N1 (Application)"} : ${n1}\\% (${((n1 * 20) / 100).toFixed(1)} ${isAr ? "ن" : "pts"}) \\quad | \\quad
${isAr ? "م2 (توظيف الموارد)" : "N2 (Mobilisation)"} : ${n2}\\% (${((n2 * 20) / 100).toFixed(1)} ${isAr ? "ن" : "pts"}) \\quad | \\quad
${isAr ? "م3 (التوليف وحل المسائل)" : "N3 (Synthèse)"} : ${n3}\\% (${((n3 * 20) / 100).toFixed(1)} ${isAr ? "ن" : "pts"})
${spec2DMatrix ? `\n\\vspace{0.2cm}\n${generate2DSpecMatrixLatex(spec2DMatrix, isAr ? "AR" : "FR")}\n` : ""}
\\vspace{0.3cm}
\\hrule
\\vspace{0.4cm}

% ============================================================================
% PARTIE 2 : SUJETS DU DEVOIR SURVEILLÉ (MODÈLE : ${examModel})
% ============================================================================
${modelsToRender.map((m) => renderLatexDSModel(m)).join("\n\n\\newpage\n\n")}

${
  includeDetailedSolutions
    ? `\n\\newpage\n% ============================================================================\n% [SYNC_SECTION:SOLUTIONS]\n% ANNEXE : CORRIGÉ DÉTAILLÉ ET BARÈME OFFICIEL (CADRE DE RÉFÉRENCE)\n% ============================================================================\n\\section*{${
        isMission
          ? "Annexe : Corrigé Détaillé et Barème Officiel (AEFE / Bac)"
          : isPureFr
          ? "Annexe : Corrigé Détaillé et Barème Officiel de Notation"
          : "الملحق الرسمي: عناصر الإجابة النموذجية وسلم التنقيط المفصل"
      } (Modèle ${examModel})}\n\\noindent\\textit{${
        isMission || isPureFr
          ? "Directives officielles : Toute démarche rigoureuse et cohérente doit être valorisée conformément au cadre de référence. Ne pas pénaliser deux fois pour une erreur de calcul intermédiaire. 0.5 pt réservé au soin de la rédaction."
          : "توجيهات رسمية: قبول أي طريقة برهان سليمة، مراعاة الدقة في التحرير الرياضي، عدم تكرار الخصم على الأخطاء الحسابية، و0.5 نقطة لنظافة الورقة."
      }}\n\n\\vspace{0.4cm}\n\n` +
      modelsToRender
        .map((m) => {
          const orderedLessons =
            shuffleExercises && m === "B"
              ? [...baseDsLessons].reverse()
              : baseDsLessons;
          const qcmBlock = hasQCMGlobal
            ? generateMoroccanQCMExercise(orderedLessons, m, track.cycle, {
                ...qcmConfig,
                isMission,
              })
            : null;
          const synthProb = hasSynthesisProblemGlobal
            ? generateMoroccanSynthesisProblem(orderedLessons, m, track.cycle, isMission)
            : null;
          const exOffset = hasQCMGlobal ? 1 : 0;

          const qcmSolLatex = qcmBlock
            ? `\\subsubsection*{${isMission || isPureFr ? qcmBlock.titleFr : qcmBlock.titleAr} \\quad \\textnormal{(${qcmBlock.totalPoints} pts)}}\n\\begin{enumerate}\n` +
              qcmBlock.items
                .map(
                  (item, qIdx) =>
                    `  \\item \\textbf{Q${qIdx + 1}} \\hfill \\textbf{[${item.points} pt]} \\newline \\textbf{${isMission || isPureFr ? item.correctAnswerFr : item.correctAnswerAr}} --- ${isMission || isPureFr ? item.justificationFr : item.justificationAr}`
                )
                .join("\n") +
              `\n\\end{enumerate}\n\\vspace{0.3cm}\n`
            : "";

          const synthSolLatex = synthProb
            ? `\n\n\\vspace{0.3cm}\n\\subsubsection*{${isMission || isPureFr ? synthProb.titleFr : synthProb.titleAr} \\quad \\textnormal{(${synthProb.totalPoints} pts)}}\n` +
              synthProb.parts
                .map(
                  (part) =>
                    `\\textbf{${isMission || isPureFr ? part.partTitleFr : part.partTitleAr}}\n\\begin{enumerate}\n` +
                    (isMission || isPureFr ? part.correctionFr : part.correctionAr)
                      .map((sol: string) => `  \\item ${sol}`)
                      .join("\n") +
                    `\n\\end{enumerate}`
                )
                .join("\n\\vspace{0.15cm}\n")
            : "";

          return (
            `\\subsection*{${
              isMission || isPureFr
                ? `Corrigé du Sujet (${m})`
                : `عناصر إجابة النموذج (${modelArabicLabel(m)})`
            }}\n` +
            qcmSolLatex +
            orderedLessons
              .map((l, idx) => {
                const rawVariantQs = getVariantQuestions(
                  l,
                  m,
                  shuffleQuestions,
                  variationSeed,
                  dsQuestionDensity
                );
                const questionsAr = sanitizeAndValidateQuestionsList(
                  rawVariantQs.questionsAr
                ).sanitizedQuestions;
                const questionsFr = sanitizeAndValidateQuestionsList(
                  rawVariantQs.questionsFr
                ).sanitizedQuestions;
                const scaledWeightPct = getScaledLessonWeightPercent(
                  l.weight,
                  l,
                  idx,
                  orderedLessons
                );
                const scaledPts = getScaledLessonPoints(
                  l.weight,
                  l,
                  idx,
                  orderedLessons
                );
                const corr = generateExerciseCorrection(
                  { ...l, weight: scaledWeightPct },
                  idx,
                  m,
                  questionsAr,
                  questionsFr
                );
                const displayExNum = idx + 1 + exOffset;
                const typicalErr =
                  params.includeCommonErrorsInSolutions !== false
                    ? getTypicalErrorsForLessons([l])[0]
                    : undefined;
                const didacticErrorLatex = typicalErr
                  ? `\n\\vspace{0.15cm}\n\\noindent\\fbox{\\parbox{0.97\\textwidth}{\\footnotesize \\textbf{${
                      isMission || isPureFr
                        ? "Grille des Erreurs Fréquentes \\& Vigilance Didactique :"
                        : "بطاقة تشخيص الأخطاء الشائعة للمتعلمين واليقظة الديداكتيكية :"
                    }} ${
                      isMission || isPureFr
                        ? typicalErr.frequentMistakeFr
                        : typicalErr.frequentMistakeAr
                    } \\newline \\textbf{${
                      isMission || isPureFr ? "Expression erronée :" : "الخطأ الشائع :"
                    }} $${typicalErr.wrongExpressionLatex}$ $\\longrightarrow$ \\textbf{${
                      isMission || isPureFr ? "Formulation correcte :" : "الصواب :"
                    }} $${typicalErr.correctExpressionLatex}$ \\newline \\textit{${
                      isMission || isPureFr
                        ? `Remédiation : ${typicalErr.teacherRemediationTipFr}`
                        : `توجيه بيداغوجي للدعم : ${typicalErr.teacherRemediationTipAr}`
                    }}}}`
                  : "";
                return (
                  `\\subsubsection*{${
                    isMission || isPureFr
                      ? `Exercice ${displayExNum} : ${l.lessonFr}`
                      : `التمرين ${displayExNum} : ${l.lessonAr}`
                  } \\quad \\textnormal{(${formatQuarterPoints(scaledPts)} ${isAr ? "ن" : "pts"})}}\n\\begin{enumerate}\n` +
                  corr.solutions
                    .map(
                      (s) =>
                        `  \\item \\textbf{${isMission || isPureFr ? `Question ${s.questionNumber}` : `السؤال ${s.questionNumber}`}} \\hfill \\textbf{[${s.bareme}]} \\newline\n  ${(
                          isMission || isPureFr
                            ? s.solutionTextFr
                            : s.solutionTextAr
                        ).replace(/\n/g, "\n  \\newline ")}`
                    )
                    .join("\n\n") +
                  `\n\\end{enumerate}` +
                  didacticErrorLatex
                );
              })
              .join("\n\n\\vspace{0.4cm}\n") +
            synthSolLatex
          );
        })
        .join("\n\n\\newpage\n\n")
    : `\\newpage\n% ============================================================================\n% [SYNC_SECTION:SOLUTIONS]\n% PARTIE 3 : ÉLÉMENTS DE RÉPONSE ET BARÈME DÉTAILLÉ (CAHIER DE TEXTES)\n% ============================================================================\n\\section*{${isAr ? `عناصر الإجابة وسلم التنقيط المفصل (الموضوع ${examModel})` : `Corrigé type et barème détaillé (Cahier de textes — Modèle ${examModel})`}}\n\\begin{itemize}\n` +
      baseDsLessons
        .map((l, idx) => {
          const exNum = idx + 1 + (hasQCMGlobal ? 1 : 0);
          const pts = formatQuarterPoints(getScaledLessonPoints(l.weight, l, idx, baseDsLessons));
          const pct = getScaledLessonWeightPercent(l.weight, l, idx, baseDsLessons);
          return isAr
            ? `  \\item \\textbf{تصحيح التمرين ${exNum} (${l.lessonAr}) :} تنقيط مفصل حسب الخطوات من 0.25 ن إلى 1 ن، من أصل ${pts} نقط (${pct}\\%).`
            : `  \\item \\textbf{Corrigé de l'exercice ${exNum} (${l.lessonFr}) :} Barème détaillé par étape de 0.25 pt à 1 pt sur un total de ${pts} points (${pct}\\%).`;
        })
        .join("\n") +
      `\n\\end{itemize}`
}`
    : activeModule === "DM_SERIE"
    ? `% ============================================================================
% ${isDM ? "DEVOIR MAISON (DM)" : "SÉRIE D'EXERCICES & TRAVAUX DIRIGÉS (TD)"}
% ============================================================================
${
  isDM
    ? modelsToRender.map((m) => renderLatexDMSerieModel(m)).join("\n\n\\newpage\n\n")
    : renderLatexDMSerieModel("A")
}`
    : activeModule === "FICHE_OP2007"
    ? (() => {
        const fiche = generateFullMoroccanPedagogicalFiche(ficheLesson, track);
        return `% ============================================================================
% [SYNC_SECTION:HEADER]
% FICHE PÉDAGOGIQUE COMPLÈTE & SCÉNARIO DIDACTIQUE
% ============================================================================
${renderLatexCartouche()}

% [SYNC_SECTION:SPEC_TABLE]
\\section*{${isMission ? "Fiche de Séquence Pédagogique (BOEN / AEFE) :" : isAr ? "الجذاذة التربوية (التوجيهات التربوية 2007) :" : "Fiche Pédagogique Officielle (OP 2007) :"} ${isAr ? fiche.lessonTitleAr : fiche.lessonTitleFr}}
${isAr
  ? `\\textbf{الغلاف الزمني الإجمالي :} ${fiche.hoursGlobal} (${fiche.sessionsDistribution.activitiesHours} أنشطة | ${fiche.sessionsDistribution.courseHours} بناء الدرس | ${fiche.sessionsDistribution.exercisesHours} تمارين | ${fiche.sessionsDistribution.ticeHours} TICE) \\\\`
  : `\\textbf{Enveloppe horaire globale :} ${fiche.hoursGlobal} (${fiche.sessionsDistribution.activitiesHours} Activités | ${fiche.sessionsDistribution.courseHours} Cours | ${fiche.sessionsDistribution.exercisesHours} Exercices | ${fiche.sessionsDistribution.ticeHours} TICE) \\\\`}
\\textbf{${isMission ? "Attendus du programme (BOEN) :" : isAr ? "القدرات المنتظرة (التوجيهات التربوية 2007) :" : "Capacités attendues (OP 2007) :"}}
\\begin{itemize}
${(isAr ? fiche.expectedCapacitiesAr : fiche.expectedCapacitiesFr).map((c) => `  \\item ${c}`).join("\n")}
\\end{itemize}

% [SYNC_SECTION:EXERCISES]
\\subsection*{1. ${isAr ? fiche.introductoryActivity.titleAr : fiche.introductoryActivity.titleFr}}
\\noindent ${isAr ? fiche.introductoryActivity.problemContextAr : fiche.introductoryActivity.problemContextFr}
\\begin{enumerate}
${(isAr ? fiche.introductoryActivity.questionsAr : fiche.introductoryActivity.questionsFr).map((q) => `  \\item ${q}`).join("\n")}
\\end{enumerate}

\\subsection*{2. ${isAr ? "المتن النظري للدرس، المبرهنات والأمثلة المحلولة" : "Contenu Intégral du Cours, Théorèmes \\& Exemples Résolus"}}
${fiche.fullCourseContent
  .map(
    (sec) =>
      // العناوين المخزنة تبدأ أحياناً بترقيم روماني (I. II. ...): لا نضيف ترقيماً ثانياً
      `\\subsubsection*{${(() => {
        const secTitle = isAr ? sec.titleAr : sec.titleFr;
        return /^\s*[IVX]+\s*[.\-–)]/.test(secTitle) ? secTitle : `${sec.sectionNum}. ${secTitle}`;
      })()}}\n` +
      sec.definitions
        .map((d) =>
          isAr
            ? `\\noindent\\textbf{تعريف (${d.termAr}) :} ${d.contentAr}\\\\`
            : `\\noindent\\textbf{Définition (${d.termFr}) :} ${d.contentFr}\\\\`
        )
        .join("\n") +
      "\n" +
      sec.theorems
        .map((t) => {
          // البرهان متوفر بالفرنسية فقط: لا يُدرج في الجذاذة العربية حتى لا تختلط اللغتان
          const name = isAr ? t.nameAr : t.nameFr;
          const statement = isAr ? t.statementAr : t.statementFr;
          const proof = !isAr && t.proofFr ? t.proofFr : "";
          const label = isAr ? "مبرهنة" : "Théorème";
          return latexPackageTheme === "TCOLORBOX"
            ? `\\begin{exoBox}{${label} : ${name}}\n${statement}${proof ? `\n\\par\\smallskip\\textit{Démonstration :} ${proof}` : ""}\n\\end{exoBox}`
            : `\\noindent\\textbf{${label} (${name}) :} ${statement}${proof ? `\\\\ \\textit{Démonstration :} ${proof}` : ""}`;
        })
        .join("\n\\vspace{0.2cm}\n")
  )
  .join("\n\n\\vspace{0.25cm}\n")}

\\subsection*{3. ${isAr ? "الجدول الديداكتيكي لتدبير المحطات الخمس للدرس" : "Grille d'Ingénierie Didactique (5 phases)"}}
\\begin{center}
\\renewcommand{\\arraystretch}{1.25}
\\begin{tabular}{|p{3.2cm}|p{5.5cm}|p{5.5cm}|p{2.2cm}|}
\\hline
${isAr ? "\\textbf{المرحلة والمدة} & \\textbf{مهام الأستاذ} & \\textbf{مهام المتعلم} & \\textbf{صيغ العمل} \\\\" : "\\textbf{Phase / Durée} & \\textbf{Rôle du Professeur} & \\textbf{Activité de l'Élève} & \\textbf{Modalités} \\\\"}
\\hline
${fiche.didacticSteps
  .map((st) =>
    isAr
      ? `\\textbf{${st.phaseAr}} (${st.durationMinutes} د) & ${st.teacherRoleAr} & ${st.studentRoleAr} & ${st.modalitiesAr} \\\\ \\hline`
      : `\\textbf{${st.phaseFr}} (${st.durationMinutes} min) & ${st.teacherRoleFr} & ${st.studentRoleFr} & ${st.modalitiesFr} \\\\ \\hline`
  )
  .join("\n")}
\\end{tabular}
\\end{center}
${
  includeTICE
    ? isAr
      ? `\n\\subsection*{4. ${fiche.ticeIntegration.pythonScript.titleAr}}\n\\begin{verbatim}\n${fiche.ticeIntegration.pythonScript.code}\n\\end{verbatim}`
      : `\n\\subsection*{4. ${fiche.ticeIntegration.geogebraActivity.titleFr} \\& Python}\n\\noindent ${fiche.ticeIntegration.geogebraActivity.goalFr}\n\\begin{verbatim}\n${fiche.ticeIntegration.pythonScript.code}\n\\end{verbatim}`
    : ""
}

% [SYNC_SECTION:SOLUTIONS]
${(() => {
  const test = isAr ? fiche.formativeEvaluation.testExerciseAr : fiche.formativeEvaluation.testExerciseFr;
  return `\\subsection*{5. ${isAr ? fiche.formativeEvaluation.titleAr : fiche.formativeEvaluation.titleFr}}
\\noindent\\textbf{${test.statement}}
\\begin{enumerate}
${test.questions.map((q, idx) => `  \\item ${q} \\hfill \\textbf{[${test.markingScheme?.[idx] || (isAr ? "1 ن" : "1 pt")}]}`).join("\n")}
\\end{enumerate}`;
})()}`;
      })()
    : activeModule === "DIAGNOSTIC"
    ? (() => {
        const diagModel = examModel === "B" ? "B" : "A";
        const diag = generateMoroccanDiagnosticPaper(track.code, diagDuration, diagModel);
        const exLatex = diag.directExercises
          .map((ex) => {
            const inner = `${isAr ? "" : `\\noindent\\textit{Prérequis ciblé : ${ex.prerequisiteFr}}\n`}\\begin{enumerate}\n${(isAr ? ex.questionsAr : ex.questionsFr)
              .map((q) => `  \\item \\textbf{${q.label}} ${q.text} \\hfill \\textbf{[${q.points}]}`)
              .join("\n")}\n\\end{enumerate}`;
            // العنوان المخزن يبدأ أحياناً بـ «Exercice N :» فلا نكرره
            const rawTitle = isAr ? ex.titleAr : ex.titleFr;
            const cleanTitle = rawTitle.replace(/^\s*(?:Exercice|التمرين)\s*\d+\s*[:：]\s*/u, "").replace(/\s*\(\s*\d+(?:[.,]\d+)?\s*(?:points?|pts?|نقط|نقطة|ن)\s*\)\s*$/u, "");
            const exHead = `${isAr ? "التمرين" : "Exercice"} ${ex.number} : ${cleanTitle} (${ex.totalPoints} ${isAr ? "ن" : "pts"})`;
            if (latexPackageTheme === "TCOLORBOX") {
              return `\\begin{exoBox}{${exHead}}\n${inner}\n\\end{exoBox}`;
            }
            return `\\subsection*{${exHead}}\n${inner}`;
          })
          .join("\n\\vspace{0.25cm}\n");

        const synthInner =
          `\\noindent\\textit{${isAr ? diag.synthesisProblem.contextAr : diag.synthesisProblem.contextFr}}\n` +
          (isAr ? diag.synthesisProblem.partsAr : diag.synthesisProblem.partsFr)
            .map(
              (p) =>
                `\\subsubsection*{${p.partTitle} (${p.points} ${isAr ? "ن" : "pts"})}\n\\begin{enumerate}\n${p.questions
                  .map((q) => `  \\item ${q}`)
                  .join("\n")}\n\\end{enumerate}`
            )
            .join("\n\\vspace{0.15cm}\n");

        const synthTitle = (isAr ? diag.synthesisProblem.titleAr : diag.synthesisProblem.titleFr).replace(
          /\s*\(\s*\d+(?:[.,]\d+)?\s*(?:points?|pts?|نقط|نقطة|ن)\s*\)\s*$/u,
          ""
        );
        const synthHead = `${synthTitle} (${diag.synthesisProblem.totalPoints} ${isAr ? "ن" : "pts"})`;
        const synthLatex =
          latexPackageTheme === "TCOLORBOX" && tcolorboxConfig.applyToComplexProblems
            ? `\\begin{problemeComplexeBox}{${synthHead}}\n${synthInner}\n\\end{problemeComplexeBox}`
            : `\\subsection*{${synthHead}}\n${synthInner}`;

        return `% ============================================================================
% [SYNC_SECTION:HEADER]
% TEST DIAGNOSTIQUE COMPLET & GRILLE DE REMÉDIATION
% ============================================================================
${renderLatexCartouche(diagModel)}

% [SYNC_SECTION:SPEC_TABLE]
\\section*{${isAr
  ? `${diag.titleAr} (المدة : ${diag.duration} — عتبة التحكم : ${diag.masteryThresholdPercent}\\%)`
  : `${diag.titleFr} (Durée : ${diag.duration} — Seuil de maîtrise : ${diag.masteryThresholdPercent}\\%)`}}
\\textbf{${isAr ? "المكتسبات القبلية الأساسية المستهدفة :" : "Prérequis fondamentaux évalués :"}}
\\begin{itemize}
${(isAr && track.prereqsAr?.length ? track.prereqsAr : track.prereqsFr).map((p) => `  \\item ${p}`).join("\n")}
\\end{itemize}

% [SYNC_SECTION:EXERCISES]
\\subsection*{${isAr ? "الجزء الأول : أسئلة متعددة الاختيارات لتشخيص التمثلات (4.0 ن)" : "Partie I : QCM de Diagnostic des Représentations (4.0 pts)"}}
\\begin{enumerate}
${diag.qcmItems
  .map(
    (item) =>
      `  \\item \\textbf{${isAr ? item.questionAr : item.questionFr}} \\hfill \\textbf{[${item.points} ${isAr ? "ن" : "pt"}]}\n  \\newline ${(isAr ? item.optionsAr : item.optionsFr).map((o) => `(\\textbf{${o.code}}) ${o.text}`).join(" \\quad | \\quad ")}`
  )
  .join("\n")}
\\end{enumerate}

\\vspace{0.25cm}
${exLatex}

% [SYNC_SECTION:SYNTHESIS_PROBLEM]
\\vspace{0.25cm}
${synthLatex}

% [SYNC_SECTION:SOLUTIONS]
\\newpage
\\section*{${isAr ? "عناصر الإجابة وشبكة التحليل الديداكتيكي للتعثرات وخطة الدعم" : "Grille de Correction Détaillée, Analyse Didactique des Erreurs \\& Plan de Remédiation"}}
\\begin{center}
\\renewcommand{\\arraystretch}{1.25}
\\begin{tabular}{|c|p{4.8cm}|p{5.2cm}|p{4.8cm}|}
\\hline
${isAr ? "\\textbf{السؤال} & \\textbf{الجواب والتعليل} & \\textbf{الخطأ الشائع ومصدره} & \\textbf{خطة الدعم} \\\\" : "\\textbf{QCM} & \\textbf{Réponse \\& Justification} & \\textbf{Erreur Type \\& Obstacle} & \\textbf{Plan de Remédiation} \\\\"}
\\hline
${diag.qcmItems
  .map(
    (item, itemIdx) =>
      isAr
        ? `\\textbf{س ${itemIdx + 1}} (${item.correctCode}) & ${item.justificationAr} & ${item.commonErrorAr} & ${item.remediationPlanAr} \\\\ \\hline`
        : `\\textbf{QCM ${itemIdx + 1}} (${item.correctCode}) & ${item.justificationFr} & ${item.commonErrorFr} & ${item.remediationPlanFr} \\\\ \\hline`
  )
  .join("\n")}
\\end{tabular}
\\end{center}`;
      })()
    : `% ============================================================================
% [SYNC_SECTION:HEADER]
% RÉPARTITION ANNUELLE
% ============================================================================
${renderLatexCartouche()}

% [SYNC_SECTION:SPEC_TABLE]
\\section*{${isMission ? "Progression Annuelle \\& Calendrier AEFE" : isAr ? "التوزيع السنوي للبرنامج" : "Répartition Annuelle du Programme"} (${latexAmp(isAr ? track.labelAr : track.labelFr)})}

% [SYNC_SECTION:EXERCISES]
\\begin{center}
\\renewcommand{\\arraystretch}{1.2}
\\begin{tabular}{|c|p{6.5cm}|c|p{7.5cm}|}
\\hline
${isAr ? "\\textbf{الدورة} & \\textbf{الدرس} & \\textbf{الغلاف الزمني} & \\textbf{القدرات المنتظرة} \\\\" : `\\textbf{${isMission ? "Période" : "Semestre"}} & \\textbf{Chapitre} & \\textbf{Horaire} & \\textbf{Attendus} \\\\`}
\\hline
${allLessons
  .map(
    (l, idx) =>
      `${isMission ? `Période ${Math.min(5, Math.floor((idx / allLessons.length) * 5) + 1)}` : idx < Math.ceil(allLessons.length / 2) ? (isAr ? "الأولى" : "S1") : isAr ? "الثانية" : "S2"} & \\textbf{${isAr ? l.lessonAr : l.lessonFr}} & ${l.hours} & ${(isAr && l.capacitiesAr?.length ? l.capacitiesAr : l.capacitiesFr)[0]} \\\\ \\hline`
  )
  .join("\n")}
\\end{tabular}
\\end{center}`
}
${
  attachedPythonAlgorithms.length > 0
    ? `\n\\vspace{0.4cm}\n% [SYNC_SECTION:PYTHON_TICE]\n\\section*{${
        isMission || isPureFr
          ? "Annexe Algorithmique \\& Programmation Python (TICE)"
          : "ملحق البرمجة والخوارزميات الرياضية بلغة Python (إدماج TICE)"
      }}\n` +
      attachedPythonAlgorithms
        .map(
          (algo, aIdx) =>
            `\\subsection*{${aIdx + 1}. ${
              isMission || isPureFr ? algo.titleFr : algo.titleAr
            } (${isMission || isPureFr ? algo.levelBadgeFr : algo.levelBadgeAr})}\n\\noindent\\textit{${
              isMission || isPureFr ? algo.objectiveFr : algo.objectiveAr
            }}\n\\begin{verbatim}\n${algo.pythonCode}\n\\end{verbatim}\n\\begin{enumerate}\n` +
            (isMission || isPureFr
              ? algo.pedagogicalQuestionsFr
              : algo.pedagogicalQuestionsAr
            )
              .map((q: string) => `  \\item ${q}`)
              .join("\n") +
            `\n\\end{enumerate}` +
            (includeDetailedSolutions
              ? `\n\\noindent\\textbf{${
                  isMission || isPureFr
                    ? "Sortie console attendue :"
                    : "المخرج العددي المتوقع :"
                }} ${
                  isMission || isPureFr
                    ? algo.expectedOutputFr
                    : algo.expectedOutputAr
                }`
              : "")
        )
        .join("\n\\vspace{0.25cm}\n")
    : ""
}
${
  params.includeInteractiveQrFooter !== false && params.interactiveExamUrl
    ? `\n\\vspace{0.4cm}\n\\noindent\\fbox{\\parbox{0.97\\textwidth}{\\footnotesize \\textbf{${
        isMission || isPureFr
          ? "Version Interactive en Ligne du Devoir \\& Auto-Correction Immédiate (QR Code) :"
          : "النسخة التفاعلية الرقمية للفرض والتصحيح الآلي الفوري (QR Code) :"
      }} \\newline \\texttt{${params.interactiveExamUrl.replace(/([%&#_])/g, "\\$1")}}}}`
    : ""
}

\\end{document}`
  );
}
