import React, { useMemo, useState } from "react";
import { AlertTriangle, BookOpenCheck, ChevronDown, ChevronUp, Printer } from "lucide-react";
import type { LessonItem, TrackData } from "../data/curriculum";
import { MathText } from "./MathRenderer";
import {
  buildThreeLevelLessonSummary,
  buildThreeLevelSummaryPrintHtml,
  SUMMARY_LEVELS,
  type SummaryLevel,
} from "../utils/threeLevelLessonSummary";
import { printHtmlDocument, type PlanningPrintProfile } from "../utils/planning14208Print";

/** ملخص الدرس بثلاثة مستويات (كامل N1 / مختصر N2 / أساسي N3) مع معاينة وطباعة A4. */
export const ThreeLevelSummaryPanel: React.FC<{
  lesson: LessonItem;
  track: TrackData;
  lang: "AR" | "FR";
  profile: PlanningPrintProfile;
}> = ({ lesson, track, lang, profile }) => {
  const [open, setOpen] = useState(false);
  const [level, setLevel] = useState<SummaryLevel>("N1");
  const summary = useMemo(() => buildThreeLevelLessonSummary(lesson, track, level), [lesson, track, level]);
  const fr = lang === "FR";

  return (
    <div className="rounded-xl border border-indigo-200 bg-indigo-50/40 text-slate-900" data-testid="three-level-summary-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 text-xs font-black cursor-pointer"
        >
          <BookOpenCheck className="w-4 h-4 text-indigo-700" />
          ملخص الدرس بثلاثة مستويات: {lesson.lessonAr}
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        <div className="flex flex-wrap items-center gap-1">
          {(["N1", "N2", "N3"] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              onClick={() => {
                setLevel(lv);
                setOpen(true);
              }}
              title={SUMMARY_LEVELS[lv].descAr}
              className={`h-7 px-2.5 rounded-lg text-xs font-black cursor-pointer transition ${
                level === lv ? "bg-indigo-700 text-white" : "bg-white text-slate-700 border border-slate-200 hover:bg-indigo-50"
              }`}
            >
              {lv}: {SUMMARY_LEVELS[lv].labelAr}
            </button>
          ))}
          <button
            type="button"
            onClick={() => printHtmlDocument(buildThreeLevelSummaryPrintHtml({ summary, profile, lang }), { withMathStyles: true })}
            className="h-7 px-3 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-amber-300" />
            طباعة الملخص ({level} · {lang})
          </button>
        </div>
      </div>

      {open && (
        <div className="px-3 pb-3 space-y-2 text-xs leading-relaxed" dir={fr ? "ltr" : "rtl"}>
          <div className="text-[11px] text-slate-600">{SUMMARY_LEVELS[level].descAr}</div>
          {!summary.isDetailed && (
            <div className="flex items-start gap-2 p-2 rounded-lg bg-amber-50 border border-amber-300 text-amber-950">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                لا يتوفر لهذا الدرس بعد محتوى مفصل في البنك. تُعرض القدرات المستهدفة فقط:
                <ul className="list-disc pr-5">
                  {(fr ? summary.capacitiesFr : summary.capacitiesAr).map((c, i) => (
                    <li key={i}>
                      <MathText text={c} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {summary.sections.map((sec, si) => (
            <div key={si} className="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1.5">
              <div className="font-black text-slate-950">
                <MathText text={fr ? sec.titleFr : sec.titleAr} />
              </div>
              {sec.definitions.map((d, di) => (
                <div key={di} className="p-2 rounded-md bg-teal-50 border border-teal-200">
                  <b>
                    <MathText text={fr ? d.termFr : d.termAr} />
                  </b>
                  <div>
                    <MathText text={fr ? d.contentFr : d.contentAr} />
                  </div>
                  {d.notationMath && <MathText text={d.notationMath} />}
                </div>
              ))}
              {sec.theorems.map((t, ti) => (
                <div key={ti} className="p-2 rounded-md bg-indigo-50 border border-indigo-200">
                  <b>
                    <MathText text={fr ? t.nameFr : t.nameAr} />
                  </b>
                  <div>
                    <MathText text={fr ? t.statementFr : t.statementAr} />
                  </div>
                  {((fr ? t.conditionsFr : t.conditionsAr) || []).length > 0 && (
                    <ul className="list-disc pr-5">
                      {((fr ? t.conditionsFr : t.conditionsAr) || []).map((c, ci) => (
                        <li key={ci}>
                          <MathText text={c} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {(fr ? t.corollaryFr : t.corollaryAr) && (
                    <div>
                      <b>{fr ? "Corollaire" : "نتيجة"}:</b> <MathText text={(fr ? t.corollaryFr : t.corollaryAr) || ""} />
                    </div>
                  )}
                </div>
              ))}
              {sec.example && (
                <div className="p-2 rounded-md bg-slate-50 border border-slate-300">
                  <b>
                    {fr ? "Exemple corrigé" : "مثال محلول"}: <MathText text={fr ? sec.example.titleFr : sec.example.titleAr} />
                  </b>
                  <div>
                    <MathText text={fr ? sec.example.statementFr : sec.example.statementAr} />
                  </div>
                  <ol className="list-decimal pr-5">
                    {(fr ? sec.example.stepsFr : sec.example.stepsAr).map((st, i) => (
                      <li key={i}>
                        <MathText text={st} />
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {(fr ? sec.mistakesFr : sec.mistakesAr).length > 0 && (
                <div className="p-2 rounded-md bg-rose-50 border border-rose-200">
                  <b>{fr ? "Erreurs fréquentes" : "أخطاء شائعة"}</b>
                  <ul className="list-disc pr-5">
                    {(fr ? sec.mistakesFr : sec.mistakesAr).map((x, i) => (
                      <li key={i}>
                        <MathText text={x} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
          {summary.formulas.length > 0 && (
            <div className="p-2.5 rounded-lg bg-white border border-slate-200">
              <div className="font-black mb-1">{fr ? "Formulaire" : "جدول الصيغ والقواعد"}</div>
              <table className="w-full border-collapse text-[11.5px]">
                <tbody>
                  {summary.formulas.map((f, i) => (
                    <tr key={i} className="border-t border-slate-200">
                      <td className="py-1 px-1.5 font-bold">
                        <MathText text={fr ? f.titleFr : f.titleAr} />
                      </td>
                      <td className="py-1 px-1.5" dir="ltr">
                        <MathText text={f.latex} />
                      </td>
                      <td className="py-1 px-1.5 text-slate-600">
                        <MathText text={f.domainOrCondition} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
