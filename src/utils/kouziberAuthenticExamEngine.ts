/**
 * محرك الفروض الأصيل للأستاذ قزيبر إبراهيم (KOUZIBER Brahim Authentic DS Studio Engine)
 *
 * مستلهم ومُعاير بدقة 100% على النماذج الحقيقية المعتمدة في القسم:
 * 1) KOUZIBER_PURPLE_MODERN_AB : القالب البنفسجي المزدوج (Modèle A في ص1 / Modèle B في ص2 — اقتصاد الصفحة الواحدة).
 * 2) KOUZIBER_SARITH20_CIRCUIT : قالب المسارات الهندسية المتجهية (Sarith20) مع تأطير الدوال وشبكة المعلم الممنظم للتلميذ.
 * 3) KOUZIBER_ARABESQUE_RIBBON : قالب الشريط البنفسجي الزخرفي الجانبي وترويسة الفواصل المزدوجة (CC Alpha / Beta).
 *
 * جميع المخرجات (المعاينة A4، الطباعة المتجهية Vector PDF 1200 DPI، وكود XeLaTeX القياسي لـ Overleaf)
 * مستقلة 100% بدون أي صور خارجية مفقودة أو خطوط غير قياسية.
 */

import katex from "katex";
import { printHtmlDocument } from "./planning14208Print";
import {
  normalizeKouziberDsText,
  structureExerciseForKouziberPresentation,
} from "./kouziberDsFormulationEngine";

export type KouziberAuthenticThemeId =
  | "KOUZIBER_PURPLE_MODERN_AB"
  | "KOUZIBER_SARITH20_CIRCUIT"
  | "KOUZIBER_ARABESQUE_RIBBON";

export function isKouziberAuthenticTemplate(
  id?: string | null
): id is KouziberAuthenticThemeId {
  return (
    id === "KOUZIBER_PURPLE_MODERN_AB" ||
    id === "KOUZIBER_SARITH20_CIRCUIT" ||
    id === "KOUZIBER_ARABESQUE_RIBBON"
  );
}

/**
 * تنسيق النقط بالفاصلة المغربية/الفرنسية (مثل: 0,75 pt أو 0,75 ن أو 4,5 pts)
 */
export function formatKouziberCommaPoints(
  pts: number | string,
  isFr: boolean,
  pluralizeTotal = false
): string {
  const num = typeof pts === "number" ? pts : parseFloat(String(pts)) || 0;
  const rounded = Math.round(num * 4) / 4;
  const clean = Number.isInteger(rounded)
    ? String(rounded)
    : rounded
        .toFixed(2)
        .replace(/0$/, "")
        .replace(".", ",");
  if (isFr) {
    const unit = rounded >= 2 ? "pts" : "pt";
    return `${clean} ${unit}`;
  }
  const unitAr = pluralizeTotal ? (rounded >= 3 && rounded <= 10 ? "نقط" : "ن") : "ن";
  return `${clean} ${unitAr}`;
}

/**
 * يضع الدالة أو المتتالية الرئيسية المعرفة في مقدمة التمرين داخل إطار رياضي أنيق \boxed{...}
 * كما في نماذج الأستاذ قزيبر إبراهيم: \( \boxed{f(x) = ...} \) أو \( \boxed{u_{n+1} = ...} \)
 */
export function highlightBoxedFunctionInText(text: string): string {
  if (!text || text.includes("\\boxed")) return text;
  let boxedOnce = false;
  // يلتقط التعريفات بعد ":" أو "بـ" أو "بما يلي" أو "par" للدوال f(x), g(x), h(x), P(x) والمتتاليات u_{n+1}, u_n (حتى بعد حد بدئي u_0)
  return text.replace(
    /((?::|بـ|بما\s+يلي|par|définie\s+par)\s*:?\s*(?:\$[uvw]_\{?[01]\}?\s*=\s*[^$]{1,25}\$\s*(?:و|et|,|،)\s*)?)\$([fgFhHkP]\s*\(\s*x\s*\)\s*=\s*[^$]{3,115}|[uvw]_\{?n(?:\+1)?\}?\s*=\s*[^$]{4,115})\$/gi,
    (full, prefix: string, expr: string) => {
      if (boxedOnce || expr.includes("\\begin{cases}")) return full;
      boxedOnce = true;
      return `${prefix}$\\boxed{${expr.trim()}}$`;
    }
  );
}

/**
 * يستخرج العناصر المتوازية القصيرة لعرضها في عمودين أو 3 أعمدة لاقتصاد المساحة العمودية
 * (مثل حساب نهايتين أو 3 دوال أصلية أو حل معادلتين في سطر واحد)
 */
export function extractParallelMathSubItems(
  questionText: string
): { stem: string; items: string[]; columns: 2 | 3 } | null {
  if (!questionText || questionText.length > 360) return null;
  const colonIdx = questionText.indexOf(":");
  if (colonIdx < 6 || colonIdx > 165) return null;
  // تجنب كسر ":" الموجود داخل مكمم رياضي مثل (\forall x \in \R) :
  const beforeColon = questionText.slice(0, colonIdx);
  if ((beforeColon.match(/\$/g) || []).length % 2 !== 0) return null;

  const stem = beforeColon.trim() + " :";
  const tail = questionText.slice(colonIdx + 1).trim();
  if (!tail.includes("$")) return null;

  // تقسيم ذكي خارج حدود $...$ على الفواصل المتوازية (و / et / ؛ / ; / ,)
  const rawParts: string[] = [];
  let buf = "";
  let inMath = false;
  for (let i = 0; i < tail.length; i++) {
    const ch = tail[i];
    if (ch === "$" && tail[i - 1] !== "\\") {
      inMath = !inMath;
      buf += ch;
      continue;
    }
    if (!inMath) {
      const rest = tail.slice(i);
      const sepMatch = rest.match(
        /^(?:\s+(?:et|و)\s+|(?:\s*[؛;|،,]\s*(?:و\s+|et\s+)?))(?=\$|\([E_1-9A-Z]+\)|[A-Z]\s*=)/
      );
      if (sepMatch) {
        const cleaned = buf.trim().replace(/[.;،]+$/, "");
        if (cleaned) rawParts.push(cleaned);
        buf = "";
        i += sepMatch[0].length - 1;
        continue;
      }
    }
    buf += ch;
  }
  const lastCleaned = buf.trim().replace(/[.;،]+$/, "");
  if (lastCleaned) rawParts.push(lastCleaned);

  const validParts = rawParts.filter(
    (s) => s.length >= 4 && s.length <= 130 && (s.match(/\$/g) || []).length % 2 === 0
  );

  if (validParts.length >= 2 && validParts.length <= 4 && validParts.length === rawParts.length) {
    return {
      stem,
      items: validParts,
      columns: validParts.length === 3 ? 3 : 2,
    };
  }
  return null;
}

/**
 * شارة Sarith20 المتجهية (SVG) المطابقة حرفياً لمسارات ودوائر صندوق Sarith20 في 01-a.tex
 */
