import React, { useMemo, useState } from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight, FilePlus2, X } from "lucide-react";
import type { DocLanguage, ExamModel, SemesterType, TrackData } from "../data/curriculum";
import { getNote14208Annex, normalizedComponentWeights } from "../data/note14208Annexes";

export interface NewExamWizardResult {
  trackCode: string;
  semester: SemesterType;
  dsKey: string;
  kind: "DS" | "DM";
  examModel: ExamModel;
  docLang: DocLanguage;
}

/**
 * معالج «فرض جديد» في 3 خطوات: القسم ← الفرض (من ملاحق المذكرة 142-08) ← الخيارات.
 * المكونات ونسب أهميتها وأسابيع الإنجاز والتصحيح تُقرأ من جدول الشعبة.
 */
export const NewExamWizardModal: React.FC<{
  tracks: TrackData[];
  initialTrackCode: string;
  initialSemester: SemesterType;
  initialLang: DocLanguage;
  onApply: (r: NewExamWizardResult) => void;
  onClose: () => void;
}> = ({ tracks, initialTrackCode, initialSemester, initialLang, onApply, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [trackCode, setTrackCode] = useState(
    tracks.some((t) => t.code === initialTrackCode) ? initialTrackCode : tracks[0]?.code || "2BAC_PC"
  );
  const [semester, setSemester] = useState<SemesterType>(initialSemester);
  const [dsKey, setDsKey] = useState("DS1");
  const [kind, setKind] = useState<"DS" | "DM">("DS");
  const [examModel, setExamModel] = useState<ExamModel>("A");
  const [docLang, setDocLang] = useState<DocLanguage>(initialLang);

  const track = tracks.find((t) => t.code === trackCode) || tracks[0];
  const annex = getNote14208Annex(trackCode);
  const dsKeys = useMemo(() => Object.keys(track?.semesters[semester] || {}), [track, semester]);
  const cycles = useMemo(() => {
    const map = new Map<string, TrackData[]>();
    tracks.forEach((t) => map.set(t.cycleAr, [...(map.get(t.cycleAr) || []), t]));
    return [...map.entries()];
  }, [tracks]);

  const stepTitle = ["القسم", "الفرض", "الخيارات"];

  return (
    <div className="fixed inset-0 z-[80] bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 no-print" dir="rtl" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto text-slate-900"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="إعداد فرض جديد"
        data-testid="new-exam-wizard"
      >
        <div className="sticky top-0 bg-white border-b border-slate-200 px-5 py-3 flex items-center justify-between gap-3 z-10">
          <div className="flex items-center gap-2">
            <FilePlus2 className="w-5 h-5 text-teal-700" />
            <h2 className="text-base font-black">فرض جديد في 3 خطوات</h2>
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            {stepTitle.map((t, i) => (
              <span
                key={t}
                className={`px-2.5 py-1 rounded-lg font-bold ${
                  step === i + 1 ? "bg-teal-700 text-white" : step > i + 1 ? "bg-teal-50 text-teal-800" : "bg-slate-100 text-slate-500"
                }`}
              >
                {i + 1}. {t}
              </span>
            ))}
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer" aria-label="إغلاق">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm">
          {step === 1 && (
            <div className="space-y-3">
              <p className="text-slate-600">اختر مستوى القسم ومسلكه.</p>
              {cycles.map(([cycle, list]) => (
                <div key={cycle}>
                  <div className="font-black text-slate-700 mb-1.5">{cycle}</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {list.map((t) => (
                      <button
                        key={t.code}
                        type="button"
                        onClick={() => {
                          setTrackCode(t.code);
                          setDsKey("DS1");
                          setStep(2);
                        }}
                        className={`text-right px-3 py-2.5 rounded-xl border cursor-pointer transition ${
                          t.code === trackCode ? "border-teal-600 bg-teal-50 font-black" : "border-slate-200 hover:border-teal-400 hover:bg-slate-50"
                        }`}
                      >
                        {t.labelAr}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 2 && track && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-black">{track.labelAr}</div>
                <div className="inline-flex bg-slate-100 p-1 rounded-xl">
                  {(["S1", "S2"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSemester(s);
                        setDsKey("DS1");
                      }}
                      className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${semester === s ? "bg-white shadow-2xs text-slate-950" : "text-slate-600"}`}
                    >
                      {s === "S1" ? "الدورة الأولى" : "الدورة الثانية"}
                    </button>
                  ))}
                </div>
              </div>
              {annex && <div className="text-slate-600">مدة الفرض حسب المذكرة 142-08: {annex.durationHours === 2 ? "ساعتان" : "ساعة واحدة"}.</div>}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {dsKeys.map((key, i) => {
                  const spec = annex?.[semester]?.[i];
                  const weights = spec ? normalizedComponentWeights(spec) : [];
                  const lessons = track.semesters[semester][key] || [];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setDsKey(key)}
                      className={`text-right p-3 rounded-xl border cursor-pointer transition space-y-1.5 ${
                        dsKey === key ? "border-teal-600 bg-teal-50 ring-2 ring-teal-200" : "border-slate-200 hover:border-teal-400"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black">الفرض المحروس {i + 1}</span>
                        {dsKey === key && <Check className="w-4 h-4 text-teal-700" />}
                      </div>
                      {spec ? (
                        <>
                          <div className="flex items-center gap-1 text-slate-600">
                            <CalendarDays className="w-4 h-4 shrink-0" />
                            منزلي: أسبوع {spec.dm.given} · محروس: أسبوع {spec.ds.week} · تصحيح: أسبوع {spec.ds.corrected}
                          </div>
                          <ul className="space-y-0.5">
                            {spec.components.map((c, ci) => (
                              <li key={ci} className="flex justify-between gap-2">
                                <span>{c.ar}</span>
                                <b>{weights[ci]}%</b>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <ul className="space-y-0.5">
                          {lessons.map((l) => (
                            <li key={l.lessonFr} className="flex justify-between gap-2">
                              <span>{l.lessonAr}</span>
                              <b>{l.weight}%</b>
                            </li>
                          ))}
                        </ul>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <div className="font-black mb-1.5">نوع الوثيقة</div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["DS", "الفرض المحروس"],
                      ["DM", "الفرض المنزلي الذي يسبقه"],
                    ] as const
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setKind(k)}
                      className={`px-3 py-2 rounded-xl border font-bold cursor-pointer ${kind === k ? "border-teal-600 bg-teal-50" : "border-slate-200"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-black mb-1.5">النموذج</div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["A", "النموذج A"],
                      ["B", "النموذج B"],
                      ["BOTH", "النموذجان A وB (للتفويج)"],
                    ] as const
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setExamModel(k)}
                      className={`px-3 py-2 rounded-xl border font-bold cursor-pointer ${examModel === k ? "border-teal-600 bg-teal-50" : "border-slate-200"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-black mb-1.5">لغة الوثيقة</div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ["AR", "العربية"],
                      ["FR", "الفرنسية"],
                      ["BILINGUAL", "مزدوجة"],
                    ] as const
                  ).map(([k, label]) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setDocLang(k)}
                      className={`px-3 py-2 rounded-xl border font-bold cursor-pointer ${docLang === k ? "border-teal-600 bg-teal-50" : "border-slate-200"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                {track?.labelAr} · {semester === "S1" ? "الدورة الأولى" : "الدورة الثانية"} ·{" "}
                {kind === "DS" ? "الفرض المحروس" : "الفرض المنزلي"} {dsKey.replace(/\D/g, "")}. الدروس ونسب أهميتها ونسب N1/N2/N3
                تُضبط تلقائياً حسب المذكرة، ويمكنك تعديلها بعد ذلك من اللوحة الجانبية.
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-5 py-3 flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2) : s))}
            className="px-3 py-2 rounded-xl border border-slate-300 font-bold text-sm flex items-center gap-1 cursor-pointer disabled:opacity-40 disabled:cursor-default"
          >
            <ChevronRight className="w-4 h-4" />
            السابق
          </button>
          {step < 3 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) as 2 | 3)}
              className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-black text-sm flex items-center gap-1 cursor-pointer"
            >
              التالي
              <ChevronLeft className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onApply({ trackCode, semester, dsKey, kind, examModel, docLang })}
              className="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-black text-sm flex items-center gap-1.5 cursor-pointer"
              data-testid="wizard-apply"
            >
              <Check className="w-4 h-4" />
              إنشاء الوثيقة ومعاينتها
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
