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
}> = ({ docLabelAr, compliance, levelPoints, totalPoints, onPrintStudent, onPrintTeacher, onShowCompliance }) => {
  const sum = levelPoints.n1 + levelPoints.n2 + levelPoints.n3;
  const pct = (x: number) => (sum > 0 ? Math.round((x * 100) / sum) : 0);
  const n1 = pct(levelPoints.n1);
  const n2 = pct(levelPoints.n2);
  const n3 = sum > 0 ? 100 - n1 - n2 : 0;
  const totalOk = Math.abs(totalPoints - 20) < 0.01;
  const compOk = compliance ? compliance.passCount === compliance.items.length : true;

  return (
    <div
      className="no-print sticky bottom-0 z-30 -mx-1 mt-3 rounded-t-2xl border border-slate-300 bg-white/95 backdrop-blur-md shadow-[0_-6px_18px_rgba(15,23,42,0.08)] px-2 sm:px-3 py-1.5 sm:py-2 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 text-[13px] text-slate-900"
      dir="rtl"
      data-testid="document-status-bar"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-black hidden sm:inline">{docLabelAr}</span>
        {compliance?.applicable && (
          <button
            type="button"
            onClick={onShowCompliance}
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg font-bold cursor-pointer border ${
              compOk ? "bg-emerald-50 border-emerald-300 text-emerald-900" : "bg-amber-50 border-amber-300 text-amber-950"
            }`}
            title="تفاصيل المطابقة للمذكرة 142-08"
          >
            {compOk ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
            <span className="hidden sm:inline">المطابقة </span>142-08: {compliance.passCount}/{compliance.items.length}
          </button>
        )}
        {sum > 0 && (
          <span className="hidden md:inline px-2 py-1 rounded-lg bg-slate-100 font-bold" title="توزيع النقط الفعلي على المستويات">
            N1 {n1}% · N2 {n2}% · N3 {n3}%
          </span>
        )}
        {totalPoints > 0 && (
          <span className={`hidden sm:inline px-2 py-1 rounded-lg font-bold ${totalOk ? "bg-slate-100" : "bg-rose-50 text-rose-900 border border-rose-300"}`}>
            المجموع {Number(totalPoints.toFixed(2))}/20
          </span>
        )}
      </div>
      <div className="flex items-center gap-1.5">
        <Printer className="w-4 h-4 text-slate-500 hidden sm:block" />
        <button
          type="button"
          onClick={onPrintStudent}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black cursor-pointer"
          data-testid="print-student"
        >
          <Users className="w-4 h-4" />
          <span className="sm:hidden">التلميذ</span>
          <span className="hidden sm:inline">نسخة التلميذ</span>
        </button>
        <button
          type="button"
          onClick={onPrintTeacher}
          className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-black cursor-pointer"
          data-testid="print-teacher"
        >
          <GraduationCap className="w-4 h-4" />
          <span className="sm:hidden">الأستاذ</span>
          <span className="hidden sm:inline">نسخة الأستاذ مع التصحيح</span>
        </button>
      </div>
    </div>
  );
};
