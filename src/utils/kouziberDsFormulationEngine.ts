/**
 * محرك الصياغة والتبويب الأصيل للفروض المحروسة — الأستاذ إبراهيم قزيبر
 * (Prof. Brahim KOUZIBER Authentic DS Formulation & Presentation Engine)
 *
 * يحوّل أسئلة الفرض المحروس إلى بنية التقديم المعهودة في فروض الأستاذ إبراهيم قزيبر:
 * 1. فصل «ديباجة التمرين» (المعطيات/تعريف الدالة أو المعلم) عن السؤال المرقّم (1.).
 * 2. إبراز «الجزء الأول / الجزء الثاني» (Partie I / Partie II) كعناوين مستقلة أنيقة.
 * 3. تأطير صيغة الدالة أو المتتالية المركزية داخل \boxed{...} تلقائياً.
 * 4. توحيد همزة الوصل في أفعال الأمر الثلاثية العربية (احسب، ادرس، اكتب، انشر) وتنقية الاختصارات الفرنسية.
 * 5. رصد تلقائي لحاجة الفرض إلى ملحق «المعلم المتعامد الممنظم» عند طلب إنشاء المنحنى (C_f).
 */

import { highlightBoxedFunctionInText } from "./kouziberAuthenticExamEngine";

export interface KouziberStructuredQuestionItem {
  originalIndex: number;
  partBanner?: string;
  partIntro?: string;
  questionBody: string;
}

export interface KouziberStructuredExercise {
  exerciseIntro?: string;
  items: KouziberStructuredQuestionItem[];
  hasMultipleParts: boolean;
}

/**
 * يحوّل الصيغ النصية الخام (مثل x² - 2x + 3 أو AM⃗ = (3/2)AB⃗ أو 2√x أو 540/378)
 * إلى صيغ LaTeX نظيفة عندما يكون النص خالياً من محددات $...$، مع الحفاظ الكامل على النصوص المنسقة مسبقاً.
 */
