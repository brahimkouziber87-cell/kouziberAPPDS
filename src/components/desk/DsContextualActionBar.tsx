import React, { useEffect } from "react";
import { X } from "lucide-react";
import { DESK_ACTION_ICONS, DESK_ICON_STROKE } from "./deskIcons";

export interface DsContextualActionBarProps {
  visible: boolean;
  selectedCount: number;
  totalWeightPercent: number;
  docLang: "AR" | "FR" | "BILINGUAL";
  onEqualizeWeights?: () => void;
  onRegenerateVariant?: () => void;
  onOpenPreview: () => void;
  onDismiss: () => void;
}

const EqualizeIcon = DESK_ACTION_ICONS.equalize;
const VariantIcon = DESK_ACTION_ICONS.variant;
const PreviewIcon = DESK_ACTION_ICONS.preview;

/**
 * شريط إجراءات سياقي عائم يظهر عند تحديد أكثر من درس في تبويب الفرض المحروس (DS).
 * مستوحى من أسلوب Testem مع إغلاق نظيف ودعم Escape وعزل تام عن الطباعة.
 */
export const DsContextualActionBar: React.FC<DsContextualActionBarProps> =
  React.memo(
    ({
      visible,
      selectedCount,
      totalWeightPercent,
      docLang,
      onEqualizeWeights,
      onRegenerateVariant,
      onOpenPreview,
      onDismiss,
    }) => {
      const isFr = docLang === "FR";
      const weightBalanced = Math.abs(totalWeightPercent - 100) <= 1;

      useEffect(() => {
        if (!visible) return;
        const onKeyDown = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") onDismiss();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
      }, [visible, onDismiss]);

      if (!visible || selectedCount <= 1) return null;

      return (
        <div
          dir={isFr ? "ltr" : "rtl"}
          role="region"
          aria-label={
            isFr
              ? "Barre d'actions contextuelle pour le devoir surveillé"
              : "شريط الإجراءات السياقي للفرض المحروس"
          }
          data-ds-contextual-bar="true"
          className="print:hidden no-print fixed bottom-4 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-40 max-w-[calc(100vw-1.5rem)] rounded-2xl bg-slate-900 text-white border border-slate-700 shadow-2xl px-3 py-2 flex flex-wrap items-center gap-2"
        >
          <div className="inline-flex items-center gap-1.5 pe-2 border-e border-slate-700">
            <span className="inline-flex items-center justify-center rounded-lg bg-teal-600 text-white font-mono text-[11px] font-black px-2 py-0.5 tabular-nums">
              {selectedCount}
            </span>
            <span className="text-[11.5px] font-bold text-slate-100 whitespace-nowrap">
              {isFr ? "chapitres sélectionnés" : "دروس محددة"}
            </span>
            <span
              className={`font-mono text-[10px] font-black px-1.5 py-0.5 rounded-md tabular-nums ${
                weightBalanced
                  ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/40"
                  : "bg-amber-500/25 text-amber-200 border border-amber-400/40"
              }`}
            >
              {totalWeightPercent}%
            </span>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1.5">
            {onEqualizeWeights && (
              <button
                type="button"
                onClick={onEqualizeWeights}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-teal-700 text-slate-100 border border-slate-600 hover:border-teal-500 px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
              >
                <EqualizeIcon
                  className="w-3.5 h-3.5 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span>{isFr ? "Égaliser" : "توزيع متساوٍ"}</span>
              </button>
            )}

            {onRegenerateVariant && (
              <button
                type="button"
                onClick={onRegenerateVariant}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 hover:bg-teal-700 text-slate-100 border border-slate-600 hover:border-teal-500 px-2.5 py-1.5 text-[11px] font-bold transition cursor-pointer whitespace-nowrap"
              >
                <VariantIcon
                  className="w-3.5 h-3.5 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span>{isFr ? "Variante" : "تنويع الأرقام"}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenPreview}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white px-2.5 py-1.5 text-[11px] font-black transition cursor-pointer whitespace-nowrap"
            >
              <PreviewIcon
                className="w-3.5 h-3.5 shrink-0"
                strokeWidth={DESK_ICON_STROKE.CONTROL}
              />
              <span>{isFr ? "Ouvrir l'aperçu" : "فتح المعاينة"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label={
              isFr ? "Masquer la barre d'actions" : "إغلاق شريط الإجراءات"
            }
            title={isFr ? "Masquer (Esc)" : "إخفاء (Esc)"}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer ms-0.5"
          >
            <X className="w-3.5 h-3.5" strokeWidth={DESK_ICON_STROKE.CONTROL} />
          </button>
        </div>
      );
    }
  );

DsContextualActionBar.displayName = "DsContextualActionBar";

export default DsContextualActionBar;
