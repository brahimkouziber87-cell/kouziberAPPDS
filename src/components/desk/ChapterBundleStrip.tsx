import React, { useMemo } from "react";
import { CheckCircle2, CircleDashed, PackageCheck } from "lucide-react";
import type { SavedExamRecord } from "../../services/firebaseExamsService";
import {
  computeChapterBundleStatus,
  type DeskDocumentTabId,
} from "./deskLibraryTypes";

export interface ChapterBundleStripProps {
  records: readonly SavedExamRecord[];
  trackCode: string;
  lessonTitleAr: string;
  lessonTitleFr: string;
  activeTab: DeskDocumentTabId;
  docLang: "AR" | "FR" | "BILINGUAL";
  onOpenSavedRecord: (record: SavedExamRecord) => void;
  onSelectTabToCreate: (tabId: DeskDocumentTabId) => void;
}

/**
 * شريط تتبع «حزمة الدرس المتكاملة» للوثائق الستة للدرس المختار.
 * مرتبط مباشرة بمصدر الحقيقة الموحد للمكتبة المحلية (IndexedDB + مرآة محلية) ومعزول تماماً عن الطباعة.
 */
export const ChapterBundleStrip: React.FC<ChapterBundleStripProps> = React.memo(
  ({
    records,
    trackCode,
    lessonTitleAr,
    lessonTitleFr,
    activeTab,
    docLang,
    onOpenSavedRecord,
    onSelectTabToCreate,
  }) => {
    const isFr = docLang === "FR";

    const bundle = useMemo(
      () =>
        computeChapterBundleStatus(
          records,
          trackCode,
          lessonTitleAr,
          lessonTitleFr
        ),
      [records, trackCode, lessonTitleAr, lessonTitleFr]
    );

    const displayLesson = isFr
      ? lessonTitleFr || lessonTitleAr
      : lessonTitleAr || lessonTitleFr;

    return (
      <div
        dir={isFr ? "ltr" : "rtl"}
        data-chapter-bundle-strip="true"
        className="print:hidden no-print bg-white rounded-2xl border border-slate-200 shadow-xs px-3.5 py-2.5 space-y-2"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <PackageCheck className="w-4 h-4 text-teal-700 shrink-0" />
            <span className="text-[11px] font-black text-slate-900 truncate">
              {isFr ? "Pack du chapitre :" : "حزمة الدرس:"}{" "}
              <span className="text-teal-800">{displayLesson}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] font-bold text-slate-600 tabular-nums">
              {isFr
                ? `${bundle.completedCount} / ${bundle.totalCount} documents`
                : `${bundle.completedCount} / ${bundle.totalCount} وثائق منجزة`}
            </span>
            <div className="w-20 h-1.5 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-teal-700 transition-all duration-300"
                style={{ width: `${bundle.progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {bundle.slots.map((slot) => {
            const isDone = slot.count > 0 && slot.latestRecord !== null;
            const isActive = slot.tabId === activeTab;

            return (
              <button
                key={slot.tabId}
                type="button"
                onClick={() => {
                  if (isDone && slot.latestRecord) {
                    onOpenSavedRecord(slot.latestRecord);
                  } else {
                    onSelectTabToCreate(slot.tabId);
                  }
                }}
                title={
                  isDone
                    ? isFr
                      ? `Ouvrir la dernière version (${slot.count})`
                      : `فتح أحدث نسخة محفوظة (${slot.count})`
                    : isFr
                    ? `Générer ce document`
                    : `الانتقال لتوليد هذه الوثيقة`
                }
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold border transition cursor-pointer ${
                  isDone
                    ? isActive
                      ? "bg-emerald-700 text-white border-emerald-800 shadow-2xs"
                      : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                    : isActive
                    ? "bg-teal-700 text-white border-teal-800 shadow-2xs"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                ) : (
                  <CircleDashed className="w-3 h-3 shrink-0 opacity-70" />
                )}
                <span>{isFr ? slot.labelFr : slot.labelAr}</span>
                {slot.count > 1 && (
                  <span
                    className={`px-1 rounded-full text-[9px] font-black tabular-nums ${
                      isActive
                        ? "bg-white/25 text-white"
                        : "bg-emerald-200/80 text-emerald-950"
                    }`}
                  >
                    ×{slot.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

ChapterBundleStrip.displayName = "ChapterBundleStrip";

export default ChapterBundleStrip;
