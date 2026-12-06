import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, ShieldCheck, XCircle } from "lucide-react";
import type { Note14208ComplianceReport } from "../utils/note14208DsCompliance";

/** بطاقة مطابقة الفرض المحروس للمذكرة 142-08، تظهر فوق المعاينة ولا تُطبع. */
export const Note14208ComplianceCard: React.FC<{ report: Note14208ComplianceReport; defaultOpen?: boolean }> = ({
  report,
  defaultOpen,
}) => {
  const hasIssue = report.items.some((i) => i.status !== "PASS");
  const [open, setOpen] = useState<boolean>(defaultOpen ?? hasIssue);
  if (!report.applicable) return null;
  const failCount = report.items.filter((i) => i.status === "FAIL").length;
  const tone =
    failCount > 0
      ? "border-rose-300 bg-rose-50/80"
      : hasIssue
      ? "border-amber-300 bg-amber-50/80"
      : "border-emerald-300 bg-emerald-50/80";

  return (
    <div className={`print:hidden mb-3 rounded-xl border ${tone} text-slate-900`} dir="rtl">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 text-xs font-black cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-indigo-700 shrink-0" />
          مطابقة الفرض للمذكرة 142-08: {report.passCount}/{report.items.length}
          {report.schedule && (
            <span className="font-bold text-slate-600">
              · الإنجاز أسبوع {report.schedule.dsWeek} · التصحيح أسبوع {report.schedule.dsCorrected} · الفرض المنزلي أسبوع{" "}
              {report.schedule.dmGiven}
            </span>
          )}
        </span>
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {open && (
        <ul className="px-3 pb-3 space-y-1.5">
          {report.items.map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-[11.5px] leading-relaxed">
              {item.status === "PASS" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : item.status === "WARN" ? (
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              )}
              <span>
                <b>{item.titleAr}:</b> {item.detailAr}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
