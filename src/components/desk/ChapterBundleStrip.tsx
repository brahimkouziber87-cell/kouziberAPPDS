import React, { useMemo } from "react";
import { CheckCircle2, CircleDashed } from "lucide-react";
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
 * شريط رفيع من سطر واحد لتتبع «حزمة الدرس المتكاملة» للوثائق الستة للدرس المختار.
 * مرتبط بمصدر الحقيقة الموحد ومعزول تماماً عن الطباعة (`print:hidden no-print`).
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

    return (
      <div
        dir={isFr ? "ltr" : "rtl"}
        data-chapter-bundle-strip="true"
        className="print:hidden no-print bg-white rounded-xl border border-slate-200 px-2.5 py-1.5 flex flex-wrap items-center gap-1.5"
      >
        {/* مؤشر التقدم المصغر X/6 */}
        <div
          className="inline-flex items-center gap-1.5 px-1.5 shrink-0"
          title={
            isFr
              ? `${bundle.completedCount} / ${bundle.totalCount} documents prêts`
              : `${bundle.completedCount} / ${bundle.totalCount} وثائق منجزة لهذا الدرس`
          }
        >
          <span className="text-[10px] font-black text-teal-800 tabular-nums">
            {bundle.completedCount}/{bundle.totalCount}
          </span>
          <div className="w-10 h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-teal-700 transition-all duration-300"
              style={{ width: `${bundle.progressPercent}%` }}
            />
          </div>
        </div>

        <span className="h-4 w-px bg-slate-200 shrink-0" />

        {/* الشارات الستة القابلة للنقر */}
        <div className="flex flex-wrap items-center gap-1 min-w-0">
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
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold border transition cursor-pointer ${
                  isDone
                    ? isActive
                      ? "bg-emerald-700 text-white border-emerald-800"
                      : "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100"
                    : isActive
                    ? "bg-teal-700 text-white border-teal-800"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {isDone ? (
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                ) : (
                  <CircleDashed className="w-2.5 h-2.5 shrink-0 opacity-70" />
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