function upgradeRawUnicodeMathToLatex(text: string): string {
  if (!text || text.includes("$")) return text;
  if (!/[²³⁴⁵⁶⁷⁸⁹⁰√⃗ℕℝℤℚℂ≤≥≠∈∞]|f⁻¹|g'\(x\)|\(C_[fg]\)|\(O,\s*i,\s*j\)/.test(text)) {
    return text;
  }
  let out = text;
  // متجهات نصية مثل AM⃗ = (3/2)AB⃗ أو AN⃗ = 3AC⃗ - AB⃗
  out = out.replace(
    /([A-Z]{2})⃗\s*=\s*([^(،.;:]+?)(?=\s+(?:و|et|حيث|où|ثم|puis)\b|[،.;:]|$)/g,
    (_m, lhs: string, rhs: string) => {
      const cleanRhs = rhs
        .trim()
        .replace(/\((\d+)\/(\d+)\)/g, "\\frac{$1}{$2}")
        .replace(/([A-Z]{2})⃗/g, "\\overrightarrow{$1}");
      return `$\\overrightarrow{${lhs}} = ${cleanRhs}$`;
    }
  );
  out = out.replace(/([A-Z]{2})⃗/g, "$\\overrightarrow{$1}$");
  // تعريفات الدوال مثل f(x) = x² - 2x + 3 أو g(x) = x - 2√x + 2
  out = out.replace(
    /\b([fgFh])\s*\(\s*x\s*\)\s*=\s*([0-9a-zA-Z\s+\-*/()²³√x.,]+?)(?=[.،؛;]|$|\s+[\u0600-\u06FF]|\s+(?:pour|sur|puis|et|avec|où)\b)/g,
    (_m, fn: string, rhs: string) => {
      const latexRhs = rhs
        .trim()
        .replace(/(\d*)√x/g, "$1\\sqrt{x}")
        .replace(/√\(([^)]+)\)/g, "\\sqrt{$1}")
        .replace(/²/g, "^2")
        .replace(/³/g, "^3");
      return `$${fn}(x) = ${latexRhs}$`;
    }
  );
  // معادلات جبرية خام مثل x³ + x - 3 = 0 أو x² - y² = 28 أو A = n² + 3n + 4
  out = out.replace(
    /\b([A-Za-z])\s*=\s*([a-z0-9²³+\-()\s×]+?)(?=\s+(?:و|et|مضاعف|est|حيث)|[,،.;:]|$)/g,
    (_m, lhs: string, rhs: string) => {
      const r = rhs.trim();
      if (!/[²³+\-()×]/.test(r) && !/^\d+$/.test(r)) return _m;
      const lr = r.replace(/²/g, "^2").replace(/³/g, "^3").replace(/×/g, "\\times ");
      return `$${lhs} = ${lr}$`;
    }
  );
  out = out.replace(
    /\b([a-z][²³]\s*[+\-]\s*[^،.;:]+?=\s*[-+]?\d+)/g,
    (_m, eq: string) =>
      `$${eq.replace(/²/g, "^2").replace(/³/g, "^3")}$`
  );
  // جذور وكسور ومجالات ورموز شائعة
  out = out
    .replace(/√\(([^)]+)\)/g, (_m, inner: string) => `$\\sqrt{${inner.replace(/×/g, "\\times ")}}$`)
    .replace(/\b(\d{2,4})\/(\d{2,4})\b/g, "$\\frac{$1}{$2}$")
    .replace(/f⁻¹\(x\)/g, "$f^{-1}(x)$")
    .replace(/f⁻¹/g, "$f^{-1}$")
    .replace(/g'\(x\)/g, "$g'(x)$")
    .replace(/\(Cg\)/g, "$(C_g)$")
    .replace(/\(Cf\)/g, "$(C_f)$")
    .replace(/\(O,\s*i,\s*j\)/g, "$(O; \\vec{i}; \\vec{j})$")
    .replace(/(\[|\]\s*)\s*([-+]?\d+)\s*,\s*([-+]?\d+|\+∞|-∞)\s*(\[|\])/g, (_m, b1, a, b, b2) => `$${b1}${a}; ${b.replace("∞", "\\infty")}${b2}$`)
    .replace(/ℕ²/g, "$\\mathbb{N}^2$")
    .replace(/ℕ/g, "$\\mathbb{N}$")
    .replace(/ℝ/g, "$\\mathbb{R}$")
    .replace(/\bα\b/g, "$\\alpha$")
    .replace(/∈/g, "$\\in$");

  // دمج $ المتلاصقة الناتجة عرضياً
  return out.replace(/\$\$/g, " ");
}

/**
 * ينقّي صياغة السؤال العربي أو الفرنسي وفق معايير الأستاذ إبراهيم قزيبر:
 * - إزالة الترقيم المزدوج المتسرب في بداية السؤال
 * - ضبط همزة الوصل في أفعال الأمر الثلاثية العربية (احسب، ادرس، اكتب، انشر، ارسم، انقل)
 * - إزالة الاختصارات الفرنسية داخل النص العربي (TAF / IAF / PGCD / PPCM / Contraposée)
 * - ترقية الصيغ النصية الخام (Unicode) إلى تنضيد LaTeX نظيف
 */
