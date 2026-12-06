/**
 * عقد الربط مع تطبيق التدبير (kouziberAPP) — البروتوكول PEDAGOGICAL_COMPANION_BRIDGE_V1
 *
 * تطبيق التدبير ← تطبيق الوثائق:
 *   - بطاقة القسم التشخيصية (بدون kind، تحمل recommendedDocumentType)
 *   - kind: "exam_feedback"  بطاقة نتائج فرض (إحصاءات وتوزيع النقط)
 *   - kind: "class_roster"   لائحة تلاميذ القسم (رمز مسار + الاسم)
 * تطبيق الوثائق ← تطبيق التدبير:
 *   - kind: "exam_marks"     نقط فرض لكل تلميذ (ماسح QCM، تصحيح OCR، دفتر النقط)
 *
 * الأسدس يُكتب دائماً "s1" / "s2" والفرض "f1".."f4" كما في قاعدة بيانات تطبيق التدبير.
 */

import { CURRICULUM_DB, SemesterType } from "../data/curriculum";

export const MANAGEMENT_BRIDGE_PROTOCOL = "PEDAGOGICAL_COMPANION_BRIDGE_V1";

export type ManagementSemester = "s1" | "s2";
export type ManagementExamKey = "f1" | "f2" | "f3" | "f4";
export type ExamMarksSource = "QCM_SCANNER" | "OCR_GRADER" | "GRADEBOOK";

export interface ManagementRosterStudent {
  massar: string;
  name: string;
  orderNum?: number;
}

export interface ManagementClassRoster {
  protocol: typeof MANAGEMENT_BRIDGE_PROTOCOL;
  kind: "class_roster";
  className: string;
  streamCode?: string;
  semester?: ManagementSemester;
  students: ManagementRosterStudent[];
  exportedAt?: string;
}

export interface ExamMarkEntry {
  massar: string;
  name: string;
  /** النقطة على 20، أو null للغائب */
  mark: number | null;
  absent?: boolean;
}

export interface ExamMarksPayload {
  protocol: typeof MANAGEMENT_BRIDGE_PROTOCOL;
  kind: "exam_marks";
  source: ExamMarksSource;
  className: string;
  semester: ManagementSemester;
  examKey: ManagementExamKey;
  examTitle?: string;
  exportedAt: string;
  students: ExamMarkEntry[];
}

export interface ExamFeedbackDistributionBand {
  count: number;
  percent: number;
}

export interface ManagementExamFeedback {
  protocol: typeof MANAGEMENT_BRIDGE_PROTOCOL;
  kind: "exam_feedback";
  className: string;
  semester: ManagementSemester;
  examNumber: number;
  examKey: string;
  stream?: { code?: string; label?: string; coefficient?: number; examsPerSemester?: number };
  topics?: string;
  stats: {
    presentCount: number;
    avgMark: number;
    medianMark?: number;
    stdDev: number;
    passRate: number;
    failCount?: number;
    distribution?: {
      veryLow?: ExamFeedbackDistributionBand;
      low?: ExamFeedbackDistributionBand;
      medium?: ExamFeedbackDistributionBand;
      good?: ExamFeedbackDistributionBand;
      excellent?: ExamFeedbackDistributionBand;
    };
  };
  strugglingStudentsCount?: number;
  absentsCount?: number;
  difficulties?: string;
  remediation?: string;
}

export type ManagementBridgeMessage =
  | { kind: "class_brief"; data: Record<string, any> }
  | { kind: "exam_feedback"; data: ManagementExamFeedback }
  | { kind: "class_roster"; data: ManagementClassRoster }
  | { kind: "exam_marks"; data: ExamMarksPayload }
  | { kind: "unknown"; data: unknown };

const num = (v: unknown, fallback = 0): number => {
  const n = typeof v === "string" ? parseFloat(v.replace(",", ".")) : Number(v);
  return Number.isFinite(n) ? n : fallback;
};

