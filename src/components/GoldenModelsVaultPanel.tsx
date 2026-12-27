import React, { useEffect, useMemo, useRef, useState } from "react";
import { Eye, Plus, Star, X } from "lucide-react";
import { CURRICULUM_DB } from "../data/curriculum";
import {
  deleteGoldenModel,
  exportGoldenModelsToJson,
  GOLDEN_MODEL_DOC_TYPE_LABELS_AR,
  type GoldenModelDocType,
  type GoldenModelLanguage,
  type GoldenModelRecord,
  importGoldenModelsFromJson,
  listGoldenModels,
  saveGoldenModel,
  selectBestGoldenModelSync,
  updateGoldenModelFlags,
} from "../services/goldenModelsService";
import { DESK_ACTION_ICONS, DESK_ICON_STROKE } from "./desk/deskIcons";

export interface GoldenModelsVaultPanelProps {
  activeDocType: GoldenModelDocType;
  activeTrackCode: string;
  activeLanguage: GoldenModelLanguage;
  onActiveModelChanged?: (model: GoldenModelRecord | null) => void;
}

const VaultIcon = DESK_ACTION_ICONS.vault;
const DeleteIcon = DESK_ACTION_ICONS.delete;
const ExportIcon = DESK_ACTION_ICONS.backupExport;
const ImportIcon = DESK_ACTION_ICONS.backupImport;

const DOC_TYPE_LABELS_FR: Record<GoldenModelDocType, string> = {
  COURS: "Cours complet",
  FICHE: "Fiche pédagogique",
  SERIE: "Série d'exercices",
  DS: "Devoir surveillé",
  DM: "Devoir maison",
  SUMMARY: "Résumé",
};

/**
 * خزنة النماذج المرجعية للأستاذ (Golden Models Vault)
 * بهوية teal-700 / slate الموحّدة وأيقونات deskIcons.ts ودعم كامل للعربية والفرنسية وعزل الطباعة.
 */
