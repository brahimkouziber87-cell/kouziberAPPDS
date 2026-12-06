/**
 * ملخص الدرس بثلاثة مستويات، مبني من محتوى الدرس الحقيقي في ficheGenerator:
 *   N1 كامل   : التعاريف بترميزها، المبرهنات بشروطها ونتائجها، مثال محلول لكل فقرة، الأخطاء الشائعة، جدول الصيغ.
 *   N2 مختصر  : التعاريف ونصوص المبرهنات، وجدول الصيغ.
 *   N3 أساسي  : جدول الصيغ ونصوص المبرهنات فقط.
 * الدروس التي لا يتوفر لها محتوى مفصل بعد (القالب العام في ficheGenerator) تُعلَّم isDetailed=false،
 * ولا يُعرض لها نص عام: تُعرض قدرات الدرس فقط مع تنبيه.
 */
import katex from "katex";
import type { LessonItem, TrackData } from "../data/curriculum";
import {
  buildDetailedCourseContent,
  buildOfficialFormulasSummary,
  type FicheCourseSection,
  type FicheFormulaSummaryItem,
} from "./ficheGenerator";
import type { PlanningPrintProfile } from "./planning14208Print";

export type SummaryLevel = "N1" | "N2" | "N3";

export const SUMMARY_LEVELS: Record<SummaryLevel, { labelAr: string; labelFr: string; descAr: string }> = {
  N1: { labelAr: "ملخص كامل", labelFr: "Résumé complet", descAr: "تعاريف، مبرهنات بشروطها ونتائجها، مثال محلول لكل فقرة، أخطاء شائعة، صيغ" },
  N2: { labelAr: "ملخص مختصر", labelFr: "Résumé court", descAr: "تعاريف ونصوص المبرهنات، وجدول الصيغ" },
  N3: { labelAr: "ملخص أساسي", labelFr: "Résumé essentiel", descAr: "جدول الصيغ ونصوص المبرهنات فقط" },
};

export interface SummaryTheorem {
  nameAr: string;
  nameFr: string;
  statementAr: string;
  statementFr: string;
  conditionsAr?: string[];
  conditionsFr?: string[];
  corollaryAr?: string;
  corollaryFr?: string;
}

export interface SummaryExample {
  titleAr: string;
  titleFr: string;
  statementAr: string;
  statementFr: string;
  stepsAr: string[];
  stepsFr: string[];
}

export interface SummarySection {
  titleAr: string;
  titleFr: string;
  definitions: Array<{ termAr: string; termFr: string; contentAr: string; contentFr: string; notationMath?: string }>;
  theorems: SummaryTheorem[];
  example?: SummaryExample;
  mistakesAr: string[];
  mistakesFr: string[];
}

export interface ThreeLevelLessonSummary {
  level: SummaryLevel;
  lessonAr: string;
  lessonFr: string;
  trackCode: string;
  trackLabelAr: string;
  trackLabelFr: string;
  /** false: لا يتوفر للدرس محتوى مفصل بعد في البنك */
  isDetailed: boolean;
  sections: SummarySection[];
  formulas: FicheFormulaSummaryItem[];
  capacitiesAr: string[];
  capacitiesFr: string[];
}

/** القالب العام في ficheGenerator يبدأ بهذا التعريف وهذه الصيغة */
const isGenericCourse = (sections: FicheCourseSection[]) =>
  sections.length === 0 || /^التعريف المحوري:/.test(sections[0]?.definitions?.[0]?.termAr || "");
const isGenericFormulas = (items: FicheFormulaSummaryItem[]) =>
  items.length === 0 || /^الخاصية المحورية:/.test(items[0]?.titleAr || "");

/** أقسام الدرس المفصلة، أو [] إذا لم يتوفر للدرس إلا القالب العام. */
export function getDetailedCourseSections(lesson: LessonItem, track: TrackData): FicheCourseSection[] {
  const course = buildDetailedCourseContent(lesson, track);
  return isGenericCourse(course) ? [] : course;
}

export function hasDetailedLessonContent(lesson: LessonItem, track: TrackData): boolean {
  return !isGenericCourse(buildDetailedCourseContent(lesson, track));
}