/** "الأسدس الثاني" / "s2" / 2 / "S2" → "s2" ؛ كل ما عدا ذلك → "s1" */
export function normalizeManagementSemester(value: unknown): ManagementSemester {
  const s = String(value ?? "").trim().toLowerCase();
  return s === "s2" || s === "2" || s === "sem2" || s.includes("الثاني") ? "s2" : "s1";
}

export function toStudioSemester(value: unknown): SemesterType {
  return normalizeManagementSemester(value) === "s2" ? "S2" : "S1";
}

export function normalizeExamKey(value: unknown): ManagementExamKey {
  const m = String(value ?? "").match(/([1-4])/);
  return (m ? `f${m[1]}` : "f1") as ManagementExamKey;
}

/** DS1 → f1 (مفتاح الفرض في تطبيق الوثائق نحو مفتاح تطبيق التدبير) */
export function studioDsKeyToExamKey(dsKey: string): ManagementExamKey {
  return normalizeExamKey(dsKey);
}

type Level = "TC" | "1BAC" | "2BAC" | null;

function detectLevel(className: string): Level {
  const s = className.toLowerCase();
  if (/(^|[^0-9])2\s*(?:ème|eme)?\s*(?:bac|باك|ب\b|b)|الثانية|ثانية\s*باك/.test(s)) return "2BAC";
  if (/(^|[^0-9])1\s*(?:ère|ere)?\s*(?:bac|باك|ب\b|b)|الأولى|الاولى|أولى\s*باك|اولى\s*باك/.test(s)) return "1BAC";
  if (/جذع|\btc|tronc/.test(s)) return "TC";
  return null;
}

function detectStreamCode(className: string): string | null {
  const s = className.toLowerCase();
  if (/علوم رياضية|العلوم الرياضية|\bsm[ab]?\b|[12]\s*b?sm/.test(s)) return "SM";
  if (/فيزيائية|\bpc\b|[12]\s*b?pc/.test(s)) return "PC";
  if (/الحياة والأرض|الحياة والارض|\bsvt\b/.test(s)) return "SVT";
  if (/زراعية|agro/.test(s)) return "AGRO";
  if (/تجريبية|\bse\b|\bexp\b/.test(s)) return "SE";
  if (/تكنولوجيات|كهربائية|ميكانيكية|\bste\b|\bstm\b/.test(s)) return "TECH";
  if (/اقتصاد|إقتصاد|تدبير|\beco\b|\bsgc\b|\btgc\b/.test(s)) return "ECO";
  if (/آداب|اداب|إنسانية|انسانية|أصيل|اصيل|\blsh\b|\btcl/.test(s)) return /جذع|\btc/.test(s) ? "LIT" : "BAC_LSH";
  if (/تكنولوجي|\btct\b/.test(s)) return "TCT";
  if (/جذع مشترك علمي|مشترك علمي|\btcs/.test(s)) return "TCS";
  return null;
}

/**
 * يحدد مسلك تطبيق الوثائق (مفتاح CURRICULUM_DB) انطلاقاً من اسم القسم ورمز الشعبة في تطبيق التدبير.
 * رموز التدبير: TCS, LIT, SM, PC, SVT, SE, AGRO, TECH, ECO, ART, BAC_LSH.
 * يعيد null إذا تعذر التحديد (يبقى المسلك المختار حالياً).
 */
