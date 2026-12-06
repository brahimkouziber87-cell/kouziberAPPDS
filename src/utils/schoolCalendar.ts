/**
 * رزنامة السنة الدراسية لربط «لوحة القسم» بأسابيع ملاحق المذكرة 142-08:
 * أرقام الأسابيع في الملاحق محسوبة من بداية كل دورة، فنحسب الأسبوع الحالي من تاريخ بداية الدورة.
 */
import type { Planning14208Slot } from "./teacherSpaceOuzrourEngine";

export interface SchoolCalendarConfig {
  /** بداية الدورة الأولى (YYYY-MM-DD) */
  s1StartIso: string;
  /** بداية الدورة الثانية (YYYY-MM-DD) */
  s2StartIso: string;
}

const KEY = "kouziber.schoolCalendar.v1";
const DAY = 24 * 60 * 60 * 1000;

const toIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** أول يوم اثنين في الشهر (month: 0–11). */
function firstMonday(year: number, month: number): Date {
  const d = new Date(year, month, 1);
  while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
  return d;
}

/** القيم الافتراضية: أول اثنين من شتنبر، وأول اثنين من فبراير للسنة الدراسية الجارية. */
export function defaultSchoolCalendar(today: Date = new Date()): SchoolCalendarConfig {
  const startYear = today.getMonth() >= 7 ? today.getFullYear() : today.getFullYear() - 1;
  return {
    s1StartIso: toIso(firstMonday(startYear, 8)),
    s2StartIso: toIso(firstMonday(startYear + 1, 1)),
  };
}

const parseIso = (iso: string): Date | null => {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
  if (!m) return null;
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
};

export function loadSchoolCalendar(today: Date = new Date()): SchoolCalendarConfig {
  const fallback = defaultSchoolCalendar(today);
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    if (parseIso(parsed?.s1StartIso) && parseIso(parsed?.s2StartIso)) return parsed;
  } catch {
    /* تجاهل */
  }
  return fallback;
}

export function saveSchoolCalendar(cfg: SchoolCalendarConfig): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(cfg));
  } catch {
    /* تجاهل */
  }
}

/** الدورة ورقم الأسبوع (من 1) في تاريخ معين. */
export function getSemesterWeek(
  date: Date,
  cfg: SchoolCalendarConfig
): { semester: "S1" | "S2"; week: number } {
  const s1 = parseIso(cfg.s1StartIso) || firstMonday(date.getFullYear(), 8);
  const s2 = parseIso(cfg.s2StartIso) || firstMonday(s1.getFullYear() + 1, 1);
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const inS2 = day.getTime() >= s2.getTime();
  const start = inS2 ? s2 : s1;
  const week = Math.max(1, Math.floor((day.getTime() - start.getTime()) / DAY / 7) + 1);
  return { semester: inS2 ? "S2" : "S1", week };
}

export interface ClassAgenda {
  semester: "S1" | "S2";
  week: number;
  /** فروض جارية هذا الأسبوع (بين الإعطاء/الإنجاز والتصحيح) */
  current: Planning14208Slot[];
  /** أول فرض لم يبدأ بعد */
  next?: Planning14208Slot;
  /** عدد الأسابيع قبل الفرض الموالي */
  weeksUntilNext?: number;
}

export function buildClassAgenda(slots: Planning14208Slot[], date: Date, cfg: SchoolCalendarConfig): ClassAgenda {
  const { semester, week } = getSemesterWeek(date, cfg);
  const inSem = slots.filter((s) => s.semester === semester);
  const current = inSem.filter((s) => s.weekStart <= week && week <= s.weekCorrected);
  const upcoming = inSem.filter((s) => s.weekStart > week).sort((a, b) => a.weekStart - b.weekStart);
  let next = upcoming[0];
  let weeksUntilNext = next ? next.weekStart - week : undefined;
  if (!next && semester === "S1") {
    next = slots.filter((s) => s.semester === "S2").sort((a, b) => a.weekStart - b.weekStart)[0];
    weeksUntilNext = undefined;
  }
  return { semester, week, current, next, weeksUntilNext };
}

/** تفضيلات الواجهة: الوضع المتقدم وفتح لوحة القسم عند البداية. */
export interface UiPreferences {
  advancedMode: boolean;
  showDashboardAtStart: boolean;
}

const UI_KEY = "kouziber.uiPrefs.v1";

export function loadUiPreferences(): UiPreferences {
  const fallback: UiPreferences = { advancedMode: false, showDashboardAtStart: true };
  try {
    const raw = typeof localStorage !== "undefined" ? localStorage.getItem(UI_KEY) : null;
    if (!raw) return fallback;
    const p = JSON.parse(raw);
    return {
      advancedMode: typeof p?.advancedMode === "boolean" ? p.advancedMode : fallback.advancedMode,
      showDashboardAtStart: typeof p?.showDashboardAtStart === "boolean" ? p.showDashboardAtStart : fallback.showDashboardAtStart,
    };
  } catch {
    return fallback;
  }
}

export function saveUiPreferences(p: UiPreferences): void {
  try {
    localStorage.setItem(UI_KEY, JSON.stringify(p));
  } catch {
    /* تجاهل */
  }
}
