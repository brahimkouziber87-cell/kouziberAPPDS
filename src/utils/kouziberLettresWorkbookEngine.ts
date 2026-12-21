/**
 * محرك كراسة سلك الآداب والعلوم الإنسانية التفاعلية (نسخة التلميذ / نسخة الأستاذ)
 * Kouziber Authentic Arts & Humanities (TCLSH · 1BAC_LETTRES · 2BAC_LETTRES) Workbook Engine
 *
 * يُحاكي بدقة كراسة الأستاذ إبراهيم قزيبر («المتتاليات العددية — أولى باك آداب وعلوم إنسانية»):
 * - نسخة التلميذ (\proffalse): فراغات منقطة داخل السطر (\trou) وأسطر منقطة للإجابة (\lignes / \zoneReponse).
 * - نسخة الأستاذ (\proftrue): حلول الفراغات والتمارين باللون القرمزي الأحمر + صناديق «توجيه للأستاذ» (\begin{profnote}).
 * - تصدير XeLaTeX مستقل ومحمول 100% لـ Overleaf بدون أي صور أو حزم خارجية غير قياسية، مع إطار الصفحة المتناوب (أزرق/أحمر).
 */

import katex from "katex";
import { printHtmlDocument } from "./planning14208Print";
import { sanitizeMathHtml } from "./htmlSanitizer";
import {
  LettresBlockKind,
  LettresFigureKind,
  LettresWorkbookBlock,
  LettresWorkbookChapter,
} from "../data/kouziberLettresWorkbookBank";

export function isKouziberLettresWorkbookTemplate(
  id?: string | null
): id is "KOUZIBER_LETTRES_WORKBOOK" {
  return id === "KOUZIBER_LETTRES_WORKBOOK";
}

export function isArtsAndHumanitiesTrack(trackCode?: string | null): boolean {
  return /^(?:TCLSH|1BAC_LETTRES|2BAC_LETTRES)$/i.test(String(trackCode || ""));
}

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function getLettresBlockMeta(
  kind: LettresBlockKind,
  isAr: boolean,
  counter?: number
): {
  label: string;
  borderHex: string;
  bgHex: string;
  badgeBgHex: string;
  badgeTextHex: string;
  latexEnv: string;
} {
  const numSuffix = counter ? ` ${counter}` : "";
  switch (kind) {
    case "ACT":
      return {
        label: isAr ? `نشاط${numSuffix}` : `Activité${numSuffix}`,
        borderHex: "#ec4899",
        bgHex: "#fdf2f8",
        badgeBgHex: "#db2777",
        badgeTextHex: "#ffffff",
        latexEnv: "act",
      };
    case "DEFI":
      return {
        label: isAr ? "تعريف" : "Définition",
        borderHex: "#dc143c",
        bgHex: "#fff5f5",
        badgeBgHex: "#dc143c",
        badgeTextHex: "#ffffff",
        latexEnv: "defi",
      };
    case "PROPO":
      return {
        label: isAr ? "خاصية" : "Propriété",
        borderHex: "#007a74",
        bgHex: "#f0fdfa",
        badgeBgHex: "#007a74",
        badgeTextHex: "#ffffff",
        latexEnv: "propo",
      };
    case "THEO":
      return {
        label: isAr ? "مبرهنة" : "Théorème",
        borderHex: "#dc143c",
        bgHex: "#f0fdf4",
        badgeBgHex: "#dc143c",
        badgeTextHex: "#ffffff",
        latexEnv: "theo",
      };
    case "REMA":
      return {
        label: isAr ? "ملاحظة" : "Remarque",
        borderHex: "#d97706",
        bgHex: "#fffbeb",
        badgeBgHex: "#f59e0b",
        badgeTextHex: "#0f172a",
        latexEnv: "rema",
      };
    case "METH":
      return {
        label: isAr ? "طريقة" : "Méthode",
        borderHex: "#544a4d",
        bgHex: "#f8fafc",
        badgeBgHex: "#544a4d",
        badgeTextHex: "#ffffff",
        latexEnv: "meth",
      };
    case "EXMPL":
      return {
        label: isAr ? "مثال" : "Exemple",
        borderHex: "#007a74",
        bgHex: "#f0fdfa",
        badgeBgHex: "#0f172a",
        badgeTextHex: "#ffffff",
        latexEnv: "exmpl",
      };
    case "APP":
      return {
        label: isAr ? `تطبيق${numSuffix}` : `Application${numSuffix}`,
        borderHex: "#059669",
        bgHex: "#ecfdf5",
        badgeBgHex: "#10b981",
        badgeTextHex: "#0f172a",
        latexEnv: "app",
      };
  }
}

/**
 * الخطاطات البيانية المتجهية (Pure Vector SVG) المخصصة لسلك الآداب والعلوم الإنسانية
 */
