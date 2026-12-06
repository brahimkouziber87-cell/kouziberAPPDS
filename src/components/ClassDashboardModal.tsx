import React, { useEffect, useMemo, useState } from "react";
import { BookOpenCheck, CalendarDays, ClipboardList, FilePlus2, LayoutGrid, ListOrdered, Star, X } from "lucide-react";
import type { TrackData } from "../data/curriculum";
import { buildOfficial14208PlanningSchedule, type Planning14208Slot } from "../utils/teacherSpaceOuzrourEngine";
import { buildClassAgenda, loadSchoolCalendar, saveSchoolCalendar, type SchoolCalendarConfig } from "../utils/schoolCalendar";
import type { TeacherSpaceTabId } from "./TeacherSpaceHubModal";

/** صيغة عدد الأسابيع بالعربية */
const weeksAr = (n: number) =>
  n === 1 ? "أسبوع واحد" : n === 2 ? "أسبوعين" : n >= 3 && n <= 10 ? `${n} أسابيع` : `${n} أسبوعاً`;

/**
 * «لوحة القسم»: صفحة البداية. تعرض الأسبوع الحالي من الدورة، والفروض الجارية والقادمة حسب ملاحق المذكرة 142-08،
 * مع اختصارات الإنتاج (فرض، سلسلة، ملخص، توزيع).
 */