export function buildSarith20CircuitHeaderSvg(params: {
  title: string;
  pointsBadge: string;
  isRtl: boolean;
}): string {
  const { title, pointsBadge, isRtl } = params;
  const safeTitle = escapeXml(title);
  const safePts = escapeXml(`(${pointsBadge})`);
  return `<svg viewBox="0 0 760 40" class="w-full h-9 select-none overflow-visible" xmlns="http://www.w3.org/2000/svg" dir="${isRtl ? "rtl" : "ltr"}">
    <g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M 8 28 L 42 28 L 62 12 L 106 12" stroke="#0f766e" stroke-width="1.6"/>
      <path d="M 8 33 L 46 33 L 66 17 L 94 17" stroke="#dc2626" stroke-width="1.9"/>
      <circle cx="108" cy="12" r="2.3" stroke="#0f766e" stroke-width="1.5" fill="#ffffff"/>
      <circle cx="96" cy="17" r="2.3" stroke="#dc2626" stroke-width="1.5" fill="#ffffff"/>
      <path d="M 118 34 L 580 34" stroke="#0f766e" stroke-width="1.5"/>
      <path d="M 96 38 L 635 38" stroke="#dc2626" stroke-width="2"/>
      <circle cx="638" cy="38" r="2.6" stroke="#dc2626" stroke-width="1.6" fill="#ffffff"/>
      <circle cx="583" cy="34" r="2.3" stroke="#0f766e" stroke-width="1.5" fill="#ffffff"/>
    </g>
    <text x="${isRtl ? 742 : 122}" y="26" text-anchor="${isRtl ? "end" : "start"}" fill="#1d4ed8" font-size="14.5" font-weight="900" font-family="Cairo, Noto Sans, sans-serif">${safeTitle}</text>
    <text x="${isRtl ? 18 : 742}" y="27" text-anchor="${isRtl ? "start" : "end"}" fill="#dc2626" font-size="13.5" font-weight="900" font-family="JetBrains Mono, Cairo, monospace">${safePts}</text>
  </svg>`;
}

export interface StudentCoordinateGridOptions {
  xmin?: number;
  xmax?: number;
  ymin?: number;
  ymax?: number;
  includeStudentIdentityStrip?: boolean;
  isFr?: boolean;
}

/**
 * يولّد شبكة المعلم المتعامد الممنظم (O, i, j) المرفقة بورقة التلميذ بصيغة SVG متجهية نقية
 * مطابقة لشبكة الإنشاء المبياني في أسفل/ظهر فروض الثانية والأولى بكالوريا (01-a.tex).
 */
export function buildStudentCoordinateGridSvg(
  opts: StudentCoordinateGridOptions = {}
): string {
  const xmin = opts.xmin ?? -6;
  const xmax = opts.xmax ?? 8;
  const ymin = opts.ymin ?? -4;
  const ymax = opts.ymax ?? 6;
  const cell = 26;
  const cols = xmax - xmin;
  const rows = ymax - ymin;
  const width = cols * cell;
  const height = rows * cell;
  const ox = -xmin * cell;
  const oy = ymax * cell;

  const subLines: string[] = [];
  const mainLines: string[] = [];
  const ticks: string[] = [];

  // شبكة نصف الوحدة الدقيقة (0.5) لإنشاء المنحنى بدقة
  for (let x = xmin * 2; x <= xmax * 2; x++) {
    const px = (x / 2 - xmin) * cell;
    if (x % 2 !== 0) {
      subLines.push(`<line x1="${px}" y1="0" x2="${px}" y2="${height}" stroke="#f1f5f9" stroke-width="0.7"/>`);
    } else {
      mainLines.push(`<line x1="${px}" y1="0" x2="${px}" y2="${height}" stroke="#cbd5e1" stroke-width="0.95"/>`);
      const val = x / 2;
      if (val !== 0 && val !== 1 && val > xmin && val < xmax) {
        ticks.push(
          `<line x1="${px}" y1="${oy - 3}" x2="${px}" y2="${oy + 3}" stroke="#334155" stroke-width="1"/>`,
          `<text x="${px}" y="${oy + 13}" text-anchor="middle" font-size="8.5" fill="#475569" font-family="JetBrains Mono, monospace">${val}</text>`
        );
      }
    }
  }
  for (let y = ymin * 2; y <= ymax * 2; y++) {
    const py = (ymax - y / 2) * cell;
    if (y % 2 !== 0) {
      subLines.push(`<line x1="0" y1="${py}" x2="${width}" y2="${py}" stroke="#f1f5f9" stroke-width="0.7"/>`);
    } else {
      mainLines.push(`<line x1="0" y1="${py}" x2="${width}" y2="${py}" stroke="#cbd5e1" stroke-width="0.95"/>`);
      const val = y / 2;
      if (val !== 0 && val !== 1 && val > ymin && val < ymax) {
        ticks.push(
          `<line x1="${ox - 3}" y1="${py}" x2="${ox + 3}" y2="${py}" stroke="#334155" stroke-width="1"/>`,
          `<text x="${ox - 6}" y="${py + 3}" text-anchor="end" font-size="8.5" fill="#475569" font-family="JetBrains Mono, monospace">${val}</text>`
        );
      }
    }
  }

  return `<svg viewBox="-8 -8 ${width + 16} ${height + 16}" class="w-full max-h-[340px] mx-auto block" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="kz-axis-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0f172a"/>
      </marker>
      <marker id="kz-unit-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#7e22ce"/>
      </marker>
    </defs>
    <rect x="0" y="0" width="${width}" height="${height}" fill="#ffffff" stroke="#94a3b8" stroke-width="1.1"/>
    ${subLines.join("")}
    ${mainLines.join("")}
    ${ticks.join("")}
    <line x1="0" y1="${oy}" x2="${width - 2}" y2="${oy}" stroke="#0f172a" stroke-width="1.4" marker-end="url(#kz-axis-arrow)"/>
    <line x1="${ox}" y1="${height}" x2="${ox}" y2="2" stroke="#0f172a" stroke-width="1.4" marker-end="url(#kz-axis-arrow)"/>
    <line x1="${ox}" y1="${oy}" x2="${ox + cell - 2}" y2="${oy}" stroke="#7e22ce" stroke-width="2.2" marker-end="url(#kz-unit-arrow)"/>
    <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - cell + 2}" stroke="#7e22ce" stroke-width="2.2" marker-end="url(#kz-unit-arrow)"/>
    <text x="${ox - 7}" y="${oy + 13}" font-size="10.5" font-weight="bold" font-style="italic" fill="#0f172a">O</text>
    <text x="${ox + cell * 0.5}" y="${oy + 14}" font-size="11" font-weight="bold" font-style="italic" fill="#7e22ce">i⃗</text>
    <text x="${ox - 13}" y="${oy - cell * 0.45}" font-size="11" font-weight="bold" font-style="italic" fill="#7e22ce">j⃗</text>
    <text x="${width - 12}" y="${oy - 7}" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a">x</text>
    <text x="${ox + 8}" y="13" font-size="11" font-weight="bold" font-style="italic" fill="#0f172a">y</text>
  </svg>`;
}

