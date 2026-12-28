import React, { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, X } from "lucide-react";
import { getLessonTags, type LessonItem } from "../../data/curriculum";
import { DESK_ACTION_ICONS, DESK_ICON_STROKE } from "./deskIcons";

export interface DsTagCoverageBadgeProps {
  selectedLessons: readonly LessonItem[];
  expectedStationLessons: readonly LessonItem[];
  docLang: "AR" | "FR" | "BILINGUAL";
}

export interface DsCoverageAnalysis {
  coveredTags: string[];
  coveredCapacities: string[];
  missingCapacities: string[];
  duplicateLessonTitles: string[];
  repeatedTags: Array<{ tag: string; count: number }>;
  coveragePercent: number;
  hasWarning: boolean;
}

const CoverageIcon = DESK_ACTION_ICONS.coverage;
const WarningIcon = DESK_ACTION_ICONS.warning;

function normalizeTextKey(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u0652]/g, "")
    .replace(/[إأآا]/g, "ا")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * تحليل تغطية القدرات والوسوم (Tag-based Coverage) للفرض المحروس وفق المذكرة 142-08.
 * مستوحى من أسلوب Examgen دون أي اعتماديات خارجية وبـ 0 مواضع any.
 */
export function computeDsTagCoverage(
  selectedLessons: readonly LessonItem[],
  expectedStationLessons: readonly LessonItem[],
  isFr: boolean
): DsCoverageAnalysis {
  const tagCounts = new Map<string, number>();
  const capacitySet = new Map<string, string>();
  const lessonTitleCounts = new Map<string, { label: string; count: number }>();

  for (const lesson of selectedLessons) {
    const titleLabel = isFr
      ? lesson.lessonFr || lesson.lessonAr
      : lesson.lessonAr || lesson.lessonFr;
    const titleKey = normalizeTextKey(titleLabel);
    if (titleKey) {
      const prev = lessonTitleCounts.get(titleKey);
      if (prev) {
        prev.count += 1;
      } else {
        lessonTitleCounts.set(titleKey, { label: titleLabel, count: 1 });
      }
    }

    const tags = getLessonTags(lesson);
    for (const tag of tags) {
      tagCounts.set(tag, (tagCounts.get(tag) || 0) + 1);
    }

    const caps = isFr
      ? lesson.capacitiesFr && lesson.capacitiesFr.length > 0
        ? lesson.capacitiesFr
        : lesson.capacitiesAr || []
      : lesson.capacitiesAr && lesson.capacitiesAr.length > 0
      ? lesson.capacitiesAr
      : lesson.capacitiesFr || [];

    for (const cap of caps) {
      const capKey = normalizeTextKey(cap);
      if (capKey && !capacitySet.has(capKey)) {
        capacitySet.set(capKey, cap);
      }
    }
  }

  const expectedCapMap = new Map<string, string>();
  for (const lesson of expectedStationLessons) {
    const caps = isFr
      ? lesson.capacitiesFr && lesson.capacitiesFr.length > 0
        ? lesson.capacitiesFr
        : lesson.capacitiesAr || []
      : lesson.capacitiesAr && lesson.capacitiesAr.length > 0
      ? lesson.capacitiesAr
      : lesson.capacitiesFr || [];
    for (const cap of caps) {
      const capKey = normalizeTextKey(cap);
      if (capKey && !expectedCapMap.has(capKey)) {
        expectedCapMap.set(capKey, cap);
      }
    }
  }

  const missingCapacities: string[] = [];
  let coveredExpectedCount = 0;
  for (const [key, label] of expectedCapMap.entries()) {
    if (capacitySet.has(key)) {
      coveredExpectedCount += 1;
    } else {
      missingCapacities.push(label);
    }
  }

  const duplicateLessonTitles = Array.from(lessonTitleCounts.values())
    .filter((entry) => entry.count > 1)
    .map((entry) => entry.label);

  const repeatedTags = Array.from(tagCounts.entries())
    .filter(([, count]) => count > 1)
    .map(([tag, count]) => ({ tag, count }));

  const coveragePercent =
    expectedCapMap.size > 0
      ? Math.round((coveredExpectedCount / expectedCapMap.size) * 100)
      : selectedLessons.length > 0
      ? 100
      : 0;

  return {
    coveredTags: Array.from(tagCounts.keys()),
    coveredCapacities: Array.from(capacitySet.values()),
    missingCapacities,
    duplicateLessonTitles,
    repeatedTags,
    coveragePercent,
    hasWarning: missingCapacities.length > 0 || duplicateLessonTitles.length > 0,
  };
}