export function normalizeKouziberDsText(raw: string, isFr: boolean): string {
  if (!raw) return "";
  let text = String(raw)
    .replace(/^\s*\d+\s*[\.\)\-]\s+/, "")
    .trim();

  text = upgradeRawUnicodeMathToLatex(text);

  if (!isFr) {
    // 1. ضبط همزة الوصل في أفعال الأمر الثلاثية (في بداية الجملة أو بعد واو/فاء/ثم/فاصلة)
    text = text
      .replace(/(^|[\s،؛:.]|و|ف)أحسب(?=\s)/g, "$1احسب")
      .replace(/(^|[\s،؛:.]|و|ف)أدرس(?=\s)/g, "$1ادرس")
      .replace(/(^|[\s،؛:.]|و|ف)أكتب(?=\s)/g, "$1اكتب")
      .replace(/(^|[\s،؛:.]|و|ف)أنشر(?=\s)/g, "$1انشر")
      .replace(/(^|[\s،؛:.]|و|ف)أرسم(?=\s)/g, "$1ارسم")
      .replace(/(^|[\s،؛:.]|و|ف)أنقل(?=\s)/g, "$1انقل");

    // 2. تنقية الاختصارات الفرنسية داخل النصوص العربية مع حماية صيغ $...$ من إدخال نص عربي داخل النمط الرياضي
    text = text
      .replace(/\s*\(\s*TAF\s*\)/gi, "")
      .replace(/\s*\(\s*IAF\s*\)/gi, "")
      .replace(/\s*\(\s*Contraposée\s*\)/gi, "")
      .replace(
        /\$?\s*(?:\\text\{)?PGCD\}?\s*\(\s*([a-zA-Z0-9]+)\s*,\s*([a-zA-Z0-9]+)\s*\)\s*\$?/g,
        (_m, a: string, b: string) => `القاسم المشترك الأكبر $${a} \\wedge ${b}$`
      )
      .replace(
        /\$?\s*(?:\\text\{)?PPCM\}?\s*\(\s*([a-zA-Z0-9]+)\s*,\s*([a-zA-Z0-9]+)\s*\)\s*\$?/g,
        (_m, a: string, b: string) => `المضاعف المشترك الأصغر $${a} \\vee ${b}$`
      )
      .replace(/\bPGCD\b/g, "القاسم المشترك الأكبر")
      .replace(/\bPPCM\b/g, "المضاعف المشترك الأصغر");

    // تصحيح المسافات المزدوجة الناتجة عن الحذف
    text = text.replace(/\s{2,}/g, " ").replace(/\s+([،؛:.؟])/g, "$1");
  }

  return text.trim();
}

const PART_PREFIX_AR =
  /^(الجزء\s+(?:الأول|الثاني|الثالث|الرابع|1|2|3|I{1,3}))\s*[:：\-–]?\s*/;
const PART_PREFIX_FR =
  /^(Partie\s+(?:I{1,3}|IV|1|2|3|4))\s*[:：\-–]?\s*/i;

const SETUP_START_AR =
  /^(?:نعتبر|لتكن|ليكن|في\s+المستوى|في\s+الفضاء|الفضاء\s+منسوب|المستوى\s+منسوب|يحتوي\s+(?:كيس|صندوق)|نرمي|نضع|نرمز)/;
const SETUP_START_FR =
  /^(?:On\s+considère|Soit|Soient|Dans\s+le\s+plan|Dans\s+l'espace|L'espace\s+est\s+rapporté|Le\s+plan\s+est\s+rapporté|Une\s+urne\s+contient|Un\s+sac\s+contient|On\s+pose|On\s+note)/i;

const ACTION_VERB_AR =
  /^(?:احسب|بين|بيّن|حدد|حدّد|ادرس|حل|تحقق|استنتج|أنشئ|برهن|أعط|اعط|قارن|مثل|مثّل|فكك|فكّك|عبّر|عبر|انشر|عمّل|عمل|بسّط|بسط|ضع|اكتب|استعمل|باستعمال|بتطبيق|انطلاقاً|ارسم|أوجد|أثبت)(?=\s|$|[،؛:.])/;
