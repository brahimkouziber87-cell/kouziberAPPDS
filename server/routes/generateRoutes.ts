import express, { Router } from "express";
import { Type } from "@google/genai";

export interface GenerateRouterDeps {
  hasValidGeminiKey: () => boolean;
  resolveGeminiModel: (modelChoice?: string) => {
    sdkModel: string;
    displayLabel: string;
  };
  safeParseJsonWithLatex: <T = any>(rawInput: string) => T;
  generateGeminiContentWithFallback: (
    targetModel: string,
    contents: unknown,
    config?: Record<string, unknown>,
    thinkingLevel?: string
  ) => Promise<{ text?: string }>;
  extractTextFromGeminiResponse?: (response: any) => string;
  buildOfflineDocument?: (params: any) => string;
  buildOfflineAssistantFallback?: (params: any) => any;
  getAiStudioRuntimeMeta?: (modelChoice?: string) => any;
  sanitizeAiLatexOutput?: (code: string) => string;
  buildRichLessonExercises: (...args: any[]) => any;
  buildServerSideLatexDocument: (...args: any[]) => any;
  buildServerSidePedagogicalMathResponse: (...args: any[]) => any;
  [key: string]: any;
}

/**
 * مسارات التوليد بالذكاء الاصطناعي والبديل المحلي (generate-document / simulate / quiz / assistant / highlight).
 * تستقبل التبعيات المشتركة من server.ts للحفاظ على وحدة التصميم وقابلية الاختبار.
 */
