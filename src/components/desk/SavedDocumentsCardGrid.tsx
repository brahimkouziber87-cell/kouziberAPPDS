import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Filter,
  FolderHeart,
  FolderOpen,
  Printer,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { SavedExamRecord } from "../../services/firebaseExamsService";
import {
  DESK_BUNDLE_ORDER,
  extractLessonTitlesFromRecord,
  formatShortDate,
  getTabLabelAr,
  inferDeskTabFromSavedExam,
  inferSavedDocLang,
  recordMatchesCurrentLesson,
  type DeskDocumentTabId,
} from "./deskLibraryTypes";

export interface SavedDocumentsCardGridProps {
  records: readonly SavedExamRecord[];
  currentTrackCode: string;
  currentLessonAr: string;
  currentLessonFr: string;
  docLang: "AR" | "FR" | "BILINGUAL";
  onOpenRecord: (record: SavedExamRecord) => void;
  onPrintRecord: (record: SavedExamRecord) => void;
  onDuplicateRecord: (record: SavedExamRecord) => void;
  onDeleteRecord: (id: string) => void;
}

type DocTypeFilter = "ALL" | DeskDocumentTabId;

/**
 * شبكة بطاقات سريعة لمكتبتي المحفوظة مع بحث فوري وتصفية بالنوع والمسلك والدرس الحالي،
 * و4 إجراءات مباشرة لكل بطاقة (فتح، طباعة، تكرار، حذف بتأكيد سريع). معزولة تماماً عن الطباعة.
 */
