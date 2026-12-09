/**
 * السلاسل المتدرجة بالنجوم (★ ← ★★★★) مربوطة بمستويات المذكرة 142-08:
 *   ★    = N1 تطبيق مباشر للمعارف (السؤال الأول)
 *   ★★   = N1 باقي أسئلة التطبيق المباشر
 *   ★★★  = N2 توظيف معارف غير مشار إليها في السؤال، في وضعية مألوفة
 *   ★★★★ = N3 وضعية غير مألوفة
 * تُبنى السلسلة من تمارين التطبيق الحقيقية (الصيغ A وB وC وD لكل درس) مع عناصر إجابتها عند توفرها:
 * كل تمرين يُقطع حسب مستويات أسئلته، وتُرتب المقاطع تصاعدياً حسب النجوم داخل كل مسار (صيغة)، والمقطع اللاحق من نفس التمرين
 * يُقدَّم كـ«تتمة التمرين n» حتى تبقى الأسئلة المترابطة صحيحة. لا يُكرر أي سؤال ولا يُضاف سؤال عام.
 */
import { getQuestionBaremesAndLevels, getVariantQuestions, LessonItem } from "../data/curriculum";
import { getDedicatedExercise } from "../data/dedicatedExercises";
import { generateExerciseCorrection } from "./correctionGenerator";

export type StarLevel = 1 | 2 | 3 | 4;
export type SkillLevel = "N1" | "N2" | "N3";

export interface StarLevelDefinition {
  star: StarLevel;
  stars: "★" | "★★" | "★★★" | "★★★★";
  level: SkillLevel;
  labelAr: string;
  labelFr: string;
}

export const STAR_LEVELS: Record<StarLevel, StarLevelDefinition> = {
  1: { star: 1, stars: "★", level: "N1", labelAr: "تطبيق مباشر للمعارف", labelFr: "Application directe" },
  2: { star: 2, stars: "★★", level: "N1", labelAr: "تطبيق للمعارف في عدة خطوات", labelFr: "Application en plusieurs étapes" },
  3: {
    star: 3,
    stars: "★★★",
    level: "N2",
    labelAr: "توظيف معارف غير مشار إليها في وضعية مألوفة",
    labelFr: "Mobilisation de connaissances non indiquées, situation familière",
  },
  4: { star: 4, stars: "★★★★", level: "N3", labelAr: "وضعية غير مألوفة", labelFr: "Situation non familière" },
};

export interface GraduatedSeriesExercise {
  number: number;
  star: StarLevel;
  stars: StarLevelDefinition["stars"];
  level: SkillLevel;
  lessonAr: string;
  lessonFr: string;
  /** رقم المسار: 1 للصيغة الأولى، 2 فما فوق لتمارين مماثلة بقيم أخرى */
  path: number;
  /** رقم التمرين الذي يُكمله هذا المقطع (نفس المعطيات) */
  continuesExercise?: number;
  questionsAr: string[];
  questionsFr: string[];
  /** عناصر الإجابة لكل سؤال (فارغة إذا لم تتوفر) */
  solutionsAr: string[];
  solutionsFr: string[];
  hasSolutions: boolean;
  capacityAr: string;
  capacityFr: string;
}

interface SourceQuestion {
  ar: string;
  fr: string;
  solAr: string;
  solFr: string;
  level: SkillLevel;
}

const stripNumber = (txt: string) =>
  String(txt || "")
    .replace(/^\s*(?:Partie\s+[IVX]+\s*[—\-:]\s*|الجزء\s+[IVXأ-ي]+\s*[—\-:]\s*)?/i, "")
    .replace(/^\s*\d+\s*[\.\)\-]\s*/, "")
    .trim();

/** تمارين الدرس الحقيقية (صيغ مختلفة بدون تكرار) مع مستوى كل سؤال وعناصر إجابته. */
export function collectLessonExerciseSources(lesson: LessonItem): SourceQuestion[][] {
  const seen = new Set<string>();
  const sources: SourceQuestion[][] = [];
  for (const model of ["A", "B", "C", "D"] as const) {
    const { questionsAr, questionsFr } = getVariantQuestions(lesson, model, false, 0);
    const k = Math.min(questionsAr.length, questionsFr.length || questionsAr.length);
    if (k === 0) continue;
    const sig = questionsAr.slice(0, k).map(stripNumber).join("|");
    if (seen.has(sig)) continue;
    seen.add(sig);

    let solsAr: string[] = [];
    let solsFr: string[] = [];
    if (!lesson.hasCustomQuestions && !lesson.isImportedSimulation) {
      const dedicated = getDedicatedExercise(lesson.lessonFr, model, { hours: lesson.hours });
      if (dedicated && dedicated.questions.length === k) {
        solsAr = dedicated.questions.map((q) => q.s.ar);
        solsFr = dedicated.questions.map((q) => q.s.fr);
      } else if (model === "A" && lesson.sampleSolutionAr?.length === k) {
        solsAr = lesson.sampleSolutionAr;
        solsFr = lesson.sampleSolutionFr || [];
      } else if (model === "B" && lesson.sampleSolutionModelB_Ar?.length === k) {
        solsAr = lesson.sampleSolutionModelB_Ar;
        solsFr = lesson.sampleSolutionModelB_Fr || [];
      }
    }
    if (solsAr.length !== k || solsAr.some((s) => !s || !s.trim())) {
      const corr = generateExerciseCorrection(
        lesson,
        0,
        model,
        questionsAr.slice(0, k),
        questionsFr.slice(0, k)
      );
      if (corr.solutions.length === k) {
        solsAr = corr.solutions.map((s) => s.solutionTextAr || "");
        solsFr = corr.solutions.map((s) => s.solutionTextFr || "");
      }
    }

    const levels: SkillLevel[] =
      lesson.customQuestionLevels && lesson.customQuestionLevels.length === k
        ? lesson.customQuestionLevels
        : getQuestionBaremesAndLevels(100, k, 45, 40, 15).map((m) => m.level as SkillLevel);

    sources.push(
      Array.from({ length: k }, (_, i) => ({
        ar: stripNumber(questionsAr[i]),
        fr: stripNumber(questionsFr[i] || questionsAr[i]),
        solAr: solsAr[i] || "",
        solFr: solsFr[i] || "",
        level: levels[i] || "N2",
      }))
    );
  }
  return sources;
}