export function buildThreeLevelLessonSummary(
  lesson: LessonItem,
  track: TrackData,
  level: SummaryLevel
): ThreeLevelLessonSummary {
  const course = buildDetailedCourseContent(lesson, track);
  const rawFormulas = buildOfficialFormulasSummary(lesson);
  const isDetailed = !isGenericCourse(course);
  const formulas = isGenericFormulas(rawFormulas) ? [] : rawFormulas;

  const sections: SummarySection[] = !isDetailed
    ? []
    : course.map((sec) => {
        const theorems: SummaryTheorem[] = sec.theorems.map((t) => ({
          nameAr: t.nameAr,
          nameFr: t.nameFr,
          statementAr: t.statementAr,
          statementFr: t.statementFr,
          ...(level === "N1"
            ? {
                conditionsAr: t.conditionsAr,
                conditionsFr: t.conditionsFr,
                corollaryAr: t.corollaryAr,
                corollaryFr: t.corollaryFr,
              }
            : {}),
        }));
        const ex = sec.solvedExamples[0];
        return {
          titleAr: sec.titleAr,
          titleFr: sec.titleFr,
          definitions:
            level === "N3"
              ? []
              : sec.definitions.map((d) => ({
                  termAr: d.termAr,
                  termFr: d.termFr,
                  contentAr: d.contentAr,
                  contentFr: d.contentFr,
                  notationMath: level === "N1" ? d.notationMath : undefined,
                })),
          theorems,
          example:
            level === "N1" && ex
              ? {
                  titleAr: ex.titleAr,
                  titleFr: ex.titleFr,
                  statementAr: ex.statementAr,
                  statementFr: ex.statementFr,
                  stepsAr: ex.solutionStepsAr,
                  stepsFr: ex.solutionStepsFr,
                }
              : undefined,
          mistakesAr: level === "N1" ? sec.commonMistakesAr || [] : [],
          mistakesFr: level === "N1" ? sec.commonMistakesFr || [] : [],
        };
      });

  return {
    level,
    lessonAr: lesson.lessonAr,
    lessonFr: lesson.lessonFr,
    trackCode: track.code,
    trackLabelAr: track.labelAr,
    trackLabelFr: track.labelFr,
    isDetailed,
    sections,
    formulas,
    capacitiesAr: lesson.capacitiesAr || [],
    capacitiesFr: lesson.capacitiesFr || [],
  };
}

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** نص مختلط: يُعرض ما بين $...$ أو $$...$$ بـ KaTeX، والباقي نصاً عادياً. */
export function renderMixedMathHtml(text: string): string {
  const src = String(text ?? "");
  const re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let out = "";
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index)).replace(/\n/g, "<br>");
    const tex = m[1] ?? m[2];
    try {
      out += katex.renderToString(tex, { displayMode: !!m[1], throwOnError: false, output: "html" });
    } catch {
      out += esc(m[0]);
    }
    last = m.index + m[0].length;
  }
  out += esc(src.slice(last)).replace(/\n/g, "<br>");
  return out;
}

