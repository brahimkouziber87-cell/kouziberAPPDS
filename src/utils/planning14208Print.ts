/**
 * رزنامة المراقبة المستمرة القابلة للطباعة (A4 أفقي، عربي أو فرنسي):
 * لكل دورة شريط الأسابيع (الفرض المنزلي ← الفرض المحروس ← التصحيح) وجدول المكونات ونسب أهميتها
 * حسب ملاحق المذكرة 142-08، مع ترويسة الأستاذ والعلامة المائية.
 */
import type { TrackData } from "../data/curriculum";
import type { Planning14208Slot } from "./teacherSpaceOuzrourEngine";

export interface PlanningPrintProfile {
  prof?: string;
  school?: string;
  city?: string;
  year?: string;
  classes?: string[];
  watermarkText?: string;
}

const esc = (v: unknown) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export interface WeekMark {
  week: number;
  labelAr: string;
  labelFr: string;
  kind: "DM" | "DS" | "DM_CORR" | "DS_CORR";
}

/** علامات الأسابيع لدورة واحدة (الإعطاء/الإنجاز ثم التصحيح). */
export function buildSemesterWeekMarks(slots: Planning14208Slot[], semester: "S1" | "S2"): WeekMark[] {
  const marks: WeekMark[] = [];
  for (const slot of slots.filter((s) => s.semester === semester)) {
    const n = slot.number;
    if (slot.kind === "DM") {
      marks.push({ week: slot.weekStart, labelAr: `م${n}`, labelFr: `DM${n}`, kind: "DM" });
      marks.push({ week: slot.weekCorrected, labelAr: `ت.م${n}`, labelFr: `C.DM${n}`, kind: "DM_CORR" });
    } else {
      marks.push({ week: slot.weekStart, labelAr: `ح${n}`, labelFr: `DS${n}`, kind: "DS" });
      marks.push({ week: slot.weekCorrected, labelAr: `ت.ح${n}`, labelFr: `C.DS${n}`, kind: "DS_CORR" });
    }
  }
  return marks;
}