export const SavedDocumentsCardGrid: React.FC<SavedDocumentsCardGridProps> =
  React.memo(
    ({
      records,
      currentTrackCode,
      currentLessonAr,
      currentLessonFr,
      docLang,
      onOpenRecord,
      onPrintRecord,
      onDuplicateRecord,
      onDeleteRecord,
    }) => {
      const isFr = docLang === "FR";
      const [searchQuery, setSearchQuery] = useState("");
      const [typeFilter, setTypeFilter] = useState<DocTypeFilter>("ALL");
      const [trackFilter, setTrackFilter] = useState<string>("ALL");
      const [onlyCurrentLesson, setOnlyCurrentLesson] = useState(false);
      const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

      const availableTracks = useMemo(() => {
        const set = new Set<string>();
        for (const rec of records) {
          if (rec.trackCode) set.add(rec.trackCode);
        }
        return Array.from(set).sort();
      }, [records]);

      const filteredRecords = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        return records.filter((rec) => {
          if (
            onlyCurrentLesson &&
            !recordMatchesCurrentLesson(
              rec,
              currentTrackCode,
              currentLessonAr,
              currentLessonFr
            )
          ) {
            return false;
          }
          if (trackFilter !== "ALL" && rec.trackCode !== trackFilter) {
            return false;
          }
          if (
            typeFilter !== "ALL" &&
            inferDeskTabFromSavedExam(rec) !== typeFilter
          ) {
            return false;
          }
          if (!q) return true;
          const lesson = extractLessonTitlesFromRecord(rec);
          return `${rec.titleAr} ${rec.titleFr} ${rec.trackCode} ${lesson.ar} ${lesson.fr}`
            .toLowerCase()
            .includes(q);
        });
      }, [
        records,
        searchQuery,
        typeFilter,
        trackFilter,
        onlyCurrentLesson,
        currentTrackCode,
        currentLessonAr,
        currentLessonFr,
      ]);

      const hasActiveFilters =
        searchQuery.trim().length > 0 ||
        typeFilter !== "ALL" ||
        trackFilter !== "ALL" ||
        onlyCurrentLesson;

      const handleResetFilters = () => {
        setSearchQuery("");
        setTypeFilter("ALL");
        setTrackFilter("ALL");
        setOnlyCurrentLesson(false);
      };

      return (
        <div
          dir={isFr ? "ltr" : "rtl"}
          data-saved-docs-grid="true"
          className="print:hidden no-print bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 space-y-2.5"
        >
          {/* العنوان والعداد */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <FolderHeart className="w-4 h-4 text-teal-700 shrink-0" />
              <h2 className="text-xs font-black text-slate-900 truncate">
                {isFr ? "Ma bibliothèque" : "مكتبتي المحفوظة"}
              </h2>
            </div>
            <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full tabular-nums">
              {filteredRecords.length} / {records.length}
            </span>
          </div>

          {/* البحث الفوري */}
          <div className="relative">
            <Search
              className={`w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                isFr ? "left-2.5" : "right-2.5"
              }`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isFr
                  ? "Rechercher titre ou chapitre..."
                  : "بحث بالعنوان أو اسم الدرس..."
              }
              className={`w-full rounded-xl border border-slate-200 bg-slate-50 py-1.5 text-[11px] focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition ${
                isFr ? "pl-8 pr-2.5" : "pr-8 pl-2.5"
              }`}
            />
          </div>

          {/* مرشّحات النوع والمسلك + زر الدرس الحالي فقط */}
          <div className="space-y-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              <select
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as DocTypeFilter)
                }
                aria-label={isFr ? "Filtrer par type" : "تصفية حسب نوع الوثيقة"}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="ALL">{isFr ? "Tous types" : "كل الأنواع"}</option>
                {DESK_BUNDLE_ORDER.map((meta) => (
                  <option key={meta.id} value={meta.id}>
                    {isFr ? meta.labelFr : meta.labelAr}
                  </option>
                ))}
              </select>

              <select
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value)}
                aria-label={isFr ? "Filtrer par filière" : "تصفية حسب المسلك"}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="ALL">
                  {isFr ? "Toutes filières" : "كل المسالك"}
                </option>
                {availableTracks.map((code) => (
                  <option key={code} value={code}>
                    {code.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-1.5">
              <button
                type="button"
                onClick={() => setOnlyCurrentLesson((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold border transition cursor-pointer ${
                  onlyCurrentLesson
                    ? "bg-teal-700 text-white border-teal-800"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <Filter className="w-3 h-3 shrink-0" />
                <span>
                  {isFr ? "Chapitre actuel" : "الدرس الحالي فقط"}
                </span>
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{isFr ? "Réinitialiser" : "مسح التصفية"}</span>
                </button>
              )}
            </div>
          </div>

          {/* قائمة البطاقات القابلة للمسح السريع */}
          <div className="max-h-[300px] overflow-y-auto space-y-2 pl-0.5">
            {filteredRecords.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 py-5 px-3 text-center space-y-2">
                <p className="text-[11px] font-bold text-slate-500">
                  {hasActiveFilters
                    ? isFr
                      ? "Aucun document ne correspond aux filtres."
                      : "لا توجد وثائق مطابقة للتصفية الحالية."
                    : isFr
                    ? "Aucun document enregistré."
                    : "لا توجد وثائق محفوظة بعد."}
                </p>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 hover:border-teal-400 px-2.5 py-1 text-[10px] font-black text-teal-800 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{isFr ? "Effacer les filtres" : "مسح التصفية"}</span>
                  </button>
                )}
              </div>
            ) : (
              filteredRecords.map((rec) => {
                const kind = inferDeskTabFromSavedExam(rec);
                const langBadge = inferSavedDocLang(rec);
                const lesson = extractLessonTitlesFromRecord(rec);
                const lessonDisplay = isFr
                  ? lesson.fr || lesson.ar
                  : lesson.ar || lesson.fr;
                const dateLabel = formatShortDate(
                  rec.updatedAtIso || rec.createdAtIso,
                  isFr
                );
                const isConfirming = confirmDeleteId === rec.id;

                return (
                  <article
                    key={rec.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/60 hover:border-teal-400 hover:bg-teal-50/25 p-2.5 transition space-y-1.5"
                  >
                    {/* صف الشارات العلوي */}
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[9.5px] font-black text-slate-700">
                        {rec.trackCode.replace(/_/g, " ")}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-teal-50 border border-teal-200 text-[9.5px] font-black text-teal-800">
                        {isFr
                          ? DESK_BUNDLE_ORDER.find((t) => t.id === kind)?.labelFr || kind
                          : getTabLabelAr(kind)}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-slate-200/80 text-[9.5px] font-black text-slate-700">
                        {langBadge}
                      </span>
                    </div>

                    {/* العنوان واسم الدرس والتاريخ */}
                    <button
                      type="button"
                      onClick={() => onOpenRecord(rec)}
                      className={`w-full cursor-pointer space-y-0.5 ${
                        isFr ? "text-left" : "text-right"
                      }`}
                    >
                      <div className="text-[11px] font-black text-slate-900 line-clamp-1">
                        {isFr ? rec.titleFr || rec.titleAr : rec.titleAr}
                      </div>
                      {lessonDisplay && (
                        <div className="text-[10px] font-semibold text-slate-600 line-clamp-1">
                          {lessonDisplay}
                        </div>
                      )}
                    </button>

                    {/* الشريط السفلي: التاريخ + 4 إجراءات مباشرة */}
                    <div className="flex items-center justify-between gap-1 pt-1 border-t border-slate-200/70">
                      <span className="text-[9.5px] font-mono text-slate-500 tabular-nums">
                        {dateLabel}
                      </span>

                      {isConfirming ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setConfirmDeleteId(null);
                              onDeleteRecord(rec.id);
                            }}
                            className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-rose-600 hover:bg-rose-700 text-white text-[9.5px] font-black cursor-pointer"
                            title={isFr ? "Confirmer" : "تأكيد الحذف"}
                          >
                            <Check className="w-3 h-3" />
                            <span>{isFr ? "Oui" : "تأكيد"}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="p-0.5 rounded bg-slate-200 hover:bg-slate-300 text-slate-700 cursor-pointer"
                            title={isFr ? "Annuler" : "إلغاء"}
                            aria-label={isFr ? "Annuler" : "إلغاء"}
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => onOpenRecord(rec)}
                            className="p-1 rounded-lg text-slate-600 hover:text-teal-800 hover:bg-teal-100/70 transition cursor-pointer"
                            title={isFr ? "Ouvrir pour éditer" : "فتح للتعديل"}
                            aria-label={isFr ? "Ouvrir" : "فتح للتعديل"}
                          >
                            <FolderOpen className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onPrintRecord(rec)}
                            className="p-1 rounded-lg text-slate-600 hover:text-teal-800 hover:bg-teal-100/70 transition cursor-pointer"
                            title={isFr ? "Imprimer immédiatement" : "طباعة فورية"}
                            aria-label={isFr ? "Imprimer" : "طباعة فورية"}
                          >
                            <Printer className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicateRecord(rec)}
                            className="p-1 rounded-lg text-slate-600 hover:text-teal-800 hover:bg-teal-100/70 transition cursor-pointer"
                            title={
                              isFr
                                ? "Dupliquer pour une autre classe"
                                : "تكرار لقسم آخر"
                            }
                            aria-label={isFr ? "Dupliquer" : "تكرار لقسم آخر"}
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(rec.id)}
                            className="p-1 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                            title={isFr ? "Supprimer" : "حذف"}
                            aria-label={isFr ? "Supprimer" : "حذف"}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      );
    }
  );

SavedDocumentsCardGrid.displayName = "SavedDocumentsCardGrid";

export default SavedDocumentsCardGrid;