const ACTION_VERB_FR =
  /^(?:Calculer|Montrer|Démontrer|Déterminer|Étudier|Etudier|Résoudre|Vérifier|En\s+déduire|Déduire|Construire|Tracer|Donner|Exprimer|Développer|Factoriser|Simplifier|Dresser|Écrire|Ecrire|À\s+l'aide|En\s+utilisant|Représenter|Préciser|Justifier|Comparer|Décomposer)\b/i;

/**
 * يفصل جملة المعطيات/الديباجة التمهيدية عن جملة السؤال الفعلي بشرط عدم القطع داخل صيغة $...$
 */
function splitContextStemAndQuestion(
  text: string,
  isFr: boolean
): { stem: string; question: string } | null {
  const setupRegex = isFr ? SETUP_START_FR : SETUP_START_AR;
  const actionRegex = isFr ? ACTION_VERB_FR : ACTION_VERB_AR;

  if (!setupRegex.test(text)) return null;

  // نبحث عن أول فاصل جملة (نقطة يتبعها فراغ) يقع خارج حدود $...$ ويكون ما بعده فعل أمر رياضي واضح
  let inMath = false;
  for (let i = 0; i < text.length - 1; i++) {
    const ch = text[i];
    if (ch === "$" && text[i - 1] !== "\\") {
      inMath = !inMath;
      continue;
    }
    if (inMath) continue;

    // فاصل نقطة ". " (غير داخل رقم عشري)
    if (ch === "." && /\s/.test(text[i + 1])) {
      const prev = text[i - 1] || "";
      const nextSlice = text.slice(i + 1).trim();
      if (/\d/.test(prev) && /^\d/.test(nextSlice)) continue; // رقم عشري
      if (i >= 18 && nextSlice.length >= 10 && actionRegex.test(nextSlice)) {
        const stem = text.slice(0, i + 1).trim();
        return {
          stem: highlightBoxedFunctionInText(stem),
          question: nextSlice,
        };
      }
    }
  }

  return null;
}

/**
 * يهيكل قائمة أسئلة تمرين واحد وفق طريقة التقديم الأصيلة للأستاذ إبراهيم قزيبر:
 * - يستخرج ديباجة التمرين المستقلة (غير المرقمة) إن وجدت في السؤال الأول
 * - يستخرج عناوين الأجزاء (الجزء الأول / الجزء الثاني) وديباجة كل جزء
 * - يؤطّر الدوال والمتتاليات المركزية بـ \boxed{...}
 * - يحافظ على الفهرسة الأصلية (originalIndex) لضمان تطابق 100% مع سلم التنقيط وعناصر الإجابة
 */
export function structureExerciseForKouziberPresentation(
  rawQuestions: string[],
  isFr: boolean
): KouziberStructuredExercise {
  const partRegex = isFr ? PART_PREFIX_FR : PART_PREFIX_AR;
  let exerciseIntro: string | undefined;
  let partsCount = 0;
  const items: KouziberStructuredQuestionItem[] = [];

  for (let idx = 0; idx < rawQuestions.length; idx++) {
    let clean = normalizeKouziberDsText(rawQuestions[idx] || "", isFr);
    let partBanner: string | undefined;
    let partIntro: string | undefined;

    const partMatch = clean.match(partRegex);
    if (partMatch) {
      partBanner = partMatch[1].trim();
      partsCount++;
      clean = clean.slice(partMatch[0].length).trim();
    }

    const split = splitContextStemAndQuestion(clean, isFr);
    if (split) {
      if (idx === 0 && !partBanner) {
        exerciseIntro = split.stem;
      } else {
        partIntro = split.stem;
      }
      clean = split.question;
    } else {
      clean = highlightBoxedFunctionInText(clean);
    }

    items.push({
      originalIndex: idx,
      partBanner,
      partIntro,
      questionBody: clean,
    });
  }

  return {
    exerciseIntro,
    items,
    hasMultipleParts: partsCount >= 2,
  };
}

/**
 * يرصد تلقائياً ما إذا كان الفرض المحروس يتضمن سؤال إنشاء مبياني لمنحنى دالة (C_f) أو (C_g)
 * لتفعيل ملحق المعلم المتعامد الممنظم (O, i, j) المخصص لإجابة التلميذ كما في نماذج قزيبر.
 */
export function detectNeedsStudentCoordinateGrid(
  questionsAr: string[],
  questionsFr: string[]
): boolean {
  const probe = [...questionsAr, ...questionsFr].join(" ");
  return /(?:أنشئ|ارسم|مثّل|مثل)\s+[^.؟!]{0,70}(?:المنحنى|\(C_[a-z]\)|منحنى)|(?:أنشئه|ارسمه)\s+في\s+معلم|(?:tracer|construire|représenter\s+graphiquement)\s+[^.?!]{0,70}(?:la\s+courbe|\(C_[a-z]\)|dans\s+un\s+repère)/i.test(
    probe
  );
}