export const GoldenModelsVaultPanel: React.FC<GoldenModelsVaultPanelProps> =
  React.memo(
    ({
      activeDocType,
      activeTrackCode,
      activeLanguage,
      onActiveModelChanged,
    }) => {
      const isFr = activeLanguage === "FR";
      const [models, setModels] = useState<GoldenModelRecord[]>([]);
      const [isAdding, setIsAdding] = useState(false);
      const [previewModel, setPreviewModel] =
        useState<GoldenModelRecord | null>(null);
      const [statusText, setStatusText] = useState<string | null>(null);

      // نموذج الإضافة
      const [title, setTitle] = useState("");
      const [docType, setDocType] =
        useState<GoldenModelDocType>(activeDocType);
      const [trackCode, setTrackCode] = useState<string>(activeTrackCode);
      const [language, setLanguage] =
        useState<GoldenModelLanguage>(activeLanguage);
      const [content, setContent] = useState("");
      const [isFavorite, setIsFavorite] = useState(true);
      const [isDefault, setIsDefault] = useState(false);

      const fileInputRef = useRef<HTMLInputElement | null>(null);
      const jsonImportRef = useRef<HTMLInputElement | null>(null);

      const getDocTypeLabel = (type: GoldenModelDocType): string =>
        isFr ? DOC_TYPE_LABELS_FR[type] : GOLDEN_MODEL_DOC_TYPE_LABELS_AR[type];

      const refresh = async (): Promise<void> => {
        const list = await listGoldenModels();
        setModels(list);
      };

      useEffect(() => {
        void refresh();
      }, []);

      useEffect(() => {
        setDocType(activeDocType);
        setTrackCode(activeTrackCode);
        setLanguage(activeLanguage);
      }, [activeDocType, activeTrackCode, activeLanguage]);

      useEffect(() => {
        if (!previewModel) return;
        const onKeyDown = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") setPreviewModel(null);
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
      }, [previewModel]);

      const activeBestMatch = useMemo(
        () =>
          selectBestGoldenModelSync(models, {
            docType: activeDocType,
            trackCode: activeTrackCode,
            language: activeLanguage,
          }),
        [models, activeDocType, activeTrackCode, activeLanguage]
      );

      useEffect(() => {
        onActiveModelChanged?.(activeBestMatch);
      }, [activeBestMatch, onActiveModelChanged]);

      const flash = (msg: string): void => {
        setStatusText(msg);
        window.setTimeout(() => setStatusText(null), 2600);
      };

      const handleUploadTex = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const text = String(reader.result || "");
          setContent(text);
          if (!title.trim()) {
            setTitle(file.name.replace(/\.(tex|txt|md)$/i, ""));
          }
          setIsAdding(true);
          flash(
            isFr
              ? `Fichier « ${file.name} » chargé.`
              : `تمت قراءة الملف «${file.name}» بنجاح.`
          );
        };
        reader.readAsText(file, "UTF-8");
        e.target.value = "";
      };

      const handleSave = async (): Promise<void> => {
        if (!content.trim()) {
          flash(
            isFr
              ? "Collez un texte ou importez un fichier .tex d'abord."
              : "يرجى لصق نص النموذج أو رفع ملف .tex أولاً."
          );
          return;
        }
        await saveGoldenModel({
          title:
            title.trim() ||
            (isFr
              ? `Modèle ${DOC_TYPE_LABELS_FR[docType]}`
              : `نموذج ${GOLDEN_MODEL_DOC_TYPE_LABELS_AR[docType]}`),
          docType,
          trackCode,
          language,
          content,
          isFavorite,
          isDefault,
        });
        setTitle("");
        setContent("");
        setIsDefault(false);
        setIsAdding(false);
        await refresh();
        flash(
          isFr
            ? "Modèle de référence enregistré dans le coffre local."
            : "تم حفظ النموذج المرجعي في الخزنة المحلية."
        );
      };

      const handleExportJson = async (): Promise<void> => {
        const json = await exportGoldenModelsToJson();
        const blob = new Blob([json], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `golden-models-vault-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        flash(
          isFr
            ? "Coffre exporté au format JSON."
            : "تم تصدير خزنة النماذج المرجعية بصيغة JSON."
        );
      };

      const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            const res = await importGoldenModelsFromJson(
              String(reader.result || "")
            );
            await refresh();
            flash(
              isFr
                ? `${res.importedCount} modèle(s) importé(s) (total : ${res.totalCount}).`
                : `تم استيراد ${res.importedCount} نموذجاً مرجعياً (الإجمالي: ${res.totalCount}).`
            );
          } catch {
            flash(
              isFr
                ? "Fichier JSON invalide."
                : "تعذر قراءة ملف JSON؛ تحقق من صيغته."
            );
          }
        };
        reader.readAsText(file, "UTF-8");
        e.target.value = "";
      };

      return (
        <div
          dir={isFr ? "ltr" : "rtl"}
          className="print:hidden no-print bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-2">
              <VaultIcon
                className="w-4 h-4 text-teal-700 shrink-0"
                strokeWidth={DESK_ICON_STROKE.CARD}
              />
              <h3 className="text-sm font-black text-slate-900">
                {isFr ? "Modèles de référence" : "نماذجي المرجعية"}
              </h3>
              <span className="text-[10.5px] font-mono font-bold bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded-full tabular-nums">
                {models.length}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsAdding((v) => !v)}
                className="px-2.5 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-[10.5px] font-black flex items-center gap-1 transition cursor-pointer"
                title={
                  isFr
                    ? "Ajouter un modèle de référence"
                    : "إضافة نموذج مرجعي جديد"
                }
              >
                <Plus
                  className="w-3.5 h-3.5 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span>
                  {isAdding
                    ? isFr
                      ? "Fermer"
                      : "إغلاق"
                    : isFr
                    ? "Nouveau"
                    : "جديد"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10.5px] font-bold flex items-center gap-1 transition cursor-pointer"
                title={
                  isFr ? "Importer un fichier .tex" : "رفع ملف .tex مرجعي"
                }
              >
                <ImportIcon
                  className="w-3.5 h-3.5 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span className="font-mono">.tex</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  void handleExportJson();
                }}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
                title={isFr ? "Exporter JSON" : "تصدير الخزنة JSON"}
                aria-label={isFr ? "Exporter JSON" : "تصدير الخزنة JSON"}
              >
                <ExportIcon
                  className="w-3.5 h-3.5"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
              </button>
              <button
                type="button"
                onClick={() => jsonImportRef.current?.click()}
                className="px-1.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-mono font-bold transition cursor-pointer"
                title={isFr ? "Importer JSON" : "استيراد خزنة JSON"}
              >
                JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".tex,.txt,.md"
                onChange={handleUploadTex}
                className="hidden"
              />
              <input
                ref={jsonImportRef}
                type="file"
                accept=".json"
                onChange={handleImportJson}
                className="hidden"
              />
            </div>
          </div>

          {statusText && (
            <div
              role="status"
              className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-[11px] font-bold text-emerald-900"
            >
              {statusText}
            </div>
          )}

          {/* مؤشر النموذج المرجعي المحقون تلقائياً كـ Few-Shot */}
          {activeBestMatch ? (
            <div className="rounded-xl bg-teal-50/75 border border-teal-200 px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
              <div className="truncate">
                <span className="font-black text-teal-900">
                  {isFr ? "Référence active (Few-Shot) : " : "المرجع النشط (Few-Shot): "}
                </span>
                <span className="font-bold text-slate-800">
                  {activeBestMatch.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModel(activeBestMatch)}
                className="text-teal-700 hover:text-teal-950 shrink-0 cursor-pointer"
                title={isFr ? "Aperçu du modèle actif" : "معاينة النموذج النشط"}
                aria-label={isFr ? "Aperçu du modèle actif" : "معاينة النموذج النشط"}
              >
                <Eye
                  className="w-3.5 h-3.5"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
              </button>
            </div>
          ) : (
            <div className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
              {isFr
                ? "Ajoutez un modèle de référence (.tex ou texte structuré) pour guider automatiquement la génération."
                : "أضف نموذجاً مرجعياً (.tex أو نص منظم) لتقليد بنيته تلقائياً عند التوليد."}
            </div>
          )}

          {isAdding && (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  isFr
                    ? "Titre du modèle (ex : DS 1BAC SE structure Kouziber)"
                    : "عنوان النموذج المرجعي (مثال: فرض 1BAC SE بنية قزيبر)"
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
              <div className="grid grid-cols-3 gap-1.5">
                <select
                  value={docType}
                  onChange={(e) =>
                    setDocType(e.target.value as GoldenModelDocType)
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold"
                >
                  {(
                    Object.keys(
                      GOLDEN_MODEL_DOC_TYPE_LABELS_AR
                    ) as GoldenModelDocType[]
                  ).map((k) => (
                    <option key={k} value={k}>
                      {getDocTypeLabel(k)}
                    </option>
                  ))}
                </select>
                <select
                  value={trackCode}
                  onChange={(e) => setTrackCode(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold"
                >
                  <option value="ALL">
                    {isFr ? "Toutes filières" : "جميع المسالك"}
                  </option>
                  {Object.entries(CURRICULUM_DB).map(([code, tr]) => (
                    <option key={code} value={code}>
                      {code} — {(isFr ? tr.labelFr : tr.labelAr).slice(0, 18)}
                    </option>
                  ))}
                </select>
                <select
                  value={language}
                  onChange={(e) =>
                    setLanguage(e.target.value as GoldenModelLanguage)
                  }
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold"
                >
                  <option value="AR">{isFr ? "Arabe" : "العربية"}</option>
                  <option value="FR">FR</option>
                  <option value="BILINGUAL">
                    {isFr ? "Bilingue" : "مزدوجة"}
                  </option>
                </select>
              </div>
              <textarea
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={
                  isFr
                    ? "Collez ici le code LaTeX ou le texte structuré..."
                    : "الصق هنا كود LaTeX أو نص النموذج المرجعي..."
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-mono focus:outline-none focus:ring-2 focus:ring-teal-600"
                dir="auto"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1 font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isFavorite}
                      onChange={(e) => setIsFavorite(e.target.checked)}
                      className="accent-teal-700"
                    />
                    {isFr ? "Favori" : "مفضّل"}
                  </label>
                  <label className="flex items-center gap-1 font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isDefault}
                      onChange={(e) => setIsDefault(e.target.checked)}
                      className="accent-teal-700"
                    />
                    {isFr ? "Par défaut" : "مرجع افتراضي"}
                  </label>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void handleSave();
                  }}
                  className="px-3 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-black transition cursor-pointer"
                >
                  {isFr ? "Enregistrer" : "حفظ في الخزنة"}
                </button>
              </div>
            </div>
          )}

          {models.length > 0 && (
            <div className="max-h-[260px] overflow-y-auto studio-scroll space-y-1.5 pe-0.5">
              {models.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-2.5 flex items-center justify-between gap-2 text-[11px] ${
                    m.isDefault
                      ? "bg-teal-50/75 border-teal-300"
                      : "bg-slate-50/60 border-slate-200"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-slate-900 truncate flex items-center gap-1">
                      {m.isDefault && (
                        <Star
                          className="w-3 h-3 text-teal-700 fill-teal-600 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                      )}
                      <span className="truncate">{m.title}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1 text-[10px] font-bold text-slate-600 mt-0.5">
                      <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200">
                        {getDocTypeLabel(m.docType)}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono">
                        {m.trackCode}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono">
                        {m.language}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewModel(m)}
                      className="p-1 text-slate-500 hover:text-teal-700 cursor-pointer"
                      title={isFr ? "Aperçu" : "معاينة"}
                      aria-label={isFr ? "Aperçu" : "معاينة"}
                    >
                      <Eye
                        className="w-3.5 h-3.5"
                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await updateGoldenModelFlags(m.id, {
                          isFavorite: !m.isFavorite,
                        });
                        await refresh();
                      }}
                      className={`p-1 cursor-pointer ${
                        m.isFavorite ? "text-teal-700" : "text-slate-500"
                      }`}
                      title={isFr ? "Favori" : "نموذج مفضّل"}
                      aria-label={isFr ? "Favori" : "نموذج مفضّل"}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          m.isFavorite ? "fill-teal-600" : ""
                        }`}
                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await updateGoldenModelFlags(m.id, {
                          isDefault: !m.isDefault,
                        });
                        await refresh();
                        flash(
                          isFr
                            ? "Référence par défaut mise à jour."
                            : "تم تحديث المرجع الافتراضي."
                        );
                      }}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-black cursor-pointer border transition ${
                        m.isDefault
                          ? "bg-teal-700 text-white border-teal-800"
                          : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                      }`}
                      title={
                        isFr
                          ? "Définir par défaut"
                          : "تعيين كمرجع افتراضي"
                      }
                    >
                      {isFr ? "Défaut" : "افتراضي"}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteGoldenModel(m.id);
                        await refresh();
                      }}
                      className="p-1 text-slate-500 hover:text-rose-600 cursor-pointer"
                      title={isFr ? "Supprimer" : "حذف"}
                      aria-label={isFr ? "Supprimer" : "حذف"}
                    >
                      <DeleteIcon
                        className="w-3.5 h-3.5"
                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {previewModel && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={previewModel.title}
              className="print:hidden no-print fixed inset-0 z-[100] bg-slate-950/60 flex items-center justify-center p-4"
              onClick={() => setPreviewModel(null)}
            >
              <div
                className="bg-white rounded-2xl max-w-2xl w-full max-h-[82vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between">
                  <div>
                    <div className="text-sm font-black">
                      {previewModel.title}
                    </div>
                    <div className="text-[11px] text-slate-300">
                      {getDocTypeLabel(previewModel.docType)} ·{" "}
                      {previewModel.trackCode} · {previewModel.language} ·{" "}
                      {previewModel.format}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewModel(null)}
                    aria-label={isFr ? "Fermer" : "إغلاق"}
                    className="p-1 rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    <X
                      className="w-4 h-4"
                      strokeWidth={DESK_ICON_STROKE.CARD}
                    />
                  </button>
                </div>
                <pre
                  dir="auto"
                  className="p-4 text-[11px] font-mono overflow-auto studio-scroll bg-slate-50 text-slate-800 whitespace-pre-wrap flex-1"
                >
                  {previewModel.content}
                </pre>
              </div>
            </div>
          )}
        </div>
      );
    }
  );

GoldenModelsVaultPanel.displayName = "GoldenModelsVaultPanel";

export default GoldenModelsVaultPanel;