export function resolveStudioTrackCode(className: string, streamCode?: string): string | null {
  const name = String(className || "");
  if (CURRICULUM_DB[name]) return name;
  const direct = String(streamCode || "").trim();
  if (direct && CURRICULUM_DB[direct]) return direct;

  const code = (direct || detectStreamCode(name) || "").toUpperCase();
  const level = detectLevel(name);
  const pick = (k: string) => (CURRICULUM_DB[k] ? k : null);

  switch (code) {
    case "TCS":
      return /تكنولوجي|\btct\b/i.test(name) ? pick("TCT") : pick("TCS");
    case "TCT":
      return pick("TCT");
    case "LIT":
      return level === "1BAC" ? pick("1BAC_LETTRES") : level === "2BAC" ? pick("2BAC_LETTRES") : pick("TCLSH");
    case "BAC_LSH":
      return level === "1BAC" ? pick("1BAC_LETTRES") : pick("2BAC_LETTRES");
    case "SM":
      return level === "1BAC" ? pick("1BAC_SM") : pick("2BAC_SM");
    case "PC":
      return level === "1BAC" ? pick("1BAC_SE") : pick("2BAC_PC");
    case "SVT":
    case "AGRO":
      return level === "1BAC" ? pick("1BAC_SE") : pick("2BAC_SVT_AGRO");
    case "SE":
      return pick("1BAC_SE");
    case "TECH":
      return level === "1BAC" ? pick("1BAC_STE_STM") : pick("2BAC_STE_STM");
    case "ECO":
      return level === "1BAC" ? pick("1BAC_ECO") : pick("2BAC_ECO_TGC");
    default:
      return null;
  }
}

/** يتعرف على نوع الرسالة المستوردة من تطبيق التدبير */
export function detectManagementBridgeMessage(raw: unknown): ManagementBridgeMessage {
  let parsed: any = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return { kind: "unknown", data: raw };
    }
  }
  if (!parsed || typeof parsed !== "object") return { kind: "unknown", data: parsed };

  const kind = String(parsed.kind || "");
  if (kind === "exam_feedback" && parsed.stats) return { kind: "exam_feedback", data: parsed };
  if (kind === "class_roster" && Array.isArray(parsed.students)) {
    return { kind: "class_roster", data: normalizeClassRoster(parsed) };
  }
  if (kind === "exam_marks" && Array.isArray(parsed.students)) return { kind: "exam_marks", data: parsed };
  if (
    parsed.protocol === MANAGEMENT_BRIDGE_PROTOCOL &&
    ("recommendedDocumentType" in parsed || "classMean" in parsed)
  ) {
    return { kind: "class_brief", data: parsed };
  }
  return { kind: "unknown", data: parsed };
}

export function normalizeClassRoster(raw: any): ManagementClassRoster {
  const students: ManagementRosterStudent[] = (Array.isArray(raw?.students) ? raw.students : [])
    .map((s: any, i: number) => ({
      massar: String(s?.massar ?? s?.massarCode ?? s?.code ?? "").trim(),
      name: String(s?.name ?? s?.fullName ?? s?.fullNameAr ?? "").trim(),
      orderNum: Number(s?.orderNum) || i + 1,
    }))
    .filter((s: ManagementRosterStudent) => s.name || s.massar);
  return {
    protocol: MANAGEMENT_BRIDGE_PROTOCOL,
    kind: "class_roster",
    className: String(raw?.className ?? "").trim(),
    streamCode: raw?.streamCode ? String(raw.streamCode) : undefined,
    semester: raw?.semester ? normalizeManagementSemester(raw.semester) : undefined,
    students,
    exportedAt: raw?.exportedAt ? String(raw.exportedAt) : undefined,
  };
}

/**
 * يحوّل بطاقة القسم أو بطاقة نتائج الفرض (صيغة تطبيق التدبير) إلى مدخلات buildCompanionAppPedagogicalBrief.
 */
