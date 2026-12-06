import React, { useRef, useState } from "react";
import { ArrowLeftRight, Download, Upload, Users, X } from "lucide-react";
import {
  buildExamMarksPayload,
  detectManagementBridgeMessage,
  downloadJsonFile,
  examMarksFileName,
  ExamMarksSource,
  loadStoredClassRoster,
  ManagementClassRoster,
  ManagementExamKey,
  ManagementSemester,
  matchRosterStudent,
  normalizeExamKey,
  normalizeManagementSemester,
  saveStoredClassRoster,
} from "../utils/managementBridgeContract";

export interface ManagementBridgeMark {
  massar?: string;
  name: string;
  /** النقطة على 20 أو null للغائب */
  mark: number | null;
}

export interface ManagementBridgePanelProps {
  source: ExamMarksSource;
  /** النقط الجاهزة للتصدير (على 20) */
  marks: ManagementBridgeMark[];
  defaultSemester?: string;
  defaultExamKey?: string;
  examTitle?: string;
  onRosterChange?: (roster: ManagementClassRoster | null) => void;
  onNotify?: (type: "success" | "error" | "info", msg: string) => void;
  isFr?: boolean;
}

/**
 * لوحة الربط مع تطبيق التدبير، مشتركة بين ماسح QCM وتصحيح OCR ودفتر النقط:
 * استيراد لائحة القسم (.json) ← ثم تصدير نقط الفرض (.json) نحو تطبيق التدبير.
 * تعمل الأدوات بدون لائحة مستوردة أيضاً (المطابقة تتم حينها بالاسم في تطبيق التدبير).
 */