export const ClassDashboardModal: React.FC<{
  tracks: TrackData[];
  currentTrack: TrackData;
  profName: string;
  showAtStart: boolean;
  onToggleShowAtStart: (v: boolean) => void;
  onSelectTrack: (code: string) => void;
  onPrepareSlot: (slot: Planning14208Slot) => void;
  onNewExam: () => void;
  onOpenTeacherSpace: (tab: TeacherSpaceTabId) => void;
  onOpenSeries: () => void;
  onClose: () => void;
}> = ({
  tracks,
  currentTrack,
  profName,
  showAtStart,
  onToggleShowAtStart,
  onSelectTrack,
  onPrepareSlot,
  onNewExam,
  onOpenTeacherSpace,
  onOpenSeries,
  onClose,
}) => {
  const [calendar, setCalendar] = useState<SchoolCalendarConfig>(() => loadSchoolCalendar());
  const [editCalendar, setEditCalendar] = useState(false);
  const slots = useMemo(() => buildOfficial14208PlanningSchedule(currentTrack), [currentTrack]);
  const agenda = useMemo(() => buildClassAgenda(slots, new Date(), calendar), [slots, calendar]);
  const semesterSlots = slots.filter((s) => s.semester === agenda.semester);

  const updateCalendar = (patch: Partial<SchoolCalendarConfig>) => {
    const next = { ...calendar, ...patch };
    setCalendar(next);
    saveSchoolCalendar(next);
  };

  // إغلاق اللوحة بمفتاح Escape مثل باقي النوافذ
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const slotLabel = (s: Planning14208Slot) => (s.kind === "DS" ? `الفرض المحروس ${s.number}` : `الفرض المنزلي ${s.number}`);
  const status = (s: Planning14208Slot) =>
    s.weekCorrected < agenda.week ? "done" : s.weekStart <= agenda.week ? "now" : "later";

  return (
    <div className="fixed inset-0 z-[75] bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-3 no-print" dir="rtl" onClick={onClose}>
      <div
        className="bg-slate-50 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto text-slate-900"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="لوحة القسم"
        data-testid="class-dashboard"
      >
        <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-black">لوحة القسم</h2>
            <div className="text-sm text-slate-600">{profName}</div>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={currentTrack.code}
              onChange={(e) => onSelectTrack(e.target.value)}
              className="h-9 px-3 rounded-xl border border-slate-300 bg-white text-sm font-bold cursor-pointer max-w-[60vw]"
              aria-label="القسم"
            >
              {tracks.map((t) => (
                <option key={t.code} value={t.code}>
                  {t.labelAr}
                </option>
              ))}
            </select>
            <button type="button" onClick={onClose} className="p-2 rounded-lg hover:bg-slate-100 cursor-pointer" aria-label="إغلاق">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 space-y-4 text-sm">
          {/* الأسبوع الحالي والفرض القادم */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-black">
                  <CalendarDays className="w-5 h-5 text-teal-700" />
                  {agenda.semester === "S1" ? "الدورة الأولى" : "الدورة الثانية"} · الأسبوع {agenda.week}
                </div>
                <button type="button" onClick={() => setEditCalendar((v) => !v)} className="text-teal-800 font-bold hover:underline cursor-pointer">
                  ضبط التواريخ
                </button>
              </div>
              {editCalendar && (
                <div className="grid grid-cols-2 gap-2">
                  <label className="space-y-1">
                    <span className="block text-slate-600">بداية الدورة الأولى</span>
                    <input
                      type="date"
                      value={calendar.s1StartIso}
                      onChange={(e) => updateCalendar({ s1StartIso: e.target.value })}
                      className="w-full h-9 px-2 rounded-lg border border-slate-300"
                    />
                  </label>
                  <label className="space-y-1">
                    <span className="block text-slate-600">بداية الدورة الثانية</span>
                    <input
                      type="date"
                      value={calendar.s2StartIso}
                      onChange={(e) => updateCalendar({ s2StartIso: e.target.value })}
                      className="w-full h-9 px-2 rounded-lg border border-slate-300"
                    />
                  </label>
                </div>
              )}
              {agenda.current.length > 0 ? (
                <div className="space-y-1.5">
                  <div className="text-slate-600">جارٍ هذا الأسبوع:</div>
                  {agenda.current.map((s) => (
                    <div key={s.id} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-amber-50 border border-amber-200">
                      <span className="font-bold">
                        {slotLabel(s)} (أسبوع {s.weekStart} ← تصحيح {s.weekCorrected})
                      </span>
                      <button type="button" onClick={() => onPrepareSlot(s)} className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold cursor-pointer">
                        فتح
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-slate-600">لا فرض جارٍ هذا الأسبوع.</div>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-teal-900 text-white space-y-2">
              <div className="font-black text-teal-100">الفرض القادم</div>
              {agenda.next ? (
                <>
                  <div className="text-lg font-black">{slotLabel(agenda.next)}</div>
                  <div className="text-teal-100">
                    {agenda.next.semester === agenda.semester
                      ? `الأسبوع ${agenda.next.weekStart}${agenda.weeksUntilNext !== undefined ? ` (بعد ${weeksAr(agenda.weeksUntilNext)})` : ""}`
                      : `الدورة الثانية، الأسبوع ${agenda.next.weekStart}`}{" "}
                    · {agenda.next.durationAr}
                  </div>
                  <div className="text-teal-50">
                    {agenda.next.componentsAr.map((c) => `${c.labelAr} ${c.weightPercent}%`).join(" · ")}
                  </div>
                  <button
                    type="button"
                    onClick={() => onPrepareSlot(agenda.next!)}
                    className="mt-1 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black cursor-pointer"
                    data-testid="prepare-next-slot"
                  >
                    إعداد هذا الفرض الآن
                  </button>
                </>
              ) : (
                <div className="text-teal-100">انتهت فروض السنة حسب الرزنامة.</div>
              )}
            </div>
          </div>

          {/* اختصارات الإنتاج */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
            {[
              { icon: FilePlus2, label: "فرض جديد", sub: "3 خطوات من الملحق", onClick: onNewExam },
              { icon: Star, label: "سلسلة متدرجة", sub: "★ ← ★★★★", onClick: onOpenSeries },
              { icon: BookOpenCheck, label: "ملخص الدرس", sub: "كامل · مختصر · أساسي", onClick: () => onOpenTeacherSpace("ADAPTIVE_COURSE_N123") },
              { icon: ListOrdered, label: "بنك التمارين", sub: "تمارين مصححة بالنجوم", onClick: () => onOpenTeacherSpace("EXERCISES_BANK_442") },
              { icon: ClipboardList, label: "رزنامة الفروض", sub: "منزلي ← محروس، للطباعة", onClick: () => onOpenTeacherSpace("PLANNING_142_08") },
              { icon: LayoutGrid, label: "فصول المسلك", sub: "مصفوفة الدروس والجذاذات", onClick: () => onOpenTeacherSpace("CHAPTERS_MATRIX") },
            ].map((a) => (
              <button
                key={a.label}
                type="button"
                onClick={a.onClick}
                className="p-3 rounded-2xl bg-white border border-slate-200 hover:border-teal-500 hover:bg-teal-50/40 text-right cursor-pointer transition"
              >
                <a.icon className="w-5 h-5 text-teal-700 mb-1" />
                <div className="font-black">{a.label}</div>
                <div className="text-slate-500">{a.sub}</div>
              </button>
            ))}
          </div>

          {/* فروض الدورة */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200">
            <div className="font-black mb-2">فروض {agenda.semester === "S1" ? "الدورة الأولى" : "الدورة الثانية"}</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {semesterSlots.map((s) => {
                const st = status(s);
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onPrepareSlot(s)}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-right cursor-pointer ${
                      st === "now" ? "border-amber-300 bg-amber-50" : st === "done" ? "border-slate-200 bg-slate-50 text-slate-500" : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span className="font-bold">{slotLabel(s)}</span>
                    <span>
                      أسبوع {s.weekStart} · {st === "done" ? "أُنجز" : st === "now" ? "جارٍ" : "قادم"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
            <input type="checkbox" checked={showAtStart} onChange={(e) => onToggleShowAtStart(e.target.checked)} />
            فتح لوحة القسم عند بدء التطبيق
          </label>
        </div>
      </div>
    </div>
  );
};
