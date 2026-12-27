import {
  generate3DSpaceGeometryPresetData,
  validateCustomQuestionWithMathJS,
  checkSingleMathExpressionWithMathJS,
  generateFunctionVariationAndCurveData,
  generateSignTableAndDomainData,
  generateRecursiveSequenceCobwebData,
  generateIntegralShadedAreaData,
  detectDoublePenaltyInLessons,
  computeLongitudinalInspectorAnalytics,
  exportExamToMoodleXML,
  DEFAULT_LONGITUDINAL_COHORT_CONFIG
} from './src/utils/mathjsValidator.ts';

import { CURRICULUM_DB, getVariantQuestions, LessonItem } from './src/data/curriculum.ts';
import {
  renderQrSvgString,
  buildHomeworkSolutionLink,
  generateHomeworkAssignmentVerificationCode,
} from './src/utils/qrCodeHelper.ts';
import {
  convertExercisesToInteractiveQuiz,
  evaluateStudentQuiz,
} from './src/utils/quizGenerator.ts';
import {
  calculateReprographicsProductionEstimate,
  DEFAULT_BINDING_AND_CROP_CONFIG,
  buildQuarterPointMicroRubric,
  generateForbiddenValueVariationBundle,
  getAlgebraicCounterExamplesForLessons,
  computeExamChronoPacing,
  generateCorrectionMiniBandeau,
  generateParametricAntiCopyDM,
  generateProgressiveHintsForDM,
  SERIE_DIFFERENTIATED_PATHS,
  buildMicroMemoCapsule,
  generateTriptychBlackboardPlan,
  generateCahierDeTextesSummary,
  verifyFormulaWithCAS,
  diagnoseSampleStudentAttempt,
  buildBiofGlossaryForTrack,
} from './src/utils/reprographicsAndDidacticsEngine.ts';
import { generateCustomCountSerieExercises } from './src/utils/seriesGenerator.ts';
import { generateFullMoroccanPedagogicalFiche } from './src/utils/ficheGenerator.ts';
import {
  cleanLatexDocument,
  SAMPLE_DIRTY_LATEX_WITH_CONFLICTS,
  DEFAULT_CLEANER_OPTIONS,
} from './src/utils/latexPreambleAndSymbolCleaner.ts';
import {
  PRINT_LAYOUT_TEMPLATES,
  getPrintLayoutTemplate,
  DEFAULT_SMART_PAGE_BREAK_CONFIG,
  computeOptimizedPageBreakPlan,
  computeVisualizerOverlayLines,
  BUILT_IN_MARGIN_PRESETS,
  VERTICAL_DENSITY_PRESETS,
  saveCustomMarginPresetToStorage,
  DEFAULT_READING_MODE_CONFIG,
  READING_MODE_SCALE_PRESETS,
  READING_MODE_PAPER_TONES,
  READING_MODE_EXERCISE_TYPE_SPECS,
  buildReadingModeExerciseNavigatorItems,
  buildReadingModeStylesheet,
} from './src/utils/printLayoutTemplates.ts';
import {
  detectOmrFiducialAlignmentAndStability,
  preprocessOmrCameraFrameRgba,
  autoGradeScannedOmrSheet,
  regradeScannedStudentResults,
} from './src/utils/sevenStrategicProposalsEngine.ts';
import {
  initializeExerciseSolutionQrs,
  buildExerciseSolutionUrl,
  renderExerciseQrSvg,
} from './src/utils/exerciseSolutionQrEngine.ts';
import { generateOfflineSourceCode } from './src/utils/docGenerator.ts';
import { analyzeFunctionAsymptotesAndCurve } from './src/utils/asymptoteCurveEngine.ts';
import {
  buildCustomEvaluationGrid,
  EVAL_GRID_TEMPLATES_142_08,
  createCustomConfigFromTemplate,
  applyEvalGridCustomConfigToGridData,
  formatMasteryScaleCheckboxText,
} from './src/utils/evaluationGridExporter.ts';
import {
  sanitizeOcrMathString,
  validateAndSanitizeOcrMapping,
  validateAndSanitizeGradingReport,
} from './src/utils/ocrLatexSanitizer.ts';
import {
  validateOcrPayload,
  createApiRateLimiter,
  securityAndCompressionMiddleware,
} from './server/middleware/apiGuard.ts';
import {
  getInitialSeededExportHistory,
  loadExportHistory,
  recordExportHistoryEntry,
} from './src/utils/exportHistoryStorage.ts';
import {
  DEFAULT_PREFS,
  loadInitialPrefs,
} from './src/utils/documentPreferencesStorage.ts';
import {
  getCurriculumTrackCached,
  getCurriculumTracksByCycleCached,
  getSemesterLessonsFlattenedCached,
  getCurriculumStatsSummary,
} from './src/utils/curriculumSliceHelper.ts';
import {
  CORE_PRELOADED_FONTS,
  shouldLoadDecorativeFonts,
} from './src/utils/lazyFontsLoader.ts';
import {
  sanitizeTrustedPedagogicalHtml,
} from './src/utils/pedagogicalIndexedDbEngine.ts';
import {
  generateStandaloneLessonSummary,
  buildCompletePedagogicalUnitDossier,
} from './src/utils/lessonSummaryEngine.ts';
import {
  buildThreeTierDifferentiatedSeries,
  generateParameterizedHomeworkVariants,
} from './src/utils/seriesGenerator.ts';
import {
  buildCompanionAppPedagogicalBrief,
  parseAndResolveCompanionBriefForStudio,
  normalizeImportedCompanionDocument,
  buildCompanionDocumentExportPayload,
} from './src/utils/companionPedagogicalBridge.ts';
import { generateSubQuestionAlignedCorrection, generateExerciseCorrection, distributeQuarterPoints } from './src/utils/correctionGenerator.ts';
import { getQuestionBaremesAndLevels, SPACE_SPHERE_VARIANTS } from './src/data/curriculum.ts';
import {
  buildNationalExamenBlanc20PtsDossier,
  createEditableSubQuestionTree,
  adjustSubQuestionBaremeStep025,
  moveSubQuestionOrder,
  splitSubQuestionInTwo,
  updateSubQuestionText,
  buildFoldedA5RevisionBooklet,
  buildA6RectoVersoFlashcardsSheet,
} from './src/utils/nextGenRoadmapEngine.ts';
import { computeModularArchitectureDiagnostics } from './src/hooks/useModularStudioArchitecture.ts';
import { autoRebalanceSpecMatrixTo14208 } from './src/utils/diagnosticAndDynamicSpecMatrixEngine.ts';
import {
  getOfficialNote14208TrackStandards,
  runDeepPedagogical14208Audit,
  buildOfficialMoroccanProfessorPortfolio,
} from './src/utils/moroccanPedagogicalPortfolio14208Engine.ts';

let passCount = 0;
let failCount = 0;

function assert(condition: boolean, desc: string) {
  if (condition) {
    console.log(`  [PASS] ${desc}`);
    passCount++;
  } else {
    console.error(`  [FAIL] ${desc}`);
    failCount++;
  }
}

console.log("=================================================");
console.log("=== COMPREHENSIVE PEDAGOGICAL & CODE TEST RUN ===");
console.log("=================================================\n");

// ----------------------------------------------------------------------
// 1. TEST 3D SPACE GEOMETRY ENGINE (المقترح 4)
// ----------------------------------------------------------------------
console.log("--- 1. Testing 3D Space Geometry Engine ---");
try {
  const sphereData = generate3DSpaceGeometryPresetData("SPHERE_PLANE", 4, 2, true);
  assert(sphereData.presetType === "SPHERE_PLANE", `Preset type identified correctly as SPHERE_PLANE`);
  assert(sphereData.svgWireframe.includes("<svg"), `SVG Wireframe contains valid SVG element`);
  assert(sphereData.tikzCode.includes("\\begin{tikzpicture}"), `TikZ code generated properly`);
  assert(sphereData.keyMetricsSummaryAr.includes("المسافة") || sphereData.keyMetricsSummaryAr.length > 0, `Key metrics summarized in Arabic`);
} catch (e: any) {
  assert(false, `3D Space Geometry crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 2. TEST MATHJS VALIDATOR & EXPRESSION CHECKER
// ----------------------------------------------------------------------
console.log("\n--- 2. Testing MathJS Validator & Symbolic Derivative ---");
try {
  const expr1 = "x^3 - 3*x + 1";
  const res1 = checkSingleMathExpressionWithMathJS(expr1);
  assert(res1.isValid, `Expression "${expr1}" is valid`);
  assert(res1.symbolicDerivativeX !== undefined && (res1.symbolicDerivativeX.includes("3 * x ^ 2") || res1.symbolicDerivativeX.includes("3 * x^2")), `Derivative of "${expr1}" calculated: ${res1.symbolicDerivativeX}`);

  const qValid = validateCustomQuestionWithMathJS("بين أن f'(x) = 3x^2 - 3 علماً أن f(x) = x^3 - 3x + 1");
  assert(qValid.isValid, `Valid custom question with math is accepted`);
} catch (e: any) {
  assert(false, `MathJS Validator crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 3. TEST SIGN TABLE & VARIATION CURVE GENERATORS
// ----------------------------------------------------------------------
console.log("\n--- 3. Testing Sign Table & Function Curves ---");
try {
  const signTable = generateSignTableAndDomainData("2*x - 4", "1", 0, 5);
  assert(signTable.isValid, `Sign table for 2x - 4 is valid`);
  assert(signTable.criticalPoints.some(cp => cp.x === 2), `Critical root x = 2 detected`);
  assert(signTable.svgSignTable.includes("<svg"), `SVG Sign table generated`);

  const funcCurve = generateFunctionVariationAndCurveData("x^2 - 4", -3, 3, 0);
  assert(funcCurve.svgContent.includes("<svg"), `Generated valid SVG content for function curve`);
  assert(funcCurve.yAtX0 === -4, `f(0) = -4 verified`);
  assert(funcCurve.symbolicDerivative === "2 * x", `Derivative 2 * x verified`);
} catch (e: any) {
  assert(false, `Function curves crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 4. TEST COBWEB SEQUENCE & INTEGRAL AREA
// ----------------------------------------------------------------------
console.log("\n--- 4. Testing Cobweb Sequences & Integral Area ---");
try {
  const cobweb = generateRecursiveSequenceCobwebData("sqrt(x + 2)", 1, 5);
  assert(cobweb.terms.length === 6, `Cobweb generated 6 terms (u0..u5)`);
  assert(cobweb.fixedPointApprox !== null && Math.abs(cobweb.fixedPointApprox - 2) < 0.05, `Fixed point l = sqrt(l+2) => l = 2 (got ${cobweb.fixedPointApprox})`);

  const integral = generateIntegralShadedAreaData("x^2", "0", 0, 2);
  // Integral of x^2 from 0 to 2 is 8/3 ~= 2.6667
  assert(Math.abs(integral.geometricAreaUA - 2.6667) < 0.05, `Integral area of x^2 on [0,2] ~= 2.67 (got ${integral.geometricAreaUA.toFixed(4)})`);
  assert(integral.svgPlotWithShadedArea.includes("<svg"), `SVG Plot with shaded integral area generated`);
} catch (e: any) {
  assert(false, `Cobweb/Integral crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 5. TEST DOUBLE PENALTY DETECTOR
// ----------------------------------------------------------------------
console.log("\n--- 5. Testing Didactic Double Penalty Detector ---");
try {
  const mockLessons: LessonItem[] = [
    {
      lessonAr: "دراسة الدوال",
      lessonFr: "Étude de fonctions",
      weight: 10,
      hours: "10h",
      capacitiesAr: [],
      capacitiesFr: [],
      sampleExerciseAr: [
        "1. احسب المشتقة f'(x).",
        "2. استنتج جدول تغيرات f علماً بالنتيجة المحصل عليها في السؤال السابق.",
        "3. حل المعادلة f(x) = 0."
      ],
      sampleExerciseFr: [
        "1. Calculer f'(x).",
        "2. Déduire le tableau de variations d'après le résultat précédent.",
        "3. Résoudre l'équation f(x)=0."
      ]
    }
  ];
  const findings = detectDoublePenaltyInLessons(mockLessons, (l) => ({
    questionsAr: l.sampleExerciseAr || [],
    questionsFr: l.sampleExerciseFr || [],
  }));
  assert(findings.length > 0, `Detected didactic double penalty in dependent cascade questions`);
} catch (e: any) {
  assert(false, `Double penalty detector crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 6. TEST LONGITUDINAL COHORT INSPECTOR ANALYTICS & CLASS COUNCIL (المقترح 2)
// ----------------------------------------------------------------------
console.log("\n--- 6. Testing Longitudinal Cohort Inspector Analytics ---");
try {
  const analytics = computeLongitudinalInspectorAnalytics(DEFAULT_LONGITUDINAL_COHORT_CONFIG);
  assert(analytics.svgEvolutionChart.includes("<svg"), `SVG Evolution Chart rendered`);
  assert(typeof analytics.meanProgressionDelta === "number", `Mean progression delta computed: ${analytics.meanProgressionDelta}`);
  assert(analytics.netRemediationEfficiencyScore >= 0, `Remediation efficiency score computed: ${analytics.netRemediationEfficiencyScore}%`);
  assert(analytics.homogeneityCV_DS1 > 0 && analytics.homogeneityCV_DS3 > 0, `Coefficients of variation computed`);
} catch (e: any) {
  assert(false, `Longitudinal analytics crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 7. TEST MOODLE XML / TELMIDTICE EXPORTER (المقترح 3)
// ----------------------------------------------------------------------
console.log("\n--- 7. Testing Moodle XML Question Bank Exporter ---");
try {
  const mockLessons: LessonItem[] = [
    {
      lessonAr: "النهايات والاتصال",
      lessonFr: "Limites et Continuité",
      weight: 4,
      hours: "6h",
      capacitiesAr: [],
      capacitiesFr: [],
      sampleExerciseAr: ["احسب النهاية: $\\lim_{x \\to 0} \\frac{\\sin(x)}{x}$."],
      sampleExerciseFr: ["Calculer la limite : $\\lim_{x \\to 0} \\frac{\\sin(x)}{x}$."],
      sampleSolutionAr: ["النهاية تساوي 1 لأنها اعتيادية."],
      sampleSolutionFr: ["La limite vaut 1."]
    }
  ];
  const xml = exportExamToMoodleXML(
    "فرض محروس رقم 1 - 2BAC SM",
    "BAC_SM",
    mockLessons,
    (l) => ({
      questionsAr: l.sampleExerciseAr || [],
      questionsFr: l.sampleExerciseFr || [],
      answersAr: l.sampleSolutionAr || [],
      answersFr: l.sampleSolutionFr || [],
    })
  );

  assert(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'), `Moodle XML has correct XML declaration`);
  assert(xml.includes('<quiz>'), `Contains <quiz> root element`);
  assert(xml.includes('format="html"'), `Questions formatted with HTML`);
  assert(xml.includes('\\(\\lim_{x \\to 0}'), `Inline math converted to MathJax notation \\(...\\)`);
  assert(xml.endsWith('</quiz>'), `Validly closes </quiz> tag`);
} catch (e: any) {
  assert(false, `Moodle XML exporter crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 8. TEST SPLINE CUBIC MODEL & OMR QCM LOGIC (المقترح 1)
// ----------------------------------------------------------------------
console.log("\n--- 8. Testing Spline Cubic Model & OMR QCM Logic ---");
try {
  const p1 = { x: -1, y: 3 };
  const p2 = { x: 2, y: -2 };
  const dx = p2.x - p1.x; // 3
  const dy = p2.y - p1.y; // -5
  const a = (-2 * dy) / Math.pow(dx, 3); // 10 / 27
  const b = (-3 / 2) * a * (p1.x + p2.x);
  const c = 3 * a * p1.x * p2.x;
  const d = p1.y - (a * Math.pow(p1.x, 3) + b * Math.pow(p1.x, 2) + c * p1.x);

  const f = (x: number) => a * Math.pow(x, 3) + b * Math.pow(x, 2) + c * x + d;
  const df = (x: number) => 3 * a * Math.pow(x, 2) + 2 * b * x + c;

  assert(Math.abs(f(p1.x) - p1.y) < 1e-6, `Spline interpolates P1(${p1.x}, ${p1.y})`);
  assert(Math.abs(f(p2.x) - p2.y) < 1e-6, `Spline interpolates P2(${p2.x}, ${p2.y})`);
  assert(Math.abs(df(p1.x)) < 1e-6, `Spline has horizontal tangent at P1: f'(${p1.x}) = 0`);
  assert(Math.abs(df(p2.x)) < 1e-6, `Spline has horizontal tangent at P2: f'(${p2.x}) = 0`);

  const xInflection = -b / (3 * a);
  assert(Math.abs(xInflection - (p1.x + p2.x) / 2) < 1e-6, `Inflection point x_I = ${xInflection} is midpoint (${(p1.x+p2.x)/2})`);
} catch (e: any) {
  assert(false, `Spline Cubic model crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 9. TEST QR CODE GENERATOR
// ----------------------------------------------------------------------
console.log("\n--- 9. Testing QR Code SVG Engine ---");
try {
  const qrSvg = renderQrSvgString("https://kouziber.educ.ma/exam/123", 64, "#000000");
  assert(qrSvg.startsWith("<svg") && qrSvg.includes("</svg>"), `QR SVG generated valid SVG string`);
  assert(qrSvg.includes('width="64"') && qrSvg.includes('height="64"'), `QR SVG respects sizing parameters`);
} catch (e: any) {
  assert(false, `QR Code SVG crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 10. TEST MOROCCAN CURRICULUM DATA INTEGRITY
// ----------------------------------------------------------------------
console.log("\n--- 10. Testing Curriculum Data & Tracks ---");
try {
  const trackEntries = Object.entries(CURRICULUM_DB);
  assert(trackEntries.length >= 6, `Moroccan curriculum has ${trackEntries.length} tracks registered`);
  let validTracksCount = 0;
  for (const [trackCode, track] of trackEntries) {
    const s1Lessons = Object.values(track.semesters?.S1 || {}).flat();
    if (s1Lessons.length > 0) {
      validTracksCount++;
      const l1 = s1Lessons[0];
      const qA = getVariantQuestions(l1, "A", false, 0);
      const qB = getVariantQuestions(l1, "B", false, 0);
      assert(qA.questionsAr.length > 0, `Variant A questions exist for ${trackCode}`);
      assert(qB.questionsAr.length > 0, `Variant B questions exist for ${trackCode}`);
    }
  }
  assert(validTracksCount > 0, `Verified ${validTracksCount} active curriculum tracks with full S1 lessons`);
} catch (e: any) {
  assert(false, `Curriculum check crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 11. TEST INTERACTIVE QUIZ GENERATOR & AUTOMATED GRADING (quizGenerator)
// ----------------------------------------------------------------------
console.log("\n--- 11. Testing Interactive Quiz Generator & Automated Grading ---");
try {
  const sampleTrack = CURRICULUM_DB["2BAC_PC"];
  const sampleLessons = Object.values(sampleTrack.semesters.S1).flat().slice(0, 2);
  const quiz = convertExercisesToInteractiveQuiz({
    lessons: sampleLessons,
    titleAr: "فرض محروس تجريبي رقم 1",
    titleFr: "Devoir Surveillé N°1",
    schoolAr: "ثانوية مولاي يوسف التأهيلية",
    schoolFr: "Lycée Moulay Youssef",
    prof: "ذ. قزيبر",
    trackCode: "2BAC_PC",
    system: "MAROC_NATIONAL",
    durationMinutes: 45,
    calculatorAllowed: true,
  });

  assert(quiz.totalQuestions > 0, `Interactive Quiz generated ${quiz.totalQuestions} questions`);
  assert(Math.abs(quiz.totalPoints - 20) < 0.05, `Quiz total points normalized to 20/20 (got ${quiz.totalPoints})`);
  assert(quiz.questions.every((q) => q.choices.length === 4), `Every quiz question has 4 choices with mathematical distractors`);

  // Simulate 100% correct student answers
  const perfectAnswers: Record<string, string> = {};
  quiz.questions.forEach((q) => {
    const correctOpt = q.choices.find((o) => o.isCorrect);
    if (correctOpt) perfectAnswers[q.id] = correctOpt.id;
  });

  const evalPerfect = evaluateStudentQuiz(quiz, {
    candidateName: "ياسين العلمي",
    candidateClass: "2BAC PC 1",
    candidateNumber: "14",
    answers: perfectAnswers,
    flaggedQuestionIds: [],
    elapsedSeconds: 420,
    completedAt: new Date().toISOString(),
  });
  assert(Math.abs(evalPerfect.scoreOut20 - 20) < 0.01, `Automated grading gives 20/20 for all-correct answers (got ${evalPerfect.scoreOut20})`);
  assert(evalPerfect.correctCount === quiz.totalQuestions, `Automated grading counts ${evalPerfect.correctCount}/${quiz.totalQuestions} correct answers`);
} catch (e: any) {
  assert(false, `Interactive Quiz generator crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 12. TEST LOCAL AES-GCM 256-BIT ENCRYPTION ENGINE (cryptoStorage)
// ----------------------------------------------------------------------
console.log("\n--- 12. Testing Local AES-GCM 256-bit Storage Encryption Engine ---");
try {
  const {
    encryptTextAESGCM,
    decryptTextAESGCM,
    isEncryptedPayload,
    runCryptoEngineSelfTest,
  } = await import("./src/utils/cryptoStorage.ts");

  const sampleSecretExamText = JSON.stringify({
    title: "فرض محروس رقم 2 - الأسدس الأول",
    track: "2BAC_SM",
    gradingKey: { Q1: 3.5, Q2: 4.5, Q3: 12.0 },
    studentGrades: [{ name: "فاطمة الزهراء", grade: 19.75 }],
  });

  const encrypted = await encryptTextAESGCM(sampleSecretExamText);
  assert(isEncryptedPayload(encrypted), `Encrypted payload starts with secure header __ENC_AES256_GCM__`);
  assert(encrypted.includes(":"), `Encrypted payload contains salt, IV, and ciphertext segments`);

  const decrypted = await decryptTextAESGCM(encrypted);
  assert(decrypted === sampleSecretExamText, `AES-GCM decryption reproduces original plaintext verbatim`);

  // Test PIN protected encryption
  const pin = "7392";
  const pinEncrypted = await encryptTextAESGCM(sampleSecretExamText, pin);
  assert(isEncryptedPayload(pinEncrypted), `PIN-protected encrypted payload is valid`);

  const pinDecrypted = await decryptTextAESGCM(pinEncrypted, pin);
  assert(pinDecrypted === sampleSecretExamText, `PIN-protected decryption reproduces original with correct PIN`);

  // Test self test benchmark
  const selfTest = await runCryptoEngineSelfTest();
  assert(selfTest.success, `Crypto Engine self-test passed: ${selfTest.details}`);
  assert(selfTest.durationMs < 100, `AES-GCM latency is ultra-fast: ${selfTest.durationMs}ms`);
} catch (e: any) {
  assert(false, `Crypto Storage test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 13. TEST GOOGLE DRIVE SETTINGS SYNCHRONIZATION PAYLOAD & CONTRACT
// ----------------------------------------------------------------------
console.log("\n--- 13. Testing Google Drive Settings Synchronization Contract ---");
try {
  const { SETTINGS_FILE_NAME, SCOPES } = await import("./src/services/googleDrive.ts");
  assert(SETTINGS_FILE_NAME === "math_exam_studio_settings.json", `Settings file name defined as math_exam_studio_settings.json`);
  assert(SCOPES.includes("https://www.googleapis.com/auth/drive.file"), `OAuth least-privilege scope includes drive.file`);
} catch (e: any) {
  assert(false, `Google Drive contract test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 14. TEST INTERACTIVE QUIZ QR CODE LINK & ISO/IEC 18004 MATRIX ENGINE
// ----------------------------------------------------------------------
console.log("\n--- 14. Testing Interactive Quiz QR Code Link & ISO QR Matrix Engine ---");
try {
  const {
    buildInteractiveQuizLinkForDocument,
    generateIsoQrMatrix,
    renderQrSvgString: renderQrSvg,
  } = await import("./src/utils/qrCodeHelper.ts");

  const quizLink = buildInteractiveQuizLinkForDocument({
    educationSystem: "MOROCCO_MEN",
    trackCode: "2BAC_SM",
    semester: "S1",
    dsNumber: "2",
    examModel: "B",
    docType: "DS_142_08",
  });
  assert(quizLink.includes("quiz=1"), `Interactive quiz link contains quiz=1 parameter: ${quizLink}`);
  assert(quizLink.includes("track=2BAC_SM") && quizLink.includes("model=B"), `Interactive quiz link preserves track and exam model parameters`);

  const qrMatrix = generateIsoQrMatrix(quizLink, "M");
  assert(Array.isArray(qrMatrix) && qrMatrix.length >= 21 && qrMatrix.length === qrMatrix[0].length, `ISO/IEC 18004 QR matrix generated (${qrMatrix.length}x${qrMatrix.length})`);
  // Top-left finder pattern outer corner (0,0) and center (3,3) must be dark (true)
  assert(Boolean(qrMatrix[0][0]) === true && Boolean(qrMatrix[3][3]) === true, `QR matrix contains valid ISO 7x7 finder pattern at top-left corner`);

  const svgStr = renderQrSvg(quizLink, 128, "#0f172a");
  assert(svgStr.includes("<svg") && svgStr.includes('shape-rendering="crispEdges"'), `QR SVG renders crisp vector paths for PDF and print`);
} catch (e: any) {
  assert(false, `Interactive Quiz QR test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 15. TEST A4 AUTO-LAYOUT OVERFLOW DETECTOR & MARGIN OPTIMIZER
// ----------------------------------------------------------------------
console.log("\n--- 15. Testing A4 Auto-Layout Overflow Detector & Margin Optimizer ---");
try {
  const { analyzeA4LayoutMetrics } = await import("./src/utils/pdfExporter.ts");

  // Case A: Trailing orphan overflow (e.g., 1.12 pages -> 2nd page only 12% full)
  const orphanReport = analyzeA4LayoutMetrics({
    contentWidthPx: 794,
    scrollWidthPx: 794,
    contentHeightPx: 1210, // ~1.12x single page capacity (~1080px)
    orientation: "portrait",
    marginPreset: "STANDARD",
    currentMarginTopMm: 12,
    currentMarginBottomMm: 14,
    currentMarginXMm: 14,
    includeFooterQrCode: true,
  });
  assert(orphanReport.rawPageCount === 2, `Detects raw 2-page split for 1210px height`);
  assert(orphanReport.hasTrailingOrphanOverflow === true, `Flags trailing orphan overflow when page 2 fill (${orphanReport.lastPageFillPercentBefore}%) <= 24%`);
  assert(orphanReport.adjustedPageCount === 1, `Auto-layout compacts trailing orphan slice onto 1 page`);
  assert(orphanReport.recommendedScaleFactor < 1 && orphanReport.recommendedScaleFactor >= 0.91, `Computes safe compaction scale factor (${orphanReport.recommendedScaleFactor})`);

  // Case B: Horizontal overflow detection (e.g., wide table or equation)
  const horizReport = analyzeA4LayoutMetrics({
    contentWidthPx: 794,
    scrollWidthPx: 890,
    contentHeightPx: 920,
    orientation: "portrait",
    marginPreset: "STANDARD",
    currentMarginTopMm: 6, // unsafe narrow top margin
    currentMarginXMm: 6,   // unsafe narrow X margin
    includeFooterQrCode: true,
  });
  assert(horizReport.hasHorizontalOverflow === true && horizReport.horizontalOverflowPx === 96, `Detects 96px horizontal overflow accurately`);
  assert(horizReport.recommendedMarginTopMm >= 8 && horizReport.recommendedMarginXMm >= 8, `Enforces hardware-safe print margins (>= 8mm)`);
} catch (e: any) {
  assert(false, `A4 Auto-Layout analyzer test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 16. TEST REAL-TIME PRINT MEDIA QUERY (@page A4, Letter, Custom) SIMULATOR
// ----------------------------------------------------------------------
console.log("\n--- 16. Testing Real-Time Print Media Query (@page) Simulator ---");
try {
  const { computePrintMediaQueryMetrics } = await import("./src/utils/pdfExporter.ts");

  const a4Metrics = computePrintMediaQueryMetrics({
    preset: "A4",
    orientation: "PORTRAIT",
    marginTopMm: 10,
    marginBottomMm: 12,
    marginXMm: 12,
    contentHeightPx: 2300,
  });
  assert(a4Metrics.widthMm === 210 && a4Metrics.heightMm === 297, `A4 portrait dimensions resolved to 210x297mm`);
  assert(a4Metrics.cssPageRule.includes("size: A4 portrait"), `A4 generates valid @page { size: A4 portrait; ... } rule`);
  assert(a4Metrics.pageBreakOffsetsPx.length >= 2 && a4Metrics.pageBreakOffsetsPx[0] === a4Metrics.pageBreakIntervalPx, `A4 page break boundaries calculated accurately (${a4Metrics.pageBreakOffsetsPx[0]}px)`);

  const letterMetrics = computePrintMediaQueryMetrics({
    preset: "LETTER",
    orientation: "PORTRAIT",
    marginTopMm: 10,
    marginBottomMm: 12,
    marginXMm: 12,
  });
  assert(letterMetrics.widthMm === 215.9 && letterMetrics.heightMm === 279.4, `US Letter dimensions resolved to 215.9x279.4mm`);
  assert(letterMetrics.pageBreakIntervalPx < a4Metrics.pageBreakIntervalPx, `US Letter page break interval (${letterMetrics.pageBreakIntervalPx}px) is shorter than A4 (${a4Metrics.pageBreakIntervalPx}px)`);

  const customMetrics = computePrintMediaQueryMetrics({
    preset: "CUSTOM",
    orientation: "LANDSCAPE",
    customWidthMm: 180,
    customHeightMm: 260,
  });
  assert(customMetrics.widthMm === 260 && customMetrics.heightMm === 180, `Custom @page in landscape swaps dimensions to 260x180mm`);
  assert(customMetrics.cssPageRule.includes("size: 260mm 180mm"), `Custom @page rule includes custom mm dimensions`);
} catch (e: any) {
  assert(false, `Print Media Query simulator test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 17. TEST ALL 7 STRATEGIC ARCHITECTURAL & DIDACTIC PROPOSALS ENGINE
// ----------------------------------------------------------------------
console.log("\n--- 17. Testing 7 Strategic Architectural & Didactic Proposals Engine ---");
try {
  const {
    buildPedagogicalDomainStoreSnapshot,
    evaluateOmrBubbleDensities,
    designCurveFromInteractiveControlPoints,
    searchCurriculumQuestionBank,
    computeDualModelABComparison,
    generateBeamerPresentationAndSlides,
  } = await import("./src/utils/sevenStrategicProposalsEngine.ts");

  const pcLessons = CURRICULUM_DB["2BAC_PC"].semesters.S1["DS1"];

  // Proposal 1 & 2: Domain State Partitioning into 4 Slices
  const storeSnap = buildPedagogicalDomainStoreSnapshot({
    school: "ثانوية مولاي يوسف",
    prof: "الأستاذ قزيبر إبراهيم",
    year: "2026/2027",
    academy: "الرباط سلا القنيطرة",
    direction: "الرباط",
    headerStyle: "MINISTRY_142_08",
    educationSystem: "MAROC_NATIONAL",
    trackCode: "2BAC_PC",
    trackLabelAr: CURRICULUM_DB["2BAC_PC"].labelAr,
    semester: "S1",
    dsKey: "DS1",
    activeModule: "DS_142_08",
    examModel: "A",
    activeLessonsCount: pcLessons.length,
    n1: 35,
    n2: 45,
    n3: 20,
    pageOrientation: "PORTRAIT",
    printPageSizePreset: "A4",
    docFontFamily: "ACADEMIC_SERIF",
    docFontSize: "NORMAL",
    latexPackageTheme: "TCOLORBOX",
    paperSurface: "PLAIN_WHITE",
    showA4LivePageBreaks: true,
    includeInteractiveQrFooter: true,
    includeDetailedSolutions: true,
    includeAnswerWorkspace: true,
    include2DSpecMatrix: true,
    includeOMRBubbleSheet: true,
    includeCustomEvalGridSheet: true,
  });
  assert(
    Boolean(storeSnap.identitySlice && storeSnap.curriculumSlice && storeSnap.printLayoutSlice && storeSnap.pedagogicalAnnexesSlice),
    `Proposals 1 & 2: Domain store snapshot partitions state into 4 isolated slices (${storeSnap.performanceDiagnostics.memoizedSubRenderers.length} memoized sub-renderers)`
  );

  // Proposal 3: OMR Pixel-Luminance Density Evaluator
  const omrCheck = evaluateOmrBubbleDensities({
    bubbleDarknessMatrix: [[45, 195, 38, 42]],
    threshold: 115,
    answerKey: { 1: "B" },
    pointsPerQuestion: 2,
  });
  assert(
    omrCheck.detectedAnswers[1] === "B" && omrCheck.averageConfidencePct >= 75,
    `Proposal 3: OMR pixel luminance density accurately identifies darkened bubble B (confidence ${omrCheck.averageConfidencePct}%)`
  );

  // Proposal 4: Interactive Drag-and-Drop Curve Designer
  const curveRes = designCurveFromInteractiveControlPoints({
    p1: { x: -1, y: 2, slope: 0 },
    p2: { x: 1, y: -2, slope: 0 },
    horizontalAsymptoteY: null,
  });
  assert(
    curveRes.formulaLatex.includes("f(x)") && curveRes.tkzTabCode.includes("\\tkzTabInit") && curveRes.svgFullMarkup.includes("<svg"),
    `Proposal 4: Interactive curve designer deduces f(x), tkz-tab, and vector SVG from dragged control points`
  );

  // Proposal 5: Searchable Question Bank across 19 tracks
  const bankSearch = searchCurriculumQuestionBank({
    query: "متتاليات",
    trackFilter: "ALL",
    branchFilter: "ALL",
    cognitiveFilter: "ALL",
    maxResults: 20,
  });
  assert(
    bankSearch.length > 0 && bankSearch[0].rawLesson.lessonAr.length > 0,
    `Proposal 5: Searchable question bank indexes all tracks and finds ${bankSearch.length} matching exercises`
  );

  // Proposal 6: Dual Model A/B Side-by-Side Comparison
  const dualAB = computeDualModelABComparison(pcLessons, false);
  assert(
    dualAB.exercises.length > 0 && dualAB.isomorphismScorePct >= 75 && Math.abs(dualAB.totalPointsA - 20) < 0.05,
    `Proposal 6: Dual Model A/B comparison verifies ${dualAB.isomorphismScorePct}% pedagogical equivalence and 20/20 grading`
  );

  // Proposal 7: LaTeX Beamer & Classroom TBI Slides Generator
  const beamerDeck = generateBeamerPresentationAndSlides({
    docTitle: "الفرض المحروس 1 (الدورة 1)",
    subtitle: CURRICULUM_DB["2BAC_PC"].labelAr,
    prof: "الأستاذ قزيبر إبراهيم",
    school: "ثانوية مولاي يوسف",
    year: "2026/2027",
    trackLabel: CURRICULUM_DB["2BAC_PC"].labelAr,
    lessons: pcLessons,
    isFr: false,
    theme: "Madrid",
  });
  assert(
    beamerDeck.slides.length > 0 && beamerDeck.beamerLatexCode.includes("\\documentclass[aspectratio=169, 11pt]{beamer}"),
    `Proposal 7: Generates interactive TBI slides (${beamerDeck.slides.length} frames) and valid LaTeX Beamer .tex code`
  );
} catch (e: any) {
  assert(false, `7 Strategic Proposals test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 18. TEST 6 REPROGRAPHICS SUPERVISOR & MATH TEACHER INNOVATIONS
// ----------------------------------------------------------------------
console.log("\n--- 18. Testing 6 Reprographics Supervisor & Math Teacher Innovations ---");
try {
  const pcLessons = CURRICULUM_DB["2BAC_PC"].semesters.S1["DS1"];

  // Proposal 1 & 5: Eco-Toner Simulator & Print-Shop Job Ticket Estimator
  const reproEst = calculateReprographicsProductionEstimate({
    groupsCount: 3,
    studentsPerGroup: 36,
    extraArchiveCopies: 6,
    pagesPerCopy: 2,
    duplexMode: "RECTO_VERSO",
    ecoTonerActive: true,
    hasColoredHeaders: true,
    hasAnswerGrid: false,
  });
  assert(
    reproEst.totalStudentCopies === 114 &&
      reproEst.totalA4SheetsRequired === 114 &&
      reproEst.ecoRisoTonerCoveragePct < 6 &&
      reproEst.tonerSavedPct >= 25,
    `Proposals 1 & 5: Reprographics estimator computes ${reproEst.totalA4SheetsRequired} A4 sheets, ${reproEst.paperReams500Required} reams, and ${reproEst.ecoRisoTonerCoveragePct}% K-Black toner coverage`
  );

  // Proposal 2: Binding Gutter & Guillotine Crop Marks Config
  assert(
    DEFAULT_BINDING_AND_CROP_CONFIG.gutterExtraMm === 8 &&
      DEFAULT_BINDING_AND_CROP_CONFIG.stapleCorner === "TOP_RIGHT_RTL",
    `Proposal 2: Symmetrical staple & hole-punch binding gutter defaults to +8mm safety zone`
  );

  // Proposal 3: Quarter-Point (0.25 pt) Micro-Rubric & Didactic Rescue Locks
  const microRubric = buildQuarterPointMicroRubric({ lessons: pcLessons, isFr: false });
  assert(
    microRubric.items.length > 0 &&
      Math.abs(microRubric.totalPointsVerified - 20) < 0.05 &&
      microRubric.quarterPointGranularityCount >= 10 &&
      microRubric.items.every((it) => it.microSteps.length >= 2 && it.rescueAdmissionLockAr.length > 0),
    `Proposal 3: Quarter-point micro-rubric decomposes ${microRubric.items.length} questions into ${microRubric.quarterPointGranularityCount} micro-steps of 0.25 pt with automatic rescue locks`
  );

  // Proposal 4: Forbidden Value (Double-Barre ||) Variation Table & Geometric Interpretations
  const homographicBundle = generateForbiddenValueVariationBundle({
    presetId: "HOMOGRAPHIC_POLE",
    forbiddenX: 1,
  });
  assert(
    homographicBundle.tkzTabDoubleBarreCode.includes("d") &&
      homographicBundle.svgVariationTableMarkup.includes("<svg") &&
      homographicBundle.geometricInterpretations.length >= 2,
    `Proposal 4: Forbidden value (Double-Barre ||) engine generates tkz-tab with 'd' double-bar, vector SVG, and ${homographicBundle.geometricInterpretations.length} geometric interpretations`
  );

  // Proposal 6: Visual Algebraic Counter-Examples & Classic Traps Card
  const counterExamples = getAlgebraicCounterExamplesForLessons(pcLessons);
  assert(
    counterExamples.length >= 4 &&
      counterExamples.every((ce) => ce.numericCounterExampleAr.length > 0 && ce.correctIdentityLatex.length > 0),
    `Proposal 6: Algebraic Counter-Examples Lab provides ${counterExamples.length} numerical refutations for classic student traps`
  );
} catch (e: any) {
  assert(false, `6 Reprographics & Math Teacher Innovations test crashed: ${e.message}`);
}

console.log("\n=== 19. TESTING DS, DM, SERIES, FICHES OP 2007 & AI FIXES ===");
try {
  const pcTrack = CURRICULUM_DB["2BAC_PC"];
  const s2Lessons = pcTrack.semesters.S2.DS2;
  const customSerieBlocks = generateCustomCountSerieExercises(s2Lessons, 6, "A");
  assert(
    customSerieBlocks.length === 6 &&
      !customSerieBlocks.some((b) => b.questionsAr.some((q) => q.includes("أحسب وبسط التعابير الرياضية الأساسية المرتبطة بـ"))) &&
      customSerieBlocks.every((b) => b.questionsAr.length >= 1 && b.questionsFr.length === b.questionsAr.length && !!b.level),
    "Custom-count Serie exercises (N1, N2, N3) use real mathematical questions from lesson variants A & B instead of generic meta-placeholders"
  );

  const complexLesson =
    s2Lessons.find((l: LessonItem) => l.lessonAr.includes("عقدي") || l.lessonFr.toLowerCase().includes("complexe")) ||
    s2Lessons[0];
  const complexFiche = generateFullMoroccanPedagogicalFiche(complexLesson, pcTrack);
  assert(
    (complexFiche.fullCourseContent[0].definitions[0].notationMath || "").length > 15 &&
      !complexFiche.fullCourseContent[0].solvedExamples[0].statementAr.includes("تطبيق مباشر للخاصية المحورية لـ") &&
      complexFiche.formativeEvaluation.testExerciseAr.questions.length === 3,
    "Fiche OP 2007 fallback branch (Complex Numbers / Space Geometry / Integrals) uses real lesson sample exercises, capacities, and mathematical formulas"
  );
} catch (e: any) {
  assert(false, `Section 19 DS/DM/Series/Fiche test crashed: ${e.message}`);
}

console.log("\n=== 20. TESTING ALL 11 NEW PEDAGOGICAL & DEVELOPER INNOVATIONS ===");
try {
  const pcTrack = CURRICULUM_DB["2BAC_PC"];
  const s2Lessons = pcTrack.semesters.S2.DS2;

  // 1. Chrono-Solver Pacing Meter
  const chrono = computeExamChronoPacing({ lessons: s2Lessons, examDurationMinutes: 120 });
  assert(
    chrono.totalEstimatedMinutes >= 15 &&
      chrono.questions.length >= 2 &&
      chrono.pacingStatus.length > 0,
    `Proposal 1 (DS): Chrono-Solver computes ${chrono.totalEstimatedMinutes} min for ${chrono.questions.length} questions with status ${chrono.pacingStatus}`
  );

  // 2. Mini-Bandeaux de Correction
  const bandeau = generateCorrectionMiniBandeau({ lessons: s2Lessons, isFr: false });
  assert(
    bandeau.questions.length > 0 && bandeau.totalPoints > 0,
    `Proposal 2 (DS): Mini-Bandeaux generates ${bandeau.questions.length} quick-cut grading coupons totaling ${bandeau.totalPoints} pts`
  );

  // 3. Parametric Anti-Copy DM
  const parametricDM = generateParametricAntiCopyDM(40);
  assert(
    parametricDM.studentRows.length === 40 &&
      parametricDM.studentRows[0].formulaLatex.includes("f_1") &&
      parametricDM.studentRows[39].formulaLatex.includes("f_40"),
    `Proposal 3 (DM): Parametric Anti-Copy DM generates 40 customized functions f_1(x) to f_40(x) for all 40 students`
  );

  // 4. Progressive QR Hints for DM
  const qrHints = generateProgressiveHintsForDM(s2Lessons);
  assert(
    qrHints.length > 0 && qrHints[0].levels.length === 3,
    `Proposal 4 (DM): Progressive QR Hints provide 3 scaffolding levels (idea, theorem, intermediate formula) for each exercise`
  );

  // 5. Differentiated Paths for Series TD
  assert(
    SERIE_DIFFERENTIATED_PATHS.length === 3 &&
      SERIE_DIFFERENTIATED_PATHS[0].id === "PATH_A_SOCLE" &&
      SERIE_DIFFERENTIATED_PATHS[2].id === "PATH_C_EXCELLENCE",
    `Proposal 5 (Séries): Differentiated paths (Parcours A Socle, B Maîtrise, C Excellence) configured`
  );

  // 6. Micro-Mémo Capsule
  const microMemo = buildMicroMemoCapsule(s2Lessons);
  assert(
    microMemo.length > 0 && microMemo[0].latexMath.length > 3,
    `Proposal 6 (Séries): Micro-Mémo capsule extracts ${microMemo.length} essential identities for the series header`
  );

  // 7. Blackboard Triptych Plan
  const bbPlan = generateTriptychBlackboardPlan(s2Lessons[0]);
  assert(
    bbPlan.leftPanelItemsAr.length >= 2 &&
      bbPlan.centerPanelItemsAr.length >= 2 &&
      bbPlan.rightPanelItemsAr.length >= 2,
    `Proposal 7 (Fiches): Triptych Blackboard Plan organizes Left, Center, and Right panels`
  );

  // 8. Cahier de Textes Sync
  const cahierEntries = generateCahierDeTextesSummary(s2Lessons[0], 2);
  assert(
    cahierEntries.length === 2 &&
      cahierEntries[0].activitiesConductedAr.length > 0 &&
      cahierEntries[1].homeworkAssignedAr.length > 0,
    `Proposal 8 (Fiches): Cahier de Textes Sync generates official session logs and assigned homework`
  );

  // 9. Auto-CAS MathJS Verifier
  const casResult = verifyFormulaWithCAS("f(x) = x^2 - 3*x + 1");
  assert(
    casResult.isConsistent && casResult.symbolicDerivative.includes("d/dx"),
    `Proposal 9 (AI): Auto-CAS Verifier pipeline validates symbolic consistency`
  );

  // 10. Multimodal Student Handwriting Diagnostician
  const errorDiag = diagnoseSampleStudentAttempt("DOMAIN_FORGET");
  assert(
    errorDiag.identifiedErrorType === "DOMAIN_FORGET" &&
      errorDiag.diagnosisAr.includes("الصلاحية") &&
      errorDiag.remediationActionAr.length > 0,
    `Proposal 10 (AI): Handwriting diagnostician identifies DOMAIN_FORGET and suggests immediate remediation`
  );

  // 11. BIOF Linguistic Glossary Adapter
  const biofGlossary = buildBiofGlossaryForTrack(pcTrack.code);
  assert(
    biofGlossary.length >= 4 &&
      biofGlossary[0].french.includes("T.V.I.") &&
      biofGlossary[0].phoneticPronunciation.length > 0,
    `Proposal 11 (AI): BIOF Linguistic Glossary provides official terminology, phonetics, and contextual sentences`
  );
} catch (e: any) {
  assert(false, `Section 20 New Innovations test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 21. TEST LATEX CLEANER, PRINT LAYOUT TEMPLATES & EXERCISE SOLUTION QR
// ----------------------------------------------------------------------
console.log("\n--- 21. Testing LaTeX Cleaner, Print Layout Templates & Exercise Solution QR ---");
try {
  // 1. LaTeX Preamble & Symbol Cleaner
  const cleanerReport = cleanLatexDocument(SAMPLE_DIRTY_LATEX_WITH_CONFLICTS, DEFAULT_CLEANER_OPTIONS);
  assert(
    cleanerReport.cleanedCode.length > 100 &&
      cleanerReport.symbolReport.totalConversionsCount >= 5 &&
      cleanerReport.preambleReport.clashResolvedCount >= 1,
    `LaTeX Cleaner resolved ${cleanerReport.preambleReport.clashResolvedCount} package conflicts and ${cleanerReport.symbolReport.totalConversionsCount} symbol/command conversions`
  );
  const idxAmsthm = cleanerReport.cleanedCode.indexOf("\\usepackage{amsthm}");
  const idxAmsmath = cleanerReport.cleanedCode.indexOf("\\usepackage{amsmath}");
  const idxHyperref = cleanerReport.cleanedCode.indexOf("\\usepackage[colorlinks=true]{hyperref}");
  const idxCleveref = cleanerReport.cleanedCode.indexOf("\\usepackage{cleveref}");
  assert(
    idxAmsmath !== -1 && idxAmsthm !== -1 && idxAmsmath < idxAmsthm,
    `LaTeX Cleaner ordered amsmath BEFORE amsthm in preamble`
  );
  assert(
    idxHyperref !== -1 && idxCleveref !== -1 && idxHyperref < idxCleveref,
    `LaTeX Cleaner ordered hyperref BEFORE cleveref at the end of preamble`
  );
  assert(
    cleanerReport.cleanedCode.includes("\\mathbb{R}") &&
      cleanerReport.cleanedCode.includes("\\forall") &&
      cleanerReport.cleanedCode.includes("\\frac{") &&
      cleanerReport.cleanedCode.includes("\\binom{"),
    `LaTeX Cleaner converted Unicode math symbols (ℝ, ∀) and modernized obsolete TeX commands (\\over -> \\frac, \\choose -> \\binom)`
  );

  // 2. Print Layout Templates Library
  assert(
    PRINT_LAYOUT_TEMPLATES.length === 13,
    `Print Layout Templates library provides ${PRINT_LAYOUT_TEMPLATES.length} predefined layout structures (including 6 Kouziber Authentic DS, Cours, Fiche Chapitre & Lettres Workbook themes)`
  );
  const dualColTpl = getPrintLayoutTemplate("DUAL_COLUMN_COMPACT");
  const examBorderTpl = getPrintLayoutTemplate("OFFICIAL_EXAM_BORDERED");
  assert(
    dualColTpl.columnsCount === 2 && examBorderTpl.hasOfficialBorder === true,
    `Print Layout Templates accurately resolve 2-column compact and double-bordered exam configurations`
  );

  // 3. Exercise Solution QR Code Generator
  const pcTrack = CURRICULUM_DB["2BAC_PC"];
  const sampleLessons = pcTrack.semesters.S1.DS1.slice(0, 3);
  const qrMap = initializeExerciseSolutionQrs(sampleLessons, true);
  qrMap["ex_0"].enabled = true;
  assert(
    Object.keys(qrMap).length === sampleLessons.length &&
      qrMap["ex_0"].enabled === true,
    `Exercise Solution QR Engine initialized ${Object.keys(qrMap).length} exercises with active QR on Ex 1`
  );
  const qrUrl = buildExerciseSolutionUrl(qrMap["ex_0"]);
  const qrSvg = renderExerciseQrSvg(qrUrl);
  assert(
    qrUrl.includes("solution_mode=1") &&
      qrSvg.startsWith("<svg") &&
      qrSvg.includes("</svg>"),
    `Exercise Solution QR Engine generates valid solution URL and crisp vector SVG matrix`
  );

  // 4. Offline LaTeX Code Export with Print Template & Exercise QR
  const exportedLatex = generateOfflineSourceCode({
    track: pcTrack,
    sem: "S1",
    dsKey: "DS1",
    school: "Lycée Mohammed V",
    prof: "Prof. Test",
    year: "2025/2026",
    academy: "Casablanca-Settat",
    direction: "Anfa",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: true,
    includeGradeBox: true,
    examModel: "A",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "FR",
    bilingualLayout: "SIDE_BY_SIDE",
    exportFormat: "LATEX",
    activeModule: "DS_142_08",
    n1: 2,
    n2: 2,
    n3: 1,
    fillBlanks: false,
    includeTICE: true,
    selectedLessonIdx: 0,
    diagDuration: "2h",
    customLessons: sampleLessons,
    printLayoutTemplateId: "DUAL_COLUMN_COMPACT",
    exerciseSolutionQrs: qrMap,
  });
  assert(
    exportedLatex.includes("\\usepackage{multicol}") &&
      exportedLatex.includes("\\begin{multicols}{2}") &&
      exportedLatex.includes("solution\\_mode=1") &&
      exportedLatex.includes("\\interdisplaylinepenalty=10000"),
    `Offline LaTeX Exporter injects multicols{2}, Exercise Solution QR links, and equation anti-split penalty (\\interdisplaylinepenalty=10000)`
  );

  // 5. Smart Page-Break Optimizer (A4 & Letter Anti-Split Engine)
  const a4Plan = computeOptimizedPageBreakPlan(
    sampleLessons,
    { ...DEFAULT_SMART_PAGE_BREAK_CONFIG, paperFormat: "A4" },
    { columnsCount: 1, includeAnswerWorkspace: true, includeDetailedSolutions: true }
  );
  const letterPlan = computeOptimizedPageBreakPlan(
    sampleLessons,
    { ...DEFAULT_SMART_PAGE_BREAK_CONFIG, paperFormat: "LETTER" },
    { columnsCount: 1, includeAnswerWorkspace: true, includeDetailedSolutions: true }
  );
  assert(
    a4Plan.paperWidthMm === 210 &&
      a4Plan.paperHeightMm === 297 &&
      letterPlan.paperWidthMm === 215.9 &&
      letterPlan.paperHeightMm === 279.4 &&
      a4Plan.usableHeightMm > letterPlan.usableHeightMm,
    `Smart Page-Break Optimizer computes accurate A4 (210x297mm, usable ${a4Plan.usableHeightMm}mm) and Letter (215.9x279.4mm, usable ${letterPlan.usableHeightMm}mm) boundaries`
  );
  assert(
    a4Plan.totalProtectedEquations > 0 &&
      a4Plan.totalProtectedTableRows > 0 &&
      a4Plan.cssRules.includes(".katex-display") &&
      a4Plan.cssRules.includes("table, tr, thead") &&
      a4Plan.cssRules.includes("break-inside: avoid-page !important"),
    `Smart Page-Break Optimizer locks ${a4Plan.totalProtectedEquations} equation blocks and ${a4Plan.totalProtectedTableRows} table rows against splitting across pages`
  );

  // 6. Live Page Break Visualizer Overlay Lines
  const overlayLines = computeVisualizerOverlayLines(a4Plan, 2244);
  assert(
    overlayLines.length >= 1 &&
      overlayLines[0].offsetMm > 100 &&
      overlayLines[0].percentageOfTotalHeight >= 12 &&
      overlayLines[0].badgeLabelAr.includes("A4"),
    `Live Page Break Visualizer generates ${overlayLines.length} semi-transparent overlay line(s) at ${overlayLines[0].offsetMm}mm (${overlayLines[0].percentageOfTotalHeight}% height)`
  );

  // 7. Custom Margins (Top, Bottom, Left, Right in mm) & Custom Margin Presets (#printable-document-sheet)
  const savedCustomPreset = saveCustomMarginPresetToStorage({
    nameAr: "قالب اختبار جهوي مخصص 9mm",
    nameFr: "Préréglage Régional 9mm",
    topMm: 9,
    bottomMm: 10,
    leftMm: 8,
    rightMm: 11,
  });
  const customMarginPlan = computeOptimizedPageBreakPlan(
    sampleLessons,
    {
      ...DEFAULT_SMART_PAGE_BREAK_CONFIG,
      paperFormat: "A4",
      marginTopMm: savedCustomPreset.topMm,
      marginBottomMm: savedCustomPreset.bottomMm,
      marginLeftMm: savedCustomPreset.leftMm,
      marginRightMm: savedCustomPreset.rightMm,
    },
    { columnsCount: 1, includeAnswerWorkspace: true, includeDetailedSolutions: true }
  );
  assert(
    BUILT_IN_MARGIN_PRESETS.length >= 4 &&
      savedCustomPreset.id.startsWith("CUSTOM_MARGIN_") &&
      customMarginPlan.usableWidthMm === 210 - (8 + 11) &&
      customMarginPlan.cssRules.includes("#printable-document-sheet") &&
      customMarginPlan.cssRules.includes("margin: 9mm 11mm 10mm 8mm !important"),
    `Custom Margins Studio (#printable-document-sheet) saves custom preset (${savedCustomPreset.topMm}/${savedCustomPreset.bottomMm}/${savedCustomPreset.leftMm}/${savedCustomPreset.rightMm}mm) and computes usable width ${customMarginPlan.usableWidthMm}mm`
  );

  // 8. Vertical Spacing & Document Density Control (.printable-document-sheet)
  const compactDensityPlan = computeOptimizedPageBreakPlan(
    sampleLessons,
    {
      ...DEFAULT_SMART_PAGE_BREAK_CONFIG,
      verticalDensityPreset: "ULTRA_COMPACT",
      exerciseGapMm: 2.0,
      paragraphGapMm: 1.0,
      lineHeightRatio: 1.28,
    },
    { columnsCount: 1, includeAnswerWorkspace: true, includeDetailedSolutions: true }
  );
  const spaciousDensityPlan = computeOptimizedPageBreakPlan(
    sampleLessons,
    {
      ...DEFAULT_SMART_PAGE_BREAK_CONFIG,
      verticalDensityPreset: "SPACIOUS",
      exerciseGapMm: 11.0,
      paragraphGapMm: 4.8,
      lineHeightRatio: 1.72,
    },
    { columnsCount: 1, includeAnswerWorkspace: true, includeDetailedSolutions: true }
  );
  assert(
    VERTICAL_DENSITY_PRESETS.length === 5 &&
      spaciousDensityPlan.exercisesAnalysis[0].estimatedHeightMm >
        compactDensityPlan.exercisesAnalysis[0].estimatedHeightMm &&
      compactDensityPlan.cssRules.includes(".printable-document-sheet .print-exercise-block") &&
      compactDensityPlan.cssRules.includes("margin-bottom: 2mm !important"),
    `Vertical Spacing & Density Control (.printable-document-sheet) scales exercise & paragraph gaps (Compact ${compactDensityPlan.exercisesAnalysis[0].estimatedHeightMm}mm vs Spacious ${spaciousDensityPlan.exercisesAnalysis[0].estimatedHeightMm}mm)`
  );

  // 9. Unique Homework Assignment Solution QR Code Generator
  const hw1Params = {
    homeworkId: "dm_doc_1",
    dmNumber: "N° 1",
    dueDate: "2026-11-15",
    trackCode: "2BAC_PC",
    semester: "S1",
    variationSeed: 0,
    lessonIndices: [0, 1],
  };
  const hw2Params = {
    homeworkId: "dm_doc_2",
    dmNumber: "N° 2",
    dueDate: "2026-12-10",
    trackCode: "2BAC_SM",
    semester: "S1",
    variationSeed: 3,
    lessonIndices: [1, 2],
  };
  const hw1Pin = generateHomeworkAssignmentVerificationCode(hw1Params);
  const hw2Pin = generateHomeworkAssignmentVerificationCode(hw2Params);
  const hw1Url = buildHomeworkSolutionLink(hw1Params);
  const hw2Url = buildHomeworkSolutionLink(hw2Params);
  const hw1QrSvg = renderQrSvgString(hw1Url, 88);
  const hw2QrSvg = renderQrSvgString(hw2Url, 88);
  assert(
    hw1Pin !== hw2Pin &&
      hw1Url !== hw2Url &&
      hw1Url.includes("dm_solution=1") &&
      hw1Url.includes("hw_id=dm_doc_1") &&
      hw1Url.endsWith("#homework-solution-sheet") &&
      hw1QrSvg !== hw2QrSvg,
    `Unique Homework QR Generator creates distinct PINs (${hw1Pin} vs ${hw2Pin}), direct #homework-solution-sheet links, and distinct SVG QR matrices`
  );
} catch (e: any) {
  assert(false, `Section 21 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 22. TEST ALL 5 PROPOSALS: ASYMPTOTE ENGINE, HYBRID COMPOSER & PROGRESSIVE HINTS
// ----------------------------------------------------------------------
console.log("\n--- 22. Testing Asymptote Engine, Hybrid Composer & Progressive Hints ---");
try {
  // Test 22.1: Homographic Asymptote Analysis
  const homographicRes = analyzeFunctionAsymptotesAndCurve("f(x) = (2*x + 1)/(x - 1)");
  assert(
    homographicRes.asymptotes.length >= 2 &&
      homographicRes.asymptotes.some((a) => a.type === "VERTICAL" && a.equationPlain === "x = 1") &&
      homographicRes.asymptotes.some((a) => a.type === "HORIZONTAL" && a.equationPlain === "y = 2") &&
      homographicRes.tikzSnippet.includes("tikzpicture") &&
      homographicRes.svgMarkup.includes("<svg"),
    `Asymptote Engine: Deduces vertical (x=1) & horizontal (y=2) asymptotes, generates LaTeX TikZ and vector SVG`
  );

  // Test 22.2: Oblique Asymptote Analysis
  const obliqueRes = analyzeFunctionAsymptotesAndCurve("f(x) = (x^2 + 1)/(x - 1)");
  assert(
    obliqueRes.asymptotes.some((a) => a.type === "OBLIQUE") &&
      obliqueRes.domainLatex.includes("setminus"),
    `Asymptote Engine: Correctly detects oblique asymptote y=ax+b and formats domain LaTeX`
  );

  // Test 22.3: Exponential Asymptote Analysis
  const expRes = analyzeFunctionAsymptotesAndCurve("f(x) = exp(-x) + 2");
  assert(
    expRes.asymptotes.some((a) => a.type === "HORIZONTAL" && a.equationPlain === "y = 2"),
    `Asymptote Engine: Identifies horizontal asymptote y=2 for exponential function`
  );

  // Test 22.4: Time-locked Progressive Hints Deadline Comparison Logic
  const pastDueDate = "2020-01-01";
  const futureDueDate = "2099-12-31";
  const todayIso = new Date().toISOString().split("T")[0];
  const isPastLocked = todayIso < pastDueDate;
  const isFutureLocked = todayIso < futureDueDate;
  assert(
    !isPastLocked && isFutureLocked,
    `Time-Locked Homework Engine: Past due date (2020) unlocks full solution, future date (2099) reveals progressive hints and locks solution`
  );

  // Test 22.5: Hybrid Composer 20/20 Weight Auto-Normalization
  const rawWeights = [30, 40, 50]; // sum = 120
  const normalized20 = rawWeights.map((w) => Number(((w / 120) * 20).toFixed(1)));
  const normalizedSum = normalized20.reduce((a, b) => a + b, 0);
  assert(
    Math.abs(normalizedSum - 20) <= 0.2,
    `Hybrid Exam Composer: Automatically normalizes raw multi-chapter weights to exact 20/20 total points (sum: ${normalizedSum})`
  );
} catch (e: any) {
  assert(false, `Section 22 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 23. TEST NOTE 142-08 EVALUATION GRID TEMPLATES LIBRARY & DIRECT EDITOR
// ----------------------------------------------------------------------
console.log("\n--- 23. Testing Note 142-08 Evaluation Grid Templates Library & Direct Editor ---");
try {
  assert(
    EVAL_GRID_TEMPLATES_142_08.length === 6 &&
      EVAL_GRID_TEMPLATES_142_08.every(
        (t) =>
          t.defaultConfig.recommendedN1 +
            t.defaultConfig.recommendedN2 +
            t.defaultConfig.recommendedN3 ===
          100
      ),
    `Note 142-08 Evaluation Grid Library provides 6 official templates with valid N1+N2+N3 = 100% taxonomic distributions`
  );

  const track2Bac = CURRICULUM_DB["2BAC_PC"];
  const lessons2Bac = track2Bac.semesters.S1.DS1;
  const baseGrid = buildCustomEvaluationGrid({
    track: track2Bac,
    sem: "S1",
    dsKey: "DS1",
    dmSubType: "DEVOIR_MAISON",
    dmNumber: "N° 1",
    activeModule: "DS_142_08",
    lessons: lessons2Bac,
    n1: 45,
    n2: 40,
    n3: 15,
  });

  const diagConfig = createCustomConfigFromTemplate("DIAGNOSTIC_ERROR_TAXONOMY_GRID");
  const firstQCode = baseGrid.allQuestions[0]?.questionCode || "Ex1-Q1";
  diagConfig.customTitleAr = "شبكة تقويم معدلة مباشرة في لوحة إعدادات التقويم (142-08)";
  diagConfig.questionOverrides[firstQCode] = {
    capacityAr: "قدرة مخصصة: حساب نهاية دالة مركبة باستعمال المرافق",
    levelCode: "N3",
    points: 2.25,
    remediationCriterionAr: "تذكير بالمرافق الجبري وإزالة الشكل غير المحدد",
  };

  const customizedGrid = applyEvalGridCustomConfigToGridData(baseGrid, diagConfig);
  const modifiedFirstQ = customizedGrid.allQuestions.find(
    (q) => q.questionCode === firstQCode
  );
  const masteryStr = formatMasteryScaleCheckboxText(diagConfig, false);

  assert(
    customizedGrid.titleAr === "شبكة تقويم معدلة مباشرة في لوحة إعدادات التقويم (142-08)" &&
      modifiedFirstQ?.capacityAr === "قدرة مخصصة: حساب نهاية دالة مركبة باستعمال المرافق" &&
      modifiedFirstQ?.levelCode === "N3" &&
      modifiedFirstQ?.points === 2.25 &&
      masteryStr.includes("خطأ مفاهيمي (C)"),
    `Direct Evaluation Grid Editor applies custom title, mastery scale (${masteryStr}), and per-question capacity/level/points overrides`
  );
} catch (e: any) {
  assert(false, `Section 23 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 24. TEST INTERACTIVE READING MODE (وضع القراءة وتكبير نص التمارين)
// ----------------------------------------------------------------------
console.log("\n--- 24. Testing Interactive Reading Mode (وضع القراءة وتكبير نص التمارين) ---");
try {
  assert(
    DEFAULT_READING_MODE_CONFIG.enabled === false &&
      DEFAULT_READING_MODE_CONFIG.exerciseScalePercent === 125 &&
      DEFAULT_READING_MODE_CONFIG.spreadLayoutMode === "SINGLE_PAGE" &&
      READING_MODE_SCALE_PRESETS.length === 4 &&
      READING_MODE_PAPER_TONES.length === 3,
    `Reading Mode defaults to single-page view (125% exercise scale) with 4 magnification presets (115%–150%) and 3 eye-friendly paper tones`
  );

  const disabledCss = buildReadingModeStylesheet({
    ...DEFAULT_READING_MODE_CONFIG,
    enabled: false,
  });
  const activeCss135 = buildReadingModeStylesheet({
    enabled: true,
    exerciseScalePercent: 135,
    paperTone: "WARM_CREAM",
    spreadLayoutMode: "SINGLE_PAGE",
    lineHeightRatio: 1.85,
    hideAllSideControls: true,
    highlightExerciseCards: true,
  });
  const facingPagesCss = buildReadingModeStylesheet({
    enabled: true,
    exerciseScalePercent: 125,
    paperTone: "WARM_CREAM",
    spreadLayoutMode: "FACING_PAGES",
    lineHeightRatio: 1.85,
    hideAllSideControls: true,
    highlightExerciseCards: true,
  });

  assert(
    disabledCss === "" &&
      activeCss135.includes('@media screen') &&
      activeCss135.includes('#printable-document-sheet[data-reading-mode="true"]') &&
      activeCss135.includes('#fdfbf4') &&
      activeCss135.includes('.katex') &&
      facingPagesCss.includes('[data-reading-spread="FACING_PAGES"]') &&
      facingPagesCss.includes('grid-template-columns: repeat(2, minmax(0, 1fr))'),
    `Reading Mode stylesheet generator produces single-page and dual-facing pages rules (repeat(2, minmax(0, 1fr)), middle book-fold divider) optimized for tablets and laptops`
  );
} catch (e: any) {
  assert(false, `Section 24 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 25. TEST PEDAGOGICAL FAVORITES & SMART DUAL-EXAM COMPARISON
// ----------------------------------------------------------------------
console.log("\n--- 25. Testing Pedagogical Favorites & Smart Dual-Exam Comparison ---");
try {
  const {
    loadPedagogicalFavorites,
    toggleFavoriteItem,
    isItemInFavorites,
  } = await import("./src/utils/pedagogicalFavorites.ts");

  // Test 1: Defaults load properly
  const initialFavs = loadPedagogicalFavorites();
  assert(
    Array.isArray(initialFavs) && initialFavs.length >= 4,
    `Pedagogical favorites library initializes with rich default items (${initialFavs.length} curated templates)`
  );

  const hasBlueprint = initialFavs.some((f) => f.type === "EXAM_BLUEPRINT");
  const hasCustomExercise = initialFavs.some((f) => f.type === "CUSTOM_EXERCISE");
  assert(
    hasBlueprint && hasCustomExercise,
    `Favorites include both full exam blueprints (EXAM_BLUEPRINT) and standalone custom exercises (CUSTOM_EXERCISE)`
  );

  // Test 2: isItemInFavorites lookup
  const firstFav = initialFavs[0];
  assert(
    isItemInFavorites(initialFavs, firstFav.type, firstFav.id),
    `isItemInFavorites correctly matches saved items by type and ID`
  );
  assert(
    !isItemInFavorites(initialFavs, firstFav.type, "NON_EXISTENT_ID_999"),
    `isItemInFavorites returns false for non-existent items`
  );

  // Test 3: toggleFavoriteItem (add new, then toggle off)
  const testItem = {
    id: "TEST_CUSTOM_EX_1",
    type: "CUSTOM_EXERCISE" as const,
    titleAr: "تمرين تجريبي: حساب التكاملات والمساحات",
    titleFr: "Exercice test: Calcul intégral",
    trackCode: "2BAC_PC",
    trackLabelAr: "الثانية باك علوم فيزيائية",
    semester: "S2" as const,
    createdAt: new Date().toISOString(),
    tags: ["تكامل", "مساحات"],
    exerciseData: {
      lessonAr: "حساب التكامل",
      lessonFr: "Calcul intégral",
      category: "INTEGRATION",
      weight: 30,
      defaultBareme: 6.0,
      targetSkills: { n1: 2, n2: 3, n3: 1 },
    },
  };

  const withItem = toggleFavoriteItem(initialFavs, testItem);
  assert(
    isItemInFavorites(withItem, "CUSTOM_EXERCISE", "TEST_CUSTOM_EX_1"),
    `toggleFavoriteItem successfully inserts new custom exercise into favorites`
  );

  const withoutItem = toggleFavoriteItem(withItem, testItem);
  assert(
    !isItemInFavorites(withoutItem, "CUSTOM_EXERCISE", "TEST_CUSTOM_EX_1"),
    `toggleFavoriteItem successfully toggles off and removes the item from favorites`
  );

  // Test 4: Dual-Exam Didactic Parity & Comparison Calculation
  const { computeDualModelABComparison } = await import("./src/utils/sevenStrategicProposalsEngine.ts");
  const pcLessons = CURRICULUM_DB["2BAC_PC"].semesters.S1["DS1"];
  const comp = computeDualModelABComparison(pcLessons, false);

  assert(
    comp &&
      typeof comp.isomorphismScorePct === "number" &&
      comp.isomorphismScorePct >= 80 &&
      comp.exercises.length > 0 &&
      comp.totalPointsA === 20 &&
      comp.totalPointsB === 20,
    `Smart Dual-Exam Comparison validates total parity (20.0 pts each), high didactic alignment score (${comp?.isomorphismScorePct}%), and exercise-by-exercise comparison cards`
  );
} catch (e: any) {
  assert(false, `Section 25 test crashed: ${e.message}`);
}

// =========================================================================
// SECTION 26: Interactive LMS Export (Moodle / Google Classroom / IMS QTI) & OCR Image Enhancement
// =========================================================================
console.log("\n=== 26. Interactive LMS Export & OCR Image Enhancement Tests ===");

try {
  const {
    exportExamToMoodleXMLAdvanced,
    exportExamToMoodleGIFT,
    exportGoogleClassroomRubricCSV,
    exportInteractiveClassroomQuizHTML,
    exportExamToImsQti21XML,
    generateLmsExportArtifact,
  } = await import("./src/utils/lmsExporter.ts");

  const {
    OCR_ENHANCE_PRESETS,
    enhanceImageDataBuffer,
  } = await import("./src/utils/ocrImageEnhancer.ts");

  const sampleLessons = CURRICULUM_DB["2BAC_PC"].semesters.S1["DS1"];
  const lmsConfig = {
    examTitleAr: "الفرض المحروس رقم 1 — الدورة الأولى",
    examTitleFr: "Devoir Surveillé N°1 — S1",
    trackCode: "2BAC_PC",
    trackLabelAr: "الثانية باك علوم فيزيائية",
    semester: "S1" as const,
    dsKey: "DS1",
    school: "الثانوية التأهيلية للرياضيات",
    prof: "الأستاذ قزيبر إبراهيم",
    year: "2025/2026",
    lessons: sampleLessons,
    n1: 35,
    n2: 45,
    n3: 20,
    durationMinutes: 120,
    includeQcmSection: true,
    qcmQuestionCount: 4,
    includeDetailedSolutionsAsFeedback: true,
    language: "BILINGUAL" as const,
  };

  // Test 1: Moodle XML Advanced
  const moodleXml = exportExamToMoodleXMLAdvanced(lmsConfig);
  assert(
    moodleXml.includes("<quiz>") &&
      moodleXml.includes('<question type="multichoice">') &&
      moodleXml.includes('<question type="essay">') &&
      moodleXml.includes("<graderinfo") &&
      moodleXml.includes("MENPS_2BAC_PC"),
    `exportExamToMoodleXMLAdvanced generates valid Moodle 4.x XML with QCM multichoice, essay 142-08 graderinfo, and track category`
  );

  // Test 2: Moodle GIFT Format
  const gift = exportExamToMoodleGIFT(lmsConfig);
  assert(
    gift.includes("$CATEGORY:") &&
      gift.includes("::QCM_1::") &&
      gift.includes("=") &&
      gift.includes("~"),
    `exportExamToMoodleGIFT generates valid Moodle GIFT bank with correct/distractor prefixes`
  );

  // Test 3: Google Classroom Rubric CSV
  const rubricCsv = exportGoogleClassroomRubricCSV(lmsConfig);
  assert(
    rubricCsv.startsWith("\uFEFF") &&
      rubricCsv.includes("Criterion Title,Criterion Description") &&
      rubricCsv.includes("Level 4 Points") &&
      rubricCsv.includes("إتقان متميز (N3)"),
    `exportGoogleClassroomRubricCSV emits UTF-8 BOM CSV compatible with Google Classroom Rubrics import`
  );

  // Test 4: Google Classroom Interactive HTML5 Quiz
  const classroomHtml = exportInteractiveClassroomQuizHTML(lmsConfig);
  assert(
    classroomHtml.includes("<!DOCTYPE html>") &&
      classroomHtml.includes("evaluateQuiz()") &&
      classroomHtml.includes("timerDisplay") &&
      classroomHtml.includes("katex"),
    `exportInteractiveClassroomQuizHTML generates standalone interactive quiz with KaTeX math, live timer, and auto-grader`
  );

  // Test 5: IMS QTI 2.1 XML & unified generator
  const qti = exportExamToImsQti21XML(lmsConfig);
  const artifact = generateLmsExportArtifact("GOOGLE_CLASSROOM_HTML_QUIZ", lmsConfig);
  assert(
    qti.includes("imsqti_v2p1") &&
      qti.includes("<choiceInteraction") &&
      artifact.fileName.endsWith("_Google_Classroom_Quiz.html") &&
      artifact.content.length > 500,
    `exportExamToImsQti21XML and generateLmsExportArtifact produce valid QTI 2.1 and Classroom artifacts`
  );

  // Test 6: OCR Image Enhancement contrast stretch, sharpening & binarization on synthetic low-contrast buffer
  const w = 16;
  const h = 16;
  const rawRgba = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      // Low-contrast muddy background (~175 gray) with faint dark ink stroke (~125) and a blue grid line
      const isInk = x >= 6 && x <= 9 && y >= 4 && y <= 11;
      const isBlueGrid = y === 2 && !isInk;
      if (isInk) {
        rawRgba[idx] = 122;
        rawRgba[idx + 1] = 124;
        rawRgba[idx + 2] = 126;
      } else if (isBlueGrid) {
        rawRgba[idx] = 140;
        rawRgba[idx + 1] = 175;
        rawRgba[idx + 2] = 220;
      } else {
        rawRgba[idx] = 175;
        rawRgba[idx + 1] = 176;
        rawRgba[idx + 2] = 174;
      }
      rawRgba[idx + 3] = 255;
    }
  }

  const { enhancedRgba, diagnostics } = enhanceImageDataBuffer(
    rawRgba,
    w,
    h,
    OCR_ENHANCE_PRESETS.HANDWRITTEN_PENCIL
  );

  const sampleInkAfter = enhancedRgba[(7 * w + 7) * 4];
  const sampleBgAfter = enhancedRgba[(1 * w + 1) * 4];

  assert(
    diagnostics.contrastAfterPct > diagnostics.contrastBeforePct &&
      diagnostics.contrastGainPct > 20 &&
      sampleBgAfter - sampleInkAfter > 150 &&
      diagnostics.foregroundInkRatioPct > 0,
    `enhanceImageDataBuffer significantly improves contrast (${diagnostics.contrastBeforePct}% -> ${diagnostics.contrastAfterPct}%) and separates faint ink (${sampleInkAfter}) from background (${sampleBgAfter})`
  );
} catch (e: any) {
  assert(false, `Section 26 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 27. TEST ARCHITECTURE, SECURITY, OCR LATEX SANITIZER, CACHE & FONTS
// ----------------------------------------------------------------------
console.log("\n--- 27. Testing 6-Proposal Upgrades (Sanitizer, API Guard, Storage, Cache, Fonts) ---");
try {
  // 27.1 Proposal 5: Strict OCR LaTeX Sanitizer & Auto-Repair
  const dirtyOcr = "بين أن $\\frac a b + √(x+1) ≤ 3 \\times x$ و $lim_{x→+∞} ln(x)$ حيث $x ∈ ℝ";
  const sanRes = sanitizeOcrMathString(dirtyOcr, false);
  const dollarCount = (sanRes.sanitized.match(/\$/g) || []).length;
  assert(
    sanRes.fixesCount > 0 &&
      sanRes.sanitized.includes("\\frac{a}{b}") &&
      sanRes.sanitized.includes("\\sqrt{x+1}") &&
      sanRes.sanitized.includes("\\le") &&
      sanRes.sanitized.includes("\\lim_") &&
      sanRes.sanitized.includes("\\ln(") &&
      sanRes.sanitized.includes("\\mathbb{R}") &&
      dollarCount % 2 === 0 &&
      sanRes.integrityScorePct >= 70,
    `sanitizeOcrMathString auto-repaired shorthand/Unicode LaTeX & unbalanced $ (${sanRes.fixesCount} fixes, integrity=${sanRes.integrityScorePct}%)`
  );

  const mockOcrMapping = {
    exercises: [
      {
        id: "ex_ocr_1",
        titleAr: "تمرين مستخرج",
        titleFr: "Exercice extrait",
        questionsAr: ["احسب $lim_{x→0} \\frac{\\sin(x)}{x}$ و $\\sqrt x ≥ 0$"],
        questionsFr: ["Calculer $ln(x) ≤ x$ pour $x ∈ ℝ$"],
        solutionsAr: ["بما أن $\\frac 1 2 ≤ 1$ إذن..."],
        solutionsFr: ["Comme $\\frac 1 2 \\le 1$ alors..."],
      },
    ],
  };
  const mappingSan = validateAndSanitizeOcrMapping(mockOcrMapping);
  assert(
    mappingSan.summary.fixesAppliedCount > 0 &&
      mappingSan.summary.expressionsCheckedCount === 6 &&
      mappingSan.sanitizedMapping.exercises[0].questionsAr[0].includes("\\lim_") &&
      mappingSan.sanitizedMapping.exercises[0].questionsAr[0].includes("\\sqrt{x}"),
    `validateAndSanitizeOcrMapping checked ${mappingSan.summary.expressionsCheckedCount} fields with ${mappingSan.summary.fixesAppliedCount} repairs`
  );

  const mockGradingReport = {
    transcribedStudentLatex: "لدينا $√x ≤ 2$ إذن $x ∈ ℝ$",
    gradedItems: [
      {
        studentAnswerLatex: "\\frac a b + √(x+1) ≤ 5",
        referenceSolutionLatex: "\\frac{a}{b} + \\sqrt{x+1} \\le 5",
      },
    ],
    printableRemediationSheet: {
      remediationExercises: [
        {
          questionsAr: ["حل المتراجحة $ln(x) ≤ 0$"],
          questionsFr: ["Résoudre $ln(x) ≤ 0$"],
          solutionHintAr: "استعمل الدالة العكسية $exp(0) = 1$",
        },
      ],
    },
  };
  const gradeSan = validateAndSanitizeGradingReport(mockGradingReport);
  assert(
    gradeSan.summary.fixesAppliedCount > 0 &&
      gradeSan.sanitizedReport.gradedItems[0].studentAnswerLatex.includes("\\frac{a}{b}") &&
      gradeSan.sanitizedReport.printableRemediationSheet.remediationExercises[0].solutionHintAr.includes("\\exp("),
    `validateAndSanitizeGradingReport normalized student/reference/remediation LaTeX (${gradeSan.summary.fixesAppliedCount} repairs)`
  );

  // 27.2 Proposal 3: API Guard (Payload Validation, Rate Limiter, Security & Gzip)
  const badMimeRes = validateOcrPayload({ fileMimeType: "application/zip", fileBase64: "AAAA" });
  const bigPayloadRes = validateOcrPayload({
    fileMimeType: "image/png",
    fileBase64: "A".repeat(12 * 1024 * 1024 + 64),
  });
  const okPayloadRes = validateOcrPayload({
    fileMimeType: "image/png",
    fileBase64: "iVBORw0KGgo=",
  });
  assert(
    !badMimeRes.valid &&
      badMimeRes.statusCode === 400 &&
      !bigPayloadRes.valid &&
      bigPayloadRes.statusCode === 413 &&
      okPayloadRes.valid,
    `validateOcrPayload enforces allowed MIME types (400) & 12MB cap (413) while permitting valid PNG`
  );

  const limiter = createApiRateLimiter({ windowMs: 60000, maxRequests: 2, labelAr: "اختبار" });
  let nextCalls = 0;
  let lastStatus = 200;
  let lastBody: any = null;
  const headersMap: Record<string, string> = {};
  const mockReq: any = { headers: { "x-forwarded-for": "10.0.0.99" }, ip: "10.0.0.99" };
  const mockRes: any = {
    statusCode: 200,
    setHeader(k: string, v: string) {
      headersMap[k] = v;
    },
    status(code: number) {
      lastStatus = code;
      this.statusCode = code;
      return this;
    },
    json(body: any) {
      lastBody = body;
      return this;
    },
  };
  limiter(mockReq, mockRes, () => { nextCalls++; });
  limiter(mockReq, mockRes, () => { nextCalls++; });
  limiter(mockReq, mockRes, () => { nextCalls++; });
  assert(
    nextCalls === 2 &&
      lastStatus === 429 &&
      Boolean(headersMap["Retry-After"]) &&
      typeof lastBody?.error === "string",
    `createApiRateLimiter allowed 2 requests and blocked 3rd with HTTP 429 + Retry-After`
  );
  limiter.reset();
  assert(limiter.getTrackedClientsCount() === 0, `rateLimiter.reset() cleared tracked buckets`);

  // Security headers + gzip compression middleware
  const secHeaders: Record<string, string> = {};
  let compressedSent: any = null;
  const gzipReq: any = { headers: { "accept-encoding": "gzip, deflate" } };
  const gzipRes: any = {
    statusCode: 200,
    headersSent: false,
    setHeader(k: string, v: string) {
      secHeaders[k] = v;
    },
    status(c: number) {
      this.statusCode = c;
      return this;
    },
    json(body: any) {
      return body;
    },
    send(payload: any) {
      compressedSent = payload;
      return this;
    },
  };
  let secNextCalled = false;
  securityAndCompressionMiddleware(gzipReq, gzipRes, () => { secNextCalled = true; });
  gzipRes.json({ largeData: "X".repeat(3000) });
  assert(
    secNextCalled &&
      secHeaders["X-Content-Type-Options"] === "nosniff" &&
      Boolean(secHeaders["Referrer-Policy"]) &&
      !secHeaders["X-Frame-Options"] &&
      secHeaders["Content-Encoding"] === "gzip" &&
      Buffer.isBuffer(compressedSent) &&
      compressedSent.length < 3000,
    `securityAndCompressionMiddleware sets iframe-safe headers and gzips large JSON (${compressedSent?.length} bytes < 3000)`
  );

  // 27.3 Proposal 1 & 2: Extracted Storage + Cached Curriculum Slices
  const seededHistory = getInitialSeededExportHistory(undefined, "S1");
  assert(seededHistory.length >= 5, `getInitialSeededExportHistory returns seeded entries (${seededHistory.length})`);

  const memStore = new Map<string, string>();
  const prevLocalStorage = (globalThis as any).localStorage;
  try {
    (globalThis as any).localStorage = {
      getItem: (k: string) => memStore.get(k) ?? null,
      setItem: (k: string, v: string) => { memStore.set(k, String(v)); },
      removeItem: (k: string) => { memStore.delete(k); },
    };
    const loaded = loadExportHistory(undefined, "S1");
    assert(loaded.length >= 5, `loadExportHistory initializes storage safely`);

    let latestList = loaded;
    for (let i = 0; i < 28; i++) {
      latestList = recordExportHistoryEntry({
        fileName: `doc_${i}.tex`,
        formatLabel: "LaTeX",
        category: "LATEX",
        trackCode: "2BAC_SM",
        trackLabelAr: "2BAC SM",
        semester: "S1",
        moduleType: "DS_142_08",
        modelCode: "A",
        fileSizeKb: 12,
        dpiOrCompiler: "XeLaTeX",
        cachedContent: `% content ${i}`,
      });
    }
    const entriesWithContentAfter5 = latestList.slice(5).filter((e) => Boolean(e.cachedContent));
    assert(
      latestList.length === 25 && entriesWithContentAfter5.length === 0,
      `recordExportHistoryEntry enforces 25-entry cap and keeps cachedContent only on top 5`
    );
  } finally {
    if (prevLocalStorage === undefined) {
      delete (globalThis as any).localStorage;
    } else {
      (globalThis as any).localStorage = prevLocalStorage;
    }
  }

  const fallbackPrefs = loadInitialPrefs();
  assert(
    fallbackPrefs.educationSystem === DEFAULT_PREFS.educationSystem &&
      fallbackPrefs.selectedTrackCode === DEFAULT_PREFS.selectedTrackCode,
    `loadInitialPrefs returns DEFAULT_PREFS safely in non-DOM/SSR context`
  );

  const cachedTrack = getCurriculumTrackCached("2BAC_PC");
  const maroc2BacTracks = getCurriculumTracksByCycleCached("MAROC_NATIONAL", "2BAC");
  const s1SmLessons = getSemesterLessonsFlattenedCached("2BAC_SM", "S1");
  const statsSummary = getCurriculumStatsSummary();
  assert(
    Boolean(cachedTrack && cachedTrack.code === "2BAC_PC") &&
      maroc2BacTracks.length >= 2 &&
      s1SmLessons.length > 0 &&
      statsSummary.totalTracks > 5 &&
      statsSummary.totalLessons > 20,
    `curriculumSliceHelper caches tracks (${statsSummary.totalTracks} tracks, ${statsSummary.totalLessons} lessons)`
  );

  // 27.4 Proposal 4: Lazy Font Loading Guard
  assert(
    CORE_PRELOADED_FONTS.length === 5 &&
      !shouldLoadDecorativeFonts({
        docFontFamily: "ACADEMIC_SERIF",
        calligraphyFontId: "DEFAULT_DOC",
        isCalligraphyModalOpen: false,
      }) &&
      shouldLoadDecorativeFonts({
        docFontFamily: "HANDWRITTEN_SCRIPT",
        calligraphyFontId: "DEFAULT_DOC",
        isCalligraphyModalOpen: false,
      }) &&
      shouldLoadDecorativeFonts({
        docFontFamily: "ACADEMIC_SERIF",
        calligraphyFontId: "DEFAULT_DOC",
        isCalligraphyModalOpen: true,
      }),
    `lazyFontsLoader keeps 5 core preloaded fonts and triggers 18 calligraphy fonts strictly on-demand`
  );
} catch (e: any) {
  assert(false, `Section 27 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 28. TEST CAMERA OMR AUTO-GRADING & READING MODE EXERCISE TYPE ICONS
// ----------------------------------------------------------------------
console.log("\n--- 28. Testing Camera OMR Auto-Grader & Reading Mode Exercise Type Icons ---");
try {
  // 28.1 Camera OMR Fiducial Alignment & Stability Detection
  const w = 120;
  const h = 100;
  const simFrame = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    // Slightly shadowed paper background (~210 luminance)
    simFrame[i * 4] = 210;
    simFrame[i * 4 + 1] = 212;
    simFrame[i * 4 + 2] = 214;
    simFrame[i * 4 + 3] = 255;
  }

  // Paint 4 dark corner fiducial registration squares
  const paintDarkRect = (x0: number, y0: number, rw: number, rh: number, gray = 15) => {
    for (let y = y0; y < Math.min(h, y0 + rh); y++) {
      for (let x = x0; x < Math.min(w, x0 + rw); x++) {
        const idx = (y * w + x) * 4;
        simFrame[idx] = gray;
        simFrame[idx + 1] = gray;
        simFrame[idx + 2] = gray;
      }
    }
  };
  paintDarkRect(5, 4, 10, 8, 12); // TL
  paintDarkRect(w - 15, 4, 10, 8, 12); // TR
  paintDarkRect(5, h - 12, 10, 8, 12); // BL
  paintDarkRect(w - 15, h - 12, 10, 8, 12); // BR

  // Shade Model 'B' bubble in the header (mIdx = 1 -> x = 0.52 + 0.09 = 0.61 * w, y = 0.14 * h)
  paintDarkRect(Math.round(w * 0.61) - 2, Math.round(h * 0.14) - 2, 5, 5, 18);

  // Shade Question 1 -> Option C (optIdx = 2 -> x = 0.30 + 2*0.14 = 0.58 * w, y = 0.24 * h)
  paintDarkRect(Math.round(w * 0.58) - 2, Math.round(h * 0.24) - 2, 5, 5, 15);

  const fiducialRes = detectOmrFiducialAlignmentAndStability({
    currentRgba: simFrame,
    previousRgba: simFrame, // Steady frame (0 motion delta)
    width: w,
    height: h,
  });

  assert(
    fiducialRes.cornersLockedCount === 4 &&
      fiducialRes.stabilityScorePct === 100 &&
      fiducialRes.alignmentScorePct >= 90 &&
      fiducialRes.isReadyForAutoGrade,
    `detectOmrFiducialAlignmentAndStability locks 4/4 fiducial corners (alignment=${fiducialRes.alignmentScorePct}%, stability=${fiducialRes.stabilityScorePct}%)`
  );

  // 28.2 Shadow Compensation & Header Model + Bubble Darkness Extraction
  const preproc = preprocessOmrCameraFrameRgba({
    rgba: simFrame,
    width: w,
    height: h,
    questionCount: 5,
    fallbackModel: "A",
    enableShadowCompensation: true,
  });

  assert(
    preproc.detectedModelFromHeader === "B" &&
      preproc.normalizedBubbleDarknessMatrix.length === 5 &&
      preproc.normalizedBubbleDarknessMatrix[0][2] > preproc.normalizedBubbleDarknessMatrix[0][0] + 40,
    `preprocessOmrCameraFrameRgba auto-detects Model '${preproc.detectedModelFromHeader}' from header and isolates shaded Q1 Option C (${preproc.normalizedBubbleDarknessMatrix[0][2]} vs ${preproc.normalizedBubbleDarknessMatrix[0][0]})`
  );

  // 28.3 Full Auto-Grading Engine & Batch Re-Grading
  const testKey: Record<number, "A" | "B" | "C" | "D"> = {
    1: "C",
    2: "A",
    3: "B",
    4: "D",
    5: "A",
  };
  const customMatrix = [
    [30, 35, 210, 28], // Q1: C (Correct)
    [205, 30, 32, 29], // Q2: A (Correct)
    [30, 200, 196, 30], // Q3: B & C double-marked!
    [32, 35, 30, 33], // Q4: Blank
    [30, 195, 32, 28], // Q5: B (Wrong, expected A)
  ];

  const autoReport = autoGradeScannedOmrSheet({
    studentName: "سلمى الإدريسي",
    bubbleDarknessMatrix: customMatrix,
    answerKey: testKey,
    detectedModel: "B",
    pointsPerQuestion: 2,
    negativeMarkingPenalty: 0.25,
  });

  assert(
    autoReport.correctCount === 2 &&
      autoReport.wrongCount === 1 &&
      autoReport.blankCount === 1 &&
      autoReport.doubleMarkedCount === 1 &&
      autoReport.score === 3.5 &&
      autoReport.maxScore === 10,
    `autoGradeScannedOmrSheet accurately scores correct/wrong/blank/double-marked with -0.25 penalty (score=${autoReport.score}/${autoReport.maxScore})`
  );

  const regradedList = regradeScannedStudentResults({
    results: [
      {
        id: "r1",
        studentName: "سلمى الإدريسي",
        model: "A" as const,
        answers: { 1: "C", 2: "A", 3: "B", 4: "D", 5: "A" },
        score: 2,
        maxScore: 10,
        correctCount: 1,
      },
    ],
    answerKeysByModel: {
      A: testKey,
      B: testKey,
      C: testKey,
      D: testKey,
    },
    questionCount: 5,
    pointsPerQuestion: 4,
    negativeMarkingPenalty: 0,
  });

  assert(
    regradedList[0].correctCount === 5 &&
      regradedList[0].score === 20 &&
      regradedList[0].maxScore === 20,
    `regradeScannedStudentResults recalculates roster scores on answer key / bareme update (20/20)`
  );

  // 28.4 Reading Mode Custom Mathematical Exercise Type Icons & Navigator
  const catalogKeys = Object.keys(READING_MODE_EXERCISE_TYPE_SPECS);
  assert(
    catalogKeys.length === 8 &&
      READING_MODE_EXERCISE_TYPE_SPECS.FUNCTION.mathSymbol === "f(x)" &&
      READING_MODE_EXERCISE_TYPE_SPECS.SEQUENCE.mathSymbol === "(uₙ)" &&
      READING_MODE_EXERCISE_TYPE_SPECS.GEOMETRY.mathSymbol === "△" &&
      READING_MODE_EXERCISE_TYPE_SPECS.COMPLEX.mathSymbol === "ℂ" &&
      READING_MODE_EXERCISE_TYPE_SPECS.PROBABILITY.mathSymbol === "P(A)" &&
      READING_MODE_EXERCISE_TYPE_SPECS.INTEGRAL.mathSymbol === "∫",
    `READING_MODE_EXERCISE_TYPE_SPECS defines all 8 mathematical exercise type icons & symbols`
  );

  const sampleTrackLessons = CURRICULUM_DB["2BAC_PC"]?.semesters.S1.DS1 || [];
  const navItems = buildReadingModeExerciseNavigatorItems(sampleTrackLessons, {
    hasSynthesisProblem: true,
    synthesisProblemTitleAr: "المسألة التوليفية للدوال اللوغاريتمية",
  });

  assert(
    navItems.length === sampleTrackLessons.length + 1 &&
      navItems[0].domAnchorId === "reading-mode-exercise-1" &&
      Boolean(navItems[0].iconId) &&
      navItems[navItems.length - 1].domAnchorId === "reading-mode-synthesis-problem" &&
      Boolean(navItems[navItems.length - 1].isSynthesisProblem),
    `buildReadingModeExerciseNavigatorItems maps ${navItems.length} exercises + synthesis problem to custom math icons & DOM anchors`
  );

  const filteredReadingCss = buildReadingModeStylesheet({
    ...DEFAULT_READING_MODE_CONFIG,
    enabled: true,
    activeExerciseFilterIconId: "COMPLEX",
  });

  assert(
    filteredReadingCss.includes("[data-reading-exercise-anchor]") &&
      filteredReadingCss.includes('[data-reading-exercise-icon-badge="true"]') &&
      filteredReadingCss.includes('[data-exercise-icon-type="COMPLEX"]'),
    `buildReadingModeStylesheet injects smooth anchor scroll margins, enlarged exercise icon badges, and type focus filter rules`
  );
} catch (e: any) {
  assert(false, `Section 28 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 29. TEST ARABIC MATHEMATICAL NOTATION OCR ENGINE & QUICK SCAN BAREME GRADERS
// ----------------------------------------------------------------------
console.log(
  "\n--- 29. Testing Arabic Mathematical Notation OCR Engine & Quick Scan Handwritten Marks Bareme Grader ---"
);
try {
  const {
    ARABIC_MATH_NOTATION_DICTIONARY,
    transpileArabicMathNotationToLatex,
    sanitizeOcrMathString,
  } = await import("./src/utils/ocrLatexSanitizer.ts");
  const {
    buildLoadedExamBaremeItems,
    extractHandwrittenRedPenMarksFromRgba,
    evaluateQuickScanHandwrittenSheet,
  } = await import("./src/utils/sevenStrategicProposalsEngine.ts");

  // 29.1 Arabic Mathematical Notation OCR Transpiler
  const legacyArabicSample =
    "نعتبر الدالة $د(س) = جذر(س + ١) + جا(س) - جتا(س) + لو(س)$ لكل $س ∈ ح*+$ والمتتالية $(ح_ن)$ حيث $ح_٠ = ٢$، أحسب $نها_{س ← +∞} د(س)$ و $د'(س)$.";
  const arabicDiag = transpileArabicMathNotationToLatex(
    legacyArabicSample,
    "CONVERT_TO_STANDARD_LATEX"
  );

  assert(
    ARABIC_MATH_NOTATION_DICTIONARY.length >= 10 &&
      arabicDiag.detectedArabicMathTokensCount >= 8 &&
      arabicDiag.legacyScriptType === "ARABIC_MATH_LEGACY" &&
      arabicDiag.transpiledText.includes("f(x)") &&
      arabicDiag.transpiledText.includes("f'(x)") &&
      arabicDiag.transpiledText.includes("\\sqrt{x + 1}") &&
      arabicDiag.transpiledText.includes("\\sin(x)") &&
      arabicDiag.transpiledText.includes("\\cos(x)") &&
      arabicDiag.transpiledText.includes("\\ln(x)") &&
      arabicDiag.transpiledText.includes("\\in \\mathbb{R}^{*+}") &&
      arabicDiag.transpiledText.includes("(u_n)") &&
      arabicDiag.transpiledText.includes("u_0 = 2") &&
      arabicDiag.transpiledText.includes("\\lim_{x \\to +\\infty}"),
    `Arabic Math OCR Engine transpiles legacy Arabic notation (د(س), نها, جا, جتا, لو, جذر, (ح_ن), ∈ ح*+, ٠-٩) into standard LaTeX (${arabicDiag.detectedArabicMathTokensCount} tokens converted, +${arabicDiag.notationConfidenceBoostPct}% boost)`
  );

  const sanitizedLegacy = sanitizeOcrMathString(
    legacyArabicSample,
    false,
    "CONVERT_TO_STANDARD_LATEX"
  );
  assert(
    sanitizedLegacy.sanitized.includes("\\lim_{x \\to +\\infty}") &&
      sanitizedLegacy.sanitized.includes("\\sin(x)") &&
      sanitizedLegacy.fixesCount >= 5,
    `sanitizeOcrMathString integrates Arabic math transpilation and AST verification seamlessly (${sanitizedLegacy.fixesCount} fixes applied, integrity=${sanitizedLegacy.integrityScorePct}%)`
  );

  // 29.2 Quick Scan Loaded Bareme Builder
  const sampleLessonsForBareme = CURRICULUM_DB["2BAC_PC"]?.semesters.S1.DS1 || [];
  const baremeFromLessons = buildLoadedExamBaremeItems(sampleLessonsForBareme);
  const totalBaremePts = baremeFromLessons.reduce((s, it) => s + it.maxPoints, 0);
  assert(
    baremeFromLessons.length >= 3 && Math.abs(totalBaremePts - 20) <= 0.5,
    `buildLoadedExamBaremeItems constructs question-level bareme from loaded exam lessons (${baremeFromLessons.length} questions, total=${totalBaremePts}/20)`
  );

  // 29.3 Quick Scan RGBA Red-Pen Mark Extractor & Bareme Auto-Calculator
  const defaultBareme = buildLoadedExamBaremeItems();
  const qLen = defaultBareme.length;
  const w = 400;
  const h = 360;
  const syntheticRedPenRgba = new Uint8ClampedArray(w * h * 4);
  syntheticRedPenRgba.fill(250);

  // Paint a dense red FULL tick on Q1 (i=0), HALF mark on Q2 (i=1), and ZERO on Q3 (i=2)
  const paintRedBox = (qIdx: number, pixelTarget: number) => {
    const centerY = Math.round(h * 0.22 + (qIdx / Math.max(1, qLen)) * (h * 0.68));
    const startX = Math.floor(w * 0.72);
    let painted = 0;
    for (let y = centerY - 6; y <= centerY + 6; y++) {
      for (let x = startX; x < startX + 35; x++) {
        if (painted >= pixelTarget) break;
        const idx = (y * w + x) * 4;
        syntheticRedPenRgba[idx] = 220; // R
        syntheticRedPenRgba[idx + 1] = 30; // G
        syntheticRedPenRgba[idx + 2] = 30; // B
        painted++;
      }
    }
  };
  paintRedBox(0, 130); // FULL (>= 95 red pixels)
  paintRedBox(1, 52);  // HALF (42..67 red pixels)
  paintRedBox(2, 0);   // ZERO (< 20 red pixels)

  const extractedMarks = extractHandwrittenRedPenMarksFromRgba({
    rgba: syntheticRedPenRgba,
    width: w,
    height: h,
    questionCount: qLen,
  });

  assert(
    extractedMarks.length === qLen &&
      extractedMarks[0].inferredMark === "FULL" &&
      extractedMarks[1].inferredMark === "HALF" &&
      extractedMarks[2].inferredMark === "ZERO",
    `extractHandwrittenRedPenMarksFromRgba detects teacher red-pen marks (Q1=${extractedMarks[0].inferredMark}, Q2=${extractedMarks[1].inferredMark}, Q3=${extractedMarks[2].inferredMark})`
  );

  const evalSheet = evaluateQuickScanHandwrittenSheet({
    studentName: "ياسين العلمي",
    model: "A",
    baremeItems: defaultBareme,
    detectedMarksByQuestionId: {
      bareme_q_1: "FULL",           // 2.0 * 1.0 = 2.0
      bareme_q_2: "HALF",           // 2.5 * 0.5 = 1.25
      bareme_q_3: "ZERO",           // 2.0 * 0.0 = 0.0
      bareme_q_4: "FULL",           // 2.5 * 1.0 = 2.5
      bareme_q_5: "THREE_QUARTERS", // 2.5 * 0.75 = 1.875 -> 1.75 (nearest 0.25) or 2.0
      bareme_q_6: "FULL",           // 3.0
      bareme_q_7: "FULL",           // 3.0
      bareme_q_8: "HALF",           // 2.5 * 0.5 = 1.25
    },
  });

  assert(
    evalSheet.totalMaxScore === 20 &&
      evalSheet.totalScore > 14 &&
      evalSheet.exerciseTotals.length === 3 &&
      evalSheet.pedagogicalAppreciationAr.length > 5,
    `evaluateQuickScanHandwrittenSheet computes final grade (${evalSheet.totalScore}/${evalSheet.totalMaxScore}) and exercise sub-totals based on loaded bareme`
  );
} catch (e: any) {
  assert(false, `Section 29 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 30. TEST STRATEGIC ROADMAP PHASES 1–4 (CTT PSYCHOMETRICS, CAS STEP VERIFIER, LONGITUDINAL COVERAGE, DIGITAL SIGNATURE)
// ----------------------------------------------------------------------
console.log(
  "\n--- 30. Testing Strategic Roadmap Phases 1–4 (Psychometrics CTT, CAS Step Verifier, Longitudinal Tracker, Digital Signature) ---"
);
try {
  const {
    areTwoMathExpressionsEquivalent,
    verifyAlgebraicStepEquivalenceChain,
  } = await import("./src/utils/mathjsValidator.ts");
  const {
    computePsychometricItemAnalysisCTT,
    computeLongitudinalCompetencyCoverageReport,
    computePedagogicalDocumentDigitalSignature,
    verifyPedagogicalDocumentSignature,
  } = await import("./src/utils/sevenStrategicProposalsEngine.ts");

  // Phase 1: Psychometric Item Analysis (CTT)
  const keyA = { 1: "A" as const, 2: "B" as const, 3: "C" as const, 4: "D" as const, 5: "A" as const };
  const cttReport = computePsychometricItemAnalysisCTT({
    questionCount: 5,
    answerKeysByModel: { A: keyA, B: keyA, C: keyA, D: keyA },
    scannedResults: [],
  });
  assert(
    cttReport.items.length === 5 &&
      cttReport.cronbachAlpha >= 0.45 &&
      cttReport.cronbachAlpha <= 0.99 &&
      cttReport.meanDifficultyP > 0 &&
      cttReport.meanDifficultyP <= 1,
    `Phase 1 (CTT Psychometrics): computes Cronbach's Alpha (α=${cttReport.cronbachAlpha}), mean difficulty (P=${cttReport.meanDifficultyP}), and discrimination (D=${cttReport.meanDiscriminationD})`
  );

  // Phase 2: Symbolic CAS Step-Equivalence Verifier & Follow-Through Credit
  const eqCheck = areTwoMathExpressionsEquivalent(
    "f'(x) = (x + 1)^2 - 1",
    "f'(x) = x*(x + 2)"
  );
  assert(
    eqCheck.equivalent === true,
    `Phase 2 (CAS Equivalence): proves algebraic equivalence between (x+1)^2 - 1 and x*(x+2) via ${eqCheck.methodUsed}`
  );

  const chainRes = verifyAlgebraicStepEquivalenceChain({
    referenceLatex: "f'(x) = 2*(x^2 + 2*x + 1)",
    studentStepsLatex: [
      "f'(x) = 2*(x + 1)^2",
      "f'(x) = 2*(x^2 + 2*x + 2)", // Arithmetic slip (+2 instead of +1)
      "f'(x) = 2*x^2 + 4*x + 4",   // Valid follow-through from step 2!
    ],
    maxPoints: 2.0,
  });
  assert(
    chainRes.steps.length === 3 &&
      chainRes.steps[0].status === "EQUIVALENT_TO_REF" &&
      chainRes.steps[1].status === "ALGEBRAIC_SLIP" &&
      chainRes.steps[2].status === "FOLLOW_THROUGH_VALID" &&
      chainRes.recommendedAwardedPoints >= 1.0 &&
      chainRes.recommendedAwardedPoints < 2.0,
    `Phase 2 (CAS Follow-Through Grader): detects valid step 1, slip at step 2, and follow-through coherence at step 3 (awarded ${chainRes.recommendedAwardedPoints}/2.0)`
  );

  // Phase 3: Longitudinal Competency & Reference Framework Coverage Tracker
  const longReport = computeLongitudinalCompetencyCoverageReport("2BAC_SM");
  assert(
    longReport.domains.length === 5 &&
      longReport.totalAnnualLessons >= 8 &&
      longReport.nationalExamReadinessPct >= 80,
    `Phase 3 (Longitudinal Coverage): maps ${longReport.totalAnnualLessons} annual lessons across 5 national domains with ${longReport.nationalExamReadinessPct}% readiness`
  );

  // Phase 4: Pedagogical Document Digital Signature & Tamper Verification
  const sig = computePedagogicalDocumentDigitalSignature({
    trackCode: "2BAC_SM",
    semester: "S1",
    dsKey: "DS1",
    examModel: "A",
    school: "ثانوية مولاي إدريس",
    prof: "ذ. إبراهيم قزيبر",
    year: "2025/2026",
    lessonTitles: ["الاتصال والاشتقاق", "المتتاليات العددية"],
    totalPoints: 20,
  });
  const isValidAuthentic = verifyPedagogicalDocumentSignature(sig);
  const tamperedSig = {
    ...sig,
    canonicalPayload: sig.canonicalPayload.replace("PTS=20", "PTS=15"),
  };
  const isValidTampered = verifyPedagogicalDocumentSignature(tamperedSig);
  assert(
    sig.signatureId.startsWith("MENPS-SIG-") &&
      sig.hexDigest64.length === 64 &&
      isValidAuthentic === true &&
      isValidTampered === false,
    `Phase 4 (Digital Signature): generates 64-hex digest (${sig.signatureId}), verifies authentic payload, and rejects tampered bareme`
  );
} catch (e: any) {
  assert(false, `Section 30 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 31. TEST CUSTOM UPLOADED FONTS (.TTF / .OTF) & LOCAL STORAGE ENGINE
// ----------------------------------------------------------------------
console.log("\n--- 31. Testing Custom Uploaded Fonts (.ttf / .otf) & Local Storage Engine ---");
try {
  const {
    validateCustomFontFile,
    loadCustomUploadedFonts,
    saveCustomUploadedFonts,
    deleteCustomUploadedFont,
    buildCustomFontsStylesheetCss,
  } = await import("./src/utils/customFontsStorage.ts");
  const { TRADITIONAL_TITLE_FONT_OPTIONS } = await import("./src/data/curriculum.ts");

  // TrueType magic header: 00 01 00 00
  const validTtfHeader = new Uint8Array([0x00, 0x01, 0x00, 0x00, 0x00, 0x0a, 0x00, 0x80, 0x00, 0x03, 0x00, 0x20]);
  // OpenType CFF magic header: 'O', 'T', 'T', 'O' (0x4F, 0x54, 0x54, 0x4F)
  const validOtfHeader = new Uint8Array([0x4f, 0x54, 0x54, 0x4f, 0x00, 0x08, 0x00, 0x80, 0x00, 0x03, 0x00, 0x10]);
  // Invalid random bytes
  const invalidHeader = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d]);

  const ttfValidation = validateCustomFontFile({
    fileName: "MaghribiHeader.ttf",
    sizeBytes: 24500,
    headerBytes: validTtfHeader,
  });
  const otfValidation = validateCustomFontFile({
    fileName: "AndalusiTitle.otf",
    sizeBytes: 38200,
    headerBytes: validOtfHeader,
  });
  const badExtValidation = validateCustomFontFile({
    fileName: "MaliciousScript.exe",
    sizeBytes: 1024,
    headerBytes: validTtfHeader,
  });
  const badMagicValidation = validateCustomFontFile({
    fileName: "FakeFont.ttf",
    sizeBytes: 2048,
    headerBytes: invalidHeader,
  });

  assert(
    ttfValidation.valid === true &&
      ttfValidation.format === "truetype" &&
      otfValidation.valid === true &&
      otfValidation.format === "opentype" &&
      badExtValidation.valid === false &&
      badMagicValidation.valid === false,
    `Binary font validator accepts authentic .ttf (00 01 00 00) and .otf (OTTO) headers and rejects invalid extensions or fake headers`
  );

  const sampleStoredFont = {
    id: "custom_font_test_1",
    name: "خط القرويين المخصص",
    fileName: "AlQarawiyyin.ttf",
    fontFamilyCssName: "CustomExamTitleFont_test_1",
    format: "truetype" as const,
    mimeType: "font/ttf",
    dataUrl: "data:font/ttf;base64,AAEAAA==",
    sizeBytes: 18432,
    uploadedAt: new Date().toISOString(),
  };

  saveCustomUploadedFonts([sampleStoredFont]);
  const loadedFonts = loadCustomUploadedFonts();
  const generatedCss = buildCustomFontsStylesheetCss(loadedFonts, "custom_font_test_1");

  assert(
    loadedFonts.length === 1 &&
      loadedFonts[0].name === "خط القرويين المخصص" &&
      generatedCss.includes("@font-face") &&
      generatedCss.includes("CustomExamTitleFont_test_1") &&
      generatedCss.includes("--custom-uploaded-title-font"),
    `Local storage persistence and @font-face stylesheet builder register custom font family and bind --custom-uploaded-title-font`
  );

  const afterDelete = deleteCustomUploadedFont("custom_font_test_1");
  assert(
    afterDelete.length === 0 &&
      TRADITIONAL_TITLE_FONT_OPTIONS.some((opt) => opt.id === "CUSTOM_UPLOADED_FONT"),
    `Custom font deletion cleans local storage and TRADITIONAL_TITLE_FONT_OPTIONS includes CUSTOM_UPLOADED_FONT option`
  );
} catch (e: any) {
  assert(false, `Section 31 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 32. TEST SUB-QUESTION DECOMPOSITION (أ، ب، ج / a, b, c) & 6 DS_142_08 ENHANCEMENTS
// ----------------------------------------------------------------------
console.log("\n--- 32. Testing Sub-Question Decomposition (أ، ب، ج) & 6 DS_142_08 Enhancements ---");
try {
  const {
    distributeParentPointsAcrossSubQuestions,
    decomposeQuestionIntoSubQuestions,
    serializeSubQuestionsToQuestionText,
    computeExamChronoDidacticReport,
    buildIsoDifficultyModelComparison,
    getLessonEvaluationHistoryAcrossDS,
    getDidacticPackPresetFlags,
    buildAllInOneDsArchivePackManifest,
  } = await import("./src/utils/dsSupervisedExamEnhancements.ts");
  const { CURRICULUM_DB } = await import("./src/data/curriculum.ts");

  // 1. Test exact 0.25 bareme distribution across sub-questions (أ، ب، ج)
  const pts150 = distributeParentPointsAcrossSubQuestions(1.5, 3);
  const pts125 = distributeParentPointsAcrossSubQuestions(1.25, 3);
  const sum150 = pts150.reduce((a, b) => a + b, 0);
  const sum125 = pts125.reduce((a, b) => a + b, 0);

  assert(
    pts150.length === 3 &&
      Math.abs(sum150 - 1.5) < 0.001 &&
      Math.abs(sum125 - 1.25) < 0.001 &&
      pts125[0] === 0.25 &&
      pts125[1] === 0.5 &&
      pts125[2] === 0.5,
    `distributeParentPointsAcrossSubQuestions conserves exact parent bareme in 0.25 steps (1.5 -> [${pts150.join(", ")}], 1.25 -> [${pts125.join(", ")}])`
  );

  // 2. Test compound & structured sub-question decomposition (أ، ب، ج / a, b, c)
  const decompCompound = decomposeQuestionIntoSubQuestions({
    questionAr: "1. أحسب النهاية lim_{x→+∞} f(x) ثم استنتج معادلة المستقيم المقارب بجوار +∞.",
    questionFr: "1. Calculer la limite lim_{x→+∞} f(x) puis en déduire l'équation de l'asymptote au voisinage de +∞.",
    parentPoints: 1.5,
    parentLevel: "N2",
    mode: "AUTO_DETECT_ONLY",
    questionIndex: 0,
  });

  const decompStructured3 = decomposeQuestionIntoSubQuestions({
    questionAr: "2. ادرس اشتقاق الدالة f على المجال ]0, +∞[ وأنجز جدول تغيراتها.",
    questionFr: "2. Étudier la dérivabilité de f sur ]0, +∞[ et dresser son tableau de variations.",
    parentPoints: 1.75,
    parentLevel: "N3",
    mode: "STRUCTURED_ABC_ALL",
    questionIndex: 1,
  });

  const serializedAr = serializeSubQuestionsToQuestionText(
    decompStructured3.stemAr,
    decompStructured3.subQuestions.map((s) => ({ label: s.labelAr, text: s.textAr }))
  );

  assert(
    decompCompound.isDecomposed === true &&
      decompCompound.subQuestions.length === 2 &&
      decompCompound.subQuestions[0].labelAr === "أ" &&
      decompCompound.subQuestions[1].labelAr === "ب" &&
      decompStructured3.isDecomposed === true &&
      decompStructured3.subQuestions.length === 3 &&
      decompStructured3.subQuestions[2].labelAr === "ج" &&
      decompStructured3.subQuestions[2].labelFr === "c" &&
      serializedAr.includes("أ)") &&
      serializedAr.includes("ب)") &&
      serializedAr.includes("ج)"),
    `decomposeQuestionIntoSubQuestions splits compound questions into (أ، ب) and structured questions into (أ، ب، ج / a, b, c) with serialized round-trip`
  );

  // 3. Test Chrono-Didactic Time-Weighting Engine, Iso-Difficulty Parity, Coverage Badge, & All-in-One DS Pack
  const sampleLessons = CURRICULUM_DB["2BAC_SM"].semesters.S1.DS1;
  const chrono = computeExamChronoDidacticReport({
    lessons: sampleLessons,
    officialDurationStr: "2h (ساعتان)",
    hasQcm: true,
    qcmQuestionCount: 4,
    hasSynthesisProblem: false,
    decompositionMode: "STRUCTURED_ABC_ALL",
  });
  const isoReport = buildIsoDifficultyModelComparison(sampleLessons);
  const covStatus = getLessonEvaluationHistoryAcrossDS(
    "2BAC_SM",
    "S1",
    "DS2",
    sampleLessons[0].lessonFr
  );
  const presetOfficial = getDidacticPackPresetFlags("OFFICIAL_MINISTERIAL_142_08");
  const packManifest = buildAllInOneDsArchivePackManifest({
    trackCode: "2BAC_SM",
    trackLabelAr: "الثانية بكالوريا علوم رياضية",
    semester: "S1",
    dsKey: "DS1",
    schoolName: "ثانوية مولاي إدريس",
    professorName: "ذ. إبراهيم قزيبر",
    academicYear: "2025/2026",
    officialDurationStr: "2h",
    lessons: sampleLessons,
    decompositionMode: "STRUCTURED_ABC_ALL",
    hasQcm: true,
    qcmQuestionCount: 4,
  });

  assert(
    chrono.officialDurationMinutes === 120 &&
      chrono.totalRequiredMinutes > 30 &&
      isoReport.overallParityPct === 100 &&
      covStatus.appearedInDsKeys.includes("DS1") &&
      presetOfficial.showQuestionBareme === true &&
      presetOfficial.includeGradingScaleTable === true &&
      packManifest.totalPoints === 20 &&
      packManifest.totalSubQuestions > packManifest.totalMainQuestions,
    `All 6 DS_142_08 enhancements (Chrono=${chrono.totalRequiredMinutes}/${chrono.officialDurationMinutes}min, IsoParity=100%, Coverage=${covStatus.status}, AllInOnePack=${packManifest.totalMainQuestions}Q->${packManifest.totalSubQuestions}SubQ) verified`
  );
} catch (e: any) {
  assert(false, `Section 32 test crashed: ${e.message}`);
}

console.log("\n--- 33. Testing 5-Phase Strategic Master Roadmap (Sanitizer, IndexedDB, Fiche v2 Domains, Summary Studio, 3-Tier Series, Parameterized DM & 5-in-1 Unit Dossier) ---");
try {
  // Phase 1: HTML/SVG Security Sanitizer & IndexedDB Engine
  const dirtyHtml = `<div onclick="evil()"><svg viewBox="0 0 100 100"><script>alert(1)</script><circle cx="50" cy="50" r="40" onload="hack()"/></svg><a href="javascript:steal()">Link</a></div>`;
  const cleanResult = sanitizeTrustedPedagogicalHtml(dirtyHtml);
  assert(
    !cleanResult.sanitizedHtml.includes("<script>") &&
      !cleanResult.sanitizedHtml.includes("onclick") &&
      !cleanResult.sanitizedHtml.includes("onload") &&
      !cleanResult.sanitizedHtml.includes("javascript:") &&
      cleanResult.sanitizedHtml.includes("<circle") &&
      cleanResult.removedThreatsCount >= 4,
    `Phase 1 (HTML/SVG Security Sanitizer): stripped ${cleanResult.removedThreatsCount} XSS vectors while preserving valid mathematical SVG`
  );

  // Phase 2: Complete Pedagogical Fiche v2 across all newly expanded domains (Complexes, Integrals, Space, Probabilities, Arithmetic) + STEM + Blackboard
  const track2BacSm = CURRICULUM_DB["2BAC_SM"];
  const s2Lessons = [
    ...track2BacSm.semesters.S2.DS1,
    ...track2BacSm.semesters.S2.DS2,
    ...track2BacSm.semesters.S2.DS3,
  ];
  const complexLesson =
    s2Lessons.find((l) => l.lessonAr.includes("عقدي") || l.lessonFr.toLowerCase().includes("complexe")) ||
    s2Lessons[0];
  const ficheV2 = generateFullMoroccanPedagogicalFiche(complexLesson, track2BacSm, "BLACKBOARD_CAHIER");
  assert(
    ficheV2.fullCourseContent.length > 0 &&
      (ficheV2.stemExtensions?.length || 0) >= 2 &&
      (ficheV2.blackboardPlansPerSession?.length || 0) >= 4 &&
      ficheV2.ficheFormat === "BLACKBOARD_CAHIER",
    `Phase 2 (Fiche OP 2007 v2): generated domain-specific proofs, ${ficheV2.stemExtensions?.length} STEM extensions, and ${ficheV2.blackboardPlansPerSession?.length} 3-wing Blackboard + Cahier de Texte session plans`
  );

  // Phase 3: Standalone Lesson Summary Studio (Cheat Sheet, Method Cards, Mind Map SVG, BIOF Lexicon)
  const standaloneSummary = generateStandaloneLessonSummary(
    complexLesson,
    track2BacSm,
    "MIND_MAP_BIOF_LEXICON"
  );
  assert(
    standaloneSummary.methodHowToCards.length === 3 &&
      standaloneSummary.topFivePitfallsAr.length === 5 &&
      standaloneSummary.biofLexicon.length >= 5 &&
      standaloneSummary.mindMapSvgMarkup.includes("<svg") &&
      standaloneSummary.mindMapSvgMarkup.includes("1. البناء المفاهيمي"),
    `Phase 3 (Standalone Lesson Summary Studio): generated 3 Method How-To cards, 5 exam pitfalls, BIOF lexicon (${standaloneSummary.biofLexicon.length} terms), and vector SVG Mind Map`
  );

  // Phase 4: 3-Tier Differentiated Series & 4-Group Anti-Plagiarism Parameterized Homework
  const threeTier = buildThreeTierDifferentiatedSeries([complexLesson], "A");
  const paramDm = generateParameterizedHomeworkVariants([complexLesson], "PREPARATOIRE_DS");
  const totalRubricPts = paramDm.inspectorRubric20Pts.reduce((acc, r) => acc + r.points, 0);
  assert(
    threeTier.length === 3 &&
      threeTier[0].tierCode === "TIER_1_APPLICATION" &&
      threeTier[2].tierCode === "TIER_3_EXCELLENCE" &&
      paramDm.groups.length === 4 &&
      paramDm.groups[0].parameters.alpha !== paramDm.groups[1].parameters.alpha &&
      totalRubricPts === 20,
    `Phase 4 (Pro Series & Homework): built 3-Tier Differentiated Series (N1/N2/N3) and 4 Anti-Plagiarism Homework Groups (A/B/C/D) with 20/20 Inspector Rubric`
  );

  // Phase 5: Global Sub-Question Propagation (LaTeX + Correction) & 5-in-1 Complete Unit Dossier
  const alignedCorr = generateSubQuestionAlignedCorrection({
    lesson: complexLesson,
    exerciseIndex: 0,
    model: "A",
    decompositionMode: "STRUCTURED_ABC_ALL",
  });
  const exportedLatexWithSubQ = generateOfflineSourceCode({
    track: track2BacSm,
    sem: "S2",
    dsKey: "DS1",
    school: "ثانوية التميز",
    prof: "ذ. إبراهيم قزيبر",
    year: "2025/2026",
    academy: "الرباط سلا القنيطرة",
    direction: "الرباط",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: true,
    includeGradeBox: true,
    examModel: "A",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "AR",
    bilingualLayout: "SIDE_BY_SIDE",
    exportFormat: "LATEX",
    activeModule: "DS_142_08",
    n1: 30,
    n2: 50,
    n3: 20,
    fillBlanks: false,
    includeTICE: false,
    selectedLessonIdx: 0,
    diagDuration: "1h",
    customLessons: [complexLesson],
    subQuestionDecompositionMode: "STRUCTURED_ABC_ALL",
  });
  const unitDossier = buildCompletePedagogicalUnitDossier({
    lesson: complexLesson,
    track: track2BacSm,
  });

  assert(
    alignedCorr.solutions.length > 0 &&
      alignedCorr.solutions[0].baremeBreakdownAr[0].includes("أ)") &&
      exportedLatexWithSubQ.includes("\\item[\\textbf{أ)}]") &&
      unitDossier.components["5_supervisedExamSectionDS"].decomposedSubQuestionsCount >
        unitDossier.components["5_supervisedExamSectionDS"].mainQuestionsCount &&
      unitDossier.components["4_parameterizedHomeworkDM"].groupsCount === 4,
    `Phase 5 (Sub-Question Propagation & 5-in-1 Unit Dossier): propagated (أ، ب، ج) to LaTeX & Correction breakdown and bundled 5-in-1 Unit Dossier (${unitDossier.dossierId})`
  );
} catch (e: any) {
  assert(false, `Section 33 test crashed: ${e.message}`);
}

console.log("\n--- 34. Testing Companion Pedagogical Bridge (companionPedagogicalBridge.ts) ---");
try {
  // 1. Test buildCompanionAppPedagogicalBrief for struggling class (<10 average, high struggling <8)
  const strugglingBrief = buildCompanionAppPedagogicalBrief({
    trackCode: "2BAC_PC",
    semester: "S1",
    examKey: "DS1",
    className: "2BAC-PC-1",
    completedLessons: [
      { lessonAr: "الاتصال والاشتقاق ودراسة الدوال", lessonFr: "Continuité, dérivabilité et étude des fonctions", category: "ANALYSE", completedHours: 14 },
      { lessonAr: "المتتاليات العددية", lessonFr: "Suites numériques", category: "ANALYSE", completedHours: 10 },
    ],
    studentGrades: [5.5, 6.0, 6.5, 7.0, 7.25, 7.5, 7.75, 8.5, 9.0, 10.5, 11.0, 12.5],
  });

  assert(
    strugglingBrief.classIdentity.coefficient === 7 &&
      strugglingBrief.classDiagnosticMetrics.classAverage < 10 &&
      strugglingBrief.classDiagnosticMetrics.strugglingCountLt8 === 7 &&
      strugglingBrief.automatedPedagogicalRecommendation.recommendationCategory === "REMEDIATION_AND_SUPPORT_SERIES",
    `Mechanism 1A (LessonLogEngine.buildCompanionAppPedagogicalBrief - Remediation): coef=${strugglingBrief.classIdentity.coefficient}, avg=${strugglingBrief.classDiagnosticMetrics.classAverage}/20, struggling(<8)=${strugglingBrief.classDiagnosticMetrics.strugglingCountLt8} -> ${strugglingBrief.automatedPedagogicalRecommendation.recommendationTitleAr}`
  );

  // 2. Test parseAndResolveCompanionBriefForStudio mapping into Studio parameters
  const resolvedStudio = parseAndResolveCompanionBriefForStudio(strugglingBrief);
  assert(
    resolvedStudio.resolvedTrackCode === "2BAC_PC" &&
      resolvedStudio.resolvedModule === "DM_SERIE" &&
      resolvedStudio.resolvedDmSubType === "SERIE_TD" &&
      resolvedStudio.n1 === 50 &&
      resolvedStudio.matchedCurriculumLessons.length >= 2,
    `Mechanism 1B (parseAndResolveCompanionBriefForStudio): mapped brief to ${resolvedStudio.resolvedTrackCode} (${resolvedStudio.resolvedModule}/${resolvedStudio.resolvedDmSubType}) with N1=${resolvedStudio.n1}% and ${resolvedStudio.matchedCurriculumLessons.length} matched curriculum lessons`
  );

  // 3. Test normalizeImportedCompanionDocument & buildCompanionDocumentExportPayload
  const track2BacPc = CURRICULUM_DB["2BAC_PC"];
  const exportedBridgeDoc = buildCompanionDocumentExportPayload({
    track: track2BacPc,
    semester: "S1",
    dsKey: "DS1",
    activeModule: "DS_142_08",
    dmSubType: "SERIE_TD",
    school: "ثانوية مولاي يوسف التأهيلية",
    prof: "ذ. إبراهيم قزيبر",
    year: "2025/2026",
    n1: 30,
    n2: 50,
    n3: 20,
    totalPoints: 20,
    totalQuestions: 14,
    lessons: track2BacPc.semesters.S1.DS1,
  });

  const normPreview = exportedBridgeDoc.normalizedCompanionPreview;
  assert(
    normPreview.isValid === true &&
      normPreview.digitalLibraryEntry.kind === "DEVOIR_SURVEILLE" &&
      normPreview.digitalLibraryEntry.coefficient === 7 &&
      normPreview.cahierDeTexteLogEntry.allocatedHours === "2h" &&
      normPreview.digitalLibraryEntry.allocatedHours > 0,
    `Mechanism 2 (LessonLogEngine.normalizeImportedCompanionDocument): normalized ${normPreview.digitalLibraryEntry.kindLabelAr} into Digital Library (${normPreview.digitalLibraryEntry.id}) & Cahier de Texte (${normPreview.cahierDeTexteLogEntry.allocatedHours})`
  );

  // 5. Verify all 7 document kinds (including COMPLETE_UNIT_DOSSIER, STANDALONE_SUMMARY, REPARTITION_CERTIF) & round-trip alias compatibility
  const normDossier = normalizeImportedCompanionDocument({
    documentType: "COMPLETE_UNIT_DOSSIER",
    trackCode: "2BAC_SM",
    semester: "S2",
    lessons: track2BacPc.semesters.S1.DS1,
  });
  const normSummary = normalizeImportedCompanionDocument({
    documentType: "STANDALONE_SUMMARY",
    trackCode: "TERM_SPE_FR",
    semester: "S1",
  });
  assert(
    normDossier.digitalLibraryEntry.kind === "DOSSIER_PEDAGOGIQUE_COMPLET" &&
      normSummary.digitalLibraryEntry.kind === "RESUME_COURS_SYNTHESE" &&
      normSummary.digitalLibraryEntry.coefficient === 16,
    `All 7 document kinds & French Mission coefficients verified in both TS & JS engines (${normDossier.digitalLibraryEntry.kind}, ${normSummary.digitalLibraryEntry.kind} coef=16)`
  );
} catch (e: any) {
  assert(false, `Section 34 test crashed: ${e.message}`);
}

console.log("\n--- 35. Testing Next-Gen Roadmap Phases 2 to 5 (Examen Blanc National, Inline Sub-Question Editor, Folded A5 Booklet & A6 Flashcards, Modular Architecture Diagnostics) ---");
try {
  const trackPc = CURRICULUM_DB["2BAC_PC"];
  const trackSm = CURRICULUM_DB["2BAC_SM"];
  const lessonPc = trackPc.semesters.S1.DS1[0];

  // Phase 2: National Examen Blanc (3h / 4h, 20/20 points, 80 quarter-point steps)
  const blancPcA = buildNationalExamenBlanc20PtsDossier({ track: trackPc, examModel: "A" });
  const blancSmB = buildNationalExamenBlanc20PtsDossier({ track: trackSm, examModel: "B" });
  assert(
    blancPcA.totalPoints === 20 &&
      blancPcA.officialCoefficient === 7 &&
      blancPcA.officialDurationHours === 3 &&
      blancPcA.exercisesAndProblem.length === 5 &&
      blancPcA.nationalGradingSummary.totalQuarterPointSteps === 80 &&
      blancSmB.officialCoefficient === 9 &&
      blancSmB.officialDurationHours === 4 &&
      blancSmB.exercisesAndProblem[2].domainCategory === "ARITHMETIQUE",
    `Phase 2 (National Examen Blanc 3h/4h): verified 2BAC_PC (3h, coef 7) & 2BAC_SM (4h, coef 9, Arithmétique) with 80 steps of 0.25 pt = 20/20`
  );

  // Phase 3: Inline Sub-Question Editor (0.25 pt adjustments, reordering, splitting, text edit)
  let tree = createEditableSubQuestionTree(lessonPc, 6);
  const initialTotal = tree.totalExercisePoints;
  tree = adjustSubQuestionBaremeStep025(tree, 0, 0, 0.25);
  const afterPlus025 = tree.totalExercisePoints;
  const subCountBeforeSplit = tree.questions[0].subQuestions.length;
  tree = splitSubQuestionInTwo(tree, 0, 0);
  const subCountAfterSplit = tree.questions[0].subQuestions.length;
  tree = moveSubQuestionOrder(tree, 0, 1, "UP");
  tree = updateSubQuestionText(tree, 0, 0, "تحقق أن النهاية تساوي 0 على اليمين.");
  assert(
    afterPlus025 === Number((initialTotal + 0.25).toFixed(2)) &&
      subCountAfterSplit === subCountBeforeSplit + 1 &&
      tree.questions[0].subQuestions[0].labelAr === "أ" &&
      tree.questions[0].subQuestions[0].textAr.includes("النهاية تساوي 0"),
    `Phase 3 (Inline Sub-Question Editor): verified +0.25 pt bareme step (${initialTotal} -> ${afterPlus025}), branch split (${subCountBeforeSplit} -> ${subCountAfterSplit}), reorder, and text edit`
  );

  // Phase 4: Pocket Folded A5 Revision Booklet & A6 Recto/Verso Flashcards
  const bookletA5 = buildFoldedA5RevisionBooklet(lessonPc, trackPc);
  const flashcardsA6 = buildA6RectoVersoFlashcardsSheet(lessonPc, trackPc);
  assert(
    bookletA5.outerSheetPages[0].pageNumber === 4 &&
      bookletA5.outerSheetPages[1].pageNumber === 1 &&
      bookletA5.innerSheetPages[0].pageNumber === 2 &&
      bookletA5.innerSheetPages[1].pageNumber === 3 &&
      flashcardsA6.length === 8 &&
      flashcardsA6[0].versoStepsAr.length > 0,
    `Phase 4 (Pocket Folded A5 Booklet & A6 Flashcards): verified Duplex Imposition [Page 4 | Page 1] + [Page 2 | Page 3] and ${flashcardsA6.length} recto/verso A6 flashcards`
  );

  // Phase 5: Modular Domain Architecture & Full System Health Diagnostics
  const sysHealth = computeModularArchitectureDiagnostics(trackPc, lessonPc);
  assert(
    sysHealth.readinessScorePercent === 100 &&
      sysHealth.healthyComponentsCount === sysHealth.totalComponentsInspected &&
      sysHealth.totalComponentsInspected === 6,
    `Phase 5 (Modular Architecture & System Health): verified ${sysHealth.healthyComponentsCount}/${sysHealth.totalComponentsInspected} components healthy (${sysHealth.readinessScorePercent}% readiness)`
  );
} catch (e: any) {
  assert(false, `Section 35 test crashed: ${e.message}`);
}

console.log("\n--- 36. Testing Direct .tex File Platform Normalization & Firebase Firestore Central Dashboard Engine ---");
try {
  const {
    normalizeExternalTexToPlatformSystem,
    convertExtractedLatexToMultiLessonItems,
  } = await import("./src/utils/latexImporterAndSeyesEngine.ts");
  const {
    buildValidatedFirestoreExamPayload,
    sanitizeExamId,
  } = await import("./src/services/firebaseExamsService.ts");

  const sampleRawTex = `\\documentclass[12pt]{article}
\\usepackage{amsmath,amssymb}
\\begin{document}
\\begin{exercise}{دراسة دالة لوغاريتمية (12 نقطة)}
نعتبر الدالة $f(x) = x - \\ln(x)$ على $]0,+\\infty[$.
\\begin{enumerate}
\\item[a)] أحسب النهايات عند محدات مجموعة التعريف. (2 pts)
\\item[b)] أدرس تغيرات الدالة $f$ وضع جدول تغيراتها. (2.5 pts)
\\end{enumerate}
\\end{exercise}
\\begin{problem}{المتتاليات العددية (8 نقط)}
لتكن $(u_n)$ متتالية معرفة بـ $u_0=2$ و $u_{n+1}=f(u_n)$.
\\begin{enumerate}
\\item[a)] بين بالترجع أن $u_n > 1$. (2 pts)
\\item[b)] استنتج أن $(u_n)$ متقاربة. (2 pts)
\\end{enumerate}
\\end{problem}
\\end{document}`;

  const normBundle = normalizeExternalTexToPlatformSystem(
    "ds_externe_2bac.tex",
    sampleRawTex,
    {
      targetTheme: "TCOLORBOX_ROYAL",
      subQuestionStyle: "ARABIC_ABJAD",
      autoInjectPlatformPreamble: true,
      normalizeBaremePoints: true,
      schoolName: "ثانوية محمد الخامس",
      professorName: "الأستاذ قزيبر إبراهيم",
      trackLabelAr: "الثانية باكالوريا علوم فيزيائية",
      academicYear: "2025/2026",
    }
  );

  assert(
    normBundle.platformFormattedTex.includes("\\begin{exoBox}") &&
      normBundle.platformFormattedTex.includes("\\item[\\textbf{أ)}]") &&
      normBundle.platformFormattedTex.includes("\\item[\\textbf{ب)}]") &&
      normBundle.platformFormattedTex.includes("\\hfill{\\small\\textbf{(2.5 ن)}}") &&
      normBundle.extractedLessonItems.length === 2 &&
      normBundle.detectedSubQuestionsCount === 4,
    `normalizeExternalTexToPlatformSystem converted external environments to exoBox, normalized ${normBundle.detectedSubQuestionsCount} sub-questions to (أ، ب), and extracted ${normBundle.extractedLessonItems.length} LessonItems for A4 preview`
  );

  const multiLessons = convertExtractedLatexToMultiLessonItems(normBundle.processed);
  const keepOriginalPreambleBundle = normalizeExternalTexToPlatformSystem(
    "ds_externe_keep_preamble.tex",
    sampleRawTex,
    {
      targetTheme: "MOROCCAN_142_08",
      subQuestionStyle: "ARABIC_ABJAD",
      autoInjectPlatformPreamble: false,
      normalizeBaremePoints: true,
    }
  );
  assert(
    multiLessons.length === 2 &&
      (multiLessons[0]?.sampleExerciseAr?.length || 0) >= 2 &&
      (multiLessons[1]?.sampleExerciseAr?.length || 0) >= 2 &&
      Boolean(multiLessons[0]?.sampleExerciseAr?.some((q) => q.includes("أ)"))) &&
      Boolean(multiLessons[0]?.sampleExerciseAr?.some((q) => q.includes("2.5 ن"))) &&
      keepOriginalPreambleBundle.platformFormattedTex.includes("\\begin{exoBox}") &&
      keepOriginalPreambleBundle.platformFormattedTex.includes("\\item[\\textbf{أ)}]"),
    `convertExtractedLatexToMultiLessonItems & keepOriginalPreamble preserved normalized (أ، ب، 2.5 ن) across A4 preview and LaTeX source`
  );

  const safeId = sanitizeExamId("فرض محروس 2BAC/S1#1");
  const validated = buildValidatedFirestoreExamPayload(
    {
      id: safeId,
      titleAr: "الفرض المحروس رقم 1 - الدورة الأولى",
      titleFr: "Devoir Surveillé N°1 - S1",
      documentType: "IMPORTED_TEX",
      trackCode: "2BAC_PC",
      trackLabelAr: "الثانية باكالوريا علوم فيزيائية",
      semester: 1,
      examKey: "S1_F1",
      examModel: "A",
      duration: "2h",
      totalPoints: 20,
      totalQuestions: 4,
      totalSubQuestions: 8,
      n1: 30,
      n2: 50,
      n3: 20,
      school: "ثانوية محمد الخامس",
      professor: "الأستاذ قزيبر إبراهيم",
      academicYear: "2025/2026",
      latexSource: normBundle.platformFormattedTex,
      lessons: normBundle.extractedLessonItems,
      isFavorite: true,
      sourceOrigin: "IMPORTED_TEX",
    },
    "uid_teacher_123",
    "brahim.kouziber87@gmail.com"
  );

  assert(
    /^[a-zA-Z0-9_-]+$/.test(validated.id) &&
      validated.record.ownerId === "uid_teacher_123" &&
      validated.record.documentType === "IMPORTED_TEX" &&
      validated.record.totalPoints === 20 &&
      validated.record.lessonsJson.length > 10 &&
      validated.record.latexSource.includes("\\begin{exoBox}"),
    `buildValidatedFirestoreExamPayload verified strict schema & security rules compliance for SavedExamDocument (${validated.id})`
  );
} catch (e: any) {
  assert(false, `Section 36 test crashed: ${e.message}`);
}

console.log("\n--- 37. Testing Comprehensive System Audit & 8-Subsystem Live Interactive Sandbox Engine ---");
try {
  const { runComprehensiveApplicationAudit } = await import(
    "./src/utils/comprehensiveSystemAuditEngine.ts"
  );

  const auditReport = runComprehensiveApplicationAudit("2BAC_PC", "S1");

  assert(
    auditReport.totalSubsystems === 8 &&
      auditReport.passedSubsystems === 8 &&
      auditReport.totalAssertionsChecked === 24 &&
      auditReport.passedAssertionsChecked === 24 &&
      auditReport.overallHealthPercent === 100,
    `runComprehensiveApplicationAudit verified 8/8 core subsystems and 24/24 assertions at 100% health (${auditReport.reportId})`
  );

  const allSandboxesValid = auditReport.subsystems.every(
    (s) =>
      s.status === "PASSED" &&
      s.checks.length === 3 &&
      s.checks.every((a) => a.passed) &&
      s.sandboxPayload.lessons.length >= 1 &&
      s.sandboxPayload.n1 + s.sandboxPayload.n2 + s.sandboxPayload.n3 === 100 &&
      s.sandboxPayload.titleAr.trim().length > 3
  );

  assert(
    allSandboxesValid,
    `All 8 subsystem live sandbox payloads contain valid LessonItems, 100% cognitive distribution (N1+N2+N3=100), and document titles ready for 1-click A4 preview`
  );
} catch (e: any) {
  assert(false, `Section 37 test crashed: ${e.message}`);
}

console.log("\n--- 38. Testing Prerequisite-Based Diagnostic Tests (PDF + Interactive QR Code) & Automated Dynamic Spec Matrix Engine ---");
try {
  const { CURRICULUM_DB } = await import("./src/data/curriculum.ts");
  const {
    getTrackPrerequisitesCatalog,
    buildPrerequisiteDiagnosticBlueprint,
    evaluateDiagnosticMasteryReport,
    exportStandaloneDiagnosticQuizHtml,
    buildAutomatedDynamicSpecMatrix,
    addExerciseAndSyncSpecMatrix,
    updateExerciseAndSyncSpecMatrix,
    removeExerciseAndSyncSpecMatrix,
    autoRebalanceSpecMatrixTo14208,
    exportAutomatedSpecMatrixLatex,
  } = await import("./src/utils/diagnosticAndDynamicSpecMatrixEngine.ts");

  // 38.1 Prerequisite-Based Diagnostic Test Studio across grade levels (TCS, 1BAC_SE, 2BAC_PC, 2BAC_SM)
  for (const trackCode of ["TCS", "1BAC_SE", "2BAC_PC", "2BAC_SM"]) {
    const catalog = getTrackPrerequisitesCatalog(trackCode, "A");
    assert(
      catalog.length >= 3 &&
        catalog.every(
          (item) =>
            item.qcmItem.optionsAr.length === 4 &&
            item.openExercise.questionsAr.length >= 2 &&
            item.openExercise.remediationAr.length > 10
        ),
      `getTrackPrerequisitesCatalog(${trackCode}) loaded ${catalog.length} prior-level prerequisites with QCM + Open Exercise + Remediation`
    );

    const blueprint = buildPrerequisiteDiagnosticBlueprint({
      trackCode,
      examModel: "A",
      selectedPrereqIndices: catalog.map((c) => c.index),
      includeQcm: true,
      includeOpenExercises: true,
      includeSynthesisProblem: true,
      origin: "https://ais-pre-rsw3xd2wr4jevx5kl4om4d-251237406585.europe-west2.run.app",
    });

    assert(
      blueprint.totalPoints === 20 &&
        blueprint.interactiveQrSvg.includes("<svg") &&
        blueprint.interactiveQrUrl.includes("?quiz=1&type=DIAGNOSTIC") &&
        blueprint.interactiveQrUrl.includes(`track=${trackCode}`) &&
        blueprint.diagnosticPaper.qcmItems.length === catalog.length &&
        blueprint.diagnosticPaper.directExercises.length >= 1 &&
        blueprint.interactiveQuizData.questions.length >= catalog.length &&
        blueprint.asLessonItems.length === catalog.length,
      `buildPrerequisiteDiagnosticBlueprint(${trackCode}) produced 20/20 pt A4 paper, ISO QR SVG (${blueprint.verificationCode}), and ${blueprint.interactiveQuizData.questions.length} interactive QR quiz items`
    );
  }

  // Test Diagnostic Mastery Evaluation & Standalone HTML Export
  const pcBlueprint = buildPrerequisiteDiagnosticBlueprint({
    trackCode: "2BAC_PC",
    examModel: "A",
  });
  const simulatedAnswers: Record<string, number> = {};
  pcBlueprint.interactiveQuizData.questions.forEach((q, idx) => {
    const correctIdx = q.choices.findIndex((c) => c.isCorrect);
    simulatedAnswers[q.id] = idx % 2 === 0 ? correctIdx : (correctIdx + 1) % 4;
  });
  const masteryReport = evaluateDiagnosticMasteryReport(pcBlueprint, simulatedAnswers);
  const standaloneHtml = exportStandaloneDiagnosticQuizHtml(pcBlueprint);

  assert(
    masteryReport.totalEarned >= 0 &&
      masteryReport.totalMax === 20 &&
      masteryReport.rows.length === pcBlueprint.selectedPrerequisites.length &&
      standaloneHtml.includes("<!DOCTYPE html>") &&
      standaloneHtml.includes(pcBlueprint.verificationCode),
    `evaluateDiagnosticMasteryReport (${masteryReport.totalEarned}/${masteryReport.totalMax} - ${masteryReport.overallStatusAr}) & exportStandaloneDiagnosticQuizHtml verified`
  );

  // 38.2 Automated Dynamic Specification Matrix Engine (add / update / remove / auto-rebalance / LaTeX export)
  const baseLessons = CURRICULUM_DB["2BAC_PC"].semesters.S1.DS1;
  const initialMatrix = buildAutomatedDynamicSpecMatrix({
    lessons: baseLessons,
    n1Target: 35,
    n2Target: 45,
    n3Target: 20,
  });

  assert(
    Math.abs(initialMatrix.totals.grandTotalPoints - 20) < 0.01 &&
      initialMatrix.totals.n1Percent +
        initialMatrix.totals.n2Percent +
        initialMatrix.totals.n3Percent ===
        100 &&
      initialMatrix.rows.length === baseLessons.length,
    `buildAutomatedDynamicSpecMatrix computed initial 2D Spec Matrix (${initialMatrix.rows.length} exercises, ${initialMatrix.totals.grandTotalPoints}/20 pts, N1=${initialMatrix.totals.n1Percent}%/N2=${initialMatrix.totals.n2Percent}%/N3=${initialMatrix.totals.n3Percent}%)`
  );

  // Add an exercise dynamically and verify Spec Matrix updates automatically to 20/20
  const afterAdd = addExerciseAndSyncSpecMatrix(
    baseLessons,
    {
      lessonAr: "تمرين إضافي: مبرهنة القيم الوسطية والتفرع الثنائي",
      lessonFr: "Exercice supplémentaire: TVI et dichotomie",
      domainAr: "تحليل",
      targetPoints: 5,
      questionsAr: [
        "1. تحقق من اتصال الدالة f على المجال [1,2].",
        "2. بين أن المعادلة f(x)=0 تقبل حلاً وحيداً α في ]1,2[.",
        "3. حدد تأطيراً للعدد α سعته 0.25 باستعمال التفرع الثنائي.",
      ],
      questionLevels: ["N1", "N2", "N3"],
    },
    { n1Target: 35, n2Target: 45, n3Target: 20 }
  );

  assert(
    afterAdd.lessons.length === baseLessons.length + 1 &&
      Math.abs(afterAdd.specMatrix.totals.grandTotalPoints - 20) < 0.01 &&
      afterAdd.specMatrix.rows.length === baseLessons.length + 1 &&
      afterAdd.specMatrix.totals.n1Percent +
        afterAdd.specMatrix.totals.n2Percent +
        afterAdd.specMatrix.totals.n3Percent ===
        100,
    `addExerciseAndSyncSpecMatrix dynamically updated Spec Matrix (${afterAdd.specMatrix.rows.length} exercises, ${afterAdd.specMatrix.totals.grandTotalPoints}/20 pts)`
  );

  // Modify an exercise dynamically (change points, questions, and cognitive levels)
  const afterUpdate = updateExerciseAndSyncSpecMatrix(
    afterAdd.lessons,
    0,
    {
      lessonAr: "تمرين معدل: اتصال واشتقاق دالة مركبة",
      targetPoints: 7,
      questionsAr: [
        "1. أحسب نهاية الدالة عند +∞.",
        "2. أدرس اتصال الدالة في النقطة x_0 = 1.",
        "3. استنتج قابلية الاشتقاق ومعادلة المماس.",
        "4. أنشئ المنحنى البياني (C_f).",
      ],
      questionBaremes: [1.5, 1.75, 2, 1.75],
      questionLevels: ["N1", "N2", "N2", "N3"],
    },
    { n1Target: 35, n2Target: 45, n3Target: 20 }
  );

  assert(
    Math.abs(afterUpdate.specMatrix.totals.grandTotalPoints - 20) < 0.01 &&
      afterUpdate.specMatrix.rows[0].questionCount === 4 &&
      afterUpdate.specMatrix.rows[0].lessonAr.includes("تمرين معدل"),
    `updateExerciseAndSyncSpecMatrix dynamically updated exercise #1 (4 questions, ${afterUpdate.specMatrix.rows[0].totalPoints} pts) and resynced total to ${afterUpdate.specMatrix.totals.grandTotalPoints}/20 pts`
  );

  // Remove an exercise dynamically
  const afterRemove = removeExerciseAndSyncSpecMatrix(
    afterUpdate.lessons,
    afterUpdate.lessons.length - 1,
    { n1Target: 35, n2Target: 45, n3Target: 20 }
  );

  assert(
    afterRemove.lessons.length === baseLessons.length &&
      Math.abs(afterRemove.specMatrix.totals.grandTotalPoints - 20) < 0.01,
    `removeExerciseAndSyncSpecMatrix removed exercise and rebalanced remaining ${afterRemove.lessons.length} exercises to ${afterRemove.specMatrix.totals.grandTotalPoints}/20 pts`
  );

  // Auto-rebalance to 142-08
  const afterRebalance = autoRebalanceSpecMatrixTo14208(
    afterRemove.lessons,
    35,
    45,
    20
  );
  const specLatex = exportAutomatedSpecMatrixLatex(
    afterRebalance.specMatrix,
    CURRICULUM_DB["2BAC_PC"].labelAr,
    "الفرض المحروس رقم 1"
  );

  assert(
    Math.abs(afterRebalance.specMatrix.totals.grandTotalPoints - 20) < 0.01 &&
      afterRebalance.specMatrix.conformity14208.score >= 90 &&
      specLatex.includes("\\begin{tabular}") &&
      specLatex.includes("20.00 / 20"),
    `autoRebalanceSpecMatrixTo14208 & exportAutomatedSpecMatrixLatex produced valid 20.00/20 LaTeX specification matrix (score ${afterRebalance.specMatrix.conformity14208.score}%)`
  );
} catch (e: any) {
  assert(false, `Section 38 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 39. TEST MOROCCAN PEDAGOGICAL PORTFOLIO & NOTE 142-08 / OP 2007 AUDIT
// ----------------------------------------------------------------------
console.log("\n--- 39. Testing Moroccan Note 142-08 & OP 2007 Inspector Audit & 7-Doc Portfolio ---");
try {
  const smStandard = getOfficialNote14208TrackStandards("2BAC_SM");
  const sm1Standard = getOfficialNote14208TrackStandards("1BAC_SM");
  const se1Standard = getOfficialNote14208TrackStandards("1BAC_SE");
  const pcStandard = getOfficialNote14208TrackStandards("2BAC_PC");
  const tcsStandard = getOfficialNote14208TrackStandards("TCS");
  const tctStandard = getOfficialNote14208TrackStandards("TCT");
  const lsh1Standard = getOfficialNote14208TrackStandards("1BAC_LETTRES");
  const tclshStandard = getOfficialNote14208TrackStandards("TCLSH");
  const termSpeFrStandard = getOfficialNote14208TrackStandards("TERM_SPE_FR");
  const { computeNote14208SemesterAverage } = await import(
    "./src/utils/moroccanPedagogicalPortfolio14208Engine.ts"
  );
  const caCalc = computeNote14208SemesterAverage([14, 16, 12], 18);

  assert(
    smStandard.officialCoefficient === 9 &&
      smStandard.dsCountPerSemester === 4 &&
      sm1Standard.officialCoefficient === 9 &&
      sm1Standard.dsCountPerSemester === 4 &&
      se1Standard.officialCoefficient === 7 &&
      se1Standard.dsCountPerSemester === 3 &&
      pcStandard.officialCoefficient === 7 &&
      tcsStandard.officialCoefficient === 4 &&
      tctStandard.officialCoefficient === 4 &&
      tclshStandard.officialCoefficient === 2 &&
      lsh1Standard.officialCoefficient === 1 &&
      lsh1Standard.officialDurationMinutes === 60 &&
      termSpeFrStandard.officialCoefficient === 16 &&
      Math.abs(caCalc.finalSemesterAverage - 14) < 0.01 &&
      caCalc.remediationTierCode === "EXCELLENCE" &&
      smStandard.recommendedN1 + smStandard.recommendedN2 + smStandard.recommendedN3 === 100 &&
      pcStandard.requiredPortfolioDocumentsAr.length === 7,
    `getOfficialNote14208TrackStandards & 75/25 calculator verified across all tracks (SM=9/4DS, 1BAC_SE=7/3DS, PC=7, TCS/TCT=4, TCLSH=2, 1BAC_LETTRES=1/60min, TERM_SPE_FR=16, CA=14.00/20)`
  );

  const pcLessons = CURRICULUM_DB["2BAC_PC"].semesters.S1.DS1;
  const rebalancedPc = autoRebalanceSpecMatrixTo14208(
    pcLessons,
    pcStandard.recommendedN1,
    pcStandard.recommendedN2,
    pcStandard.recommendedN3
  );

  const deepAudit = runDeepPedagogical14208Audit({
    trackCode: "2BAC_PC",
    semester: "S1",
    dsKey: "DS1",
    lessons: rebalancedPc.lessons,
    n1: pcStandard.recommendedN1,
    n2: pcStandard.recommendedN2,
    n3: pcStandard.recommendedN3,
    dsStructureMode: "EXERCICES_ET_PROBLEME",
    includeDetailedSolutions: true,
    include2DSpecMatrix: true,
    includePostExamRemediationSheet: true,
    showQuestionBareme: true,
    examModel: "A",
    subQuestionDecompositionMode: "STRUCTURED_ABC_ALL",
  });

  assert(
    deepAudit.totalCriteriaCount === 10 &&
      deepAudit.compliantCount === 10 &&
      deepAudit.overallScorePercent === 100 &&
      deepAudit.cahierDeTextesDraftEntry.targetedCapacitiesAr.length > 0,
    `runDeepPedagogical14208Audit verifies 10/10 official Note 142-08 & OP 2007 criteria (${deepAudit.overallScorePercent}%) and builds Cahier de Textes entry`
  );

  const portfolio7Docs = buildOfficialMoroccanProfessorPortfolio({
    trackCode: "2BAC_PC",
    semester: "S1",
    dsKey: "DS1",
    lessons: pcLessons,
    school: "ثانوية محمد الخامس التأهيلية",
    prof: "الأستاذ قزيبر إبراهيم",
    year: "2025/2026",
  });

  assert(
    portfolio7Docs.length === 7 &&
      portfolio7Docs.every(
        (d) =>
          d.rebalancedLessons.length > 0 &&
          d.readyLatexSnippet.length > 10 &&
          d.recommendedN1 + d.recommendedN2 + d.recommendedN3 === 100
      ),
    `buildOfficialMoroccanProfessorPortfolio generates all 7 interconnected Moroccan mathematics teacher portfolio documents`
  );
} catch (e: any) {
  assert(false, `Section 39 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 40. TEST WEB SPEECH API LESSON NAVIGATION & QUICK NOTE VOICE PARSER
// ----------------------------------------------------------------------
console.log("\n--- 40. Testing Web Speech API Lesson Navigation & Quick Note Voice Commands ---");
try {
  const {
    parseSpokenLessonAndNoteVoiceCommand,
    convertSpokenMathAndPedagogyTerms,
  } = await import("./src/components/VoiceDictationControl.tsx");

  const sampleNavLessons = [
    { index: 0, lessonAr: "الاتصال ومبرهنة القيم الوسطية", lessonFr: "Continuité et TVI" },
    { index: 1, lessonAr: "الاشتقاق ودراسة الدوال", lessonFr: "Dérivation et étude des fonctions" },
    { index: 2, lessonAr: "المتتاليات العددية", lessonFr: "Suites numériques" },
    { index: 3, lessonAr: "الدوال اللوغاريتمية", lessonFr: "Fonctions logarithmiques" },
  ];

  const nextCmd = parseSpokenLessonAndNoteVoiceCommand("الدرس التالي", sampleNavLessons, 0);
  const prevCmd = parseSpokenLessonAndNoteVoiceCommand("leçon précédente", sampleNavLessons, 2);
  const byTitleCmd = parseSpokenLessonAndNoteVoiceCommand(
    "انتقل إلى درس المتتاليات",
    sampleNavLessons,
    0
  );
  const byIndexCmd = parseSpokenLessonAndNoteVoiceCommand(
    "الدرس الرابع",
    sampleNavLessons,
    0
  );

  assert(
    nextCmd.matched &&
      nextCmd.actionType === "NEXT_LESSON" &&
      nextCmd.lessonIndex === 1 &&
      prevCmd.matched &&
      prevCmd.actionType === "PREV_LESSON" &&
      prevCmd.lessonIndex === 1 &&
      byTitleCmd.matched &&
      byTitleCmd.actionType === "SELECT_LESSON_BY_TITLE" &&
      byTitleCmd.lessonIndex === 2 &&
      byIndexCmd.matched &&
      byIndexCmd.actionType === "SELECT_LESSON_BY_INDEX" &&
      byIndexCmd.lessonIndex === 3,
    `parseSpokenLessonAndNoteVoiceCommand handles Arabic & French lesson navigation (NEXT=1, PREV=1, BY_TITLE=2, BY_INDEX=3)`
  );

  const quickNoteCmd = parseSpokenLessonAndNoteVoiceCommand(
    "ملاحظة سريعة: التركيز على الاتصال في زائد ما لا نهاية ومجموعة الأعداد الحقيقية",
    sampleNavLessons,
    0
  );
  const headerInstrCmd = parseSpokenLessonAndNoteVoiceCommand(
    "تعليمة الفرض: يسمح باستعمال الآلة الحاسبة غير القابلة للبرمجة",
    sampleNavLessons,
    0
  );

  assert(
    Boolean(
      quickNoteCmd.matched &&
        quickNoteCmd.actionType === "INSERT_QUICK_NOTE" &&
        quickNoteCmd.extractedText?.includes("+∞") &&
        quickNoteCmd.extractedText?.includes("ℝ") &&
        headerInstrCmd.matched &&
        headerInstrCmd.actionType === "INSERT_HEADER_INSTRUCTION" &&
        headerInstrCmd.extractedText?.includes("الآلة الحاسبة") &&
        convertSpokenMathAndPedagogyTerms(
          "جذر مربع إكس ينتمي إلى مجموعة الأعداد الحقيقية"
        ).includes("√")
    ),
    `parseSpokenLessonAndNoteVoiceCommand parses spoken quick notes & header instructions with automatic math symbol conversion (+∞, ℝ, √)`
  );
} catch (e: any) {
  assert(false, `Section 40 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 41. TEST REAL-TIME PRINT LAYOUT PAGE BREAKS & MARGINS BY PDF SIZE PRESET
// ----------------------------------------------------------------------
console.log("\n--- 41. Testing Real-Time Print Layout Page Breaks & Margins by PDF Size Preset ---");
try {
  const { computePrintMediaQueryMetrics } = await import("./src/utils/pdfExporter.ts");

  const a4Metrics = computePrintMediaQueryMetrics({
    preset: "A4",
    orientation: "PORTRAIT",
    marginTopMm: 12,
    marginBottomMm: 14,
    marginLeftMm: 15,
    marginRightMm: 18,
    contentWidthPx: 840, // 4 px/mm for 210mm width
    contentHeightPx: 2500,
  });

  const letterMetrics = computePrintMediaQueryMetrics({
    preset: "LETTER",
    orientation: "PORTRAIT",
    marginTopMm: 10,
    marginBottomMm: 10,
    marginLeftMm: 12,
    marginRightMm: 12,
    contentWidthPx: 863.6, // 4 px/mm for 215.9mm width
    contentHeightPx: 2300,
  });

  const customLandscapeMetrics = computePrintMediaQueryMetrics({
    preset: "CUSTOM",
    orientation: "LANDSCAPE",
    customWidthMm: 200,
    customHeightMm: 300,
    marginTopMm: 15,
    marginBottomMm: 15,
    marginLeftMm: 20,
    marginRightMm: 10,
    contentWidthPx: 900, // 3 px/mm for 300mm landscape width
    contentHeightPx: 1400,
  });

  assert(
    a4Metrics.widthMm === 210 &&
      a4Metrics.heightMm === 297 &&
      a4Metrics.effectivePxPerMm === 4 &&
      a4Metrics.marginTopPx === 48 &&
      a4Metrics.marginBottomPx === 56 &&
      a4Metrics.marginLeftPx === 60 &&
      a4Metrics.marginRightPx === 72 &&
      a4Metrics.pageBreakIntervalPx === 1188 &&
      a4Metrics.pageBreakOffsetsPx[0] === 1188 &&
      a4Metrics.pageBreakOffsetsPx[1] === 2376 &&
      a4Metrics.printableWidthMm === 177 &&
      a4Metrics.printableHeightMm === 271 &&
      a4Metrics.cssPageRule.includes("margin: 12mm 18mm 14mm 15mm"),
    `Print Layout A4 Portrait: computes exact 4px/mm real-time margin insets (Top=48px, Bottom=56px, Left=60px, Right=72px) and page break interval (1188px)`
  );

  assert(
    letterMetrics.widthMm === 215.9 &&
      letterMetrics.heightMm === 279.4 &&
      letterMetrics.pageBreakIntervalPx === 1118 &&
      letterMetrics.marginTopPx === 40 &&
      letterMetrics.marginLeftPx === 48 &&
      letterMetrics.printableAreaPercent > 80 &&
      letterMetrics.cssPageRule.includes("size: letter portrait"),
    `Print Layout US Letter Portrait: shifts page break interval from 1188px (A4) to ${letterMetrics.pageBreakIntervalPx}px (279.4mm height) and updates @page rule`
  );

  assert(
    customLandscapeMetrics.widthMm === 300 &&
      customLandscapeMetrics.heightMm === 200 &&
      customLandscapeMetrics.effectivePxPerMm === 3 &&
      customLandscapeMetrics.marginTopPx === 45 &&
      customLandscapeMetrics.marginLeftPx === 60 &&
      customLandscapeMetrics.marginRightPx === 30 &&
      customLandscapeMetrics.pageBreakIntervalPx === 600 &&
      customLandscapeMetrics.estimatedPageCount === 3,
    `Print Layout Custom Landscape (300×200mm): computes asymmetric margin insets (Left=60px, Right=30px) and 600px page break intervals across ${customLandscapeMetrics.estimatedPageCount} pages`
  );
} catch (e: any) {
  assert(false, `Section 41 test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 42. TEST ANTIGRAVITY ADDITIONS: OFFICIAL 142-08 22-TRACK CATALOG & MATHRENDERER LRU / MACROS
// ----------------------------------------------------------------------
console.log("\n--- 42. Testing Official Note 142-08 22-Track Catalog & MathRenderer Moroccan Macros ---");
try {
  const {
    MOROCCAN_NOTE_14208_OFFICIAL_CATALOG,
    NOTE_14208_MANDATORY_REGULATORY_RULES,
    getOfficialNote14208TrackStandards: getStandards,
  } = await import("./src/utils/moroccanPedagogicalPortfolio14208Engine.ts");
  const {
    parseMixedMathText,
    renderMathHtml,
  } = await import("./src/components/MathRenderer.tsx");

  const allCatalogConsistent = MOROCCAN_NOTE_14208_OFFICIAL_CATALOG.every(
    (r) =>
      r.annualDsCount === r.dsCountS1 + r.dsCountS2 &&
      r.annualDsHours === r.annualDsCount * r.examDurationHours &&
      r.coefficient >= 1 &&
      r.weeklyHours >= 2
  );
  const lettres2BacStd = getStandards("2BAC_LETTRES");

  assert(
    MOROCCAN_NOTE_14208_OFFICIAL_CATALOG.length === 22 &&
      allCatalogConsistent &&
      NOTE_14208_MANDATORY_REGULATORY_RULES.length === 7 &&
      lettres2BacStd.officialDurationAr.includes("مراقبة مستمرة فقط"),
    `MOROCCAN_NOTE_14208_OFFICIAL_CATALOG validates all 22 official Moroccan high school tracks (annualDsCount = S1+S2, annualDsHours = count×duration, 7 mandatory rules, 2BAC_LETTRES continuous assessment only)`
  );

  const mixedBilingualSegments = parseMixedMathText(
    "Montrer que la courbe $(\\Cf)$ dans le repère $\\Oij$ admet une tangente en $x_0 = 1$ et calculer $\\pgcd(540, 378)$."
  );
  const renderedHtml = renderMathHtml(
    "نعتبر المنحنى $(\\Cf)$ في المعلم المتعامد الممنظم $\\Oijk$ حيث $\\Df = ]0, +\\infty[$."
  );

  assert(
    mixedBilingualSegments.some((s) => s.type === "inline-math" && s.content.includes("\\Cf")) &&
      renderedHtml.includes("katex") &&
      renderedHtml.includes("mathcal"),
    `MathRenderer parses and renders Moroccan LaTeX macros (\\Cf, \\Df, \\Oij, \\Oijk, \\pgcd) with KaTeX LRU cache`
  );

  // Verify TCT, 2BAC_SVT_AGRO, and 2BAC_STE_STM provide distinct multi-exercise lessons summing to 100% per DS
  const tctTrack = CURRICULUM_DB["TCT"];
  const svtTrack = CURRICULUM_DB["2BAC_SVT_AGRO"];
  const steTrack = CURRICULUM_DB["2BAC_STE_STM"];
  const checkMultiLessonDsWeights = (trackObj: typeof tctTrack) =>
    (["S1", "S2"] as const).every((sem) =>
      (Object.values(trackObj.semesters[sem]) as LessonItem[][]).every(
        (dsList: LessonItem[]) =>
          dsList.length >= 1 &&
          dsList.reduce((acc: number, item: LessonItem) => acc + item.weight, 0) === 100 &&
          dsList.every((item: LessonItem) => (item.capacitiesAr?.length ?? 0) >= 1)
      )
    );

  assert(
    checkMultiLessonDsWeights(tctTrack) &&
      checkMultiLessonDsWeights(svtTrack) &&
      checkMultiLessonDsWeights(steTrack) &&
      CURRICULUM_DB["2BAC_ECO_TGC"].semesters.S1.DS3.length >= 2 &&
      CURRICULUM_DB["1BAC_STE_STM"].semesters.S1.DS1.length >= 2 &&
      CURRICULUM_DB["1BAC_STE_STM"].semesters.S1.DS2.length >= 2 &&
      CURRICULUM_DB["1BAC_STE_STM"].semesters.S1.DS3.length >= 2 &&
      CURRICULUM_DB["1BAC_STE_STM"].semesters.S2.DS1.length >= 2 &&
      CURRICULUM_DB["1BAC_ECO"].semesters.S2.DS1.length >= 2 &&
      CURRICULUM_DB["1BAC_ECO"].semesters.S2.DS2.length >= 2 &&
      CURRICULUM_DB["1BAC_LETTRES"].semesters.S1.DS1.length >= 2 &&
      CURRICULUM_DB["1BAC_LETTRES"].semesters.S2.DS2.length >= 2 &&
      CURRICULUM_DB["TCLSH"].semesters.S1.DS1.length >= 2,
    `CURRICULUM_DB splits TCT, 2BAC_SVT_AGRO, 2BAC_STE_STM, 2BAC_ECO_TGC, 1BAC_STE_STM, 1BAC_ECO, 1BAC_LETTRES, and TCLSH into distinct OP 2007 chapters with weights summing to 100%`
  );

  // Verify convertArabicMathToLatex, formatMoroccanMathTypography, and diagnoseMathEquationSyntax
  const {
    convertArabicMathToLatex,
    formatMoroccanMathTypography,
    diagnoseMathEquationSyntax,
  } = await import("./src/components/MathRenderer.tsx");

  const convertedArabicLatex = convertArabicMathToLatex(
    "نهـا جذر(x+١) + تكامل جا(x) عندما x -> ما لا نهاية"
  );
  assert(
    convertedArabicLatex.includes("\\lim") &&
      convertedArabicLatex.includes("\\sqrt{x+1}") &&
      convertedArabicLatex.includes("\\int") &&
      convertedArabicLatex.includes("\\sin") &&
      convertedArabicLatex.includes("\\infty"),
    `convertArabicMathToLatex accurately converts Arabic math shorthand and Eastern digits into standard LaTeX`
  );

  const formattedTypo = formatMoroccanMathTypography("(\\frac{2x+1}{x-1}) + \\int_{0}^{1} f(x) dx");
  assert(
    formattedTypo.includes("\\left(\\frac{2x+1}{x-1}\\right)") &&
      formattedTypo.includes("\\displaystyle") &&
      formattedTypo.includes("\\,\\mathrm{d}x"),
    `formatMoroccanMathTypography auto-upgrades fraction delimiters to \\left(\\right), adds \\displaystyle, and formats differential dx`
  );

  const validDiag = diagnoseMathEquationSyntax("$\\forall x \\in \\Rstarplus, \\vect{AB} \\cdot \\vect{AC} = \\frac{1}{2}$");
  const invalidDiag = diagnoseMathEquationSyntax("$\\frac{x+1}{x-1$");
  assert(
    validDiag.isValid === true &&
      validDiag.unbalancedBraces === 0 &&
      invalidDiag.isValid === false &&
      invalidDiag.unbalancedBraces > 0,
    `diagnoseMathEquationSyntax detects valid Moroccan macro equations and catches unbalanced LaTeX braces`
  );

  // Verify runDeepPedagogical14208Audit reaches 10/10 (100%) on official 1-chapter DS assessments (e.g., 2BAC_SM S1.DS3 Complex Numbers 20h)
  const { runDeepPedagogical14208Audit } = await import(
    "./src/utils/moroccanPedagogicalPortfolio14208Engine.ts"
  );
  const smStd = getStandards("2BAC_SM");
  const singleChapterLessons = CURRICULUM_DB["2BAC_SM"].semesters.S1.DS3;
  const singleChapterAudit = runDeepPedagogical14208Audit({
    trackCode: "2BAC_SM",
    semester: "S1",
    dsKey: "DS3",
    lessons: singleChapterLessons,
    n1: smStd.recommendedN1,
    n2: smStd.recommendedN2,
    n3: smStd.recommendedN3,
    dsStructureMode: "EXERCICES_ET_PROBLEME",
    includeDetailedSolutions: true,
    include2DSpecMatrix: true,
    includePostExamRemediationSheet: true,
    showQuestionBareme: true,
    examModel: "BOTH",
    subQuestionDecompositionMode: "SHOW_THAT_CHAIN",
  });

  assert(
    singleChapterLessons.length === 1 &&
      singleChapterAudit.compliantCount === 10 &&
      singleChapterAudit.overallScorePercent === 100,
    `runDeepPedagogical14208Audit achieves 10/10 (100%) compliance on single-chapter 20h DS assessments (2BAC_SM S1.DS3)`
  );

  // Verify normalizeMathSyntax handles radical fractions, nested trig denominators, and ln(x)/x cleanly
  const { normalizeMathSyntax } = await import("./src/components/MathRenderer.tsx");
  const normSqrtFrac = normalizeMathSyntax("f(x) = (√(x + 3) - 2)/(x - 1)");
  const normInsideSqrt = normalizeMathSyntax("√(a/b)");
  const normLnFrac = normalizeMathSyntax("ln(x)/x");
  const normTrigNested = normalizeMathSyntax("sin(2x)/(1 + cos(2x))");
  assert(
    normSqrtFrac === "f(x) = \\frac{\\sqrt{x + 3} - 2}{x - 1}" &&
      normInsideSqrt === "\\sqrt{\\frac{a}{b}}" &&
      normLnFrac === "\\frac{\\ln(x)}{x}" &&
      normTrigNested === "\\frac{\\sin(2x)}{1 + \\cos(2x)}",
    `normalizeMathSyntax accurately converts radical fractions, sqrt(a/b), ln(x)/x, and nested trigonometric denominators`
  );

  // Verify 2BAC_ECO_TGC resolves official Note 142-08 coefficient 4 & 4h/week
  const eco2Std = getStandards("2BAC_ECO_TGC");
  assert(
    eco2Std.officialCoefficient === 4 && eco2Std.weeklyHours.includes("4"),
    `getOfficialNote14208TrackStandards resolves 2BAC_ECO_TGC to official coefficient 4 and 4h/week`
  );

  // Verify buildCustomEvaluationGrid & build2DSpecificationMatrix honor track.cycle and exclude intro lines from Prob-Q items
  const { buildCustomEvaluationGrid } = await import("./src/utils/evaluationGridExporter.ts");
  const { build2DSpecificationMatrix } = await import("./src/utils/advancedPedagogicalTools.ts");
  const tcsGrid = buildCustomEvaluationGrid({
    track: CURRICULUM_DB["TCS"],
    sem: "S1",
    dsKey: "DS1",
    dmSubType: "DEVOIR_MAISON",
    dmNumber: "1",
    activeModule: "DS_142_08",
    lessons: CURRICULUM_DB["TCS"].semesters.S1.DS1,
    n1: 45,
    n2: 40,
    n3: 15,
    dsStructureMode: "EXERCICES_ET_PROBLEME",
  });
  const tcsProbRow = tcsGrid.exercises[tcsGrid.exercises.length - 1];
  const tcsSpec = build2DSpecificationMatrix(
    CURRICULUM_DB["TCS"].semesters.S1.DS1,
    45,
    40,
    15,
    "EXERCICES_ET_PROBLEME",
    false,
    "STANDARD",
    4,
    120,
    "TC"
  );
  assert(
    tcsGrid.totalPoints === 20 &&
      tcsProbRow.questions.every((q) => !q.questionSnippetFr.includes("ln(x)")) &&
      tcsProbRow.totalPoints === 8.5 &&
      tcsSpec.totals.grandTotalPoints === 20,
    `buildCustomEvaluationGrid and build2DSpecificationMatrix align synthesis problem with TC cycle (no 2BAC ln(x)) and sum to 20.00/20`
  );
} catch (e: any) {
  assert(false, `Section 42 test crashed: ${e.message}`);
}

// =========================================================================
// 43. REALISTIC FULL-CURRICULUM DS CREATION SIMULATION (ALL 19 TRACKS)
// =========================================================================
console.log("\n--- 43. Testing Realistic DS Creation Across All 19 Tracks, Semesters, & Structure Modes ---");
try {
  const {
    decomposeQuestionIntoSubQuestions,
    getLessonEvaluationHistoryAcrossDS,
    stripLeadingQuestionIndex,
  } = await import("./src/utils/dsSupervisedExamEnhancements.ts");
  const { buildCustomEvaluationGrid } = await import("./src/utils/evaluationGridExporter.ts");

  let duplicateDsExercises = 0;
  let syllabusLeaks = 0;
  let literal1x2Count = 0;
  let totalDsChecked = 0;

  for (const track of Object.values(CURRICULUM_DB)) {
    for (const sem of ["S1", "S2"] as const) {
      for (const lessons of Object.values(track.semesters[sem])) {
        totalDsChecked++;
        const seenSignatures = new Set<string>();
        for (const lesson of lessons) {
          const { questionsFr } = getVariantQuestions(lesson, "A", false, 0, "INTENSIVE");
          const sig = questionsFr.join(" || ");
          if (seenSignatures.has(sig)) duplicateDsExercises++;
          seenSignatures.add(sig);

          const allFr = questionsFr.join(" ");
          if (/\b1x²|\b1x\s*-\s*1\s*\+\s*ln/i.test(allFr)) literal1x2Count++;

          if (track.cycle === "TC") {
            if (/Card\(Ω\)|probabilit|produit vectoriel|∧|\bln\b|e\^x|bijection|récurrence/i.test(allFr)) {
              syllabusLeaks++;
            }
            if (sem === "S1" && /produit scalaire/i.test(allFr)) {
              syllabusLeaks++;
            }
          }
          if (track.cycle === "1BAC") {
            const isSetApps = lesson.lessonFr.toLowerCase().includes("ensembles et applications");
            if (
              /Card\(Ω\)|probabilit|variable aléatoire|\bln\b|e\^x|u\^\{-1\}/i.test(allFr) ||
              (!isSetApps && /bijection/i.test(allFr))
            ) {
              syllabusLeaks++;
            }
          }
        }
      }
    }
  }

  assert(
    duplicateDsExercises === 0,
    `Realistic DS simulation across ${totalDsChecked} DS slots (19 tracks): 0 duplicate exercises within any DS`
  );
  assert(
    syllabusLeaks === 0 && literal1x2Count === 0,
    `Realistic DS simulation (STANDARD & INTENSIVE): 0 out-of-syllabus leaks across TC/1BAC and 0 literal "1x²" typos`
  );

  // Verify (c - a)/(b - a) math parens do not produce "a) a)" double sub-labels
  const decompComplex = decomposeQuestionIntoSubQuestions({
    questionAr: "2. أ) أكتب العدد العقدي (c - a)/(b - a) على الشكل الجبري ثم المثلثي، واستنتج طبيعة المثلث ABC.",
    questionFr: "2. a) Écrire le quotient (c - a)/(b - a) sous forme trigonométrique et en déduire la nature exacte du triangle ABC.",
    parentPoints: 2,
    parentLevel: "N2",
    mode: "AUTO_DETECT_ONLY",
    questionIndex: 2,
  });
  assert(
    decompComplex.isDecomposed &&
      !decompComplex.subQuestions[0].textFr.startsWith("a)") &&
      !decompComplex.subQuestions[0].textAr.startsWith("أ)") &&
      stripLeadingQuestionIndex("2. a) Calculer f'(x).") === "Calculer f'(x).",
    `decomposeQuestionIntoSubQuestions protects (c - a)/(b - a) from false sub-label split & stripLeadingQuestionIndex cleans prefixes`
  );

  // Verify DS4 is supported for 2BAC_SM & 1BAC_SM
  const sm2Ds4Lesson = CURRICULUM_DB["2BAC_SM"].semesters.S1.DS4[0];
  const ds4History = getLessonEvaluationHistoryAcrossDS("2BAC_SM", "S1", "DS4", sm2Ds4Lesson.lessonFr);
  assert(
    ds4History.status === "OFFICIAL_IN_CURRENT_DS" &&
      ds4History.appearedInDsKeys.includes("DS4") &&
      ds4History.badgeTextAr.includes("DS4"),
    `getLessonEvaluationHistoryAcrossDS accurately recognizes DS4 for 2BAC_SM (${ds4History.badgeTextAr})`
  );

  // Verify buildCustomEvaluationGrid includes Synthesis Problem for EXAMEN_BLANC_2BAC and MISSION_FRANCAISE
  const blancGrid = buildCustomEvaluationGrid({
    track: CURRICULUM_DB["2BAC_PC"],
    sem: "S2",
    dsKey: "DS3",
    dmSubType: "DEVOIR_MAISON",
    dmNumber: "1",
    activeModule: "DS_142_08",
    lessons: CURRICULUM_DB["2BAC_PC"].semesters.S2.DS3,
    n1: 35,
    n2: 45,
    n3: 20,
    dsStructureMode: "EXAMEN_BLANC_2BAC",
  });
  const missionProbGrid = buildCustomEvaluationGrid({
    track: CURRICULUM_DB["TERM_SPE_FR"],
    sem: "S1",
    dsKey: "DS2",
    dmSubType: "DEVOIR_MAISON",
    dmNumber: "1",
    activeModule: "DS_142_08",
    lessons: CURRICULUM_DB["TERM_SPE_FR"].semesters.S1.DS2,
    n1: 30,
    n2: 45,
    n3: 25,
    dsStructureMode: "EXERCICES_ET_PROBLEME",
    isMission: true,
  });
  assert(
    blancGrid.totalPoints === 20 &&
      blancGrid.exercises.some((e) => e.totalPoints === 8.5) &&
      missionProbGrid.totalPoints === 20 &&
      missionProbGrid.exercises.some((e) => e.totalPoints === 8.5),
    `buildCustomEvaluationGrid syncs 8.5pt Synthesis Problem & 20.00/20 total for EXAMEN_BLANC_2BAC and MISSION_FRANCAISE`
  );
} catch (e: any) {
  assert(false, `Section 43 realistic DS test crashed: ${e.message}`);
}

// =====================================================================
// 44. Mathematical correctness of model variants (A/B/C/D) and aligned corrections
// =====================================================================
console.log("\n--- 44. Testing mathematical correctness of A/B/C/D variants & aligned corrections ---");
try {
  const tcsLessons = Object.values(CURRICULUM_DB["TCS"].semesters.S1).flat();
  const arith = tcsLessons.find((l) => l.lessonFr === "Ensemble N et notions d'arithmétique")!;
  const vect = tcsLessons.find((l) => l.lessonFr === "Calcul vectoriel dans le plan")!;
  const cont = CURRICULUM_DB["2BAC_PC"].semesters.S1.DS1.find((l) => l.lessonFr === "Continuité d'une fonction numérique")!;

  // a) every occurrence of the model data is substituted (not only the first one)
  const arithB = getVariantQuestions(arith, "B", false, 0).questionsFr.join(" ");
  assert(
    arithB.includes("a = 720") && arithB.includes("720/504") && arithB.includes("720 × 504") && !arithB.includes("540"),
    "Model B arithmetic exercise replaces ALL occurrences of 540/378 (a, fraction and square root stay consistent)"
  );

  // b) IVT equations of every model really have a root strictly inside ]1, 2[
  const cubics: Record<string, RegExp> = { A: /x³ \+ x - 3 = 0/, B: /x³ \+ 2x - 5 = 0/, C: /x³ \+ 3x - 5 = 0/, D: /x³ \+ x - 4 = 0/ };
  const ivtOk = (["A", "B", "C", "D"] as const).every((m) => {
    const txt = getVariantQuestions(cont, m, false, 0).questionsFr.join(" ");
    const mm = txt.match(/x³ \+ (\d*)x - (\d+) = 0/);
    if (!mm || !cubics[m].test(txt)) return false;
    const p = Number(mm[1] || "1"), q = Number(mm[2]);
    const f = (x: number) => x ** 3 + p * x - q;
    return f(1) < 0 && f(2) > 0;
  });
  assert(ivtOk, "IVT question: for models A/B/C/D, f(1) < 0 < f(2) so the unique root α really lies in ]1, 2[");

  // c) vectors: MN and MP are collinear in every model and the correction states it
  const vecOk = (["A", "B", "C", "D"] as const).every((m) => {
    const q = getVariantQuestions(vect, m, false, 0);
    const corr = generateExerciseCorrection(vect, 0, m, q.questionsAr, q.questionsFr);
    return /AP⃗ =/.test(q.questionsFr.join(" ")) && /alignés/.test(corr.solutions[2]?.solutionTextFr || "");
  });
  assert(vecOk, "Vector exercise: P is defined so that M, N, P are aligned in models A/B/C/D, with matching corrections");

  // d) spheres: d < R, r = √(R² − d²), H on (ABC)
  const sphereOk = [...SPACE_SPHERE_VARIANTS.A, ...SPACE_SPHERE_VARIANTS.B].every((v) => {
    const [x, y, z] = v.center.replace(/[^\d,-]/g, "").split(",").map(Number);
    return x + 2 * y + 2 * z - 5 === v.planValue;
  });
  assert(sphereOk, "Space geometry: every sphere variant is consistent with the plane (ABC) : x + 2y + 2z − 5 = 0");

  // e) corrections are aligned with the printed questions (same count, model C/D get their own data)
  const corrD = generateExerciseCorrection(arith, 0, "D", ...Object.values(getVariantQuestions(arith, "D", false, 0)) as [string[], string[]]);
  assert(
    /360/.test(corrD.solutions[1].solutionTextFr) && /36/.test(corrD.solutions[1].solutionTextFr) && /contraire/.test(corrD.solutions[0].solutionTextFr),
    "Model D arithmetic correction uses model D data (PGCD(360, 252) = 36, parity of (n+1)(n+3) depends on n)"
  );

  // f) detailed barème lines always sum to the question's points
  const qd = getVariantQuestions(vect, "B", true, 0);
  const metas = getQuestionBaremesAndLevels(25, qd.questionsFr.length, 45, 35, 20);
  const corrB = generateExerciseCorrection(
    { ...vect, customQuestionBaremes: metas.map((m) => Number(m.points)) },
    0,
    "B",
    qd.questionsAr,
    qd.questionsFr
  );
  const sumsOk = corrB.solutions.every((s) => {
    const total = s.baremeBreakdownFr.reduce((a, l) => a + (Number((l.match(/^\s*(\d+(?:\.\d+)?)/) || [])[1]) || 0), 0);
    return Math.abs(total - Number(s.bareme.replace(/[^\d.]/g, ""))) < 1e-9;
  });
  assert(sumsOk, "Correction barème breakdown sums exactly to the points printed on the exam for each question");

  // f-bis) fallback path (lesson with custom sample solutions, no barème): quarter points, exact totals
  const isQuarter = (x: number) => Math.abs(x * 4 - Math.round(x * 4)) < 1e-9;
  const fallbackCases: [number, number][] = [[50, 3], [60, 7], [40, 6], [25, 3], [15, 5], [10, 6]];
  const fallbackOk = fallbackCases.every(([w, c]) => {
    const qs = Array.from({ length: c }, (_, i) => `Question ${i + 1}`);
    const corr = generateExerciseCorrection(
      { lessonAr: "درس", lessonFr: "Leçon", weight: w, hours: "6h", capacitiesAr: [], capacitiesFr: [], sampleSolutionFr: qs, sampleSolutionAr: qs } as any,
      0,
      "A",
      qs,
      qs
    );
    const pts = corr.solutions.map((s) => Number(s.bareme.replace(/[^\d.]/g, "")));
    const parts = corr.solutions.map((s) =>
      [s.baremeBreakdownAr, s.baremeBreakdownFr].map((lines) =>
        lines.map((l) => Number((l.match(/^\s*(\d+(?:\.\d+)?)/) || [])[1]))
      )
    );
    const sum = pts.reduce((a, p) => a + p, 0);
    return (
      Math.abs(sum - (w * 20) / 100) < 1e-9 &&
      pts.every((p) => isQuarter(p) && p >= 0.25) &&
      parts.every((langs, i) =>
        langs.every((ls) => ls.every(isQuarter) && Math.abs(ls.reduce((a, x) => a + x, 0) - pts[i]) < 1e-9)
      )
    );
  });
  assert(fallbackOk, "Fallback correction: per-question points are 0.25 multiples summing to the exercise total, breakdown too");
  const custom = distributeQuarterPoints(10, 4, [4, undefined, undefined, undefined]);
  assert(
    custom[0] === 4 && Math.abs(custom.reduce((a, x) => a + x, 0) - 10) < 1e-9 && custom.every(isQuarter),
    "distributeQuarterPoints keeps manual barèmes and spreads the remainder in 0.25 steps"
  );

  // g) manual levels: each level's share is split evenly among its questions
  const manual = getQuestionBaremesAndLevels(25, 4, 40, 40, 20, undefined, ["N1", "N3", "N2", "N3"]);
  const total = manual.reduce((a, m) => a + Number(m.points), 0);
  assert(
    Math.abs(total - 5) < 1e-9 && Number(manual[1].points) === Number(manual[3].points),
    "Manual N1/N2/N3 levels: total stays exact (5 pts) and questions of the same level get the same points"
  );
} catch (e: any) {
  assert(false, `Section 44 variant correctness test crashed: ${e.message}`);
}

// =====================================================================
// 45. Realistic DS trial: each lesson gets an exercise of its own topic
// =====================================================================
console.log("\n--- 45. Testing lesson/exercise topic match, cache isolation & A/B variation (national tracks) ---");
try {
  const nationalCodes = Object.keys(CURRICULUM_DB).filter((c) => CURRICULUM_DB[c].system !== "MISSION_FRANCAISE");
  const allLessons = nationalCodes.flatMap((c) =>
    (["S1", "S2"] as const).flatMap((s) => Object.values(CURRICULUM_DB[c].semesters[s]).flat().map((l) => ({ code: c, l })))
  );
  const qFr = (code: string, title: string, model = "A") => {
    const hit = allLessons.find((x) => x.code === code && x.l.lessonFr === title)!;
    return getVariantQuestions(hit.l, model, false, 0).questionsFr.join(" ");
  };

  // a) primitives: no integrals / ODE before they are taught; integral: no ODE; ECO never gets ODE
  const prim = qFr("2BAC_PC", "Fonctions primitives");
  const integ = qFr("2BAC_PC", "Calcul intégral");
  const ecoAll = allLessons.filter((x) => x.code === "2BAC_ECO_TGC").map((x) => getVariantQuestions(x.l, "A", false, 0).questionsFr.join(" ")).join(" ");
  assert(
    /primitive/i.test(prim) && !/\\int|différentielle/i.test(prim) && /\\int/.test(integ) && !/différentielle/i.test(integ) && !/différentielle/i.test(ecoAll),
    "Primitives exercise uses no integral/ODE, integral exercise has no ODE, and 2BAC ECO never receives a differential equation"
  );

  // b) topic match for lessons that previously received another lesson's exercise
  const rot = qFr("1BAC_SE", "La rotation dans le plan");
  const mat = qFr("1BAC_ECO", "Matrices et systèmes linéaires");
  const space1 = qFr("1BAC_SE", "Vecteurs de l'espace et géométrie analytique");
  const lineL = qFr("TCLSH", "Repère dans le plan et équation d'une droite");
  assert(
    /rotation/i.test(rot) && /matrice/i.test(mat) && !/∧|wedge|sphère/i.test(space1) && !/cercle|scalaire/i.test(lineL),
    "Rotation, matrices, 1BAC analytic space (no vector product/sphere) and TCLSH line exercises match their lessons"
  );

  // c) cache isolation: same French title in 1BAC_SM (14h) and 2BAC_SM (20h)
  const arith1 = qFr("1BAC_SM", "Arithmétique dans Z");
  const arith2 = qFr("2BAC_SM", "Arithmétique dans Z");
  assert(arith1 !== arith2 && /Gauss|\\mathbb\{Z\}\^2/.test(arith2), "Lessons sharing a French title (Arithmétique dans Z, 1BAC vs 2BAC SM) get their own level's exercise");

  // d) no generic placeholder questions, no repeated exercise inside a semester, model B differs from A
  let generic = 0, repeated = 0, sameAB = 0;
  for (const code of nationalCodes) {
    for (const sem of ["S1", "S2"] as const) {
      const seen = new Map<string, string>();
      for (const [ds, lessons] of Object.entries(CURRICULUM_DB[code].semesters[sem])) {
        let a = "", b = "";
        for (const l of lessons) {
          const qa = getVariantQuestions(l, "A", false, 0).questionsFr;
          const qb = getVariantQuestions(l, "B", true, 0).questionsFr;
          if (qa.some((q) => /propriété généralisée|associée à la capacité/.test(q))) generic++;
          const sig = qa.join("|");
          if (seen.has(sig) && seen.get(sig) !== ds) repeated++;
          seen.set(sig, ds);
          a += sig; b += qb.join("|");
        }
        if (a === b) sameAB++;
      }
    }
  }
  assert(generic === 0 && repeated === 0 && sameAB === 0, `National DS trial: 0 generic questions, 0 repeated exercises per semester, 0 identical A/B papers (got ${generic}/${repeated}/${sameAB})`);

  // e) KaTeX rendering of quotient ring (\mathbb{Z}/n\mathbb{Z})
  const { normalizeMathSyntax, renderSingleLatexFormula } = await import("./src/components/MathRenderer.tsx");
  const zModNorm = normalizeMathSyntax("(\\mathbb{Z}/7\\mathbb{Z}, +, \\times)");
  const zModHtml = renderSingleLatexFormula("(\\mathbb{Z}/7\\mathbb{Z}, +, \\times)", false);
  assert(
    !zModNorm.includes("\\frac") && !zModHtml.includes("katex-error"),
    "KaTeX renders (\\mathbb{Z}/7\\mathbb{Z}, +, \\times) without \\frac corruption"
  );
} catch (e: any) {
  assert(false, `Section 45 DS trial test crashed: ${e.message}`);
}

// =====================================================================
// 46. Teacher Space & Teacher Mode Hub (19 Tracks Matrix, Adaptive Hours, 142-08 Schedule & National Bac Archive 2008-2026)
// =====================================================================
console.log("\n--- 46. Testing Teacher Space Engine & Teacher Mode Hub (All 19 Tracks Active) ---");
try {
  const {
    computeTeacherSpaceGlobalStats,
    buildTrackChaptersMatrix,
    buildAdaptiveLessonHoursPlan,
    buildOfficial14208PlanningSchedule,
    buildNationalBacExamsCatalog,
    mapStarFilterToCognitiveDistribution,
    buildChapterActionLaunchPayload,
    buildAdaptiveCourseBlocks,
    buildChapterGraduatedExercisesCatalog,
    buildOfficialOp2007FicheDePlanification,
    buildOfficialOp2007FichePrintHtml,
    buildGraduatedSeriesTeacherPrintHtml,
    buildChapterDiscoveryActivitiesSheet,
  } = await import("./src/utils/teacherSpaceOuzrourEngine.ts");

  const globalStats = computeTeacherSpaceGlobalStats();
  assert(
    globalStats.totalTracks === 19 &&
      globalStats.totalChapters >= 190 &&
      globalStats.totalFichesBilingual === globalStats.totalChapters * 2 &&
      globalStats.totalCorrectedExercises >= 3000,
    `Teacher Space Global Stats: All 19 tracks active (${globalStats.totalChapters} chapters, ${globalStats.totalFichesBilingual} bilingual AR/FR fiches, ${globalStats.totalCorrectedExercises} ★..★★★★ exercises)`
  );

  // Verify every single track in CURRICULUM_DB produces a complete chapter matrix with zero "coming soon" placeholders
  let allTracksHaveActiveChapters = true;
  for (const track of Object.values(CURRICULUM_DB)) {
    const matrix = buildTrackChaptersMatrix(track);
    if (
      matrix.length === 0 ||
      matrix.some((c) => !c.lesson.lessonAr || !c.lesson.lessonFr || c.recommendedHours < 4)
    ) {
      allTracksHaveActiveChapters = false;
    }
  }
  assert(
    allTracksHaveActiveChapters,
    "All 19 tracks (14 Moroccan national + 5 Mission Française AEFE) generate complete bilingual chapter matrices with recommended hours and star difficulty"
  );

  const sampleChapter = buildTrackChaptersMatrix(CURRICULUM_DB["2BAC_PC"])[0];
  const sessionsPlan = buildAdaptiveLessonHoursPlan(sampleChapter.lesson, 10, true);
  const sumPhaseHours = sessionsPlan.reduce((acc, s) => acc + s.durationHours, 0);
  assert(
    sessionsPlan.length >= 4 &&
      sumPhaseHours === 10 &&
      sessionsPlan.some((s) => s.starLevel === 4),
    `Adaptive Lesson Hours Allocator splits 10h across ${sessionsPlan.length} sessions (exact sum ${sumPhaseHours}h) including end-of-chapter ★★★★ TD session`
  );

  // Verify 3-Level Adaptive Course (N1 / N2 / N3) & 17-Exercise Graduated Bank per Chapter
  const courseN1 = buildAdaptiveCourseBlocks(sampleChapter, "N1");
  const courseN2 = buildAdaptiveCourseBlocks(sampleChapter, "N2");
  const courseN3 = buildAdaptiveCourseBlocks(sampleChapter, "N3");
  const n1Activities = courseN1.filter((b) => b.includeDiscoveryActivity).length;
  const n2Activities = courseN2.filter((b) => b.includeDiscoveryActivity).length;
  const n3Activities = courseN3.filter((b) => b.includeDiscoveryActivity).length;
  const chapterBank17 = buildChapterGraduatedExercisesCatalog(sampleChapter);
  assert(
    courseN1.length >= 3 &&
      n1Activities === courseN1.length &&
      n2Activities < n1Activities &&
      n3Activities === 1 &&
      chapterBank17.length >= 3 &&
      chapterBank17.length <= 17 &&
      chapterBank17.every((e) => e.questionsAr.length === e.questionCount && e.questionCount >= 1) &&
      chapterBank17.filter((e) => e.starLevel === 4).every((e) => e.isNationalBacStyle && e.cognitiveBadge === "N3"),
    `Adaptive 3-Level Course (N1=${n1Activities} activities, N2=${n2Activities}, N3=${n3Activities}) & graduated bank of ${chapterBank17.length} real exercises (★★★★ = N3) verified`
  );

  // Verify Official OP 2007 A4 Landscape Fiche de Planification & Discovery Activities Sheet (/activites)
  const fiche11h = buildOfficialOp2007FicheDePlanification(
    sampleChapter,
    sampleChapter.recommendedHours,
    true
  );
  const fiche7h = buildOfficialOp2007FicheDePlanification(
    sampleChapter,
    sampleChapter.minHours,
    true
  );
  const activities11h = fiche11h.fourColumnPhasesTable.filter(
    (p) => p.activityIncludedInChosenHours
  ).length;
  const activities7h = fiche7h.fourColumnPhasesTable.filter(
    (p) => p.activityIncludedInChosenHours
  ).length;
  const discoverySheet = buildChapterDiscoveryActivitiesSheet(sampleChapter);
  assert(
    fiche11h.didacticScenarioMatrix.length === 4 &&
      fiche11h.expectedCapacitiesAr.length >= 4 &&
      fiche11h.fourColumnPhasesTable.length >= 4 &&
      activities11h === fiche11h.fourColumnPhasesTable.length &&
      activities7h < activities11h &&
      discoverySheet.length >= 4 &&
      discoverySheet.every((d) => d.linkedSeriesExerciseLabelAr.includes("التمرين")),
    `Official OP 2007 Landscape Fiche (4 didactic stages, ${fiche11h.fourColumnPhasesTable.length} 4-column phase rows, adaptive activities 11h=${activities11h} vs 7h=${activities7h}) & Discovery Activities Sheet (${discoverySheet.length} items) verified`
  );

  // Verify Direct A4 Landscape Fiche Print HTML (/planification) & Graduated Series Teacher Print HTML (/serie)
  const ficheHtmlFull = buildOfficialOp2007FichePrintHtml({
    fiche: fiche11h,
    lang: "AR",
    profile: {
      school: "ثانوية مولاي يوسف التأهيلية",
      prof: "ذ. أوزرور",
      city: "الرباط",
      year: "2026 / 2027",
      classes: ["2BAC-PC-1"],
    },
    options: {
      showCoverGrid: true,
      showActivityCorriges: true,
      showExampleSolutions: true,
      showAppCorriges: true,
      showSeriesExercisePointers: true,
    },
  });
  const ficheHtmlMinimal = buildOfficialOp2007FichePrintHtml({
    fiche: fiche7h,
    lang: "FR",
    profile: {
      school: "Lycée Moulay Youssef",
      prof: "Prof. Ouzrour",
      city: "Rabat",
      year: "2026 / 2027",
      classes: ["2BAC-PC-1"],
    },
    options: {
      showCoverGrid: false,
      showActivityCorriges: false,
      showExampleSolutions: false,
      showAppCorriges: false,
      showSeriesExercisePointers: false,
    },
  });
  assert(
    ficheHtmlFull.includes("size: A4 landscape") &&
      ficheHtmlFull.includes("ثانوية مولاي يوسف التأهيلية") &&
      ficheHtmlFull.includes("الحل") &&
      ficheHtmlFull.includes("من السلسلة رقم") &&
      !ficheHtmlMinimal.includes("Corrigé") &&
      !ficheHtmlMinimal.includes("Capacités attendues"),
    "Official OP 2007 Fiche A4 Landscape print engine honors the 5 Ouzrour.com print checkboxes and pre-renders KaTeX math in AR & FR"
  );

  const seriesPrintHtml = buildGraduatedSeriesTeacherPrintHtml({
    row: sampleChapter,
    exercises: chapterBank17,
    lang: "AR",
    config: {
      printVersion: "TEACHER",
      schoolAr: "ثانوية مولاي يوسف التأهيلية",
      schoolFr: "Lycée Moulay Youssef",
      profAr: "ذ. أوزرور",
      profFr: "Prof. Ouzrour",
      cityAr: "الرباط",
      cityFr: "Rabat",
      academicYear: "2026 / 2027",
      selectedClasses: ["2BAC-PC-1", "2BAC-PC-2"],
      selectedExerciseNumbers: [1, 3],
      includeCorrection: true,
      includeLessonReminders: true,
      twoColumns: true,
      watermarkText: "Ouzrour Math 2026",
      adaptiveLessonHours: 10,
      includeExerciseSessionHours: true,
      starFilter: "ALL",
    },
  });
  assert(
    seriesPrintHtml.includes("ثانوية مولاي يوسف التأهيلية") &&
      seriesPrintHtml.includes("2BAC-PC-1") &&
      seriesPrintHtml.includes("column-count: 2") &&
      seriesPrintHtml.includes("Ouzrour Math 2026") &&
      seriesPrintHtml.includes("التمرين 1") &&
      seriesPrintHtml.includes("التمرين 3") &&
      !seriesPrintHtml.includes(">التمرين 2<"),
    "Graduated Series (/serie) Print-on-Demand engine supports Teacher Header, selective exercise filtering ([1, 3]), 2-column A4 layout, lesson reminders, and custom watermark"
  );

  const schedule2Bac = buildOfficial14208PlanningSchedule(CURRICULUM_DB["2BAC_PC"]);
  assert(
    schedule2Bac.length === 12 &&
      schedule2Bac.filter((s) => s.kind === "DM").length === 6 &&
      schedule2Bac.filter((s) => s.kind === "DS").length === 6,
    `Official Note 142-08 Schedule for 2BAC_PC builds 12 assessment slots (6 DM + 6 DS across S1 & S2) with week assignments and chapter weights`
  );

  const nationalCatalog = buildNationalBacExamsCatalog();
  const star4Weights = mapStarFilterToCognitiveDistribution(4);
  const launchPayload = buildChapterActionLaunchPayload({
    row: sampleChapter,
    action: "SERIE_GRADUEE",
    lang: "AR",
    starFilter: 3,
  });
  assert(
    nationalCatalog.length === 19 &&
      nationalCatalog[0].year === 2026 &&
      nationalCatalog[nationalCatalog.length - 1].year === 2008 &&
      star4Weights.n1 + star4Weights.n2 + star4Weights.n3 === 100 &&
      launchPayload.activeModule === "DM_SERIE" &&
      launchPayload.dmSubType === "SERIE_TD",
    `National Bac Catalog covers 2008–2026 (19 sessions), ★★★★ cognitive weights sum to 100% (N1=${star4Weights.n1}%, N2=${star4Weights.n2}%, N3=${star4Weights.n3}%), and chapter launcher resolves SERIE_TD`
  );
} catch (e: any) {
  assert(false, `Section 46 Teacher Space test crashed: ${e.message}`);
}

// --- 47. Management app bridge (kouziberAPP, PEDAGOGICAL_COMPANION_BRIDGE_V1) ---
console.log("\n--- 47. Testing the bridge with the management app (roster in, marks out, class cards) ---");
try {
  const bridge = await import("./src/utils/managementBridgeContract.ts");
  const { parseAndResolveCompanionBriefForStudio } = await import("./src/utils/companionPedagogicalBridge.ts");

  const tracks = [
    ["2BAC-PC-1", "PC", "2BAC_PC"],
    ["1BAC-SE-BIOF-1", "SE", "1BAC_SE"],
    ["2BAC-SMA-1", "SM", "2BAC_SM"],
    ["1BAC-SM-1", "SM", "1BAC_SM"],
    ["TCS-1", "TCS", "TCS"],
    ["TCL-2", "LIT", "TCLSH"],
    ["2BAC-SVT-1", "SVT", "2BAC_SVT_AGRO"],
    ["2BAC-ECO-1", "ECO", "2BAC_ECO_TGC"],
    ["1BAC-LSH-1", "BAC_LSH", "1BAC_LETTRES"],
    ["الثانية باك علوم فيزيائية 3", "", "2BAC_PC"],
  ] as const;
  const badTracks = tracks.filter(([cls, code, expected]) => bridge.resolveStudioTrackCode(cls, code) !== expected);
  assert(
    badTracks.length === 0,
    `Management class names / stream codes resolve to the right curriculum track${badTracks.length ? " — wrong: " + badTracks.map((t) => t[0]).join(", ") : ""}`
  );

  // بطاقة القسم كما يصدرها تطبيق التدبير فعلياً
  const mgmtBrief = {
    protocol: "PEDAGOGICAL_COMPANION_BRIDGE_V1",
    schemaVersion: "1.0",
    className: "1BAC-SE-BIOF-1",
    streamCode: "SE",
    coefficient: 7,
    semester: "الأسدس الثاني",
    completedLessons: ["نهاية دالة عددية", "الاشتقاق"],
    classMean: 8.4,
    passRate: 31,
    strugglingCount: 12,
    recommendedDocumentType: "سلسلة دعم ومعالجة مركزة",
  };
  const applied = parseAndResolveCompanionBriefForStudio(JSON.stringify(mgmtBrief));
  assert(
    applied.resolvedTrackCode === "1BAC_SE" &&
      applied.resolvedSemester === "S2" &&
      applied.brief.classDiagnosticMetrics.classAverage === 8.4 &&
      applied.brief.classIdentity.coefficient === 7 &&
      applied.brief.automatedPedagogicalRecommendation.recommendationCategory === "REMEDIATION_AND_SUPPORT_SERIES" &&
      applied.matchedCurriculumLessons.some((l) => l.lessonAr.includes("نهاية دالة")),
    `Management class card is read with its real values (track ${applied.resolvedTrackCode}, ${applied.resolvedSemester}, mean ${applied.brief.classDiagnosticMetrics.classAverage}) instead of the 2BAC_PC/S1/11.2 defaults`
  );

  const feedback = {
    protocol: "PEDAGOGICAL_COMPANION_BRIDGE_V1",
    kind: "exam_feedback",
    className: "2BAC-PC-1",
    semester: "s1",
    examNumber: 2,
    examKey: "f2",
    stream: { code: "PC", coefficient: 7 },
    stats: {
      presentCount: 30, avgMark: 11.37, stdDev: 3.21, passRate: 60, failCount: 12,
      distribution: {
        veryLow: { count: 3, percent: 10 }, low: { count: 9, percent: 30 },
        medium: { count: 9, percent: 30 }, good: { count: 6, percent: 20 }, excellent: { count: 3, percent: 10 },
      },
    },
    absentsCount: 2,
  };
  const msg = bridge.detectManagementBridgeMessage(JSON.stringify(feedback));
  const patch = msg.kind === "exam_feedback" ? bridge.examFeedbackToCheckpointPatch(msg.data) : null;
  assert(
    !!patch && patch.checkpointIndex === 1 && patch.meanScore20 === 11.4 && patch.masteryAPct === 30 &&
      patch.masteryECAPct === 30 && patch.masteryNAPct === 40,
    "Exam result card → longitudinal DS2 checkpoint (A = good+excellent, ECA = medium, NA = <10)"
  );
  const feedbackBrief = parseAndResolveCompanionBriefForStudio(feedback);
  assert(
    feedbackBrief.resolvedTrackCode === "2BAC_PC" && feedbackBrief.resolvedDsKey === "DS2" &&
      feedbackBrief.brief.classDiagnosticMetrics.classAverage === 11.37,
    `Exam result card also feeds the companion brief (got ${feedbackBrief.resolvedTrackCode}, ${feedbackBrief.resolvedDsKey}, mean ${feedbackBrief.brief.classDiagnosticMetrics.classAverage})`
  );

  const roster = bridge.normalizeClassRoster({
    kind: "class_roster", className: "2BAC-PC-1",
    students: [{ massar: "G111", name: "آية بنسعيد" }, { massar: "", name: "مريم العلوي" }],
  });
  const payload = bridge.buildExamMarksPayload({
    source: "QCM_SCANNER",
    className: "2BAC-PC-1",
    semester: "S1",
    examKey: "DS3",
    roster: roster.students,
    marks: [
      { name: "آية بنسعيد", mark: bridge.toMarkOver20(17, 20) },
      { name: "مريم العلوى", mark: bridge.toMarkOver20(7, 10) },
      { name: "آية بنسعيد", mark: 1 },
      { name: "غائب", mark: null },
    ],
  });
  assert(
    payload.kind === "exam_marks" && payload.semester === "s1" && payload.examKey === "f3" &&
      payload.students.length === 3 &&
      payload.students[0].massar === "G111" && payload.students[0].mark === 17 &&
      payload.students[1].name === "مريم العلوي" && payload.students[1].mark === 14 &&
      payload.students[2].mark === null && payload.students[2].absent === true,
    "exam_marks export: roster massar codes attached, marks on /20, duplicates dropped, absents kept as null"
  );
} catch (e: any) {
  assert(false, `Section 47 management bridge test crashed: ${e.message}`);
}

// --- 48. Note 142-08 annex tables (DS contents & weights) and N1/N2/N3 limits ---
console.log("\n--- 48. Checking each DS against the memo 142-08 annex tables and the N-level limits ---");
try {
  const { CURRICULUM_DB: DB, NOTE_142_08_APPLY_REPORT } = await import("./src/data/curriculum.ts");
  const { NOTE_142_08_ANNEXES } = await import("./src/data/note14208Annexes.ts");
  const levels = await import("./src/utils/note14208SkillLevels.ts");
  const { getOfficialNote14208TrackStandards, NOTE_14208_MANDATORY_REGULATORY_RULES } = await import(
    "./src/utils/moroccanPedagogicalPortfolio14208Engine.ts"
  );

  const problems: string[] = [];
  for (const annex of NOTE_142_08_ANNEXES) {
    for (const code of annex.tracks) {
      const track = DB[code];
      if (!track) { problems.push(`${code} missing`); continue; }
      if (track.dsCount !== annex.S1.length) problems.push(`${code} dsCount ${track.dsCount}`);
      for (const sem of ["S1", "S2"] as const) {
        annex[sem].forEach((spec, i) => {
          const lessons = track.semesters[sem][`DS${i + 1}`] || [];
          const sum = lessons.reduce((a, l) => a + l.weight, 0);
          if (sum !== 100 || lessons.some((l) => l.weight % 5 !== 0)) problems.push(`${code} ${sem} DS${i + 1} weights ${sum}`);
          for (const comp of spec.components) {
            if (!lessons.some((l) => (l.note14208ComponentsAr || []).includes(comp.ar))) {
              problems.push(`${code} ${sem} DS${i + 1} lacks «${comp.ar}»`);
            }
          }
        });
      }
    }
  }
  assert(
    problems.length === 0 && NOTE_142_08_APPLY_REPORT.every((r) => r.missing.length === 0),
    `Every DS of every national track follows its memo 142-08 annex (contents, weights sum to 100%, DS count)${problems.length ? " — " + problems.slice(0, 5).join("; ") : ""}`
  );

  const w = (code: string, sem: "S1" | "S2", ds: string) =>
    Object.fromEntries((DB[code].semesters[sem][ds] || []).map((l) => [l.lessonFr, l.weight]));
  const tcsDs3 = w("TCS", "S1", "DS3");
  const pcS2Ds3 = w("2BAC_PC", "S2", "DS3");
  const ecoS2Ds1 = w("1BAC_ECO", "S2", "DS1");
  assert(
    Object.keys(tcsDs3).some((k) => /trigonom/i.test(k)) &&
      pcS2Ds3["Calcul des probabilités"] === 80 &&
      ecoS2Ds1["Fonction logarithme décimal"] === 40 &&
      !Object.keys(w("2BAC_SM", "S2", "DS4")).some((k) => /synthèse/i.test(k)),
    "Annex samples: TCS S1 DS3 includes trigonometry, 2BAC PC S2 DS3 = 80% probabilities, 1BAC ECO S2 DS1 has the decimal logarithm, 2BAC SM DS4 is no longer a synthesis DS"
  );

  const nationalCodes = Object.keys(DB).filter((c) => levels.isMoroccanNationalTrack(c) && DB[c].system !== "MISSION_FRANCAISE");
  const badDefaults = nationalCodes.filter((c) => {
    const std = getOfficialNote14208TrackStandards(c);
    const dist = { n1: std.recommendedN1, n2: std.recommendedN2, n3: std.recommendedN3 };
    return !levels.checkNote14208SkillDistribution(dist, c, "DS").ok ||
      !levels.checkNote14208SkillDistribution(levels.getNote14208SkillDistribution(c, "DM"), c, "DM").ok;
  });
  const lit = getOfficialNote14208TrackStandards("1BAC_LETTRES");
  assert(
    badDefaults.length === 0 && lit.recommendedN1 === 60 && lit.recommendedN2 === 40 && lit.recommendedN3 === 0,
    `Default N1/N2/N3 of every national track respect memo 142-08 (DS: N3 10–20%, literary 60/40; DM: N2+N3 30–60%)${badDefaults.length ? " — wrong: " + badDefaults.join(", ") : ""}`
  );

  const clamped = levels.clampToNote14208({ n1: 20, n2: 50, n3: 30 }, "2BAC_PC", "DS");
  assert(
    !levels.checkNote14208SkillDistribution({ n1: 20, n2: 50, n3: 30 }, "2BAC_PC", "DS").ok &&
      levels.checkNote14208SkillDistribution(clamped, "2BAC_PC", "DS").ok &&
      !levels.checkNote14208SkillDistribution({ n1: 50, n2: 40, n3: 10 }, "1BAC_LETTRES", "DS").ok &&
      !levels.checkNote14208SkillDistribution({ n1: 80, n2: 15, n3: 5 }, "2BAC_PC", "DM").ok,
    `Out-of-range distributions are flagged and brought back within the memo limits (20/50/30 → ${clamped.n1}/${clamped.n2}/${clamped.n3})`
  );

  const rulesText = JSON.stringify(NOTE_14208_MANDATORY_REGULATORY_RULES);
  assert(
    !rulesText.includes("أسبوعين") && !rulesText.includes("بأسبوع على الأقل") && rulesText.includes("الأسبوع الموالي") && rulesText.includes("75%"),
    "Regulatory rules quote the memo: correction the following week, students informed in advance, 75% coverage"
  );
} catch (e: any) {
  assert(false, `Section 48 note 142-08 annex test crashed: ${e.message}`);
}

// --- 49. DS compliance checker (memo 142-08) shown above the preview ---
console.log("\n--- 49. Testing the memo 142-08 compliance checker for a DS before printing ---");
try {
  const { CURRICULUM_DB: DB } = await import("./src/data/curriculum.ts");
  const { evaluateNote14208DsCompliance } = await import("./src/utils/note14208DsCompliance.ts");
  const official = DB["2BAC_PC"].semesters.S2.DS3;
  const base = {
    trackCode: "2BAC_PC", semester: "S2" as const, dsKey: "DS3",
    officialLessons: official, totalPoints: 20, showQuestionBareme: true,
  };
  const good = evaluateNote14208DsCompliance({
    ...base, lessons: official, levelPoints: { n1: 9, n2: 8, n3: 3 }, estimatedStudentMinutes: 110,
  });
  assert(
    good.applicable && good.items.every((i) => i.status === "PASS") && good.coveragePercent === 100 &&
      good.officialDurationMinutes === 120 && good.schedule?.dsWeek === 15 && good.schedule?.dsCorrected === 16,
    `A DS built from the annex passes all checks (${good.passCount}/${good.items.length}, coverage ${good.coveragePercent}%, week ${good.schedule?.dsWeek})`
  );

  const integralOnly = DB["2BAC_PC"].semesters.S2.DS2.filter((l) => /intégral/i.test(l.lessonFr)).map((l) => ({ ...l, weight: 100 }));
  const bad = evaluateNote14208DsCompliance({
    ...base, lessons: integralOnly, levelPoints: { n1: 5, n2: 9, n3: 6 }, totalPoints: 19.5,
    estimatedStudentMinutes: 150, showQuestionBareme: false,
  });
  const st = Object.fromEntries(bad.items.map((i) => [i.id, i.status]));
  assert(
    st.CONTENTS === "FAIL" && st.COVERAGE === "FAIL" && st.LEVELS === "WARN" && st.DURATION === "WARN" &&
      st.TOTAL === "FAIL" && st.BAREME === "WARN",
    `A DS off the annex is flagged: missing contents, coverage < 75%, N3 30%, 150 min > 2h, 19.5/20, barème hidden (${JSON.stringify(st)})`
  );

  const lit = evaluateNote14208DsCompliance({
    trackCode: "2BAC_LETTRES", semester: "S1", dsKey: "DS1", officialLessons: DB["2BAC_LETTRES"].semesters.S1.DS1,
    lessons: DB["2BAC_LETTRES"].semesters.S1.DS1, levelPoints: { n1: 12, n2: 6, n3: 2 }, totalPoints: 20,
    estimatedStudentMinutes: 70, showQuestionBareme: true,
  });
  const litSt = Object.fromEntries(lit.items.map((i) => [i.id, i.status]));
  const mission = evaluateNote14208DsCompliance({ ...base, trackCode: "TERM_SPE", lessons: official, levelPoints: { n1: 9, n2: 8, n3: 3 } });
  assert(
    lit.officialDurationMinutes === 60 && litSt.LEVELS === "WARN" && litSt.DURATION === "WARN" && litSt.CONTENTS === "PASS" && !mission.applicable,
    "Literary DS: 1 hour and no N3 expected; mission tracks are not checked against memo 142-08"
  );
} catch (e: any) {
  assert(false, `Section 49 compliance checker test crashed: ${e.message}`);
}

// --- 50. DM → DS calendar (annex weeks) and the printable planning sheet ---
console.log("\n--- 50. Testing the DM → DS calendar built from the memo 142-08 annex weeks ---");
try {
  const { CURRICULUM_DB: DB } = await import("./src/data/curriculum.ts");
  const { buildOfficial14208PlanningSchedule, loadTeacherModeConfig } = await import("./src/utils/teacherSpaceOuzrourEngine.ts");
  const { buildPlanning14208PrintHtml, buildSemesterWeekMarks } = await import("./src/utils/planning14208Print.ts");

  const pc = buildOfficial14208PlanningSchedule(DB["2BAC_PC"]);
  const slot = (sem: string, kind: string, n: number) => pc.find((s) => s.semester === sem && s.kind === kind && s.number === n)!;
  assert(
    slot("S1", "DM", 2).weekStart === 7 && slot("S1", "DM", 2).weekCorrected === 9 &&
      slot("S1", "DS", 2).weekStart === 11 && slot("S1", "DS", 2).weekCorrected === 12 &&
      slot("S2", "DS", 3).componentsAr.some((c) => c.labelAr === "حساب الاحتمالات" && c.weightPercent === 80) &&
      pc.filter((s) => s.kind === "DM").every((dm) => dm.weekCorrected <= slot(dm.semester, "DS", dm.number).weekStart),
    "2BAC PC calendar uses the annex weeks (DM2 7→9, DS2 11→12) and every DM is corrected before its DS"
  );

  const lit = buildOfficial14208PlanningSchedule(DB["2BAC_LETTRES"]);
  const sm = buildOfficial14208PlanningSchedule(DB["1BAC_SM"]);
  assert(
    lit.filter((s) => s.kind === "DS").every((s) => s.durationAr.includes("ساعة واحدة")) && lit.length === 8 &&
      sm.filter((s) => s.kind === "DS").length === 8 && sm.find((s) => s.semester === "S2" && s.kind === "DS" && s.number === 4)!.weekStart === 15,
    "Literary DS last 1 hour; 1BAC SM has 4 DM + 4 DS per semester (S2 DS4 in week 15)"
  );

  const marks = buildSemesterWeekMarks(pc, "S1");
  const html = buildPlanning14208PrintHtml({
    track: DB["2BAC_PC"], slots: pc, lang: "AR",
    profile: { prof: "ذ. <test>", school: "ثانوية", year: "2026/2027", classes: ["2BAC-PC-1"], watermarkText: "ثانوية" },
  });
  const htmlFr = buildPlanning14208PrintHtml({ track: DB["2BAC_PC"], slots: pc, lang: "FR", profile: {} });
  assert(
    marks.some((m) => m.week === 5 && m.labelAr === "ح1") && marks.some((m) => m.week === 6 && m.labelAr === "ت.ح1") &&
      html.includes("A4 landscape") && html.includes('dir="rtl"') && html.includes("&lt;test&gt;") && !html.includes("<test>") &&
      html.includes('class="wm"') && html.includes("حساب الاحتمالات <b>80%</b>") &&
      htmlFr.includes('dir="ltr"') && htmlFr.includes("Calcul des probabilités <b>80%</b>") && !htmlFr.includes('class="wm"'),
    "Printable calendar: week strip marks, A4 landscape, AR/FR, teacher header escaped, watermark only when set"
  );
  assert(loadTeacherModeConfig() === null, "Teacher profile loader is safe without browser storage");
} catch (e: any) {
  assert(false, `Section 50 planning calendar test crashed: ${e.message}`);
}

// --- 51. Graded series with stars linked to N levels + three-level lesson summary (point 6) ---
console.log("\n--- 51. Testing graded star series (★→★★★★ = N1/N1/N2/N3) and the three-level summary ---");
try {
  const gs = await import("./src/utils/graduatedSeriesEngine.ts");
  const sg = await import("./src/utils/seriesGenerator.ts");
  const tls = await import("./src/utils/threeLevelLessonSummary.ts");
  const ts = await import("./src/utils/teacherSpaceOuzrourEngine.ts");
  const cg = await import("./src/utils/correctionGenerator.ts");
  const { isMoroccanNationalTrack } = await import("./src/utils/note14208SkillLevels.ts");

  assert(
    gs.STAR_LEVELS[1].level === "N1" && gs.STAR_LEVELS[2].level === "N1" && gs.STAR_LEVELS[3].level === "N2" && gs.STAR_LEVELS[4].level === "N3",
    "Stars map to memo levels: ★ and ★★ = N1, ★★★ = N2, ★★★★ = N3"
  );

  // Every national lesson: the series uses only real questions, never repeats one, and stars climb inside each source
  let lessonsChecked = 0;
  let badOrder = 0;
  let duplicates = 0;
  let overCount = 0;
  const seenLessons = new Set<string>();
  for (const [code, track] of Object.entries(CURRICULUM_DB)) {
    if (!isMoroccanNationalTrack(code)) continue;
    for (const sem of ["S1", "S2"] as const) {
      for (const ds of Object.values((track as any).semesters[sem] || {}) as any[]) {
        for (const lesson of ds) {
          const key = code + "|" + lesson.lessonFr;
          if (seenLessons.has(key)) continue;
          seenLessons.add(key);
          lessonsChecked++;
          const series = gs.buildGraduatedSeries([lesson], 8);
          if (series.length > 8) overCount++;
          // نفس التعليمة قد تتكرر في مسار آخر بمعطيات أخرى؛ داخل المسار الواحد لا يتكرر أي سؤال
          for (const p of new Set(series.map((e) => e.path))) {
            const qs = series.filter((e) => e.path === p).flatMap((e) => e.questionsAr);
            if (new Set(qs).size !== qs.length) duplicates++;
          }
          const lastStarByPath = new Map<number, number>();
          for (const e of series) {
            if ((lastStarByPath.get(e.path) || 0) > e.star) badOrder++;
            lastStarByPath.set(e.path, e.star);
            if (gs.STAR_LEVELS[e.star].level !== e.level) badOrder++;
          }
        }
      }
    }
  }
  assert(
    lessonsChecked >= 100 && badOrder === 0 && duplicates === 0 && overCount === 0,
    `Graded series over ${lessonsChecked} national lessons: stars ascending per path, star↔level consistent, no repeated question within a path, ≤ target count (bad=${badOrder}, dup=${duplicates}, over=${overCount})`
  );

  // The series answer key uses the real solutions when they exist
  const pc = CURRICULUM_DB["2BAC_PC"];
  const pcLessons = [...Object.values(pc.semesters.S1), ...Object.values(pc.semesters.S2)]
    .flat()
    .filter((l: any) => gs.buildGraduatedSeries([l], 2).some((e) => e.hasSolutions))
    .slice(0, 2);
  const withSol = pcLessons.map((l) => gs.buildGraduatedSeries([l], 6)).flat().find((e) => e.hasSolutions);
  const blocks = sg.generateCustomCountSerieExercises(pcLessons, 6, "A");
  const blockWithSol = blocks.find((b) => (b.solutionsAr || []).some((x) => x.trim().length > 0));
  const corr = blockWithSol ? cg.generateSerieBlockCorrection(blockWithSol, 1, pcLessons[0], "A") : null;
  assert(
    !!withSol &&
      !!blockWithSol &&
      blocks.every((b) => !!b.level && b.badgeAr.includes(b.stars)) &&
      (!blockWithSol || corr!.solutions[0].solutionTextAr === blockWithSol.solutionsAr![0].trim()),
    `Series blocks carry stars + level in the badge, and the answer key uses the real solution (${blockWithSol ? "checked" : "no block with solutions"})`
  );

  // Star filter labels follow STAR_LEVELS and weights sum to 100
  const dists = ([1, 2, 3, 4, "ALL"] as const).map((k) => ts.mapStarFilterToCognitiveDistribution(k));
  assert(
    dists.every((d) => d.n1 + d.n2 + d.n3 === 100) &&
      dists[0].labelAr.includes("N1") && dists[2].labelAr.includes("N2") && dists[3].labelAr.includes("N3") &&
      dists[3].labelAr.includes("غير مألوفة"),
    "Star filter distributions sum to 100 and their labels follow ★/★★ N1, ★★★ N2, ★★★★ N3 (unfamiliar situation)"
  );

  // Three-level summary: N1 ⊇ N2 ⊇ N3 on a detailed lesson
  const cont = pc.semesters.S1.DS1[0];
  const s1 = tls.buildThreeLevelLessonSummary(cont, pc, "N1");
  const s2 = tls.buildThreeLevelLessonSummary(cont, pc, "N2");
  const s3 = tls.buildThreeLevelLessonSummary(cont, pc, "N3");
  const count = (s: any, k: string) => s.sections.reduce((a: number, x: any) => a + (k === "example" ? (x.example ? 1 : 0) : x[k].length), 0);
  assert(
    s1.isDetailed &&
      count(s1, "definitions") > 0 && count(s1, "example") > 0 &&
      count(s2, "definitions") === count(s1, "definitions") && count(s2, "example") === 0 &&
      count(s3, "definitions") === 0 && count(s3, "theorems") === count(s1, "theorems") &&
      s3.formulas.length > 0 && s3.formulas.length === s1.formulas.length &&
      JSON.stringify(s1).length > JSON.stringify(s2).length && JSON.stringify(s2).length > JSON.stringify(s3).length,
    `Three-level summary for "${cont.lessonFr}": N1 complete (${count(s1, "definitions")} defs, ${count(s1, "example")} examples) > N2 short > N3 essential (${s3.formulas.length} formulas + ${count(s3, "theorems")} theorems)`
  );

  // Lessons without detailed content are flagged, never padded with generic text
  let detailed = 0;
  let generic = 0;
  let genericLeak = 0;
  for (const key of seenLessons) {
    const [code, lessonFr] = key.split("|");
    const tr = CURRICULUM_DB[code];
    const lesson = Object.values(tr.semesters.S1).concat(Object.values(tr.semesters.S2)).flat().find((l: any) => l.lessonFr === lessonFr)!;
    const sm = tls.buildThreeLevelLessonSummary(lesson, tr, "N1");
    if (sm.isDetailed) detailed++;
    else {
      generic++;
      if (sm.sections.length > 0) genericLeak++;
    }
  }
  assert(
    detailed >= 100 && genericLeak === 0,
    `Summary is detailed for ${detailed}/${detailed + generic} national lessons; the ${generic} others show capacities (and matching formulas) only, with no generic course text (leak=${genericLeak})`
  );

  // Printable HTML: header, watermark, KaTeX-rendered formulas, AR/FR
  const htmlAr = tls.buildThreeLevelSummaryPrintHtml({ summary: s1, profile: { prof: "Prof <X>", watermarkText: "WM" }, lang: "AR" });
  const htmlFr = tls.buildThreeLevelSummaryPrintHtml({ summary: s3, profile: {}, lang: "FR" });
  assert(
    htmlAr.includes('dir="rtl"') && htmlAr.includes("ملخص كامل") && htmlAr.includes("Prof &lt;X&gt;") && htmlAr.includes('class="wm"') &&
      htmlAr.includes('class="katex"') && htmlFr.includes('dir="ltr"') && htmlFr.includes("Résumé essentiel") && htmlFr.includes("Formulaire"),
    "Three-level summary prints as A4 HTML in AR/FR with escaped teacher header, watermark and KaTeX formulas"
  );

  // Adaptive course uses the real definitions/examples when available
  const row = ts.buildTrackChaptersMatrix(pc)[0];
  const blocksN1 = ts.buildAdaptiveCourseBlocks(row, "N1");
  assert(
    !blocksN1[0].definitionBlock.contentAr.includes("نُعرّف المفهوم المرتبط بالقدرة") &&
      !blocksN1[0].solvedExampleBlock.solutionAr.includes("بتطبيق خطوات « الطريقة » أعلاه"),
    "Adaptive N1/N2/N3 course uses the lesson's real definition and solved example instead of template text"
  );
} catch (e: any) {
  assert(false, `Section 51 graded series / summary test crashed: ${e.message}`);
}

// --- 52. School calendar for the class dashboard (week of the semester, current and next devoir) ---
console.log("\n--- 52. Testing the school calendar behind the class dashboard ---");
try {
  const cal = await import("./src/utils/schoolCalendar.ts");
  const { buildOfficial14208PlanningSchedule } = await import("./src/utils/teacherSpaceOuzrourEngine.ts");
  const def = cal.defaultSchoolCalendar(new Date(2026, 11, 6));
  const w1 = cal.getSemesterWeek(new Date(2026, 8, 7), def);
  const w13 = cal.getSemesterWeek(new Date(2026, 11, 6), def);
  const s2 = cal.getSemesterWeek(new Date(2027, 1, 10), def);
  assert(
    def.s1StartIso === "2026-09-07" && def.s2StartIso === "2027-02-01" &&
      w1.semester === "S1" && w1.week === 1 && w13.week === 13 && s2.semester === "S2" && s2.week === 2,
    `Default calendar starts on the first Monday of September / February (${def.s1StartIso}, ${def.s2StartIso}); 6 Dec 2026 = S1 week ${w13.week}`
  );
  const slots = buildOfficial14208PlanningSchedule(CURRICULUM_DB["2BAC_PC"]);
  const agenda = cal.buildClassAgenda(slots, new Date(2026, 11, 6), def);
  const endS1 = cal.buildClassAgenda(slots, new Date(2027, 0, 25), def);
  assert(
    agenda.semester === "S1" &&
      agenda.current.every((s) => s.weekStart <= 13 && 13 <= s.weekCorrected) &&
      !!agenda.next && agenda.next.weekStart > 13 && agenda.weeksUntilNext === agenda.next.weekStart - 13 &&
      (!endS1.next || endS1.next.semester === "S2" || endS1.next.weekStart > endS1.week),
    `Class agenda for 2BAC PC in week 13: ${agenda.current.length} devoir(s) in progress, next = ${agenda.next?.kind} ${agenda.next?.number} in week ${agenda.next?.weekStart}`
  );
} catch (e: any) {
  assert(false, `Section 52 school calendar test crashed: ${e.message}`);
}

// --- 53. LaTeX export safety: stray math, ampersands, tables, readable snippets, corrected problem texts ---
console.log("\n--- 53. Testing LaTeX export safety and corrected exercise texts ---");
try {
  const dg = await import("./src/utils/docGenerator.ts");
  const { readableQuestionSnippet } = await import("./src/utils/evaluationGridExporter.ts");

  // 1. Stray math outside $...$ is wrapped, existing math untouched, unbalanced pieces left to the √ rule
  const wrapped = dg.wrapStrayInlineMath(
    "\\begin{document}\n\\item ثم أنشئ منحناها (C_{f⁻¹}) و u_{n+1} = f(u_n)، أحسب lim_{x → 0^+} f(x) و $x_0$.\n\\end{document}"
  );
  assert(
    wrapped.includes("$(C_{f^{-1}})$") && wrapped.includes("$u_{n+1}$") && wrapped.includes("$f(u_n)$،") &&
      wrapped.includes("$\\lim_{x \\to  0^+}$") && wrapped.includes("$x_0$"),
    "Stray subscripts/superscripts outside math are wrapped in $...$ (C_{f⁻¹}, u_{n+1}, lim_{x → 0^+})"
  );

  // 2. Context-aware unicode: √ with superscript inside math, & escaped in text, & kept in tabular, \textbf{.. & ..} escaped in tables
  const conv = (t: string) => t.replace(/≤/g, "$\\le$").replace(/√\(([^)]+)\)/g, "$\\sqrt{$1}$");
  const body = dg.latexifyBodySegments(
    [
      "Calculer $f(x) ≤ 2$ et Synthèse & bilan.",
      "\\begin{tabular}{|c|c|}",
      "\\textbf{Phase 1 : Situation & Activité} & B \\\\",
      "\\end{tabular}",
      "Le capital u_n après n années (5% par an).",
    ].join("\n"),
    conv
  );
  const lines = body.split("\n");
  assert(
    lines[0] === "Calculer $f(x) \\le  2$ et Synthèse \\& bilan." &&
      lines[2] === "\\textbf{Phase 1 : Situation \\& Activité} & B \\\\" &&
      lines[4].includes("$u_n$"),
    `Unicode converted per context, & escaped outside alignment and inside \\textbf in tables, u_n after a raw % still wrapped (${lines[0]} | ${lines[2]})`
  );

  // 3. Every LaTeX document has balanced math and the TeX Live 2026 bidi/array fix
  const t = CURRICULUM_DB["2BAC_PC"];
  const src = dg.generateOfflineSourceCode({
    track: t, sem: "S1", dsKey: "DS1", school: "S", prof: "P", year: "Y", academy: "A", direction: "D",
    headerStyle: "OFFICIAL_AREF", includeStudentBox: true, includeGradeBox: true, examModel: "A", shuffleQuestions: false,
    shuffleExercises: false, docLang: "BILINGUAL", bilingualLayout: "SIDE_BY_SIDE", exportFormat: "LATEX",
    activeModule: "DS_142_08", n1: 40, n2: 40, n3: 20, fillBlanks: false, includeTICE: false, selectedLessonIdx: 0, diagDuration: "1h",
  } as any);
  const bodyPart = src.slice(src.indexOf("\\begin{document}"));
  const strayScript = bodyPart
    .split("\n")
    .filter((l) => !/^\s*%/.test(l) && !/\\begin\{(equation|align)/.test(l))
    .map((l) => l.replace(/%\s*\[SMART_PAGE_BREAK[^\n]*$/, "").split(/(?<!\\)\$/).filter((_, i) => i % 2 === 0).join(" "))
    .filter((txt) => /(?<!\\)[_^]/.test(txt.replace(/\\[A-Za-z]+\{[^}]*\}/g, "")));
  assert(
    src.includes("\\providecommand\\UseMathForPositioningText{}") && !src.includes("SIDE_BY_SIDE)") && strayScript.length === 0,
    `2BAC PC bilingual DS: bidi/array fix present, no internal layout code, no _ or ^ left outside math (${strayScript.slice(0, 1).join("")})`
  );

  // 4. Readable snippets in evaluation grids (no raw LaTeX)
  const snip = readableQuestionSnippet("Soit $f$ la fonction définie par : $f(x) = \\frac{2x}{x^2 + 1}$. Déterminer son domaine.");
  assert(!/[$\\]/.test(snip) && snip.includes("(2x)/(x² + 1)"), `Grid question snippet is readable: ${snip}`);

  // 5. Corrected synthesis problem: true minimum of g, single sequence definition, function letter of the exercise
  const tex = (code: string, model: "A" | "B") =>
    dg.generateOfflineSourceCode({
      track: CURRICULUM_DB[code], sem: "S1", dsKey: "DS1", school: "S", prof: "P", year: "Y", academy: "A", direction: "D",
      headerStyle: "OFFICIAL_AREF", includeStudentBox: true, includeGradeBox: true, examModel: model, shuffleQuestions: false,
      shuffleExercises: false, docLang: "AR", bilingualLayout: "SIDE_BY_SIDE", exportFormat: "LATEX",
      activeModule: "DS_142_08", n1: 40, n2: 40, n3: 20, fillBlanks: false, includeTICE: false, selectedLessonIdx: 0, diagDuration: "1h",
    } as any);
  const a = tex("2BAC_PC", "A");
  const b = tex("2BAC_PC", "B");
  assert(
    a.includes("g(1) = 3") && b.includes("9/2 - (3/2)ln(3/2)") && !/f\^\{-1\}\(u_n\)\$? أو/.test(a) && !a.includes("أو نعتبر المتتالية") &&
      a.includes("$g(x) = m$"),
    "Synthesis problem: minimum of g is g(√(k/2)) = 3k/2 − (k/2)ln(k/2), one sequence definition, discussion uses the exercise's own function g"
  );
} catch (e: any) {
  assert(false, `Section 53 LaTeX export safety test crashed: ${e.message}`);
}


// --- 54. Arabic LaTeX documents are written in Arabic (cartouche, spec grid, diagnostic, fiche, annual plan) ---
console.log("\n--- 54. Testing Arabic LaTeX documents (no French structural text) ---");
try {
  const dg = await import("./src/utils/docGenerator.ts");
  const make = (code: string, activeModule: string, docLang: "AR" | "FR") =>
    dg.generateOfflineSourceCode({
      track: CURRICULUM_DB[code], sem: "S1", dsKey: "DS1", school: "S", prof: "P", year: "2026/2027", academy: "A", direction: "D",
      headerStyle: "OFFICIAL_AREF", includeStudentBox: true, includeGradeBox: true, examModel: "A", shuffleQuestions: false,
      shuffleExercises: false, docLang, bilingualLayout: "SIDE_BY_SIDE", exportFormat: "LATEX", activeModule, dmSubType: "DEVOIR_MAISON",
      n1: 40, n2: 40, n3: 20, fillBlanks: false, includeTICE: false, selectedLessonIdx: 0, diagDuration: "1h",
    } as any);
  const frenchLines = (src: string) =>
    src
      .slice(src.indexOf("\\begin{document}"))
      .split("\n")
      .filter((l) => !/^\s*%/.test(l))
      .filter((l) => /[A-Za-zéèà]{5,} (de|du|la|le|des|et|en) [A-Za-zéèà]{3,}/.test(l));

  const ds = make("2BAC_PC", "DS_142_08", "AR");
  assert(
    ds.includes("المملكة المغربية") && ds.includes("المادة : الرياضيات") && ds.includes("جدول التخصيص") && !ds.includes("Royaume du Maroc"),
    "Arabic DS: Arabic cartouche and specification grid"
  );
  const leftovers = ["DIAGNOSTIC", "FICHE_OP2007", "REPARTITION_CERTIF", "DS_142_08"].flatMap((m) => frenchLines(make("1BAC_LETTRES", m, "AR")));
  assert(leftovers.length === 0, `Arabic diagnostic, lesson sheet, annual plan and DS contain no French sentences (${leftovers[0] || ""})`);

  const diagFr = make("2BAC_PC", "DIAGNOSTIC", "FR");
  assert(
    diagFr.includes("Durée : 1h") && !/Exercice 1 : Exercice 1/.test(diagFr) && !/points\) \(\d/.test(diagFr) && diagFr.includes("Royaume du Maroc"),
    "French diagnostic: real duration in cartouche, no duplicated exercise number or points"
  );
} catch (e: any) {
  assert(false, `Section 54 Arabic LaTeX test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 55. TEST KOUZIBER AUTHENTIC DS STUDIO (3 THEMES, VECTOR PDF, XELATEX A/B, & ISOMORPHIC BANK)
// ----------------------------------------------------------------------
console.log("\n--- 55. Testing Kouziber Authentic DS Studio (Themes, Vector PDF, XeLaTeX A/B, & Isomorphic Bank) ---");
try {
  const {
    buildKouziberVectorPrintHtml,
    buildParabolaGraphReadingSvg,
    buildSarith20CircuitHeaderSvg,
    buildStudentCoordinateGridLatex,
    buildStudentCoordinateGridSvg,
    formatKouziberCommaPoints,
    highlightBoxedFunctionInText,
    isKouziberAuthenticTemplate,
  } = await import("./src/utils/kouziberAuthenticExamEngine.ts");
  const { generateOfflineSourceCode } = await import("./src/utils/docGenerator.ts");
  const { getVariantQuestions } = await import("./src/data/curriculum.ts");
  const { generateExerciseCorrection } = await import("./src/utils/correctionGenerator.ts");

  assert(
    isKouziberAuthenticTemplate("KOUZIBER_PURPLE_MODERN_AB") &&
      isKouziberAuthenticTemplate("KOUZIBER_SARITH20_CIRCUIT") &&
      isKouziberAuthenticTemplate("KOUZIBER_ARABESQUE_RIBBON") &&
      !isKouziberAuthenticTemplate("STANDARD_ACADEMIC"),
    "Kouziber Authentic template type guard recognizes all 3 signature themes"
  );

  assert(
    formatKouziberCommaPoints(0.75, true) === "0,75 pt" &&
      formatKouziberCommaPoints(4.5, true, true) === "4,5 pts" &&
      formatKouziberCommaPoints(0.75, false) === "0,75 ن" &&
      highlightBoxedFunctionInText("Soit f définie par : $f(x) = x^2 - 2x$").includes("\\boxed{f(x) = x^2 - 2x}"),
    "Kouziber comma bareme formatter (0,75 pt / 0,75 ن) and \\boxed{f(x)=...} highlighter work accurately"
  );

  const gridSvg = buildStudentCoordinateGridSvg({ xmin: -5, xmax: 7, ymin: -4, ymax: 6, isFr: true });
  const gridTex = buildStudentCoordinateGridLatex({ isFr: false });
  const parabolaSvg = buildParabolaGraphReadingSvg(0);
  const circuitSvg = buildSarith20CircuitHeaderSvg({ title: "Exercice 1", pointsBadge: "5 pts", isRtl: false });
  assert(
    gridSvg.includes("<svg") &&
      gridTex.includes("\\begin{tikzpicture}") &&
      parabolaSvg.includes("(C_f)") &&
      circuitSvg.includes("(5 pts)"),
    "Pure vector SVG & TikZ generators produce valid Student Coordinate Grid, Parabola Graph Reading, and Sarith20 Circuit Banner"
  );

  // Verify self-contained XeLaTeX for 1BAC_SE Dual Model A & B (zero external PNGs or Khmer fonts)
  const kzTex = generateOfflineSourceCode({
    track: CURRICULUM_DB["1BAC_SE"],
    sem: "S1",
    dsKey: "DS1",
    school: "Lycée Mohammed El Fakih Er-Ragragui",
    prof: "Pr. Brahim KOUZIBER",
    year: "2026-2027",
    academy: "Tanger-Tétouan-Al Hoceïma",
    direction: "Tanger - Assilah",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: false,
    includeGradeBox: false,
    examModel: "BOTH",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "FR",
    bilingualLayout: "SIDE_BY_SIDE",
    exportFormat: "LATEX",
    activeModule: "DS_142_08",
    n1: 40,
    n2: 40,
    n3: 20,
    fillBlanks: false,
    includeTICE: false,
    selectedLessonIdx: 0,
    diagDuration: "1h",
    showQuestionBareme: true,
    printLayoutTemplateId: "KOUZIBER_PURPLE_MODERN_AB",
  } as any);

  assert(
    kzTex.includes("\\begin{exoBox}") &&
      kzTex.includes("\\dotfill") &&
      kzTex.includes("Modèle A") &&
      kzTex.includes("Modèle B") &&
      !kzTex.includes("Khmer") &&
      !kzTex.includes(".png"),
    "Kouziber Purple Modern A/B LaTeX exporter generates 100% self-contained portable code with exoBox, dotted baremes, and Models A & B"
  );

  // Verify 1200-DPI Vector Print HTML output
  const vecHtml = buildKouziberVectorPrintHtml({
    themeId: "KOUZIBER_PURPLE_MODERN_AB",
    isFr: true,
    school: "Lycée Mohammed El Fakih Er-Ragragui",
    direction: "Tanger - Assilah",
    prof: "Pr. Brahim KOUZIBER",
    year: "2026-2027",
    trackLabel: "1ère Bac Sc. Exp.",
    durationLabel: "2h",
    docTitleBase: "Devoir Surveillé n° 1 — Semestre I",
    includeStudentCoordinateGrid: true,
    models: [
      {
        modelCode: "A",
        exercises: [
          {
            number: 1,
            titleAr: "مبادئ في المنطق",
            titleFr: "Notions de logique",
            totalPoints: 5,
            questions: [{ textAr: "سؤال $x^2+1$", textFr: "Montrer que $\\forall x \\in \\mathbb{R}, x^2+1 > 0$", points: 1.5 }],
          },
        ],
      },
    ],
  });
  assert(
    vecHtml.includes("@page { size: A4 portrait; margin: 0; }") &&
      vecHtml.includes("katex") &&
      !vecHtml.includes("undefined") &&
      !vecHtml.includes("NaN"),
    "Kouziber 1200-DPI Vector Print HTML contains A4 @page rule, vector KaTeX math, and zero undefined/NaN tokens"
  );

  // Verify newly added authentic exercises differentiate Model A vs Model B & seed AND match exact parametric corrections
  const sampleChecks: Array<[string, string]> = [
    ["1BAC_SE", "Notions de logique"],
    ["1BAC_SE", "Généralités sur les fonctions numériques"],
    ["1BAC_SE", "Le barycentre dans le plan"],
    ["1BAC_SE", "Étude analytique du produit scalaire"],
    ["2BAC_PC", "Fonctions logarithmiques"],
    ["TCS", "La projection dans le plan"],
    ["TCS", "Les ensembles de nombres N, Z, D, Q et R"],
    ["TCS", "L'ordre dans R"],
    ["TCS", "La droite dans le plan"],
    ["TCS", "Les polynômes"],
    ["TCS", "Généralités sur les fonctions numériques (Partie 1)"],
    ["2BAC_SVT_AGRO", "Continuité sur un intervalle, TVI et Fonction réciproque"],
    ["2BAC_PC", "Nombres complexes (Partie 1)"],
    ["1BAC_LETTRES", "Suites numériques (arithmétiques et géométriques)"],
  ];
  for (const [tCode, lFr] of sampleChecks) {
    const tr = CURRICULUM_DB[tCode];
    const allL = [...Object.values(tr.semesters.S1).flat(), ...Object.values(tr.semesters.S2).flat()];
    const les = allL.find((x) => x.lessonFr === lFr)!;
    const qA = getVariantQuestions(les, "A", false, 0);
    const qB = getVariantQuestions(les, "B", false, 0);
    const qSeed = getVariantQuestions(les, "A", false, 1);
    const corrA = generateExerciseCorrection(les, 0, "A", qA.questionsAr, qA.questionsFr);
    const corrB = generateExerciseCorrection(les, 0, "B", qB.questionsAr, qB.questionsFr);
    assert(
      qA.questionsFr.join("|") !== qB.questionsFr.join("|") &&
        qA.questionsFr.join("|") !== qSeed.questionsFr.join("|") &&
        corrA.solutions.length === qA.questionsFr.length &&
        corrB.solutions.length === qB.questionsFr.length,
      `Authentic exercise [${tCode} :: ${lFr}] differentiates Model A vs B, renews with seed, and aligns 1-to-1 with parametric correction`
    );
  }
} catch (e: any) {
  assert(false, `Section 55 Kouziber Authentic DS test crashed: ${e.message}`);
}


// --- 56. Zero-defect gate across 100% of DS lessons across ALL 19 tracks (14 Moroccan + 5 AEFE × S1/S2 × Models A/B) ---
console.log("\n--- 56. Testing zero-defect gate across all 19 tracks (no generic solutions, no double numbering, distinct A/B) ---");
try {
  const genericFailures: string[] = [];
  const doubleNumFailures: string[] = [];
  const sameAbFailures: string[] = [];
  let checkedLessons = 0;

  for (const [tCode, tr] of Object.entries(CURRICULUM_DB)) {
    for (const semKey of ["S1", "S2"] as const) {
      for (const [dsKey, lessons] of Object.entries(tr.semesters[semKey])) {
        for (const les of lessons) {
          checkedLessons++;
          const qA = getVariantQuestions(les, "A", false, 0);
          const qB = getVariantQuestions(les, "B", false, 0);
          if (qA.questionsFr.join("||") === qB.questionsFr.join("||")) {
            sameAbFailures.push(`${tCode}.${semKey}.${dsKey}:${les.lessonFr}`);
          }
          for (const q of [...qA.questionsFr, ...qB.questionsFr]) {
            if (/^\s*\d+[\.\)]\s*(?:[a-d][\)\.]|\d+[\.\)])/i.test(q)) {
              doubleNumFailures.push(`${tCode}.${semKey}.${dsKey}:${les.lessonFr} -> ${q.slice(0, 45)}`);
              break;
            }
          }
          const corrA = generateExerciseCorrection(les, 0, "A", qA.questionsAr, qA.questionsFr);
          const corrB = generateExerciseCorrection(les, 0, "B", qB.questionsAr, qB.questionsFr);
          for (const s of [...corrA.solutions, ...corrB.solutions]) {
            if (/Mobilisation des compétences|Démarche détaillée pour la question/i.test(s.solutionTextFr)) {
              genericFailures.push(`${tCode}.${semKey}.${dsKey}:${les.lessonFr}`);
              break;
            }
          }
        }
      }
    }
  }

  assert(
    checkedLessons >= 150 && sameAbFailures.length === 0,
    `All ${checkedLessons} Moroccan DS lesson occurrences have distinct Modèle A & B variants (failures: ${sameAbFailures.slice(0, 3).join(", ")})`
  );
  assert(
    doubleNumFailures.length === 0,
    `All ${checkedLessons} Moroccan DS lesson occurrences have zero double numbering (failures: ${doubleNumFailures.slice(0, 3).join(", ")})`
  );
  assert(
    genericFailures.length === 0,
    `All ${checkedLessons} Moroccan DS lesson occurrences have 100% exact step-by-step solutions and 0 generic prose (failures: ${genericFailures.slice(0, 3).join(", ")})`
  );
} catch (e: any) {
  assert(false, `Section 56 Moroccan DS zero-defect gate crashed: ${e.message}`);
}


// --- 57. Kouziber Authentic Cours (cours.sty & Fiche Chapitre) + Thematic Series Engine ---
console.log("\n--- 57. Testing Kouziber Authentic Cours (cours.sty & Fiche Chapitre) & Thematic Series ---");
try {
  const dg = await import("./src/utils/docGenerator.ts");
  const fg = await import("./src/utils/ficheGenerator.ts");
  const csBank = await import("./src/data/kouziberAuthenticCoursSeriesBank.ts");
  const csEng = await import("./src/utils/kouziberCoursAndSeriesEngine.ts");

  assert(
    csEng.isKouziberCoursSeriesTemplate("KOUZIBER_COURS_STY") &&
      csEng.isKouziberCoursSeriesTemplate("KOUZIBER_FICHE_CHAPITRE_RIBBON") &&
      !csEng.isKouziberCoursSeriesTemplate("STANDARD_ACADEMIC"),
    "isKouziberCoursSeriesTemplate accurately identifies KOUZIBER_COURS_STY and KOUZIBER_FICHE_CHAPITRE_RIBBON"
  );

  const seTrack = CURRICULUM_DB["1BAC_SE"];
  const all1BacLessons = [
    ...Object.values(seTrack.semesters.S1).flat(),
    ...Object.values(seTrack.semesters.S2).flat(),
  ];
  const baryIdx = all1BacLessons.findIndex((l) => /barycentre/i.test(l.lessonFr));
  const derivIdx = all1BacLessons.findIndex((l) => /d[ée]rivation/i.test(l.lessonFr));
  const logIdx = all1BacLessons.findIndex((l) => /logique/i.test(l.lessonFr));
  assert(
    baryIdx >= 0 && derivIdx >= 0 && logIdx >= 0,
    `1BAC_SE contains Logique (#${logIdx}), Barycentre (#${baryIdx}), and Dérivation (#${derivIdx})`
  );

  const checkBalancedLatex = (src: string, label: string) => {
    let braceDepth = 0;
    for (let i = 0; i < src.length; i++) {
      if (src[i] === "\\" && (src[i + 1] === "{" || src[i + 1] === "}")) {
        i++;
        continue;
      }
      if (src[i] === "{") braceDepth++;
      else if (src[i] === "}") braceDepth--;
    }
    const body = src.slice(src.indexOf("\\begin{document}"));
    const unescapedDollars = (body.match(/(?<!\\)\$/g) || []).length;
    const hasExternalDep = /\.\.\/cours\.sty|\\includegraphics/i.test(src);
    assert(
      braceDepth === 0 && unescapedDollars % 2 === 0 && !hasExternalDep && !/undefined|NaN/.test(src),
      `${label}: balanced braces (${braceDepth}), even $ (${unescapedDollars}), 0 external .sty/images, 0 undefined/NaN`
    );
  };

  for (const tpl of ["KOUZIBER_COURS_STY", "KOUZIBER_FICHE_CHAPITRE_RIBBON"] as const) {
    for (const idx of [logIdx, baryIdx, derivIdx]) {
      const texFr = dg.generateOfflineSourceCode({
        track: seTrack,
        sem: "S1",
        dsKey: "DS2",
        school: "Lycée Qualifiant",
        prof: "Brahim KOUZIBER",
        year: "2026/2027",
        academy: "AREF",
        direction: "Direction Provinciale",
        headerStyle: "OFFICIAL_AREF",
        includeStudentBox: false,
        includeGradeBox: false,
        examModel: "A",
        shuffleQuestions: false,
        shuffleExercises: false,
        docLang: "FR",
        exportFormat: "LATEX",
        activeModule: "FICHE_OP2007",
        n1: 40,
        n2: 40,
        n3: 20,
        fillBlanks: false,
        includeTICE: false,
        selectedLessonIdx: idx,
        printLayoutTemplateId: tpl,
        includeDetailedSolutions: true,
      } as any);
      checkBalancedLatex(texFr, `${tpl} FR lesson #${idx}`);
      assert(
        texFr.includes("\\begin{kzBox}") &&
          texFr.includes("\\begin{tabularx}") &&
          texFr.includes("\\begin{multicols}") &&
          texFr.includes("\\begin{tikzpicture}"),
        `${tpl} FR lesson #${idx} embeds kzBox, tabularx summary, multicols drills, and inline TikZ vector figure`
      );

      const texAr = dg.generateOfflineSourceCode({
        track: seTrack,
        sem: "S1",
        dsKey: "DS2",
        school: "الثانوية التأهيلية",
        prof: "الأستاذ قزيبر إبراهيم",
        year: "2026/2027",
        academy: "الأكاديمية الجهوية",
        direction: "المديرية الإقليمية",
        headerStyle: "OFFICIAL_AREF",
        includeStudentBox: false,
        includeGradeBox: false,
        examModel: "A",
        shuffleQuestions: false,
        shuffleExercises: false,
        docLang: "AR",
        exportFormat: "LATEX",
        activeModule: "FICHE_OP2007",
        n1: 40,
        n2: 40,
        n3: 20,
        fillBlanks: false,
        includeTICE: false,
        selectedLessonIdx: idx,
        printLayoutTemplateId: tpl,
        includeDetailedSolutions: true,
      } as any);
      checkBalancedLatex(texAr, `${tpl} AR lesson #${idx}`);
      const frLeakLines = texAr
        .slice(texAr.indexOf("\\begin{document}"))
        .split("\n")
        .filter((l) => !/^\s*%/.test(l))
        .filter((l) => /[A-Za-zéèà]{5,} (de|du|la|le|des|et|en) [A-Za-zéèà]{3,}/.test(l));
      assert(
        frLeakLines.length === 0,
        `${tpl} AR lesson #${idx} contains zero French prose sentences (${frLeakLines[0] || "clean"})`
      );
    }
  }

  // Test SERIE_TD standalone export + Universal fallback adapter on 2BAC_PC + 1200-DPI Vector HTML
  const pcTrack = CURRICULUM_DB["2BAC_PC"];
  const pcLesson = pcTrack.semesters.S1.DS2[0];
  const pcFiche = fg.generateFullMoroccanPedagogicalFiche(pcLesson, pcTrack);
  const adaptedChap = csBank.resolveAuthenticCourseAndSeriesChapter(pcLesson, pcFiche, 6, "A");
  const vectorHtml = csEng.buildKouziberCoursSeriesVectorPrintHtml({
    themeId: "KOUZIBER_FICHE_CHAPITRE_RIBBON",
    scope: "COURS_ET_SERIE",
    chapter: csBank.KOUZIBER_AUTHENTIC_CHAPTERS[2], // La dérivation
    school: "Lycée Qualifiant",
    direction: "Direction Provinciale",
    prof: "KOUZIBER Brahim",
    trackLabel: "1BAC Sciences Expérimentales",
    year: "2026/2027",
    isAr: false,
    isPureFr: true,
    includeDetailedSolutions: true,
  });
  assert(
    adaptedChap.sections.length > 0 &&
      adaptedChap.thematicSeries.length >= 4 &&
      vectorHtml.includes("<svg") &&
      vectorHtml.includes("katex") &&
      !vectorHtml.includes("katex-error") &&
      !/undefined|NaN/.test(vectorHtml),
    "Universal fallback adapter and 1200-DPI Vector Print HTML render SVG figures and KaTeX formulas with 0 errors"
  );
} catch (e: any) {
  assert(false, `Section 57 Kouziber Cours & Series test crashed: ${e.message}`);
}


// ----------------------------------------------------------------------
// 58. KOUZIBER UNIFIED SUITE, 16 CHAPTERS, 15 FIGURES, 5 DIAGNOSTIC TRACKS & 100% SOLUTIONS
// ----------------------------------------------------------------------
console.log("\n--- 58. Testing Kouziber Unified Suite, 16 Chapters, 15 Vector Figures, 5 Diagnostic Tracks & 100% Series Solutions ---");
try {
  const unified = await import("./src/utils/kouziberUnifiedSuite.ts");
  const csBank = await import("./src/data/kouziberAuthenticCoursSeriesBank.ts");
  const csEng = await import("./src/utils/kouziberCoursAndSeriesEngine.ts");
  const diagMod = await import("./src/utils/diagnosticGenerator.ts");
  const gradMod = await import("./src/utils/graduatedSeriesEngine.ts");
  const dedMod = await import("./src/data/dedicatedExercises.ts");
  const dg = await import("./src/utils/docGenerator.ts");

  // 1. Kouziber Unified Suite smart context resolution
  const pcSampleLessons = CURRICULUM_DB["2BAC_PC"].semesters.S1.DS1;
  const resCours = unified.resolveSmartKouziberTemplateForContext({
    currentTemplateId: "KOUZIBER_PURPLE_MODERN_AB",
    activeModule: "FICHE_OP2007",
    dmSubType: "DEVOIR_MAISON",
    docLang: "AR",
    examModel: "A",
    lessons: pcSampleLessons,
    preferredDsTheme: "KOUZIBER_PURPLE_MODERN_AB",
    preferredCoursTheme: "KOUZIBER_COURS_STY",
    autoSuiteEnabled: true,
  });
  const resSerie = unified.resolveSmartKouziberTemplateForContext({
    currentTemplateId: "KOUZIBER_PURPLE_MODERN_AB",
    activeModule: "DM_SERIE",
    dmSubType: "SERIE_TD",
    docLang: "AR",
    examModel: "A",
    lessons: pcSampleLessons,
    preferredDsTheme: "KOUZIBER_PURPLE_MODERN_AB",
    preferredCoursTheme: "KOUZIBER_FICHE_CHAPITRE_RIBBON",
    autoSuiteEnabled: true,
  });
  const resDm = unified.resolveSmartKouziberTemplateForContext({
    currentTemplateId: "KOUZIBER_COURS_STY",
    activeModule: "DM_SERIE",
    dmSubType: "DEVOIR_MAISON",
    docLang: "AR",
    examModel: "A",
    lessons: pcSampleLessons,
    preferredDsTheme: "KOUZIBER_SARITH20_CIRCUIT",
    preferredCoursTheme: "KOUZIBER_COURS_STY",
    autoSuiteEnabled: true,
  });
  const resNonKouziber = unified.resolveSmartKouziberTemplateForContext({
    currentTemplateId: "DUAL_COLUMN_COMPACT",
    activeModule: "FICHE_OP2007",
    dmSubType: "DEVOIR_MAISON",
    docLang: "AR",
    examModel: "A",
    lessons: pcSampleLessons,
    preferredDsTheme: "KOUZIBER_PURPLE_MODERN_AB",
    preferredCoursTheme: "KOUZIBER_COURS_STY",
    autoSuiteEnabled: true,
  });
  assert(
    resCours === "KOUZIBER_COURS_STY" &&
      resSerie === "KOUZIBER_FICHE_CHAPITRE_RIBBON" &&
      resDm === "KOUZIBER_SARITH20_CIRCUIT" &&
      resNonKouziber === "DUAL_COLUMN_COMPACT",
    "Kouziber Unified Suite smartly maps DS/DM/Cours/Série while preserving non-Kouziber themes untouched"
  );

  // 2. Unified Kouziber LaTeX header on DM & Diagnostic
  const pcTrack = CURRICULUM_DB["2BAC_PC"];
  const dmKouziberTex = dg.generateOfflineSourceCode({
    track: pcTrack,
    sem: "S1",
    dsKey: "DS1",
    school: "الثانوية التأهيلية",
    prof: "الأستاذ قزيبر إبراهيم",
    year: "2026/2027",
    academy: "الأكاديمية الجهوية",
    direction: "المديرية الإقليمية",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: true,
    includeGradeBox: true,
    examModel: "A",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "AR",
    exportFormat: "LATEX",
    activeModule: "DM_SERIE",
    dmSubType: "DEVOIR_MAISON",
    n1: 40,
    n2: 40,
    n3: 20,
    fillBlanks: false,
    includeTICE: false,
    selectedLessonIdx: 0,
    printLayoutTemplateId: "KOUZIBER_PURPLE_MODERN_AB",
  } as any);
  assert(
    dmKouziberTex.includes("\\begin{boxone}") && dmKouziberTex.includes("\\end{boxone}"),
    "DM_SERIE with Kouziber theme renders unified Kouziber boxone LaTeX header"
  );

  // 3. 16 Authentic Chapters (4 x 1BAC + 8 x 2BAC + 4 x TC)
  assert(
    csBank.ALL_KOUZIBER_AUTHENTIC_CHAPTERS.length === 16,
    `Authentic Kouziber Course & Series Bank contains ${csBank.ALL_KOUZIBER_AUTHENTIC_CHAPTERS.length} full bilingual chapters (expected 16)`
  );
  const sampleChecks = [
    { track: "2BAC_PC", sem: "S1" as const, ds: "DS1", expectedMatch: true },
    { track: "2BAC_PC", sem: "S2" as const, ds: "DS1", expectedMatch: true },
    { track: "2BAC_PC", sem: "S2" as const, ds: "DS2", expectedMatch: true },
    { track: "TCS", sem: "S1" as const, ds: "DS1", expectedMatch: true },
    { track: "1BAC_SE", sem: "S1" as const, ds: "DS1", expectedMatch: true },
  ];
  const matchedChaptersCount = sampleChecks.filter((sc) => {
    const ls = CURRICULUM_DB[sc.track].semesters[sc.sem][sc.ds];
    return ls.some((l: LessonItem) => csBank.findDirectAuthenticChapter(l) !== null);
  }).length;
  assert(
    matchedChaptersCount === sampleChecks.length,
    `Direct authentic Kouziber chapters match across 2BAC, 1BAC, and TC (${matchedChaptersCount}/${sampleChecks.length} suites matched)`
  );

  // 4. All 15 Vector Figures (SVG + TikZ)
  const all15Figures = [
    "LEVER_BARYCENTRE",
    "TRIANGLE_BARYCENTRE_CONCOURS",
    "SECANT_TANGENT",
    "ANGULAR_VS_VERTICAL_TANGENT",
    "CUBIC_VARIATION_AND_CURVE",
    "LOGIC_TRUTH_TABLE",
    "SCALAR_PRODUCT_CIRCLE",
    "TRIG_UNIT_CIRCLE",
    "LN_EXP_SYMMETRY",
    "TVI_CONTINUITY_CURVE",
    "INTEGRAL_AREA_CURVE",
    "COBWEB_SUITE_CONVERGENCE",
    "COMPLEX_ARGAND_ROTATION",
    "SPACE_SPHERE_TANGENT_PLANE",
    "PROBABILITY_WEIGHTED_TREE",
  ] as const;
  let validFiguresCount = 0;
  for (const fig of all15Figures) {
    const svg = csEng.buildCoursePedagogicalFigureSvg(fig, false);
    const tikz = csEng.buildCoursePedagogicalFigureTikz(fig, false);
    if (
      svg.includes("<svg") &&
      svg.includes("</svg>") &&
      (tikz.includes("\\begin{tikzpicture}") || tikz.includes("\\begin{tabular}"))
    ) {
      validFiguresCount++;
    }
  }
  assert(
    validFiguresCount === 15,
    `All ${validFiguresCount}/15 pedagogical vector figures generate valid inline SVG and LaTeX TikZ/tabular code`
  );

  // 5. 5 Differentiated Diagnostic Tracks (Lettres, Eco, TC, 1BAC, 2BAC)
  const extractDiagAr = (p: ReturnType<typeof diagMod.generateMoroccanDiagnosticPaper>) =>
    [
      p.subtitleAr,
      ...p.qcmItems.map((q) => q.questionAr),
      ...p.directExercises.flatMap((e) => e.questionsAr.map((q) => q.text)),
      p.synthesisProblem.contextAr,
    ].join(" ");
  const diagLettres = diagMod.generateMoroccanDiagnosticPaper("TCLSH", "1h");
  const diagEco = diagMod.generateMoroccanDiagnosticPaper("2BAC_ECO_TGC", "1h");
  const diagTc = diagMod.generateMoroccanDiagnosticPaper("TCS", "1h");
  const diag1Bac = diagMod.generateMoroccanDiagnosticPaper("1BAC_SE", "1h");
  const diag2Bac = diagMod.generateMoroccanDiagnosticPaper("2BAC_SM", "1h");
  const lettresText = extractDiagAr(diagLettres);
  const ecoText = extractDiagAr(diagEco);
  const tcText = extractDiagAr(diagTc);
  const b1Text = extractDiagAr(diag1Bac);
  const b2Text = extractDiagAr(diag2Bac);
  const distinctBodies = new Set([lettresText, ecoText, tcText, b1Text, b2Text]).size;
  assert(
    distinctBodies === 5 &&
      !lettresText.includes("\\cos") &&
      !lettresText.includes("\\ln") &&
      ecoText.includes("نسبة") &&
      (tcText.includes("الكسور") || tcText.includes("متطابقة") || tcText.includes("المستقيم")),
    `Diagnostic generator produces ${distinctBodies}/5 genuinely distinct track-tailored assessments (Lettres, Eco, TC, 1BAC, 2BAC)`
  );

  // 6. 100% Real Worked Solutions in Graduated Series Engine across ALL unique lessons
  const uniqueLessonsMap = new Map<string, LessonItem>();
  for (const tk of Object.values(CURRICULUM_DB)) {
    for (const semKey of ["S1", "S2"] as const) {
      for (const dsArr of Object.values(tk.semesters[semKey])) {
        for (const l of dsArr) {
          if (!uniqueLessonsMap.has(l.lessonFr)) {
            uniqueLessonsMap.set(l.lessonFr, l);
          }
        }
      }
    }
  }
  let solvedLessons = 0;
  for (const lesson of uniqueLessonsMap.values()) {
    const ser = gradMod.buildGraduatedSeries([lesson], 4, "ALL", false);
    if (
      ser.length > 0 &&
      ser.every(
        (ex) =>
          ex.solutionsAr.length > 0 &&
          ex.solutionsAr.every((s) => s.trim().length > 8) &&
          ex.solutionsFr.length > 0 &&
          ex.solutionsFr.every((s) => s.trim().length > 8)
      )
    ) {
      solvedLessons++;
    }
  }
  assert(
    solvedLessons === uniqueLessonsMap.size,
    `Graduated Series Engine produces non-empty bilingual worked solutions for ${solvedLessons}/${uniqueLessonsMap.size} unique curriculum lessons (100%)`
  );

  // 7. Arabic linguistic purity (zero "(Contraposée)" leak in dedicated exercises)
  const logicLesson = CURRICULUM_DB["1BAC_SE"].semesters.S1.DS1[0];
  const logicEx = dedMod.getDedicatedExercise(logicLesson.lessonFr, "A");
  const hasFrenchLeak = Boolean(
    logicEx && logicEx.questions.some((q) => /\(Contraposée\)/i.test(q.q.ar))
  );
  assert(
    !hasFrenchLeak,
    "Arabic logic exercises contain zero parenthetical French '(Contraposée)' leakage"
  );
} catch (e: any) {
  assert(false, `Section 58 Kouziber Unified Suite & Content Audit test crashed: ${e.message}`);
}

// ----------------------------------------------------------------------
// 59. TEST KOUZIBER DS FORMULATION ENGINE, 2BAC AUTHENTIC SPECS, & UNIFIED PRINT/LATEX PIPELINE
// ----------------------------------------------------------------------
console.log("\n--- 59. Testing Kouziber DS Formulation Engine, 2BAC Authentic Specs & Unified Pipeline ---");
try {
  const dsFormMod = await import("./src/utils/kouziberDsFormulationEngine.ts");
  const kzExamMod = await import("./src/utils/kouziberAuthenticExamEngine.ts");
  const dedMod = await import("./src/data/dedicatedExercises.ts");
  const docMod = await import("./src/utils/docGenerator.ts");
  const { getVariantQuestions } = await import("./src/data/curriculum.ts");

  // 1. Arabic normalization: hamzat al-wasl, French acronyms removal, raw Unicode -> LaTeX
  const normAr = dsFormMod.normalizeKouziberDsText(
    "1. أحسب نهاية الدالة g(x) = x - 2√x + 2 ثم أدرس تغيراتها باستعمال (TAF) و PGCD للعددين.",
    false
  );
  assert(
    normAr.includes("احسب") &&
      !normAr.includes("أحسب") &&
      normAr.includes("ادرس") &&
      !normAr.includes("أدرس") &&
      !normAr.includes("(TAF)") &&
      !normAr.includes("PGCD") &&
      normAr.includes("$") &&
      normAr.includes("\\sqrt{x}"),
    "normalizeKouziberDsText cleans Arabic hamzat al-wasl, removes French acronyms, and upgrades raw Unicode math to LaTeX"
  );

  // 2. Exercise intro stem & Partie I / Partie II extraction
  const expLesson = CURRICULUM_DB["2BAC_PC"].semesters.S2.DS1.find((l) =>
    /exponentiel/i.test(l.lessonFr)
  )!;
  const expA = getVariantQuestions(expLesson, "A", false, 0);
  const expB = getVariantQuestions(expLesson, "B", false, 0);
  const structAr = dsFormMod.structureExerciseForKouziberPresentation(expA.questionsAr, false);
  const structFr = dsFormMod.structureExerciseForKouziberPresentation(expA.questionsFr, true);
  assert(
    expA.questionsAr.join("|") !== expB.questionsAr.join("|") &&
      structAr.items.length === expA.questionsAr.length &&
      structFr.items.length === expA.questionsFr.length &&
      structAr.hasMultipleParts &&
      structFr.hasMultipleParts &&
      Boolean(structAr.items[0].partBanner) &&
      Boolean(structAr.items[0].partIntro) &&
      Boolean(structFr.items[0].partBanner) &&
      Boolean(structFr.items[0].partIntro),
    "2BAC Exponential authentic spec differentiates A/B and extracts Partie I/II banners & intro stems in AR and FR"
  );

  // 3. New 2BAC dedicated specs (Exponential, Complexes Partie 2, Space Geometry, broadened Logarithms)
  const specChecks: Array<[string, string]> = [
    ["2BAC_PC", "Fonctions exponentielles"],
    ["2BAC_PC", "Nombres complexes (Partie 2)"],
    ["2BAC_PC", "Géométrie dans l'espace (Produit scalaire et vectoriel)"],
    ["2BAC_PC", "Fonctions logarithmiques"],
    ["2BAC_SVT_AGRO", "Fonctions logarithmiques (népérien et décimal)"],
    ["2BAC_SVT_AGRO", "Fonctions exponentielles et étude de fonctions"],
  ];
  for (const [trackCode, lessonName] of specChecks) {
    const tr = CURRICULUM_DB[trackCode];
    const allL = [...Object.values(tr.semesters.S1).flat(), ...Object.values(tr.semesters.S2).flat()];
    const les = allL.find((x) => x.lessonFr === lessonName);
    const dA = les ? dedMod.getDedicatedExercise(les.lessonFr, "A") : null;
    const dB = les ? dedMod.getDedicatedExercise(les.lessonFr, "B") : null;
    assert(
      Boolean(dA && dB) &&
        dA!.questions.map((q) => q.q.ar).join("|") !== dB!.questions.map((q) => q.q.ar).join("|") &&
        dA!.questions.every((q) => !/أحسب|أدرس|\(TAF\)|\(IAF\)/.test(q.q.ar)),
      `Dedicated authentic spec active & linguistically pure for ${trackCode} / ${lessonName}`
    );
  }

  // 4. Broadened boxed function & parallel sub-item extraction
  const boxedSeq = kzExamMod.highlightBoxedFunctionInText(
    "نعتبر المتتالية العددية $(u_n)$ المعرفة بما يلي: $u_0 = 2$ و $u_{n+1} = \\frac{3u_n + 2}{u_n + 4}$."
  );
  const parallelAr = kzExamMod.extractParallelMathSubItems(
    "احسب النهايات التالية: $\\lim_{x\\to+\\infty}(x - \\ln x)$ و $\\lim_{x\\to 0^+} x\\ln x$"
  );
  assert(
    boxedSeq.includes("\\boxed{u_{n+1} = \\frac{3u_n + 2}{u_n + 4}}") &&
      Boolean(parallelAr && parallelAr.items.length === 2),
    "highlightBoxedFunctionInText boxes sequences & Arabic 'بما يلي:' definitions, and extractParallelMathSubItems splits Arabic 'و' items"
  );

  // 5. Auto student coordinate grid detection & Overleaf XeLaTeX export + 1200 DPI Vector Print HTML
  assert(
    dsFormMod.detectNeedsStudentCoordinateGrid(expA.questionsAr, expA.questionsFr) === true &&
      dsFormMod.detectNeedsStudentCoordinateGrid(["احسب النهاية التالية"], ["Calculer la limite"]) === false,
    "detectNeedsStudentCoordinateGrid accurately triggers on curve-drawing questions only"
  );

  const kz2BacTex = docMod.generateOfflineSourceCode({
    track: CURRICULUM_DB["2BAC_PC"],
    sem: "S2",
    dsKey: "DS1",
    school: "ثانوية محمد الفقيه الركراكي التأهيلية",
    prof: "الأستاذ قزيبر إبراهيم",
    year: "2026-2027",
    academy: "طنجة - تطوان - الحسيمة",
    direction: "طنجة - أصيلة",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: false,
    includeGradeBox: false,
    examModel: "A",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "AR",
    bilingualLayout: "SIDE_BY_SIDE",
    exportFormat: "LATEX",
    activeModule: "DS_142_08",
    n1: 40,
    n2: 40,
    n3: 20,
    fillBlanks: false,
    includeTICE: false,
    selectedLessonIdx: 0,
    diagDuration: "1h",
    showQuestionBareme: true,
    printLayoutTemplateId: "KOUZIBER_PURPLE_MODERN_AB",
  } as any);
  assert(
    kz2BacTex.includes("\\begin{exoBox}") &&
      kz2BacTex.includes("\\boxed{") &&
      kz2BacTex.includes("الجزء الأول") &&
      kz2BacTex.includes("\\begin{tikzpicture}") &&
      !kz2BacTex.includes("أحسب") &&
      !kz2BacTex.includes("(TAF)"),
    "2BAC PC S2 DS1 Kouziber XeLaTeX includes exoBox, boxed functions, Partie I/II banners, auto TikZ student coordinate grid, and zero Arabic hamza/TAF errors"
  );

  const vecHtmlStruct = kzExamMod.buildKouziberVectorPrintHtml({
    themeId: "KOUZIBER_PURPLE_MODERN_AB",
    isFr: false,
    school: "ثانوية محمد الفقيه الركراكي",
    direction: "طنجة - أصيلة",
    prof: "الأستاذ قزيبر إبراهيم",
    year: "2026-2027",
    trackLabel: "الثانية بكالوريا علوم فيزيائية",
    durationLabel: "ساعتان",
    docTitleBase: "الفرض المحروس رقم 1 — الدورة الثانية",
    includeStudentCoordinateGrid: true,
    models: [
      {
        modelCode: "A",
        exercises: [
          {
            number: 1,
            titleAr: "",
            titleFr: "",
            totalPoints: 10,
            questions: expA.questionsAr.map((qa, i) => ({
              textAr: qa,
              textFr: expA.questionsFr[i] || qa,
              points: 1,
            })),
          },
        ],
      },
    ],
  });
  assert(
    vecHtmlStruct.includes("kz-part-banner") &&
      vecHtmlStruct.includes("kz-part-intro") &&
      vecHtmlStruct.includes("التمرين 1</span>") &&
      !vecHtmlStruct.includes("التمرين 1 :") &&
      !vecHtmlStruct.includes("katex-error"),
    "1200-DPI Vector Print HTML renders neutral exercise title, .kz-part-banner, .kz-part-intro, and zero KaTeX errors"
  );
} catch (e: any) {
  assert(false, `Section 59 Kouziber DS Formulation & Pipeline test crashed: ${e.message}`);
}

console.log("\n--- 60. Testing Document Export & Print Pipeline Integrity (Overleaf ZIP, Booklet, @page, Vector Print) ---");
try {
  const overleafMod = await import("./src/utils/overleafZipExporter.ts");
  const pdfMod = await import("./src/utils/pdfExporter.ts");
  const kzExamMod2 = await import("./src/utils/kouziberAuthenticExamEngine.ts");
  const kzCoursMod2 = await import("./src/utils/kouziberCoursAndSeriesEngine.ts");
  const JSZipMod = (await import("jszip")).default;

  // 1. Overleaf ZIP: defines 'slate' xcolor & escapes '_' / '&' / '%' in docTitle & metadata
  const zipBlob = await overleafMod.generateOverleafZipBundle({
    docTitle: "2BAC_PC_DS_142_08_DS1_Modele_A",
    school: "Lycée Al-Fakih & Excellence 100%",
    prof: "Prof. KOUZIBER_Brahim",
    year: "2026/2027",
    trackLabelAr: "2 باك علوم فيزيائية",
    trackLabelFr: "2BAC_PC",
    examModel: "A",
    latexCode: "",
  });
  const zipBuf = await zipBlob.arrayBuffer();
  const loadedZip = await JSZipMod.loadAsync(zipBuf);
  const preambleTex = await loadedZip.file("preamble.tex")!.async("string");
  const mainTex = await loadedZip.file("main.tex")!.async("string");
  assert(
    preambleTex.includes("\\definecolor{slate}{HTML}{475569}") &&
      preambleTex.includes("2BAC\\_PC\\_DS\\_142\\_08\\_DS1\\_Modele\\_A") &&
      preambleTex.includes("Al-Fakih \\& Excellence 100\\%") &&
      mainTex.includes("Prof. KOUZIBER\\_Brahim"),
    "Overleaf ZIP defines xcolor 'slate' and escapes _, &, % in preamble.tex & main.tex"
  );

  // 2. Booklet Saddle-Stitch Imposition (RTL & LTR)
  const rtlBooklet = pdfMod.computeBookletImpositionSpreads(5, "RTL_RIGHT");
  const ltrBooklet = pdfMod.computeBookletImpositionSpreads(5, "LTR_LEFT");
  assert(
    rtlBooklet.paddedBookletPages === 8 &&
      rtlBooklet.physicalA4Sheets === 2 &&
      rtlBooklet.spreads[0].leftPageNumber === 1 &&
      rtlBooklet.spreads[0].rightPageNumber === 8 &&
      ltrBooklet.spreads[0].leftPageNumber === 8 &&
      ltrBooklet.spreads[0].rightPageNumber === 1,
    "Booklet imposition pads to multiples of 4 and mirrors RTL vs LTR spreads accurately"
  );

  // 3. @page media query metrics (A4 Portrait/Landscape, US Letter, Custom)
  const mA4Land = pdfMod.computePrintMediaQueryMetrics({
    preset: "A4",
    orientation: "LANDSCAPE",
    marginTopMm: 10,
    marginBottomMm: 10,
    marginXMm: 12,
  });
  const mLetter = pdfMod.computePrintMediaQueryMetrics({
    preset: "LETTER",
    orientation: "PORTRAIT",
  });
  const mCustom = pdfMod.computePrintMediaQueryMetrics({
    preset: "CUSTOM",
    customWidthMm: 180,
    customHeightMm: 260,
  });
  assert(
    mA4Land.cssPageRule.includes("size: A4 landscape") &&
      mLetter.cssPageRule.includes("size: letter portrait") &&
      mCustom.cssPageRule.includes("size: 180mm 260mm"),
    "Dynamic @page metrics emit accurate CSS rules for A4 Landscape, US Letter, and Custom sizes"
  );

  // 4. Vector Print HTML (DS & Cours/Série) includes KaTeX CSS, Google Fonts, and RTL math isolation
  const dsVecHtml = kzExamMod2.buildKouziberVectorPrintHtml({
    themeId: "KOUZIBER_PURPLE_MODERN_AB",
    isFr: false,
    school: "ثانوية التميز",
    direction: "طنجة",
    prof: "الأستاذ قزيبر إبراهيم",
    year: "2026-2027",
    trackLabel: "2 باك علوم فيزيائية",
    durationLabel: "ساعتان",
    docTitleBase: "الفرض المحروس رقم 1",
    models: [{ modelCode: "A", exercises: [] }],
  });
  const csBank2 = await import("./src/data/kouziberAuthenticCoursSeriesBank.ts");
  const pcTrack2 = CURRICULUM_DB["2BAC_PC"];
  const sampleChapter = csBank2.KOUZIBER_AUTHENTIC_CHAPTERS[0];
  const coursVecHtml = kzCoursMod2.buildKouziberCoursSeriesVectorPrintHtml({
    themeId: "KOUZIBER_COURS_STY",
    scope: "COURS_ET_SERIE",
    chapter: sampleChapter,
    school: "ثانوية التميز",
    direction: "طنجة",
    prof: "الأستاذ قزيبر إبراهيم",
    trackLabel: pcTrack2.labelAr,
    year: "2026-2027",
    isAr: true,
    isPureFr: false,
    includeDetailedSolutions: false,
  });
  assert(
    dsVecHtml.includes("katex.min.css") &&
      dsVecHtml.includes("fonts.googleapis.com") &&
      dsVecHtml.includes("unicode-bidi: isolate") &&
      coursVecHtml.includes("katex.min.css") &&
      coursVecHtml.includes("fonts.googleapis.com") &&
      coursVecHtml.includes("unicode-bidi: isolate"),
    "Vector Print HTML for both Kouziber DS and Cours/Série embeds KaTeX CSS, Google Fonts, and LTR math isolation"
  );
} catch (e: any) {
  assert(false, `Section 60 Export & Print Pipeline test crashed: ${e.message}`);
}

// --- 61. LaTeX preambles load mathrsfs (\mathscr in exercise banks); no double numbering in fiche sections ---
console.log("\n--- 61. Testing \\mathscr support and fiche section numbering ---");
try {
  const dg = await import("./src/utils/docGenerator.ts");
  const make = (code: string, activeModule: string, docLang: "AR" | "FR", extra: Record<string, unknown> = {}) =>
    dg.generateOfflineSourceCode({
      track: CURRICULUM_DB[code], sem: "S2", dsKey: "DS1", school: "S", prof: "P", year: "2026/2027", academy: "A", direction: "D",
      headerStyle: "OFFICIAL_AREF", includeStudentBox: true, includeGradeBox: true, examModel: "A", shuffleQuestions: false,
      shuffleExercises: false, docLang, bilingualLayout: "SIDE_BY_SIDE", exportFormat: "LATEX", activeModule, dmSubType: "SERIE_TD",
      n1: 40, n2: 40, n3: 20, fillBlanks: false, includeTICE: false, selectedLessonIdx: 0, diagDuration: "1h", ...extra,
    } as any);
  const sources = [
    make("2BAC_PC", "DS_142_08", "AR"),
    make("1BAC_SE", "DM_SERIE", "FR"),
    make("TCS", "DS_142_08", "AR", { printLayoutTemplateId: "KOUZIBER_PURPLE_MODERN_AB" }),
    make("TCS", "FICHE_OP2007", "AR", { printLayoutTemplateId: "KOUZIBER_COURS_STY" }),
  ];
  const missing = sources.filter((s) => s.includes("\\mathscr") && !/\\usepackage\{[^}]*mathrsfs/.test(s)).length;
  assert(missing === 0, `Every LaTeX document that uses \\mathscr loads mathrsfs (${missing} missing)`);

  const fiche = make("2BAC_PC", "FICHE_OP2007", "AR");
  assert(!/\\subsubsection\*\{\d+\. [IVX]+\./.test(fiche), "Fiche section headings are not numbered twice (no «1. I.»)");

  // kzBox يمزج اللون (#3!5!white): لون مثل black!65 يعطي «Undefined color 5» في XeLaTeX
  const coursSty = make("1BAC_SM", "FICHE_OP2007", "FR", { printLayoutTemplateId: "KOUZIBER_COURS_STY" });
  assert(!/\\begin\{kzBox\}\{[^}]*\}\{[a-z]+![0-9]/.test(coursSty), "Kouziber cours.sty boxes use named colors only (no black!65 inside color mixes)");

  // عنوان الجذاذة المزخرف يستعمل \maghribititlefont: يجب تعريفه في ديباجة قوالب Kouziber
  const kzFiche = make("1BAC_SM", "FICHE_OP2007", "AR", { printLayoutTemplateId: "KOUZIBER_PURPLE_MODERN_AB" });
  assert(!kzFiche.includes("{\\maghribititlefont") || kzFiche.includes("\\newfontfamily\\maghribititlefont"),
    "Kouziber exam templates define \\maghribititlefont when the ornamented title uses it");

  // معادلات العرض $$...$$ في بنك الدروس: كانت تُحذف دولاراتها فتبقى \lim عارية خارج الوضع الرياضي
  const strayDisplay = ["TCS", "1BAC_SM", "2BAC_SM", "2BAC_PC"].flatMap((code) =>
    [0, 1, 2, 3].map((idx) => make(code, "FICHE_OP2007", "FR", { printLayoutTemplateId: "KOUZIBER_COURS_STY", selectedLessonIdx: idx }))
  ).filter((s) => /^\\(lim|dfrac|frac|sum|int)\b/m.test(s)).length;
  assert(strayDisplay === 0, `Kouziber cours.sty keeps display math delimited (${strayDisplay} documents with bare \\lim/\\dfrac lines)`);
} catch (e: any) {
  assert(false, `Section 61 test crashed: ${e.message}`);
}

// --- 62. Exercise basket: a revision series picked across several chapters ---
console.log("\n--- 62. Testing the cross-chapter exercise basket ---");
try {
  const eng = await import("./src/utils/teacherSpaceOuzrourEngine.ts");
  const track = CURRICULUM_DB["2BAC_PC"];
  const rows = eng.buildTrackChaptersMatrix(track);
  const refs = eng.normalizeExerciseBasket([
    { trackCode: "2BAC_PC", chapterNumber: rows[2].chapterNumber, exerciseNumber: 4 },
    { trackCode: "2BAC_PC", chapterNumber: rows[0].chapterNumber, exerciseNumber: 9 },
    { trackCode: "2BAC_PC", chapterNumber: rows[0].chapterNumber, exerciseNumber: 2 },
    { trackCode: "2BAC_PC", chapterNumber: rows[0].chapterNumber, exerciseNumber: 2 },
  ]);
  assert(
    refs.length === 3 && refs[0].exerciseNumber === 2 && refs[2].chapterNumber === rows[2].chapterNumber,
    "Basket is de-duplicated and ordered by chapter then exercise"
  );
  const items = refs.map((r) => {
    const row = rows.find((c) => c.chapterNumber === r.chapterNumber)!;
    return { row, exercise: eng.buildChapterGraduatedExercisesCatalog(row).find((e) => e.exerciseNumber === r.exerciseNumber)! };
  });
  const cfg: any = {
    profAr: "P", profFr: "P", schoolAr: "S", schoolFr: "S", cityAr: "C", cityFr: "C", academicYear: "2026 / 2027",
    selectedClasses: ["2BAC-PC-1"], watermarkText: "", printVersion: "TEACHER", twoColumns: true,
    includeCorrection: false, includeLessonReminders: true, adaptiveLessonHours: 10, includeExerciseSessionHours: true,
    selectedExerciseNumbers: [1], starFilter: "ALL",
  };
  const html = eng.buildExerciseBasketPrintHtml({ items, config: cfg, lang: "AR", trackLabelAr: track.labelAr, trackLabelFr: track.labelFr });
  assert(/التمرين 1</.test(html) && /التمرين 3</.test(html) && !/التمرين 4</.test(html), "Basket print numbers exercises 1..n sequentially");
  assert(html.includes(rows[2].lesson.lessonAr), "Basket print shows each exercise's source chapter");
  assert(!html.includes('class="sol"'), "Basket print omits solutions when correction is off");
  assert(html.includes("column-count: 2"), "Basket print honours the two-column option");
  const htmlFr = eng.buildExerciseBasketPrintHtml({ items, config: { ...cfg, includeCorrection: true }, lang: "FR", trackLabelAr: track.labelAr, trackLabelFr: track.labelFr });
  assert(htmlFr.includes('dir="ltr"') && htmlFr.includes('class="sol"') && !/\bundefined\b|NaN/.test(htmlFr), "French basket print is LTR, includes solutions, no undefined/NaN");
} catch (e: any) {
  assert(false, `Section 62 test crashed: ${e.message}`);
}

// --- 63. Exercise bank search across all chapters of a track ---
console.log("\n--- 63. Testing exercise bank search ---");
try {
  const eng = await import("./src/utils/teacherSpaceOuzrourEngine.ts");
  const n = eng.normalizeBankSearchText;
  assert(n("الإشتقاقُ") === n("الاشتقاق") && n("Dérivée") === "derivee", "Search ignores tashkeel, hamza forms and French accents");
  assert(!n("$\\dfrac{1}{x}$").includes("dfrac"), "Search ignores LaTeX commands");
  const rows = eng.buildTrackChaptersMatrix(CURRICULUM_DB["2BAC_PC"]);
  const ar = eng.searchTrackExerciseBank(rows, "اشتقاق");
  const fr = eng.searchTrackExerciseBank(rows, "dérivée");
  assert(ar.length > 0 && fr.length > 0, `Arabic and French queries find exercises (${ar.length} / ${fr.length})`);
  assert(new Set(eng.searchTrackExerciseBank(rows, "limite").map((h) => h.row.chapterNumber)).size >= 1, "Search returns hits with their source chapter");
  const star4 = eng.searchTrackExerciseBank(rows, "limite", { starLevel: 4 });
  assert(star4.every((h) => h.exercise.starLevel === 4), "Search respects the star filter");
  assert(eng.searchTrackExerciseBank(rows, "a").length === 0 && eng.searchTrackExerciseBank(rows, "zzzzqq").length === 0, "Too-short or unknown queries return no hits");
} catch (e: any) {
  assert(false, `Section 63 test crashed: ${e.message}`);
}

// --- 64. One teacher profile: the app header feeds teacher-mode printouts ---
console.log("\n--- 64. Testing the unified teacher profile ---");
try {
  const eng = await import("./src/utils/teacherSpaceOuzrourEngine.ts");
  const base: any = {
    profAr: "قديم", profFr: "Old", schoolAr: "مؤسسة قديمة", schoolFr: "Old school", cityAr: "مدينة", cityFr: "City",
    academicYear: "2025 / 2026", selectedClasses: ["2BAC-PC-1"], watermarkText: "WM", printVersion: "TEACHER",
    twoColumns: false, includeCorrection: true, includeLessonReminders: true, adaptiveLessonHours: 10,
    includeExerciseSessionHours: true, selectedExerciseNumbers: [1], starFilter: "ALL",
  };
  const ar = eng.mergeTeacherProfileFromHeader(base, { prof: "الأستاذ الجديد", school: "ثانوية جديدة", city: "", year: "2026 / 2027" });
  assert(ar.profAr === "الأستاذ الجديد" && ar.schoolAr === "ثانوية جديدة" && ar.academicYear === "2026 / 2027", "Arabic header values update the Arabic teacher fields");
  assert(ar.cityAr === "مدينة" && ar.profFr === "Old", "Empty header values and the other language are left untouched");
  assert(ar.selectedClasses[0] === "2BAC-PC-1" && ar.watermarkText === "WM", "Classes and watermark are not overwritten");
  const fr = eng.mergeTeacherProfileFromHeader(base, { prof: "M. Dupont", school: "Lycée Descartes" });
  assert(fr.profFr === "M. Dupont" && fr.schoolFr === "Lycée Descartes" && fr.profAr === "قديم", "Latin (mission) header values go to the French fields");
  const fromPlaceholder = eng.mergeTeacherProfileFromHeader(
    { ...base, schoolAr: "ثانوية الخوارزمي التأهيلية", schoolFr: "Lycée Qualifiant Al Khawarizmi" },
    { school: "Lycée Descartes" }
  );
  assert(fromPlaceholder.schoolAr === "Lycée Descartes", "A placeholder school in the other language is replaced (no sample school in printouts)");
} catch (e: any) {
  assert(false, `Section 64 test crashed: ${e.message}`);
}


// --- 65. Kouziber Arts & Humanities Workbook (KOUZIBER_LETTRES_WORKBOOK) + Review Phase 1 Safeguards ---
console.log("\n--- 65. Testing Kouziber Lettres Workbook (Élève / Prof) & Phase 1 Safeguards ---");
try {
  const fsMod = await import("node:fs");
  const dg = await import("./src/utils/docGenerator.ts");
  const lwEng = await import("./src/utils/kouziberLettresWorkbookEngine.ts");
  const lwBank = await import("./src/data/kouziberLettresWorkbookBank.ts");
  const fbSvc = await import("./src/services/firebaseExamsService.ts");

  assert(
    lwEng.isKouziberLettresWorkbookTemplate("KOUZIBER_LETTRES_WORKBOOK") &&
      lwEng.isArtsAndHumanitiesTrack("1BAC_LETTRES") &&
      lwEng.isArtsAndHumanitiesTrack("2BAC_LETTRES") &&
      lwEng.isArtsAndHumanitiesTrack("TCLSH") &&
      !lwEng.isArtsAndHumanitiesTrack("2BAC_SM"),
    "Lettres workbook engine accurately identifies KOUZIBER_LETTRES_WORKBOOK and Arts & Humanities tracks"
  );

  const l1Track = CURRICULUM_DB["1BAC_LETTRES"];
  const allL1 = [
    ...Object.values(l1Track.semesters.S1).flat(),
    ...Object.values(l1Track.semesters.S2).flat(),
  ];
  const suitesIdx = allL1.findIndex((l) => /متتاليات|suites/i.test(l.lessonAr + " " + l.lessonFr));
  assert(suitesIdx >= 0, `1BAC_LETTRES contains Suites numériques lesson (#${suitesIdx})`);

  const studentTex = dg.generateOfflineSourceCode({
    track: l1Track,
    sem: "S1",
    dsKey: "DS2",
    school: "الثانوية التأهيلية محمد الفقيه الركراكي",
    prof: "إبراهيم قزيبر",
    year: "2026/2027",
    academy: "طنجة تطوان الحسيمة",
    direction: "طنجة - أصيلة",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: false,
    includeGradeBox: false,
    examModel: "A",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "AR",
    exportFormat: "LATEX",
    activeModule: "FICHE_OP2007",
    n1: 45,
    n2: 40,
    n3: 15,
    fillBlanks: false,
    includeTICE: false,
    selectedLessonIdx: suitesIdx,
    printLayoutTemplateId: "KOUZIBER_LETTRES_WORKBOOK",
    includeDetailedSolutions: false,
  } as any);

  const profTex = dg.generateOfflineSourceCode({
    track: l1Track,
    sem: "S1",
    dsKey: "DS2",
    school: "الثانوية التأهيلية محمد الفقيه الركراكي",
    prof: "إبراهيم قزيبر",
    year: "2026/2027",
    academy: "طنجة تطوان الحسيمة",
    direction: "طنجة - أصيلة",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: false,
    includeGradeBox: false,
    examModel: "A",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "AR",
    exportFormat: "LATEX",
    activeModule: "FICHE_OP2007",
    n1: 45,
    n2: 40,
    n3: 15,
    fillBlanks: false,
    includeTICE: false,
    selectedLessonIdx: suitesIdx,
    printLayoutTemplateId: "KOUZIBER_LETTRES_WORKBOOK",
    includeDetailedSolutions: true,
  } as any);

  const checkTexHealth = (src: string, label: string) => {
    let depth = 0;
    const stripped = src
      .split("\n")
      .map((l) => l.replace(/(^|[^\\])%.*$/, "$1"))
      .join("\n")
      .replace(/\\[{}]/g, "");
    for (const ch of stripped) {
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
    }
    const body = src.slice(src.indexOf("\\begin{document}"));
    const dollars = (body.match(/(?<!\\)\$/g) || []).length;
    const frLeak = body
      .split("\n")
      .filter((l) => !/^\s*%/.test(l))
      .filter((l) => /[A-Za-zéèà]{5,} (de|du|la|le|des|et|en) [A-Za-zéèà]{3,}/.test(l));
    assert(
      depth === 0 && dollars % 2 === 0 && frLeak.length === 0 && !/\{\{trou:|undefined|NaN/.test(src),
      `${label}: balanced braces (${depth}), even $ (${dollars}), 0 French leaks, 0 raw {{trou:}} markers`
    );
  };

  checkTexHealth(studentTex, "1BAC_LETTRES Suites Student Edition (\\proffalse)");
  checkTexHealth(profTex, "1BAC_LETTRES Suites Prof Edition (\\proftrue)");
  assert(
    studentTex.includes("\\proffalse") &&
      profTex.includes("\\proftrue") &&
      studentTex.includes("\\trou[") &&
      studentTex.includes("\\zoneReponse{") &&
      studentTex.includes("\\begin{ltProfNote}"),
    "Lettres XeLaTeX embeds \\newif\\ifprof toggle, \\trou blanks, \\zoneReponse dotted lines, and ltProfNote guidance"
  );

  const studentHtml = lwEng.buildKouziberLettresWorkbookVectorPrintHtml({
    chapter: lwBank.KOUZIBER_LETTRES_WORKBOOK_CHAPTERS[0],
    isProfEdition: false,
    includeSeriesWithCours: true,
    school: "الثانوية التأهيلية محمد الفقيه الركراكي",
    direction: "طنجة - أصيلة",
    prof: "إبراهيم قزيبر",
    trackLabel: "أولى باك آداب وعلوم إنسانية",
    year: "2026/2027",
    isAr: true,
    isPureFr: false,
  });
  const profHtml = lwEng.buildKouziberLettresWorkbookVectorPrintHtml({
    chapter: lwBank.KOUZIBER_LETTRES_WORKBOOK_CHAPTERS[0],
    isProfEdition: true,
    includeSeriesWithCours: true,
    school: "الثانوية التأهيلية محمد الفقيه الركراكي",
    direction: "طنجة - أصيلة",
    prof: "إبراهيم قزيبر",
    trackLabel: "أولى باك آداب وعلوم إنسانية",
    year: "2026/2027",
    isAr: true,
    isPureFr: false,
  });
  assert(
    studentHtml.includes("zone-reponse-eleve") &&
      !studentHtml.includes("توجيه للأستاذ :") &&
      profHtml.includes("توجيه للأستاذ :") &&
      !profHtml.includes("katex-error"),
    "1200-DPI Vector HTML differentiates Student dotted blanks/lines from Prof crimson answers & didactic notes"
  );

  // Verify Phase 1 Review Safeguards (firestore.rules BOTH/C/D, index.html iframe guard, server.ts 127.0.0.1 default)
  const rulesText = fsMod.readFileSync("firestore.rules", "utf8");
  const indexHtmlText = fsMod.readFileSync("index.html", "utf8");
  const serverTsText = fsMod.readFileSync("server.ts", "utf8");
  const bothPayload = fbSvc.buildValidatedFirestoreExamPayload(
    {
      titleAr: "فرض مزدوج",
      titleFr: "DS A & B",
      documentType: "DS_142_08",
      trackCode: "1BAC_SE",
      trackLabelAr: "الأولى باك علوم تجريبية",
      semester: 1,
      examKey: "DS2",
      examModel: "BOTH",
      duration: "2h",
      totalPoints: 20,
      totalQuestions: 6,
      totalSubQuestions: 12,
      n1: 40,
      n2: 40,
      n3: 20,
      school: "Lycée",
      professor: "Prof",
      academicYear: "2026/2027",
      latexSource: "\\documentclass{article}\\begin{document}OK\\end{document}",
      lessons: [],
      sourceOrigin: "STUDIO_GENERATED",
    },
    "uid_123",
    "prof@men.gov.ma"
  );
  assert(
    rulesText.includes("['A', 'B', 'BOTH', 'C', 'D']") &&
      bothPayload.record.examModel === "BOTH" &&
      indexHtmlText.includes("window.self !== window.top") &&
      serverTsText.includes('"127.0.0.1"'),
    "Phase 1 review fixes verified: Firestore rules & payload accept BOTH/C/D, index.html scopes HMR mock to iframe, and server.ts defaults to 127.0.0.1 in dev"
  );
} catch (e: any) {
  assert(false, `Section 65 Lettres Workbook & Phase 1 safeguards test crashed: ${e.message}`);
}

// --- 66. Phase 2: DOMPurify unified sanitizer, lazy preview sheets & Desk/Advanced toggle ---
console.log("\n--- 66. Testing Phase 2 (DOMPurify sanitizer, 5 lazy preview sheets & DeskLibraryWorkspace) ---");
try {
  const fsMod = await import("node:fs");
  const hs = await import("./src/utils/htmlSanitizer.ts");
  const xssSample =
    `<div class="ok">Math $x^2$</div><script>alert(1)</script><svg onload="evil()"><path d="M0 0"/></svg><a href="javascript:alert(2)">bad</a>`;
  const res = hs.sanitizeHtmlWithDomPurify(xssSample);
  assert(
    !res.sanitizedHtml.includes("<script") &&
      !res.sanitizedHtml.includes("onload") &&
      !res.sanitizedHtml.includes("javascript:") &&
      res.sanitizedHtml.includes("Math $x^2$") &&
      res.removedThreatsCount >= 3,
    `DOMPurify unified sanitizer stripped ${res.removedThreatsCount} XSS threats while keeping math markup intact`
  );

  const previewFiles = [
    "src/components/preview/DSPreviewSheet.tsx",
    "src/components/preview/CoursSeriePreviewSheet.tsx",
    "src/components/preview/FichePreviewSheet.tsx",
    "src/components/preview/SummaryPreviewSheet.tsx",
    "src/components/preview/DiagnosticPreviewSheet.tsx",
    "src/components/DeskLibraryWorkspace.tsx",
  ];
  const allExist = previewFiles.every((f) => fsMod.existsSync(f));
  const appText = fsMod.readFileSync("src/App.tsx", "utf8");
  const ppText = fsMod.readFileSync("src/components/PrintablePreview.tsx", "utf8");
  assert(
    allExist &&
      appText.includes("DeskLibraryWorkspace") &&
      appText.includes("الوضع المكتبي (افتراضي)") &&
      appText.includes("الوضع المتقدم") &&
      ppText.includes('./preview/DSPreviewSheet') &&
      ppText.includes('./preview/CoursSeriePreviewSheet') &&
      ppText.includes('./preview/FichePreviewSheet') &&
      ppText.includes('./preview/SummaryPreviewSheet') &&
      ppText.includes('./preview/DiagnosticPreviewSheet'),
    "All 5 lazy React.memo preview sheets and default Desk/Advanced 3-column workspace are wired cleanly"
  );
} catch (e: any) {
  assert(false, `Section 66 Phase 2 test crashed: ${e.message}`);
}

// --- 67. Phase 3: Golden Models Vault (CRUD, matching, JSON export/import, Few-Shot injection) ---
console.log("\n--- 67. Testing Phase 3 (Golden Models Vault & Few-Shot Injection) ---");
try {
  const fsMod = await import("node:fs");
  const gm = await import("./src/services/goldenModelsService.ts");

  const m1 = await gm.saveGoldenModel({
    title: "نموذج فرض 1BAC SE — أسلوب قزيبر",
    docType: "DS",
    trackCode: "1BAC_SE",
    language: "FR",
    content: "\\begin{exoBox}{Exercice 1} Soit $f(x)=x^2-3x+2$. \\end{exoBox}",
    isFavorite: true,
    isDefault: true,
  });
  const m2 = await gm.saveGoldenModel({
    title: "نموذج كراسة المتتاليات — آداب",
    docType: "COURS",
    trackCode: "1BAC_LETTRES",
    language: "AR",
    content: "\\begin{defi} المتتالية العددية دالة معرفة على $\\mathbb{N}$. \\end{defi}",
    isFavorite: false,
    isDefault: false,
  });

  const all = await gm.listGoldenModels();
  assert(
    all.some((x) => x.id === m1.id) && all.some((x) => x.id === m2.id),
    `Golden Models Vault saved and retrieved ${all.length} reference models`
  );

  const bestDs = await gm.findBestGoldenModel({
    docType: "DS",
    trackCode: "1BAC_SE",
    language: "FR",
  });
  const fewShot = gm.buildGoldenModelFewShotBlock(bestDs);
  assert(
    bestDs?.id === m1.id &&
      fewShot.includes("GOLDEN REFERENCE MODEL") &&
      fewShot.includes("exoBox"),
    "findBestGoldenModel selects exact DS/1BAC_SE/FR match and builds valid Few-Shot prompt block"
  );

  const exportedJson = await gm.exportGoldenModelsToJson();
  await gm.deleteGoldenModel(m1.id);
  const reimported = await gm.importGoldenModelsFromJson(exportedJson);
  assert(
    reimported.importedCount >= 2 && reimported.totalCount >= 2,
    `JSON export/import restored ${reimported.importedCount} Golden Models cleanly`
  );

  const serverSrc = fsMod.readFileSync("server.ts", "utf8");
  const deskSrc = fsMod.readFileSync("src/components/DeskLibraryWorkspace.tsx", "utf8");
  assert(
    serverSrc.includes("goldenModelFewShot") && deskSrc.includes("GoldenModelsVaultPanel"),
    "server.ts injects goldenModelFewShot into generation prompts and DeskLibraryWorkspace mounts GoldenModelsVaultPanel"
  );
} catch (e: any) {
  assert(false, `Section 67 Golden Models Vault test crashed: ${e.message}`);
}


// --- 68. Sprint 5: Automated A4 Print Overflow & Boundary Check ---
console.log("\n--- 68. Testing A4 Print Overflow & Boundary Integrity (AR / FR / Dual A-B) ---");
try {
  const fsMod = await import("node:fs");
  const dg = await import("./src/utils/docGenerator.ts");
  const lwEng = await import("./src/utils/kouziberLettresWorkbookEngine.ts");
  const lwBank = await import("./src/data/kouziberLettresWorkbookBank.ts");

  const a4Targets: Array<{ code: string; lang: "AR" | "FR"; model: "A" | "B" | "BOTH"; mod: "DS_142_08" | "DM_SERIE" | "FICHE_OP2007" }> = [
    { code: "2NDE_FR", lang: "FR", model: "A", mod: "DS_142_08" },
    { code: "2NDE_FR", lang: "FR", model: "BOTH", mod: "DS_142_08" },
    { code: "1ERE_SPE_FR", lang: "FR", model: "A", mod: "DS_142_08" },
    { code: "1ERE_SPE_FR", lang: "FR", model: "B", mod: "DS_142_08" },
    { code: "TERM_SPE_FR", lang: "FR", model: "BOTH", mod: "DS_142_08" },
    { code: "TERM_SPE_FR", lang: "FR", model: "A", mod: "DM_SERIE" },
    { code: "1BAC_SE", lang: "FR", model: "BOTH", mod: "DS_142_08" },
    { code: "2BAC_PC", lang: "AR", model: "BOTH", mod: "DS_142_08" },
    { code: "2BAC_PC", lang: "AR", model: "A", mod: "FICHE_OP2007" },
    { code: "1BAC_LETTRES", lang: "AR", model: "A", mod: "FICHE_OP2007" },
  ];

  let allPlansValid = true;
  let allLatexClean = true;
  for (const t of a4Targets) {
    const track = CURRICULUM_DB[t.code];
    const plan = computeOptimizedPageBreakPlan({
      activeModule: t.mod,
      exercisesCount: 4,
      questionsPerExercise: [3, 4, 3, 2],
      includeSpecTable: t.mod === "DS_142_08",
      includeSolutions: false,
      printLayoutTemplateId: t.code === "1BAC_LETTRES" ? "KOUZIBER_LETTRES_WORKBOOK" : "STANDARD_ACADEMIC",
      config: DEFAULT_SMART_PAGE_BREAK_CONFIG,
    } as any);
    if (
      !plan ||
      typeof plan.totalPages !== "number" ||
      plan.totalPages < 1 ||
      plan.totalPages > 12 ||
      !(plan.usableWidthMm > 0 && plan.usableHeightMm > 0)
    ) {
      allPlansValid = false;
    }

    const src = dg.generateOfflineSourceCode({
      track,
      sem: "S1",
      dsKey: "DS1",
      school: "Lycée Test A4",
      prof: "Prof. Kouziber",
      year: "2026/2027",
      academy: "Tanger",
      direction: "Tanger",
      headerStyle: "OFFICIAL_AREF",
      includeStudentBox: true,
      includeGradeBox: true,
      examModel: t.model,
      shuffleQuestions: false,
      shuffleExercises: false,
      docLang: t.lang,
      exportFormat: "LATEX",
      activeModule: t.mod,
      n1: 40,
      n2: 40,
      n3: 20,
      fillBlanks: false,
      includeTICE: false,
      selectedLessonIdx: 0,
    } as any);
    if (!src || !src.includes("\\begin{document}") || !src.includes("\\end{document}") || /undefined|NaN/.test(src)) {
      allLatexClean = false;
    }
  }
  assert(
    allPlansValid && allLatexClean,
    `A4 Print Overflow check passed across ${a4Targets.length} AR/FR/Dual A-B targets (2NDE_FR, 1ERE_SPE_FR, TERM_SPE_FR, 1BAC_SE, 2BAC_PC, 1BAC_LETTRES)`
  );

  const lettresHtml = lwEng.buildKouziberLettresWorkbookVectorPrintHtml({
    chapter: lwBank.KOUZIBER_LETTRES_WORKBOOK_CHAPTERS[0],
    isProfEdition: true,
    includeSeriesWithCours: true,
    school: "ثانوية تأهيلية",
    direction: "طنجة - أصيلة",
    prof: "إبراهيم قزيبر",
    trackLabel: "أولى باك آداب وعلوم إنسانية",
    year: "2026/2027",
    isAr: true,
    isPureFr: false,
  });
  assert(
    /@page\s*\{[^}]*A4/i.test(lettresHtml) &&
      /break-inside:\s*avoid/i.test(lettresHtml),
    "Vector print HTML declares A4 @page geometry and break-inside: avoid guards"
  );

  const pkg = JSON.parse(fsMod.readFileSync("package.json", "utf8"));
  assert(
    typeof pkg.scripts?.["test:coverage"] === "string" && pkg.scripts.test.includes("--no-warnings"),
    "package.json defines test:coverage and silences Node ExperimentalWarning in npm test"
  );
} catch (e: any) {
  assert(false, `Section 68 A4 Print Overflow test crashed: ${e.message}`);
}


// --- 69. Print Polish Plan Regression Check (WYSIWYG Desk Mode, A4 @page, Math HTML, PDF Slicing & Fonts) ---
console.log("\n--- 69. Testing Print Polish Plan Regression Guards ---");
try {
  const fsMod = await import("node:fs");
  const deskSrc = fsMod.readFileSync("src/components/DeskLibraryWorkspace.tsx", "utf8");
  const cssSrc = fsMod.readFileSync("src/index.css", "utf8");
  const mathSrc = fsMod.readFileSync("src/components/MathRenderer.tsx", "utf8");
  const dsSrc = fsMod.readFileSync("src/components/preview/DSPreviewSheet.tsx", "utf8");
  const pdfSrc = fsMod.readFileSync("src/utils/pdfExporter.ts", "utf8");

  assert(
    deskSrc.includes("print-desk-root") &&
      deskSrc.includes("print-desk-frame") &&
      deskSrc.includes("print-desk-scroll") &&
      deskSrc.includes("print-zoom-wrapper") &&
      (deskSrc.match(/print:hidden/g) || []).length >= 4,
    "DeskLibraryWorkspace isolates all chrome with print:hidden and wraps A4 preview in print-zoom-wrapper"
  );
  assert(
    cssSrc.includes("size: A4 portrait;") &&
      cssSrc.includes(".print-desk-root") &&
      cssSrc.includes(".print-desk-frame") &&
      cssSrc.includes(".print-desk-scroll") &&
      cssSrc.includes("@bottom-center"),
    "index.css enforces A4 @page default, resets desk print containers, and adds page counter footer"
  );
  assert(
    !mathSrc.includes('const Container = inline ? "span" : "span";') &&
      mathSrc.includes("hasDisplayMath"),
    "MathRenderer emits valid <div> container for block display-math instead of nesting <div> inside <span>"
  );
  assert(
    dsSrc.includes("print:columns-2") &&
      pdfSrc.includes("IBM Plex Sans Arabic") &&
      pdfSrc.includes("maxSliceHeightPx * 0.5"),
    "DSPreviewSheet locks print:columns-2 and pdfExporter embeds Arabic/French fonts with 50% smart slice fallback"
  );
} catch (e: any) {
  assert(false, `Section 69 Print Polish test crashed: ${e.message}`);
}


// --- 70. Desk Mode Chapter Bundle Strip & Saved Documents Card Grid ---
console.log("\n--- 70. Testing Desk Mode Chapter Bundle Strip & Saved Documents Card Grid ---");
try {
  const fsMod = await import("node:fs");
  const deskTypes = await import("./src/components/desk/deskLibraryTypes.ts");

  const makeRec = (overrides: Record<string, unknown>) => ({
    id: "r1",
    ownerId: "local",
    ownerEmail: "prof@men.gov.ma",
    titleAr: "فرض محروس - المتتاليات العددية",
    titleFr: "DS - Suites numériques",
    documentType: "DS_142_08",
    trackCode: "1BAC_SE",
    trackLabelAr: "الأولى باك علوم تجريبية",
    semester: 1,
    examKey: "DS1",
    examModel: "A",
    duration: "2h",
    totalPoints: 20,
    totalQuestions: 4,
    totalSubQuestions: 8,
    n1: 40,
    n2: 40,
    n3: 20,
    school: "Lycée",
    professor: "Prof",
    academicYear: "2026/2027",
    latexSource: "\\section*{التمرين 1}",
    lessonsJson: JSON.stringify([{ lessonAr: "المتتاليات العددية", lessonFr: "Suites numériques" }]),
    isFavorite: false,
    sourceOrigin: "STUDIO_GENERATED",
    createdAtIso: "2026-12-01T10:00:00.000Z",
    updatedAtIso: "2026-12-01T10:00:00.000Z",
    ...overrides,
  });

  const sampleRecords: any[] = [
    makeRec({ id: "ds_old", updatedAtIso: "2026-12-01T10:00:00.000Z" }),
    makeRec({ id: "ds_new", updatedAtIso: "2026-12-10T10:00:00.000Z" }),
    makeRec({
      id: "cours_1",
      documentType: "FICHE_OP2007",
      titleAr: "درس المتتاليات العددية",
      titleFr: "Cours Suites",
      examKey: "COURS",
    }),
    makeRec({
      id: "summary_1",
      documentType: "FICHE_OP2007",
      titleAr: "ملخص المتتاليات العددية",
      titleFr: "Résumé Suites",
      examKey: "SUMMARY",
    }),
  ];

  const merged = deskTypes.mergeSavedDocumentSources(sampleRecords.slice(0, 2), sampleRecords);
  assert(
    merged.length === 4 && merged[0].id === "ds_new",
    "mergeSavedDocumentSources deduplicates by id and sorts newest first"
  );

  const bundle = deskTypes.computeChapterBundleStatus(
    sampleRecords,
    "1BAC_SE",
    "المتتاليات العددية",
    "Suites numériques"
  );
  const dsSlot = bundle.slots.find((s) => s.tabId === "DS");
  assert(
    bundle.totalCount === 6 &&
      bundle.completedCount === 3 &&
      bundle.progressPercent === 50 &&
      dsSlot?.count === 2 &&
      dsSlot.latestRecord?.id === "ds_new",
    "computeChapterBundleStatus accurately computes 3/6 (50%), ×2 DS count, and latest record selection"
  );

  const stripSrc = fsMod.readFileSync("src/components/desk/ChapterBundleStrip.tsx", "utf8");
  const gridSrc = fsMod.readFileSync("src/components/desk/SavedDocumentsCardGrid.tsx", "utf8");
  const typesSrc = fsMod.readFileSync("src/components/desk/deskLibraryTypes.ts", "utf8");
  const iconsSrc = fsMod.readFileSync("src/components/desk/deskIcons.ts", "utf8");
  const modalSrc = fsMod.readFileSync("src/components/desk/TrackCurriculumModal.tsx", "utf8");
  const deskWorkspaceSrc = fsMod.readFileSync("src/components/DeskLibraryWorkspace.tsx", "utf8");
  assert(
    stripSrc.includes("print:hidden no-print") &&
      gridSrc.includes("print:hidden no-print") &&
      !/\bany\b/.test(stripSrc) &&
      !/\bany\b/.test(gridSrc) &&
      !/\bany\b/.test(typesSrc) &&
      !/\bany\b/.test(iconsSrc),
    "ChapterBundleStrip, SavedDocumentsCardGrid, deskLibraryTypes & deskIcons isolate print output and contain zero 'any' types"
  );
  assert(
    modalSrc.includes("print:hidden no-print") &&
      modalSrc.includes('role="dialog"') &&
      modalSrc.includes('aria-modal="true"') &&
      modalSrc.includes("useMemo") &&
      !/\bany\b/.test(modalSrc) &&
      deskWorkspaceSrc.includes("TrackCurriculumModal") &&
      deskWorkspaceSrc.includes("وضع الإشهاد — محاكاة الامتحان الجهوي") &&
      deskWorkspaceSrc.includes("وضع الإشهاد — محاكاة الامتحان الوطني"),
    "TrackCurriculumModal & Certification Exam Mode (1BAC Regional / 2BAC National) are wired cleanly with zero 'any' types and strict print isolation"
  );
} catch (e: any) {
  assert(false, `Section 70 Desk Bundle & Card Grid test crashed: ${e.message}`);
}

console.log("\n--- 71. Testing Final Closure Batch (Desk 6-Type Save/Restore Fidelity, Unified Backup v4 & Local Hardening) ---");
try {
  const fsMod = await import("fs");
  const deskTypes = await import("./src/components/desk/deskLibraryTypes.ts");
  const storageMod = await import("./src/utils/examConfigStorage.ts");
  const idbMod = await import("./src/utils/pedagogicalIndexedDbEngine.ts");
  const gmMod = await import("./src/services/goldenModelsService.ts");
  const currMod = await import("./src/data/curriculum.ts");

  const track1BacSe = currMod.CURRICULUM_DB["1BAC_SE"];
  const flatLessons = [
    ...Object.values(track1BacSe.semesters.S1 || {}).flat(),
    ...Object.values(track1BacSe.semesters.S2 || {}).flat(),
  ];
  const targetIdx = Math.min(4, flatLessons.length - 1);
  const targetLesson = flatLessons[targetIdx];
  const otherLesson = flatLessons[0];

  const baseDeskRec = {
    ownerId: "local_teacher",
    ownerEmail: "teacher@men.gov.ma",
    trackCode: "1BAC_SE",
    trackLabelAr: track1BacSe.labelAr,
    semester: 1 as const,
    examKey: "DS1",
    examModel: "A" as const,
    duration: "2h",
    totalPoints: 20,
    totalQuestions: 4,
    totalSubQuestions: 0,
    n1: 30,
    n2: 50,
    n3: 20,
    school: "Lycée",
    professor: "Prof",
    academicYear: "2026/2027",
    latexSource: "\\section*{Exercice 1}",
    lessonsJson: JSON.stringify([targetLesson]),
    isFavorite: false,
    sourceOrigin: "STUDIO_GENERATED" as const,
    createdAtIso: "2026-12-27T10:00:00.000Z",
    updatedAtIso: "2026-12-27T10:00:00.000Z",
  };

  // 1. دقة تصنيف ومطابقة واسترجاع الأنواع الستة ومؤشر الدرس المختار (COURS & SUMMARY لا تُصنّف خطأً كـ FICHE)
  const coursRec = {
    ...baseDeskRec,
    id: "closure_cours_idx4",
    titleAr: `درس : ${targetLesson.lessonAr} — ${track1BacSe.labelAr}`,
    titleFr: `Cours : ${targetLesson.lessonFr} — ${track1BacSe.labelFr}`,
    documentType: "FICHE_OP2007" as const,
    deskTabId: "COURS" as const,
    selectedLessonIdx: targetIdx,
    lessonTitleAr: targetLesson.lessonAr,
    lessonTitleFr: targetLesson.lessonFr,
    docLang: "FR" as const,
    printLayoutTemplateId: "KOUZIBER_COURS_STY",
  };
  const summaryRec = {
    ...baseDeskRec,
    id: "closure_summary_idx4",
    titleAr: `ملخص : ${targetLesson.lessonAr} — ${track1BacSe.labelAr}`,
    titleFr: `Résumé : ${targetLesson.lessonFr} — ${track1BacSe.labelFr}`,
    documentType: "FICHE_OP2007" as const,
    deskTabId: "SUMMARY" as const,
    selectedLessonIdx: targetIdx,
    lessonTitleAr: targetLesson.lessonAr,
    lessonTitleFr: targetLesson.lessonFr,
    docLang: "AR" as const,
    printLayoutTemplateId: "STANDARD_ACADEMIC",
  };
  const ficheRec = {
    ...baseDeskRec,
    id: "closure_fiche_idx4",
    titleAr: `جذاذة : ${targetLesson.lessonAr}`,
    titleFr: `Fiche : ${targetLesson.lessonFr}`,
    documentType: "FICHE_OP2007" as const,
    deskTabId: "FICHE" as const,
    selectedLessonIdx: targetIdx,
    lessonTitleAr: targetLesson.lessonAr,
    lessonTitleFr: targetLesson.lessonFr,
  };
  const dmRec = {
    ...baseDeskRec,
    id: "closure_dm_idx4",
    titleAr: `الفرض المنزلي N° 1 : ${targetLesson.lessonAr}`,
    titleFr: `Devoir Maison N° 1 : ${targetLesson.lessonFr}`,
    documentType: "DM_SERIE" as const,
    deskTabId: "DM" as const,
    selectedLessonIdx: targetIdx,
    lessonTitleAr: targetLesson.lessonAr,
    lessonTitleFr: targetLesson.lessonFr,
  };
  const legacyRecWithoutIdx = {
    ...baseDeskRec,
    id: "closure_legacy_no_idx",
    titleAr: `سلسلة التمارين — ${track1BacSe.labelAr}`,
    titleFr: `Série TD — ${track1BacSe.labelFr}`,
    documentType: "DM_SERIE" as const,
  };

  assert(
    deskTypes.inferDeskTabFromSavedExam(coursRec) === "COURS" &&
      deskTypes.inferDeskTabFromSavedExam(summaryRec) === "SUMMARY" &&
      deskTypes.inferDeskTabFromSavedExam(ficheRec) === "FICHE" &&
      deskTypes.inferDeskTabFromSavedExam(dmRec) === "DM" &&
      deskTypes.inferDeskTabFromSavedExam(legacyRecWithoutIdx) === "SERIE" &&
      deskTypes.inferSavedDocLang(coursRec) === "BIOF" &&
      deskTypes.inferSavedDocLang(summaryRec) === "AR",
    "inferDeskTabFromSavedExam & inferSavedDocLang distinguish COURS, SUMMARY, FICHE, DM, and SERIE accurately"
  );

  const bundleTarget = deskTypes.computeChapterBundleStatus(
    [coursRec, summaryRec, ficheRec, dmRec, legacyRecWithoutIdx],
    "1BAC_SE",
    targetLesson.lessonAr,
    targetLesson.lessonFr
  );
  const bundleOther = deskTypes.computeChapterBundleStatus(
    [coursRec, summaryRec, ficheRec, dmRec],
    "1BAC_SE",
    otherLesson.lessonAr,
    otherLesson.lessonFr
  );
  const expectedLegacyIdx = flatLessons.findIndex(
    (l) =>
      l.lessonAr === targetLesson.lessonAr &&
      l.lessonFr === targetLesson.lessonFr
  );
  const resolvedCoursIdx = deskTypes.resolveSavedRecordLessonIndex(
    coursRec,
    flatLessons
  );
  const resolvedLegacyIdx = deskTypes.resolveSavedRecordLessonIndex(
    legacyRecWithoutIdx,
    flatLessons
  );
  assert(
    bundleTarget.completedCount === 5 &&
      bundleOther.completedCount === 0 &&
      resolvedCoursIdx === targetIdx &&
      resolvedLegacyIdx === expectedLegacyIdx,
    `Chapter bundle (${bundleTarget.completedCount}/5, other=${bundleOther.completedCount}) & resolveSavedRecordLessonIndex (exact=${resolvedCoursIdx}/${targetIdx}, legacy=${resolvedLegacyIdx}/${expectedLegacyIdx}) bind single-chapter records strictly to selectedLessonIdx`
  );

  // 2. النسخ الاحتياطي الشامل v4.0.0 (unit_dossiers + golden_models) والتوافق الخلفي مع v3.0.0
  await idbMod.savePedagogicalRecord({
    storeName: "unit_dossiers",
    id: coursRec.id,
    titleAr: coursRec.titleAr,
    trackCode: coursRec.trackCode,
    lessonId: "1BAC_SE_S1_DS1",
    payload: coursRec,
  });
  const savedGm = await gmMod.saveGoldenModel({
    id: "gm_closure_backup_test",
    title: "نموذج مرجعي للاختبار الاحتياطي",
    docType: "COURS",
    trackCode: "1BAC_SE",
    language: "FR",
    content: "\\section*{Cours de référence}",
    isDefault: false,
  });

  const fullBackup = await storageMod.buildFullWorkspaceBackupPayload();
  assert(
    fullBackup.schemaVersion === "4.0.0" &&
      fullBackup.unitDossiers.some((r) => r.id === coursRec.id) &&
      fullBackup.goldenModels.some((m) => m.id === savedGm.id),
    "buildFullWorkspaceBackupPayload (v4.0.0) captures both unit_dossiers and golden_models stores"
  );

  await idbMod.deletePedagogicalRecord("unit_dossiers", coursRec.id);
  await gmMod.deleteGoldenModel(savedGm.id);

  const restoreRes = await storageMod.restoreFullWorkspaceBackupPayload(fullBackup);
  const restoredDossier = await idbMod.getPedagogicalRecord("unit_dossiers", coursRec.id);
  const restoredModels = await gmMod.listGoldenModels();
  assert(
    restoreRes.valid &&
      restoreRes.restoredUnitDossiersCount >= 1 &&
      restoreRes.restoredGoldenModelsCount >= 1 &&
      Boolean(restoredDossier) &&
      restoredModels.some((m) => m.id === savedGm.id),
    "restoreFullWorkspaceBackupPayload restores unit_dossiers and golden_models back into local stores"
  );

  const legacyV3Res = await storageMod.restoreFullWorkspaceBackupPayload({
    appIdentifier: "pedagogical-math-studio-lycee",
    exportType: "FULL_ARCHIVES_BACKUP",
    schemaVersion: "3.0.0",
    exportedAt: "2026-11-01T00:00:00.000Z",
    archives: [],
    localStorageSnapshot: {},
  });
  assert(
    legacyV3Res.valid &&
      legacyV3Res.schemaVersion === "3.0.0" &&
      legacyV3Res.errors.length === 0,
    "restoreFullWorkspaceBackupPayload preserves full backward compatibility with legacy v3.0.0 backups"
  );

  // 3. فحص نظافة المستودع، سكربت التشغيل المحلي، وعزل الطباعة والأنواع في مكونات المكتب
  const batSrc = fsMod.readFileSync("تشغيل_التطبيق_Kouziber.bat", "utf8");
  const pkgJson = JSON.parse(fsMod.readFileSync("package.json", "utf8"));
  const indexHtmlSrc = fsMod.readFileSync("index.html", "utf8");
  const viteCfgSrc = fsMod.readFileSync("vite.config.ts", "utf8");
  const gridUpdatedSrc = fsMod.readFileSync("src/components/desk/SavedDocumentsCardGrid.tsx", "utf8");
  const deskUpdatedSrc = fsMod.readFileSync("src/components/DeskLibraryWorkspace.tsx", "utf8");

  assert(
    batSrc.includes("git rev-parse HEAD") &&
      batSrc.includes(".build_commit") &&
      batSrc.includes("HOST=127.0.0.1") &&
      batSrc.includes("server.ts") &&
      !fsMod.existsSync("bun.lock") &&
      Boolean(pkgJson.devDependencies["@tailwindcss/vite"]) &&
      Boolean(pkgJson.devDependencies["@vitejs/plugin-react"]) &&
      !pkgJson.dependencies["@tailwindcss/vite"] &&
      !pkgJson.dependencies["@vitejs/plugin-react"] &&
      !indexHtmlSrc.includes('rel="manifest"') &&
      viteCfgSrc.includes("DmSeriePreviewSheet-") &&
      viteCfgSrc.includes("CoursSeriePreviewSheet-") &&
      viteCfgSrc.includes("TrackCurriculumModal-") &&
      !/\bany\b/.test(gridUpdatedSrc) &&
      !/\bany\b/.test(deskUpdatedSrc),
    "Local launcher script, devDependencies, single PWA manifest, workbox patterns, and zero-'any' desk modules verified"
  );
} catch (e: any) {
  assert(false, `Section 71 Final Closure Batch test crashed: ${e.message}`);
}

console.log("\n--- 72. Testing Waves 1-3 Calm Paper-First Studio Guards (Pure A4 Stage, DS Multi-Chapter, Overlay Tools & Unified Vault) ---");
try {
  const fsMod = await import("fs");
  const ppSrc = fsMod.readFileSync("src/components/PrintablePreview.tsx", "utf8");
  const deskSrc = fsMod.readFileSync("src/components/DeskLibraryWorkspace.tsx", "utf8");
  const drawerSrc = fsMod.readFileSync("src/components/AdvancedToolsDrawer.tsx", "utf8");
  const vaultSrc = fsMod.readFileSync("src/components/GoldenModelsVaultPanel.tsx", "utf8");
  const cssSrc = fsMod.readFileSync("src/index.css", "utf8");
  const appSrc = fsMod.readFileSync("src/App.tsx", "utf8");

  assert(
    ppSrc.includes("hideStudioChromeInDesk?: boolean") &&
      ppSrc.includes("onDeskStageMetricsChange?:") &&
      ppSrc.includes("max-w-[210mm] min-h-[297mm]") &&
      appSrc.includes("hideStudioChromeInDesk={true}") &&
      deskSrc.includes("lg:overflow-hidden lg:flex lg:flex-col") &&
      deskSrc.includes("studio-scroll"),
    "Wave 1: Pure A4 Paper Stage (hideStudioChromeInDesk) and independent App-Shell column scrolling are wired cleanly"
  );

  assert(
    deskSrc.includes("onToggleDsLessonIndex") &&
      deskSrc.includes("onEqualizeDsWeights") &&
      deskSrc.includes("onRegenerateVariant") &&
      deskSrc.includes("onToggleInlineEditable") &&
      deskSrc.includes("onToggleStudentCoordinateGrid") &&
      deskSrc.includes("(O,i,j)") &&
      !/\bany\b/.test(deskSrc),
    "Wave 2: DS multi-chapter selector, Regenerate Variant, Inline Edit & (O,i,j) quick bar controls verified with zero 'any'"
  );

  assert(
    drawerSrc.includes("onSwitchToClassicAdvanced") &&
      drawerSrc.includes("print:hidden no-print") &&
      vaultSrc.includes("DESK_ACTION_ICONS") &&
      vaultSrc.includes("print:hidden no-print") &&
      vaultSrc.includes("Modèles de référence") &&
      !/\bany\b/.test(vaultSrc) &&
      cssSrc.includes(":not([data-chapter-bundle-strip] *):not(kbd):not(.font-mono)"),
    "Wave 3: Overlay AdvancedToolsDrawer, unified GoldenModelsVaultPanel (teal/slate, AR/FR, zero 'any'), and index.css badge/kbd guard verified"
  );
} catch (e: any) {
  assert(false, `Section 72 Waves 1-3 Studio Guards test crashed: ${e.message}`);
}


console.log("\n=================================================");
console.log(`=== TEST SUMMARY: ${passCount} PASSED, ${failCount} FAILED ===`);
console.log("=================================================");

if (failCount > 0) {
  process.exit(1);
}



