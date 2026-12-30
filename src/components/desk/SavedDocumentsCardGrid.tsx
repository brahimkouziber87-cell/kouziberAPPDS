import React, { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, FileText } from "lucide-react";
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
  onOpenGoldenVault?: () => void;
  onReturnToEditor?: () => void;
  onExportFullBackup?: () => Promise<void> | void;
  onImportFullBackupText?: (jsonText: string) => Promise<{
    valid: boolean;
    restoredUnitDossiersCount: number;
    restoredGoldenModelsCount: number;
    restoredArchivesCount: number;
    errors: string[];
  }>;
}

type DocTypeFilter = "ALL" | DeskDocumentTabId;

const VaultIcon = DESK_ACTION_ICONS.vault;
const LibraryIcon = DESK_ACTION_ICONS.library;
const PrintIcon = DESK_ACTION_ICONS.print;
const CopyIcon = DESK_ACTION_ICONS.duplicate;
const DeleteIcon = DESK_ACTION_ICONS.delete;
const MoreIcon = DESK_ACTION_ICONS.more;
const EmptySearchIcon = DESK_ACTION_ICONS.emptySearch;
const BackupExportIcon = DESK_ACTION_ICONS.backupExport;
const BackupImportIcon = DESK_ACTION_ICONS.backupImport;
const ResumeIcon = DESK_ACTION_ICONS.resume;
const SearchIcon = DESK_ACTION_ICONS.search;
const FilterIcon = DESK_ACTION_ICONS.filter;
const ResetIcon = DESK_ACTION_ICONS.reset;
const OpenIcon = DESK_ACTION_ICONS.open;
const CloseIcon = DESK_ACTION_ICONS.close;
const CheckIcon = DESK_ACTION_ICONS.saved;
const AlertCircleIcon = DESK_ACTION_ICONS.alertCircle;
const ViewGridIcon = DESK_ACTION_ICONS.viewGrid;
const ViewListIcon = DESK_ACTION_ICONS.viewList;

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
      onOpenGoldenVault,
      onReturnToEditor,
      onExportFullBackup,
      onImportFullBackupText,
    }) => {
      const isFr = docLang === "FR";
      const isFullPane = layoutMode === "FULL_PANE";
      const [searchQuery, setSearchQuery] = useState("");
      const [typeFilter, setTypeFilter] = useState<DocTypeFilter>("ALL");
      const [trackFilter, setTrackFilter] = useState<string>("ALL");
      const [onlyCurrentLesson, setOnlyCurrentLesson] = useState(false);
      const [viewMode, setViewMode] = useState<"GRID" | "LIST">("GRID");
      const [openMenuId, setOpenMenuId] = useState<string | null>(null);
      const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(
        null
      );
      const [backupNotice, setBackupNotice] = useState<{
        tone: "success" | "error";
        message: string;
      } | null>(null);
      const backupFileInputRef = useRef<HTMLInputElement | null>(null);

      const handleTriggerExportBackup = async () => {
        if (!onExportFullBackup) return;
        try {
          await onExportFullBackup();
          setBackupNotice({
            tone: "success",
            message: isFr
              ? "Sauvegarde complète exportée avec succès (Documents + Modèles de référence)."
              : "تم تصدير النسخة الاحتياطية الشاملة بنجاح (وثائق المكتبة + خزنة النماذج المرجعية).",
          });
        } catch {
          setBackupNotice({
            tone: "error",
            message: isFr
              ? "Échec de l'exportation de la sauvegarde."
              : "تعذّر تصدير النسخة الاحتياطية الشاملة.",
          });
        }
      };

      const handleBackupFileSelected = async (
        ev: React.ChangeEvent<HTMLInputElement>
      ) => {
        const file = ev.target.files?.[0];
        ev.target.value = "";
        if (!file || !onImportFullBackupText) return;
        try {
          const text = await file.text();
          const summary = await onImportFullBackupText(text);
          if (!summary.valid) {
            setBackupNotice({
              tone: "error",
              message:
                summary.errors[0] ||
                (isFr
                  ? "Fichier de sauvegarde JSON invalide."
                  : "ملف النسخة الاحتياطية JSON غير صالح."),
            });
            return;
          }
          setBackupNotice({
            tone: "success",
            message: isFr
              ? `Restauration réussie : ${summary.restoredUnitDossiersCount} document(s), ${summary.restoredGoldenModelsCount} modèle(s) de référence, ${summary.restoredArchivesCount} archive(s).`
              : `تم الاسترجاع بنجاح: ${summary.restoredUnitDossiersCount} وثيقة محفوظة، ${summary.restoredGoldenModelsCount} نموذج مرجعي، و${summary.restoredArchivesCount} أرشيف.`,
          });
        } catch {
          setBackupNotice({
            tone: "error",
            message: isFr
              ? "Impossible de lire le fichier JSON sélectionné."
              : "تعذّرت قراءة ملف النسخة الاحتياطية JSON المختار.",
          });
        }
      };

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

      const countsByType = useMemo<Record<DeskDocumentTabId, number>>(() => {
        const counts: Record<DeskDocumentTabId, number> = {
          COURS: 0,
          SUMMARY: 0,
          FICHE: 0,
          SERIE: 0,
          DS: 0,
          DM: 0,
        };
        for (const rec of records) {
          if (trackFilter !== "ALL" && rec.trackCode !== trackFilter) continue;
          if (
            onlyCurrentLesson &&
            !recordMatchesCurrentLesson(
              rec,
              currentTrackCode,
              currentLessonAr,
              currentLessonFr
            )
          ) {
            continue;
          }
          const tab = inferDeskTabFromSavedExam(rec);
          counts[tab] += 1;
        }
        return counts;
      }, [records, trackFilter, onlyCurrentLesson, currentTrackCode, currentLessonAr, currentLessonFr]);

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
          hint: isFr ? "Afficher tout" : "عرض الكل",
          icon: FileText,
          iconWrapClass: "bg-teal-50 text-teal-700 border-teal-100",
          onClick: handleResetFilters,
        },
        {
          id: "golden",
          value: goldenModelsCount,
          label: isFr ? "Modèles de référence" : "النماذج المرجعية",
          hint: isFr ? "Ouvrir le coffre" : "فتح الخزنة",
          icon: VaultIcon,
          iconWrapClass: "bg-sky-50 text-sky-700 border-sky-100",
          onClick: onOpenGoldenVault,
        },
        {
          id: "lessons",
          value: coveredLessonsCount,
          label: isFr ? "Chapitres couverts" : "الدروس المغطاة",
          hint: onlyCurrentLesson
            ? isFr
              ? "Filtre actif"
              : "تصفية مفعّلة"
            : isFr
            ? "Filtrer chapitre actuel"
            : "الدرس الحالي",
          icon: BookOpen,
          iconWrapClass: onlyCurrentLesson
            ? "bg-teal-700 text-white border-teal-800"
            : "bg-slate-100 text-slate-700 border-slate-200",
          onClick: () => setOnlyCurrentLesson((v) => !v),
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
          {/* بطاقة «متابعة آخر حصة» (Today / Resume View) من نفس مصدر الحقيقة IndexedDB */}
          {isFullPane && records.length > 0 && (() => {
            const latest = records[0];
            const latestKind = inferDeskTabFromSavedExam(latest);
            const latestDocSpec = getDeskDocIconSpec(latestKind);
            const LatestDocIcon = latestDocSpec.icon;
            const latestTypeLabel = isFr
              ? DESK_BUNDLE_ORDER.find((t) => t.id === latestKind)?.labelFr ||
                latestKind
              : getTabLabelAr(latestKind);
            const latestTitle = isFr
              ? latest.titleFr || latest.titleAr
              : latest.titleAr;
            const latestDate = formatShortDate(
              latest.updatedAtIso || latest.createdAtIso,
              isFr
            );
            return (
              <div
                data-resume-last-session="true"
                className="print:hidden no-print rounded-xl border border-teal-200 bg-teal-50/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-teal-700 text-white flex items-center justify-center shrink-0">
                    <ResumeIcon
                      className="w-[18px] h-[18px]"
                      strokeWidth={DESK_ICON_STROKE.STAT}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold text-teal-900">
                      <span>
                        {isFr ? "Reprendre la dernière séance" : "متابعة آخر حصة"}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-black ${latestDocSpec.badgeClass}`}
                      >
                        <LatestDocIcon
                          className="w-3 h-3 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        <span>{latestTypeLabel}</span>
                      </span>
                      <span className="font-mono text-slate-600">
                        {latest.trackCode.replace(/_/g, " ")}
                      </span>
                      {latestDate && (
                        <span className="font-mono text-slate-500 tabular-nums">
                          · {latestDate}
                        </span>
                      )}
                    </div>
                    <div
                      title={latestTitle}
                      className="text-xs font-black text-slate-900 truncate mt-0.5"
                    >
                      {latestTitle}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenRecord(latest)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white px-3 py-1.5 text-xs font-black transition cursor-pointer shrink-0 shadow-2xs"
                >
                  <OpenIcon
                    className="w-3.5 h-3.5 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>{isFr ? "Reprendre" : "متابعة الآن"}</span>
                </button>
              </div>
            );
          })()}

          {/* بطاقات الإحصائيات التفاعلية المصغرة داخل شاشة مكتبتي */}
          {isFullPane && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {statCards.map((stat) => {
                const StatIcon = stat.icon;
                const clickable = typeof stat.onClick === "function";
                return (
                  <button
                    key={stat.id}
                    type="button"
                    disabled={!clickable}
                    onClick={stat.onClick}
                    className={`w-full text-start rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-3 flex items-center justify-between gap-3 transition-all ${
                      clickable
                        ? "hover:border-teal-300 hover:bg-white hover:shadow-xs cursor-pointer"
                        : "cursor-default"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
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
                    {clickable && (
                      <span className="text-[10px] font-bold text-slate-500 shrink-0 hidden sm:inline">
                        {stat.hint}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {/* الرأس وأدوات البحث والتصفية والنسخ الاحتياطي الشامل */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-100 pb-3">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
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

              {(onExportFullBackup || onImportFullBackupText) && (
                <div className="print:hidden no-print inline-flex items-center gap-1.5 ms-1">
                  {onExportFullBackup && (
                    <button
                      type="button"
                      onClick={() => {
                        void handleTriggerExportBackup();
                      }}
                      title={
                        isFr
                          ? "Exporter une sauvegarde complète JSON (Documents + Modèles)"
                          : "تصدير نسخة احتياطية شاملة JSON (الوثائق + النماذج المرجعية)"
                      }
                      className="print:hidden no-print inline-flex items-center gap-1 rounded-lg bg-slate-50 hover:bg-teal-50 text-slate-700 hover:text-teal-900 border border-slate-200 hover:border-teal-300 px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
                    >
                      <BackupExportIcon
                        className="w-3.5 h-3.5 text-teal-700 shrink-0"
                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                      />
                      <span>{isFr ? "Sauvegarder" : "نسخة احتياطية"}</span>
                    </button>
                  )}

                  {onImportFullBackupText && (
                    <>
                      <input
                        ref={backupFileInputRef}
                        type="file"
                        accept=".json,application/json"
                        onChange={(ev) => {
                          void handleBackupFileSelected(ev);
                        }}
                        className="hidden"
                        aria-label={
                          isFr
                            ? "Importer un fichier de sauvegarde JSON"
                            : "استيراد ملف نسخة احتياطية JSON"
                        }
                      />
                      <button
                        type="button"
                        onClick={() => backupFileInputRef.current?.click()}
                        title={
                          isFr
                            ? "Restaurer une sauvegarde JSON complète"
                            : "استرجاع نسخة احتياطية شاملة من ملف JSON"
                        }
                        className="print:hidden no-print inline-flex items-center gap-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
                      >
                        <BackupImportIcon
                          className="w-3.5 h-3.5 text-slate-600 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        <span>{isFr ? "Restaurer" : "استرجاع"}</span>
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <SearchIcon
                  className="w-3.5 h-3.5 text-slate-500 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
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
                <FilterIcon
                  className="w-3.5 h-3.5 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span>{isFr ? "Chapitre actuel" : "الدرس الحالي فقط"}</span>
              </button>

              {isFullPane && (
                <div
                  role="group"
                  aria-label={isFr ? "Mode d'affichage" : "نمط العرض"}
                  className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === "GRID"}
                    onClick={() => setViewMode("GRID")}
                    title={isFr ? "Vue grille" : "عرض شبكي"}
                    aria-label={isFr ? "Vue grille" : "عرض شبكي"}
                    className={`p-1.5 rounded-lg transition cursor-pointer ${
                      viewMode === "GRID"
                        ? "bg-white text-teal-800 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <ViewGridIcon
                      className="w-3.5 h-3.5"
                      strokeWidth={DESK_ICON_STROKE.CONTROL}
                    />
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === "LIST"}
                    onClick={() => setViewMode("LIST")}
                    title={isFr ? "Vue liste compacte" : "عرض قائمة مضغوطة"}
                    aria-label={isFr ? "Vue liste compacte" : "عرض قائمة مضغوطة"}
                    className={`p-1.5 rounded-lg transition cursor-pointer ${
                      viewMode === "LIST"
                        ? "bg-white text-teal-800 shadow-2xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    <ViewListIcon
                      className="w-3.5 h-3.5"
                      strokeWidth={DESK_ICON_STROKE.CONTROL}
                    />
                  </button>
                </div>
              )}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:text-teal-900 cursor-pointer"
                >
                  <ResetIcon
                    className="w-3.5 h-3.5"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>{isFr ? "Réinitialiser" : "مسح التصفية"}</span>
                </button>
              )}
            </div>
          </div>

          {/* شارات التصفية السريعة حسب نوع الوثيقة مع العدادات الحية */}
          <div
            role="group"
            aria-label={isFr ? "Filtrer par type de document" : "تصفية سريعة حسب نوع الوثيقة"}
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              aria-pressed={typeFilter === "ALL"}
              onClick={() => setTypeFilter("ALL")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                typeFilter === "ALL"
                  ? "bg-slate-900 text-white border-slate-900 shadow-2xs"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span>{isFr ? "Tous" : "الكل"}</span>
              <span
                className={`px-1 py-0.5 rounded text-[10px] font-mono font-black tabular-nums leading-none ${
                  typeFilter === "ALL"
                    ? "bg-white/20 text-white"
                    : "bg-slate-200/80 text-slate-700"
                }`}
              >
                {Object.values(countsByType).reduce((a, b) => a + b, 0)}
              </span>
            </button>

            {DESK_BUNDLE_ORDER.map((meta) => {
              const active = typeFilter === meta.id;
              const spec = getDeskDocIconSpec(meta.id);
              const Icon = spec.icon;
              const count = countsByType[meta.id];
              return (
                <button
                  key={meta.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTypeFilter(meta.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition cursor-pointer ${
                    active
                      ? `${spec.badgeClass} ring-2 ring-teal-200/80 shadow-2xs`
                      : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${spec.iconClass}`}
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>{isFr ? meta.shortFr : meta.shortAr}</span>
                  <span
                    className={`px-1 py-0.5 rounded text-[10px] font-mono font-black tabular-nums leading-none ${
                      active
                        ? "bg-white/70 text-slate-900"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {backupNotice && (
            <div
              role="status"
              className={`print:hidden no-print rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-bold ${
                backupNotice.tone === "success"
                  ? "bg-emerald-50/90 border-emerald-200 text-emerald-900"
                  : "bg-rose-50/90 border-rose-200 text-rose-900"
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                {backupNotice.tone === "success" ? (
                  <CheckIcon
                    className="w-4 h-4 text-emerald-700 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CARD}
                  />
                ) : (
                  <AlertCircleIcon
                    className="w-4 h-4 text-rose-700 shrink-0"
                    strokeWidth={DESK_ICON_STROKE.CARD}
                  />
                )}
                <span>{backupNotice.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setBackupNotice(null)}
                aria-label={isFr ? "Fermer la notification" : "إغلاق التنبيه"}
                className="p-1 rounded-lg hover:bg-black/5 transition cursor-pointer shrink-0"
              >
                <CloseIcon className="w-3.5 h-3.5" strokeWidth={DESK_ICON_STROKE.CONTROL} />
              </button>
            </div>
          )}

          {/* شبكة البطاقات أو حالة الفراغ */}
          {filteredRecords.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300/90 bg-slate-50/70 py-12 px-4 text-center space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center mx-auto text-slate-500">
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
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-slate-200 hover:border-teal-400 hover:bg-teal-50/40 px-3 py-1.5 text-xs font-black text-teal-800 transition cursor-pointer shadow-2xs"
                >
                  <ResetIcon
                    className="w-3.5 h-3.5"
                    strokeWidth={DESK_ICON_STROKE.CONTROL}
                  />
                  <span>{isFr ? "Effacer les filtres" : "مسح التصفية"}</span>
                </button>
              ) : (
                onReturnToEditor && (
                  <button
                    type="button"
                    onClick={onReturnToEditor}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 hover:bg-teal-800 px-3 py-1.5 text-xs font-black text-white transition cursor-pointer shadow-2xs"
                  >
                    <OpenIcon
                      className="w-3.5 h-3.5"
                      strokeWidth={DESK_ICON_STROKE.CONTROL}
                    />
                    <span>
                      {isFr
                        ? "Retourner à l'éditeur"
                        : "العودة للمحرر لإنشاء أول وثيقة"}
                    </span>
                  </button>
                )
              )}
            </div>
          ) : (
            <div
              className={
                isFullPane
                  ? viewMode === "LIST"
                    ? "flex flex-col gap-2"
                    : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 items-stretch"
                  : "space-y-2.5 max-h-[340px] overflow-y-auto"
              }
            >
              {filteredRecords.map((rec, idx) => {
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
                const openMenuDown = isFullPane && (viewMode === "LIST" ? idx < 2 : idx < 3);

                return (
                  <article
                    key={rec.id}
                    className={`rounded-xl border border-slate-200/90 border-s-4 ${docSpec.accentBorderClass} bg-white shadow-xs transition-all hover:border-teal-300 hover:shadow-sm ${
                      isFullPane && viewMode === "LIST"
                        ? "px-3.5 py-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
                        : "p-3.5 h-full flex flex-col justify-between gap-3"
                    } relative ${
                      isMenuOpen ? "z-20 border-teal-300 shadow-sm" : "z-0"
                    }`}
                  >
                    {/* الرأس والمحتوى */}
                    <div
                      className={
                        isFullPane && viewMode === "LIST"
                          ? "flex items-center gap-3 min-w-0 flex-1"
                          : "space-y-2.5"
                      }
                    >
                      {/* صف البيانات الوصفية المخفف */}
                      <div className="flex items-center justify-between gap-2 shrink-0">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10.5px] font-black shrink-0 ${docSpec.badgeClass}`}
                        >
                          <DocIcon
                            className="w-3.5 h-3.5 shrink-0"
                            strokeWidth={DESK_ICON_STROKE.CONTROL}
                          />
                          <span>{typeLabel}</span>
                        </span>

                        {!(isFullPane && viewMode === "LIST") && (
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
                        )}
                      </div>

                      {/* العنوان والدرس */}
                      <button
                        type="button"
                        onClick={() => onOpenRecord(rec)}
                        className={`text-start cursor-pointer group ${
                          isFullPane && viewMode === "LIST"
                            ? "min-w-0 flex-1"
                            : "w-full space-y-1"
                        }`}
                      >
                        <h3
                          title={fullTitle}
                          className={`text-[13px] font-black text-slate-900 group-hover:text-teal-800 transition-colors leading-snug ${
                            isFullPane && viewMode === "LIST"
                              ? "truncate"
                              : "line-clamp-2 min-h-[2.35rem]"
                          }`}
                        >
                          {fullTitle}
                        </h3>
                        {lessonDisplay && (
                          <p
                            title={lessonDisplay}
                            className="text-[11px] font-semibold text-slate-600 line-clamp-1"
                          >
                            {isFullPane && viewMode === "LIST"
                              ? `${rec.trackCode.replace(/_/g, " ")} · ${langBadge} · ${lessonDisplay}`
                              : lessonDisplay}
                          </p>
                        )}
                      </button>
                    </div>

                    {/* شريط الإجراءات السفلي النظيف: فتح + طباعة + قائمة ⋯ */}
                    <div
                      className={
                        isFullPane && viewMode === "LIST"
                          ? "flex items-center gap-2 shrink-0"
                          : "pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2"
                      }
                    >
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
                          <OpenIcon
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
                              className={`print:hidden no-print absolute end-0 ${
                                openMenuDown ? "top-full mt-1.5" : "bottom-full mb-1.5"
                              } w-48 rounded-xl border border-slate-200 bg-white shadow-xl p-1.5 z-30 space-y-1`}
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
                                        <CheckIcon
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
                                        <CloseIcon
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