export function managementMessageToBriefInput(
  message: ManagementBridgeMessage
): Record<string, any> | null {
  if (message.kind === "class_brief") {
    const d = message.data;
    const trackCode = resolveStudioTrackCode(String(d.className || ""), String(d.streamCode || ""));
    const completed = (Array.isArray(d.completedLessons) ? d.completedLessons : [])
      .map((l: any, i: number) =>
        typeof l === "string"
          ? { order: i + 1, lessonAr: l, lessonFr: l }
          : { order: i + 1, ...l }
      )
      .filter((l: any) => String(l.lessonAr || l.lessonFr || "").trim());
    return {
      className: d.className,
      trackCode: trackCode || undefined,
      coefficient: num(d.coefficient) || undefined,
      semester: toStudioSemester(d.semester),
      classAverage: d.classMean !== undefined ? num(d.classMean) : undefined,
      passRatePercent: d.passRate !== undefined ? num(d.passRate) : undefined,
      strugglingCount: d.strugglingCount !== undefined ? num(d.strugglingCount) : undefined,
      completedLessons: completed.length > 0 ? completed : undefined,
    };
  }
  if (message.kind === "exam_feedback") {
    const d = message.data;
    const stats = d.stats || ({} as ManagementExamFeedback["stats"]);
    const dist = stats.distribution || {};
    const trackCode = resolveStudioTrackCode(d.className, d.stream?.code);
    const present = num(stats.presentCount);
    return {
      className: d.className,
      trackCode: trackCode || undefined,
      coefficient: num(d.stream?.coefficient) || undefined,
      semester: toStudioSemester(d.semester),
      examKey: `DS${Math.min(4, Math.max(1, num(d.examNumber, 1)))}`,
      totalStudents: present || undefined,
      classAverage: num(stats.avgMark),
      passRatePercent: num(stats.passRate),
      strugglingCount:
        d.strugglingStudentsCount !== undefined
          ? num(d.strugglingStudentsCount)
          : num(dist.veryLow?.count) + num(dist.low?.count),
      excellenceCount: num(dist.excellent?.count) + num(dist.good?.count) || undefined,
      completedLessons: d.topics
        ? String(d.topics)
            .split(/[،,;\n]+/)
            .map((t) => t.trim())
            .filter(Boolean)
            .map((t, i) => ({ order: i + 1, lessonAr: t, lessonFr: t }))
        : undefined,
    };
  }
  return null;
}

/**
 * مؤشرات التحكم من توزيع النقط في بطاقة نتائج الفرض:
 * A (≥14) = جيد + ممتاز ، ECA (10–14) = متوسط إلى حسن ، NA (<10) = أقل من 5 + دون المتوسط
 */
export function examFeedbackToCheckpointPatch(feedback: ManagementExamFeedback): {
  checkpointIndex: 0 | 1 | 2;
  meanScore20: number;
  stdDeviation: number;
  masteryAPct: number;
  masteryECAPct: number;
  masteryNAPct: number;
} | null {
  const n = num(feedback.examNumber, 0);
  if (n < 1 || n > 3) return null;
  const dist = feedback.stats?.distribution || {};
  let a = num(dist.good?.percent) + num(dist.excellent?.percent);
  let eca = num(dist.medium?.percent);
  let na = num(dist.veryLow?.percent) + num(dist.low?.percent);
  const total = a + eca + na;
  if (total <= 0) {
    const pass = num(feedback.stats?.passRate);
    na = 100 - pass;
    eca = pass;
    a = 0;
  } else if (Math.abs(total - 100) > 0.5) {
    a = (a / total) * 100;
    eca = (eca / total) * 100;
    na = 100 - a - eca;
  }
  const round1 = (x: number) => Math.round(x * 10) / 10;
  return {
    checkpointIndex: (n - 1) as 0 | 1 | 2,
    meanScore20: round1(num(feedback.stats?.avgMark)),
    stdDeviation: round1(num(feedback.stats?.stdDev)),
    masteryAPct: round1(a),
    masteryECAPct: round1(eca),
    masteryNAPct: round1(Math.max(0, 100 - round1(a) - round1(eca))),
  };
}