const swapFirstTwo = <T,>(arr: T[]): T[] => (arr.length >= 2 ? [arr[1], arr[0], ...arr.slice(2)] : arr);

const starOf = (q: SourceQuestion, isFirst: boolean): StarLevel =>
  q.level === "N3" ? 4 : q.level === "N2" ? 3 : isFirst ? 1 : 2;

/** يقطع تمريناً إلى مقاطع متتالية حسب النجوم (تصاعدياً دائماً حتى تبقى الأسئلة المترابطة في ترتيبها). */
export function splitSourceByStars(source: SourceQuestion[]): Array<{ star: StarLevel; questions: SourceQuestion[] }> {
  const segments: Array<{ star: StarLevel; questions: SourceQuestion[] }> = [];
  let current: StarLevel = 1;
  source.forEach((q, i) => {
    const star = Math.max(current, starOf(q, i === 0)) as StarLevel;
    current = star;
    const last = segments[segments.length - 1];
    if (last && last.star === star) last.questions.push(q);
    else segments.push({ star, questions: [q] });
  });
  return segments;
}

/**
 * يبني سلسلة متدرجة من targetCount تمريناً على الأكثر (أقل إذا لم تتوفر تمارين حقيقية كافية).
 * starFilter يحصر السلسلة في مستوى واحد من النجوم.
 */
export function buildGraduatedSeries(
  lessons: LessonItem[],
  targetCount = 8,
  starFilter: "ALL" | StarLevel = "ALL",
  startWithModelB = false
): GraduatedSeriesExercise[] {
  const safeCount = Math.min(20, Math.max(1, targetCount));
  const perLesson = lessons.map((lesson) => ({
    lesson,
    sources: (startWithModelB ? swapFirstTwo(collectLessonExerciseSources(lesson)) : collectLessonExerciseSources(lesson)).map((src) =>
      splitSourceByStars(src).filter((seg) => starFilter === "ALL" || seg.star === starFilter)
    ),
  }));

  // نختار التمارين مصدراً بعد مصدر وبالتناوب بين الدروس حتى نبلغ العدد المطلوب
  type Picked = { lessonIdx: number; sourceIdx: number; segIdx: number; star: StarLevel; questions: SourceQuestion[] };
  const picked: Picked[] = [];
  const maxSources = Math.max(0, ...perLesson.map((p) => p.sources.length));
  outer: for (let s = 0; s < maxSources; s++) {
    for (let l = 0; l < perLesson.length; l++) {
      const segs = perLesson[l].sources[s];
      if (!segs) continue;
      for (let g = 0; g < segs.length; g++) {
        if (picked.length >= safeCount) break outer;
        picked.push({ lessonIdx: l, sourceIdx: s, segIdx: g, star: segs[g].star, questions: segs[g].questions });
      }
    }
  }

  // مسار متدرج كامل (★ ← ★★★★) لكل صيغة، ثم الصيغة الموالية كتمارين مماثلة بقيم أخرى
  picked.sort((a, b) => a.sourceIdx - b.sourceIdx || a.star - b.star || a.lessonIdx - b.lessonIdx || a.segIdx - b.segIdx);

  const numberOf = new Map<string, number>();
  return picked.map((p, i) => {
    const number = i + 1;
    const key = `${p.lessonIdx}:${p.sourceIdx}`;
    const continuesExercise = numberOf.get(key);
    numberOf.set(key, number);
    const lesson = perLesson[p.lessonIdx].lesson;
    const def = STAR_LEVELS[p.star];
    const hasSolutions = p.questions.every((q) => q.solAr.trim().length > 0);
    return {
      number,
      star: p.star,
      stars: def.stars,
      level: def.level,
      lessonAr: lesson.lessonAr,
      lessonFr: lesson.lessonFr,
      path: p.sourceIdx + 1,
      continuesExercise,
      questionsAr: p.questions.map((q) => q.ar),
      questionsFr: p.questions.map((q) => q.fr),
      solutionsAr: p.questions.map((q) => q.solAr),
      solutionsFr: p.questions.map((q) => q.solFr),
      hasSolutions,
      capacityAr: lesson.capacitiesAr?.[p.segIdx % Math.max(1, lesson.capacitiesAr.length)] || lesson.lessonAr,
      capacityFr: lesson.capacitiesFr?.[p.segIdx % Math.max(1, lesson.capacitiesFr.length)] || lesson.lessonFr,
    };
  });
}