export const DsTagCoverageBadge: React.FC<DsTagCoverageBadgeProps> = React.memo(
  ({ selectedLessons, expectedStationLessons, docLang }) => {
    const isFr = docLang === "FR";
    const [isOpen, setIsOpen] = useState(false);
    const panelRef = useRef<HTMLDivElement | null>(null);

    const analysis = useMemo(
      () =>
        computeDsTagCoverage(selectedLessons, expectedStationLessons, isFr),
      [selectedLessons, expectedStationLessons, isFr]
    );

    useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (ev: KeyboardEvent) => {
        if (ev.key === "Escape") setIsOpen(false);
      };
      const onMouseDown = (ev: MouseEvent) => {
        if (
          panelRef.current &&
          !panelRef.current.contains(ev.target as Node)
        ) {
          setIsOpen(false);
        }
      };
      document.addEventListener("keydown", onKeyDown);
      document.addEventListener("mousedown", onMouseDown);
      return () => {
        document.removeEventListener("keydown", onKeyDown);
        document.removeEventListener("mousedown", onMouseDown);
      };
    }, [isOpen]);

    const statusBadgeClass = analysis.hasWarning
      ? "bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100/80"
      : "bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100/70";

    return (
      <div
        ref={panelRef}
        dir={isFr ? "ltr" : "rtl"}
        data-ds-tag-coverage="true"
        className="print:hidden no-print relative"
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          className={`w-full rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-start transition cursor-pointer ${statusBadgeClass}`}
          title={
            isFr
              ? "Voir le détail de couverture des capacités cibles"
              : "عرض تفاصيل تغطية القدرات المستهدفة بالفرض"
          }
        >
          <div className="flex items-center gap-2 min-w-0">
            {analysis.hasWarning ? (
              <WarningIcon
                className="w-4 h-4 text-amber-700 shrink-0"
                strokeWidth={DESK_ICON_STROKE.CARD}
              />
            ) : (
              <CoverageIcon
                className="w-4 h-4 text-emerald-700 shrink-0"
                strokeWidth={DESK_ICON_STROKE.CARD}
              />
            )}
            <div className="min-w-0">
              <div className="text-[11px] font-black leading-tight flex flex-wrap items-center gap-1.5">
                <span>
                  {isFr ? "Couverture des capacités" : "تغطية القدرات"}
                </span>
                <span className="font-mono tabular-nums px-1.5 py-0.5 rounded-md bg-white/80 border border-current/20 text-[10px]">
                  {analysis.coveragePercent}%
                </span>
              </div>
              <div className="text-[10.5px] font-semibold opacity-90 truncate mt-0.5">
                {analysis.duplicateLessonTitles.length > 0
                  ? isFr
                    ? `Doublon détecté (${analysis.duplicateLessonTitles.length})`
                    : `تنبيه: تكرار عنوان درس (${analysis.duplicateLessonTitles.length})`
                  : analysis.missingCapacities.length > 0
                  ? isFr
                    ? `${analysis.missingCapacities.length} capacité(s) non couverte(s)`
                    : `${analysis.missingCapacities.length} قدرة أساسية غير مغطاة`
                  : isFr
                  ? `${analysis.coveredCapacities.length} capacité(s) · ${analysis.coveredTags.length} domaine(s)`
                  : `${analysis.coveredCapacities.length} قدرة مغطاة · ${analysis.coveredTags.length} مجالات`}
              </div>
            </div>
          </div>

          {isOpen ? (
            <ChevronUp
              className="w-3.5 h-3.5 shrink-0"
              strokeWidth={DESK_ICON_STROKE.CONTROL}
            />
          ) : (
            <ChevronDown
              className="w-3.5 h-3.5 shrink-0"
              strokeWidth={DESK_ICON_STROKE.CONTROL}
            />
          )}
        </button>

        {isOpen && (
          <div
            role="dialog"
            aria-label={
              isFr ? "Détail de couverture des capacités" : "تفاصيل تغطية القدرات"
            }
            className="print:hidden no-print mt-1.5 rounded-xl border border-slate-200 bg-white shadow-md p-3 space-y-2.5 text-[11px]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
              <span className="font-black text-slate-900">
                {isFr
                  ? "Analyse de couverture (Note 142-08)"
                  : "تحليل تغطية الفرض (المذكرة 142-08)"}
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={isFr ? "Fermer" : "إغلاق"}
                className="p-1 rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" strokeWidth={DESK_ICON_STROKE.CONTROL} />
              </button>
            </div>

            {analysis.coveredTags.length > 0 && (
              <div className="space-y-1">
                <div className="text-[10.5px] font-bold text-slate-600">
                  {isFr ? "Domaines / Tags couverts" : "المجالات والوسوم المغطاة"}
                </div>
                <div className="flex flex-wrap gap-1">
                  {analysis.coveredTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-md bg-teal-50 border border-teal-200 text-teal-900 px-2 py-0.5 text-[10px] font-bold"
                    >
                      <CheckCircle2
                        className="w-3 h-3 text-teal-700 shrink-0"
                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                      />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {analysis.missingCapacities.length > 0 && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 p-2 space-y-1">
                <div className="font-black text-amber-900 flex items-center gap-1 text-[10.5px]">
                  <WarningIcon
                    className="w-3.5 h-3.5 text-amber-700 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>
                    {isFr
                      ? "Capacités attendues non couvertes :"
                      : "قدرات أساسية غير مغطاة في الاختيار الحالي:"}
                  </span>
                </div>
                <ul className="list-disc ps-4 space-y-0.5 text-[10.5px] font-semibold text-amber-950">
                  {analysis.missingCapacities.slice(0, 4).map((cap) => (
                    <li key={cap}>{cap}</li>
                  ))}
                  {analysis.missingCapacities.length > 4 && (
                    <li>
                      {isFr
                        ? `+ ${analysis.missingCapacities.length - 4} autre(s)`
                        : `+ ${analysis.missingCapacities.length - 4} قدرات أخرى`}
                    </li>
                  )}
                </ul>
              </div>
            )}

            {analysis.duplicateLessonTitles.length > 0 && (
              <div className="rounded-lg bg-rose-50 border border-rose-200 p-2 space-y-1">
                <div className="font-black text-rose-900 flex items-center gap-1 text-[10.5px]">
                  <WarningIcon
                    className="w-3.5 h-3.5 text-rose-700 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>
                    {isFr
                      ? "Titre de chapitre sélectionné en double :"
                      : "تنبيه: تم تحديد نفس عنوان الدرس أكثر من مرة:"}
                  </span>
                </div>
                <p className="text-[10.5px] font-semibold text-rose-950">
                  {analysis.duplicateLessonTitles.join(" · ")}
                </p>
              </div>
            )}

            {analysis.repeatedTags.length > 0 &&
              analysis.duplicateLessonTitles.length === 0 && (
                <div className="text-[10.5px] font-semibold text-slate-600">
                  {isFr ? "Tags récurrents : " : "وسوم متكررة بين الدروس: "}
                  <span className="font-bold text-slate-800">
                    {analysis.repeatedTags
                      .map((item) => `${item.tag} (×${item.count})`)
                      .join(" · ")}
                  </span>
                </div>
              )}

            {analysis.coveredCapacities.length > 0 &&
              analysis.missingCapacities.length === 0 &&
              analysis.duplicateLessonTitles.length === 0 && (
                <div className="text-[10.5px] font-bold text-emerald-800 flex items-center gap-1.5">
                  <CheckCircle2
                    className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>
                    {isFr
                      ? "Toutes les capacités de la station DS sont couvertes."
                      : "جميع قدرات محطة الفرض المحروس مغطاة بتوازن."}
                  </span>
                </div>
              )}
          </div>
        )}
      </div>
    );
  }
);

DsTagCoverageBadge.displayName = "DsTagCoverageBadge";

export default DsTagCoverageBadge;