export function buildLettresPedagogicalFigureSvg(
  kind: LettresFigureKind,
  isAr: boolean
): string {
  switch (kind) {
    case "DISCRETE_SEQUENCES_PLOT": {
      const titleInc = isAr
        ? "متتالية تزايدية (u_n = n + 1)"
        : "Suite croissante (u_n = n + 1)";
      const titleDec = isAr
        ? "متتالية تناقصية (v_n = 4 × (0,5)^n)"
        : "Suite décroissante (v_n = 4 × (0,5)^n)";
      const incPts = [0, 1, 2, 3, 4, 5].map((n) => ({
        x: 34 + n * 28,
        y: 142 - (n + 1) * 19,
      }));
      const decPts = [0, 1, 2, 3, 4, 5].map((n) => ({
        x: 244 + n * 28,
        y: 142 - 4 * Math.pow(0.5, n) * 24,
      }));
      return `<svg viewBox="0 0 420 172" class="w-full max-w-[430px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg" dir="ltr">
        <rect x="3" y="3" width="414" height="166" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        <line x1="210" y1="14" x2="210" y2="158" stroke="#e2e8f0" stroke-width="1.4"/>
        <!-- يسار: متتالية تزايدية -->
        <text x="108" y="19" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1e3a8a">${escapeXml(titleInc)}</text>
        <line x1="22" y1="142" x2="192" y2="142" stroke="#334155" stroke-width="1.4"/>
        <line x1="34" y1="154" x2="34" y2="26" stroke="#334155" stroke-width="1.4"/>
        <polyline fill="none" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="4,3" points="${incPts
          .map((p) => `${p.x},${p.y}`)
          .join(" ")}"/>
        ${incPts
          .map(
            (p, n) =>
              `<circle cx="${p.x}" cy="${p.y}" r="3.6" fill="#1d4ed8"/><text x="${p.x}" y="156" text-anchor="middle" font-size="9" fill="#475569">${n}</text>`
          )
          .join("")}
        <text x="195" y="145" font-size="9.5" font-weight="700" fill="#0f172a">n</text>
        <text x="24" y="32" font-size="9.5" font-weight="700" fill="#1d4ed8">u_n</text>
        <!-- يمين: متتالية تناقصية -->
        <text x="316" y="19" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">${escapeXml(titleDec)}</text>
        <line x1="232" y1="142" x2="402" y2="142" stroke="#334155" stroke-width="1.4"/>
        <line x1="244" y1="154" x2="244" y2="26" stroke="#334155" stroke-width="1.4"/>
        <polyline fill="none" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="4,3" points="${decPts
          .map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`)
          .join(" ")}"/>
        ${decPts
          .map(
            (p, n) =>
              `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(
                1
              )}" r="3.6" fill="#dc143c"/><text x="${p.x}" y="156" text-anchor="middle" font-size="9" fill="#475569">${n}</text>`
          )
          .join("")}
        <text x="404" y="145" font-size="9.5" font-weight="700" fill="#0f172a">n</text>
        <text x="233" y="32" font-size="9.5" font-weight="700" fill="#dc143c">v_n</text>
      </svg>`;
    }

    case "HOMOGRAPHIC_HYPERBOLA_PLOT": {
      // g(x) = (2x - 1)/(x - 1), asymptotes x = 1, y = 2. Origin (150, 110), scale 24
      const branchLeft: string[] = [];
      const branchRight: string[] = [];
      for (let i = -35; i <= 7; i++) {
        const x = i * 0.1;
        const y = (2 * x - 1) / (x - 1);
        if (y >= -2.5 && y <= 4.2) {
          branchLeft.push(`${(150 + x * 24).toFixed(1)},${(110 - y * 22).toFixed(1)}`);
        }
      }
      for (let i = 13; i <= 50; i++) {
        const x = i * 0.1;
        const y = (2 * x - 1) / (x - 1);
        if (y >= -2.5 && y <= 4.6) {
          branchRight.push(`${(150 + x * 24).toFixed(1)},${(110 - y * 22).toFixed(1)}`);
        }
      }
      return `<svg viewBox="0 0 340 165" class="w-full max-w-[340px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg" dir="ltr">
        <rect x="4" y="4" width="332" height="157" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="20" y1="110" x2="315" y2="110" stroke="#334155" stroke-width="1.3"/>
        <line x1="150" y1="152" x2="150" y2="14" stroke="#334155" stroke-width="1.3"/>
        <!-- المقاربان x = 1 (px=174) و y = 2 (py=66) -->
        <line x1="174" y1="152" x2="174" y2="14" stroke="#dc143c" stroke-width="1.5" stroke-dasharray="5,3"/>
        <line x1="20" y1="66" x2="315" y2="66" stroke="#059669" stroke-width="1.5" stroke-dasharray="5,3"/>
        <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${branchLeft.join(" ")}"/>
        <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${branchRight.join(" ")}"/>
        <text x="180" y="25" font-size="10.5" font-weight="800" fill="#dc143c">x = 1</text>
        <text x="276" y="59" font-size="10.5" font-weight="800" fill="#059669">y = 2</text>
        <text x="235" y="34" font-size="11" font-weight="800" fill="#1d4ed8">(Cf)</text>
      </svg>`;
    }

    case "COUNTING_TREE_DIAGRAM": {
      const rootLbl = isAr ? "الاختيار" : "Choix";
      const r1 = isAr ? "رواية 1..4" : "Roman 1..4";
      const p1 = isAr ? "ديوان 1..3" : "Poésie 1..3";
      return `<svg viewBox="0 0 330 140" class="w-full max-w-[320px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="322" height="132" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <circle cx="48" cy="70" r="6" fill="#dc143c"/>
        <text x="48" y="92" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">${escapeXml(rootLbl)}</text>
        <line x1="54" y1="70" x2="145" y2="34" stroke="#1d4ed8" stroke-width="1.7"/>
        <line x1="54" y1="70" x2="145" y2="70" stroke="#1d4ed8" stroke-width="1.7"/>
        <line x1="54" y1="70" x2="145" y2="106" stroke="#1d4ed8" stroke-width="1.7" stroke-dasharray="4,2"/>
        <rect x="145" y="22" width="66" height="22" rx="5" fill="#dbeafe" stroke="#1d4ed8"/>
        <text x="178" y="37" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">${escapeXml(r1)}</text>
        <line x1="211" y1="33" x2="262" y2="19" stroke="#059669" stroke-width="1.5"/>
        <line x1="211" y1="33" x2="262" y2="33" stroke="#059669" stroke-width="1.5"/>
        <line x1="211" y1="33" x2="262" y2="47" stroke="#059669" stroke-width="1.5"/>
        <text x="292" y="37" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065f46">${escapeXml(p1)}</text>
        <text x="215" y="102" text-anchor="middle" font-size="11.5" font-weight="900" fill="#dc143c">4 × 3 = 12</text>
      </svg>`;
    }

    case "LN_EXP_CURVES_PLOT": {
      // Origin (130, 115), scale 28
      const expPts: string[] = [];
      const lnPts: string[] = [];
      for (let i = -28; i <= 15; i++) {
        const x = i * 0.1;
        const y = Math.exp(x);
        if (y <= 3.6) {
          expPts.push(`${(130 + x * 28).toFixed(1)},${(115 - y * 28).toFixed(1)}`);
        }
      }
      for (let i = 1; i <= 42; i++) {
        const x = i * 0.1;
        const y = Math.log(x);
        if (y >= -1.4 && y <= 2.5) {
          lnPts.push(`${(130 + x * 28).toFixed(1)},${(115 - y * 28).toFixed(1)}`);
        }
      }
      return `<svg viewBox="0 0 320 165" class="w-full max-w-[320px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg" dir="ltr">
        <rect x="4" y="4" width="312" height="157" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="25" y1="115" x2="295" y2="115" stroke="#334155" stroke-width="1.3"/>
        <line x1="130" y1="152" x2="130" y2="14" stroke="#334155" stroke-width="1.3"/>
        <line x1="92" y1="153" x2="232" y2="13" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,3"/>
        <polyline fill="none" stroke="#dc143c" stroke-width="2.2" points="${expPts.join(" ")}"/>
        <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${lnPts.join(" ")}"/>
        <text x="186" y="28" font-size="11" font-weight="800" fill="#dc143c">y = e^x</text>
        <text x="248" y="75" font-size="11" font-weight="800" fill="#1d4ed8">y = ln(x)</text>
        <text x="236" y="24" font-size="9.5" fill="#64748b">y = x</text>
      </svg>`;
    }

    case "STATISTICS_BAR_CHART": {
      const bars = [
        { x: "1", n: 4, h: 44 },
        { x: "2", n: 8, h: 88 },
        { x: "3", n: 5, h: 55 },
        { x: "4", n: 3, h: 33 },
      ];
      return `<svg viewBox="0 0 320 155" class="w-full max-w-[310px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg" dir="ltr">
        <rect x="4" y="4" width="312" height="147" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="42" y1="126" x2="285" y2="126" stroke="#334155" stroke-width="1.4"/>
        <line x1="42" y1="130" x2="42" y2="20" stroke="#334155" stroke-width="1.4"/>
        ${bars
          .map((b, idx) => {
            const bx = 68 + idx * 52;
            const by = 126 - b.h;
            return `<rect x="${bx}" y="${by}" width="28" height="${b.h}" rx="3" fill="${
              idx === 1 ? "#dc143c" : "#3b82f6"
            }"/>
            <text x="${bx + 14}" y="${by - 4}" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">${
              b.n
            }</text>
            <text x="${bx + 14}" y="140" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${
              b.x
            }</text>`;
          })
          .join("")}
      </svg>`;
    }
  }
}

/**
 * الخطاطات المتجهية بلغة TikZ المحمولة 100% لملفات XeLaTeX / Overleaf
 */
export function buildLettresPedagogicalFigureTikz(
  kind: LettresFigureKind,
  isAr: boolean
): string {
  switch (kind) {
    case "DISCRETE_SEQUENCES_PLOT": {
      const lblInc = isAr ? "متتالية تزايدية" : "Suite croissante";
      const lblDec = isAr ? "متتالية تناقصية" : "Suite décroissante";
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.68]
  \\draw[->] (-0.3,0) -- (5.5,0) node[right] {$n$};
  \\draw[->] (0,-0.3) -- (0,3.4) node[above] {$u_n$};
  \\draw[dashed, blue!60] (0,0.5) -- (1,1.0) -- (2,1.5) -- (3,2.0) -- (4,2.5) -- (5,3.0);
  \\foreach \\n/\\y in {0/0.5,1/1.0,2/1.5,3/2.0,4/2.5,5/3.0} {
    \\fill[blue!80!black] (\\n,\\y) circle (2.4pt);
  }
  \\node[above] at (2.5,3.2) {\\small \\textbf{${lblInc}}};
  \\begin{scope}[xshift=7.8cm]
    \\draw[->] (-0.3,0) -- (5.5,0) node[right] {$n$};
    \\draw[->] (0,-0.3) -- (0,3.4) node[above] {$v_n$};
    \\draw[dashed, red!60] (0,2.8) -- (1,1.4) -- (2,0.7) -- (3,0.35) -- (4,0.18) -- (5,0.09);
    \\foreach \\n/\\y in {0/2.8,1/1.4,2/0.7,3/0.35,4/0.18,5/0.09} {
      \\fill[red!80!black] (\\n,\\y) circle (2.4pt);
    }
    \\node[above] at (2.5,3.2) {\\small \\textbf{${lblDec}}};
  \\end{scope}
\\end{tikzpicture}
\\end{center}`;
    }

    case "HOMOGRAPHIC_HYPERBOLA_PLOT":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.62]
  \\draw[->] (-2.5,0) -- (4.2,0) node[right] {$x$};
  \\draw[->] (0,-1.8) -- (0,4.2) node[above] {$y$};
  \\draw[dashed, red!80!black, thick] (1,-1.8) -- (1,4.2) node[above right] {$x=1$};
  \\draw[dashed, teal!80!black, thick] (-2.5,2) -- (4.2,2) node[right] {$y=2$};
  \\draw[domain=-2.3:0.62, smooth, very thick, blue!80!black] plot (\\x,{(2*\\x-1)/(\\x-1)});
  \\draw[domain=1.45:4.0, smooth, very thick, blue!80!black] plot (\\x,{(2*\\x-1)/(\\x-1)});