export function buildPlanning14208PrintHtml(params: {
  track: TrackData;
  slots: Planning14208Slot[];
  profile: PlanningPrintProfile;
  lang?: "AR" | "FR";
}): string {
  const { track, slots, profile } = params;
  const fr = params.lang === "FR";
  const t = (ar: string, frText: string) => (fr ? frText : ar);
  const maxWeek = Math.max(16, ...slots.map((s) => s.weekCorrected));
  const weeks = Array.from({ length: maxWeek }, (_, i) => i + 1);

  const colors: Record<WeekMark["kind"], string> = {
    DM: "#fef3c7",
    DM_CORR: "#fffbeb",
    DS: "#134e4a",
    DS_CORR: "#ccfbf1",
  };

  const semesterBlock = (sem: "S1" | "S2") => {
    const marks = buildSemesterWeekMarks(slots, sem);
    const strip = weeks
      .map((w) => {
        const here = marks.filter((m) => m.week === w);
        const main = here.find((m) => m.kind === "DS") || here.find((m) => m.kind === "DM") || here[0];
        const bg = main ? colors[main.kind] : "#fff";
        const fg = main?.kind === "DS" ? "#fff" : "#0f172a";
        return `<td style="background:${bg};color:${fg}">${here.map((m) => esc(fr ? m.labelFr : m.labelAr)).join("<br>")}</td>`;
      })
      .join("");
    const rows = slots
      .filter((s) => s.semester === sem)
      .map(
        (s) => `<tr class="${s.kind === "DS" ? "ds" : "dm"}">
          <td class="b">${esc(fr ? s.titleFr : s.titleAr)}</td>
          <td class="c">${s.weekStart}</td>
          <td class="c">${s.weekCorrected}</td>
          <td class="c">${esc(fr ? s.durationFr : s.durationAr)}</td>
          <td>${s.componentsAr.map((c) => `${esc(fr ? c.labelFr : c.labelAr)} <b>${c.weightPercent}%</b>`).join(" · ")}</td>
        </tr>`
      )
      .join("");
    return `<section>
      <h2>${t(sem === "S1" ? "الدورة الأولى" : "الدورة الثانية", sem === "S1" ? "Premier semestre" : "Deuxième semestre")}</h2>
      <table class="strip"><tr><th>${t("الأسبوع", "Semaine")}</th>${weeks.map((w) => `<th>${w}</th>`).join("")}</tr>
      <tr><th>${t("المحطة", "Étape")}</th>${strip}</tr></table>
      <table class="list">
        <tr><th>${t("الفرض", "Devoir")}</th><th>${t("أسبوع الإعطاء / الإنجاز", "Semaine")}</th><th>${t("أسبوع التصحيح", "Correction")}</th><th>${t("المدة", "Durée")}</th><th>${t("المكونات ونسب الأهمية", "Contenus et poids")}</th></tr>
        ${rows}
      </table>
    </section>`;
  };

  const classes = (profile.classes || []).filter(Boolean).join(" · ");
  const head = [
    profile.school && `<div><b>${t("المؤسسة", "Établissement")}:</b> ${esc(profile.school)}${profile.city ? " — " + esc(profile.city) : ""}</div>`,
    profile.prof && `<div><b>${t("الأستاذ", "Professeur")}:</b> ${esc(profile.prof)}</div>`,
    profile.year && `<div><b>${t("السنة الدراسية", "Année scolaire")}:</b> ${esc(profile.year)}</div>`,
    `<div><b>${t("المستوى", "Niveau")}:</b> ${esc(fr ? track.labelFr : track.labelAr)}${classes ? " — " + esc(classes) : ""}</div>`,
  ]
    .filter(Boolean)
    .join("");

  return `<!DOCTYPE html>
<html lang="${fr ? "fr" : "ar"}" dir="${fr ? "ltr" : "rtl"}"><head><meta charset="utf-8">
<title>${t("رزنامة المراقبة المستمرة", "Calendrier du contrôle continu")} — ${esc(track.code)}</title>
<style>
  @page { size: A4 landscape; margin: 10mm; }
  * { box-sizing: border-box; }
  body { font-family: "Cairo", "Amiri", "Segoe UI", Tahoma, sans-serif; color: #0f172a; font-size: 11px; margin: 0; position: relative; }
  header { display: flex; justify-content: space-between; gap: 12px; border-bottom: 2px solid #0f172a; padding-bottom: 6px; margin-bottom: 8px; }
  header .meta div { margin: 1px 0; }
  h1 { font-size: 16px; margin: 0; text-align: center; }
  h1 small { display: block; font-size: 11px; font-weight: normal; color: #475569; }
  h2 { font-size: 13px; margin: 8px 0 4px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 6px; }
  th, td { border: 1px solid #94a3b8; padding: 3px 4px; vertical-align: middle; }
  th { background: #f1f5f9; }
  .strip td, .strip th { text-align: center; font-size: 10px; min-width: 22px; height: 26px; }
  .list .c { text-align: center; white-space: nowrap; }
  .list .b { font-weight: bold; white-space: nowrap; }
  .list tr.ds td { background: #f0fdfa; }
  .legend { font-size: 10px; color: #334155; margin: 2px 0 6px; }
  footer { margin-top: 8px; font-size: 10px; color: #334155; }
  .sign { display: flex; justify-content: space-around; margin-top: 14px; font-weight: bold; }
  .wm { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 72px; color: #0f172a; opacity: 0.05; transform: rotate(-25deg); pointer-events: none; z-index: 0; }
  section, header, footer { position: relative; z-index: 1; }
</style></head><body>
${profile.watermarkText ? `<div class="wm">${esc(profile.watermarkText)}</div>` : ""}
<header>
  <div class="meta">${head}</div>
  <h1>${t("رزنامة المراقبة المستمرة في مادة الرياضيات", "Calendrier du contrôle continu — Mathématiques")}<small>${t(
    "الفروض المنزلية والفروض المحروسة حسب المذكرة 142-08 (16 نونبر 2007)",
    "Devoirs maison et devoirs surveillés selon la note 142-08 (16 novembre 2007)"
  )}</small></h1>
</header>
<div class="legend">${t(
    "م: فرض منزلي (يُعطى) · ت.م: تصحيح الفرض المنزلي · ح: فرض محروس (يُنجز) · ت.ح: تصحيح الفرض المحروس وموافاة الإدارة بالنقط",
    "DM : devoir maison (donné) · C.DM : correction du DM · DS : devoir surveillé · C.DS : correction du DS et remise des notes à l'administration"
  )}</div>
${semesterBlock("S1")}
${semesterBlock("S2")}
<footer>
  ${t(
    "يسبق كل فرض محروس فرض منزلي. يُبنى كل فرض من المضامين المحددة له بنسب أهميتها، ويغطي 75% على الأقل من البرنامج المنجز في الفترة. أرقام الأسابيع محسوبة من بداية كل دورة.",
    "Chaque DS est précédé d'un DM. Chaque devoir porte sur les contenus fixés avec leurs poids et couvre au moins 75 % du programme réalisé. Les semaines sont comptées depuis le début de chaque semestre."
  )}
  <div class="sign"><span>${t("توقيع الأستاذ", "Le professeur")}</span><span>${t("توقيع المفتش التربوي", "L'inspecteur")}</span><span>${t("توقيع المدير", "Le directeur")}</span></div>
</footer>
</body></html>`;
}

