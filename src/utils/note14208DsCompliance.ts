/**
 * محقق مطابقة الفرض المحروس للمذكرة 142-08 قبل الطباعة:
 * مكونات الفرض ونسب أهميتها (جداول الملاحق)، تغطية 75% على الأقل من مضامين الفترة،
 * المستويات المهارية N1/N2/N3 الفعلية، المدة، مجموع النقط، وظهور سلم التنقيط على الورقة.
 */
import type { LessonItem } from "../data/curriculum";
import { getNote14208Annex, getNote14208DsSpec, normalizedComponentWeights } from "../data/note14208Annexes";
import { checkNote14208SkillDistribution, isMoroccanNationalTrack } from "./note14208SkillLevels";

export type ComplianceStatus = "PASS" | "WARN" | "FAIL";

export interface Note14208ComplianceItem {
  id: "CONTENTS" | "COVERAGE" | "LEVELS" | "DURATION" | "TOTAL" | "BAREME";
  titleAr: string;
  status: ComplianceStatus;
  detailAr: string;
}

export interface Note14208ComplianceReport {
  applicable: boolean;
  items: Note14208ComplianceItem[];
  passCount: number;
  /** تغطية مضامين الفرض المحددة في الملحق (0–100) */
  coveragePercent: number;
  officialDurationMinutes: number;
  /** أسابيع الفرض حسب الملحق */
  schedule?: { dmGiven: number; dmCorrected: number; dsWeek: number; dsCorrected: number };
}

export interface Note14208ComplianceInput {
  trackCode: string;
  semester: "S1" | "S2";
  dsKey: string;
  /** الدروس الفعلية للفرض بأوزانها */
  lessons: Pick<LessonItem, "lessonAr" | "lessonFr" | "weight" | "note14208ComponentsAr">[];
  /** دروس الفرض كما في الملحق (CURRICULUM_DB)، لمعرفة المكونات التي يغطيها كل درس */
  officialLessons: Pick<LessonItem, "lessonFr" | "weight" | "note14208ComponentsAr">[];
  /** نقط كل مستوى في الفرض الفعلي */
  levelPoints: { n1: number; n2: number; n3: number };
  totalPoints: number;
  /** الزمن المقدر لإنجاز التلميذ (دقائق)، إن توفر */
  estimatedStudentMinutes?: number;
  showQuestionBareme: boolean;
}

const pct = (x: number, total: number) => (total > 0 ? Math.round((x * 100) / total) : 0);

