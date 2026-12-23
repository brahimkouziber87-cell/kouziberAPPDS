import type { SavedExamRecord } from "../../services/firebaseExamsService";

export type DeskDocumentTabId =
  | "COURS"
  | "SUMMARY"
  | "FICHE"
  | "SERIE"
  | "DS"
  | "DM";

export interface DeskBundleTabMeta {
  id: DeskDocumentTabId;
  labelAr: string;
  labelFr: string;
  shortAr: string;
  shortFr: string;
}

export const DESK_BUNDLE_ORDER: readonly DeskBundleTabMeta[] = [
  { id: "COURS", labelAr: "درس", labelFr: "Cours", shortAr: "درس", shortFr: "Cours" },
  { id: "SUMMARY", labelAr: "ملخص", labelFr: "Résumé", shortAr: "ملخص", shortFr: "Rés." },
  { id: "FICHE", labelAr: "جذاذة", labelFr: "Fiche", shortAr: "جذاذة", shortFr: "Fiche" },
  { id: "SERIE", labelAr: "سلسلة تمارين", labelFr: "Série TD", shortAr: "سلسلة", shortFr: "TD" },
  { id: "DS", labelAr: "فرض محروس", labelFr: "Devoir Surveillé", shortAr: "محروس", shortFr: "DS" },
  { id: "DM", labelAr: "فرض منزلي", labelFr: "Devoir Maison", shortAr: "منزلي", shortFr: "DM" },
];

export interface ChapterBundleSlotStatus {
  tabId: DeskDocumentTabId;
  labelAr: string;
  labelFr: string;
  shortAr: string;
  shortFr: string;
  count: number;
  latestRecord: SavedExamRecord | null;
}

export interface ChapterBundleStatusSummary {
  slots: ChapterBundleSlotStatus[];
  completedCount: number;
  totalCount: number;
  progressPercent: number;
}

interface LessonJsonPreview {
  lessonAr?: unknown;
  lessonFr?: unknown;
}

export function inferDeskTabFromSavedExam(
  record: SavedExamRecord
): DeskDocumentTabId {
  const combined = `${record.titleAr} ${record.titleFr} ${record.examKey}`.toLowerCase();
  if (record.documentType === "DM_SERIE") {
    if (
      combined.includes("منزلي") ||
      combined.includes("devoir maison") ||
      combined.includes("dm_") ||
      /\bdm\b/.test(combined)
    ) {
      return "DM";
    }
    return "SERIE";
  }
  if (record.documentType === "FICHE_OP2007") {
    if (
      combined.includes("ملخص") ||
      combined.includes("خلاصة") ||
      combined.includes("résumé") ||
      combined.includes("resume") ||
      combined.includes("summary")
    ) {
      return "SUMMARY";
    }
    if (
      combined.includes("درس") ||
      combined.includes("كراسة") ||
      combined.includes("cours")
    ) {
      return "COURS";
    }
    return "FICHE";
  }
  return "DS";
}

export function inferSavedDocLang(record: SavedExamRecord): "AR" | "BIOF" {
  const source = `${record.titleAr} ${record.latexSource.slice(0, 800)}`;
  if (
    /biof|french|français|francais|exercice\s+\d|soit\s+\$f/i.test(source) &&
    !/التمرين\s*\d|أولاً|الفرض المحروس/.test(source)
  ) {
    return "BIOF";
  }
  if (
    record.trackCode.endsWith("_FR") ||
    record.trackCode.includes("SPE_FR") ||
    record.trackCode.includes("2NDE_FR")
  ) {
    return "BIOF";
  }
  return "AR";
}

export function extractLessonTitlesFromRecord(record: SavedExamRecord): {
  ar: string;
  fr: string;
} {
  try {
    const parsed: unknown = JSON.parse(record.lessonsJson || "[]");
    if (Array.isArray(parsed) && parsed.length > 0) {
      const first = parsed[0] as LessonJsonPreview;
      return {
        ar: typeof first.lessonAr === "string" ? first.lessonAr : "",
        fr: typeof first.lessonFr === "string" ? first.lessonFr : "",
      };
    }
  } catch {
    // ignore malformed json
  }
  return { ar: "", fr: "" };
}

function normalizeForMatch(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u0652]/g, "")
    .replace(/[إأآا]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

export function recordMatchesCurrentLesson(
  record: SavedExamRecord,
  trackCode: string,
  lessonAr: string,
  lessonFr: string
): boolean {
  if (record.trackCode !== trackCode) return false;
  const normAr = normalizeForMatch(lessonAr);
  const normFr = normalizeForMatch(lessonFr);
  if (!normAr && !normFr) return true;

  const extracted = extractLessonTitlesFromRecord(record);
  const haystack = normalizeForMatch(
    `${record.titleAr} ${record.titleFr} ${extracted.ar} ${extracted.fr}`
  );
  if (normAr && normAr.length >= 3 && haystack.includes(normAr)) return true;
  if (normFr && normFr.length >= 3 && haystack.includes(normFr)) return true;
  return false;
}

export function getTabLabelAr(tabId: DeskDocumentTabId): string {
  const found = DESK_BUNDLE_ORDER.find((t) => t.id === tabId);
  return found ? found.labelAr : tabId;
}

export function computeChapterBundleStatus(
  records: readonly SavedExamRecord[],
  trackCode: string,
  lessonAr: string,
  lessonFr: string
): ChapterBundleStatusSummary {
  const matching = records.filter((rec) =>
    recordMatchesCurrentLesson(rec, trackCode, lessonAr, lessonFr)
  );

  const slots: ChapterBundleSlotStatus[] = DESK_BUNDLE_ORDER.map((meta) => {
    const bucket = matching
      .filter((rec) => inferDeskTabFromSavedExam(rec) === meta.id)
      .sort((a, b) =>
        (b.updatedAtIso || b.createdAtIso).localeCompare(
          a.updatedAtIso || a.createdAtIso
        )
      );
    return {
      tabId: meta.id,
      labelAr: meta.labelAr,
      labelFr: meta.labelFr,
      shortAr: meta.shortAr,
      shortFr: meta.shortFr,
      count: bucket.length,
      latestRecord: bucket[0] ?? null,
    };
  });

  const completedCount = slots.filter((s) => s.count > 0).length;
  const totalCount = slots.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return { slots, completedCount, totalCount, progressPercent };
}

export function formatShortDate(iso: string, isFr: boolean): string {
  if (!iso) return "";
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return "";
  try {
    return new Intl.DateTimeFormat(isFr ? "fr-FR" : "ar-MA", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(dt);
  } catch {
    return iso.slice(0, 10);
  }
}

export function mergeSavedDocumentSources(
  indexedDbRecords: readonly SavedExamRecord[],
  localMirrorRecords: readonly SavedExamRecord[]
): SavedExamRecord[] {
  const byId = new Map<string, SavedExamRecord>();
  for (const rec of localMirrorRecords) {
    if (rec && rec.id) byId.set(rec.id, rec);
  }
  for (const rec of indexedDbRecords) {
    if (!rec || !rec.id) continue;
    const existing = byId.get(rec.id);
    if (
      !existing ||
      (rec.updatedAtIso || rec.createdAtIso).localeCompare(
        existing.updatedAtIso || existing.createdAtIso
      ) >= 0
    ) {
      byId.set(rec.id, rec);
    }
  }
  return Array.from(byId.values()).sort((a, b) =>
    (b.updatedAtIso || b.createdAtIso).localeCompare(
      a.updatedAtIso || a.createdAtIso
    )
  );
}
