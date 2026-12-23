import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  FileText,
  Filter,
  FolderOpen,
  RotateCcw,
  Search,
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
import {
  DESK_ACTION_ICONS,
  DESK_ICON_STROKE,
  getDeskDocIconSpec,
} from "./deskIcons";

export interface SavedDocumentsCardGridProps {
  records: readonly SavedExamRecord[];
  currentTrackCode: string;
  currentLessonAr: string;
  currentLessonFr: string;
  docLang: "AR" | "FR" | "BILINGUAL";
  goldenModelsCount?: number;
  layoutMode?: "SIDEBAR" | "FULL_PANE";
  onOpenRecord: (record: SavedExamRecord) => void;
  onPrintRecord: (record: SavedExamRecord) => void;
  onDuplicateRecord: (record: SavedExamRecord) => void;
  onDeleteRecord: (id: string) => void;
}

type DocTypeFilter = "ALL" | DeskDocumentTabId;

const VaultIcon = DESK_ACTION_ICONS.vault;
const LibraryIcon = DESK_ACTION_ICONS.library;
const PrintIcon = DESK_ACTION_ICONS.print;
const CopyIcon = DESK_ACTION_ICONS.duplicate;
const DeleteIcon = DESK_ACTION_ICONS.delete;
const MoreIcon = DESK_ACTION_ICONS.more;
const EmptySearchIcon = DESK_ACTION_ICONS.emptySearch;

/**
 * شبكة بطاقات «مكتبتي المحفوظة» بتشريح بطاقة موحّد، إجراءات منظّمة وقائمة ⋯ محمية،
 * وبطاقات إحصائيات وحالة فراغ محسّنة. معزولة تماماً عن الطباعة (`print:hidden no-print`).
 */