/**
 * طباعة وثيقة HTML عبر إطار مخفي (بدون نافذة منبثقة).
 * withMathStyles: ينسخ أنماط KaTeX وخطوط Google Fonts فقط (مع عزل أنماط التطبيق و @page العامة)
 * وينتظر اكتمال تحميل الخطوط ثم ينظف الإطار بعد حدث afterprint بأمان.
 */
export function printHtmlDocument(html: string, options: { withMathStyles?: boolean } = {}): void {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText =
    "position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0;opacity:0;pointer-events:none;";
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  if (!doc || !frame.contentWindow) {
    frame.remove();
    return;
  }
  doc.open();
  doc.write(html);
  doc.close();

  const waitPromises: Promise<void>[] = [];

  if (options.withMathStyles) {
    let injectedKatexCss = Boolean(doc.querySelector('link[href*="katex"]'));
    const existingLinks = new Set(
      Array.from(doc.querySelectorAll('link[rel="stylesheet"]')).map(
        (el) => el.getAttribute("href") || ""
      )
    );

    document.querySelectorAll('link[rel="stylesheet"]').forEach((node) => {
      const href = node.getAttribute("href") || "";
      if (!href || existingLinks.has(href)) return;
      const isKatexLink = /katex/i.test(href);
      const isFontsLink = /fonts\.googleapis\.com/i.test(href);
      if (!isKatexLink && !isFontsLink) return;

      const clone = doc.importNode(node, true) as HTMLLinkElement;
      const loadWait = new Promise<void>((resolve) => {
        clone.addEventListener("load", () => resolve(), { once: true });
        clone.addEventListener("error", () => resolve(), { once: true });
      });
      waitPromises.push(loadWait);
      doc.head.insertBefore(clone, doc.head.firstChild);
      existingLinks.add(href);
      if (isKatexLink) injectedKatexCss = true;
    });

    // استخلاص قواعد KaTeX فقط من وسوم <style> (دون سحب Tailwind أو @page الخاصة بالواجهة)
    if (!injectedKatexCss) {
      document.querySelectorAll("style").forEach((node) => {
        const css = node.textContent || "";
        const isPureKatexStyle =
          css.includes(".katex") &&
          !css.includes("tailwindcss") &&
          !css.includes(".a4-studio-backdrop") &&
          !css.includes("body.printing-");
        if (!isPureKatexStyle) return;
        doc.head.insertBefore(doc.importNode(node, true), doc.head.firstChild);
        injectedKatexCss = true;
      });
    }

    if (!injectedKatexCss) {
      const katexLink = doc.createElement("link");
      katexLink.rel = "stylesheet";
      katexLink.href = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css";
      const loadWait = new Promise<void>((resolve) => {
        katexLink.addEventListener("load", () => resolve(), { once: true });
        katexLink.addEventListener("error", () => resolve(), { once: true });
      });
      waitPromises.push(loadWait);
      doc.head.insertBefore(katexLink, doc.head.firstChild);
    }
  }

  const win = frame.contentWindow;
  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    win.removeEventListener("afterprint", cleanup);
    window.setTimeout(() => {
      if (frame.parentNode) frame.remove();
    }, 400);
  };
  win.addEventListener("afterprint", cleanup, { once: true });

  const fontsReady =
    doc.fonts && doc.fonts.ready
      ? doc.fonts.ready.then(() => undefined).catch(() => undefined)
      : Promise.resolve();

  const readyOrTimeout = Promise.race([
    Promise.all([...waitPromises, fontsReady]),
    new Promise<void>((resolve) => window.setTimeout(resolve, 900)),
  ]);

  readyOrTimeout.finally(() => {
    window.setTimeout(() => {
      try {
        win.focus();
        win.print();
      } catch {
        cleanup();
      }
      // مهلة أمان طويلة للتنظيف في المتصفحات التي لا تطلق afterprint داخل iframe
      window.setTimeout(cleanup, 60000);
    }, 80);
  });
}