const normalizeName = (s: string) =>
  String(s || "")
    .toLowerCase()
    .replace(/[ً-ْـ]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** يبحث عن التلميذ في اللائحة برمز مسار أولاً ثم بالاسم */
export function matchRosterStudent(
  roster: ManagementRosterStudent[],
  query: { massar?: string; name?: string }
): ManagementRosterStudent | null {
  const massar = String(query.massar || "").trim().toUpperCase();
  if (massar) {
    const byCode = roster.find((s) => s.massar && s.massar.toUpperCase() === massar);
    if (byCode) return byCode;
  }
  const name = normalizeName(query.name || "");
  if (!name) return null;
  return roster.find((s) => normalizeName(s.name) === name) || null;
}

/** تحويل نقطة على سلم ما إلى نقطة على 20 بمضاعفات 0.25 */
export function toMarkOver20(score: number, maxScore: number): number {
  if (!Number.isFinite(score) || !Number.isFinite(maxScore) || maxScore <= 0) return 0;
  const over20 = Math.max(0, Math.min(20, (score / maxScore) * 20));
  return Math.round(over20 * 4) / 4;
}

export function buildExamMarksPayload(params: {
  source: ExamMarksSource;
  className: string;
  semester: unknown;
  examKey: unknown;
  examTitle?: string;
  marks: Array<{ massar?: string; name: string; mark: number | null }>;
  roster?: ManagementRosterStudent[];
}): ExamMarksPayload {
  const seen = new Set<string>();
  const students: ExamMarkEntry[] = [];
  for (const m of params.marks) {
    const matched = params.roster ? matchRosterStudent(params.roster, m) : null;
    const massar = (matched?.massar || m.massar || "").trim();
    const name = (matched?.name || m.name || "").trim();
    const key = massar ? `m:${massar.toUpperCase()}` : `n:${normalizeName(name)}`;
    if (!name && !massar) continue;
    if (seen.has(key)) continue;
    seen.add(key);
    const valid = m.mark !== null && Number.isFinite(m.mark);
    students.push({
      massar,
      name,
      mark: valid ? Math.round(Math.max(0, Math.min(20, m.mark as number)) * 100) / 100 : null,
      ...(valid ? {} : { absent: true }),
    });
  }
  return {
    protocol: MANAGEMENT_BRIDGE_PROTOCOL,
    kind: "exam_marks",
    source: params.source,
    className: String(params.className || "").trim(),
    semester: normalizeManagementSemester(params.semester),
    examKey: normalizeExamKey(params.examKey),
    ...(params.examTitle ? { examTitle: params.examTitle } : {}),
    exportedAt: new Date().toISOString(),
    students,
  };
}

// ----------------------------------------------------------------------------
// لائحة القسم المستوردة: تُحفظ محلياً لتستعملها أدوات التصحيح الثلاث
// ----------------------------------------------------------------------------
const ROSTER_STORAGE_KEY = "kouziber.managementBridge.classRoster.v1";

export function loadStoredClassRoster(): ManagementClassRoster | null {
  try {
    if (typeof localStorage === "undefined") return null;
    const raw = localStorage.getItem(ROSTER_STORAGE_KEY);
    if (!raw) return null;
    const roster = normalizeClassRoster(JSON.parse(raw));
    return roster.students.length > 0 ? roster : null;
  } catch {
    return null;
  }
}

export function saveStoredClassRoster(roster: ManagementClassRoster | null): void {
  try {
    if (typeof localStorage === "undefined") return;
    if (roster) localStorage.setItem(ROSTER_STORAGE_KEY, JSON.stringify(roster));
    else localStorage.removeItem(ROSTER_STORAGE_KEY);
  } catch {
    // التخزين غير متاح: تبقى اللائحة في الذاكرة فقط
  }
}

export function downloadJsonFile(fileName: string, payload: unknown): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName.replace(/[\\/:*?"<>|]+/g, "_");
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function examMarksFileName(payload: ExamMarksPayload): string {
  return `exam_marks_${payload.className || "classe"}_${payload.semester}_${payload.examKey}.json`;
}