\\end{tikzpicture}
\\end{center}`;

    case "COUNTING_TREE_DIAGRAM":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.72]
  \\fill[red!80!black] (0,0) circle (2.5pt);
  \\draw[thick, blue!80!black] (0,0) -- (2.2,1.1) node[right] {$R_1$};
  \\draw[thick, blue!80!black] (0,0) -- (2.2,0) node[right] {$R_2$};
  \\draw[thick, dashed, blue!80!black] (0,0) -- (2.2,-1.1) node[right] {$R_4$};
  \\draw[thick, teal!80!black] (2.9,1.1) -- (4.6,1.55) node[right] {$P_1$};
  \\draw[thick, teal!80!black] (2.9,1.1) -- (4.6,1.1) node[right] {$P_2$};
  \\draw[thick, teal!80!black] (2.9,1.1) -- (4.6,0.65) node[right] {$P_3$};
  \\node at (4.2,-0.8) {$4 \\times 3 = 12$};
\\end{tikzpicture}
\\end{center}`;

    case "LN_EXP_CURVES_PLOT":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.68]
  \\draw[->] (-2.2,0) -- (3.4,0) node[right] {$x$};
  \\draw[->] (0,-1.6) -- (0,3.4) node[above] {$y$};
  \\draw[dashed, gray] (-1.4,-1.4) -- (2.8,2.8);
  \\draw[domain=-2.0:1.15, smooth, very thick, red!80!black] plot (\\x,{exp(\\x)}) node[right] {$e^x$};
  \\draw[domain=0.22:3.2, smooth, very thick, blue!80!black] plot (\\x,{ln(\\x)}) node[right] {$\\ln(x)$};
\\end{tikzpicture}
\\end{center}`;

    case "STATISTICS_BAR_CHART":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.65]
  \\draw[->] (0,0) -- (5.4,0) node[right] {$x_i$};
  \\draw[->] (0,0) -- (0,4.5) node[above] {$n_i$};
  \\fill[blue!70] (0.8,0) rectangle (1.3,2.0) node[above, black] {$4$};
  \\fill[red!75!black] (2.0,0) rectangle (2.5,4.0) node[above, black] {$8$};
  \\fill[blue!70] (3.2,0) rectangle (3.7,2.5) node[above, black] {$5$};
  \\fill[blue!70] (4.4,0) rectangle (4.9,1.5) node[above, black] {$3$};
\\end{tikzpicture}
\\end{center}`;
  }
}

