import React from "react";
import { CheckCircle2, AlertTriangle, Printer, GraduationCap, Users } from "lucide-react";
import type { Note14208ComplianceReport } from "../utils/note14208DsCompliance";

/**
 * شريط حالة الوثيقة الثابت أسفل الشاشة: المطابقة 142-08، توزيع N1/N2/N3 الفعلي، مجموع النقط،
 * وزرا الطباعة «نسخة التلميذ» (بدون تصحيح) و«نسخة الأستاذ» (مع عناصر الإجابة).
 */
export const DocumentStatusBar: React.FC<{
  docLabelAr: string;
  compliance: Note14208ComplianceReport | null;
  levelPoints: { n1: number; n2: number; n3: number };
  totalPoints: number;
  onPrintStudent: () => void;
  onPrintTeacher: () => void;
  onShowCompliance?: () => void;
}> = React.memo(({ docLabelAr, compliance, levelPoints, totalPoints, onPrintStudent, onPrintTeacher, onShowCompliance }) => {
  const sum = levelPoints.n1 + levelPoints.n2 + levelPoints.n3;
  const pct = (x: number) => (sum > 0 ? Math.round((x * 100) / sum) : 0);
  const n1 = pct(levelPoints.n1);
  const n2 = pct(levelPoints.n2);
  const n3 = sum > 0 ? 100 - n1 - n2 : 0;
  const totalOk = Math.abs(totalPoints - 20) < 0.01;
  const compOk = compliance ? compliance.passCount === compliance.items.length : true;

  return (
    <div
      className="no-print sticky bottom-0 z-30 -mx-1 mt-3 rounded-t-2xl border border-slate-200/95 bg-white/95 backdrop-blur-md shadow-[0_-4px_16px_rgba(15,23,42,0.06)] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-slate-900"
      dir="rtl"
      data-testid="document-status-bar"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-bold hidden sm:inline text-slate-900">{docLabelAr}</span>
        {compliance?.applicable && (
          <button
            type="button"
            onClick={onShowCompliance}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold cursor-pointer border transition ${
              compOk
                ? "bg-teal-50/90 border-teal-200 text-teal-900 hover:bg-teal-100/80"
                : "bg-amber-50 border-amber-200 text-amber-950 hover:bg-amber-100/80"
            }`}
            title="تفاصيل المطابقة للمذكرة 142-08"
          >
            {compOk ? <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" /> : <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />}
            <span className="hidden sm:inline">المطابقة </span>
            <span className="font-mono tabular-nums">142-08: {compliance.passCount}/{compliance.items.length}</span>
          </button>
        )}
        {sum > 0 && (
          <span className="hidden md:inline px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-mono tabular-nums font-semibold text-[12px]" title="توزيع النقط الفعلي على المستويات">
            N1 {n1}% · N2 {n2}% · N3 {n3}%
          </span>
        )}
        {totalPoints > 0 && (
          <span
            className={`hidden sm:inline px-2.5 py-1 rounded-lg font-mono tabular-nums font-bold text-[12px] ${
              totalOk ? "bg-slate-100 text-slate-800" : "bg-rose-50 text-rose-900 border border-rose-200"
            }`}
          >
            {Number(totalPoints.toFixed(2))}/20
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <Printer className="w-4 h-4 text-slate-400 hidden sm:block" />
        <button
          type="button"
          onClick={onPrintStudent}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold transition cursor-pointer"
          data-testid="print-student"
        >
          <Users className="w-3.5 h-3.5" />
          <span className="sm:hidden">التلميذ</span>
          <span className="hidden sm:inline">نسخة التلميذ</span>
        </button>
        <button
          type="button"
          onClick={onPrintTeacher}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold transition cursor-pointer"
          data-testid="print-teacher"
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span className="sm:hidden">الأستاذ</span>
          <span className="hidden sm:inline">نسخة الأستاذ مع التصحيح</span>
        </button>
      </div>
    </div>
  );
});
