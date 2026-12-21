import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  BookmarkCheck,
  Download,
  Eye,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { CURRICULUM_DB } from "../data/curriculum";
import {
  deleteGoldenModel,
  exportGoldenModelsToJson,
  GOLDEN_MODEL_DOC_TYPE_LABELS_AR,
  GoldenModelDocType,
  GoldenModelLanguage,
  GoldenModelRecord,
  importGoldenModelsFromJson,
  listGoldenModels,
  saveGoldenModel,
  selectBestGoldenModelSync,
  updateGoldenModelFlags,
} from "../services/goldenModelsService";

export interface GoldenModelsVaultPanelProps {
  activeDocType: GoldenModelDocType;
  activeTrackCode: string;
  activeLanguage: GoldenModelLanguage;
  onActiveModelChanged?: (model: GoldenModelRecord | null) => void;
}

export const GoldenModelsVaultPanel: React.FC<GoldenModelsVaultPanelProps> =
  React.memo(
    ({
      activeDocType,
      activeTrackCode,
      activeLanguage,
      onActiveModelChanged,
    }) => {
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

      const refresh = async () => {
        const list = await listGoldenModels();
        setModels(list);
      };

      useEffect(() => {
        refresh();
      }, []);

      useEffect(() => {
        setDocType(activeDocType);
        setTrackCode(activeTrackCode);
        setLanguage(activeLanguage);
      }, [activeDocType, activeTrackCode, activeLanguage]);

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

      const flash = (msg: string) => {
        setStatusText(msg);
        setTimeout(() => setStatusText(null), 2600);
      };

      const handleUploadTex = (e: React.ChangeEvent<HTMLInputElement>) => {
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
          flash(`تمت قراءة الملف «${file.name}» بنجاح.`);
        };
        reader.readAsText(file, "UTF-8");
        e.target.value = "";
      };

      const handleSave = async () => {
        if (!content.trim()) {
          flash("يرجى لصق نص النموذج أو رفع ملف .tex أولاً.");
          return;
        }
        await saveGoldenModel({
          title: title.trim() || `نموذج ${GOLDEN_MODEL_DOC_TYPE_LABELS_AR[docType]}`,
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
        flash("تم حفظ النموذج المرجعي في الخزنة المحلية.");
      };

      const handleExportJson = async () => {
        const json = await exportGoldenModelsToJson();
        const blob = new Blob([json], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `golden-models-vault-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        flash("تم تصدير خزنة النماذج المرجعية بصيغة JSON.");
      };

      const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            const res = await importGoldenModelsFromJson(String(reader.result || ""));
            await refresh();
            flash(`تم استيراد ${res.importedCount} نموذجاً مرجعياً (الإجمالي: ${res.totalCount}).`);
          } catch {
            flash("تعذر قراءة ملف JSON؛ تحقق من صيغته.");
          }
        };
        reader.readAsText(file, "UTF-8");
        e.target.value = "";
      };

      return (
        <div
          dir="rtl"
          className="bg-white rounded-2xl border border-amber-200 shadow-xs p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-2">
            <div className="flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm font-black text-slate-900">
                نماذجي المرجعية
              </h3>
              <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                {models.length}
              </span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsAdding((v) => !v)}
                className="px-2 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[10.5px] font-black flex items-center gap-1 cursor-pointer"
                title="إضافة نموذج مرجعي جديد"
              >
                <Plus className="w-3 h-3" />
                <span>{isAdding ? "إغلاق" : "جديد"}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
                title="رفع ملف .tex مرجعي"
              >
                <Upload className="w-3 h-3" />
                <span>.tex</span>
              </button>
              <button
                type="button"
                onClick={handleExportJson}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                title="تصدير الخزنة JSON"
              >
                <Download className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => jsonImportRef.current?.click()}
                className="px-1.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold cursor-pointer"
                title="استيراد خزنة JSON"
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
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-[11px] font-bold text-emerald-900">
              {statusText}
            </div>
          )}

          {/* مؤشر النموذج المرجعي المحقون تلقائياً كـ Few-Shot */}
          {activeBestMatch ? (
            <div className="rounded-xl bg-amber-50/80 border border-amber-300 px-3 py-2 flex items-center justify-between gap-2 text-[11px]">
              <div className="truncate">
                <span className="font-black text-amber-900">
                  المرجع النشط (Few-Shot):{" "}
                </span>
                <span className="font-bold text-slate-800">
                  {activeBestMatch.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewModel(activeBestMatch)}
                className="text-amber-800 hover:text-amber-950 shrink-0 cursor-pointer"
                title="معاينة النموذج النشط"
              >
                <Eye className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
              أضف نموذجاً مرجعياً (.tex أو نص منظم) لتقليد بنيته تلقائياً عند التوليد.
            </div>
          )}

          {isAdding && (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="عنوان النموذج المرجعي (مثال: فرض 1BAC SE بنية كوزيبر)"
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-bold"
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
                      {GOLDEN_MODEL_DOC_TYPE_LABELS_AR[k]}
                    </option>
                  ))}
                </select>
                <select
                  value={trackCode}
                  onChange={(e) => setTrackCode(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] font-bold"
                >
                  <option value="ALL">جميع المسالك</option>
                  {Object.entries(CURRICULUM_DB).map(([code, tr]) => (
                    <option key={code} value={code}>
                      {code} — {tr.labelAr.slice(0, 18)}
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
                  <option value="AR">العربية</option>
                  <option value="FR">FR</option>
                  <option value="BILINGUAL">مزدوجة</option>
                </select>
              </div>
              <textarea
                rows={4}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="الصق هنا كود LaTeX أو نص النموذج المرجعي..."
                className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-mono"
                dir="auto"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1 font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isFavorite}
                      onChange={(e) => setIsFavorite(e.target.checked)}
                      className="accent-amber-600"
                    />
                    مفضّل
                  </label>
                  <label className="flex items-center gap-1 font-bold text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isDefault}
                      onChange={(e) => setIsDefault(e.target.checked)}
                      className="accent-teal-700"
                    />
                    مرجع افتراضي
                  </label>
                </div>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-3 py-1 rounded-lg bg-teal-700 hover:bg-teal-800 text-white font-black cursor-pointer"
                >
                  حفظ في الخزنة
                </button>
              </div>
            </div>
          )}

          {models.length > 0 && (
            <div className="max-h-[210px] overflow-y-auto space-y-1.5">
              {models.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-xl border p-2 flex items-center justify-between gap-2 text-[11px] ${
                    m.isDefault
                      ? "bg-teal-50/70 border-teal-400"
                      : "bg-slate-50/60 border-slate-200"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-black text-slate-900 truncate">
                      {m.isDefault ? "★ " : ""}
                      {m.title}
                    </div>
                    <div className="flex flex-wrap items-center gap-1 text-[9.5px] font-bold text-slate-600 mt-0.5">
                      <span className="px-1.5 rounded bg-white border border-slate-200">
                        {GOLDEN_MODEL_DOC_TYPE_LABELS_AR[m.docType]}
                      </span>
                      <span className="px-1.5 rounded bg-white border border-slate-200">
                        {m.trackCode}
                      </span>
                      <span className="px-1.5 rounded bg-white border border-slate-200">
                        {m.language}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewModel(m)}
                      className="p-1 text-slate-500 hover:text-indigo-700 cursor-pointer"
                      title="معاينة"
                    >
                      <Eye className="w-3.5 h-3.5" />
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
                        m.isFavorite ? "text-amber-500" : "text-slate-400"
                      }`}
                      title="نموذج مفضّل"
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          m.isFavorite ? "fill-amber-400" : ""
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await updateGoldenModelFlags(m.id, {
                          isDefault: !m.isDefault,
                        });
                        await refresh();
                        flash("تم تحديث المرجع الافتراضي.");
                      }}
                      className={`px-1.5 py-0.5 rounded text-[9.5px] font-black cursor-pointer border ${
                        m.isDefault
                          ? "bg-teal-700 text-white border-teal-800"
                          : "bg-white text-slate-700 border-slate-300"
                      }`}
                      title="تعيين كمرجع افتراضي"
                    >
                      افتراضي
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await deleteGoldenModel(m.id);
                        await refresh();
                      }}
                      className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      title="حذف"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {previewModel && (
            <div className="fixed inset-0 z-[100] bg-slate-950/60 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[82vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
                <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between">
                  <div>
                    <div className="text-sm font-black">{previewModel.title}</div>
                    <div className="text-[11px] text-slate-300">
                      {GOLDEN_MODEL_DOC_TYPE_LABELS_AR[previewModel.docType]} ·{" "}
                      {previewModel.trackCode} · {previewModel.language} ·{" "}
                      {previewModel.format}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewModel(null)}
                    className="p-1 rounded-lg hover:bg-slate-800 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <pre
                  dir="auto"
                  className="p-4 text-[11px] font-mono overflow-auto bg-slate-50 text-slate-800 whitespace-pre-wrap flex-1"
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
