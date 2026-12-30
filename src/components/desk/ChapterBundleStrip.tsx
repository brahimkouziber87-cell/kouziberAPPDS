import React, { useMemo } from "react";
import type { SavedExamRecord } from "../../services/firebaseExamsService";
import {
  computeChapterBundleStatus,
  type DeskDocumentTabId,
} from "./deskLibraryTypes";
import {
  DESK_ACTION_ICONS,
  DESK_ICON_STROKE,
  getDeskDocIconSpec,
} from "./deskIcons";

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

const EditingIcon = DESK_ACTION_ICONS.edit;
const DoneIcon = DESK_ACTION_ICONS.checkCircle;

/**
 * شريط رفيع من سطر واحد لتتبع «حزمة الدرس المتكاملة» للوثائق الستة للدرس المختار.
 * يميّز بوضوح بين الحالات الثلاث (منجز / نشط قيد التحرير / غير منجز) مع تسميات مختصرة بالعربية والفرنسية.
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
        className="print:hidden no-print bg-white rounded-xl border border-slate-200/90 shadow-xs px-2.5 py-2 flex flex-wrap items-center gap-x-2 gap-y-1.5"
      >
        {/* مؤشر التقدم المصغر X/6 */}
        <div
          className="inline-flex items-center gap-1.5 shrink-0"
          title={
            isFr
              ? `${bundle.completedCount} / ${bundle.totalCount} documents prêts pour ce chapitre`
              : `${bundle.completedCount} / ${bundle.totalCount} وثائق منجزة لهذا الدرس`
          }
        >
          <span className="text-[11px] font-black text-teal-800 tabular-nums">
            {bundle.completedCount}/{bundle.totalCount}
          </span>
          <div className="w-10 h-1.5 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full bg-teal-700 transition-all duration-300"
              style={{ width: `${bundle.progressPercent}%` }}
            />
          </div>
        </div>

        <span aria-hidden="true" className="h-4 w-px bg-slate-200 shrink-0" />

        {/* الشارات الستة تلتف بسلاسة دون تمرير أفقي */}
        <div
          className="flex items-center gap-1 flex-wrap min-w-0 flex-1"
          role="group"
          aria-label={isFr ? "Dossier du chapitre" : "حزمة وثائق الدرس"}
        >
          {bundle.slots.map((slot) => {
            const isDone = slot.count > 0 && slot.latestRecord !== null;
            const isActive = slot.tabId === activeTab;
            const slotIconSpec = getDeskDocIconSpec(slot.tabId);
            const SlotDocIcon = slotIconSpec.icon;
            const fullName = isFr ? slot.labelFr : slot.labelAr;
            const shortName = isFr ? slot.shortFr : slot.shortAr;

            const statusText = isDone
              ? isFr
                ? isActive
                  ? `${fullName} — En cours d'édition · ${slot.count} enregistré(s)`
                  : `${fullName} — Prêt (${slot.count}) · Cliquer pour ouvrir`
                : isActive
                ? `${fullName} — قيد التحرير · ${slot.count} نسخة محفوظة`
                : `${fullName} — منجز (${slot.count}) · انقر للفتح`
              : isActive
              ? isFr
                ? `${fullName} — En cours de création`
                : `${fullName} — نشط قيد التحرير`
              : isFr
              ? `${fullName} — Non créé · Cliquer pour générer`
              : `${fullName} — غير منجز · انقر للإنشاء`;

            const stateClass = isActive
              ? isDone
                ? "bg-teal-700 text-white border-teal-800 ring-2 ring-emerald-300/70 shadow-2xs"
                : "bg-teal-700 text-white border-teal-800 ring-2 ring-teal-200 shadow-2xs"
              : isDone
              ? "bg-emerald-50/90 text-emerald-900 border-emerald-200 hover:bg-emerald-100/90 hover:border-emerald-300"
              : "bg-white text-slate-600 border-dashed border-slate-300 hover:border-teal-400 hover:bg-slate-50 hover:text-slate-900";

            return (
              <button
                key={slot.tabId}
                type="button"
                aria-current={isActive ? "step" : undefined}
                aria-label={statusText}
                title={statusText}
                onClick={() => {
                  if (isDone && slot.latestRecord) {
                    onOpenSavedRecord(slot.latestRecord);
                  } else {
                    onSelectTabToCreate(slot.tabId);
                  }
                }}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold border whitespace-nowrap shrink-0 transition-all cursor-pointer ${stateClass}`}
              >
                {isDone ? (
                  <DoneIcon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? "text-emerald-200" : "text-emerald-600"
                    }`}
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                ) : isActive ? (
                  <EditingIcon
                    className="w-3.5 h-3.5 text-teal-100 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                ) : (
                  <SlotDocIcon
                    className={`w-3.5 h-3.5 shrink-0 ${slotIconSpec.iconClass}`}
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                )}
                <span>{shortName}</span>
                {slot.count > 1 && (
                  <span
                    className={`px-1 py-0.5 rounded-md text-[10px] font-mono font-black tabular-nums leading-tight ${
                      isActive
                        ? "bg-white/20 text-white"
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