export function evaluateNote14208DsCompliance(input: Note14208ComplianceInput): Note14208ComplianceReport {
  const annex = getNote14208Annex(input.trackCode);
  const spec = getNote14208DsSpec(input.trackCode, input.semester, input.dsKey);
  if (!isMoroccanNationalTrack(input.trackCode) || !annex || !spec) {
    return { applicable: false, items: [], passCount: 0, coveragePercent: 0, officialDurationMinutes: 0 };
  }
  const items: Note14208ComplianceItem[] = [];
  const officialDurationMinutes = annex.durationHours * 60;
  const componentWeights = normalizedComponentWeights(spec);

  // مكونات الملحق التي يغطيها كل درس رسمي، ثم الدروس الفعلية التي تطابقها
  const officialByLesson = new Map(input.officialLessons.map((l) => [l.lessonFr, l]));
  const actualTotal = input.lessons.reduce((a, l) => a + (l.weight || 0), 0) || 1;
  const actualByComponent = new Map<string, number>();
  for (const l of input.lessons) {
    const comps = (l.note14208ComponentsAr || officialByLesson.get(l.lessonFr)?.note14208ComponentsAr || []).filter((comp) =>
      spec.components.some((c) => c.ar === comp)
    );
    // درس يغطي عدة مكونات: يُوزع وزنه عليها بنسب الجدول
    const compWeight = (comp: string) => componentWeights[spec.components.findIndex((c) => c.ar === comp)] || 0;
    const compSum = comps.reduce((a, comp) => a + compWeight(comp), 0);
    for (const comp of comps) {
      const share = compSum > 0 ? ((l.weight || 0) * compWeight(comp)) / compSum : 0;
      actualByComponent.set(comp, (actualByComponent.get(comp) || 0) + (share * 100) / actualTotal);
    }
  }

  // 1. المكونات ونسب أهميتها
  const missing: string[] = [];
  const offWeight: string[] = [];
  spec.components.forEach((comp, i) => {
    const actual = Math.round(actualByComponent.get(comp.ar) || 0);
    if (actual === 0) missing.push(comp.ar);
    else if (Math.abs(actual - componentWeights[i]) > 10) offWeight.push(`${comp.ar}: ${actual}% بدل ${componentWeights[i]}%`);
  });
  const expectedList = spec.components.map((comp, i) => `${comp.ar} ${componentWeights[i]}%`).join(" · ");
  items.push({
    id: "CONTENTS",
    titleAr: "مكونات الفرض ونسب أهميتها",
    status: missing.length ? "FAIL" : offWeight.length ? "WARN" : "PASS",
    detailAr: missing.length
      ? `مكونات غائبة: ${missing.join("، ")}. المطلوب حسب جدول الشعبة: ${expectedList}.`
      : offWeight.length
      ? `نسب بعيدة عن الجدول (أكثر من 10 نقط مئوية): ${offWeight.join(" ؛ ")}.`
      : `مطابق لجدول الشعبة: ${expectedList}.`,
  });

  // 2. التغطية: حصة الفرض المخصصة لمضامين الفترة
  const coveragePercent = Math.min(100, Math.round([...actualByComponent.values()].reduce((a, b) => a + b, 0)));
  items.push({
    id: "COVERAGE",
    titleAr: "تغطية البرنامج المنجز (75% على الأقل)",
    status: coveragePercent >= 75 ? "PASS" : "FAIL",
    detailAr:
      coveragePercent >= 75
        ? `${coveragePercent}% من نقط الفرض تخص مضامين هذه الفترة.`
        : `${coveragePercent}% فقط من نقط الفرض تخص مضامين هذه الفترة، والمطلوب 75% على الأقل.`,
  });

  // 3. المستويات المهارية الفعلية (حسب نقط الأسئلة)
  const lvTotal = input.levelPoints.n1 + input.levelPoints.n2 + input.levelPoints.n3;
  const dist = {
    n1: pct(input.levelPoints.n1, lvTotal),
    n2: pct(input.levelPoints.n2, lvTotal),
    n3: 0,
  };
  dist.n3 = 100 - dist.n1 - dist.n2;
  const levelCheck = checkNote14208SkillDistribution(dist, input.trackCode, "DS");
  items.push({
    id: "LEVELS",
    titleAr: "المستويات المهارية N1 / N2 / N3",
    status: levelCheck.ok ? "PASS" : "WARN",
    detailAr: `التوزيع الفعلي للنقط: N1 ${dist.n1}% · N2 ${dist.n2}% · N3 ${dist.n3}%. ${
      levelCheck.ok ? levelCheck.ruleAr : levelCheck.issuesAr.join(" ")
    }`,
  });

  // 4. المدة
  const minutes = input.estimatedStudentMinutes === undefined ? undefined : Math.round(input.estimatedStudentMinutes);
  const durationLabel = annex.durationHours === 2 ? "ساعتان" : "ساعة واحدة";
  items.push({
    id: "DURATION",
    titleAr: `مدة الإنجاز (${durationLabel})`,
    status: minutes === undefined || minutes <= officialDurationMinutes ? "PASS" : "WARN",
    detailAr:
      minutes === undefined
        ? `مدة الفرض حسب الجدول: ${durationLabel}.`
        : minutes <= officialDurationMinutes
        ? `الزمن المقدر للتلميذ ${minutes} د، داخل مدة ${officialDurationMinutes} د.`
        : `الزمن المقدر للتلميذ ${minutes} د يتجاوز مدة الفرض (${officialDurationMinutes} د): خفف عدد الأسئلة.`,
  });

  // 5. مجموع النقط
  const totalOk = Math.abs(input.totalPoints - 20) <= 0.01;
  items.push({
    id: "TOTAL",
    titleAr: "مجموع النقط 20",
    status: totalOk ? "PASS" : "FAIL",
    detailAr: totalOk ? "مجموع نقط الأسئلة 20 بالضبط." : `مجموع نقط الأسئلة ${input.totalPoints.toFixed(2)} بدل 20.`,
  });

  // 6. سلم التنقيط على ورقة الموضوع
  items.push({
    id: "BAREME",
    titleAr: "سلم التنقيط المفصل على ورقة الموضوع",
    status: input.showQuestionBareme ? "PASS" : "WARN",
    detailAr: input.showQuestionBareme
      ? "نقطة كل سؤال تظهر على ورقة الموضوع."
      : "فعّل إظهار نقطة كل سؤال على ورقة الموضوع.",
  });

  return {
    applicable: true,
    items,
    passCount: items.filter((i) => i.status === "PASS").length,
    coveragePercent,
    officialDurationMinutes,
    schedule: { dmGiven: spec.dm.given, dmCorrected: spec.dm.corrected, dsWeek: spec.ds.week, dsCorrected: spec.ds.corrected },
  };
}