/**
 * يولّد كود TikZ النظيف لشبكة المعلم المتعامد الممنظم المرفقة بورقة التلميذ (مطابق لـ 01-a.tex)
 */
export function buildStudentCoordinateGridLatex(
  opts: StudentCoordinateGridOptions = {}
): string {
  const xmin = opts.xmin ?? -6.5;
  const xmax = opts.xmax ?? 8.5;
  const ymin = opts.ymin ?? -4.5;
  const ymax = opts.ymax ?? 6.5;
  const isFr = opts.isFr ?? true;
  const idStrip =
    opts.includeStudentIdentityStrip !== false
      ? isFr
        ? `\\noindent\\textbf{Nom \\& Pr\\'enom :} \\dotfill \\quad \\textbf{N$^\\circ$ :} \\dots\\dots\\dots \\quad \\textbf{Classe :} \\dots\\dots\\dots\\par\\vspace{0.1cm}\\hrule height 0.6pt\\vspace{0.06cm}\\hrule height 1.6pt\\vspace{0.25cm}\n`
        : `\\noindent\\textbf{الاسم الكامل :} \\dotfill \\quad \\textbf{الرقم الترتيبي :} \\dots\\dots\\dots \\quad \\textbf{القسم :} \\dots\\dots\\dots\\par\\vspace{0.1cm}\\hrule height 0.6pt\\vspace{0.06cm}\\hrule height 1.6pt\\vspace{0.25cm}\n`
      : "";

  return `\n% --- ورقة المعلم المتعامد الممنظم المخصصة لإنشاء التلميذ ---
\\vspace{0.3cm}
${idStrip}\\begin{center}
\\begin{tikzpicture}[scale=0.85]
  \\draw[step=0.5, gray!20, very thin] (${xmin},${ymin}) grid (${xmax},${ymax});
  \\draw[step=1, gray!45, thin] (${xmin},${ymin}) grid (${xmax},${ymax});
  \\draw[->, >=stealth, line width=0.9pt] (${xmin},0) -- (${xmax},0) node[above left] {$x$};
  \\draw[->, >=stealth, line width=0.9pt] (0,${ymin}) -- (0,${ymax}) node[below right] {$y$};
  \\draw[->, >=stealth, line width=1.4pt, mainpurple] (0,0) -- (1,0) node[midway, below] {$\\vec{i}$};
  \\draw[->, >=stealth, line width=1.4pt, mainpurple] (0,0) -- (0,1) node[midway, left] {$\\vec{j}$};
  \\node[below left, font=\\footnotesize\\bfseries] at (0,0) {$O$};
\\end{tikzpicture}
\\end{center}`;
}

/**
 * يولّد شكل قراءة مبيانية متجهي (SVG) لشلجم/منحنى دالة بمماس ونقط مميزة صحيحة الإحداثيات
 * (بديل ذاتي متجهي 100% عن الصور الخارجية gr.png و cf.png في CC5alpha.tex)
 */
export function buildParabolaGraphReadingSvg(variant: 0 | 1 = 0): string {
  // v=0: f(x) = (x - 1)^2 - 4 = x^2 - 2x - 3, sommet S(1, -4), f(0) = -3, racines -1 et 3
  // v=1: f(x) = -(x - 1)^2 + 4 = -x^2 + 2x + 3, sommet S(1, 4), f(0) = 3, racines -1 et 3
  const xmin = -3;
  const xmax = 5;
  const ymin = -5;
  const ymax = 5;
  const cell = 22;
  const w = (xmax - xmin) * cell;
  const h = (ymax - ymin) * cell;
  const toX = (x: number) => (x - xmin) * cell;
  const toY = (y: number) => (ymax - y) * cell;
  const fn = (x: number) =>
    variant === 0 ? (x - 1) * (x - 1) - 4 : -(x - 1) * (x - 1) + 4;

  const pts: string[] = [];
  for (let x = -2.2; x <= 4.2; x += 0.08) {
    const y = fn(x);
    if (y >= ymin - 0.3 && y <= ymax + 0.3) {
      pts.push(`${pts.length === 0 ? "M" : "L"} ${toX(x).toFixed(1)} ${toY(y).toFixed(1)}`);
    }
  }

  const gridLines: string[] = [];
  for (let x = xmin; x <= xmax; x++) {
    gridLines.push(`<line x1="${toX(x)}" y1="0" x2="${toX(x)}" y2="${h}" stroke="#e2e8f0" stroke-width="0.9"/>`);
  }
  for (let y = ymin; y <= ymax; y++) {
    gridLines.push(`<line x1="0" y1="${toY(y)}" x2="${w}" y2="${toY(y)}" stroke="#e2e8f0" stroke-width="0.9"/>`);
  }

  const sy = variant === 0 ? -4 : 4;
  const y0 = variant === 0 ? -3 : 3;

  return `<svg viewBox="-6 -6 ${w + 12} ${h + 12}" class="w-full max-w-[230px] mx-auto block" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff" stroke="#94a3b8" stroke-width="1"/>
    ${gridLines.join("")}
    <line x1="0" y1="${toY(0)}" x2="${w}" y2="${toY(0)}" stroke="#0f172a" stroke-width="1.3"/>
    <line x1="${toX(0)}" y1="${h}" x2="${toX(0)}" y2="0" stroke="#0f172a" stroke-width="1.3"/>
    <line x1="${toX(1)}" y1="${toY(0)}" x2="${toX(1)}" y2="${toY(sy)}" stroke="#9333ea" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="${toX(0)}" y1="${toY(sy)}" x2="${toX(1)}" y2="${toY(sy)}" stroke="#9333ea" stroke-width="1" stroke-dasharray="3,2"/>
    <path d="${pts.join(" ")}" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
    <circle cx="${toX(1)}" cy="${toY(sy)}" r="3.2" fill="#dc2626"/>
    <circle cx="${toX(0)}" cy="${toY(y0)}" r="2.8" fill="#0f766e"/>
    <circle cx="${toX(-1)}" cy="${toY(0)}" r="2.8" fill="#0f766e"/>
    <circle cx="${toX(3)}" cy="${toY(0)}" r="2.8" fill="#0f766e"/>
    <text x="${toX(1) + 5}" y="${toY(sy) + (variant === 0 ? 11 : -5)}" font-size="9.5" font-weight="bold" fill="#dc2626">Ω(1; ${sy})</text>
    <text x="${toX(3.2)}" y="${toY(fn(3.2))}" font-size="11" font-weight="bold" fill="#1d4ed8">(C_f)</text>
    <text x="${toX(0) - 9}" y="${toY(0) + 11}" font-size="9" font-weight="bold" fill="#0f172a">O</text>
    <text x="${toX(1) - 2}" y="${toY(0) + 11}" font-size="8.5" fill="#334155">1</text>
    <text x="${toX(0) - 10}" y="${toY(1) + 3}" font-size="8.5" fill="#334155">1</text>
  </svg>`;
}