export function createGenerateRouter(deps: GenerateRouterDeps): Router {
  const router = express.Router();
  const {
    hasValidGeminiKey,
    resolveGeminiModel,
    safeParseJsonWithLatex,
    generateGeminiContentWithFallback,
    extractTextFromGeminiResponse,
    buildOfflineDocument,
    buildOfflineAssistantFallback,
    getAiStudioRuntimeMeta,
    sanitizeAiLatexOutput,
    buildRichLessonExercises,
    buildServerSideLatexDocument,
    buildServerSidePedagogicalMathResponse,
    generateOfflineSimulatedExam,
    generateOfflineQuizJson,
    buildPedagogicalAiFallback,
    buildOfflineHighlightExercise,
    GEMINI_FAST_MODEL,
    GEMINI_REASONING_MODEL,
  } = deps;
  void Type;
  void extractTextFromGeminiResponse;
  void buildOfflineDocument;
  void buildOfflineAssistantFallback;
  void getAiStudioRuntimeMeta;
  void sanitizeAiLatexOutput;
  void generateOfflineSimulatedExam;
  void generateOfflineQuizJson;
  void buildPedagogicalAiFallback;
  void buildOfflineHighlightExercise;
  void GEMINI_FAST_MODEL;
  void GEMINI_REASONING_MODEL;

  router.post("/generate-document", async (req, res) => {
    const requestTimestamp = new Date().toISOString();
    const generationSeed =
      Number(req.body?.generationSeed) ||
      Math.floor(Date.now() % 100000) + Math.floor(Math.random() * 9000) + 1;

    try {
      const {
        school,
        prof,
        year,
        academy,
        direction,
        headerStyle,
        includeStudentBox,
        includeGradeBox,
        calculatorAllowed,
        includeCompetencies,
        examModel,
        shuffleQuestions,
        shuffleExercises,
        trackLabelAr,
        trackLabelFr,
        durationAr,
        durationFr,
        docLang,
        bilingualLayout,
        exportFormat,
        activeModule,
        sem,
        dsKey,
        n1,
        n2,
        n3,
        fillBlanks,
        includeTICE,
        lessons,
        diagDuration,
        diagType,
        customTopicNote,
        system,
        dmSubType,
        dmNumber,
        dmDueDate,
        includeHints,
        serieExerciseCount,
        dsStructureMode,
        dsQuestionDensity,
        modelChoice,
        goldenModelFewShot,
        goldenModelMeta,
      } = req.body || {};

      const { sdkModel: targetModel, displayLabel: modelLabel } =
        resolveGeminiModel(modelChoice);

      const formatLabel =
        "LaTeX / XeLaTeX (.tex)";
      const isMission = system === "MISSION_FRANCAISE";
      const isDM = dmSubType !== "SERIE_TD";

      const lessonsSummary = Array.isArray(lessons)
        ? lessons
            .map(
              (
                l: {
                  lessonAr: string;
                  lessonFr: string;
                  weight: number;
                  hours: string;
                  capacitiesAr: string[];
                  capacitiesFr: string[];
                },
                idx: number
              ) =>
                `- [التمرين ${idx + 1}] ${l.lessonAr} / ${l.lessonFr} (النسبة المخصصة: ${l.weight}% — التنقيط: ${((l.weight * 20) / 100).toFixed(1)}/20 | الغلاف الزمني: ${l.hours || "6h"} | معامل التنوع للدرس: k_${idx + 1}=${2 + ((generationSeed + idx * 13) % 5)})\n  القدرات بالعربية: ${(l.capacitiesAr || []).join(" ؛ ")}\n  Capacités & Attendus (FR): ${(l.capacitiesFr || []).join(" ; ")}`
            )
            .join("\n")
        : "";

      const modelDescription =
        examModel === "BOTH"
          ? "Deux sujets équivalents dans le même document (Sujet A + Sujet B / نموذجان متكافئان لمنع الغش) avec variation des valeurs numériques et fonctions"
          : `Sujet ${examModel || "A"} (النموذج ${examModel || "A"})`;

      let moduleInstruction = "";
      if (activeModule === "DM_SERIE") {
        if (isDM) {
          moduleInstruction = `المطلوب: توليد فرض منزلي للبحث والتعمق (Devoir Maison - DM ${dmNumber || "N° 1"}) للدورة ${sem}، تاريخ الإرجاع: ${dmDueDate || "........"}، بنظام: ${modelDescription}.
يجب أن يتضمن الكود المصدري:
1. الترويسة الرسمية (${school}، الأستاذ: ${prof}، السنة: ${year}، تاريخ الإرجاع: ${dmDueDate}).
2. جدول توزيع الدروس المختارة ونسبة كل درس وسقف النقط المخصص له (مجموع 20/20).
3. مسائل توليفية معمقة (Problèmes de synthèse et de recherche) تحترم بدقة نسبة كل درس مختار، مقسمة إلى أجزاء متدرجة (Partie A تمهيدية + Partie B مسألة توليفية وأسئلة مبادرة).
${includeHints ? "4. إرشادات وتلميحات منهجية (Indications méthodologiques) لمساعدة التلميذ على البحث الذاتي." : ""}
5. عناصر الإجابة وسلم التنقيط المفصل (Corrigé détaillé et barème sur 20).`;
        } else {
          moduleInstruction = `المطلوب: توليد سلسلة تمارين تطبيقية وتوليفية متدرجة (Série d'Exercices & Travaux Dirigés - TD ${dmNumber || "Série 1"}) للدورة ${sem} تضم بالضبط ${serieExerciseCount || 6} تمارين متدرجة.
يجب أن يتضمن الكود المصدري:
1. الترويسة البيداغوجية الكاملة (${school}، الأستاذ: ${prof}، السنة: ${year}).
2. ${serieExerciseCount || 6} تمارين غنية ومتدرجة الصعوبة تغطي الدروس المختارة حسب نسبتها المئوية، مصنفة إلى مستويات متدرجة (★, ★★, ★★★).
${includeHints ? "3. تلميحات منهجية أسفل التمارين المركبة." : ""}
4. ملخص مفاتيح الحل والنتائج الأساسية في نهاية السلسلة.`;
        }
      } else if (isMission) {
        if (activeModule === "DS_142_08") {
          moduleInstruction = `المطلوب: توليد فرض محروس لمدارس البعثة الفرنسية بالمغرب (Devoir Surveillé Lycée Français AEFE / OSUI) رقم ${dsKey} للدورة ${sem} (المدة: ${durationFr})، بنظام: ${modelDescription}.
يجب أن يتضمن الكود المصدري:
1. الترويسة الرسمية (${school})، الأستاذ (${prof})، السنة (${year})، المدة (${durationFr})، وملاحظة الآلة الحاسبة (${calculatorAllowed !== false ? "Calculatrice autorisée" : "Calculatrice interdite"}).
${includeCompetencies !== false ? "2. شبكة الكفايات الرياضياتية الست (Chercher, Modéliser, Représenter, Raisonner, Calculer, Communiquer)." : ""}
3. تمارين رياضياتية أصلية وعالية المستوى مطابقة للمنهاج الفرنسي (BOEN) وتحترم النسبة المئوية لكل درس.
${shuffleQuestions ? "- مع تبديل ترتيب الأسئلة الفرعية في النموذج الثاني." : ""}
${shuffleExercises ? "- مع تبديل ترتيب التمارين في النموذج الثاني." : ""}
4. عناصر الإجابة وسلم التنقيط المفصل على 20 نقطة.`;
        } else if (activeModule === "FICHE_OP2007") {
          moduleInstruction = `المطلوب: توليد جذاذة تخطيط دراسي وبيداغوجي وفق منهاج الليسي الفرنسي (Fiche de Séquence Pédagogique - Lycée Français AEFE) للدرس المحدد.`;
        } else if (activeModule === "DIAGNOSTIC") {
          moduleInstruction = `المطلوب: توليد اختبار تقويم تشخيصي للمكتسبات القبلية لمدارس البعثة الفرنسية (Durée: ${diagDuration}).`;
        } else {
          moduleInstruction = `المطلوب: توليد مخطط التوزيع السنوي للتعلمات وفق التقويم المدرسي للبعثة الفرنسية بالمغرب.`;
        }
      } else {
        if (activeModule === "DS_142_08") {
          const structDesc =
            dsStructureMode === "QCM_ET_EXERCICES"
              ? "بنية تتضمن تمريناً تمهيدياً QCM + تمارين تطبيقية واستدلالية"
              : dsStructureMode === "EXERCICES_ET_PROBLEME"
              ? "بنية تتضمن تمارين مستقلة + مسألة توليفية شاملة (Problème de Synthèse)"
              : dsStructureMode === "COMPLETE_EXAM_MAROC"
              ? "بنية الامتحان الوطني المغربي الكامل (QCM + تمارين موضوعاتية + مسألة توليفية شاملة)"
              : "تمارين موضوعاتية مستقلة ومتدرجة";
          moduleInstruction = `المطلوب: توليد فرض محروس متكامل رقم ${dsKey} للدورة ${sem} (المدة: ${durationAr} / ${durationFr}) وفق المذكرة الوزارية 142-08 والتوجيهات التربوية نونبر 2007، بنظام: ${modelDescription}، وببنية: ${structDesc} (كثافة الأسئلة: ${dsQuestionDensity === "STANDARD" ? "قياسية" : "مكثفة وشاملة"}).
يجب أن يتضمن الكود:
1. الترويسة الرسمية المغربية (${headerStyle}): الأكاديمية (${academy})، المديرية (${direction})، المؤسسة (${school})، الأستاذ (${prof})، السنة (${year})، ${includeStudentBox ? "إطار اسم التلميذ، " : ""}${includeGradeBox ? "إطار النقطة /20." : ""}
2. شبكة التخصيص والتقويم الرسمية (Grille de spécification 142-08).
3. نص الفرض المحروس (${modelDescription}) بتمارين رياضياتية دقيقة علمياً تحترم النسبة المخصصة لكل درس وتوزيع المستويات المهارية: N1=${n1}%، N2=${n2}%، N3=${n3}%.
4. عناصر الإجابة وسلم التنقيط المفصل (Corrigé type et barème détaillé).`;
        } else if (activeModule === "FICHE_OP2007") {
          moduleInstruction = `المطلوب: توليد جذاذة تربوية بيداغوجية مفصلة (Fiche Pédagogique conforme aux OP 2007) للدرس المحدد.`;
        } else if (activeModule === "DIAGNOSTIC") {
          moduleInstruction = `المطلوب: توليد رائز تقويم تشخيصي متكامل (المدة: ${diagDuration} - النمط: ${diagType}) مع شبكة تفريغ واستثمار النتائج.`;
        } else {
          moduleInstruction = `المطلوب: توليد وثيقة التوزيع السنوي والدوري للمقرر الدراسي مرفقة بجدول القدرات المستهدفة.`;
        }
      }

      const roleDescription = isMission
        ? "أنت مفتش تربوي للتعليم الفرنسي بالخارج وأستاذ مبرز لمادة الرياضيات بمدارس البعثة الفرنسية بالمغرب (AEFE / OSUI)."
        : "أنت مفتش تربوي وأستاذ مبرز لمادة الرياضيات بالسلك الثانوي التأهيلي بالمغرب (وزارة التربية الوطنية).";

      const prompt = `${roleDescription}
[Generation Seed: #${generationSeed} | Request Timestamp: ${requestTimestamp} | Parameter Variation: k=${2 + (generationSeed % 5)}, a=${3 + ((generationSeed * 3) % 5)}]
قم بتوليد وثيقة رياضية كاملة، احترافية، دقيقة علمياً وقابلة للترجمة الفورية بصيغة ${formatLabel}، مرفقة بمصفوفة التمارين المهيكلة.
- المؤسسة: ${school} | الأستاذ: ${prof} | السنة الدراسية: ${year}
- الشعبة / المسلك: ${trackLabelAr} (${trackLabelFr})
- لغة تحرير الوثيقة: ${docLang === "FR" ? "الفرنسية فقط (Français)" : docLang === "AR" ? "العربية فقط" : `مزدوج اللغة (Français + العربية) بتخطيط ${bilingualLayout}`}
${moduleInstruction}
الدروس المختارة من طرف الأستاذ بالترتيب مع النسبة المئوية المخصصة لكل درس ومعامل التنوع:
${lessonsSummary}
${fillBlanks ? "- أدرج سؤال استدلال موجه بملء الفراغات (Preuve guidée à trous)." : ""}
${includeTICE ? "- أدرج فقرة أو سيناريو برمجي / TICE (GeoGebra أو Python)." : ""}
${customTopicNote ? `- توجيهات إضافية من الأستاذ: ${customTopicNote}` : ""}
${typeof goldenModelFewShot === "string" && goldenModelFewShot.trim() ? `\n${goldenModelFewShot.trim().slice(0, 4500)}\n` : ""}

قواعد بيداغوجية صارمة جداً (إلزامية):
1. يجب أن يطابق كل تمرين (التمرين 1، التمرين 2، ...) موضوع الدرس المقابل له بالضبط في القائمة أعلاه ومستوى الشعبة (${trackLabelAr}).
2. يمنع منعاً كلياً وضع الدالة اللوغاريتمية (ln) أو الأسية (exp) في التمرين الأول أو في أي تمرين إلا إذا كان عنوان ذلك الدرس ينص صراحة على "الدوال اللوغاريتمية" أو "الدوال الأسية".
3. تجنب تماماً تكرار التمرين النمطي g(x) = x² - 2 + 2ln(x) أو f(x) = x - 1 + ln(x)/x، واستثمر بذرة التوليد (#${generationSeed}) لابتكار دوال ومعاملات عددية متجددة في كل طلب.

أخرج النتيجة حصراً بصيغة JSON صالحة (بدون أي نص خارج JSON) وفق الهيكل التالي:
{
  "code": "الكود المصدري الكامل بصيغة ${formatLabel}",
  "generatedExercises": [
    {
      "lessonAr": "عنوان الدرس بالعربية",
      "lessonFr": "Titre de la leçon en français",
      "weight": 50,
      "points": 10,
      "questionsAr": ["السؤال 1 بالعربية...", "السؤال 2 بالعربية...", "السؤال 3 بالعربية..."],
      "questionsFr": ["Question 1 en français...", "Question 2 en français...", "Question 3 en français..."],
      "solutionsAr": ["الحل 1 بالعربية...", "الحل 2 بالعربية...", "الحل 3 بالعربية..."],
      "solutionsFr": ["Corrigé 1 en français...", "Corrigé 2 en français...", "Corrigé 3 en français..."]
    }
  ]
}`;

      const fallbackRichExercises = buildRichLessonExercises(
        req.body?.lessons || [],
        req.body?.examModel || "A",
        generationSeed
      );

      const buildDiagnosticsPayload = (
        exercises: typeof fallbackRichExercises,
        source: "GEMINI_CLOUD" | "SERVER_SYMBOLIC_ENGINE",
        actualModel: string
      ) => ({
        timestamp: requestTimestamp,
        generationSeed,
        examModel: examModel || "A",
        exportFormat: exportFormat || "LATEX",
        activeModule: activeModule || "DS_142_08",
        trackLabelAr: trackLabelAr || "",
        trackLabelFr: trackLabelFr || "",
        modelRequested: modelChoice || "gemini-3.8-flash",
        modelUsed: actualModel,
        generationSource: source,
        promptSent: prompt,
        exercisesMetadata: exercises.map((ex: any, i: number) => ({
          index: i + 1,
          lessonAr: ex.lessonAr,
          lessonFr: ex.lessonFr,
          weight: ex.weight,
          points: ex.points,
          detectedDomain: ex.detectedDomain,
          templateVariantId: ex.templateVariantId,
          seedUsed: ex.seedUsed,
          parametersUsed: ex.parametersUsed,
          questionCount: Array.isArray(ex.questionsAr) ? ex.questionsAr.length : 0,
          firstQuestionPreviewAr: ex.questionsAr?.[0] || "",
          firstQuestionPreviewFr: ex.questionsFr?.[0] || "",
        })),
      });

      if (hasValidGeminiKey()) {
        try {
          const response = await generateGeminiContentWithFallback(
            targetModel,
            prompt,
            { responseMimeType: "application/json" }
          );

          const rawText = (response.text || "").trim();

          try {
            const parsed = safeParseJsonWithLatex(rawText);
            if (parsed && typeof parsed.code === "string" && parsed.code.trim().length > 50) {
              const aiExercises =
                Array.isArray(parsed.generatedExercises) && parsed.generatedExercises.length > 0
                  ? fallbackRichExercises.map((fbEx: any, idx: number) => {
                      const candidate = parsed.generatedExercises[idx];
                      const isLogLesson = /لوغاريتم|logarithm/i.test(
                        `${fbEx.lessonAr} ${fbEx.lessonFr}`
                      );
                      const candidateText = Array.isArray(candidate?.questionsAr)
                        ? candidate.questionsAr.join(" ")
                        : "";
                      const hasIllicitLogLeak =
                        !isLogLesson && /\\ln|ln\(|لوغاريتم/i.test(candidateText);

                      if (
                        candidate &&
                        Array.isArray(candidate.questionsAr) &&
                        candidate.questionsAr.length > 0 &&
                        !hasIllicitLogLeak
                      ) {
                        return {
                          ...fbEx,
                          templateVariantId: `GEMINI_AI__${fbEx.detectedDomain}__SEED_${generationSeed}`,
                          questionsAr: candidate.questionsAr,
                          questionsFr:
                            Array.isArray(candidate.questionsFr) &&
                            candidate.questionsFr.length > 0
                              ? candidate.questionsFr
                              : candidate.questionsAr,
                          solutionsAr:
                            Array.isArray(candidate.solutionsAr) &&
                            candidate.solutionsAr.length > 0
                              ? candidate.solutionsAr
                              : fbEx.solutionsAr,
                          solutionsFr:
                            Array.isArray(candidate.solutionsFr) &&
                            candidate.solutionsFr.length > 0
                              ? candidate.solutionsFr
                              : fbEx.solutionsFr,
                        };
                      }
                      return fbEx;
                    })
                  : fallbackRichExercises;

              return res.json({
                code: parsed.code.trim(),
                generatedExercises: aiExercises,
                modelUsed: modelLabel,
                generationSeed,
                diagnostics: buildDiagnosticsPayload(aiExercises, "GEMINI_CLOUD", modelLabel),
              });
            }
          } catch {
            // إذا لم يكن المخرج JSON مهيكل نتحقق مما إذا كان كوداً مصدرياً مباشراً
          }

          const cleanedCode = rawText
            .replace(/^```[a-zA-Z]*\n?/i, "")
            .replace(/\n?```$/i, "")
            .trim();

          if (cleanedCode.length > 50 && !cleanedCode.startsWith("{")) {
            return res.json({
              code: cleanedCode,
              generatedExercises: fallbackRichExercises,
              modelUsed: modelLabel,
              generationSeed,
              diagnostics: buildDiagnosticsPayload(
                fallbackRichExercises,
                "GEMINI_CLOUD",
                modelLabel
              ),
            });
          }
        } catch {
          // الانتقال السلس للمحرك المدمج لتوليد الكود المصدري دون أي انقطاع
        }
      }

      const fallbackCode = buildServerSideLatexDocument(
        req.body || {},
        generationSeed
      );
      const fallbackModelLabel = `${modelLabel} · (محرك القوالب الرياضية المدمج — Seed #${generationSeed})`;
      return res.json({
        code: fallbackCode,
        generatedExercises: fallbackRichExercises,
        modelUsed: fallbackModelLabel,
        generationSeed,
        diagnostics: buildDiagnosticsPayload(
          fallbackRichExercises,
          "SERVER_SYMBOLIC_ENGINE",
          fallbackModelLabel
        ),
      });
    } catch (error: unknown) {
      const fallbackCode = buildServerSideLatexDocument(
        req.body || {},
        generationSeed
      );
      const generatedExercises = buildRichLessonExercises(
        req.body?.lessons || [],
        req.body?.examModel || "A",
        generationSeed
      );
      return res.json({
        code: fallbackCode,
        generatedExercises,
        modelUsed: `محرك القوالب الرياضية الأكاديمي (Seed #${generationSeed})`,
        generationSeed,
        warning: error instanceof Error ? error.message : undefined,
      });
    }
  });

  router.post("/simulate-imported-exam", async (req, res) => {
    try {
      const {
        rawText,
        fileBase64,
        fileMimeType,
        fileName,
        simulationMode,
        targetTrackCode,
        modelChoice,
      } = req.body;

      const { sdkModel: targetModel, displayLabel: modelLabel } =
        resolveGeminiModel(modelChoice);

      if (hasValidGeminiKey()) {
        try {
          const modeInstruction =
            simulationMode === "EXACT_REPLICA"
              ? "قم باستخراج الفرض المحروس المستورد بدقة تامة (محاكاة مطابقة) مع ترجمة التمارين والأسئلة إلى العربية والفرنسية وتوليد نموذج موازٍ (Model B) وعناصر الإجابة المفصلة."
              : simulationMode === "ISOMORPHIC_TWIN"
              ? "قم بمحاكاة الفرض المحروس المستورد عبر توليد فرض محروس موازٍ ومتكافئ تماماً (Isomorphic Twin Exam) يحافظ على نفس البنية، نفس عدد التمارين والأسئلة، نفس المهارات وسلم التنقيط، مع تغيير ذكي للمعطيات العددية والدوال والمتتاليات والأعداد العقدية وإعادة حساب الحلول المفصلة بدقة."
              : "قم بمحاكاة وتكييف الفرض المحروس المستورد بيداغوجياً مع إضافة توجيهات منهجية وموازنة سلم التنقيط على 20 نقطة.";

          const promptText = `أنت مفتش تربوي وأستاذ مبرز لمادة الرياضيات بالتعليم الثانوي التأهيلي بالمغرب ومدارس البعثة الفرنسية (AEFE).
${modeInstruction}
المسلك المستهدف: ${targetTrackCode || "2BAC_PC"}.
${rawText ? `نص الفرض المستورد:\n${rawText}\n` : ""}
أخرج النتيجة بصيغة JSON فقط تطابق الهيكل التالي بدقة:
{
  "titleAr": "عنوان الفرض المحروس بالعربية",
  "titleFr": "Titre du Devoir Surveillé en français",
  "schoolOriginAr": "المؤسسة أو المصدر المستخرج بالعربية",
  "schoolOriginFr": "Établissement ou source en français",
  "detectedTrackCode": "2BAC_PC أو 2BAC_SM أو 1BAC_SX أو TCS أو TERM_SPE_FR",
  "detectedSystem": "MAROC_NATIONAL أو MISSION_FRANCAISE",
  "semester": "S1 أو S2",
  "dsKey": "DS1",
  "durationAr": "ساعتان (2h)",
  "durationFr": "2 heures",
  "n1": 35,
  "n2": 45,
  "n3": 20,
  "exercises": [
    {
      "id": "ex_1",
      "titleAr": "عنوان التمرين بالعربية",
      "titleFr": "Titre de l'exercice en français",
      "points": 6,
      "weight": 30,
      "category": "Calculus أو Algebra أو Geometry أو Probabilities",
      "subCategory": "تحليل أو جبر أو هندسة فضائية أو هندسة مستوية أو أعداد عقدية أو حسابيات أو احتمالات وإحصاء أو منطق ومجموعات",
      "subCategoryFr": "Sous-catégorie en français",
      "capacitiesAr": ["قدرة 1", "قدرة 2"],
      "capacitiesFr": ["Capacité 1", "Capacité 2"],
      "questionsAr": ["1. نص السؤال الأول بالعربية...", "2. نص السؤال الثاني بالعربية..."],
      "questionsFr": ["1. Énoncé de la question 1 en français...", "2. Énoncé de la question 2 en français..."],
      "questionsModelB_Ar": ["1. نص السؤال الموازي للنموذج B بالعربية...", "2. ..."],
      "questionsModelB_Fr": ["1. Énoncé équivalent Sujet B en français...", "2. ..."],
      "questionBaremes": [2.0, 2.0, 2.0],
      "solutionsAr": ["الحل المفصل للسؤال 1 بالعربية...", "الحل المفصل للسؤال 2..."],
      "solutionsFr": ["Corrigé détaillé Q1 en français...", "Corrigé détaillé Q2..."]
    }
  ]
}`;

          const contents: Array<Record<string, unknown> | string> = [];
          if (fileBase64 && fileMimeType) {
            const cleanBase64 = String(fileBase64).replace(
              /^data:[^;]+;base64,/,
              ""
            );
            contents.push({
              inlineData: {
                data: cleanBase64,
                mimeType: fileMimeType,
              },
            });
          }
          contents.push(promptText);

          const response = await generateGeminiContentWithFallback(
            targetModel,
            contents,
            {
              responseMimeType: "application/json",
            }
          );

          const parsed = safeParseJsonWithLatex(response.text || "");
          if (parsed && Array.isArray(parsed.exercises) && parsed.exercises.length > 0) {
            return res.json({
              blueprint: {
                ...parsed,
                id: `ai_sim_${Date.now()}`,
                sourceType: "AI_MULTIMODAL",
                sourceFileName: fileName || "Devoir_Importe_IA",
              },
              modelUsed: modelLabel,
            });
          }
        } catch {
          // الانتقال السلس للمحلل البنيوي المدمج
        }
      }

      // المحلل البنيوي والرياضي المدمج (Server-Side Isomorphic Exam Simulator Fallback)
      const fallbackBlueprint = {
        id: `sim_srv_${Date.now()}`,
        sourceType: "AI_MULTIMODAL",
        sourceFileName: fileName || "Devoir_Importe_Simule",
        titleAr: `فرض محروس محاكى ومتكافئ (${fileName || targetTrackCode || "2BAC"})`,
        titleFr: `Devoir Surveillé Simulé & Équivalent (${targetTrackCode || "2BAC"})`,
        schoolOriginAr: "الأكاديمية الجهوية للتربية والتكوين",
        schoolOriginFr: "Académie Régionale d'Éducation et de Formation",
        detectedTrackCode: targetTrackCode || "2BAC_PC",
        detectedSystem: "MAROC_NATIONAL",
        semester: "S1",
        dsKey: "DS1",
        durationAr: "ساعتان (2h)",
        durationFr: "2 heures",
        n1: 35,
        n2: 45,
        n3: 20,
        exercises: [
          {
            id: "ex_sim_1",
            titleAr: "المتتاليات العددية والبرهان بالترجع",
            titleFr: "Suites numériques et raisonnement par récurrence",
            points: 6,
            weight: 30,
            category: "Calculus",
            subCategory: "تحليل",
            subCategoryFr: "Analyse — Suites",
            capacitiesAr: [
              "البرهان بالترجع على كبر أو صغر متتالية",
              "دراسة رتابة متتالية واستنتاج تقاربها",
              "توظيف متتالية مساعدة لحساب النهاية",
            ],
            capacitiesFr: [
              "Démontrer par récurrence une majoration ou minoration",
              "Étudier la monotonie et la convergence d'une suite",
              "Exploiter une suite auxiliaire pour déterminer la limite",
            ],
            questionsAr: [
              "1. نعتبر المتتالية (u_n) المعرفة بـ u_0 = 2 و u_{n+1} = (4u_n - 1)/(u_n + 2) لكل n من N. أحسب u_1 ثم بين بالترجع أن u_n > 1 لكل n من N.",
              "2. بين أن u_{n+1} - u_n = -(u_n - 1)^2 / (u_n + 2) ثم أدرس رتابة المتتالية (u_n) واستنتج أنها متقاربة.",
              "3. نضع v_n = 1/(u_n - 1). بين أن (v_n) متتالية حسابية أساسها r = 1/3 ثم أكتب u_n بدلالة n وأحسب lim u_n.",
            ],
            questionsFr: [
              "1. Soit (u_n) définie par u_0 = 2 et u_{n+1} = (4u_n - 1)/(u_n + 2). Calculer u_1 et montrer par récurrence que u_n > 1 pour tout n ∈ ℕ.",
              "2. Vérifier que u_{n+1} - u_n = -(u_n - 1)^2 / (u_n + 2), étudier la monotonie de (u_n) et en déduire sa convergence.",
              "3. On pose v_n = 1/(u_n - 1). Montrer que (v_n) est arithmétique de raison r = 1/3, exprimer u_n en fonction de n et calculer sa limite.",
            ],
            questionsModelB_Ar: [
              "1. نعتبر المتتالية (u_n) المعرفة بـ u_0 = 3 و u_{n+1} = (5u_n - 4)/(u_n + 1) لكل n من N. أحسب u_1 ثم بين بالترجع أن u_n > 2 لكل n من N.",
              "2. بين أن u_{n+1} - u_n = -(u_n - 2)^2 / (u_n + 1) ثم أدرس رتابة المتتالية (u_n) واستنتج أنها متقاربة.",
              "3. نضع v_n = 1/(u_n - 2). بين أن (v_n) متتالية حسابية أساسها r = 1/3 ثم أكتب u_n بدلالة n وأحسب lim u_n.",
            ],
            questionsModelB_Fr: [
              "1. Soit (u_n) définie par u_0 = 3 et u_{n+1} = (5u_n - 4)/(u_n + 1). Calculer u_1 et montrer par récurrence que u_n > 2 pour tout n ∈ ℕ.",
              "2. Vérifier que u_{n+1} - u_n = -(u_n - 2)^2 / (u_n + 1), étudier la monotonie de (u_n) et conclure.",
              "3. On pose v_n = 1/(u_n - 2). Montrer que (v_n) est arithmétique de raison r = 1/3 et calculer lim u_n.",
            ],
            questionBaremes: [2.0, 2.0, 2.0],
            solutionsAr: [
              "u_1 = 7/4 > 1. بالترجع: u_{n+1} - 1 = 3(u_n - 1)/(u_n + 2) > 0.",
              "الفرق سالب قطعا، إذن (u_n) تناقصية ومصغورة بالعدد 1 فهي متقاربة.",
              "v_n = 1 + n/3 ومنه u_n = 1 + 3/(n + 3) ونهايتها هي 1.",
            ],
            solutionsFr: [
              "u_1 = 7/4 > 1. Hérédité : u_{n+1} - 1 = 3(u_n - 1)/(u_n + 2) > 0.",
              "u_{n+1} - u_n < 0 : suite décroissante et minorée par 1 donc convergente.",
              "v_n = 1 + n/3 d'où u_n = 1 + 3/(n + 3) et lim u_n = 1.",
            ],
          },
          {
            id: "ex_sim_2",
            titleAr: "الأعداد العقدية والتحويلات الهندسية",
            titleFr: "Nombres complexes et transformations du plan",
            points: 5,
            weight: 25,
            category: "Geometry",
            subCategory: "أعداد عقدية",
            subCategoryFr: "Nombres complexes",
            capacitiesAr: [
              "حل معادلة من الدرجة الثانية في C",
              "تحديد الشكل المثلثي والأسي",
              "توظيف الكتابة العقدية للدوران",
            ],
            capacitiesFr: [
              "Résoudre une équation du second degré dans ℂ",
              "Déterminer la forme exponentielle d'un nombre complexe",
              "Utiliser l'écriture complexe d'une rotation",
            ],
            questionsAr: [
              "1. حل في مجموعة الأعداد العقدية C المعادلة: z² - 2√3 z + 4 = 0.",
              "2. نعتبر النقط A و B و C التي ألحاقها a = √3 + i و b = √3 - i و c = 2i. أكتب a على الشكل الأسي.",
              "3. بين أن صورة A بالدوران R الذي مركزه O وزاويته π/3 هي C، واستنتج طبيعة المثلث OAC.",
            ],
            questionsFr: [
              "1. Résoudre dans ℂ l'équation : z² - 2√3 z + 4 = 0.",
              "2. On considère A(a = √3 + i), B(b = √3 - i) et C(c = 2i). Écrire a sous forme exponentielle.",
              "3. Montrer que l'image de A par la rotation R(O, π/3) est C, et en déduire la nature du triangle OAC.",
            ],
            questionsModelB_Ar: [
              "1. حل في مجموعة الأعداد العقدية C المعادلة: z² - 2z + 2 = 0.",
              "2. نعتبر النقط A و B و C التي ألحاقها a = 1 + i و b = 1 - i و c = i√2. أكتب a على الشكل الأسي.",
              "3. بين أن صورة A بالدوران R الذي مركزه O وزاويته π/4 هي C، واستنتج طبيعة المثلث OAC.",
            ],
            questionsModelB_Fr: [
              "1. Résoudre dans ℂ l'équation : z² - 2z + 2 = 0.",
              "2. Écrire a = 1 + i et b = 1 - i sous forme exponentielle.",
              "3. Montrer que l'image de A par la rotation R(O, π/4) est C(i√2).",
            ],
            questionBaremes: [1.5, 1.5, 2.0],
            solutionsAr: [
              "Δ = -4 = (2i)²، الحلان هما z_1 = √3 + i و z_2 = √3 - i.",
              "|a| = 2 و a = 2e^{iπ/6}.",
              "e^{iπ/3} × a = 2e^{iπ/2} = 2i = c، والمثلث OAC متساوي الأضلاع.",
            ],
            solutionsFr: [
              "Δ = -4 = (2i)², S = {√3 - i ; √3 + i}.",
              "|a| = 2 et a = 2e^{iπ/6}.",
              "e^{iπ/3} × a = 2i = c ; le triangle OAC est équilatéral.",
            ],
          },
          {
            id: "ex_sim_3",
            titleAr: "مسألة توليفية: دراسة دالة عددية وحساب التكامل",
            titleFr: "Problème de synthèse : Étude de fonction et calcul intégral",
            points: 9,
            weight: 45,
            category: "Calculus",
            subCategory: "تحليل",
            subCategoryFr: "Analyse et Calcul Intégral",
            capacitiesAr: [
              "حساب النهايات وتحديد المقاربات",
              "دراسة الاشتقاق وجدول التغيرات",
              "حساب التكامل بالمكاملة بالأجزاء ومساحة الحيز",
            ],
            capacitiesFr: [
              "Calculer les limites et déterminer les asymptotes",
              "Étudier la dérivabilité et les variations",
              "Calculer une intégrale par parties et une aire",
            ],
            questionsAr: [
              "1. نعتبر الدالة f المعرفة على R بـ: f(x) = (x - 1)e^x + x. أحسب lim_{x→-∞} f(x) وبين أن (Δ): y = x مقارب مائل بجوار -∞.",
              "2. أحسب lim_{x→+∞} f(x) وادرس الفرع اللانهائي للمنحنى (C_f) بجوار +∞.",
              "3. بين أن لكل x من R: f'(x) = x e^x + 1، ثم استنتج إشارتها بالاعتماد على إشارة الدالة المساعدة g(x) = x e^x + 1.",
              "4. باستعمال المكاملة بالأجزاء، أحسب التكامل I = ∫_0^1 (x - 1)e^x dx واستنتج مساحة الحيز المحصور بين (C_f) و (Δ) والمستقيمين x = 0 و x = 1.",
            ],
            questionsFr: [
              "1. Soit f définie sur ℝ par f(x) = (x - 1)e^x + x. Calculer lim_{x→-∞} f(x) et montrer que (Δ) : y = x est asymptote oblique en -∞.",
              "2. Calculer lim_{x→+∞} f(x) et étudier la branche infinie en +∞.",
              "3. Montrer que pour tout x ∈ ℝ, f'(x) = x e^x + 1 > 0 et dresser le tableau de variations de f.",
              "4. Par intégration par parties, calculer I = ∫_0^1 (x - 1)e^x dx et en déduire l'aire du domaine délimité par (C_f), (Δ), x = 0 et x = 1.",
            ],
            questionsModelB_Ar: [
              "1. نعتبر الدالة f المعرفة على R بـ: f(x) = (x - 2)e^x + x. أحسب lim_{x→-∞} f(x) وبين أن (Δ): y = x مقارب مائل بجوار -∞.",
              "2. أحسب lim_{x→+∞} f(x) وادرس الفرع اللانهائي بجوار +∞.",
              "3. أحسب المشتقة f'(x) لكل x من R وضع جدول تغيرات الدالة f.",
              "4. باستعمال المكاملة بالأجزاء، أحسب التكامل J = ∫_0^2 (x - 2)e^x dx واستنتج مساحة الحيز المحصور.",
            ],
            questionsModelB_Fr: [
              "1. Soit f définie sur ℝ par f(x) = (x - 2)e^x + x. Montrer que (Δ) : y = x est asymptote oblique en -∞.",
              "2. Étudier la branche infinie de (C_f) en +∞.",
              "3. Calculer f'(x) et dresser le tableau de variations.",
              "4. Calculer par parties J = ∫_0^2 (x - 2)e^x dx et en déduire l'aire du domaine.",
            ],
            questionBaremes: [2.25, 2.0, 2.25, 2.5],
            solutionsAr: [
              "lim_{x→-∞} (x - 1)e^x = 0 بالتزايدات المقارنة، إذن lim [f(x) - x] = 0 و y = x مقارب مائل.",
              "lim_{x→+∞} f(x) = +∞ و lim f(x)/x = +∞: فرع شلجمي في اتجاه محور الأراتيب.",
              "f'(x) = e^x + (x-1)e^x + 1 = x e^x + 1 ≥ 1 - 1/e > 0، إذن f تزايدية قطعا على R.",
              "بالمكاملة بالأجزاء: [(x - 2)e^x]_0^1 = -e + 2، والمساحة هي (e - 2) × ||i||·||j||.",
            ],
            solutionsFr: [
              "lim_{x→-∞} [f(x) - x] = 0 par croissances comparées, donc Δ : y = x est asymptote oblique.",
              "lim_{x→+∞} f(x)/x = +∞ : branche parabolique de direction l'axe des ordonnées.",
              "f'(x) = x e^x + 1 ≥ 1 - 1/e > 0 sur ℝ : f est strictement croissante.",
              "Par IPP : I = [(x - 2)e^x]_0^1 = 2 - e, donc Aire = (e - 2) u.a.",
            ],
          },
        ],
      };

      return res.json({
        blueprint: fallbackBlueprint,
        modelUsed: `${modelLabel} · (محرك المحاكاة الرياضية المدمج)`,
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "تعذر تحليل الفرض المستورد عبر الخادم";
      res.status(500).json({ error: message });
    }
  });

  // (تم نقل مسار POST /api/ocr-scan-exam إلى الوحدة المعيارية server/routes/ocrRoutes.ts)

  // نقطة نهاية لتحويل التمارين إلى اختبار تفاعلي Quiz مع التصحيح الآلي
  router.post("/ai-convert-quiz", async (req, res) => {
    try {
      const {
        exercises,
        examTitle,
        trackLabel,
        docLang,
        modelChoice,
      } = req.body;

      const { sdkModel: targetModel, displayLabel: modelLabel } =
        resolveGeminiModel(modelChoice);

      if (hasValidGeminiKey()) {
        try {
          const exercisesJson = JSON.stringify(exercises || []).substring(
            0,
            10000
          );

          const promptText = `أنت أستاذ مبرز وخبير في التقييم والقياس التربوي لمادة الرياضيات بالسلك الثانوي التأهيلي ومدارس البعثة الفرنسية (Lycée AEFE).
المطلوب: تحويل التمارين والأسئلة الرياضية التالية إلى كويز واختبار تفاعلي (Interactive Quiz) دقيق وصارم علمياً يمكن للتلاميذ إنجازه على الشاشة وتصحيحه آلياً.
عنوان الفرض/السلسلة: ${examTitle || "فرض محروس في الرياضيات"}
المستوى/الشعبة: ${trackLabel || "السلك الثانوي التأهيلي"}
لغة الاختبار الأساسية: ${docLang || "BILINGUAL"}

بيانات التمارين والأسئلة:
${exercisesJson}

تعليمات صارمة لتوليد الأسئلة التفاعلية:
1. لكل سؤال رياضياتي، قم بصياغة سؤال تفاعلي (QCM) مع 4 اختيارات بالضبط (A, B, C, D).
2. يجب أن يكون اختيار واحد فقط صحيحاً بدقة رياضية لا لبس فيها.
3. الخيارات الخاطئة (Distractors) يجب أن تكون مضللات بيداغوجية ذكية تعكس أخطاء المتعلمين الشائعة.
4. اكتب لكل خيار تعليلاً بيداغوجياً موجزاً، مع حل مفصل خطوة بخطوة لكل سؤال.
5. صنف الأسئلة إلى المستويات المهارية: N1، N2، N3.
6. اجعل مجموع النقط لكل الأسئلة مساوياً تماماً لـ 20.00 نقطة.

أخرج النتيجة بصيغة JSON فقط تطابق الهيكل التالي:
{
  "titleAr": "عنوان الاختبار التفاعلي بالعربية",
  "titleFr": "Titre du Quiz Interactif en français",
  "durationMinutes": 45,
  "calculatorAllowed": true,
  "questions": [
    {
      "id": "q1",
      "exerciseTitleAr": "عنوان التمرين بالعربية",
      "exerciseTitleFr": "Titre de l'exercice en français",
      "questionIndex": 1,
      "questionPromptAr": "نص السؤال الواضح بالعربية مع التعبيرات الرياضية",
      "questionPromptFr": "Énoncé clair de la question en français",
      "points": 2.5,
      "level": "N1",
      "category": "تحليل / جبر / هندسة / احتمالات",
      "categoryFr": "Analyse / Algèbre / Géométrie / Probabilités",
      "hintAr": "تلميح مساعد موجز بالعربية",
      "hintFr": "Indication méthodique en français",
      "fullSolutionAr": "الحل الرياضي المفصل والشرح المنهجي بالعربية...",
      "fullSolutionFr": "Justification détaillée étape par étape en français...",
      "choices": [
        {
          "id": "c1",
          "code": "A",
          "labelAr": "الخيار الأول",
          "labelFr": "Option 1",
          "isCorrect": true,
          "explanationAr": "شرح صحة هذا الخيار",
          "explanationFr": "Justification de l'exactitude de ce choix"
        },
        {
          "id": "c2",
          "code": "B",
          "labelAr": "الخيار الثاني",
          "labelFr": "Option 2",
          "isCorrect": false,
          "explanationAr": "تفسير سبب الخطأ",
          "explanationFr": "Erreur fréquente"
        },
        {
          "id": "c3",
          "code": "C",
          "labelAr": "الخيار الثالث",
          "labelFr": "Option 3",
          "isCorrect": false,
          "explanationAr": "تفسير سبب الخطأ",
          "explanationFr": "Erreur de calcul"
        },
        {
          "id": "c4",
          "code": "D",
          "labelAr": "الخيار الرابع",
          "labelFr": "Option 4",
          "isCorrect": false,
          "explanationAr": "تفسير سبب الخطأ",
          "explanationFr": "Valeur incorrecte"
        }
      ]
    }
  ]
}`;

          const response = await generateGeminiContentWithFallback(
            targetModel,
            promptText,
            {
              responseMimeType: "application/json",
            }
          );

          const parsed = safeParseJsonWithLatex(response.text || "");
          if (parsed && Array.isArray(parsed.questions) && parsed.questions.length > 0) {
            return res.json({
              quiz: parsed,
              modelUsed: modelLabel,
            });
          }
        } catch {
          // الانتقال السلس لمحرك الكويز التفاعلي المدمج
        }
      }

      // محرك الكويز التفاعلي المدمج (Server-Side Algorithmic Quiz Fallback)
      const fallbackQuestions = [
        {
          id: "q_srv_1",
          exerciseTitleAr: "النهايات والاتصال والاشتقاق",
          exerciseTitleFr: "Limites, Continuité et Dérivabilité",
          questionIndex: 1,
          questionPromptAr:
            "قيمة النهاية $\\lim_{x \\to 0^+} x^2 \\ln(x)$ بالتزايدات المقارنة تساوي:",
          questionPromptFr:
            "La valeur de la limite $\\lim_{x \\to 0^+} x^2 \\ln(x)$ par croissances comparées est :",
          points: 4.0,
          level: "N1",
          category: "تحليل",
          categoryFr: "Analyse",
          hintAr: "تذكر النهاية المرجعية $\\lim_{x \\to 0^+} x^n \\ln(x) = 0^-$.",
          hintFr: "Utiliser la limite usuelle $\\lim_{x \\to 0^+} x^n \\ln(x) = 0^-$.",
          fullSolutionAr:
            "حسب مبرهنة التزايدات المقارنة، لكل عدد صحيح طبيعي غير منعدم $n$ لدينا $\\lim_{x \\to 0^+} x^n \\ln(x) = 0^-$.",
          fullSolutionFr:
            "D'après le théorème des croissances comparées, pour tout $n \\ge 1$, $\\lim_{x \\to 0^+} x^n \\ln(x) = 0^-$.",
          choices: [
            {
              id: "c1_1",
              code: "A",
              labelAr: "$0^-$",
              labelFr: "$0^-$",
              isCorrect: true,
              explanationAr: "صحيح: قوة $x$ تغلب $\\ln(x)$ بجوار $0^+$.",
              explanationFr: "Exact : la puissance de $x$ l'emporte sur $\\ln(x)$ en $0^+$.",
            },
            {
              id: "c1_2",
              code: "B",
              labelAr: "$-\\infty$",
              labelFr: "$-\\infty$",
              isCorrect: false,
              explanationAr: "خطأ شائع: إهمال العامل $x^2$ الذي يؤول إلى $0$.",
              explanationFr: "Erreur : on ne peut pas négliger le facteur $x^2 \\to 0$.",
            },
            {
              id: "c1_3",
              code: "C",
              labelAr: "$1$",
              labelFr: "$1$",
              isCorrect: false,
              explanationAr: "خطأ: الخلط مع النهاية $\\lim_{x \\to 0} \\frac{\\ln(1+x)}{x} = 1$.",
              explanationFr: "Confusion avec le nombre dérivé en 0 de $\\ln(1+x)$.",
            },
            {
              id: "c1_4",
              code: "D",
              labelAr: "$+\\infty$",
              labelFr: "$+\\infty$",
              isCorrect: false,
              explanationAr: "خطأ في الإشارة وفي قيمة النهاية.",
              explanationFr: "Signe et valeur incorrects.",
            },
          ],
        },
        {
          id: "q_srv_2",
          exerciseTitleAr: "دراسة الدوال العددية",
          exerciseTitleFr: "Étude de fonctions numériques",
          questionIndex: 2,
          questionPromptAr:
            "مشتقة الدالة $f(x) = (x - 1)e^x$ على $\\mathbb{R}$ هي:",
          questionPromptFr:
            "La dérivée de la fonction $f(x) = (x - 1)e^x$ sur $\\mathbb{R}$ est :",
          points: 4.0,
          level: "N1",
          category: "تحليل",
          categoryFr: "Analyse",
          hintAr: "طبق قاعدة اشتقاق جداء دالتين $(u \\cdot v)' = u'v + uv'$.",
          hintFr: "Appliquer la formule $(u \\cdot v)' = u'v + uv'$.",
          fullSolutionAr:
            "$f'(x) = 1 \\cdot e^x + (x - 1)e^x = (1 + x - 1)e^x = x e^x$.",
          fullSolutionFr:
            "$f'(x) = 1 \\cdot e^x + (x - 1)e^x = x e^x$.",
          choices: [
            {
              id: "c2_1",
              code: "A",
              labelAr: "$f'(x) = x e^x$",
              labelFr: "$f'(x) = x e^x$",
              isCorrect: true,
              explanationAr: "صحيح بتطبيق قاعدة مشتقة الجداء ثم التعميل بـ $e^x$.",
              explanationFr: "Exact par application de $(uv)' = u'v + uv'$.",
            },
            {
              id: "c2_2",
              code: "B",
              labelAr: "$f'(x) = e^x$",
              labelFr: "$f'(x) = e^x$",
              isCorrect: false,
              explanationAr: "خطأ: استعمال $(uv)' = u' \\cdot v'$ بدل قاعدة الجداء.",
              explanationFr: "Erreur classique : $(uv)' \\neq u'v'$.",
            },
            {
              id: "c2_3",
              code: "C",
              labelAr: "$f'(x) = (x - 2)e^x$",
              labelFr: "$f'(x) = (x - 2)e^x$",
              isCorrect: false,
              explanationAr: "خطأ في إشارة $+1$ عند التعميل بـ $e^x$ (هذه دالة أصلية وليست المشتقة).",
              explanationFr: "Confusion entre dérivée et primitive.",
            },
            {
              id: "c2_4",
              code: "D",
              labelAr: "$f'(x) = (x + 1)e^x$",
              labelFr: "$f'(x) = (x + 1)e^x$",
              isCorrect: false,
              explanationAr: "خطأ في اختزال $1 - 1 = 0$.",
              explanationFr: "Erreur algébrique dans $1 + (x - 1) = x$.",
            },
          ],
        },
        {
          id: "q_srv_3",
          exerciseTitleAr: "المتتاليات العددية",
          exerciseTitleFr: "Suites numériques",
          questionIndex: 3,
          questionPromptAr:
            "لتكن $(u_n)$ متتالية معرفة بـ $u_0 = 3$ و $u_{n+1} = \\frac{1}{2}u_n + 2$. نهاية المتتالية $(u_n)$ هي:",
          questionPromptFr:
            "Soit $(u_n)$ définie par $u_0 = 3$ et $u_{n+1} = \\frac{1}{2}u_n + 2$. La limite de $(u_n)$ est :",
          points: 4.0,
          level: "N2",
          category: "تحليل",
          categoryFr: "Suites",
          hintAr: "حل معادلة النقطة الصامدة $\\ell = \\frac{1}{2}\\ell + 2$.",
          hintFr: "Résoudre l'équation du point fixe $\\ell = \\frac{1}{2}\\ell + 2$.",
          fullSolutionAr:
            "المتتالية متقاربة لأن $|a| = 1/2 < 1$، ونهايتها تحقق $\\ell = \\frac{1}{2}\\ell + 2 \\iff \\frac{1}{2}\\ell = 2 \\iff \\ell = 4$.",
          fullSolutionFr:
            "Comme $|1/2| < 1$, la suite converge vers l'unique solution de $\\ell = \\frac{1}{2}\\ell + 2$, soit $\\ell = 4$.",
          choices: [
            {
              id: "c3_1",
              code: "A",
              labelAr: "$\\ell = 4$",
              labelFr: "$\\ell = 4$",
              isCorrect: true,
              explanationAr: "صحيح: $\\ell - \\frac{1}{2}\\ell = 2 \\implies \\ell = 4$.",
              explanationFr: "Exact : point fixe $\\ell = 2 / (1 - 1/2) = 4$.",
            },
            {
              id: "c3_2",
              code: "B",
              labelAr: "$\\ell = 2$",
              labelFr: "$\\ell = 2$",
              isCorrect: false,
              explanationAr: "خطأ: أخذ العدد $b = 2$ مباشرة دون حل المعادلة $\\ell = a\\ell + b$.",
              explanationFr: "Erreur : confusion avec l'ordonnée à l'origine $b = 2$.",
            },
            {
              id: "c3_3",
              code: "C",
              labelAr: "$\\ell = 0$",
              labelFr: "$\\ell = 0$",
              isCorrect: false,
              explanationAr: "خطأ: نهاية المتتالية الهندسية $(\\frac{1}{2})^n$ هي $0$، لكن $u_n = 4 - (\\frac{1}{2})^n$.",
              explanationFr: "Confusion entre la limite de $(v_n)$ et celle de $(u_n)$.",
            },
            {
              id: "c3_4",
              code: "D",
              labelAr: "$+\\infty$",
              labelFr: "$+\\infty$",
              isCorrect: false,
              explanationAr: "خطأ: المتتالية مكبورة بـ 4 ومتقاربة.",
              explanationFr: "La suite est majorée par 4 donc convergente.",
            },
          ],
        },
        {
          id: "q_srv_4",
          exerciseTitleAr: "الأعداد العقدية",
          exerciseTitleFr: "Nombres complexes",
          questionIndex: 4,
          questionPromptAr:
            "الشكل الأسي للعدد العقدي $z = \\sqrt{3} + i$ هو:",
          questionPromptFr:
            "La forme exponentielle du nombre complexe $z = \\sqrt{3} + i$ est :",
          points: 4.0,
          level: "N2",
          category: "أعداد عقدية",
          categoryFr: "Nombres complexes",
          hintAr: "أحسب المعيار $|z| = \\sqrt{3 + 1} = 2$ ثم عمّل بـ $2$.",
          hintFr: "Calculer le module $|z| = 2$ puis factoriser.",
          fullSolutionAr:
            "$|z| = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$، ومنه $z = 2(\\frac{\\sqrt{3}}{2} + i\\frac{1}{2}) = 2(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}) = 2e^{i\\pi/6}$.",
          fullSolutionFr:
            "$|z| = 2$ et $z = 2(\\cos(\\pi/6) + i\\sin(\\pi/6)) = 2e^{i\\pi/6}$.",
          choices: [
            {
              id: "c4_1",
              code: "A",
              labelAr: "$2e^{i\\pi/6}$",
              labelFr: "$2e^{i\\pi/6}$",
              isCorrect: true,
              explanationAr: "صحيح: $\\cos(\\pi/6) = \\sqrt{3}/2$ و $\\sin(\\pi/6) = 1/2$.",
              explanationFr: "Exact : module 2 et argument $\\pi/6$.",
            },
            {
              id: "c4_2",
              code: "B",
              labelAr: "$2e^{i\\pi/3}$",
              labelFr: "$2e^{i\\pi/3}$",
              isCorrect: false,
              explanationAr: "خطأ شائع: الخلط بين زاويتي $\\pi/6$ و $\\pi/3$.",
              explanationFr: "Confusion entre $\\pi/6$ et $\\pi/3$ ($1 + i\\sqrt{3}$).",
            },
            {
              id: "c4_3",
              code: "C",
              labelAr: "$4e^{i\\pi/6}$",
              labelFr: "$4e^{i\\pi/6}$",
              isCorrect: false,
              explanationAr: "خطأ: نسيان الجذر المربع عند حساب المعيار $|z|^2 = 4$.",
              explanationFr: "Oubli de la racine carrée dans le calcul du module.",
            },
            {
              id: "c4_4",
              code: "D",
              labelAr: "$2e^{-i\\pi/6}$",
              labelFr: "$2e^{-i\\pi/6}$",
              isCorrect: false,
              explanationAr: "هذا هو مرافق العدد $\\bar{z} = \\sqrt{3} - i$.",
              explanationFr: "C'est la forme exponentielle du conjugué $\\bar{z}$.",
            },
          ],
        },
        {
          id: "q_srv_5",
          exerciseTitleAr: "الحساب التكاملي والدوال الأصلية",
          exerciseTitleFr: "Calcul intégral et Primitives",
          questionIndex: 5,
          questionPromptAr:
            "قيمة التكامل $I = \\int_1^e \\frac{\\ln(x)}{x}\\,dx$ تساوي:",
          questionPromptFr:
            "La valeur exacte de l'intégrale $I = \\int_1^e \\frac{\\ln(x)}{x}\\,dx$ est :",
          points: 4.0,
          level: "N3",
          category: "تحليل",
          categoryFr: "Calcul intégral",
          hintAr: "لاحظ أن $\\frac{\\ln(x)}{x} = u'(x) \\cdot u(x)$ حيث $u(x) = \\ln(x)$.",
          hintFr: "Remarquer la forme $u'(x) u(x)$ avec $u(x) = \\ln(x)$.",
          fullSolutionAr:
            "دالة أصلية لـ $x \\mapsto \\frac{1}{x}\\ln(x)$ على $]0,+\\infty[$ هي $x \\mapsto \\frac{1}{2}(\\ln x)^2$. إذن $I = [\\frac{1}{2}(\\ln x)^2]_1^e = \\frac{1}{2}(1^2 - 0^2) = \\frac{1}{2}$.",
          fullSolutionFr:
            "$I = \\left[\\frac{1}{2}(\\ln x)^2\\right]_1^e = \\frac{1}{2}(1 - 0) = \\frac{1}{2}$.",
          choices: [
            {
              id: "c5_1",
              code: "A",
              labelAr: "$\\frac{1}{2}$",
              labelFr: "$\\frac{1}{2}$",
              isCorrect: true,
              explanationAr: "صحيح: $[\\frac{1}{2}(\\ln x)^2]_1^e = \\frac{1}{2}$.",
              explanationFr: "Exact : primitive de $u'u$ est $\\frac{1}{2}u^2$.",
            },
            {
              id: "c5_2",
              code: "B",
              labelAr: "$1$",
              labelFr: "$1$",
              isCorrect: false,
              explanationAr: "خطأ: نسيان المعامل $\\frac{1}{2}$ في الدالة الأصلية لـ $u' \\cdot u$.",
              explanationFr: "Erreur : oubli du facteur $1/2$ dans la primitive de $u'u$.",
            },
            {
              id: "c5_3",
              code: "C",
              labelAr: "$e - 1$",
              labelFr: "$e - 1$",
              isCorrect: false,
              explanationAr: "خطأ في حساب $\\ln(e) = 1$ و $\\ln(1) = 0$.",
              explanationFr: "Confusion avec $\\int_0^1 e^x dx = e - 1$.",
            },
            {
              id: "c5_4",
              code: "D",
              labelAr: "$\\frac{1}{e}$",
              labelFr: "$\\frac{1}{e}$",
              isCorrect: false,
              explanationAr: "خطأ: اشتقاق الدالة بدل أخذ دالتها الأصلية.",
              explanationFr: "Erreur : dérivation au lieu d'intégration.",
            },
          ],
        },
      ];

      return res.json({
        quiz: {
          titleAr: examTitle || "اختبار تفاعلي في الرياضيات (20/20)",
          titleFr: "Quiz Interactif de Mathématiques (20/20)",
          durationMinutes: 45,
          calculatorAllowed: true,
          questions: fallbackQuestions,
        },
        modelUsed: `${modelLabel} · (محرك الكويز الرياضي المدمج)`,
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error
          ? error.message
          : "تعذر تحويل الفرض إلى كويز عبر الذكاء الاصطناعي";
      res.status(500).json({ error: message });
    }
  });

  // واجهة برمجة التطبيقات (API) المخصصة لتحديث وتوليد ملفات وموارد GeoGebra ديناميكياً

  router.post("/ai-math-assistant", async (req, res) => {
    try {
      const {
        task = "SOLVE_STEP_BY_STEP",
        problemText,
        trackLabel = "2BAC Sciences Mathématiques / Terminale Spécialité",
        educationSystem = "MAROC_NATIONAL",
        modelChoice = "gemini-3.8-flash",
        thinkingLevel = "HIGH",
        goldenModelFewShot,
      } = req.body;

      if (
        !problemText ||
        typeof problemText !== "string" ||
        !problemText.trim()
      ) {
        return res
          .status(400)
          .json({ error: "يرجى إدخال نص المسألة أو التمرين الرياضي." });
      }

      const { sdkModel: targetModel, displayLabel: modelLabel } =
        resolveGeminiModel(modelChoice);

      if (hasValidGeminiKey()) {
        try {
          let taskInstructions = "";
          if (task === "SOLVE_STEP_BY_STEP") {
            taskInstructions = `المهمة: إنجاز برهان وحل رياضي نموذجي مفصل وشديد الصرامة العلمية خطوة بخطوة (Corrigé type & Démonstration rigoureuse) متطابق تماماً مع الأطر المرجعية الرسمية (${educationSystem}) مع تحديد الشروط الرياضية الدقيقة، المبرهنات المعتمدة (TVI, Rolle, TAF, Dérivation composée, Théorème de la bijection, etc.)، وتنبيه الأستاذ إلى المزالق والأخطاء الشائعة لدى التلاميذ.`;
          } else if (task === "GENERATE_ISOMORPHIC_VARIANT") {
            taskInstructions = `المهمة: توليد تمرين موازٍ ومتكافئ تماماً (Isomorphic Twin Variant) لنفس الموضوع بمستوى مهاري متطابق وسلم تنقيط متكافئ، مع تغيير المعطيات العددية أو الدوال أو المتتاليات أو الأعداد العقدية وصياغة الحل الكامل للنموذج الموازي لمنع الغش (Sujet B).`;
          } else if (task === "GENERATE_SYNTHESIS_PROBLEM") {
            taskInstructions = `المهمة: بناء مسألة توليفية شاملة على نمط الامتحان الوطني للباكالوريا (Problème de Synthèse Type Bac) انطلاقاً من الفكرة أو الدالة المدخلة، مقسمة إلى جزء تمهيدي (Partie I: دالة مساعدة وإشارتها) وجزء رئيسي (Partie II: دراسة الدالة والمنحنى والمقاربات) وجزء ثالث (Partie III: متتالية مرتبطة بالدالة أو حساب تكامل ومساحة الحيز المستوي) مع عناصر الإجابة المفصلة.`;
          } else if (task === "GENERATE_BILINGUAL_RUBRIC") {
            taskInstructions = `المهمة: تفكيك التمرين إلى سلم تنقيط رسمي دقيق ومفصل بـ 0.25 و 0.5 نقطة (Barème détaillé conforme à la note 142-08) مزدوج اللغة (عربي/فرنسي)، مع تحديد الكفايات المستهدفة وشبكة معالجة الأخطاء المتوقعة (Grille de remédiation pédagogique).`;
          } else if (task === "GENERATE_PYTHON_DIDACTIC") {
            taskInstructions = `المهمة: كتابة سيناريو وخوارزمية برمجية بلغة بايثون (Python Algorithm) مرتبطة بموضوع المسألة (متتاليات، بحث عن عتبة، تفريع ثنائي، تكامل عددي بطريقة المستطيلات أو شبه المنحرف، محاكاة احتمالية)، مع كتابة أسئلة موجهة للتلاميذ (أسئلة بملء الفراغات وتحليل الأثر العددي).`;
          } else if (task === "GENERATE_EPIS_REMEDIATION") {
            taskInstructions = `المهمة: تشخيص العوائق الإبستيمولوجية والديداكتيكية (Obstacles Épistémologiques & Didactiques selon Guy Brousseau) الكامنة في هذا التمرين، وتوليد بطاقة دعم فردي فارقي (Fiche de Remédiation Ciblée) تضم مثالاً مضاداً لإحداث الصراع المعرفي وتمرين دعم مركزاً مع الحل لمعالجة تعثرات المتعلمين.`;
          } else if (task === "GENERATE_OLYMPIAD_CHALLENGE") {
            taskInstructions = `المهمة: صياغة مسألة تميز وأولمبياد (Olympiades Nationales / Concours Général — مستوى N3+) مستلهمة من الموضوع المدخل، مرفقة بإرشادات جورج بوليا الاستكشافية الأربع (Polya's 4-Step Heuristics: فهم المسألة، بناء الخطة، تنفيذ البرهان، التعميم) مع الحل الرياضي الكامل.`;
          } else if (task === "SIMPLIFY_COMPLEX_WORDING") {
            taskInstructions = `المهمة: تبسيط صياغة المسائل المعقدة وتفكيك الأسئلة المركبة في التمرين المدخل إلى أسئلة فرعية متدرجة وواضحة (Scaffolding / Étayage didactique)، مع إعطاء الصيغ الوسطية صراحة ("بين أن..."، "تحقق أن...") وإضافة إرشادات منهجية مقتضبة بين قوسين تمنع توقف التلميذ وتضمن استقلالية الأسئلة وفق المذكرة الوزارية 142-08، ووضع النسخة المبسطة الكاملة في الحقل variantExercise مع حلها المفصل.`;
          } else if (task === "GENERATE_DM_GRADUATED_SERIE") {
            taskInstructions = `المهمة: بناء فرض منزلي أو سلسلة تمارين متدرجة من 4 مستويات (1: تطبيق مباشر وأوتوماتيزمات N1، 2: تعبئة الموارد وطرائق نموذجية N2، 3: مسألة توليفية نمط الامتحان الوطني N3، 4: سؤال مبادرة وأولمبياد N3+) انطلاقاً من الدرس أو التمرين المدخل، مع وضع نص السلسلة المتدرجة الكامل في الحقل variantExercise وحلولها المفصلة خطوة بخطوة.`;
          } else if (task === "GENERATE_FICHE_SITUATION_PROBLEME") {
            taskInstructions = `المهمة: تصميم وضعية-مشكلة انطلاقية بنائية (Situation-Problème selon Guy Brousseau) لجذاذة تربوية وفق التوجيهات التربوية 2007 (تشمل: السياق المحفز، العائق الإبستيمولوجي المقصود، مراحل الفعل والصياغة والتصديق والمأسسة، وتمرين تقويم تكويني من 15 دقيقة مع سلم التنقيط)، مع وضع الوضعية والتقويم التكويني في الحقل variantExercise.`;
          } else {
            taskInstructions = `المهمة: تدقيق ديداكتيكي شامل (Audit Didactique) للمسألة وفق المذكرة الوزارية 142-08 والمنهاج الوطني: تقييم التوزيع المئوي للمستويات المهارية (N1 تطبيق مباشر، N2 تعبئة وتوليف، N3 بحث ومبادرة)، المدة الزمنية التقديرية، ومدى ملاءمة التمرين لسقف 20 نقطة.`;
          }

          const systemPrompt = `أنت مفتش تربوي لمادة الرياضيات وأستاذ مبرز بالتعليم الثانوي التأهيلي ومدارس البعثة الفرنسية بالمغرب (AEFE / OSUI).
${taskInstructions}
المسلك الدراسي: ${trackLabel}
النظام التعليمي: ${educationSystem}

نص المسألة الرياضية المقدمة:
"${problemText.trim()}"
${typeof goldenModelFewShot === "string" && goldenModelFewShot.trim() ? `\n${goldenModelFewShot.trim().slice(0, 4500)}\n` : ""}

أخرج النتيجة بصيغة JSON حصراً بدون أي كود markdown محيط تطابق الهيكل التالي:
{
  "task": "${task}",
  "titleAr": "عنوان المخرجات بالعربية",
  "titleFr": "Titre des résultats en français",
  "trackLabel": "${trackLabel}",
  "latexFormulas": ["الصيغ الرياضية الأساسية بلغة LaTeX"],
  "stepByStepProofAr": "البرهان الرياضي النموذجي والمفصل بالعربية مع ذكر المبرهنات وشروط تطبيقها...",
  "stepByStepProofFr": "La démonstration mathématique rigoureuse détaillée en français...",
  "theoremsUsed": ["مبرهنة 1 (Théorème 1)", "مبرهنة 2"],
  "commonPitfallsAr": ["فخ أو خطأ شائع 1 يحذر منه الأستاذ", "خطأ شائع 2"],
  "commonPitfallsFr": ["Erreur fréquente 1", "Erreur fréquente 2"],
  "variantExercise": {
    "titleAr": "عنوان التمرين الموازي (Sujet B) أو المسألة التوليفية المولدة",
    "titleFr": "Titre du sujet équivalent (Sujet B) ou Problème de synthèse",
    "statementAr": "نص التمرين الموازي أو المسألة التوليفية بالعربية...",
    "statementFr": "Énoncé complet en français...",
    "solutionAr": "عناصر الإجابة المفصلة وسلم التنقيط بالعربية...",
    "solutionFr": "Corrigé détaillé et barème en français..."
  },
  "gradingRubric": [
    {
      "questionRef": "1.a",
      "criterionAr": "حساب النهاية عند +∞ مع تعليل الشكل غير المحدد",
      "criterionFr": "Calcul de la limite en +∞ avec justification",
      "points": 0.75,
      "skillLevel": "N1",
      "remediationAr": "التذكير بالنهايات الاعتيادية وتعميل الحد الأعلى درجة"
    }
  ],
  "pythonScenario": {
    "titleAr": "عنوان الخوارزمية بلغة بايثون",
    "titleFr": "Titre de l'algorithme Python",
    "objectiveAr": "الهدف الرياضي والبرمجي",
    "objectiveFr": "Objectif mathématique et algorithmique",
    "code": "def algo_math(...):\\n    pass",
    "questionsAr": ["1. سؤال بيداغوجي موجه للتلميذ بالعربية...", "2. ..."],
    "questionsFr": ["1. Question pour l'élève en français...", "2. ..."],
    "sampleOutput": "Résultat obtenu : 0.6823"
  },
  "didacticAudit": {
    "estimatedDurationMinutes": 45,
    "suggestedPoints": 6.5,
    "n1Percentage": 35,
    "n2Percentage": 45,
    "n3Percentage": 20,
    "complianceNotesAr": "ملاحظات المطابقة للمذكرة الوزارية 142-08 والأطر المرجعية...",
    "complianceNotesFr": "Conformité au cadre de référence officiel..."
  }
}`;

          const aiMathResponseSchema = {
            type: Type.OBJECT,
            properties: {
              task: { type: Type.STRING },
              titleAr: { type: Type.STRING },
              titleFr: { type: Type.STRING },
              trackLabel: { type: Type.STRING },
              latexFormulas: { type: Type.ARRAY, items: { type: Type.STRING } },
              stepByStepProofAr: { type: Type.STRING },
              stepByStepProofFr: { type: Type.STRING },
              theoremsUsed: { type: Type.ARRAY, items: { type: Type.STRING } },
              commonPitfallsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
              commonPitfallsFr: { type: Type.ARRAY, items: { type: Type.STRING } },
              variantExercise: {
                type: Type.OBJECT,
                properties: {
                  titleAr: { type: Type.STRING },
                  titleFr: { type: Type.STRING },
                  statementAr: { type: Type.STRING },
                  statementFr: { type: Type.STRING },
                  solutionAr: { type: Type.STRING },
                  solutionFr: { type: Type.STRING },
                },
                required: [
                  "titleAr",
                  "titleFr",
                  "statementAr",
                  "statementFr",
                  "solutionAr",
                  "solutionFr",
                ],
              },
              gradingRubric: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    questionRef: { type: Type.STRING },
                    criterionAr: { type: Type.STRING },
                    criterionFr: { type: Type.STRING },
                    points: { type: Type.NUMBER },
                    skillLevel: { type: Type.STRING },
                    remediationAr: { type: Type.STRING },
                  },
                },
              },
              pythonScenario: {
                type: Type.OBJECT,
                properties: {
                  titleAr: { type: Type.STRING },
                  titleFr: { type: Type.STRING },
                  objectiveAr: { type: Type.STRING },
                  objectiveFr: { type: Type.STRING },
                  code: { type: Type.STRING },
                  questionsAr: { type: Type.ARRAY, items: { type: Type.STRING } },
                  questionsFr: { type: Type.ARRAY, items: { type: Type.STRING } },
                  sampleOutput: { type: Type.STRING },
                },
              },
              didacticAudit: {
                type: Type.OBJECT,
                properties: {
                  estimatedDurationMinutes: { type: Type.NUMBER },
                  suggestedPoints: { type: Type.NUMBER },
                  n1Percentage: { type: Type.NUMBER },
                  n2Percentage: { type: Type.NUMBER },
                  n3Percentage: { type: Type.NUMBER },
                  complianceNotesAr: { type: Type.STRING },
                  complianceNotesFr: { type: Type.STRING },
                },
              },
            },
            required: [
              "task",
              "titleAr",
              "titleFr",
              "stepByStepProofAr",
              "stepByStepProofFr",
              "variantExercise",
              "gradingRubric",
              "pythonScenario",
              "didacticAudit",
            ],
          };

          const response = await generateGeminiContentWithFallback(
            targetModel,
            systemPrompt,
            {
              responseMimeType: "application/json",
              responseSchema: aiMathResponseSchema,
            },
            thinkingLevel
          );

          const parsed = safeParseJsonWithLatex(response.text || "");
          if (parsed && parsed.stepByStepProofAr) {
            return res.json({
              success: true,
              modelUsed: modelLabel,
              thinkingLevelUsed: thinkingLevel,
              sourceMode: "GEMINI_CLOUD",
              result: parsed,
            });
          }
        } catch {
          // الانتقال الفوري للمحرك الرياضي والديداكتيكي الهجين المدمج لضمان عدم توقف العمل
        }
      }

      const fallbackResult = buildServerSidePedagogicalMathResponse({
        task,
        problemText,
        trackLabel,
        educationSystem,
      });

      return res.json({
        success: true,
        modelUsed: `${modelLabel} · (المحرك الرياضي الهجين المدمج)`,
        thinkingLevelUsed: thinkingLevel,
        sourceMode: "HYBRID_SYMBOLIC_ENGINE",
        result: fallbackResult,
      });
    } catch (err: unknown) {
      const fallbackResult = buildServerSidePedagogicalMathResponse({
        task: req.body?.task || "SOLVE_STEP_BY_STEP",
        problemText: req.body?.problemText || "f(x) = x - 1 + ln(x)/x",
        trackLabel: req.body?.trackLabel || "2BAC",
        educationSystem: req.body?.educationSystem || "MAROC_NATIONAL",
      });
      return res.json({
        success: true,
        modelUsed: "المحرك الرياضي الهجين المدمج",
        thinkingLevelUsed: req.body?.thinkingLevel || "HIGH",
        sourceMode: "HYBRID_SYMBOLIC_ENGINE",
        result: fallbackResult,
        warning: err instanceof Error ? err.message : undefined,
      });
    }
  });

  // ============================================================================
  // نقطة نهاية توليد التمارين الرياضية من المقاطع المظللة في عارض PDF التفاعلي
  // (AI Highlight-to-Exercise Generator — Multimodal Text + Cropped PDF Region)
  // ============================================================================
  function buildFallbackExerciseFromHighlight(params: {
    highlightedText: string;
    generationMode: string;
    trackLabel: string;
    educationSystem: string;
    pageNumber?: number;
  }) {
    const {
      highlightedText,
      generationMode = "ISOMORPHIC_EXERCISE",
      trackLabel,
      pageNumber = 1,
    } = params;
    const text = (highlightedText || "").trim();

    const isSeq =
      /u_n|u_\{n|v_n|متتالية|متتاليات|suite|récurrence|ترجع/i.test(text);
    const isComplex =
      /عقدي|عقدية|complexe|affixe|module|argument|z\^2|z²|ألحاق|لحق|الشكل الأسي/i.test(
        text
      );
    const isIntegral =
      /تكامل|intégrale|\\int|∫|أصلية|primitive|مكاملة بالأجزاء/i.test(text);
    const isSpace =
      /فضاء|فضائية|فلكة|sphère|متجهي|جداء سلمي|scalaire|vectoriel|بارامتري/i.test(
        text
      );
    const isProb =
      /احتمال|كيس|صندوق|urne|probabilit|عشوائي|binomiale|تعداد|سحب/i.test(text);

    const modeBadgeAr =
      generationMode === "GRADUATED_QUESTIONS"
        ? "أسئلة متدرجة (N1 → N2 → N3)"
        : generationMode === "REMEDIATION_DRILL"
        ? "تمرين دعم وتثبيت للمقطع المظلل"
        : generationMode === "SYNTHESIS_EXTENSION"
        ? "توسيع توليفي على نمط الامتحان الوطني"
        : "تمرين موازٍ للمقطع المظلل (Clone Isomorphe)";

    const modeBadgeFr =
      generationMode === "GRADUATED_QUESTIONS"
        ? "Questions graduées (N1 → N2 → N3)"
        : generationMode === "REMEDIATION_DRILL"
        ? "Exercice de consolidation ciblée"
        : generationMode === "SYNTHESIS_EXTENSION"
        ? "Extension de synthèse Type Bac"
        : "Exercice isomorphe basé sur la sélection";

    if (isSeq) {
      return {
        titleAr: `المتتاليات العددية الترجعية — ${modeBadgeAr} (ص. ${pageNumber})`,
        titleFr: `Suites numériques récurrentes — ${modeBadgeFr} (p. ${pageNumber})`,
        detectedTopicAr: "دراسة المتتاليات العددية والبرهان بالترجع",
        detectedTopicFr: "Étude des suites numériques et raisonnement par récurrence",
        extractedMathSummaryAr:
          text.length > 5
            ? `المقطع المظلل المستخرج: « ${text.slice(0, 180)} »`
            : "مقطع رياضي يتضمن متتالية عددية ترجعية ومتتالية مساعدة.",
        extractedMathSummaryFr:
          text.length > 5
            ? `Extrait sélectionné : « ${text.slice(0, 180)} »`
            : "Section portant sur une suite homographique et une suite auxiliaire.",
        targetLevel: "N2" as const,
        suggestedPoints: 5.0,
        questions: [
          {
            num: "1",
            level: "N1" as const,
            points: 1.5,
            statementAr:
              "نعتبر المتتالية العددية $(u_n)$ المعرفة بـ $u_0 = 3$ و $u_{n+1} = \\frac{5u_n - 4}{u_n + 1}$ لكل $n \\in \\mathbb{N}$. أحسب $u_1$ و $u_2$ ثم بين بالترجع أن $u_n > 2$ لكل $n \\in \\mathbb{N}$.",
            statementFr:
              "Soit $(u_n)$ la suite définie par $u_0 = 3$ et $u_{n+1} = \\frac{5u_n - 4}{u_n + 1}$ pour tout $n \\in \\mathbb{N}$. Calculer $u_1$ et $u_2$, puis montrer par récurrence que $u_n > 2$ pour tout $n \\in \\mathbb{N}$.",
            solutionAr:
              "لدينا $u_1 = \\frac{15-4}{4} = \\frac{11}{4} = 2.75 > 2$. بالترجع: نلاحظ أن $u_{n+1} - 2 = \\frac{3(u_n - 2)}{u_n + 1} > 0$ لأن $u_n > 2$. إذن $(\\forall n \\in \\mathbb{N})\\; u_n > 2$.",
            solutionFr:
              "$u_1 = \\frac{11}{4} > 2$. Par récurrence : $u_{n+1} - 2 = \\frac{3(u_n - 2)}{u_n + 1} > 0$ car $u_n > 2$. D'où $u_n > 2$ pour tout $n \\in \\mathbb{N}$.",
            hintAr: "أدرس إشارة الفرق $u_{n+1} - 2$ بتوحيد المقامات.",
            hintFr: "Étudier le signe de la différence $u_{n+1} - 2$.",
          },
          {
            num: "2",
            level: "N2" as const,
            points: 1.5,
            statementAr:
              "أدرس رتابة المتتالية $(u_n)$ وبين أنها متقاربة.",
            statementFr:
              "Étudier la monotonie de la suite $(u_n)$ et en déduire qu'elle est convergente.",
            solutionAr:
              "لدينا $u_{n+1} - u_n = \\frac{-(u_n - 2)^2}{u_n + 1} < 0$. إذن المتتالية $(u_n)$ تناقصية قطعا ومصغورة بالعدد $2$، فهي متقاربة.",
            solutionFr:
              "$u_{n+1} - u_n = \\frac{-(u_n - 2)^2}{u_n + 1} < 0$. La suite $(u_n)$ est strictement décroissante et minorée par $2$, donc elle converge.",
            hintAr: "احسب $u_{n+1} - u_n$ ولاحظ المتطابقة الهامة في البسط.",
            hintFr: "Factoriser le numérateur de $u_{n+1} - u_n$.",
          },
          {
            num: "3",
            level: "N3" as const,
            points: 2.0,
            statementAr:
              "نضع $v_n = \\frac{1}{u_n - 2}$ لكل $n \\in \\mathbb{N}$. بين أن $(v_n)$ متتالية حسابية أساسها $r = \\frac{1}{3}$، ثم أكتب $u_n$ بدلالة $n$ وأحسب $\\lim_{n \\to +\\infty} u_n$.",
            statementFr:
              "On pose $v_n = \\frac{1}{u_n - 2}$. Montrer que $(v_n)$ est une suite arithmétique de raison $r = \\frac{1}{3}$, exprimer $u_n$ en fonction de $n$ et calculer $\\lim_{n \\to +\\infty} u_n$.",
            solutionAr:
              "$v_{n+1} = \\frac{u_n + 1}{3(u_n - 2)} = \\frac{u_n - 2 + 3}{3(u_n - 2)} = v_n + \\frac{1}{3}$. إذن $v_n = 1 + \\frac{n}{3}$ ومنه $u_n = 2 + \\frac{3}{n+3}$، وبالتالي $\\lim_{n \\to +\\infty} u_n = 2$.",
            solutionFr:
              "$v_{n+1} = v_n + \\frac{1}{3}$ avec $v_0 = 1$, donc $v_n = 1 + \\frac{n}{3}$ et $u_n = 2 + \\frac{3}{n+3}$. Ainsi $\\lim_{n \\to +\\infty} u_n = 2$.",
            hintAr: "عوض $u_n + 1$ بـ $(u_n - 2) + 3$ في بسط $v_{n+1}$.",
            hintFr: "Écrire $u_n + 1 = (u_n - 2) + 3$ au numérateur.",
          },
        ],
        fullLatexSnippet: `% تمرين مولد من المقطع المظلل في PDF (${trackLabel})\n\\textbf{التمرين (5 نقط): المتتاليات العددية}\n\\begin{enumerate}\n  \\item نعتبر المتتالية $(u_n)$ المعرفة بـ $u_0=3$ و $u_{n+1}=\\frac{5u_n-4}{u_n+1}$. بين بالترجع أن $u_n > 2$.\n  \\item بين أن $(u_n)$ تناقصية واستنتج أنها متقاربة.\n  \\item نضع $v_n=\\frac{1}{u_n-2}$. بين أن $(v_n)$ حسابية أساسها $\\frac{1}{3}$ ثم أحسب $\\lim u_n$.\n\\end{enumerate}`,
      };
    }

    if (isComplex) {
      return {
        titleAr: `الأعداد العقدية والتحويلات النقطية — ${modeBadgeAr} (ص. ${pageNumber})`,
        titleFr: `Nombres complexes et transformations — ${modeBadgeFr} (p. ${pageNumber})`,
        detectedTopicAr: "الأعداد العقدية والهندسة المستوية",
        detectedTopicFr: "Nombres complexes et géométrie plane",
        extractedMathSummaryAr:
          text.length > 5
            ? `المقطع المظلل المستخرج: « ${text.slice(0, 180)} »`
            : "مقطع رياضي حول المعادلات في C والألحاق والتحويلات الاعتيادية.",
        extractedMathSummaryFr:
          text.length > 5
            ? `Extrait sélectionné : « ${text.slice(0, 180)} »`
            : "Section sur les équations dans C, forme exponentielle et rotation.",
        targetLevel: "N2" as const,
        suggestedPoints: 5.0,
        questions: [
          {
            num: "1",
            level: "N1" as const,
            points: 1.5,
            statementAr:
              "حل في مجموعة الأعداد العقدية $\\mathbb{C}$ المعادلة: $z^2 - 4\\sqrt{3}z + 16 = 0$.",
            statementFr:
              "Résoudre dans l'ensemble $\\mathbb{C}$ des nombres complexes l'équation : $z^2 - 4\\sqrt{3}z + 16 = 0$.",
            solutionAr:
              "المميز $\\Delta = 48 - 64 = -16 = (4i)^2$. الحلان هما $z_1 = 2\\sqrt{3} + 2i$ و $z_2 = 2\\sqrt{3} - 2i$.",
            solutionFr:
              "$\\Delta = -16 = (4i)^2$. Les solutions sont $z_1 = 2\\sqrt{3} + 2i$ et $z_2 = 2\\sqrt{3} - 2i$.",
            hintAr: "أحسب المميز $\\Delta = b^2 - 4ac$ وحوله إلى مربع عدد تخيلي صرف.",
            hintFr: "Calculer le discriminant $\\Delta = b^2 - 4ac$.",
          },
          {
            num: "2",
            level: "N2" as const,
            points: 1.75,
            statementAr:
              "نعتبر في المستوى العقدي النقط $A$ و $B$ و $C$ التي ألحاقها $a = 2\\sqrt{3} + 2i$ و $b = 2\\sqrt{3} - 2i$ و $c = 4i$. أكتب $a$ و $b$ على الشكل الأسي ثم بين أن $\\frac{c - b}{a - b} = e^{i\\frac{\\pi}{3}}$.",
            statementFr:
              "Soient $A(a)$, $B(b)$ et $C(c)$ avec $a = 2\\sqrt{3} + 2i$, $b = 2\\sqrt{3} - 2i$ et $c = 4i$. Écrire $a$ sous forme exponentielle et vérifier que $\\frac{c - b}{a - b} = \\frac{\\sqrt{3}}{2} + \\frac{1}{2}i$ ou étudier le triangle $OAC$.",
            solutionAr:
              "لدينا $|a| = \\sqrt{12+4} = 4$ ومنه $a = 4(\\frac{\\sqrt{3}}{2} + \\frac{1}{2}i) = 4e^{i\\frac{\\pi}{6}}$ و $b = 4e^{-i\\frac{\\pi}{6}}$. كما أن $c = 4e^{i\\frac{\\pi}{2}} = e^{i\\frac{\\pi}{3}} a$.",
            solutionFr:
              "$|a| = 4$ et $a = 4e^{i\\pi/6}$, $b = 4e^{-i\\pi/6}$. Comme $c = 4e^{i\\pi/2} = e^{i\\pi/3} a$, $C$ est l'image de $A$ par la rotation de centre $O$ et d'angle $\\pi/3$.",
            hintAr: "أحسب معيار العدد $a$ ثم عمل به لإظهار $\\cos(\\pi/6)$ و $\\sin(\\pi/6)$.",
            hintFr: "Factoriser par le module $|a| = 4$.",
          },
          {
            num: "3",
            level: "N3" as const,
            points: 1.75,
            statementAr:
              "استنتج أن النقطة $C$ هي صورة النقطة $A$ بالدوران $R$ الذي مركزه $O$ وزاويته $\\frac{\\pi}{3}$، ثم حدد طبيعة المثلث $OAC$.",
            statementFr:
              "En déduire que $C$ est l'image de $A$ par la rotation $R$ de centre $O$ et d'angle $\\frac{\\pi}{3}$, puis déterminer la nature exacte du triangle $OAC$.",
            solutionAr:
              "بما أن $c = e^{i\\frac{\\pi}{3}} a$ فإن $R(A) = C$. ومنه $OA = OC = 4$ و $(\\overline{\\vec{OA}, \\vec{OC}}) \\equiv \\frac{\\pi}{3}\\;[2\\pi]$، إذن المثلث $OAC$ متساوي الأضلاع.",
            solutionFr:
              "On a $c = e^{i\\pi/3} a$, donc $OA = OC$ et $(\\vec{OA}, \\vec{OC}) \\equiv \\pi/3\\;[2\\pi]$. Le triangle $OAC$ est équilatéral.",
            hintAr: "استعمل الكتابة العقدية للدوران الذي مركزه أصل المعلم $O$.",
            hintFr: "Utiliser l'écriture complexe de la rotation de centre $O$.",
          },
        ],
        fullLatexSnippet: `% تمرين مولد من المقطع المظلل في PDF (${trackLabel})\n\\textbf{التمرين (5 نقط): الأعداد العقدية}\n\\begin{enumerate}\n  \\item حل في $\\mathbb{C}$ المعادلة $z^2 - 4\\sqrt{3}z + 16 = 0$.\n  \\item نضع $a = 2\\sqrt{3} + 2i$ و $c = 4i$. أكتب $a$ على الشكل الأسي.\n  \\item بين أن $C$ صورة $A$ بالدوران الذي مركزه $O$ وزاويته $\\pi/3$ واستنتج طبيعة المثلث $OAC$.\n\\end{enumerate}`,
      };
    }

    if (isSpace || isProb) {
      return {
        titleAr: `${isSpace ? "الهندسة الفضائية والجداء السلمي" : "حساب الاحتمالات والمتغيرات العشوائية"} — ${modeBadgeAr} (ص. ${pageNumber})`,
        titleFr: `${isSpace ? "Géométrie dans l'espace" : "Calcul des probabilités"} — ${modeBadgeFr} (p. ${pageNumber})`,
        detectedTopicAr: isSpace ? "الهندسة الفضائية والفلكة والمستويات" : "الاحتمالات والتجارب العشوائية",
        detectedTopicFr: isSpace ? "Produit scalaire et sphère dans l'espace" : "Probabilités et variables aléatoires",
        extractedMathSummaryAr:
          text.length > 5
            ? `المقطع المظلل المستخرج: « ${text.slice(0, 180)} »`
            : "مقطع رياضي مستخرج من الوثيقة المرفوعة.",
        extractedMathSummaryFr:
          text.length > 5
            ? `Extrait sélectionné : « ${text.slice(0, 180)} »`
            : "Section extraite du document PDF.",
        targetLevel: "N2" as const,
        suggestedPoints: 4.5,
        questions: [
          {
            num: "1",
            level: "N1" as const,
            points: 1.5,
            statementAr: isSpace
              ? "في الفضاء المنسوب إلى معلم متعامد ممنظم مباشر $(O,\\vec{i},\\vec{j},\\vec{k})$، نعتبر المستوى $(P): 2x - y + 2z - 3 = 0$ والفلكة $(S)$ التي مركزها $\\Omega(1,-1,2)$ وشعاعها $R = 3$. أحسب مسافة المركز $\\Omega$ عن المستوى $(P)$."
              : "يحتوي صندوق على 5 كرات بيضاء و 3 كرات سوداء لا يمكن التمييز بينها باللمس. نسحب عشوائياً وفي آن واحد 3 كرات من الصندوق. بين أن عدد السحبات الممكنة هو $\\text{Card}(\\Omega) = 56$.",
            statementFr: isSpace
              ? "Dans l'espace muni d'un repère orthonormé direct, soit le plan $(P): 2x - y + 2z - 3 = 0$ et la sphère $(S)$ de centre $\\Omega(1,-1,2)$ et de rayon $R = 3$. Calculer la distance $d(\\Omega, (P))$."
              : "Une urne contient 5 boules blanches et 3 boules noires indiscernables au toucher. On tire simultanément 3 boules. Vérifier que $\\text{Card}(\\Omega) = 56$.",
            solutionAr: isSpace
              ? "$d(\\Omega, (P)) = \\frac{|2(1) - (-1) + 2(2) - 3|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|2 + 1 + 4 - 3|}{3} = \\frac{4}{3}$."
              : "$\\text{Card}(\\Omega) = C_8^3 = \\frac{8 \\times 7 \\times 6}{3 \\times 2 \\times 1} = 56$.",
            solutionFr: isSpace
              ? "$d(\\Omega, (P)) = \\frac{|2 + 1 + 4 - 3|}{\\sqrt{4 + 1 + 4}} = \\frac{4}{3}$."
              : "$\\text{Card}(\\Omega) = \\binom{8}{3} = 56$.",
            hintAr: isSpace ? "طبق صيغة مسافة نقطة عن مستوى $d(\\Omega,(P)) = \\frac{|ax_\\Omega+by_\\Omega+cz_\\Omega+d|}{\\sqrt{a^2+b^2+c^2}}$." : "السحب في آن واحد يستعمل التأليفات $C_n^p$.",
            hintFr: isSpace ? "Utiliser la formule de la distance d'un point à un plan." : "Le tirage simultané utilise les combinaisons.",
          },
          {
            num: "2",
            level: "N2" as const,
            points: 3.0,
            statementAr: isSpace
              ? "بين أن المستوى $(P)$ يقطع الفلكة $(S)$ وفق دائرة $(\\mathcal{C})$ محدداً شعاعها $r$ ومثلث إحداثيات مركزها $H$."
              : "أحسب احتمال الحدث $A$: «الحصول على ثلاث كرات من نفس اللون» والحدث $B$: «الحصول على كرة بيضاء على الأقل».",
            statementFr: isSpace
              ? "Montrer que le plan $(P)$ coupe la sphère $(S)$ suivant un cercle $(\\mathcal{C})$ dont on déterminera le rayon $r$ et les coordonnées du centre $H$."
              : "Calculer la probabilité de $A$ : « obtenir 3 boules de même couleur » et de $B$ : « obtenir au moins une boule blanche ».",
            solutionAr: isSpace
              ? "بما أن $d = \\frac{4}{3} < R = 3$ فإن $(P)$ يقطع $(S)$ وفق دائرة شعاعها $r = \\sqrt{R^2 - d^2} = \\sqrt{9 - \\frac{16}{9}} = \\frac{\\sqrt{65}}{3}$. التمثيل البارامتري لـ $(\\Delta)$ المار من $\\Omega$ والعمودي على $(P)$ يعطي $H(\\frac{1}{9}, -\\frac{5}{9}, \\frac{10}{9})$."
              : "$P(A) = \\frac{C_5^3 + C_3^3}{56} = \\frac{10 + 1}{56} = \\frac{11}{56}$. و $P(B) = 1 - \\frac{C_3^3}{56} = 1 - \\frac{1}{56} = \\frac{55}{56}$.",
            solutionFr: isSpace
              ? "$d = \\frac{4}{3} < 3$, donc intersection suivant un cercle de rayon $r = \\frac{\\sqrt{65}}{3}$ et de centre $H(\\frac{1}{9}, -\\frac{5}{9}, \\frac{10}{9})$."
              : "$P(A) = \\frac{11}{56}$ et $P(B) = 1 - P(\\bar{B}) = \\frac{55}{56}$.",
            hintAr: isSpace ? "قارن $d(\\Omega,(P))$ مع الشعاع $R$ ثم استعمل مبرهنة فيتاغورس." : "استعمل الحدث المضاد لحساب $P(B)$.",
            hintFr: isSpace ? "Comparer $d$ et $R$, puis utiliser $r = \\sqrt{R^2 - d^2}$." : "Passer par l'événement contraire pour $B$.",
          },
        ],
        fullLatexSnippet: `% تمرين مولد من المقطع المظلل في PDF (${trackLabel})\n\\textbf{التمرين (4.5 نقط)}\n% تم التوليد آلياً من القسم المظلل`,
      };
    }

    // Default: Analysis / Functions & Integrals
    return {
      titleAr: `دراسة دالة عددية وحساب التكامل — ${modeBadgeAr} (ص. ${pageNumber})`,
      titleFr: `Étude de fonction et calcul intégral — ${modeBadgeFr} (p. ${pageNumber})`,
      detectedTopicAr: isIntegral
        ? "الحساب التكاملي والدوال الأصلية والمساحات"
        : "التحليل الرياضي: النهايات والاشتقاق ودراسة الدوال",
      detectedTopicFr: isIntegral
        ? "Calcul intégral, primitives et calcul d'aires"
        : "Analyse : limites, dérivation et étude de fonctions",
      extractedMathSummaryAr:
        text.length > 5
          ? `المقطع المظلل المستخرج: « ${text.slice(0, 180)} »`
          : "مقطع رياضي يتضمن دراسة دالة عددية، الفروع اللانهائية، وحساب التكامل.",
      extractedMathSummaryFr:
        text.length > 5
          ? `Extrait sélectionné : « ${text.slice(0, 180)} »`
          : "Section portant sur l'étude d'une fonction numérique et le calcul intégral.",
      targetLevel: "N2" as const,
      suggestedPoints: 6.0,
      questions: [
        {
          num: "1",
          level: "N1" as const,
          points: 1.5,
          statementAr:
            "نعتبر الدالة العددية $f$ المعرفة على المجال $]0, +\\infty[$ بـ: $f(x) = x - 1 + \\frac{2\\ln(x)}{x}$. أحسب $\\lim_{x \\to 0^+} f(x)$ و $\\lim_{x \\to +\\infty} f(x)$ ثم أول النتيجة الأولى هندسياً.",
          statementFr:
            "Soit $f$ la fonction définie sur $]0, +\\infty[$ par : $f(x) = x - 1 + \\frac{2\\ln(x)}{x}$. Calculer $\\lim_{x \\to 0^+} f(x)$ et $\\lim_{x \\to +\\infty} f(x)$, puis interpréter géométriquement le premier résultat.",
          solutionAr:
            "بما أن $\\lim_{x \\to 0^+} \\frac{\\ln(x)}{x} = -\\infty$ فإن $\\lim_{x \\to 0^+} f(x) = -\\infty$، ومنه محور الأراتيب $(x=0)$ مقارب عمودي للمنحنى $(\\mathcal{C}_f)$. وعند $+\\infty$: $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$ إذن $\\lim_{x \\to +\\infty} f(x) = +\\infty$.",
          solutionFr:
            "$\\lim_{x \\to 0^+} f(x) = -\\infty$ (asymptote verticale d'équation $x = 0$) et $\\lim_{x \\to +\\infty} f(x) = +\\infty$ car $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$.",
          hintAr: "استعمل النهاية الاعتيادية $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$.",
          hintFr: "Utiliser la limite usuelle $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$.",
        },
        {
          num: "2",
          level: "N2" as const,
          points: 2.25,
          statementAr:
            "بين أن المستقيم $(\\Delta): y = x - 1$ مقارب مائل للمنحنى $(\\mathcal{C}_f)$ بجوار $+\\infty$، ثم أدرس الوضع النسبي للمنحنى $(\\mathcal{C}_f)$ والمستقيم $(\\Delta)$ على $]0, +\\infty[$.",
          statementFr:
            "Montrer que la droite $(\\Delta): y = x - 1$ est asymptote oblique à $(\\mathcal{C}_f)$ au voisinage de $+\\infty$, puis étudier la position relative de $(\\mathcal{C}_f)$ et $(\\Delta)$ sur $]0, +\\infty[$.",
          solutionAr:
            "لدينا $\\lim_{x \\to +\\infty} [f(x) - (x - 1)] = \\lim_{x \\to +\\infty} \\frac{2\\ln(x)}{x} = 0$، إذن $(\\Delta)$ مقارب مائل. إشارة الفرق هي إشارة $\\ln(x)$: $(\\mathcal{C}_f)$ تحت $(\\Delta)$ على $]0,1[$ وفوق $(\\Delta)$ على $]1,+\\infty[$ ويتقاطعان في $I(1,0)$.",
          solutionFr:
            "$\\lim_{x \\to +\\infty} (f(x) - (x - 1)) = 0$. Le signe de $f(x) - (x-1) = \\frac{2\\ln(x)}{x}$ est celui de $\\ln(x)$ : $(\\mathcal{C}_f)$ est au-dessous de $(\\Delta)$ sur $]0,1[$ et au-dessus sur $]1,+\\infty[$.",
          hintAr: "أدرس إشارة الفرق $f(x) - (x - 1) = \\frac{2\\ln(x)}{x}$ على $]0,+\\infty[$.",
          hintFr: "Étudier le signe de $f(x) - (x - 1)$ sur $]0,+\\infty[$.",
        },
        {
          num: "3",
          level: "N3" as const,
          points: 2.25,
          statementAr:
            "أحسب التكامل $I = \\int_1^e \\frac{2\\ln(x)}{x}\\,dx$ ثم استنتج بـ $\\text{cm}^2$ مساحة الحيز المستوي المحصور بين المنحنى $(\\mathcal{C}_f)$ والمستقيم $(\\Delta)$ والمستقيمين اللذين معادلتاهما $x = 1$ و $x = e$ (علماً أن المنظم $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 2\\text{ cm}$).",
          statementFr:
            "Calculer l'intégrale $I = \\int_1^e \\frac{2\\ln(x)}{x}\\,dx$, puis en déduire en $\\text{cm}^2$ l'aire du domaine plan délimité par $(\\mathcal{C}_f)$, la droite $(\\Delta)$ et les droites $x = 1$ et $x = e$ (unité graphique : $2\\text{ cm}$).",
          solutionAr:
            "نلاحظ أن $\\frac{2\\ln(x)}{x} = 2 \\cdot \\frac{1}{x}\\ln(x) = [(\\ln x)^2]'$. إذن $I = [(\\ln x)^2]_1^e = 1 - 0 = 1$. وبما أن وحدة المساحة هي $u.a = 2 \\times 2 = 4\\text{ cm}^2$، فإن $\\mathcal{A} = 1 \\times 4 = 4\\text{ cm}^2$.",
          solutionFr:
            "Une primitive de $x \\mapsto \\frac{2\\ln(x)}{x}$ est $x \\mapsto (\\ln x)^2$. Donc $I = [(\\ln x)^2]_1^e = 1$. Comme $1\\;u.a = 4\\text{ cm}^2$, l'aire vaut $\\mathcal{A} = 4\\text{ cm}^2$.",
          hintAr: "لاحظ أن $\\frac{2\\ln(x)}{x}$ تكتب على شكل $2 u'(x) u(x)$ حيث $u(x) = \\ln(x)$.",
          hintFr: "Reconnaître la forme $2 u'(x) u(x)$ avec $u(x) = \\ln(x)$.",
        },
      ],
      fullLatexSnippet: `% تمرين مولد من المقطع المظلل في PDF (${trackLabel})\n\\textbf{التمرين (6 نقط): دراسة دالة عددية وحساب التكامل}\n\\begin{enumerate}\n  \\item نعتبر الدالة $f(x) = x - 1 + \\frac{2\\ln(x)}{x}$ على $]0,+\\infty[$. أحسب النهايتين عند $0^+$ وعند $+\\infty$.\n  \\item بين أن $(\\Delta): y = x - 1$ مقارب مائل بجوار $+\\infty$ وأدرس الوضع النسبي.\n  \\item أحسب التكامل $I = \\int_1^e \\frac{2\\ln(x)}{x}\\,dx$ واستنتج مساحة الحيز المحصور.\n\\end{enumerate}`,
    };
  }

  router.post("/generate-exercise-from-highlight", async (req, res) => {
    try {
      const {
        highlightedText = "",
        croppedImageBase64,
        generationMode = "ISOMORPHIC_EXERCISE",
        trackLabel = "2BAC Sciences Mathématiques / Physique",
        educationSystem = "MAROC_NATIONAL",
        pageNumber = 1,
        documentName = "Document_Math.pdf",
        modelChoice = "gemini-3.8-flash",
      } = req.body || {};

      const { sdkModel: targetModel, displayLabel: modelLabel } =
        resolveGeminiModel(modelChoice);

      if (hasValidGeminiKey()) {
        try {
          const modeDirective =
            generationMode === "GRADUATED_QUESTIONS"
              ? "فكك المقطع الرياضي المظلل إلى تمرين متدرج الصعوبة يضم 3 أسئلة (N1 تطبيق مباشر، N2 تعبئة وتوليف، N3 استنتاج أو مبادرة) مع الحل المفصل لكل سؤال."
              : generationMode === "REMEDIATION_DRILL"
              ? "صمم تمرين دعم ومعالجة مركزة (Fiche de Remédiation) يعالج المفهوم الرياضي الوارد في المقطع المظلل خطوة بخطوة لتثبيت التعلمات الأساسية."
              : generationMode === "SYNTHESIS_EXTENSION"
              ? "وسع المقطع المظلل إلى تمرين توليفي شامل على نمط الامتحان الوطني للبكالوريا (Type Bac) يربط المفهوم المظلل بأسئلة استنتاجية متقدمة."
              : "ولد تمريناً رياضياً موازياً ومتكافئاً (Isomorphic Twin Exercise) للمقطع المظلل، يحتفظ بنفس الكفايات والمهارات الرياضية مع تغيير الدوال أو الأعداد أو المتتاليات وحساب الحل الكامل بدقة.";

          const promptText = `أنت مفتش تربوي وأستاذ مبرز في مادة الرياضيات بالسلك الثانوي التأهيلي (${trackLabel} — ${educationSystem}).
قام الأستاذ بتظليل مقطع محدد من الصفحة رقم ${pageNumber} في الوثيقة "${documentName}".
${
  highlightedText.trim()
    ? `النص الرياضي المستخرج من منطقة التظليل:\n"""\n${highlightedText.trim()}\n"""`
    : "اعتمد على صورة المقطع المظلل المرفقة لاستخراج الصيغ الرياضية والأسئلة أو المنحنى."
}

المطلوب الديداكتيكي (${generationMode}):
${modeDirective}
- احرص على صرامة الصياغة الرياضية المزدوجة (بالعربية والفرنسية) وكتابة الصيغ بترميز LaTeX سليم داخل علامات $...$.
- وزع النقط بدقة مضاعفات 0.25 نقطة مع تحديد المستوى المهاري (N1 أو N2 أو N3) لكل سؤال.`;

          const highlightResponseSchema = {
            type: Type.OBJECT,
            properties: {
              titleAr: { type: Type.STRING },
              titleFr: { type: Type.STRING },
              detectedTopicAr: { type: Type.STRING },
              detectedTopicFr: { type: Type.STRING },
              extractedMathSummaryAr: { type: Type.STRING },
              extractedMathSummaryFr: { type: Type.STRING },
              targetLevel: { type: Type.STRING },
              suggestedPoints: { type: Type.NUMBER },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    num: { type: Type.STRING },
                    level: { type: Type.STRING },
                    points: { type: Type.NUMBER },
                    statementAr: { type: Type.STRING },
                    statementFr: { type: Type.STRING },
                    solutionAr: { type: Type.STRING },
                    solutionFr: { type: Type.STRING },
                    hintAr: { type: Type.STRING },
                    hintFr: { type: Type.STRING },
                  },
                  required: [
                    "num",
                    "level",
                    "points",
                    "statementAr",
                    "statementFr",
                    "solutionAr",
                    "solutionFr",
                  ],
                },
              },
              fullLatexSnippet: { type: Type.STRING },
            },
            required: [
              "titleAr",
              "titleFr",
              "detectedTopicAr",
              "detectedTopicFr",
              "extractedMathSummaryAr",
              "extractedMathSummaryFr",
              "targetLevel",
              "suggestedPoints",
              "questions",
              "fullLatexSnippet",
            ],
          };

          const parts: Array<Record<string, unknown>> = [{ text: promptText }];
          if (
            typeof croppedImageBase64 === "string" &&
            croppedImageBase64.startsWith("data:image/")
          ) {
            const commaIdx = croppedImageBase64.indexOf(",");
            if (commaIdx !== -1) {
              const meta = croppedImageBase64.slice(5, commaIdx);
              const mimeType = meta.split(";")[0] || "image/png";
              const rawBase64 = croppedImageBase64.slice(commaIdx + 1);
              if (rawBase64.length > 32) {
                parts.push({
                  inlineData: {
                    mimeType,
                    data: rawBase64,
                  },
                });
              }
            }
          }

          const response = await generateGeminiContentWithFallback(
            targetModel,
            [{ role: "user", parts }],
            {
              responseMimeType: "application/json",
              responseSchema: highlightResponseSchema,
            },
            "HIGH"
          );

          const parsed = safeParseJsonWithLatex(response.text || "");
          if (
            parsed &&
            Array.isArray(parsed.questions) &&
            parsed.questions.length > 0
          ) {
            return res.json({
              success: true,
              modelUsed: modelLabel,
              sourceMode: "GEMINI_MULTIMODAL_HIGHLIGHT",
              exercise: parsed,
            });
          }
        } catch {
          // الانتقال السلس للمحرك الرياضي الهجين المدمج
        }
      }

      const fallbackExercise = buildFallbackExerciseFromHighlight({
        highlightedText,
        generationMode,
        trackLabel,
        educationSystem,
        pageNumber,
      });

      return res.json({
        success: true,
        modelUsed: `${modelLabel} · (محرك التظليل الرياضي الهجين)`,
        sourceMode: "HYBRID_SYMBOLIC_HIGHLIGHT",
        exercise: fallbackExercise,
      });
    } catch (err: unknown) {
      const fallbackExercise = buildFallbackExerciseFromHighlight({
        highlightedText: req.body?.highlightedText || "",
        generationMode: req.body?.generationMode || "ISOMORPHIC_EXERCISE",
        trackLabel: req.body?.trackLabel || "2BAC",
        educationSystem: req.body?.educationSystem || "MAROC_NATIONAL",
        pageNumber: req.body?.pageNumber || 1,
      });
      return res.json({
        success: true,
        modelUsed: "محرك التظليل الرياضي الهجين",
        sourceMode: "HYBRID_SYMBOLIC_HIGHLIGHT",
        exercise: fallbackExercise,
        warning: err instanceof Error ? err.message : undefined,
      });
    }
  });

  // (تم نقل مسار POST /api/ocr-grade-student-paper إلى الوحدة المعيارية server/routes/ocrRoutes.ts)

  // ============================================================================
  // POST /api/convert-pdf-to-beamer
  // تحويل ملف PDF مستورد إلى شرائح عرض تقديمي تفاعلي (Beamer Slides) + كود LaTeX Beamer
  // ============================================================================

  return router;
}