export function buildThreeLevelSummaryPrintHtml(params: {
  summary: ThreeLevelLessonSummary;
  profile: PlanningPrintProfile;
  lang?: "AR" | "FR";
}): string {
  const { summary: s, profile } = params;
  const fr = params.lang === "FR";
  const t = (ar: string, frText: string) => (fr ? frText : ar);
  const m = renderMixedMathHtml;
  const lv = SUMMARY_LEVELS[s.level];

  const sectionsHtml = s.sections
    .map((sec) => {
      const defs = sec.definitions
        .map(
          (d) => `<div class="box def"><b>${m(fr ? d.termFr : d.termAr)}</b><div>${m(fr ? d.contentFr : d.contentAr)}</div>${
            d.notationMath ? `<div class="nt">${m(d.notationMath)}</div>` : ""
          }</div>`
        )
        .join("");
      const ths = sec.theorems
        .map((th) => {
          const conds = (fr ? th.conditionsFr : th.conditionsAr) || [];
          const cor = fr ? th.corollaryFr : th.corollaryAr;
          return `<div class="box th"><b>${m(fr ? th.nameFr : th.nameAr)}</b><div>${m(fr ? th.statementFr : th.statementAr)}</div>${
            conds.length ? `<ul class="cond">${conds.map((c) => `<li>${m(c)}</li>`).join("")}</ul>` : ""
          }${cor ? `<div class="cor"><b>${t("نتيجة", "Corollaire")}:</b> ${m(cor)}</div>` : ""}</div>`;
        })
        .join("");
      const ex = sec.example
        ? `<div class="box ex"><b>${t("مثال محلول", "Exemple corrigé")}: ${m(fr ? sec.example.titleFr : sec.example.titleAr)}</b><div>${m(
            fr ? sec.example.statementFr : sec.example.statementAr
          )}</div><ol>${(fr ? sec.example.stepsFr : sec.example.stepsAr).map((x) => `<li>${m(x)}</li>`).join("")}</ol></div>`
        : "";
      const mistakes = (fr ? sec.mistakesFr : sec.mistakesAr) || [];
      const mk = mistakes.length
        ? `<div class="box mk"><b>${t("أخطاء شائعة", "Erreurs fréquentes")}</b><ul>${mistakes.map((x) => `<li>${m(x)}</li>`).join("")}</ul></div>`
        : "";
      return `<section><h2>${m(fr ? sec.titleFr : sec.titleAr)}</h2>${defs}${ths}${ex}${mk}</section>`;
    })
    .join("");

  const formulasHtml = s.formulas.length
    ? `<section><h2>${t("جدول الصيغ والقواعد", "Formulaire")}</h2><table><tr><th>${t("القاعدة", "Règle")}</th><th>${t(
        "الصيغة",
        "Formule"
      )}</th><th>${t("الشروط", "Conditions")}</th></tr>${s.formulas
        .map((f) => `<tr><td>${m(fr ? f.titleFr : f.titleAr)}</td><td class="f">${m(f.latex)}</td><td>${m(f.domainOrCondition)}</td></tr>`)
        .join("")}</table></section>`
    : "";

  const notDetailed = !s.isDetailed
    ? `<section><div class="box mk">${t(
        "لا يتوفر لهذا الدرس بعد محتوى مفصل في البنك. القدرات المستهدفة:",
        "Le contenu détaillé de cette leçon n'est pas encore disponible. Capacités visées :"
      )}<ul>${(fr ? s.capacitiesFr : s.capacitiesAr).map((c) => `<li>${m(c)}</li>`).join("")}</ul></div></section>`
    : "";

  // ترتيب المستوى الأساسي: الصيغ أولاً
  const body = s.level === "N3" ? `${formulasHtml}${sectionsHtml}` : `${sectionsHtml}${formulasHtml}`;

  const head = [
    profile.school && `<div><b>${t("المؤسسة", "Établissement")}:</b> ${esc(profile.school)}${profile.city ? " — " + esc(profile.city) : ""}</div>`,
    profile.prof && `<div><b>${t("الأستاذ", "Professeur")}:</b> ${esc(profile.prof)}</div>`,
    profile.year && `<div><b>${t("السنة الدراسية", "Année scolaire")}:</b> ${esc(profile.year)}</div>`,
    `<div><b>${t("المستوى", "Niveau")}:</b> ${esc(fr ? s.trackLabelFr : s.trackLabelAr)}</div>`,
  ]
    .filter(Boolean)
    .join("");

  return `<!DOCTYPE html>
<html lang="${fr ? "fr" : "ar"}" dir="${fr ? "ltr" : "rtl"}"><head><meta charset="utf-8">
<title>${esc(fr ? s.lessonFr : s.lessonAr)} — ${esc(fr ? lv.labelFr : lv.labelAr)}</title>
<style>
  @page { size: A4 portrait; margin: 12mm; }
  * { box-sizing: border-box; }
  body { font-family: "Cairo", "Amiri", "Segoe UI", Tahoma, sans-serif; color: #0f172a; font-size: 12px; margin: 0; line-height: 1.6; }
  header { display: flex; justify-content: space-between; gap: 12px; border-bottom: 2px solid #0f172a; padding-bottom: 6px; margin-bottom: 8px; }
  h1 { font-size: 17px; margin: 0; text-align: center; }
  h1 small { display: block; font-size: 11px; font-weight: normal; color: #475569; }
  h2 { font-size: 13.5px; margin: 10px 0 4px; border-bottom: 1px solid #cbd5e1; }
  .box { border: 1px solid #cbd5e1; border-radius: 6px; padding: 5px 8px; margin: 4px 0; break-inside: avoid; }
  .def { border-color: #0d9488; background: #f0fdfa; }
  .th { border-color: #4f46e5; background: #eef2ff; }
  .ex { border-color: #64748b; }
  .mk { border-color: #e11d48; background: #fff1f2; }
  .nt, .cor { margin-top: 2px; }
  ul, ol { margin: 2px 0; padding-inline-start: 20px; }
  ul { list-style: disc; } ol { list-style: decimal; }
  h1, h2 { font-weight: 800; }
  table { width: 100%; border-collapse: collapse; }
  th, td { border: 1px solid #94a3b8; padding: 3px 5px; vertical-align: middle; }
  th { background: #f1f5f9; }
  td.f { direction: ltr; text-align: center; }
  .katex { direction: ltr; unicode-bidi: isolate; }
  .wm { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 72px; color: #0f172a; opacity: 0.05; transform: rotate(-25deg); pointer-events: none; z-index: 0; }
  section, header { position: relative; z-index: 1; }
</style></head><body>
${profile.watermarkText ? `<div class="wm">${esc(profile.watermarkText)}</div>` : ""}
<header>
  <div class="meta">${head}</div>
  <h1>${esc(fr ? s.lessonFr : s.lessonAr)}<small>${esc(fr ? lv.labelFr : lv.labelAr)} (${s.level})</small></h1>
</header>
${notDetailed}${body}
</body></html>`;
}