export const SavedDocumentsCardGrid: React.FC<SavedDocumentsCardGridProps> =
  React.memo(
    ({
      records,
      currentTrackCode,
      currentLessonAr,
      currentLessonFr,
      docLang,
      goldenModelsCount = 0,
      layoutMode = "FULL_PANE",
      onOpenRecord,
      onPrintRecord,
      onDuplicateRecord,
      onDeleteRecord,
    }) => {
      const isFr = docLang === "FR";
      const isFullPane = layoutMode === "FULL_PANE";
      const [searchQuery, setSearchQuery] = useState("");
      const [typeFilter, setTypeFilter] = useState<DocTypeFilter>("ALL");
      const [trackFilter, setTrackFilter] = useState<string>("ALL");
      const [onlyCurrentLesson, setOnlyCurrentLesson] = useState(false);
      const [openMenuId, setOpenMenuId] = useState<string | null>(null);
      const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(
        null
      );

      // إغلاق قائمة ⋯ تلقائياً عند النقر خارجها أو الضغط على Escape
      useEffect(() => {
        if (!openMenuId) return;
        const onMouseDown = (ev: MouseEvent) => {
          const target = ev.target as HTMLElement | null;
          if (!target?.closest(`[data-card-more-menu="${openMenuId}"]`)) {
            setOpenMenuId(null);
            setConfirmDeleteId(null);
          }
        };
        const onKeyDown = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") {
            setOpenMenuId(null);
            setConfirmDeleteId(null);
          }
        };
        document.addEventListener("mousedown", onMouseDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
          document.removeEventListener("mousedown", onMouseDown);
          document.removeEventListener("keydown", onKeyDown);
        };
      }, [openMenuId]);

      const availableTracks = useMemo(() => {
        const set = new Set<string>();
        for (const rec of records) {
          if (rec.trackCode) set.add(rec.trackCode);
        }
        return Array.from(set).sort();
      }, [records]);

      const coveredLessonsCount = useMemo(() => {
        const unique = new Set<string>();
        for (const rec of records) {
          const les = extractLessonTitlesFromRecord(rec);
          const key = `${rec.trackCode}::${les.ar || les.fr || rec.examKey}`;
          unique.add(key);
        }
        return unique.size;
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

      const statCards = [
        {
          id: "docs",
          value: records.length,
          label: isFr ? "Documents enregistrés" : "الوثائق المحفوظة",
          icon: FileText,
          iconWrapClass: "bg-teal-50 text-teal-700 border-teal-100",
        },
        {
          id: "golden",
          value: goldenModelsCount,
          label: isFr ? "Modèles de référence" : "النماذج المرجعية",
          icon: VaultIcon,
          iconWrapClass: "bg-sky-50 text-sky-700 border-sky-100",
        },
        {
          id: "lessons",
          value: coveredLessonsCount,
          label: isFr ? "Chapitres couverts" : "الدروس المغطاة",
          icon: BookOpen,
          iconWrapClass: "bg-slate-100 text-slate-700 border-slate-200",
        },
      ] as const;

      return (
        <div
          dir={isFr ? "ltr" : "rtl"}
          data-saved-docs-grid="true"
          className={`print:hidden no-print bg-white rounded-2xl border border-slate-200/90 shadow-xs space-y-4 ${
            isFullPane ? "p-5" : "p-3.5"
          }`}
        >
          {/* بطاقات الإحصائيات المصغرة داخل شاشة مكتبتي */}
          {isFullPane && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {statCards.map((stat) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={stat.id}
                    className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-3 flex items-center gap-3 transition-colors hover:border-slate-300"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${stat.iconWrapClass}`}
                    >
                      <StatIcon
                        className="w-[18px] h-[18px]"
                        strokeWidth={DESK_ICON_STROKE.STAT}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="text-lg font-black text-slate-900 leading-none tabular-nums">
                        {stat.value}
                      </div>
                      <div className="text-[11px] font-semibold text-slate-600 mt-1 truncate">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* الرأس وأدوات البحث والتصفية */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <LibraryIcon
                className="w-4 h-4 text-teal-700 shrink-0"
                strokeWidth={DESK_ICON_STROKE.CARD}
              />
              <h2 className="text-sm font-black text-slate-900 truncate">
                {isFr ? "Ma bibliothèque" : "مكتبتي المحفوظة"}
              </h2>
              <span className="text-[10.5px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/80 tabular-nums">
                {filteredRecords.length} / {records.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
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
                  aria-label={
                    isFr
                      ? "Rechercher dans ma bibliothèque"
                      : "بحث في مكتبتي المحفوظة"
                  }
                  className="w-56 rounded-xl border border-slate-200 bg-slate-50 ps-8 pe-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(e.target.value as DocTypeFilter)
                }
                aria-label={isFr ? "Filtrer par type" : "تصفية حسب نوع الوثيقة"}
                className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-600"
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
                className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-600"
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

              <button
                type="button"
                aria-pressed={onlyCurrentLesson}
                onClick={() => setOnlyCurrentLesson((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold border transition cursor-pointer ${
                  onlyCurrentLesson
                    ? "bg-teal-700 text-white border-teal-800 shadow-2xs"
                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <Filter
                  className="w-3.5 h-3.5 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span>{isFr ? "Chapitre actuel" : "الدرس الحالي فقط"}</span>
              </button>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                >
                  <RotateCcw
                    className="w-3.5 h-3.5"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>{isFr ? "Réinitialiser" : "مسح التصفية"}</span>
                </button>
              )}
            </div>
          </div>

          {/* شبكة البطاقات أو حالة الفراغ */}
          {filteredRecords.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300/90 bg-slate-50/70 py-12 px-4 text-center space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center mx-auto text-slate-400">
                {hasActiveFilters ? (
                  <EmptySearchIcon
                    className="w-5 h-5 text-teal-700"
                    strokeWidth={DESK_ICON_STROKE.STAT}
                  />
                ) : (
                  <LibraryIcon
                    className="w-5 h-5 text-teal-700"
                    strokeWidth={DESK_ICON_STROKE.STAT}
                  />
                )}
              </div>
              <div className="space-y-1 max-w-sm mx-auto">
                <p className="text-xs font-black text-slate-800">
                  {hasActiveFilters
                    ? isFr
                      ? "Aucun document ne correspond aux filtres."
                      : "لا توجد وثائق مطابقة لمعايير التصفية الحالية."
                    : isFr
                    ? "Votre bibliothèque est encore vide."
                    : "مكتبتك المحفوظة فارغة حالياً."}
                </p>
                <p className="text-[11px] font-medium text-slate-500">
                  {hasActiveFilters
                    ? isFr
                      ? "Essayez d'élargir la recherche ou de réinitialiser les filtres."
                      : "جرّب تعديل كلمات البحث أو مسح التصفية لعرض جميع الوثائق."
                    : isFr
                    ? "Enregistrez vos cours, séries ou DS depuis l'éditeur (Ctrl+S) pour les retrouver ici."
                    : "احفظ دروسك أو سلاسل التمارين أو الفروض من المحرر (Ctrl+S) لتظهر هنا تلقائياً."}
                </p>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 hover:border-teal-400 hover:bg-teal-50/40 px-3 py-1.5 text-xs font-black text-teal-800 transition cursor-pointer shadow-2xs"
                >
                  <RotateCcw
                    className="w-3.5 h-3.5"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>{isFr ? "Effacer les filtres" : "مسح التصفية"}</span>
                </button>
              )}
            </div>
          ) : (
            <div
              className={
                isFullPane
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 items-stretch"
                  : "space-y-2.5 max-h-[340px] overflow-y-auto"
              }
            >
              {filteredRecords.map((rec) => {
                const kind = inferDeskTabFromSavedExam(rec);
                const docSpec = getDeskDocIconSpec(kind);
                const DocIcon = docSpec.icon;
                const langBadge = inferSavedDocLang(rec);
                const lesson = extractLessonTitlesFromRecord(rec);
                const lessonDisplay = isFr
                  ? lesson.fr || lesson.ar
                  : lesson.ar || lesson.fr;
                const fullTitle = isFr
                  ? rec.titleFr || rec.titleAr
                  : rec.titleAr;
                const typeLabel = isFr
                  ? DESK_BUNDLE_ORDER.find((t) => t.id === kind)?.labelFr ||
                    kind
                  : getTabLabelAr(kind);
                const dateLabel = formatShortDate(
                  rec.updatedAtIso || rec.createdAtIso,
                  isFr
                );
                const isMenuOpen = openMenuId === rec.id;
                const isConfirming = confirmDeleteId === rec.id;

                return (
                  <article
                    key={rec.id}
                    className={`rounded-xl border border-slate-200/90 bg-white shadow-xs transition-all hover:border-teal-300 hover:shadow-sm p-3.5 h-full flex flex-col justify-between gap-3 relative ${
                      isMenuOpen ? "z-20 border-teal-300 shadow-sm" : "z-0"
                    }`}
                  >
                    {/* الرأس والمحتوى */}
                    <div className="space-y-2.5">
                      {/* صف البيانات الوصفية المخفف */}
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10.5px] font-black shrink-0 ${docSpec.badgeClass}`}
                        >
                          <DocIcon
                            className="w-3.5 h-3.5 shrink-0"
                            strokeWidth={DESK_ICON_STROKE.CONTROL}
                          />
                          <span>{typeLabel}</span>
                        </span>

                        <div className="flex items-center gap-1.5 min-w-0 text-[10.5px] font-mono text-slate-600">
                          <span className="font-bold truncate">
                            {rec.trackCode.replace(/_/g, " ")}
                          </span>
                          <span
                            aria-hidden="true"
                            className="text-slate-300 shrink-0"
                          >
                            ·
                          </span>
                          <span
                            className={`font-black shrink-0 ${
                              langBadge === "BIOF"
                                ? "text-sky-700"
                                : "text-slate-500"
                            }`}
                          >
                            {langBadge}
                          </span>
                        </div>
                      </div>

                      {/* العنوان والدرس */}
                      <button
                        type="button"
                        onClick={() => onOpenRecord(rec)}
                        className="w-full text-start cursor-pointer space-y-1 group"
                      >
                        <h3
                          title={fullTitle}
                          className="text-[13px] font-black text-slate-900 group-hover:text-teal-800 transition-colors leading-snug line-clamp-2 min-h-[2.35rem]"
                        >
                          {fullTitle}
                        </h3>
                        {lessonDisplay && (
                          <p
                            title={lessonDisplay}
                            className="text-[11px] font-semibold text-slate-600 line-clamp-1"
                          >
                            {lessonDisplay}
                          </p>
                        )}
                      </button>
                    </div>

                    {/* شريط الإجراءات السفلي النظيف: فتح + طباعة + قائمة ⋯ */}
                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="text-[10.5px] font-mono text-slate-500 tabular-nums shrink-0">
                        {dateLabel}
                      </span>

                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onOpenRecord(rec)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[11px] font-black transition cursor-pointer shadow-2xs"
                          title={isFr ? "Ouvrir dans l'éditeur" : "فتح في المحرر"}
                        >
                          <FolderOpen
                            className="w-3.5 h-3.5 shrink-0"
                            strokeWidth={DESK_ICON_STROKE.CONTROL}
                          />
                          <span>{isFr ? "Ouvrir" : "فتح"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onPrintRecord(rec)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-800 border border-slate-200 text-[11px] font-bold transition cursor-pointer"
                          title={
                            isFr ? "Imprimer immédiatement" : "طباعة فورية"
                          }
                        >
                          <PrintIcon
                            className="w-3.5 h-3.5 shrink-0"
                            strokeWidth={DESK_ICON_STROKE.CONTROL}
                          />
                          <span>{isFr ? "Imprimer" : "طباعة"}</span>
                        </button>

                        {/* قائمة الإجراءات الثانوية المحمية ⋯ */}
                        <div
                          className="relative"
                          data-card-more-menu={rec.id}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenuId((prev) =>
                                prev === rec.id ? null : rec.id
                              );
                              setConfirmDeleteId(null);
                            }}
                            aria-expanded={isMenuOpen}
                            aria-haspopup="menu"
                            aria-label={
                              isFr ? "Plus d'actions" : "خيارات إضافية"
                            }
                            title={isFr ? "Plus d'actions" : "خيارات إضافية"}
                            className={`p-1.5 rounded-lg border transition cursor-pointer ${
                              isMenuOpen
                                ? "bg-slate-900 text-white border-slate-900"
                                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
                            }`}
                          >
                            <MoreIcon
                              className="w-4 h-4"
                              strokeWidth={DESK_ICON_STROKE.CARD}
                            />
                          </button>

                          {isMenuOpen && (
                            <div
                              role="menu"
                              className="print:hidden no-print absolute end-0 bottom-full mb-1.5 w-48 rounded-xl border border-slate-200 bg-white shadow-xl p-1.5 z-30 space-y-1"
                            >
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  setConfirmDeleteId(null);
                                  onDuplicateRecord(rec);
                                }}
                                className="w-full text-start px-2.5 py-2 rounded-lg hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-2 transition cursor-pointer"
                              >
                                <CopyIcon
                                  className="w-4 h-4 text-teal-700 shrink-0"
                                  strokeWidth={DESK_ICON_STROKE.CARD}
                                />
                                <span>
                                  {isFr ? "Dupliquer" : "تكرار لقسم آخر"}
                                </span>
                              </button>

                              <div className="border-t border-slate-100 pt-1">
                                {isConfirming ? (
                                  <div className="px-1.5 py-1 space-y-1.5">
                                    <p className="text-[10.5px] font-bold text-rose-700 px-1">
                                      {isFr
                                        ? "Confirmer la suppression ?"
                                        : "هل تؤكد حذف هذه الوثيقة؟"}
                                    </p>
                                    <div className="flex items-center gap-1">
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setConfirmDeleteId(null);
                                          setOpenMenuId(null);
                                          onDeleteRecord(rec.id);
                                        }}
                                        className="flex-1 inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-black transition cursor-pointer"
                                      >
                                        <Check
                                          className="w-3.5 h-3.5"
                                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                                        />
                                        <span>{isFr ? "Supprimer" : "تأكيد"}</span>
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => setConfirmDeleteId(null)}
                                        aria-label={isFr ? "Annuler" : "إلغاء"}
                                        className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition cursor-pointer inline-flex items-center justify-center"
                                      >
                                        <X
                                          className="w-3.5 h-3.5"
                                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                                        />
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    role="menuitem"
                                    onClick={() => setConfirmDeleteId(rec.id)}
                                    className="w-full text-start px-2.5 py-2 rounded-lg hover:bg-rose-50 text-xs font-bold text-rose-700 inline-flex items-center gap-2 transition cursor-pointer"
                                  >
                                    <DeleteIcon
                                      className="w-4 h-4 text-rose-600 shrink-0"
                                      strokeWidth={DESK_ICON_STROKE.CARD}
                                    />
                                    <span>{isFr ? "Supprimer" : "حذف"}</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      );
    }
  );

SavedDocumentsCardGrid.displayName = "SavedDocumentsCardGrid";

export default SavedDocumentsCardGrid;