export interface KouziberModelExerciseInput {
  number: number;
  titleAr: string;
  titleFr: string;
  totalPoints: number;
  questions: Array<{
    textAr: string;
    textFr: string;
    points: number;
    subQuestions?: Array<{
      labelAr: string;
      labelFr: string;
      textAr: string;
      textFr: string;
      points: number;
    }>;
  }>;
  inlineGraphVariant?: 0 | 1 | null;
}

export interface KouziberAuthenticDocumentInput {
  themeId: KouziberAuthenticThemeId;
  isFr: boolean;
  school: string;
  direction: string;
  prof: string;
  year: string;
  trackLabel: string;
  durationLabel: string;
  docTitleBase: string;
  headerNote?: string;
  includeStudentCoordinateGrid?: boolean;
  models: Array<{
    modelCode: "A" | "B" | string;
    exercises: KouziberModelExerciseInput[];
  }>;
  solutionsHtmlOrModels?: Array<{
    modelCode: string;
    exercises: Array<{
      number: number;
      title: string;
      totalPoints: string;
      items: Array<{ qNum: string; solutionText: string; bareme: string }>;
    }>;
  }>;
}

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * يصيّر نصاً مختلطاً بصيغ LaTeX ($...$ و $$...$$) إلى HTML متجهي عبر KaTeX
 */
export function renderMathProseToVectorHtml(raw: string): string {
  const highlighted = highlightBoxedFunctionInText(String(raw || ""));
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+\$|\\\([\s\S]+?\\\))/g;
  const parts = highlighted.split(tokenRegex);
  return parts
    .map((part) => {
      if (!part) return "";
      const isDisplay =
        (part.startsWith("$$") && part.endsWith("$$")) ||
        (part.startsWith("\\[") && part.endsWith("\\]"));
      const isInline =
        (part.startsWith("$") && part.endsWith("$") && !isDisplay) ||
        (part.startsWith("\\(") && part.endsWith("\\)"));
      if (isDisplay || isInline) {
        const inner = isDisplay
          ? part.slice(2, -2)
          : part.startsWith("$")
          ? part.slice(1, -1)
          : part.slice(2, -2);
        try {
          const rendered = katex.renderToString(inner, {
            displayMode: isDisplay,
            throwOnError: false,
            strict: false,
          });
          return `<span dir="ltr" style="unicode-bidi:isolate;display:${
            isDisplay ? "block" : "inline-block"
          };margin:${isDisplay ? "4px 0" : "0 2px"}">${rendered}</span>`;
        } catch {
          return `<code dir="ltr">${escapeXml(inner)}</code>`;
        }
      }
      return escapeXml(part).replace(/\n/g, "<br/>");
    })
    .join("");
}

/**
 * يبني مستند HTML متجهي فائق الدقة (1200 DPI Vector Print PDF) مطابق لنماذج الأستاذ قزيبر إبراهيم
 * بصفحة A4 مستقلة لكل نموذج (Modèle A في ص1، Modèle B في ص2) مع خيار إرفاق ورقة المعلم الممنظم.
 */