function renderKatexSafe(tex: string, displayMode: boolean): string {
  const normalized = tex
    .replace(/\\mathscr\{([A-Za-z])\}/g, "\\mathcal{$1}")
    .trim();
  try {
    return katex.renderToString(normalized, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return `<code>${escapeXml(tex)}</code>`;
  }
}

/**
 * يصيّر سطراً واحداً (مع دعم الفراغات {{trou:...}} حسب نسخة التلميذ أو نسخة الأستاذ)
 */
export function renderLettresWorkbookInlineHtml(
  raw: string,
  isProfEdition: boolean
): string {
  if (!raw) return "";
  // أولاً نفكك علامات الفراغ {{trou:...}}
  const trouSegments = String(raw).split(/\{\{trou:([\s\S]*?)\}\}/g);
  const html = trouSegments
    .map((seg, idx) => {
      if (idx % 2 === 1) {
        if (!isProfEdition) {
          return `<span class="inline-block min-w-[74px] border-b-2 border-dotted border-slate-600 mx-1 align-baseline select-none">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>`;
        }
        return `<span class="font-black text-rose-700 bg-rose-50/90 px-1.5 py-0.2 rounded border border-rose-200 mx-0.5">${renderPureMathAndBoldSegment(
          seg
        )}</span>`;
      }
      return renderPureMathAndBoldSegment(seg);
    })
    .join("");
  return sanitizeMathHtml(html);
}

function renderPureMathAndBoldSegment(seg: string): string {
  const parts = seg.split(/\$([^$]+)\$/g);
  return parts
    .map((part, idx) => {
      if (idx % 2 === 1) {
        return renderKatexSafe(part, false);
      }
      return escapeXml(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    })
    .join("");
}

/**
 * يصيّر نصاً متعدد الأسطر يتضمن $$...$$ و $...$ وقوائم وفراغات {{trou:...}}
 */
export function renderLettresWorkbookRichHtml(
  raw: string,
  isProfEdition: boolean
): string {
  if (!raw) return "";
  const displayBlocks = String(raw).split(/\$\$([\s\S]+?)\$\$/g);
  const html = displayBlocks
    .map((chunk, idx) => {
      if (idx % 2 === 1) {
        return `<div class="my-1.5 text-center overflow-x-auto">${renderKatexSafe(
          chunk,
          true
        )}</div>`;
      }
      const lines = chunk.split("\n").filter((l) => l.trim().length > 0);
      return lines
        .map((line) => {
          const trimmed = line.trim();
          if (trimmed.startsWith("- ") || trimmed.startsWith("• ")) {
            return `<div class="flex items-start gap-1.5 my-0.5"><span class="text-rose-700 font-black">•</span><span>${renderLettresWorkbookInlineHtml(
              trimmed.slice(2),
              isProfEdition
            )}</span></div>`;
          }
          return `<p class="my-1 leading-relaxed">${renderLettresWorkbookInlineHtml(
            trimmed,
            isProfEdition
          )}</p>`;
        })
        .join("");
    })
    .join("");
  return sanitizeMathHtml(html);
}

/**
 * يولد الأسطر المنقطة المخصصة لكتابة التلميذ في نسخة التلميذ (\lignes{N})
 */
export function renderLettresDottedLinesHtml(linesCount: number = 4): string {
  const safeCount = Math.max(2, Math.min(10, linesCount));
  return `<div class="space-y-2.5 py-1.5 select-none" aria-label="zone-reponse-eleve">
    ${Array.from({ length: safeCount })
      .map(
        () =>
          `<div style="border-bottom:1.5px dotted #64748b;height:20px;width:100%;"></div>`
      )
      .join("")}
  </div>`;
}

/**
 * يحول النص المحتوي على {{trou:...}} وتنسيق **عريض** إلى أوامر LaTeX (\trou[2.8cm]{...})
 */
function convertLettresTextToLatex(raw: string): string {
  const withTrou = String(raw || "").replace(
    /\{\{trou:([\s\S]*?)\}\}/g,
    (_, ans: string) => `\\trou[2.8cm]{${ans.trim()}}`
  );
  const lines = withTrou
    .split("\n")
    .map((line) => line.replace(/\*\*([^*]+)\*\*/g, "\\textbf{$1}").trim())
    .filter(Boolean);

  const out: string[] = [];
  let inList = false;
  for (const line of lines) {
    if (line.startsWith("- ") || line.startsWith("• ")) {
      if (!inList) {
        out.push("\\begin{itemize}");
        inList = true;
      }
      out.push(`  \\item ${line.slice(2).trim()}`);
    } else {
      if (inList) {
        out.push("\\end{itemize}");
        inList = false;
      }
      out.push(line);
    }
  }
  if (inList) {
    out.push("\\end{itemize}");
  }
  return out.join("\n\n");
}

export interface BuildKouziberLettresWorkbookParams {
  chapter: LettresWorkbookChapter;
  isProfEdition: boolean;
  includeSeriesWithCours: boolean;
  seriesOnly?: boolean;
  school: string;
  direction: string;
  prof: string;
  trackLabel: string;
  year: string;
  isAr: boolean;
  isPureFr: boolean;
  targetExerciseCount?: number;
}

/**
 * يولد ملف XeLaTeX الأصيل لكراسة سلك الآداب (بمفتاح \newif\ifprof المدمج وإطار الصفحات المتناوب أزرق/أحمر)
 * مستقل 100% ومحمول على Overleaf بدون أي ملفات خارجية أو خطوط مفقودة.
 */
export function buildKouziberLettresWorkbookLatex(
  params: BuildKouziberLettresWorkbookParams
): string {
  const {
    chapter,
    isProfEdition,
    includeSeriesWithCours,
    seriesOnly = false,
    school,
    direction,
    prof,
    trackLabel,
    year,
    isAr,
    isPureFr,
    targetExerciseCount,
  } = params;

  const cleanArMeta = (val: string, fallbackAr: string) => {
    if (!isAr) return val;
    if (/[A-Za-zéèà]{5,} (de|du|la|le|des|et|en) [A-Za-zéèà]{3,}/i.test(val)) {
      return fallbackAr;
    }
    return val;
  };
  const safeDirection = cleanArMeta(direction, "المديرية الإقليمية لوزارة التربية الوطنية");
  const safeSchool = cleanArMeta(school, "الثانوية التأهيلية");
  const safeProf = cleanArMeta(prof, "إبراهيم قزيبر");

  const chapTitle = isAr ? chapter.chapterTitleAr : chapter.chapterTitleFr;
  const hoursLbl = isAr ? chapter.hoursLabelAr : chapter.hoursLabelFr;
  const lessonNumLbl = isAr
    ? chapter.lessonNumberLabelAr
    : chapter.lessonNumberLabelFr;

  const langPreamble = isPureFr
    ? `\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}`
    : `\\usepackage{fontspec}
\\usepackage{polyglossia}
\\providecommand\\UseMathForPositioningText{}
${
  isAr
    ? `\\setmainlanguage{arabic}
\\setotherlanguage{french}
\\newfontfamily\\arabicfont[Script=Arabic]{Amiri}
\\newfontfamily\\arabicfonttt[Script=Arabic]{Amiri}`
    : `\\setmainlanguage{french}
\\setotherlanguage{arabic}
\\newfontfamily\\arabicfont[Script=Arabic]{Amiri}
\\newfontfamily\\arabicfonttt[Script=Arabic]{Amiri}`
}`;

  const footerQuote = isAr
    ? "الرياضيات ملكة العلوم، ونظرية الأعداد ملكة الرياضيات — كارل غاوس"
    : "Les mathématiques sont la reine des sciences — Carl Friedrich Gauss";

  const lblProfCopy = isAr ? "نسخة الأستاذ" : "Version Professeur";
  const lblStudentCopy = isAr ? "نسخة التلميذ" : "Version Élève";
  const lblOrientations = isAr ? "توجيهات تربوية" : "Orientations pédagogiques";
  const lblCapacites = isAr ? "القدرات المنتظرة" : "Capacités attendues";
  const lblProfNote = isAr
    ? "توجيه للأستاذ (المدة / الأخطاء الشائعة)"
    : "Note pour le professeur (Durée / Erreurs fréquentes)";
  const lblSolution = isAr ? "الحل" : "Solution";
  const lblSummary = isAr ? "خلاصة الدرس" : "Résumé du chapitre";
  const lblSeriesBox = isAr ? "سلسلة التمارين" : "Série d'exercices";
  const lblExoPrefix = isAr ? "تمرين" : "Exercice";

  const preamble = `% ============================================================================
% ${
    isAr
      ? "كراسة سلك الآداب والعلوم الإنسانية التفاعلية (نسخة التلميذ / نسخة الأستاذ) — مستقلة 100%"
      : "Cahier Interactif Filières Littéraires (Élève / Professeur) — 100% Autonome Overleaf"
  }
% ============================================================================
\\documentclass[11pt,a4paper]{article}
\\usepackage{amsmath,amssymb,amsfonts,mathrsfs}
\\usepackage{geometry,array,tabularx,colortbl,multicol,xcolor,tikz,eso-pic,fancyhdr}
\\usepackage[most]{tcolorbox}
${langPreamble}
\\geometry{left=1.4cm,right=1.4cm,top=1.4cm,bottom=1.7cm}
\\setlength{\\parindent}{0pt}
\\setlength{\\columnsep}{16pt}

% مفتاح التبديل الفوري بين نسخة التلميذ (\\proffalse) ونسخة الأستاذ (\\proftrue)
\\newif\\ifprof
${isProfEdition ? "\\proftrue" : "\\proffalse"}

\\definecolor{crimson}{rgb}{0.86, 0.08, 0.24}
\\definecolor{coralred}{rgb}{1.0, 0.25, 0.25}
\\definecolor{skobeloff}{rgb}{0.0, 0.48, 0.45}
\\definecolor{tealblue}{rgb}{0.21, 0.46, 0.53}
\\definecolor{ceruleanblue}{rgb}{0.16, 0.32, 0.75}
\\definecolor{oxfordblue}{rgb}{0.0, 0.13, 0.28}
\\definecolor{darkbrown}{rgb}{0.4, 0.26, 0.13}

% أوامر الفراغات والأسطر المنقطة للتلميذ والحل القرمزي للأستاذ
\\newcommand{\\lignes}[1]{%
  \\par\\vspace{0.12cm}%
  \\foreach \\k in {1,...,#1}{%
    \\noindent\\tikz\\draw[densely dotted,line width=0.55pt,black!55](0,0)--(\\linewidth,0);\\par\\vspace{0.32cm}%
  }%
}
\\newcommand{\\trou}[2][2.8cm]{%
  \\ifprof\\textcolor{crimson}{\\textbf{#2}}\\else\\tikz[baseline=-2pt]\\draw[densely dotted,line width=0.65pt,black!65](0,0)--(#1,0);\\fi%
}
\\newcommand{\\zoneReponse}[2]{%
  \\ifprof\\par\\vspace{0.1cm}{\\color{crimson}#2}\\par\\vspace{0.1cm}\\else\\lignes{#1}\\fi%
}

% إطار الصفحات المتناوب (أزرق للصفحات الفردية / أحمر للزوجية)
\\AddToShipoutPictureBG{%
  \\ifodd\\value{page}%
    \\begin{tikzpicture}[remember picture,overlay]
      \\draw[line width=1.4pt,ceruleanblue,rounded corners=3pt]
        ([shift={(-0.85cm,-0.85cm)}]current page.north east) rectangle ([shift={(0.85cm,1.15cm)}]current page.south west);
      \\node[anchor=south,fill=white,inner sep=2pt,font=\\footnotesize] at ([yshift=0.55cm]current page.south) {${footerQuote} --- \\textbf{\\thepage}};
    \\end{tikzpicture}%
  \\else%
    \\begin{tikzpicture}[remember picture,overlay]
      \\draw[line width=1.4pt,crimson,rounded corners=3pt]
        ([shift={(-0.85cm,-0.85cm)}]current page.north east) rectangle ([shift={(0.85cm,1.15cm)}]current page.south west);
      \\node[anchor=south,fill=white,inner sep=2pt,font=\\footnotesize] at ([yshift=0.55cm]current page.south) {${footerQuote} --- \\textbf{\\thepage}};
    \\end{tikzpicture}%
  \\fi%
}
\\pagestyle{empty}

\\newtcolorbox{ltBox}[3][]{
  enhanced, breakable,
  colback=#3!5!white, colframe=#3,
  boxrule=0.85pt, leftrule=3.2pt, arc=3mm,
  fonttitle=\\bfseries, coltitle=white, colbacktitle=#3,
  attach boxed title to top ${isAr ? "right" : "left"}={yshift=-2mm, xshift=${isAr ? "-4mm" : "4mm"}},
  boxed title style={arc=2pt, boxrule=0pt},
  top=3.5mm, bottom=2mm, left=3mm, right=3mm,
  title={#2}, #1
}
\\newtcolorbox{ltSolBox}{
  enhanced, breakable,
  colback=crimson!5!white, colframe=crimson!75!black,
  boxrule=0.5pt, leftrule=4pt, arc=1.5mm,
  fonttitle=\\bfseries, coltitle=white, colbacktitle=crimson!80!black,
  title={${lblSolution}}
}
\\newtcolorbox{ltProfNote}{
  enhanced, breakable,
  colback=ceruleanblue!6!white, colframe=ceruleanblue,
  boxrule=0.6pt, leftrule=3.5pt, arc=2mm,
  fonttitle=\\bfseries, coltitle=white, colbacktitle=ceruleanblue,
  title={${lblProfNote}}
}`;

  const headerLatex = `% [SYNC_SECTION:HEADER]
\\begin{tcolorbox}[enhanced, colback=white, colframe=ceruleanblue, boxrule=1.2pt, arc=3mm]
  \\textbf{\\textcolor{darkbrown}{${safeDirection}}} \\hfill \\textbf{\\textcolor{oxfordblue}{${trackLabel}}}\\\\
  \\textcolor{darkbrown}{${safeSchool}} \\hfill \\textcolor{darkbrown}{${
    isAr ? `الأستاذ : ${safeProf}` : `Prof. : ${safeProf}`
  }}\\\\[4pt]
  \\centering{\\LARGE\\bfseries\\textcolor{crimson}{${lessonNumLbl} : ${chapTitle}}}\\\\[2pt]
  {\\small ${
    isAr
      ? `السنة الدراسية : ${year} \\quad|\\quad الغلاف الزمني : ${hoursLbl} \\quad|\\quad `
      : `Année : ${year} \\quad|\\quad Horaire : ${hoursLbl} \\quad|\\quad `
  }\\ifprof\\textcolor{crimson}{\\textbf{${lblProfCopy}}}\\else\\textcolor{ceruleanblue}{\\textbf{${lblStudentCopy}}}\\fi}
\\end{tcolorbox}`;

  const framingLatex = seriesOnly
    ? ""
    : `\n% [SYNC_SECTION:SPEC_TABLE]
\\begin{ltBox}{${lblOrientations}}{oxfordblue}
\\begin{itemize}
${(isAr ? chapter.orientationsAr : chapter.orientationsFr)
  .map((o) => `  \\item ${o}`)
  .join("\n")}
\\end{itemize}
\\end{ltBox}

\\begin{ltBox}{${lblCapacites}}{crimson}
\\begin{itemize}
${(isAr ? chapter.capacitiesAr : chapter.capacitiesFr)
  .map((c) => `  \\item ${c}`)
  .join("\n")}
\\end{itemize}
\\end{ltBox}`;

  let actCounter = 0;
  let appCounter = 0;

  const renderWorkbookBlockLatex = (blk: LettresWorkbookBlock): string => {
    if (blk.kind === "ACT") actCounter++;
    if (blk.kind === "APP") appCounter++;
    const counter =
      blk.kind === "ACT"
        ? actCounter
        : blk.kind === "APP"
        ? appCounter
        : undefined;
    const meta = getLettresBlockMeta(blk.kind, isAr, counter);
    const colorMap: Record<LettresBlockKind, string> = {
      ACT: "crimson!80!magenta",
      DEFI: "crimson",
      PROPO: "skobeloff",
      THEO: "crimson",
      REMA: "orange!85!black",
      METH: "darkbrown",
      EXMPL: "skobeloff",
      APP: "tealblue",
    };

    const sub = isAr ? blk.titleAr : blk.titleFr;
    const fullTitle = sub ? `${meta.label} : ${sub}` : meta.label;
    const body = convertLettresTextToLatex(
      isAr ? blk.contentAr : blk.contentFr
    );
    const items = isAr ? blk.itemsAr : blk.itemsFr;

    let itemsLatex = "";
    if (items && items.length > 0) {
      const convertedItems = items
        .map((it) => `  \\item ${convertLettresTextToLatex(it)}`)
        .join("\n");
      if ((blk.multicolsCount || 1) >= 2 && items.length >= 2) {
        itemsLatex = `\n\\begin{multicols}{${blk.multicolsCount}}\n\\begin{enumerate}\n${convertedItems}\n\\end{enumerate}\n\\end{multicols}`;
      } else {
        itemsLatex = `\n\\begin{enumerate}\n${convertedItems}\n\\end{enumerate}`;
      }
    }

    const figLatex = blk.figureKind
      ? `\n${buildLettresPedagogicalFigureTikz(blk.figureKind, isAr)}`
      : "";

    const solRaw = isAr ? blk.solutionAr : blk.solutionFr;
    const solZoneLatex =
      blk.answerLinesCount && solRaw
        ? `\n\\begin{ltSolBox}\n\\zoneReponse{${blk.answerLinesCount}}{${convertLettresTextToLatex(
            solRaw
          )}}\n\\end{ltSolBox}`
        : "";

    const profNoteRaw = isAr ? blk.profNoteAr : blk.profNoteFr;
    const profNoteLatex = profNoteRaw
      ? `\n\\ifprof\n\\begin{ltProfNote}\n${convertLettresTextToLatex(
          profNoteRaw
        )}\n\\end{ltProfNote}\n\\fi`
      : "";

    return `\\begin{ltBox}{${fullTitle}}{${colorMap[blk.kind]}}
${body}${itemsLatex}${figLatex}
\\end{ltBox}${solZoneLatex}${profNoteLatex}`;
  };

  const courseBodyLatex = seriesOnly
    ? ""
    : `\n% [SYNC_SECTION:EXERCISES]
${chapter.sections
  .map(
    (sec, sIdx) =>
      `\\section*{${sIdx + 1}. ${isAr ? sec.titleAr : sec.titleFr}}\n\n${sec.blocks
        .map(renderWorkbookBlockLatex)
        .join("\n\n")}`
  )
  .join("\n\n\\vspace{0.25cm}\n")}

\\vspace{0.3cm}
\\begin{ltBox}{${lblSummary}}{ceruleanblue}
\\begin{center}
\\renewcommand{\\arraystretch}{1.45}
\\begin{tabularx}{\\textwidth}{|${(isAr
        ? chapter.summaryTable.headersAr
        : chapter.summaryTable.headersFr
      )
        .map((_, i) => (i === 0 ? "p{4.2cm}" : "X"))
        .join("|")}|}
\\hline
${(isAr ? chapter.summaryTable.headersAr : chapter.summaryTable.headersFr)
  .map((h) => `\\textbf{${h}}`)
  .join(" & ")} \\\\ \\hline
${(isAr ? chapter.summaryTable.rowsAr : chapter.summaryTable.rowsFr)
  .map((row) => `${row.join(" & ")} \\\\ \\hline`)
  .join("\n")}
\\end{tabularx}
\\end{center}
\\end{ltBox}`;

  const exList = targetExerciseCount
    ? chapter.exercises.slice(0, Math.max(1, targetExerciseCount))
    : chapter.exercises;

  const seriesLatex =
    !seriesOnly && !includeSeriesWithCours
      ? ""
      : `\n${seriesOnly ? "% [SYNC_SECTION:EXERCISES]\n" : "\\newpage\n% [SYNC_SECTION:SOLUTIONS]\n"}\\begin{ltBox}{${lblSeriesBox}}{ceruleanblue}
${isAr ? chapter.seriesBannerAr : chapter.seriesBannerFr}
\\end{ltBox}

${exList
  .map((ex, idx) => {
    const tag = isAr ? ex.tagAr : ex.tagFr;
    const intro = convertLettresTextToLatex(isAr ? ex.introAr : ex.introFr);
    const qs = (isAr ? ex.questionsAr : ex.questionsFr)
      .map((q) => `  \\item ${convertLettresTextToLatex(q)}`)
      .join("\n");
    const sols = (isAr ? ex.solutionsAr : ex.solutionsFr)
      .map((s) => `  \\item ${convertLettresTextToLatex(s)}`)
      .join("\n");

    return `\\begin{ltBox}{${lblExoPrefix} ${idx + 1} — (${tag})}{tealblue}
${intro}
\\begin{enumerate}
${qs}
\\end{enumerate}
\\ifprof
\\begin{ltSolBox}
{\\color{crimson}
\\begin{enumerate}
${sols}
\\end{enumerate}}
\\end{ltSolBox}
\\else
\\lignes{${ex.answerLinesCount}}
\\fi
\\end{ltBox}`;
  })
  .join("\n\n")}`;

  return `${preamble}

\\begin{document}
${headerLatex}
${framingLatex}
${courseBodyLatex}
${seriesLatex}
\\end{document}`;
}

/**
 * يبني صفحة الطباعة المتجهية 1200 DPI لكراسة سلك الآداب (نسخة التلميذ بالأسطر المنقطة أو نسخة الأستاذ بالحلول الحمراء)
 */
export function buildKouziberLettresWorkbookVectorPrintHtml(
  params: BuildKouziberLettresWorkbookParams
): string {
  const {
    chapter,
    isProfEdition,
    includeSeriesWithCours,
    seriesOnly = false,
    school,
    direction,
    prof,
    trackLabel,
    year,
    isAr,
    targetExerciseCount,
  } = params;

  const dirAttr = isAr ? "rtl" : "ltr";
  const chapTitle = isAr ? chapter.chapterTitleAr : chapter.chapterTitleFr;
  const hoursLbl = isAr ? chapter.hoursLabelAr : chapter.hoursLabelFr;
  const exList = targetExerciseCount
    ? chapter.exercises.slice(0, Math.max(1, targetExerciseCount))
    : chapter.exercises;

  let actIdx = 0;
  let appIdx = 0;

  const headerHtml = `<div style="border:2px solid #1d4ed8;border-radius:14px;padding:12px 16px;background:#ffffff;margin-bottom:12px;">
    <div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:700;color:#5c3a21;">
      <span>${escapeXml(direction)} · ${escapeXml(school)}</span>
      <span>${escapeXml(trackLabel)} · ${escapeXml(
    isAr ? `الأستاذ : ${prof}` : `Prof. : ${prof}`
  )}</span>
    </div>
    <div style="text-align:center;margin:8px 0 4px;">
      <span style="background:#dc143c;color:#fff;font-size:10.5px;font-weight:800;padding:2px 10px;border-radius:999px;">${escapeXml(
        isAr ? chapter.lessonNumberLabelAr : chapter.lessonNumberLabelFr
      )}</span>
      <div style="font-size:21px;font-weight:900;color:#9f1239;margin-top:3px;">${escapeXml(
        chapTitle
      )}</div>
    </div>
    <div style="display:flex;justify-content:center;gap:14px;font-size:11px;font-weight:800;">
      <span style="color:#334155;">${escapeXml(
        isAr ? `السنة الدراسية : ${year}` : `Année : ${year}`
      )} | ${escapeXml(hoursLbl)}</span>
      <span style="color:${
        isProfEdition ? "#dc143c" : "#1d4ed8"
      };background:${
    isProfEdition ? "#ffe4e6" : "#dbeafe"
  };padding:1px 10px;border-radius:999px;">
        ${
          isProfEdition
            ? isAr
              ? "نسخة الأستاذ (محلولة بالأحمر)"
              : "Version Professeur (Corrigée)"
            : isAr
            ? "نسخة التلميذ (كراسة الإنجاز)"
            : "Version Élève (À compléter)"
        }
      </span>
    </div>
  </div>`;

  const courseHtml = seriesOnly
    ? ""
    : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;font-size:11.5px;">
        <div style="border:1.4px solid #1e3a8a;background:#f8fafc;border-radius:10px;padding:8px 10px;">
          <div style="font-weight:900;color:#1e3a8a;margin-bottom:4px;">${
            isAr ? "توجيهات تربوية (سلك الآداب)" : "Orientations pédagogiques"
          }</div>
          ${(isAr ? chapter.orientationsAr : chapter.orientationsFr)
            .map(
              (o) =>
                `<div>• ${renderLettresWorkbookInlineHtml(
                  o,
                  isProfEdition
                )}</div>`
            )
            .join("")}
        </div>
        <div style="border:1.4px solid #dc143c;background:#fff1f2;border-radius:10px;padding:8px 10px;">
          <div style="font-weight:900;color:#dc143c;margin-bottom:4px;">${
            isAr ? "القدرات المنتظرة" : "Capacités attendues"
          }</div>
          ${(isAr ? chapter.capacitiesAr : chapter.capacitiesFr)
            .map(
              (c) =>
                `<div>• ${renderLettresWorkbookInlineHtml(
                  c,
                  isProfEdition
                )}</div>`
            )
            .join("")}
        </div>
      </div>` +
      chapter.sections
        .map((sec, sIdx) => {
          const blocksHtml = sec.blocks
            .map((blk) => {
              if (blk.kind === "ACT") actIdx++;
              if (blk.kind === "APP") appIdx++;
              const cnt =
                blk.kind === "ACT"
                  ? actIdx
                  : blk.kind === "APP"
                  ? appIdx
                  : undefined;
              const meta = getLettresBlockMeta(blk.kind, isAr, cnt);
              const sub = isAr ? blk.titleAr : blk.titleFr;
              const items = isAr ? blk.itemsAr : blk.itemsFr;
              const itemsHtml =
                items && items.length > 0
                  ? `<div style="display:grid;grid-template-columns:repeat(${
                      blk.multicolsCount || 1
                    },minmax(0,1fr));gap:6px;margin-top:6px;">
                      ${items
                        .map(
                          (it, i) =>
                            `<div style="font-size:12px;"><strong>${
                              i + 1
                            })</strong> ${renderLettresWorkbookInlineHtml(
                              it,
                              isProfEdition
                            )}</div>`
                        )
                        .join("")}
                    </div>`
                  : "";
              const solRaw = isAr ? blk.solutionAr : blk.solutionFr;
              const solZoneHtml =
                blk.answerLinesCount && solRaw
                  ? `<div style="margin-top:6px;border-inline-start:4px solid #dc143c;background:#fff1f2;padding:6px 10px;border-radius:6px;">
                      <div style="font-weight:900;font-size:11px;color:#9f1239;margin-bottom:2px;">${
                        isAr ? "الحل ✍" : "Solution ✍"
                      }</div>
                      ${
                        isProfEdition
                          ? `<div style="color:#be123c;font-size:12px;font-weight:600;">${renderLettresWorkbookRichHtml(
                              solRaw,
                              true
                            )}</div>`
                          : renderLettresDottedLinesHtml(blk.answerLinesCount)
                      }
                    </div>`
                  : "";
              const profNoteRaw = isAr ? blk.profNoteAr : blk.profNoteFr;
              const profNoteHtml =
                isProfEdition && profNoteRaw
                  ? `<div style="margin-top:6px;border:1px solid #1d4ed8;border-inline-start:4px solid #1d4ed8;background:#eff6ff;padding:6px 10px;border-radius:6px;font-size:11.5px;color:#1e3a8a;">
                      <strong>${
                        isAr ? "توجيه للأستاذ :" : "Note Professeur :"
                      }</strong> ${renderLettresWorkbookInlineHtml(
                      profNoteRaw,
                      true
                    )}
                    </div>`
                  : "";

              return `<div style="border:1.3px solid ${meta.borderHex};border-inline-start:5px solid ${meta.borderHex};background:${meta.bgHex};border-radius:10px;padding:8px 12px;margin:8px 0;break-inside:avoid;">
                <div style="display:inline-block;background:${meta.badgeBgHex};color:${meta.badgeTextHex};font-weight:900;font-size:11px;padding:2px 10px;border-radius:5px;margin-bottom:5px;">
                  ${renderLettresWorkbookInlineHtml(
                    sub ? `${meta.label} — ${sub}` : meta.label,
                    isProfEdition
                  )}
                </div>
                <div style="font-size:12px;">
                  ${renderLettresWorkbookRichHtml(
                    isAr ? blk.contentAr : blk.contentFr,
                    isProfEdition
                  )}
                  ${itemsHtml}
                  ${
                    blk.figureKind
                      ? `<div style="margin-top:6px;">${buildLettresPedagogicalFigureSvg(
                          blk.figureKind,
                          isAr
                        )}</div>`
                      : ""
                  }
                </div>
                ${solZoneHtml}
                ${profNoteHtml}
              </div>`;
            })
            .join("");

          return `<div style="margin-top:12px;">
            <div style="color:#dc143c;font-weight:900;font-size:15px;border-bottom:2px solid #1d4ed8;padding-bottom:3px;margin-bottom:6px;">
              ${sIdx + 1}. ${renderLettresWorkbookInlineHtml(
            isAr ? sec.titleAr : sec.titleFr,
            isProfEdition
          )}
            </div>
            ${blocksHtml}
          </div>`;
        })
        .join("") +
      `<div style="margin-top:14px;break-inside:avoid;">
        <div style="font-weight:900;font-size:13px;color:#ffffff;background:#dc143c;display:inline-block;padding:3px 12px;border-radius:6px 6px 0 0;">
          ${isAr ? "خلاصة الدرس" : "Résumé comparatif"}
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:12px;border:1.4px solid #1d4ed8;">
          <thead>
            <tr style="background:#dbeafe;color:#1e3a8a;">
              ${(isAr
                ? chapter.summaryTable.headersAr
                : chapter.summaryTable.headersFr
              )
                .map(
                  (h) =>
                    `<th style="border:1px solid #93c5fd;padding:6px 8px;text-align:center;">${renderLettresWorkbookInlineHtml(
                      h,
                      true
                    )}</th>`
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            ${(isAr ? chapter.summaryTable.rowsAr : chapter.summaryTable.rowsFr)
              .map(
                (row) =>
                  `<tr>${row
                    .map(
                      (cell, cIdx) =>
                        `<td style="border:1px solid #cbd5e1;padding:6px 8px;text-align:center;${
                          cIdx === 0 ? "font-weight:800;background:#f8fafc;" : ""
                        }">${renderLettresWorkbookInlineHtml(cell, true)}</td>`
                    )
                    .join("")}</tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;

  const seriesHtml =
    !seriesOnly && !includeSeriesWithCours
      ? ""
      : `<div style="${
          !seriesOnly ? "page-break-before:always;" : ""
        }margin-top:14px;">
          <div style="border:1.8px solid #1d4ed8;background:linear-gradient(135deg,#eff6ff,#fdf2f8);border-radius:10px;padding:8px 14px;margin-bottom:10px;">
            <div style="font-weight:900;font-size:14px;color:#1e3a8a;">${
              isAr ? "سلسلة التمارين والامتحانات الجهوية / الوطنية" : "Série d'exercices"
            }</div>
            <div style="font-size:11.5px;color:#334155;margin-top:2px;">${escapeXml(
              isAr ? chapter.seriesBannerAr : chapter.seriesBannerFr
            )}</div>
          </div>
          ${exList
            .map(
              (ex, idx) => `<div style="border:1.6px solid #0f766e;background:#f8fafc;border-radius:10px;padding:10px 12px;margin-bottom:10px;break-inside:avoid;">
                <div style="display:flex;justify-content:space-between;align-items:center;background:#ffe4e6;border:1px solid #fda4af;padding:3px 10px;border-radius:6px;margin-bottom:6px;">
                  <strong style="font-size:12.5px;color:#0f172a;">${escapeXml(
                    isAr ? `تمرين ${idx + 1}` : `Exercice ${idx + 1}`
                  )}</strong>
                  <span style="font-size:11px;font-weight:800;color:#9f1239;">${escapeXml(
                    isAr ? ex.tagAr : ex.tagFr
                  )}</span>
                </div>
                <div style="font-size:12px;margin-bottom:4px;">${renderLettresWorkbookRichHtml(
                  isAr ? ex.introAr : ex.introFr,
                  isProfEdition
                )}</div>
                <ol style="margin:4px 0 6px;padding-inline-start:18px;font-size:12px;">
                  ${(isAr ? ex.questionsAr : ex.questionsFr)
                    .map(
                      (q) =>
                        `<li style="margin:3px 0;">${renderLettresWorkbookInlineHtml(
                          q,
                          isProfEdition
                        )}</li>`
                    )
                    .join("")}
                </ol>
                ${
                  isProfEdition
                    ? `<div style="border-inline-start:4px solid #dc143c;background:#fff1f2;padding:6px 10px;border-radius:6px;font-size:12px;color:#be123c;">
                        <strong>${
                          isAr ? "الحل المفصل :" : "Corrigé :"
                        }</strong>
                        <ol style="margin:3px 0 0;padding-inline-start:18px;">
                          ${(isAr ? ex.solutionsAr : ex.solutionsFr)
                            .map(
                              (s) =>
                                `<li style="margin:2px 0;">${renderLettresWorkbookInlineHtml(
                                  s,
                                  true
                                )}</li>`
                            )
                            .join("")}
                        </ol>
                      </div>`
                    : renderLettresDottedLinesHtml(ex.answerLinesCount)
                }
              </div>`
            )
            .join("")}
        </div>`;

  return `<!DOCTYPE html>
<html lang="${isAr ? "ar" : "fr"}" dir="${dirAttr}">
<head>
  <meta charset="UTF-8"/>
  <title>${escapeXml(chapTitle)}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"/>
  <style>
    @page { size: A4 portrait; margin: 10mm 11mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      padding: 10px;
      font-family: 'Amiri', 'Cairo', 'Times New Roman', serif;
      color: #0f172a;
      background: #ffffff;
      border: 2.5px solid #1d4ed8;
      border-radius: 12px;
      line-height: 1.5;
    }
    p { margin: 2px 0; }
  </style>
</head>
<body>
  ${headerHtml}
  ${courseHtml}
  ${seriesHtml}
</body>
</html>`;
}

export function triggerKouziberLettresWorkbookVectorPrint(
  params: BuildKouziberLettresWorkbookParams
): void {
  const html = buildKouziberLettresWorkbookVectorPrintHtml(params);
  printHtmlDocument(html, { withMathStyles: true });
}