export const ManagementBridgePanel: React.FC<ManagementBridgePanelProps> = ({
  source,
  marks,
  defaultSemester,
  defaultExamKey,
  examTitle,
  onRosterChange,
  onNotify,
  isFr = false,
}) => {
  const [roster, setRoster] = useState<ManagementClassRoster | null>(() => loadStoredClassRoster());
  const [className, setClassName] = useState<string>(() => loadStoredClassRoster()?.className || "");
  const [semester, setSemester] = useState<ManagementSemester>(() =>
    normalizeManagementSemester(defaultSemester || loadStoredClassRoster()?.semester || "s1")
  );
  const [examKey, setExamKey] = useState<ManagementExamKey>(() => normalizeExamKey(defaultExamKey || "f1"));
  const fileRef = useRef<HTMLInputElement>(null);
  const t = (ar: string, fr: string) => (isFr ? fr : ar);

  const applyRoster = (next: ManagementClassRoster | null) => {
    setRoster(next);
    saveStoredClassRoster(next);
    onRosterChange?.(next);
  };

  const handleRosterFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const msg = detectManagementBridgeMessage(String(reader.result || ""));
      if (msg.kind !== "class_roster" || msg.data.students.length === 0) {
        onNotify?.(
          "error",
          t(
            "الملف ليس لائحة قسم مصدرة من تطبيق التدبير (kind: class_roster).",
            "Ce fichier n'est pas une liste de classe exportée par l'application de gestion."
          )
        );
        return;
      }
      applyRoster(msg.data);
      if (msg.data.className) setClassName(msg.data.className);
      if (msg.data.semester) setSemester(msg.data.semester);
      onNotify?.(
        "success",
        t(
          `تم استيراد لائحة القسم ${msg.data.className} (${msg.data.students.length} تلميذاً).`,
          `Liste de ${msg.data.className} importée (${msg.data.students.length} élèves).`
        )
      );
    };
    reader.readAsText(file, "utf-8");
  };

  const exportableMarks = marks.filter((m) => m.name || m.massar);
  const matchedCount = roster
    ? exportableMarks.filter((m) => matchRosterStudent(roster.students, m)).length
    : 0;

  const handleExport = () => {
    if (!className.trim()) {
      onNotify?.("error", t("أدخل اسم القسم كما هو في تطبيق التدبير.", "Saisissez le nom de la classe."));
      return;
    }
    if (exportableMarks.length === 0) {
      onNotify?.("error", t("لا توجد نقط لتصديرها بعد.", "Aucune note à exporter."));
      return;
    }
    const payload = buildExamMarksPayload({
      source,
      className,
      semester,
      examKey,
      examTitle,
      marks: exportableMarks,
      roster: roster?.students,
    });
    downloadJsonFile(examMarksFileName(payload), payload);
    onNotify?.(
      "success",
      t(
        `تم تصدير نقط ${payload.students.length} تلميذاً (${className} · ${semester.toUpperCase()} · الفرض ${examKey.slice(1)}). استوردها في تطبيق التدبير من «جسر تطبيق الوثائق».`,
        `${payload.students.length} notes exportées. Importez le fichier dans l'application de gestion.`
      )
    );
  };

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-2.5 text-slate-900" dir={isFr ? "ltr" : "rtl"}>
      <div className="flex items-center gap-2 text-xs font-black text-indigo-950">
        <ArrowLeftRight className="w-4 h-4 text-indigo-700 shrink-0" />
        <span>{t("الربط مع تطبيق التدبير", "Liaison avec l'application de gestion")}</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input ref={fileRef} type="file" accept=".json,application/json" className="hidden" onChange={handleRosterFile} />
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="px-2.5 py-1.5 rounded-lg bg-white border border-indigo-300 hover:bg-indigo-100 text-[11px] font-black flex items-center gap-1.5 cursor-pointer"
        >
          <Upload className="w-3.5 h-3.5 text-indigo-700" />
          <span>{t("استيراد لائحة القسم (.json)", "Importer la liste (.json)")}</span>
        </button>
        {roster ? (
          <span className="px-2 py-1 rounded-lg bg-white border border-slate-200 text-[11px] font-bold flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-emerald-700" />
            {roster.className} · {roster.students.length} {t("تلميذاً", "élèves")}
            <button
              type="button"
              title={t("إزالة اللائحة", "Retirer la liste")}
              onClick={() => applyRoster(null)}
              className="text-slate-400 hover:text-rose-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ) : (
          <span className="text-[11px] text-slate-500">
            {t("بدون لائحة: تتم مطابقة التلاميذ بالاسم في تطبيق التدبير.", "Sans liste : correspondance par nom.")}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-end gap-2">
        <label className="flex flex-col gap-0.5 text-[10.5px] font-bold text-slate-600">
          {t("القسم", "Classe")}
          <input
            value={className}
            onChange={(e) => setClassName(e.target.value)}
            placeholder={t("كما في تطبيق التدبير", "Comme dans l'app de gestion")}
            className="w-40 px-2 py-1 rounded-md border border-slate-300 text-xs font-bold bg-white"
          />
        </label>
        <label className="flex flex-col gap-0.5 text-[10.5px] font-bold text-slate-600">
          {t("الأسدس", "Semestre")}
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value as ManagementSemester)}
            className="px-2 py-1 rounded-md border border-slate-300 text-xs font-bold bg-white"
          >
            <option value="s1">{t("الأول", "S1")}</option>
            <option value="s2">{t("الثاني", "S2")}</option>
          </select>
        </label>
        <label className="flex flex-col gap-0.5 text-[10.5px] font-bold text-slate-600">
          {t("الفرض", "Devoir")}
          <select
            value={examKey}
            onChange={(e) => setExamKey(e.target.value as ManagementExamKey)}
            className="px-2 py-1 rounded-md border border-slate-300 text-xs font-bold bg-white"
          >
            {(["f1", "f2", "f3", "f4"] as const).map((k) => (
              <option key={k} value={k}>
                {t(`الفرض ${k.slice(1)}`, `DS ${k.slice(1)}`)}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={handleExport}
          className="px-3 py-1.5 rounded-lg bg-indigo-700 hover:bg-indigo-600 text-white text-[11px] font-black flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>
            {t("تصدير النقط لتطبيق التدبير", "Exporter les notes")} ({exportableMarks.length})
          </span>
        </button>
        {roster && exportableMarks.length > 0 && (
          <span className={`text-[10.5px] font-bold ${matchedCount === exportableMarks.length ? "text-emerald-700" : "text-amber-700"}`}>
            {t("مطابَق مع اللائحة:", "Appariés :")} {matchedCount}/{exportableMarks.length}
          </span>
        )}
      </div>
    </div>
  );
};