export function buildKouziberVectorPrintHtml(
  doc: KouziberAuthenticDocumentInput
): string {
  const {
    themeId,
    isFr,
    school,
    direction,
    prof,
    year,
    trackLabel,
    durationLabel,
    docTitleBase,
    headerNote,
    includeStudentCoordinateGrid,
    models,
    solutionsHtmlOrModels,
  } = doc;

  const dir = isFr ? "ltr" : "rtl";
  const accent =
    themeId === "KOUZIBER_SARITH20_CIRCUIT"
      ? "#0f766e"
      : themeId === "KOUZIBER_ARABESQUE_RIBBON"
      ? "#6d28d9"
      : "#7e22ce";

  const defaultNote = isFr
    ? "Il sera tenu compte de la bonne présentation des réponses, de la clarté de la rédaction et du raisonnement logique."
    : "يؤخذ بعين الاعتبار حسن تقديم الأجوبة: تنظيمها، سلامة التحرير والتسلسل المنطقي.";

  const motto = isFr
    ? "« N'abandonnez pas, faites confiance à vos capacités — Bonne chance ! »"
    : "« لا تستسلم، ثق بقدراتك — حظاً موفقاً ! »";

  const pagesHtml = models
    .map((m, mIdx) => {
      const modelSuffix =
        models.length > 1 || m.modelCode
          ? isFr
            ? ` (Modèle ${m.modelCode})`
            : ` (النموذج ${m.modelCode === "B" ? "ب" : "أ"})`
          : "";

      const exercisesHtml = m.exercises
        .map((ex) => {
          const cleanTitleFr = (ex.titleFr || "").trim();
          const cleanTitleAr = (ex.titleAr || "").trim();
          const exTitle = isFr
            ? cleanTitleFr
              ? `Exercice ${ex.number} : ${cleanTitleFr}`
              : `Exercice ${ex.number}`
            : cleanTitleAr
            ? `التمرين ${ex.number} : ${cleanTitleAr}`
            : `التمرين ${ex.number}`;
          const ptsLabel = formatKouziberCommaPoints(ex.totalPoints, isFr, true);

          const structured = structureExerciseForKouziberPresentation(
            ex.questions.map((q) => (isFr ? q.textFr : q.textAr)),
            isFr
          );
          const exIntroHtml = structured.exerciseIntro
            ? `<div class="kz-ex-intro">${renderMathProseToVectorHtml(
                structured.exerciseIntro
              )}</div>`
            : "";

          const qsHtml = ex.questions
            .map((q, qIdx) => {
              const kzItem = structured.items[qIdx];
              const qText = kzItem
                ? kzItem.questionBody
                : normalizeKouziberDsText(isFr ? q.textFr : q.textAr, isFr);
              const qBareme = formatKouziberCommaPoints(q.points, isFr);
              const parallel = !q.subQuestions?.length
                ? extractParallelMathSubItems(qText)
                : null;
              const partPrefixHtml = `${
                kzItem?.partBanner
                  ? `<li class="kz-part-banner">❖ ${escapeXml(kzItem.partBanner)}</li>`
                  : ""
              }${
                kzItem?.partIntro
                  ? `<li class="kz-part-intro">${renderMathProseToVectorHtml(
                      kzItem.partIntro
                    )}</li>`
                  : ""
              }`;

              if (q.subQuestions && q.subQuestions.length > 0) {
                const subHtml = q.subQuestions
                  .map((sq) => {
                    const sqLabel = isFr ? `${sq.labelFr})` : `${sq.labelAr})`;
                    const sqText = normalizeKouziberDsText(
                      isFr ? sq.textFr : sq.textAr,
                      isFr
                    );
                    const sqPts = formatKouziberCommaPoints(sq.points, isFr);
                    return `<li class="kz-q-row kz-sub-row">
                      <span class="kz-q-num">${escapeXml(sqLabel)}</span>
                      <span class="kz-q-body">${renderMathProseToVectorHtml(sqText)}</span>
                      <span class="kz-dots"></span>
                      <span class="kz-pts">(${escapeXml(sqPts)})</span>
                    </li>`;
                  })
                  .join("");
                return `${partPrefixHtml}<li class="kz-q-block">
                  <div class="kz-q-row">
                    <span class="kz-q-num">${qIdx + 1}.</span>
                    <span class="kz-q-body">${renderMathProseToVectorHtml(qText)}</span>
                  </div>
                  <ul class="kz-sub-list">${subHtml}</ul>
                </li>`;
              }

              if (parallel) {
                const colsHtml = parallel.items
                  .map(
                    (it) =>
                      `<div class="kz-col-item">• ${renderMathProseToVectorHtml(it)}</div>`
                  )
                  .join("");
                return `${partPrefixHtml}<li class="kz-q-block">
                  <div class="kz-q-row">
                    <span class="kz-q-num">${qIdx + 1}.</span>
                    <span class="kz-q-body"><strong>${renderMathProseToVectorHtml(
                      parallel.stem
                    )}</strong></span>
                    <span class="kz-dots"></span>
                    <span class="kz-pts">(${escapeXml(qBareme)})</span>
                  </div>
                  <div class="kz-multicol kz-cols-${parallel.columns}">${colsHtml}</div>
                </li>`;
              }

              return `${partPrefixHtml}<li class="kz-q-row">
                <span class="kz-q-num">${qIdx + 1}.</span>
                <span class="kz-q-body">${renderMathProseToVectorHtml(qText)}</span>
                <span class="kz-dots"></span>
                <span class="kz-pts">(${escapeXml(qBareme)})</span>
              </li>`;
            })
            .join("");

          const bodyContent =
            ex.inlineGraphVariant !== undefined && ex.inlineGraphVariant !== null
              ? `${exIntroHtml}<div class="kz-graph-split">
                  <ol class="kz-q-list">${qsHtml}</ol>
                  <div class="kz-graph-col">${buildParabolaGraphReadingSvg(
                    ex.inlineGraphVariant
                  )}</div>
                </div>`
              : `${exIntroHtml}<ol class="kz-q-list">${qsHtml}</ol>`;

          if (themeId === "KOUZIBER_SARITH20_CIRCUIT") {
            return `<section class="kz-ex-card kz-ex-circuit">
              <div class="kz-circuit-head">${buildSarith20CircuitHeaderSvg({
                title: exTitle,
                pointsBadge: ptsLabel,
                isRtl: !isFr,
              })}</div>
              ${bodyContent}
            </section>`;
          }

          return `<section class="kz-ex-card">
            <header class="kz-ex-head">
              <span class="kz-ex-title">${
                themeId === "KOUZIBER_ARABESQUE_RIBBON" ? "✎ " : ""
              }${escapeXml(exTitle)}</span>
              <span class="kz-ex-score">(${escapeXml(ptsLabel)})</span>
            </header>
            ${bodyContent}
          </section>`;
        })
        .join("");

      const isPositiveDomainExam = m.exercises.some((ex) =>
        /\]0\s*;\s*\+\\infty\[|\\ln\s*\(?x/i.test(
          ex.questions.map((q) => `${q.textAr} ${q.textFr}`).join(" ")
        )
      );
      const gridBounds = isPositiveDomainExam
        ? { xmin: -2, xmax: 14, ymin: -2, ymax: 12 }
        : { xmin: -7, xmax: 9, ymin: -5, ymax: 7 };

      const gridPageHtml = includeStudentCoordinateGrid
        ? `<div class="kz-page">
            ${
              themeId === "KOUZIBER_SARITH20_CIRCUIT"
                ? `<div class="kz-binder-rings">${[0, 1, 2]
                    .map(
                      () =>
                        `<div class="kz-ring-group">${[0, 1, 2, 3]
                          .map(() => `<span class="kz-ring-hole"></span>`)
                          .join("")}</div>`
                    )
                    .join("")}</div>`
                : ""
            }
            <div class="kz-frame">
              <div class="kz-top-bar">
                <span>${escapeXml(school)}</span>
                <span class="kz-pill">α • β • ε • γ</span>
                <span class="kz-pill">${escapeXml(direction)}</span>
              </div>
              <div class="kz-student-strip" dir="rtl">
                <span><strong>الاسم الكامل :</strong> ..................................................</span>
                <span><strong>الرقم الترتيبي :</strong> .................</span>
                <span><strong>القسم :</strong> .................</span>
              </div>
              <div style="margin-top:6px;text-align:center;font-size:11.5px;font-weight:800;color:#334155">
                ${
                  isFr
                    ? `Annexe Graphique — Repère orthonormé (O, i⃗, j⃗) pour la construction de (C_f)${modelSuffix}`
                    : `ملحق الإنشاء المبياني — معلم متعامد ممنظم (O, i⃗, j⃗) لتمثيل المنحنى (C_f)${modelSuffix}`
                }
              </div>
              <div style="margin-top:8px;flex:1;display:flex;align-items:center;justify-content:center">
                ${buildStudentCoordinateGridSvg({ ...gridBounds, isFr })}
              </div>
              <div class="kz-foot-bar">
                <span class="kz-prof-pill">${escapeXml(prof)}</span>
                <span>${escapeXml(trackLabel)} (${escapeXml(year)})</span>
                <span class="kz-pill">${
                  isFr ? `Annexe Graphique ${m.modelCode}` : `ملحق مبياني ${m.modelCode}`
                }</span>
              </div>
            </div>
          </div>`
        : "";

      return `<div class="kz-page ${
        mIdx < models.length - 1 || includeStudentCoordinateGrid || solutionsHtmlOrModels?.length
          ? "kz-page-break"
          : ""
      }">
        ${
          themeId === "KOUZIBER_ARABESQUE_RIBBON"
            ? `<div class="kz-arabesque-ribbon">❁ ❖ ❁ ❖ ❁ ❖ ❁</div>`
            : themeId === "KOUZIBER_SARITH20_CIRCUIT"
            ? `<div class="kz-binder-rings">${[0, 1, 2]
                .map(
                  () =>
                    `<div class="kz-ring-group">${[0, 1, 2, 3]
                      .map(() => `<span class="kz-ring-hole"></span>`)
                      .join("")}</div>`
                )
                .join("")}</div>`
            : ""
        }
        <div class="kz-frame">
          <div class="kz-top-bar">
            <span class="kz-school">${escapeXml(school)}</span>
            <span class="kz-pill">α &nbsp;•&nbsp; β &nbsp;•&nbsp; π &nbsp;•&nbsp; γ</span>
            <span class="kz-pill">${escapeXml(direction)}</span>
          </div>

          <div class="kz-boxone-grid">
            <div class="kz-boxone kz-dur">${
              isFr ? `Durée : ${escapeXml(durationLabel)}` : `المدة : ${escapeXml(durationLabel)}`
            }</div>
            <div class="kz-boxone kz-main-title">❖ ${escapeXml(docTitleBase)}${escapeXml(
        modelSuffix
      )} ❖</div>
            <div class="kz-boxone kz-track">${escapeXml(trackLabel)}</div>
          </div>

          <div class="kz-note">${escapeXml(headerNote?.trim() || defaultNote)}</div>

          <div class="kz-exercises-stack">
            ${exercisesHtml}
          </div>

          <div class="kz-motto">${escapeXml(motto)}</div>

          <div class="kz-foot-bar">
            <span class="kz-prof-pill">${escapeXml(prof)}</span>
            <span>${isFr ? "Mathématiques" : "مادة الرياضيات"} — ${escapeXml(
        trackLabel
      )} (${escapeXml(year)})</span>
            <span class="kz-pill">${
              isFr
                ? `Modèle ${escapeXml(m.modelCode)} — Page 1 / 1`
                : `النموذج ${m.modelCode === "B" ? "ب" : "أ"} — صفحة 1 / 1`
            }</span>
          </div>
        </div>
      </div>${gridPageHtml}`;
    })
    .join("\n");

  const solutionsPagesHtml = (solutionsHtmlOrModels || [])
    .map(
      (sm, sIdx) => `<div class="kz-page ${
        sIdx < (solutionsHtmlOrModels?.length || 0) - 1 ? "kz-page-break" : ""
      }">
        <div class="kz-frame">
          <div class="kz-top-bar">
            <span class="kz-school">${escapeXml(school)}</span>
            <span class="kz-pill">${
              isFr ? `Corrigé & Barème (${sm.modelCode})` : `عناصر الإجابة وسلم التنقيط (${sm.modelCode})`
            }</span>
            <span class="kz-pill">${escapeXml(year)}</span>
          </div>
          <div class="kz-exercises-stack">
            ${sm.exercises
              .map(
                (ex) => `<section class="kz-ex-card">
                  <header class="kz-ex-head">
                    <span class="kz-ex-title">${escapeXml(ex.title)}</span>
                    <span class="kz-ex-score">(${escapeXml(ex.totalPoints)})</span>
                  </header>
                  <ol class="kz-q-list">
                    ${ex.items
                      .map(
                        (it) => `<li class="kz-q-row">
                          <span class="kz-q-num">${escapeXml(it.qNum)})</span>
                          <span class="kz-q-body">${renderMathProseToVectorHtml(
                            it.solutionText
                          )}</span>
                          <span class="kz-dots"></span>
                          <span class="kz-pts">[${escapeXml(it.bareme)}]</span>
                        </li>`
                      )
                      .join("")}
                  </ol>
                </section>`
              )
              .join("")}
          </div>
          <div class="kz-foot-bar">
            <span class="kz-prof-pill">${escapeXml(prof)}</span>
            <span>${escapeXml(docTitleBase)}</span>
            <span class="kz-pill">${isFr ? "Corrigé Officiel" : "التصحيح الرسمي"}</span>
          </div>
        </div>
      </div>`
    )
    .join("\n");

  return `<!doctype html>
<html lang="${isFr ? "fr" : "ar"}" dir="${dir}">
<head>
  <meta charset="UTF-8"/>
  <title>${escapeXml(docTitleBase)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@600;700;800;900&family=JetBrains+Mono:wght@600;700&display=swap"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"/>
  <style>
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body { margin: 0; padding: 0; background: #ffffff; color: #0f172a; font-family: "Cairo", "Amiri", "Noto Sans", system-ui, sans-serif; }
    .kz-page { width: 210mm; min-height: 295.5mm; padding: 5.5mm 6mm; position: relative; display: flex; flex-direction: column; background: #ffffff; margin: 0 auto; }
    .kz-page-break { page-break-after: always; break-after: page; }
    .kz-frame { flex: 1; border: 1.8px solid ${accent}; border-${isFr ? "left" : "right"}-width: 4.2px; border-radius: 6px; padding: 4.5mm 5mm; display: flex; flex-direction: column; justify-content: space-between; gap: 2.5mm; position: relative; }
    .kz-arabesque-ribbon { position: absolute; top: 5.5mm; bottom: 5.5mm; ${
      isFr ? "left: 0;" : "right: 0;"
    } width: 5mm; background: #6d28d9; color: #ffffff; writing-mode: vertical-rl; text-align: center; font-size: 10px; letter-spacing: 3px; font-weight: 900; display: flex; align-items: center; justify-content: center; border-radius: 3px; }
    .kz-binder-rings { position: absolute; top: 18mm; bottom: 18mm; ${
      isFr ? "left: 1.2mm;" : "right: 1.2mm;"
    } width: 4.5mm; display: flex; flex-direction: column; justify-content: space-around; align-items: center; z-index: 5; pointer-events: none; }
    .kz-ring-group { display: flex; flex-direction: column; gap: 2.2mm; }
    .kz-ring-hole { width: 3.2mm; height: 3.2mm; border-radius: 999px; border: 1.3px solid ${accent}; background: radial-gradient(circle, #ffffff 45%, #cbd5e1 100%); display: block; }
    ${
      themeId === "KOUZIBER_SARITH20_CIRCUIT"
        ? `.kz-q-num { background: #7e22ce; color: #ffffff !important; border-radius: 3px; padding: 0 5px; font-size: 10px; line-height: 1.55; min-width: 18px; text-align: center; box-shadow: 0 1px 2px rgba(0,0,0,0.18); }
           .kz-sub-row .kz-q-num { border-radius: 999px; }`
        : ""
    }
    .kz-top-bar { display: flex; align-items: center; justify-content: space-between; border-bottom: 1.8px solid ${accent}; padding-bottom: 2mm; font-size: 11px; font-weight: 800; color: ${accent}; }
    .kz-pill { background: ${accent}; color: #ffffff; padding: 1.5px 10px; border-radius: 999px; font-size: 10.5px; font-weight: 800; }
    .kz-boxone-grid { display: grid; grid-template-columns: 17% 56% 25%; gap: 1.5%; align-items: stretch; }
    .kz-boxone { background: #f8fafc; border: 1px solid #78350f; border-left: 3px solid #78350f; border-right: 3px solid #78350f; border-radius: 4px; padding: 3px 6px; display: flex; align-items: center; justify-content: center; text-align: center; font-weight: 800; font-size: 11.5px; }
    .kz-dur { color: ${accent}; }
    .kz-main-title { color: #166534; font-size: 12.5px; font-weight: 900; }
    .kz-track { color: #0f172a; }
    .kz-note { text-align: center; font-size: 10px; font-style: italic; color: #78350f; font-weight: 700; margin: -1mm 0 0.5mm; }
    .kz-exercises-stack { flex: 1; display: flex; flex-direction: column; gap: 2.6mm; }
    .kz-ex-card { border: 1.3px solid #0d9488; border-bottom-width: 2.4px; border-radius: 5px; overflow: hidden; background: #ffffff; break-inside: avoid; }
    .kz-ex-circuit { border: none; border-left: 1.5px solid #0f766e; border-right: 2px solid #0f766e; border-bottom: 2.2px solid #0f766e; border-radius: 0; padding-top: 1px; }
    .kz-ex-head { background: #f0fdfa; border-bottom: 1px solid #99f6e4; padding: 3px 9px; display: flex; align-items: center; justify-content: space-between; font-weight: 900; font-size: 12px; }
    .kz-ex-title { color: #1d4ed8; }
    .kz-ex-score { color: #dc2626; font-family: "JetBrains Mono", monospace; font-size: 11.5px; }
    .kz-ex-intro { padding: 4px 10px 3px; font-size: 11.2px; font-weight: 700; color: #0f172a; line-height: 1.48; border-bottom: 0.8px dashed #cbd5e1; background: #f8fafc; }
    .kz-part-banner { list-style: none; margin-top: 3px; padding: 1.5px 7px; display: inline-block; align-self: flex-start; border-radius: 4px; background: #f0fdfa; border: 1px solid #99f6e4; color: #0f766e; font-weight: 900; font-size: 11px; }
    .kz-part-intro { list-style: none; font-size: 11.1px; font-weight: 700; color: #0f172a; padding: 1px 2px 2px; line-height: 1.45; }
    .kz-q-list { list-style: none; margin: 0; padding: 4px 9px 5px; display: flex; flex-direction: column; gap: 3px; font-size: 11.2px; line-height: 1.48; }
    .kz-sub-list { list-style: none; margin: 2px 0 1px; padding-${
      isFr ? "left" : "right"
    }: 14px; display: flex; flex-direction: column; gap: 2.5px; }
    .kz-q-block { display: flex; flex-direction: column; gap: 2px; }
    .kz-q-row { display: flex; align-items: baseline; gap: 5px; }
    .kz-q-num { font-weight: 900; color: ${accent}; flex-shrink: 0; min-width: 16px; }
    .kz-q-body { flex: 0 1 auto; }
    .kz-dots { flex: 1 1 12px; border-bottom: 1.2px dotted #94a3b8; margin: 0 4px; transform: translateY(-3px); min-width: 12px; }
    .kz-pts { font-weight: 900; color: #1d4ed8; font-size: 10.5px; flex-shrink: 0; white-space: nowrap; }
    .kz-multicol { display: grid; gap: 4px 14px; padding: 2px 16px 2px; border-top: 0.5px dashed #e2e8f0; }
    .kz-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .kz-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .kz-col-item { font-size: 11px; }
    .kz-graph-split { display: grid; grid-template-columns: 64% 35%; gap: 1%; align-items: center; padding-right: 4px; }
    .kz-student-strip { display: flex; justify-content: space-between; font-size: 11.5px; padding: 5px 4px; border-bottom: 2px double #334155; }
    .kz-motto { text-align: center; font-size: 10.5px; font-weight: 900; color: ${accent}; }
    .kz-foot-bar { display: flex; align-items: center; justify-content: space-between; border-top: 1.8px solid ${accent}; padding-top: 2mm; font-size: 10.5px; font-weight: 800; color: ${accent}; }
    .kz-prof-pill { border: 1.3px solid ${accent}; background: #faf5ff; padding: 1px 9px; border-radius: 999px; }
    .katex, .katex-inline-math, .katex-display-block { direction: ltr !important; unicode-bidi: isolate !important; }
    .katex { font-size: 1.03em !important; }
  </style>
</head>
<body>
${pagesHtml}
${solutionsPagesHtml}
</body>
</html>`;
}

export function triggerKouziberVectorPrint(
  doc: KouziberAuthenticDocumentInput
): void {
  const html = buildKouziberVectorPrintHtml(doc);
  printHtmlDocument(html, { withMathStyles: true });
}

/**
 * يبني ديباجة XeLaTeX/LaTeX نظيفة ومستقلة 100% لقوالب الأستاذ قزيبر إبراهيم
 * (تعمل على Overleaf وأي توزيعة TeX Live بدون صور خارجية ولا خطوط مفقودة)
 */
export function buildKouziberAuthenticLatexPreamble(params: {
  themeId: KouziberAuthenticThemeId;
  school: string;
  direction: string;
  prof: string;
  trackLabel: string;
  year: string;
  isPureFr: boolean;
  docLang: "AR" | "FR" | "BILINGUAL";
  isDualModelAB: boolean;
}): string {
  const {
    themeId,
    school,
    direction,
    prof,
    trackLabel,
    year,
    isPureFr,
    docLang,
    isDualModelAB,
  } = params;

  const mainColorRgb =
    themeId === "KOUZIBER_SARITH20_CIRCUIT"
      ? "15, 118, 110"
      : themeId === "KOUZIBER_ARABESQUE_RIBBON"
      ? "109, 40, 217"
      : "126, 34, 206";

  const langBlock = isPureFr
    ? `\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}`
    : `\\usepackage{fontspec}
\\usepackage{polyglossia}
\\providecommand\\UseMathForPositioningText{}
${
  docLang === "AR"
    ? "\\setmainlanguage{arabic}\n\\setotherlanguage{french}"
    : "\\setmainlanguage{french}\n\\setotherlanguage{arabic}"
}
\\newfontfamily\\arabicfont[Script=Arabic]{Amiri}
\\newfontfamily\\arabicfonttt[Script=Arabic]{Amiri}
\\newfontfamily\\maghribititlefont[Script=Arabic]{Amiri}`;

  const pageModelLabel = isDualModelAB
    ? isPureFr
      ? "Modèle \\ifnum\\value{page}=1 A\\else B\\fi\\ --- Page 1 / 1"
      : docLang === "AR"
      ? "النموذج \\ifnum\\value{page}=1 أ\\else ب\\fi"
      : "Modèle \\ifnum\\value{page}=1 A\\else B\\fi"
    : isPureFr
    ? "Page \\thepage"
    : "صفحة \\thepage";

  const sarith20SpineRingsTikz =
    themeId === "KOUZIBER_SARITH20_CIRCUIT"
      ? `\n  \\foreach \\pos in {0.22, 0.5, 0.78} {
    \\foreach \\j in {-0.45, -0.15, 0.15, 0.45} {
      \\filldraw[fill=white, draw=mainpurple, line width=0.8pt] ([xshift=0.32cm, yshift=\\j cm]$(current page.north west)!\\pos!(current page.south west)$) circle (0.11cm);
    }
  }`
      : "";

  const sarith20SineWaveFootTikz =
    themeId === "KOUZIBER_SARITH20_CIRCUIT"
      ? `\n  \\begin{scope}[shift={([xshift=-2.3cm, yshift=0.75cm]current page.south east)}, scale=0.14]
    \\draw[line width=1pt, orange!90!black, smooth, samples=120, domain=-6.28:6.28] plot(\\x, {sin(\\x r)});
    \\draw[line width=1pt, cyan!80!blue, smooth, samples=120, domain=-6.28:6.28] plot(\\x, {-sin(\\x r)});
  \\end{scope}`
      : "";

  return `% ============================================================================
% Kouziber Authentic DS Preamble (${themeId}) — 100% Portable (Overleaf Ready)
% ============================================================================
\\documentclass[10.5pt,a4paper]{article}
\\usepackage[a4paper, top=1.85cm, bottom=1.35cm, left=1cm, right=1cm, headheight=1.25cm]{geometry}
${langBlock}
\\usepackage{amsmath,amsfonts,amssymb,mathrsfs}
\\usepackage{xcolor,multicol,enumitem,fancyhdr}
\\usepackage{tikz}
\\usetikzlibrary{calc,shapes.geometric,backgrounds}
\\usepackage[most]{tcolorbox}

\\definecolor{mainpurple}{RGB}{${mainColorRgb}}
\\definecolor{mainblue}{RGB}{29, 78, 216}
\\definecolor{mainteal}{RGB}{13, 148, 136}
\\definecolor{col3}{RGB}{46, 92, 6}
\\definecolor{darkbrown}{RGB}{120, 53, 15}

\\providecommand{\\R}{\\mathbb{R}}
\\providecommand{\\N}{\\mathbb{N}}
\\providecommand{\\Z}{\\mathbb{Z}}
\\providecommand{\\D}{\\mathbb{D}}
\\providecommand{\\Q}{\\mathbb{Q}}
\\providecommand{\\C}{\\mathbb{C}}

\\pagestyle{fancy}
\\fancyhf{}
\\renewcommand{\\headrulewidth}{0pt}
\\renewcommand{\\footrulewidth}{0pt}

\\chead{%
\\begin{tikzpicture}[remember picture, overlay]
  \\draw[line width=1.4pt, mainpurple] ([xshift=1cm, yshift=-1.42cm]current page.north west) -- ([xshift=-1cm, yshift=-1.42cm]current page.north east);
  \\node[anchor=west, font=\\bfseries\\footnotesize, text=mainpurple] at ([xshift=1.1cm, yshift=-1.02cm]current page.north west) {${school}};
  \\node[anchor=center, fill=mainpurple, text=white, rounded corners=6pt, inner xsep=8pt, inner ysep=1.5pt, font=\\bfseries\\footnotesize] at ([yshift=-1.02cm]current page.north) {$\\alpha \\quad \\bullet \\quad \\beta \\quad \\bullet \\quad \\epsilon \\quad \\bullet \\quad \\gamma$};
  \\node[anchor=east, fill=mainpurple, text=white, rounded corners=8pt, inner xsep=10pt, inner ysep=1.5pt, font=\\bfseries\\footnotesize] at ([xshift=-1.1cm, yshift=-1.02cm]current page.north east) {${direction}};
  \\draw[line width=1.4pt, mainpurple, rounded corners=3pt] ([xshift=0.55cm, yshift=-0.45cm]current page.north west) rectangle ([xshift=-0.55cm, yshift=0.45cm]current page.south east);
  \\draw[line width=3.2pt, mainpurple] ([xshift=0.55cm, yshift=-0.45cm]current page.north west) -- ([xshift=0.55cm, yshift=0.45cm]current page.south west);${sarith20SpineRingsTikz}
\\end{tikzpicture}%
}

\\cfoot{%
\\begin{tikzpicture}[remember picture, overlay]
  \\draw[line width=1.4pt, mainpurple] ([xshift=1cm, yshift=1.12cm]current page.south west) -- ([xshift=-1cm, yshift=1.12cm]current page.south east);
  \\node[anchor=west, draw=mainpurple, fill=mainpurple!5, text=mainpurple, rounded corners=8pt, inner xsep=8pt, inner ysep=1.5pt, line width=0.9pt, font=\\bfseries\\footnotesize] at ([xshift=1.1cm, yshift=0.75cm]current page.south west) {${prof}};
  \\node[anchor=center, text=mainpurple, font=\\bfseries\\footnotesize] at ([yshift=0.75cm]current page.south) {${trackLabel} (${year})};${sarith20SineWaveFootTikz}
  \\node[anchor=east, fill=mainpurple, text=white, rounded corners=3pt, inner xsep=8pt, inner ysep=1.5pt, font=\\bfseries\\footnotesize] at ([xshift=-1.1cm, yshift=0.75cm]current page.south east) {${pageModelLabel}};
\\end{tikzpicture}%
}

\\newtcolorbox{boxone}{
  enhanced, colback=gray!3, colframe=darkbrown, boxrule=0.7pt,
  leftrule=2.2pt, rightrule=2.2pt, arc=2pt,
  top=2.5pt, bottom=2.5pt, left=3pt, right=3pt,
  fontupper=\\bfseries\\small
}

\\newtcolorbox{exoBox}[1]{
  enhanced, breakable, colback=white, colframe=mainteal,
  boxrule=1pt, bottomrule=1.8pt, arc=3pt,
  top=3.5pt, bottom=3.5pt, left=6pt, right=6pt,
  before skip=0.14cm, after skip=0.12cm,
  colbacktitle=mainteal!10, coltitle=mainblue,
  fonttitle=\\bfseries\\normalsize,
  title={#1}
}

\\newtcolorbox{problemeComplexeBox}[1]{
  enhanced, breakable, colback=white, colframe=mainpurple,
  boxrule=1.1pt, bottomrule=2pt, arc=3pt,
  top=4pt, bottom=4pt, left=6pt, right=6pt,
  before skip=0.16cm, after skip=0.14cm,
  colbacktitle=mainpurple!10, coltitle=mainpurple!90!black,
  fonttitle=\\bfseries\\normalsize,
  title={#1}
}

\\setlength{\\parindent}{0em}
\\everymath{\\displaystyle}`;
}

/**
 * يبني الترويسة الثلاثية الرشيقة (boxone × 3) المطابقة لفرض الأستاذ قزيبر إبراهيم المزدوج
 */
export function buildKouziberBoxoneCartoucheLatex(params: {
  durationLabel: string;
  docTitle: string;
  trackShortLabel: string;
  headerNote: string;
  isAr: boolean;
}): string {
  const { durationLabel, docTitle, trackShortLabel, headerNote, isAr } = params;
  const durPrefix = isAr ? "المدة :" : "Durée :";
  return `\\noindent
\\begin{minipage}[t]{0.17\\textwidth}
  \\begin{boxone}
    \\centering
    \\textcolor{mainpurple}{${durPrefix} ${durationLabel}}
  \\end{boxone}
\\end{minipage}\\hfill
\\begin{minipage}[t]{0.55\\textwidth}
  \\begin{boxone}
    \\centering
    \\textcolor{col3}{${docTitle}}
  \\end{boxone}
\\end{minipage}\\hfill
\\begin{minipage}[t]{0.25\\textwidth}
  \\begin{boxone}
    \\centering
    ${trackShortLabel}
  \\end{boxone}
\\end{minipage}

\\vspace{0.05cm}
\\begin{center}
  \\footnotesize\\itshape\\textcolor{darkbrown}{${headerNote}}
\\end{center}
\\vspace{-0.2cm}`;
}
