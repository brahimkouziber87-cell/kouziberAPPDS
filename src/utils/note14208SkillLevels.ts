/**
 * المصدر الوحيد لنسب المستويات المهارية N1/N2/N3 كما حددتها المذكرة 142-08:
 * - الفروض المحروسة لمسالك الآداب والعلوم الإنسانية والتعليم الأصيل والفنون التطبيقية:
 *   حوالي 60% للمستوى الأول و40% للمستوى الثاني.
 * - الفروض المحروسة لباقي المسالك: المستوى الثالث بين 10% و20%، وتوزيع متوازن بين المستويين الأول والثاني.
 * - الفروض المنزلية: مجموع المستويين الثاني والثالث بين 30% و60%.
 * المستويات: N1 تطبيق مباشر للمعارف، N2 معارف غير مشار إليها في السؤال في وضعية مألوفة، N3 وضعية غير مألوفة.
 */

export type Note14208AssessmentKind = "DS" | "DM";

export interface SkillDistribution {
  n1: number;
  n2: number;
  n3: number;
}

export interface Note14208SkillCheck {
  ok: boolean;
  issuesAr: string[];
  ruleAr: string;
}

/** مسالك البعثة الفرنسية غير معنية بالمذكرة 142-08 */
export function isMoroccanNationalTrack(trackCode: string): boolean {
  return !/^(2NDE|1ERE|TERM)/i.test(String(trackCode || ""));
}

export function isNote14208LiteraryTrack(trackCode: string): boolean {
  return /LETTRES|LSH|ASIL|ORIGIN|ARTS?(_|$)/i.test(String(trackCode || ""));
}

export function getNote14208SkillRuleAr(trackCode: string, kind: Note14208AssessmentKind = "DS"): string {
  if (kind === "DM") return "الفرض المنزلي: مجموع المستويين N2 وN3 بين 30% و60% (المذكرة 142-08).";
  return isNote14208LiteraryTrack(trackCode)
    ? "الفرض المحروس (آداب، أصيل، فنون تطبيقية): حوالي 60% للمستوى N1 و40% للمستوى N2 (المذكرة 142-08)."
    : "الفرض المحروس: المستوى N3 بين 10% و20% مع توزيع متوازن بين N1 وN2 (المذكرة 142-08).";
}

/** التوزيع الافتراضي المطابق للمذكرة لكل مسلك ونوع فرض. */
export function getNote14208SkillDistribution(trackCode: string, kind: Note14208AssessmentKind = "DS"): SkillDistribution {
  const literary = isNote14208LiteraryTrack(trackCode);
  if (kind === "DM") return literary ? { n1: 60, n2: 30, n3: 10 } : { n1: 45, n2: 40, n3: 15 };
  if (literary) return { n1: 60, n2: 40, n3: 0 };
  if (/SM/i.test(trackCode)) return { n1: 40, n2: 40, n3: 20 };
  return { n1: 45, n2: 40, n3: 15 };
}

/** هل يحترم التوزيع حدود المذكرة؟ */
export function checkNote14208SkillDistribution(
  dist: SkillDistribution,
  trackCode: string,
  kind: Note14208AssessmentKind = "DS"
): Note14208SkillCheck {
  const ruleAr = getNote14208SkillRuleAr(trackCode, kind);
  const issuesAr: string[] = [];
  const { n1, n2, n3 } = dist;
  if (Math.round(n1 + n2 + n3) !== 100) issuesAr.push(`مجموع النسب ${n1 + n2 + n3}% بدل 100%.`);
  if (kind === "DM") {
    const deep = n2 + n3;
    if (deep < 30 || deep > 60) issuesAr.push(`مجموع N2 وN3 = ${deep}%، والمطلوب بين 30% و60%.`);
  } else if (isNote14208LiteraryTrack(trackCode)) {
    if (n3 > 0) issuesAr.push(`المستوى N3 (${n3}%) غير منصوص عليه في فروض هذا المسلك.`);
    if (n1 < 55 || n1 > 65) issuesAr.push(`المستوى N1 = ${n1}%، والمطلوب حوالي 60%.`);
  } else {
    if (n3 < 10 || n3 > 20) issuesAr.push(`المستوى N3 = ${n3}%، والمطلوب بين 10% و20%.`);
    if (Math.abs(n1 - n2) > 15) issuesAr.push(`N1 (${n1}%) وN2 (${n2}%) غير متوازنين.`);
  }
  return { ok: issuesAr.length === 0, issuesAr, ruleAr };
}

/** يعيد توزيعاً مقترحاً إلى حدود المذكرة (يُعاد التوزيع الافتراضي إذا تعذر التصحيح البسيط). */
export function clampToNote14208(
  dist: SkillDistribution,
  trackCode: string,
  kind: Note14208AssessmentKind = "DS"
): SkillDistribution {
  if (!isMoroccanNationalTrack(trackCode)) return dist;
  if (checkNote14208SkillDistribution(dist, trackCode, kind).ok) return dist;
  if (kind === "DS" && !isNote14208LiteraryTrack(trackCode)) {
    const n3 = Math.min(20, Math.max(10, dist.n3));
    const rest = 100 - n3;
    const n1 = Math.round((rest / 2) / 5) * 5;
    const fixed = { n1, n2: rest - n1, n3 };
    if (checkNote14208SkillDistribution(fixed, trackCode, kind).ok) return fixed;
  }
  return getNote14208SkillDistribution(trackCode, kind);
}
