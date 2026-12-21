/**
 * محرك الدروس الكاملة وسلاسل التمارين الأصيل للأستاذ قزيبر إبراهيم
 * KOUZIBER Brahim Authentic Course (cours.sty & Fiche Chapitre) & Thematic Series Engine
 *
 * يوفر قالبين أصيلين مستلهمين بدقة من ملفات الأستاذ قزيبر إبراهيم:
 * 1) KOUZIBER_COURS_STY            : قالب cours.sty (ترويسة مؤسساتية، قدرات/توجيهات/لمحة تاريخية، صناديق tcolorbox الدلالية، خطاطات TikZ/SVG، جدول الخلاصة، وسلسلة التمارين الموضوعاتية بـ multicols).
 * 2) KOUZIBER_FICHE_CHAPITRE_RIBBON: قالب Fiche Chapitre (شريط مرجاني جانبي عمودي، مصفوفة التوجيهات 2×2 الملونة، ألسنة تبويب منحنية، جداول تدريب مزدوجة بإطار أحمر، مقولة ختامية، وسلسلة مرقمة).
 *
 * جميع ملفات XeLaTeX المولّدة مستقلة 100% ومحمولة لـ Overleaf دون أي حزمة محلية (../cours.sty) أو صور خارجية.
 */

import katex from "katex";
import { printHtmlDocument } from "./planning14208Print";
import { sanitizeMathHtml } from "./htmlSanitizer";
import {
  AuthenticCourseAndSeriesChapter,
  AuthenticCourseBlock,
  AuthenticThematicSeriesExercise,
  CoursePedagogicalFigureKind,
  CourseSemanticBlockKind,
} from "../data/kouziberAuthenticCoursSeriesBank";

export type KouziberCoursSeriesThemeId =
  | "KOUZIBER_COURS_STY"
  | "KOUZIBER_FICHE_CHAPITRE_RIBBON";

export type KouziberCoursSeriesScope =
  | "COURS_ET_SERIE"
  | "COURS_SEUL"
  | "SERIE_SEULE";

export function isKouziberCoursSeriesTemplate(
  id?: string | null
): id is KouziberCoursSeriesThemeId {
  return (
    id === "KOUZIBER_COURS_STY" || id === "KOUZIBER_FICHE_CHAPITRE_RIBBON"
  );
}

function escapeXml(str: string): string {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * تسميات الصناديق الدلالية وألوانها (عربية صرفة في وضع AR، وفرنسية أكاديمية في وضع FR)
 */
export function getSemanticBlockMeta(
  kind: CourseSemanticBlockKind,
  isAr: boolean
): {
  label: string;
  borderHex: string;
  bgHex: string;
  headerBgHex: string;
  latexEnv: string;
} {
  switch (kind) {
    case "DEFI":
      return {
        label: isAr ? "تعريف" : "Définition",
        borderHex: "#0f766e",
        bgHex: "#f0fdfa",
        headerBgHex: "#0f766e",
        latexEnv: "defi",
      };
    case "THEO":
      return {
        label: isAr ? "مبرهنة" : "Théorème",
        borderHex: "#b91c1c",
        bgHex: "#fef2f2",
        headerBgHex: "#b91c1c",
        latexEnv: "theo",
      };
    case "PROPR":
      return {
        label: isAr ? "خاصية" : "Propriété",
        borderHex: "#c2410c",
        bgHex: "#fff7ed",
        headerBgHex: "#c2410c",
        latexEnv: "propr",
      };
    case "DEMO":
      return {
        label: isAr ? "برهان" : "Démonstration",
        borderHex: "#475569",
        bgHex: "#f8fafc",
        headerBgHex: "#475569",
        latexEnv: "demo",
      };
    case "REMA":
      return {
        label: isAr ? "ملاحظة" : "Remarque",
        borderHex: "#64748b",
        bgHex: "#f8fafc",
        headerBgHex: "#64748b",
        latexEnv: "rema",
      };
    case "INTERP":
      return {
        label: isAr ? "تأويل هندسي" : "Interprétation géométrique",
        borderHex: "#6d28d9",
        bgHex: "#f5f3ff",
        headerBgHex: "#6d28d9",
        latexEnv: "interp",
      };
    case "EXMPL":
      return {
        label: isAr ? "مثال تطبيقي" : "Exemple",
        borderHex: "#15803d",
        bgHex: "#f0fdf4",
        headerBgHex: "#15803d",
        latexEnv: "exmpl",
      };
    case "METH":
      return {
        label: isAr ? "طريقة منهجية" : "Méthode",
        borderHex: "#1d4ed8",
        bgHex: "#eff6ff",
        headerBgHex: "#1d4ed8",
        latexEnv: "meth",
      };
    case "APPL":
      return {
        label: isAr ? "تطبيق" : "Application",
        borderHex: "#be123c",
        bgHex: "#fff1f2",
        headerBgHex: "#be123c",
        latexEnv: "appl",
      };
  }
}

/**
 * الخطاطات الهندسية والبيانية المتجهية (Pure Vector SVG) للعرض الحي والطباعة المتجهية 1200 DPI
 */
export function buildCoursePedagogicalFigureSvg(
  kind: CoursePedagogicalFigureKind,
  isAr: boolean
): string {
  switch (kind) {
    case "LEVER_BARYCENTRE": {
      const lblPivot = isAr ? "نقطة الارتكاز G" : "Point d'appui G";
      const lblLaw = isAr ? "2 × GA = 1 × GB" : "2 × GA = 1 × GB";
      return `<svg viewBox="0 0 380 155" class="w-full max-w-[360px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="372" height="147" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- شريط العارضة [AB] -->
        <line x1="55" y1="54" x2="325" y2="54" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <!-- تدريجات التلث -->
        <line x1="55" y1="47" x2="55" y2="61" stroke="#0f172a" stroke-width="2"/>
        <line x1="145" y1="47" x2="145" y2="61" stroke="#dc2626" stroke-width="2.4"/>
        <line x1="235" y1="49" x2="235" y2="59" stroke="#64748b" stroke-width="1.5"/>
        <line x1="325" y1="47" x2="325" y2="61" stroke="#0f172a" stroke-width="2"/>
        <!-- مثلث الارتكاز عند G -->
        <polygon points="145,57 131,84 159,84" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
        <line x1="115" y1="84" x2="175" y2="84" stroke="#7c2d12" stroke-width="2.5"/>
        <!-- الكتلة m_A = 2 kg -->
        <line x1="55" y1="56" x2="55" y2="88" stroke="#1d4ed8" stroke-width="1.8"/>
        <rect x="31" y="88" width="48" height="34" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
        <text x="55" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">2 kg</text>
        <!-- الكتلة m_B = 1 kg -->
        <line x1="325" y1="56" x2="325" y2="92" stroke="#15803d" stroke-width="1.8"/>
        <rect x="305" y="92" width="40" height="26" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
        <text x="325" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">1 kg</text>
        <!-- التسميات -->
        <text x="55" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">A</text>
        <text x="145" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">G</text>
        <text x="325" y="39" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">B</text>
        <text x="100" y="45" text-anchor="middle" font-size="10" fill="#475569">2 cm</text>
        <text x="235" y="45" text-anchor="middle" font-size="10" fill="#475569">4 cm</text>
        <text x="145" y="102" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c">${escapeXml(lblPivot)}</text>
        <text x="195" y="138" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">${escapeXml(lblLaw)}</text>
      </svg>`;
    }

    case "TRIANGLE_BARYCENTRE_CONCOURS": {
      const cap = isAr
        ? "تلاقي (AK) و (BJ) و (CI) في المرجح G"
        : "Concours de (AK), (BJ) et (CI) en G";
      // A(170,24), B(48,148), C(322,148)
      // Weights (A,1), (B,2), (C,3) => sum=6
      // K = Bar((B,2),(C,3)) => (2*48+3*322)/5 = 212.4, y=148
      // J = Bar((A,1),(C,3)) => (170+3*322)/4 = 284, (24+3*148)/4 = 117
      // I = Bar((A,1),(B,2)) => (170+2*48)/3 = 88.7, (24+2*148)/3 = 106.7
      // G = (170 + 2*48 + 3*322)/6 = 205.3, (24 + 2*148 + 3*148)/6 = 127.3
      return `<svg viewBox="0 0 370 185" class="w-full max-w-[350px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="362" height="177" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <polygon points="170,24 48,148 322,148" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <!-- المستقيمات المتلاقية -->
        <line x1="170" y1="24" x2="212.4" y2="148" stroke="#0f766e" stroke-width="1.7" stroke-dasharray="5,3"/>
        <line x1="48" y1="148" x2="284" y2="117" stroke="#1d4ed8" stroke-width="1.7" stroke-dasharray="5,3"/>
        <line x1="322" y1="148" x2="88.7" y2="106.7" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="5,3"/>
        <!-- النقط -->
        <circle cx="170" cy="24" r="3.5" fill="#0f172a"/>
        <circle cx="48" cy="148" r="3.5" fill="#0f172a"/>
        <circle cx="322" cy="148" r="3.5" fill="#0f172a"/>
        <circle cx="212.4" cy="148" r="3.5" fill="#0f766e"/>
        <circle cx="284" cy="117" r="3.5" fill="#1d4ed8"/>
        <circle cx="88.7" cy="106.7" r="3.5" fill="#7c3aed"/>
        <circle cx="205.3" cy="127.3" r="4.8" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>
        <!-- التسميات -->
        <text x="170" y="16" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">A(1)</text>
        <text x="32" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">B(2)</text>
        <text x="340" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">C(3)</text>
        <text x="213" y="163" text-anchor="middle" font-size="11" font-weight="700" fill="#0f766e">K</text>
        <text x="298" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">J</text>
        <text x="75" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#7c3aed">I</text>
        <text x="218" y="122" font-size="12.5" font-weight="900" fill="#dc2626">G</text>
        <text x="185" y="174" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "SECANT_TANGENT": {
      const lblSec = isAr ? "القاطع (AM)" : "Sécante (AM)";
      const lblTan = isAr ? "المماس (T)" : "Tangente (T)";
      // Origin O(55, 152), scaleX = 85, scaleY = 38
      // y = x^2 for x in [0, 2]: (55 + 85x, 152 - 38x^2)
      // A(1,1) => (140, 114); M(1.75, 3.0625) => (203.75, 35.6)
      // Tangent at A(1,1): y = 2x - 1 => x=0.5,y=0 => (97.5,152); x=2,y=3 => (225, 38)
      const pts: string[] = [];
      for (let i = -4; i <= 21; i++) {
        const x = i * 0.1;
        const px = (55 + 85 * x).toFixed(1);
        const py = (152 - 38 * x * x).toFixed(1);
        pts.push(`${px},${py}`);
      }
      return `<svg viewBox="0 0 360 180" class="w-full max-w-[350px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="352" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- المحوران -->
        <line x1="20" y1="152" x2="335" y2="152" stroke="#334155" stroke-width="1.5"/>
        <line x1="55" y1="168" x2="55" y2="16" stroke="#334155" stroke-width="1.5"/>
        <!-- المنحنى C_f -->
        <polyline fill="none" stroke="#1d4ed8" stroke-width="2.4" points="${pts.join(" ")}"/>
        <!-- القاطع (AM) -->
        <line x1="92" y1="173" x2="222" y2="13" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="5,3"/>
        <!-- المماس (T) -->
        <line x1="88" y1="170" x2="232" y2="25" stroke="#dc2626" stroke-width="2.2"/>
        <!-- مثلث المعامل الموجه -->
        <line x1="140" y1="114" x2="182.5" y2="114" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
        <line x1="182.5" y1="114" x2="182.5" y2="76" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
        <!-- النقطتان A و M -->
        <circle cx="140" cy="114" r="4.2" fill="#dc2626"/>
        <circle cx="203.8" cy="35.6" r="4" fill="#16a34a"/>
        <text x="128" y="110" text-anchor="end" font-size="11.5" font-weight="800" fill="#dc2626">A(a ; f(a))</text>
        <text x="213" y="38" font-size="11" font-weight="700" fill="#15803d">M(a+h ; f(a+h))</text>
        <text x="242" y="64" font-size="11" font-weight="800" fill="#dc2626">${escapeXml(lblTan)}</text>
        <text x="242" y="82" font-size="10.5" font-weight="700" fill="#15803d">${escapeXml(lblSec)}</text>
        <text x="255" y="114" font-size="11" font-weight="800" fill="#1d4ed8">(Cf)</text>
        <text x="45" y="165" font-size="11" font-weight="700" fill="#334155">O</text>
      </svg>`;
    }

    case "ANGULAR_VS_VERTICAL_TANGENT": {
      const lblAng = isAr ? "نقطة مزواة (f'd ≠ f'g)" : "Point anguleux (f'd ≠ f'g)";
      const lblVert = isAr ? "نصف مماس عمودي" : "Demi-tangente verticale";
      const sqrtPts: string[] = [];
      for (let i = 0; i <= 25; i++) {
        const dx = i * 0.12;
        const px = (230 + dx * 42).toFixed(1);
        const py = (132 - Math.sqrt(dx) * 52).toFixed(1);
        sqrtPts.push(`${px},${py}`);
      }
      return `<svg viewBox="0 0 400 165" class="w-full max-w-[390px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="392" height="157" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="196" y1="14" x2="196" y2="151" stroke="#e2e8f0" stroke-width="1.5"/>
        <!-- يسار: نقطة مزواة y = |x| -->
        <line x1="20" y1="132" x2="178" y2="132" stroke="#475569" stroke-width="1.3"/>
        <line x1="98" y1="145" x2="98" y2="20" stroke="#475569" stroke-width="1.3"/>
        <polyline fill="none" stroke="#1d4ed8" stroke-width="2.4" points="35,48 98,132 161,48"/>
        <line x1="98" y1="132" x2="142" y2="73" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="98" y1="132" x2="54" y2="73" stroke="#dc2626" stroke-width="2.2"/>
        <circle cx="98" cy="132" r="4" fill="#dc2626"/>
        <text x="98" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${escapeXml(lblAng)}</text>
        <!-- يمين: نصف مماس عمودي -->
        <line x1="210" y1="132" x2="380" y2="132" stroke="#475569" stroke-width="1.3"/>
        <line x1="230" y1="145" x2="230" y2="20" stroke="#475569" stroke-width="1.3"/>
        <polyline fill="none" stroke="#0f766e" stroke-width="2.4" points="${sqrtPts.join(" ")}"/>
        <line x1="230" y1="132" x2="230" y2="54" stroke="#dc2626" stroke-width="2.6"/>
        <polygon points="230,48 225,58 235,58" fill="#dc2626"/>
        <circle cx="230" cy="132" r="4" fill="#dc2626"/>
        <text x="298" y="152" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">${escapeXml(lblVert)}</text>
      </svg>`;
    }

    case "CUBIC_VARIATION_AND_CURVE": {
      // جدول التغيرات + منحنى f(x) = x^3 - 3x + 1
      const cubicPts: string[] = [];
      // origin (310, 96), scaleX=28, scaleY=20 => (-1,3)->(282,36), (1,-1)->(338,116)
      for (let i = -21; i <= 21; i++) {
        const x = i * 0.1;
        const y = x * x * x - 3 * x + 1;
        if (y >= -3.6 && y <= 4.3) {
          const px = (310 + x * 28).toFixed(1);
          const py = (96 - y * 20).toFixed(1);
          cubicPts.push(`${px},${py}`);
        }
      }
      return `<svg viewBox="0 0 420 175" class="w-full max-w-[420px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="412" height="167" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- جدول التغيرات (الجانب الأيسر) -->
        <rect x="14" y="20" width="206" height="135" rx="4" fill="#f8fafc" stroke="#334155" stroke-width="1.4"/>
        <line x1="52" y1="20" x2="52" y2="155" stroke="#334155" stroke-width="1.2"/>
        <line x1="14" y1="46" x2="220" y2="46" stroke="#334155" stroke-width="1.2"/>
        <line x1="14" y1="74" x2="220" y2="74" stroke="#334155" stroke-width="1.2"/>
        <text x="33" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">x</text>
        <text x="64" y="37" text-anchor="middle" font-size="10" fill="#334155">-∞</text>
        <text x="112" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">-1</text>
        <text x="160" y="37" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">1</text>
        <text x="206" y="37" text-anchor="middle" font-size="10" fill="#334155">+∞</text>
        <text x="33" y="64" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">f'(x)</text>
        <text x="86" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">+</text>
        <text x="112" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">0</text>
        <text x="136" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#dc2626">−</text>
        <text x="160" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">0</text>
        <text x="184" y="64" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">+</text>
        <text x="33" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">f(x)</text>
        <text x="64" y="146" text-anchor="middle" font-size="9.5" fill="#475569">-∞</text>
        <text x="112" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">3</text>
        <text x="160" y="146" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">-1</text>
        <text x="206" y="92" text-anchor="middle" font-size="9.5" fill="#475569">+∞</text>
        <line x1="73" y1="138" x2="104" y2="96" stroke="#15803d" stroke-width="1.6"/>
        <line x1="120" y1="96" x2="151" y2="138" stroke="#dc2626" stroke-width="1.6"/>
        <line x1="169" y1="138" x2="198" y2="96" stroke="#15803d" stroke-width="1.6"/>
        <!-- المنحنى البياني (الجانب الأيمن) -->
        <line x1="236" y1="96" x2="402" y2="96" stroke="#475569" stroke-width="1.2"/>
        <line x1="310" y1="158" x2="310" y2="16" stroke="#475569" stroke-width="1.2"/>
        <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${cubicPts.join(" ")}"/>
        <!-- مماسان أفقيان -->
        <line x1="264" y1="36" x2="300" y2="36" stroke="#dc2626" stroke-width="2"/>
        <line x1="320" y1="116" x2="356" y2="116" stroke="#dc2626" stroke-width="2"/>
        <circle cx="282" cy="36" r="3.5" fill="#dc2626"/>
        <circle cx="338" cy="116" r="3.5" fill="#dc2626"/>
        <text x="282" y="28" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Max(-1;3)</text>
        <text x="342" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Min(1;-1)</text>
      </svg>`;
    }

    case "LOGIC_TRUTH_TABLE": {
      const T = isAr ? "1" : "V";
      const F = isAr ? "0" : "F";
      const rows = [
        [T, T, F, T, T, T, T],
        [T, F, F, F, T, F, F],
        [F, T, T, F, T, T, F],
        [F, F, T, F, F, T, T],
      ];
      const headers = ["P", "Q", "¬P", "P ∧ Q", "P ∨ Q", "P ⇒ Q", "P ⇔ Q"];
      return `<svg viewBox="0 0 420 138" class="w-full max-w-[420px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg" dir="ltr">
        <rect x="4" y="4" width="412" height="130" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
        <rect x="4" y="4" width="412" height="28" rx="8" fill="#0f766e"/>
        ${headers
          .map(
            (h, i) =>
              `<text x="${33 + i * 58}" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${escapeXml(h)}</text>`
          )
          .join("")}
        ${rows
          .map((r, rIdx) => {
            const yTop = 32 + rIdx * 25;
            return `<rect x="5" y="${yTop}" width="410" height="24" fill="${
              rIdx % 2 === 0 ? "#f8fafc" : "#ffffff"
            }"/>` +
              r
                .map(
                  (val, cIdx) =>
                    `<text x="${33 + cIdx * 58}" y="${
                      yTop + 16
                    }" text-anchor="middle" font-size="11" font-weight="700" fill="${
                      val === T ? "#15803d" : "#dc2626"
                    }">${val}</text>`
                )
                .join("");
          })
          .join("")}
      </svg>`;
    }

    case "SCALAR_PRODUCT_CIRCLE": {
      const lblTan = isAr ? "المماس (T)" : "Tangente (T)";
      return `<svg viewBox="0 0 320 165" class="w-full max-w-[310px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="312" height="157" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <circle cx="135" cy="86" r="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>
        <!-- الشعاع Omega A -->
        <line x1="135" y1="86" x2="177" y2="55" stroke="#0f766e" stroke-width="2"/>
        <!-- المماس العمودي عند A(177,55) متجهته الموجهة (31, 42) -->
        <line x1="138" y1="3" x2="216" y2="108" stroke="#dc2626" stroke-width="2.2"/>
        <!-- رمز الزاوية القائمة -->
        <polyline fill="none" stroke="#dc2626" stroke-width="1.5" points="169,61 175,69 183,63"/>
        <circle cx="135" cy="86" r="3.5" fill="#0f172a"/>
        <circle cx="177" cy="55" r="4" fill="#dc2626"/>
        <text x="122" y="94" font-size="12" font-weight="800" fill="#0f172a">Ω</text>
        <text x="187" y="52" font-size="12" font-weight="800" fill="#dc2626">A</text>
        <text x="235" y="102" font-size="11" font-weight="800" fill="#dc2626">${escapeXml(lblTan)}</text>
        <text x="86" y="150" font-size="11" font-weight="700" fill="#1d4ed8">(C)</text>
      </svg>`;
    }

    case "TRIG_UNIT_CIRCLE": {
      const cap = isAr ? "الدائرة المثلثية : M(cos x, sin x)" : "Cercle trigonométrique : M(cos x, sin x)";
      return `<svg viewBox="0 0 340 190" class="w-full max-w-[330px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="332" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- المحاور -->
        <line x1="75" y1="95" x2="265" y2="95" stroke="#475569" stroke-width="1.5"/>
        <line x1="170" y1="168" x2="170" y2="18" stroke="#475569" stroke-width="1.5"/>
        <polygon points="265,95 258,91 258,99" fill="#475569"/>
        <polygon points="170,18 166,25 174,25" fill="#475569"/>
        <!-- الدائرة المثلثية R=62 -->
        <circle cx="170" cy="95" r="62" fill="#f0fdfa" stroke="#0f766e" stroke-width="2.2"/>
        <!-- النقطة M عند الزاوية 40 درجة: cos=0.766 => dx=47.5, sin=0.643 => dy=39.8 -->
        <line x1="170" y1="95" x2="217.5" y2="55.2" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="217.5" y1="55.2" x2="217.5" y2="95" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="217.5" y1="55.2" x2="170" y2="55.2" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4,3"/>
        <path d="M 192 95 A 22 22 0 0 0 186.8 80.8" fill="none" stroke="#ea580c" stroke-width="2"/>
        <circle cx="217.5" cy="55.2" r="4" fill="#dc2626"/>
        <circle cx="170" cy="95" r="3" fill="#0f172a"/>
        <text x="224" y="52" font-size="11.5" font-weight="800" fill="#dc2626">M(x)</text>
        <text x="195" y="88" font-size="10.5" font-weight="800" fill="#ea580c">x</text>
        <text x="217" y="109" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">cos x</text>
        <text x="150" y="58" text-anchor="end" font-size="10.5" font-weight="700" fill="#7c3aed">sin x</text>
        <text x="237" y="108" font-size="10" fill="#334155">1</text>
        <text x="176" y="30" font-size="10" fill="#334155">1</text>
        <text x="170" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "LN_EXP_SYMMETRY": {
      const cap = isAr ? "التماثل بالنسبة للمنصف الأول (D) : y = x" : "Symétrie par rapport à la 1re bissectrice y = x";
      return `<svg viewBox="0 0 350 190" class="w-full max-w-[340px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="342" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- المحاور O(145, 118), scale=28px -->
        <line x1="35" y1="118" x2="325" y2="118" stroke="#475569" stroke-width="1.4"/>
        <line x1="145" y1="168" x2="145" y2="16" stroke="#475569" stroke-width="1.4"/>
        <!-- المنصف الأول y = x -->
        <line x1="85" y1="178" x2="255" y2="8" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5,4"/>
        <!-- منحنى y = exp(x) -->
        <path d="M 55 117 C 95 116 125 111 145 90 C 165 69 178 42 188 18" fill="none" stroke="#dc2626" stroke-width="2.4"/>
        <!-- منحنى y = ln(x) -->
        <path d="M 152 166 C 156 142 162 126 173 118 C 195 102 245 86 310 74" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
        <!-- النقطتان (0,1) و (1,0) -->
        <circle cx="145" cy="90" r="3.8" fill="#dc2626"/>
        <circle cx="173" cy="118" r="3.8" fill="#1d4ed8"/>
        <line x1="145" y1="90" x2="173" y2="118" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3,2"/>
        <text x="194" y="30" font-size="11.5" font-weight="800" fill="#dc2626">y = eˣ</text>
        <text x="278" y="68" font-size="11.5" font-weight="800" fill="#1d4ed8">y = ln(x)</text>
        <text x="252" y="25" font-size="10.5" font-weight="700" fill="#64748b">y = x</text>
        <text x="132" y="92" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">1</text>
        <text x="173" y="132" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8">1</text>
        <text x="175" y="180" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "TVI_CONTINUITY_CURVE": {
      const cap = isAr ? "مبرهنة القيم الوسيطية : حل وحيد α في ]a ; b[" : "TVI : unique solution α dans ]a ; b[";
      return `<svg viewBox="0 0 360 180" class="w-full max-w-[345px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="352" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="32" y1="100" x2="335" y2="100" stroke="#334155" stroke-width="1.5"/>
        <line x1="72" y1="158" x2="72" y2="18" stroke="#334155" stroke-width="1.5"/>
        <!-- منحنى متصل وتزايدي قطعا يمر من (a, f(a)<0) إلى (b, f(b)>0) -->
        <path d="M 105 144 C 155 138 182 118 206 100 C 232 80 264 48 296 34" fill="none" stroke="#0f766e" stroke-width="2.6"/>
        <!-- خطوط متقطعة عند a و b -->
        <line x1="105" y1="100" x2="105" y2="144" stroke="#64748b" stroke-dasharray="4,3"/>
        <line x1="72" y1="144" x2="105" y2="144" stroke="#64748b" stroke-dasharray="4,3"/>
        <line x1="296" y1="100" x2="296" y2="34" stroke="#64748b" stroke-dasharray="4,3"/>
        <line x1="72" y1="34" x2="296" y2="34" stroke="#64748b" stroke-dasharray="4,3"/>
        <circle cx="105" cy="144" r="3.5" fill="#0f766e"/>
        <circle cx="296" cy="34" r="3.5" fill="#0f766e"/>
        <circle cx="206" cy="100" r="4.8" fill="#dc2626" stroke="#ffffff" stroke-width="1.2"/>
        <text x="105" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">a</text>
        <text x="296" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">b</text>
        <text x="206" y="117" text-anchor="middle" font-size="12" font-weight="900" fill="#dc2626">α</text>
        <text x="66" y="147" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">f(a)&lt;0</text>
        <text x="66" y="38" text-anchor="end" font-size="10" font-weight="700" fill="#15803d">f(b)&gt;0</text>
        <text x="180" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f766e">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "INTEGRAL_AREA_CURVE": {
      const cap = isAr ? "التأويل الهندسي للتكامل : مساحة الحيز A" : "Interprétation géométrique : aire A = ∫ f(x) dx";
      return `<svg viewBox="0 0 360 180" class="w-full max-w-[345px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="352" height="172" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- المساحة المظللة تحت المنحنى بين a=110 و b=275 -->
        <path d="M 110 138 L 110 74 C 155 44 215 38 275 68 L 275 138 Z" fill="#ccfbf1" stroke="none"/>
        <!-- المحاور -->
        <line x1="35" y1="138" x2="335" y2="138" stroke="#334155" stroke-width="1.5"/>
        <line x1="65" y1="158" x2="65" y2="18" stroke="#334155" stroke-width="1.5"/>
        <!-- المنحنى -->
        <path d="M 75 96 C 125 56 205 32 315 84" fill="none" stroke="#0f766e" stroke-width="2.6"/>
        <line x1="110" y1="138" x2="110" y2="74" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4,3"/>
        <line x1="275" y1="138" x2="275" y2="68" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="4,3"/>
        <text x="110" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">a</text>
        <text x="275" y="152" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">b</text>
        <text x="192" y="102" text-anchor="middle" font-size="13" font-weight="900" fill="#0f766e">A = ∫ₐᵇ f(x) dx</text>
        <text x="305" y="64" font-size="11.5" font-weight="800" fill="#0f766e">(Cf)</text>
        <text x="180" y="170" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "COBWEB_SUITE_CONVERGENCE": {
      const cap = isAr ? "تقارب المتتالية الترجعية u_{n+1} = f(u_n) نحو ℓ" : "Convergence en escalier de u_{n+1}=f(u_n) vers ℓ";
      return `<svg viewBox="0 0 350 185" class="w-full max-w-[335px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="342" height="177" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- المحاور O(55, 148) -->
        <line x1="35" y1="148" x2="325" y2="148" stroke="#334155" stroke-width="1.4"/>
        <line x1="55" y1="164" x2="55" y2="18" stroke="#334155" stroke-width="1.4"/>
        <!-- المستقيم y = x -->
        <line x1="55" y1="148" x2="185" y2="18" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="5,3"/>
        <!-- منحنى الدالة f يقطع y=x في (160, 43) -->
        <path d="M 55 112 Q 115 62 280 28" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
        <!-- الدرج u0 -> u1 -> u2 -> l -->
        <polyline fill="none" stroke="#dc2626" stroke-width="1.8" points="78,148 78,94 109,94 109,72 131,72 131,58 145,58 145,50"/>
        <line x1="160" y1="148" x2="160" y2="43" stroke="#15803d" stroke-width="1.4" stroke-dasharray="3,3"/>
        <circle cx="160" cy="43" r="4" fill="#15803d"/>
        <text x="78" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">u₀</text>
        <text x="109" y="160" text-anchor="middle" font-size="10.5" font-weight="800" fill="#dc2626">u₁</text>
        <text x="160" y="160" text-anchor="middle" font-size="11.5" font-weight="900" fill="#15803d">ℓ</text>
        <text x="275" y="45" font-size="11" font-weight="800" fill="#1d4ed8">y = f(x)</text>
        <text x="192" y="28" font-size="10.5" font-weight="700" fill="#64748b">y = x</text>
        <text x="175" y="175" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "COMPLEX_ARGAND_ROTATION": {
      const cap = isAr ? "المستوى العقدي : المعيار |z| والعمدة θ والدوران z' = e^{iα} z" : "Plan complexe : module |z|, argument θ et rotation z' = e^{iα}z";
      return `<svg viewBox="0 0 360 185" class="w-full max-w-[345px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="352" height="177" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- المحاور O(110, 138) -->
        <line x1="40" y1="138" x2="325" y2="138" stroke="#475569" stroke-width="1.4"/>
        <line x1="110" y1="162" x2="110" y2="18" stroke="#475569" stroke-width="1.4"/>
        <!-- قوس الدوران R=105 -->
        <path d="M 205 94 A 105 105 0 0 0 154 43" fill="none" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5,3"/>
        <!-- الشعاع OM(z) والشعاع OM'(z') -->
        <line x1="110" y1="138" x2="205" y2="94" stroke="#1d4ed8" stroke-width="2.2"/>
        <line x1="110" y1="138" x2="154" y2="43" stroke="#dc2626" stroke-width="2.2"/>
        <!-- زاوية العمدة والدوران -->
        <path d="M 142 138 A 32 32 0 0 0 139 124" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>
        <path d="M 150 119 A 44 44 0 0 0 129 98" fill="none" stroke="#7c3aed" stroke-width="2"/>
        <circle cx="110" cy="138" r="3" fill="#0f172a"/>
        <circle cx="205" cy="94" r="4" fill="#1d4ed8"/>
        <circle cx="154" cy="43" r="4" fill="#dc2626"/>
        <text x="214" y="96" font-size="11.5" font-weight="800" fill="#1d4ed8">M(z)</text>
        <text x="163" y="42" font-size="11.5" font-weight="800" fill="#dc2626">M'(z' = eⁱᵅz)</text>
        <text x="148" y="133" font-size="10.5" font-weight="800" fill="#1d4ed8">θ</text>
        <text x="144" y="106" font-size="11" font-weight="800" fill="#7c3aed">α</text>
        <text x="315" y="130" font-size="10" font-weight="700" fill="#475569">Re</text>
        <text x="118" y="26" font-size="10" font-weight="700" fill="#475569">Im</text>
        <text x="180" y="175" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "SPACE_SPHERE_TANGENT_PLANE": {
      const cap = isAr ? "تقاطع الفلكة (S) والمستوى (P) : r = √(R² − d²)" : "Section sphère (S) / plan (P) : r = √(R² − d²)";
      return `<svg viewBox="0 0 360 190" class="w-full max-w-[345px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="352" height="182" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- المستوى (P) كمتوازي أضلاع -->
        <polygon points="55,142 265,142 315,98 105,98" fill="#f0fdfa" stroke="#0f766e" stroke-width="1.8"/>
        <!-- الفلكة (S) مركزها (180, 76) شعاعها 62 -->
        <circle cx="180" cy="76" r="62" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.2"/>
        <!-- دائرة التقاطع (C) -->
        <ellipse cx="180" cy="118" rx="45" ry="13" fill="#dbeafe" fill-opacity="0.7" stroke="#dc2626" stroke-width="2"/>
        <!-- المسافة d = Omega H والشعاع R و r -->
        <line x1="180" y1="76" x2="180" y2="118" stroke="#0f172a" stroke-width="1.9"/>
        <line x1="180" y1="118" x2="225" y2="118" stroke="#dc2626" stroke-width="2"/>
        <line x1="180" y1="76" x2="225" y2="118" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="4,3"/>
        <polyline fill="none" stroke="#0f172a" stroke-width="1.3" points="180,111 187,111 187,118"/>
        <circle cx="180" cy="76" r="3.6" fill="#0f172a"/>
        <circle cx="180" cy="118" r="3.6" fill="#dc2626"/>
        <text x="166" y="75" font-size="11.5" font-weight="800" fill="#0f172a">Ω</text>
        <text x="168" y="128" font-size="11" font-weight="800" fill="#dc2626">H</text>
        <text x="171" y="100" font-size="10.5" font-weight="800" fill="#0f172a">d</text>
        <text x="202" y="114" font-size="10.5" font-weight="800" fill="#dc2626">r</text>
        <text x="208" y="95" font-size="10.5" font-weight="800" fill="#1d4ed8">R</text>
        <text x="292" y="112" font-size="11" font-weight="800" fill="#0f766e">(P)</text>
        <text x="122" y="34" font-size="11" font-weight="800" fill="#1d4ed8">(S)</text>
        <text x="180" y="178" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">${escapeXml(cap)}</text>
      </svg>`;
    }

    case "PROBABILITY_WEIGHTED_TREE": {
      const cap = isAr ? "شجرة الاحتمالات المرجحة : P(B) = P(A)P_A(B) + P(Ā)P_Ā(B)" : "Arbre pondéré : P(B) = P(A)P_A(B) + P(Ā)P_Ā(B)";
      return `<svg viewBox="0 0 360 185" class="w-full max-w-[345px] mx-auto h-auto select-none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="352" height="177" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
        <!-- الجذر -->
        <circle cx="42" cy="88" r="4" fill="#0f172a"/>
        <!-- المستوى الأول -->
        <line x1="42" y1="88" x2="145" y2="48" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="42" y1="88" x2="145" y2="128" stroke="#64748b" stroke-width="2"/>
        <text x="90" y="60" font-size="10" font-weight="700" fill="#1d4ed8">P(A)</text>
        <text x="88" y="122" font-size="10" font-weight="700" fill="#475569">P(Ā)</text>
        <text x="155" y="52" font-size="12" font-weight="900" fill="#1d4ed8">A</text>
        <text x="155" y="132" font-size="12" font-weight="900" fill="#475569">Ā</text>
        <!-- المستوى الثاني -->
        <line x1="170" y1="48" x2="275" y2="26" stroke="#0f766e" stroke-width="2"/>
        <line x1="170" y1="48" x2="275" y2="70" stroke="#94a3b8" stroke-width="1.6"/>
        <line x1="170" y1="128" x2="275" y2="106" stroke="#0f766e" stroke-width="2"/>
        <line x1="170" y1="128" x2="275" y2="150" stroke="#94a3b8" stroke-width="1.6"/>
        <text x="218" y="31" font-size="9.5" font-weight="700" fill="#0f766e">P_A(B)</text>
        <text x="218" y="72" font-size="9.5" font-weight="700" fill="#64748b">P_A(B̄)</text>
        <text x="218" y="111" font-size="9.5" font-weight="700" fill="#0f766e">P_Ā(B)</text>
        <text x="218" y="152" font-size="9.5" font-weight="700" fill="#64748b">P_Ā(B̄)</text>
        <text x="285" y="30" font-size="11.5" font-weight="800" fill="#0f766e">B (A∩B)</text>
        <text x="285" y="74" font-size="11" font-weight="700" fill="#64748b">B̄</text>
        <text x="285" y="110" font-size="11.5" font-weight="800" fill="#0f766e">B (Ā∩B)</text>
        <text x="285" y="154" font-size="11" font-weight="700" fill="#64748b">B̄</text>
        <text x="180" y="176" text-anchor="middle" font-size="9.8" font-weight="700" fill="#334155">${escapeXml(cap)}</text>
      </svg>`;
    }
  }
}

/**
 * الخطاطات المتجهية بلغة TikZ المحمولة 100% لملفات XeLaTeX / Overleaf بدون أي صور خارجية
 */
export function buildCoursePedagogicalFigureTikz(
  kind: CoursePedagogicalFigureKind,
  isAr: boolean
): string {
  switch (kind) {
    case "LEVER_BARYCENTRE": {
      const pivotTxt = isAr ? "نقطة الارتكاز $G$" : "Point d'appui $G$";
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.85]
  \\draw[very thick] (0,0) -- (6,0);
  \\filldraw[fill=orange!25, draw=orange!80!black, thick] (2,0) -- (1.65,-0.65) -- (2.35,-0.65) -- cycle;
  \\draw[thick] (0,0) -- (0,-0.8);
  \\draw[fill=blue!12, draw=blue!75!black, thick, rounded corners=2pt] (-0.55,-1.55) rectangle (0.55,-0.8) node[midway] {$2\\,\\text{kg}$};
  \\draw[thick] (6,0) -- (6,-0.8);
  \\draw[fill=green!12, draw=green!65!black, thick, rounded corners=2pt] (5.5,-1.45) rectangle (6.5,-0.8) node[midway] {$1\\,\\text{kg}$};
  \\fill (0,0) circle (2pt) node[above=3pt] {$A$};
  \\fill[red!75!black] (2,0) circle (2.4pt) node[above=3pt] {$G$};
  \\fill (6,0) circle (2pt) node[above=3pt] {$B$};
  \\node[below=2pt] at (2,-0.68) {\\small ${pivotTxt}};
\\end{tikzpicture}
\\end{center}`;
    }

    case "TRIANGLE_BARYCENTRE_CONCOURS":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.78]
  \\coordinate (A) at (2.2,3.4);
  \\coordinate (B) at (0,0);
  \\coordinate (C) at (5.5,0);
  \\coordinate (K) at (3.3,0);
  \\coordinate (J) at (4.675,0.85);
  \\coordinate (I) at (0.733,1.133);
  \\coordinate (G) at (3.116,0.567);
  \\draw[thick] (A) -- (B) -- (C) -- cycle;
  \\draw[dashed, teal!80!black, thick] (A) -- (K);
  \\draw[dashed, blue!75!black, thick] (B) -- (J);
  \\draw[dashed, violet!80!black, thick] (C) -- (I);
  \\fill (A) circle (2pt) node[above] {$A(1)$};
  \\fill (B) circle (2pt) node[left] {$B(2)$};
  \\fill (C) circle (2pt) node[right] {$C(3)$};
  \\fill[teal!80!black] (K) circle (2pt) node[below] {$K$};
  \\fill[blue!75!black] (J) circle (2pt) node[right] {$J$};
  \\fill[violet!80!black] (I) circle (2pt) node[left] {$I$};
  \\fill[red!80!black] (G) circle (2.6pt) node[above right] {$G$};
\\end{tikzpicture}
\\end{center}`;

    case "SECANT_TANGENT":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.85]
  \\draw[->] (-0.6,0) -- (3.2,0) node[right] {$x$};
  \\draw[->] (0,-0.4) -- (0,3.6) node[above] {$y$};
  \\draw[domain=-0.4:1.85, smooth, thick, blue!75!black] plot (\\x,{\\x*\\x}) node[right] {$(\\mathscr{C}_f)$};
  \\draw[dashed, green!60!black, thick] (0.25,-0.3) -- (2.0,3.55) node[right] {$(AM)$};
  \\draw[red!80!black, very thick] (0.35,-0.3) -- (2.1,3.2) node[right] {$(T)$};
  \\fill[red!80!black] (1,1) circle (2.3pt) node[ above left] {$A(a;f(a))$};
  \\fill[green!60!black] (1.7,2.89) circle (2.1pt) node[left] {$M$};
\\end{tikzpicture}
\\end{center}`;

    case "ANGULAR_VS_VERTICAL_TANGENT":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.78]
  \\draw[->] (-1.6,0) -- (1.6,0) node[right] {$x$};
  \\draw[->] (0,-0.3) -- (0,2.1) node[above] {$y$};
  \\draw[very thick, blue!75!black] (-1.4,1.4) -- (0,0) -- (1.4,1.4);
  \\draw[->, red!80!black, very thick] (0,0) -- (0.9,0.9);
  \\draw[->, red!80!black, very thick] (0,0) -- (-0.9,0.9);
  \\fill[red!80!black] (0,0) circle (2.2pt);
  \\begin{scope}[xshift=4.6cm]
    \\draw[->] (-0.4,0) -- (2.8,0) node[right] {$x$};
    \\draw[->] (0,-0.3) -- (0,2.1) node[above] {$y$};
    \\draw[domain=0:2.4, samples=50, very thick, teal!80!black] plot ({0.5+\\x},{sqrt(\\x)});
    \\draw[->, red!80!black, very thick] (0.5,0) -- (0.5,1.4);
    \\fill[red!80!black] (0.5,0) circle (2.2pt);
  \\end{scope}
\\end{tikzpicture}
\\end{center}`;

    case "CUBIC_VARIATION_AND_CURVE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.62]
  \\draw[->] (-2.5,0) -- (2.5,0) node[right] {$x$};
  \\draw[->] (0,-1.8) -- (0,3.6) node[above] {$y$};
  \\draw[domain=-1.95:1.95, smooth, very thick, blue!75!black] plot (\\x,{\\x*\\x*\\x - 3*\\x + 1}) node[right] {$(\\mathscr{C}_f)$};
  \\draw[<->, red!80!black, thick] (-1.7,3) -- (-0.3,3);
  \\draw[<->, red!80!black, thick] (0.3,-1) -- (1.7,-1);
  \\fill[red!80!black] (-1,3) circle (2.6pt) node[above] {$(-1;3)$};
  \\fill[red!80!black] (1,-1) circle (2.6pt) node[below] {$(1;-1)$};
\\end{tikzpicture}
\\end{center}`;

    case "LOGIC_TRUTH_TABLE": {
      const T = isAr ? "1" : "V";
      const F = isAr ? "0" : "F";
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.68]
  \\draw[thick, teal!80!black, fill=teal!6] (0,0) ellipse (2.3cm and 1.25cm);
  \\draw[thick, blue!80!black, fill=blue!10] (-0.45,0) ellipse (1.15cm and 0.68cm);
  \\node at (-0.45,0) {$P$};
  \\node at (1.35,0.45) {$Q$};
  \\node[below] at (0,-1.35) {$(P \\Rightarrow Q)$};
\\end{tikzpicture}
\\hspace{0.5cm}
\\renewcommand{\\arraystretch}{1.18}
\\begin{tabular}{|c|c|c|c|c|c|c|}
\\hline
$P$ & $Q$ & $\\neg P$ & $P \\land Q$ & $P \\lor Q$ & $P \\Rightarrow Q$ & $P \\Leftrightarrow Q$ \\\\ \\hline
$${T}$ & $${T}$ & $${F}$ & $${T}$ & $${T}$ & $${T}$ & $${T}$ \\\\ \\hline
$${T}$ & $${F}$ & $${F}$ & $${F}$ & $${T}$ & $${F}$ & $${F}$ \\\\ \\hline
$${F}$ & $${T}$ & $${T}$ & $${F}$ & $${T}$ & $${T}$ & $${F}$ \\\\ \\hline
$${F}$ & $${F}$ & $${T}$ & $${F}$ & $${F}$ & $${T}$ & $${T}$ \\\\ \\hline
\\end{tabular}
\\end{center}`;
    }

    case "SCALAR_PRODUCT_CIRCLE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.8]
  \\draw[thick, blue!75!black, fill=blue!5] (0,0) circle (1.6cm);
  \\draw[thick, teal!80!black] (0,0) -- (1.13,1.13);
  \\draw[very thick, red!80!black] (0.23,2.03) -- (2.03,0.23) node[right] {$(T)$};
  \\fill (0,0) circle (2pt) node[below left] {$\\Omega$};
  \\fill[red!80!black] (1.13,1.13) circle (2.2pt) node[above right] {$A$};
\\end{tikzpicture}
\\end{center}`;

    case "TRIG_UNIT_CIRCLE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=1.45]
  \\draw[->] (-1.35,0) -- (1.45,0);
  \\draw[->] (0,-1.3) -- (0,1.35);
  \\draw[thick, teal!80!black, fill=teal!5] (0,0) circle (1cm);
  \\draw[thick, blue!75!black] (0,0) -- (40:1) node[above right] {$M(x)$};
  \\draw[dashed, red!75!black] (40:1) -- ({cos(40)},0) node[below] {$\\cos x$};
  \\draw[dashed, violet!80!black] (40:1) -- (0,{sin(40)}) node[left] {$\\sin x$};
  \\draw[thick, orange!85!black] (0.35,0) arc (0:40:0.35);
  \\fill[red!80!black] (40:1) circle (1.8pt);
\\end{tikzpicture}
\\end{center}`;

    case "LN_EXP_SYMMETRY":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.72]
  \\draw[->] (-2.2,0) -- (4.2,0) node[right] {$x$};
  \\draw[->] (0,-2.0) -- (0,3.6) node[above] {$y$};
  \\draw[dashed, gray] (-1.8,-1.8) -- (3.3,3.3) node[right] {$y=x$};
  \\draw[very thick, red!80!black, domain=-2:1.25, samples=60] plot (\\x, {exp(\\x)}) node[right] {$y=e^x$};
  \\draw[very thick, blue!75!black, domain=0.18:3.8, samples=60] plot (\\x, {ln(\\x)}) node[right] {$y=\\ln x$};
  \\fill[red!80!black] (0,1) circle (2.2pt) node[left] {$1$};
  \\fill[blue!75!black] (1,0) circle (2.2pt) node[below] {$1$};
\\end{tikzpicture}
\\end{center}`;

    case "TVI_CONTINUITY_CURVE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.82]
  \\draw[->] (-0.4,0) -- (5.2,0) node[right] {$x$};
  \\draw[->] (0,-1.8) -- (0,2.2) node[above] {$y$};
  \\draw[very thick, teal!80!black] (0.8,-1.2) .. controls (2.0,-0.9) and (3.1,1.0) .. (4.4,1.7);
  \\draw[dashed, gray] (0.8,0) node[above] {$a$} -- (0.8,-1.2) -- (0,-1.2) node[left] {$f(a)<0$};
  \\draw[dashed, gray] (4.4,0) node[below] {$b$} -- (4.4,1.7) -- (0,1.7) node[left] {$f(b)>0$};
  \\fill[red!80!black] (2.48,0) circle (2.5pt) node[below right] {$\\alpha$};
\\end{tikzpicture}
\\end{center}`;

    case "INTEGRAL_AREA_CURVE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.82]
  \\fill[teal!15] (1.0,0) -- plot[domain=1.0:4.0, samples=40] (\\x, {1.5 + 0.5*sin(deg(\\x))}) -- (4.0,0) -- cycle;
  \\draw[->] (-0.3,0) -- (5.0,0) node[right] {$x$};
  \\draw[->] (0,-0.3) -- (0,2.6) node[above] {$y$};
  \\draw[very thick, teal!80!black, domain=0.4:4.6, samples=50] plot (\\x, {1.5 + 0.5*sin(deg(\\x))}) node[right] {$(C_f)$};
  \\draw[dashed, teal!80!black] (1.0,0) node[below] {$a$} -- (1.0,1.92);
  \\draw[dashed, teal!80!black] (4.0,0) node[below] {$b$} -- (4.0,1.12);
  \\node[teal!90!black] at (2.5,0.75) {$\\mathcal{A} = \\int_a^b f(x)\\,dx$};
\\end{tikzpicture}
\\end{center}`;

    case "COBWEB_SUITE_CONVERGENCE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.82]
  \\draw[->] (-0.2,0) -- (4.5,0) node[right] {$x$};
  \\draw[->] (0,-0.2) -- (0,3.6) node[above] {$y$};
  \\draw[dashed, gray] (0,0) -- (3.3,3.3) node[right] {$y=x$};
  \\draw[very thick, blue!75!black, domain=0:4.2, samples=50] plot (\\x, {1.2 + 0.52*\\x}) node[right] {$y=f(x)$};
  \\draw[thick, red!80!black] (0.5,0) -- (0.5,1.46) -- (1.46,1.46) -- (1.46,1.96) -- (1.96,1.96) -- (1.96,2.22);
  \\draw[dashed, green!55!black] (2.5,0) node[below] {$\\ell$} -- (2.5,2.5);
  \\fill[green!55!black] (2.5,2.5) circle (2.2pt);
  \\node[below, red!80!black] at (0.5,0) {$u_0$};
  \\node[below, red!80!black] at (1.46,0) {$u_1$};
\\end{tikzpicture}
\\end{center}`;

    case "COMPLEX_ARGAND_ROTATION":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.85]
  \\draw[->] (-0.5,0) -- (4.2,0) node[right] {$\\mathrm{Re}$};
  \\draw[->] (0,-0.4) -- (0,3.4) node[above] {$\\mathrm{Im}$};
  \\draw[very thick, blue!75!black] (0,0) -- (25:3.0) node[right] {$M(z)$};
  \\draw[very thick, red!80!black] (0,0) -- (70:3.0) node[above right] {$M'(e^{i\\alpha}z)$};
  \\draw[dashed, violet!80!black, ->] (25:3.0) arc (25:70:3.0);
  \\draw[thick, blue!75!black] (0.85,0) arc (0:25:0.85);
  \\draw[thick, violet!80!black] (25:1.3) arc (25:70:1.3);
  \\node[blue!75!black] at (12:1.15) {$\\theta$};
  \\node[violet!80!black] at (48:1.6) {$\\alpha$};
\\end{tikzpicture}
\\end{center}`;

    case "SPACE_SPHERE_TANGENT_PLANE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.82]
  \\draw[thick, teal!80!black, fill=teal!6] (-2.4,-1.2) -- (1.8,-1.2) -- (2.8,-0.2) -- (-1.4,-0.2) -- cycle;
  \\draw[thick, blue!75!black, fill=blue!6, fill opacity=0.5] (0,0.6) circle (1.6cm);
  \\draw[thick, red!80!black] (0,-0.65) ellipse (1.05cm and 0.3cm);
  \\draw[thick] (0,0.6) -- (0,-0.65) node[midway, left] {$d$};
  \\draw[thick, red!80!black] (0,-0.65) -- (1.05,-0.65) node[midway, below] {$r$};
  \\draw[dashed, blue!75!black] (0,0.6) -- (1.05,-0.65) node[midway, above right] {$R$};
  \\fill (0,0.6) circle (2pt) node[above] {$\\Omega$};
  \\fill[red!80!black] (0,-0.65) circle (2pt) node[below left] {$H$};
\\end{tikzpicture}
\\end{center}`;

    case "PROBABILITY_WEIGHTED_TREE":
      return `\\begin{center}
\\begin{tikzpicture}[scale=0.82]
  \\coordinate (O) at (0,0);
  \\coordinate (A) at (2.2,1.0);
  \\coordinate (NA) at (2.2,-1.0);
  \\coordinate (AB) at (4.8,1.5);
  \\coordinate (ANB) at (4.8,0.5);
  \\coordinate (NAB) at (4.8,-0.5);
  \\coordinate (NANB) at (4.8,-1.5);
  \\draw[thick, blue!75!black] (O) -- (A) node[midway, above left] {$P(A)$} node[right] {$A$};
  \\draw[thick, gray] (O) -- (NA) node[midway, below left] {$P(\\overline{A})$} node[right] {$\\overline{A}$};
  \\draw[thick, teal!80!black] (2.6,1.0) -- (AB) node[midway, above] {$P_A(B)$} node[right] {$B$};
  \\draw[thick, gray] (2.6,1.0) -- (ANB) node[midway, below] {$P_A(\\overline{B})$} node[right] {$\\overline{B}$};
  \\draw[thick, teal!80!black] (2.6,-1.0) -- (NAB) node[midway, above] {$P_{\\overline{A}}(B)$} node[right] {$B$};
  \\draw[thick, gray] (2.6,-1.0) -- (NANB) node[midway, below] {$P_{\\overline{A}}(\\overline{B})$} node[right] {$\\overline{B}$};
\\end{tikzpicture}
\\end{center}`;
  }
}

/**
 * يحول التنسيق الماركداوني البسيط (**نص** والأسطر النقطية) إلى أوامر LaTeX نظيفة ومتوازنة
 */
function formatContentForLatex(raw: string): string {
  // معادلات العرض $$...$$ تصبح \[...\]: المنظف العام يحذف كل «$$» (دمج الدولارات المتتالية)
  const lines = String(raw || "")
    .replace(/\$\$([\s\S]+?)\$\$/g, (_m, inner: string) => `\\[ ${inner.trim()} \\]`)
    .split("\n")
    .map((line) =>
      line.replace(/\*\*([^*]+)\*\*/g, "\\textbf{$1}").trim()
    )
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

/**
 * يحول سطراً قصيراً (عنوان فقرة أو محور أو صندوق) يحتوي على $...$ إلى HTML مضمّن بـ KaTeX دون وسم <p>
 */
export function renderCourseInlineMathHtml(raw: string): string {
  if (!raw) return "";
  const parts = String(raw).split(/\$([^$]+)\$/g);
  const html = parts
    .map((part, idx) => {
      if (idx % 2 === 1) {
        const normalized = part
          .replace(/\\mathscr\{([A-Za-z])\}/g, "\\mathcal{$1}")
          .trim();
        try {
          return katex.renderToString(normalized, {
            displayMode: false,
            throwOnError: false,
            strict: false,
          });
        } catch {
          return `<code>${escapeXml(part)}</code>`;
        }
      }
      return escapeXml(part).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    })
    .join("");
  return sanitizeMathHtml(html);
}

/**
 * يحول النص المزود بمعادلات LaTeX ($...$ و $$...$$) وتنسيق **عريض** إلى HTML متجهي بـ KaTeX
 */
export function renderCourseRichMathHtml(raw: string): string {
  if (!raw) return "";
  // أولاً نفصل معادلات العرض $$...$$ ثم معادلات السطر $...$
  const renderKatexSafe = (tex: string, displayMode: boolean) => {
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
  };

  const renderInlineSegment = (seg: string): string => {
    const parts = seg.split(/\$([^$]+)\$/g);
    return parts
      .map((part, idx) => {
        if (idx % 2 === 1) {
          return renderKatexSafe(part, false);
        }
        return escapeXml(part).replace(
          /\*\*([^*]+)\*\*/g,
          "<strong>$1</strong>"
        );
      })
      .join("");
  };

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
            return `<div class="flex items-start gap-1.5 my-0.5"><span class="text-teal-700 font-bold">•</span><span>${renderInlineSegment(
              trimmed.slice(2)
            )}</span></div>`;
          }
          return `<p class="my-1 leading-relaxed">${renderInlineSegment(
            trimmed
          )}</p>`;
        })
        .join("");
    })
    .join("");
  return sanitizeMathHtml(html);
}

export interface BuildKouziberCoursSeriesLatexParams {
  themeId: KouziberCoursSeriesThemeId;
  scope: KouziberCoursSeriesScope;
  chapter: AuthenticCourseAndSeriesChapter;
  school: string;
  direction: string;
  academy?: string;
  prof: string;
  trackLabel: string;
  year: string;
  isAr: boolean;
  isPureFr: boolean;
  includeDetailedSolutions?: boolean;
  targetSeriesCount?: number;
}

/**
 * يولد ملف XeLaTeX مستقلاً ومحمولا 100% لـ Overleaf بدون أي ملفات خارجية (لا ../cours.sty ولا صور)
 */
export function buildKouziberCoursAndSeriesLatex(
  params: BuildKouziberCoursSeriesLatexParams
): string {
  const {
    themeId,
    scope,
    chapter,
    school,
    direction,
    prof,
    trackLabel,
    year,
    isAr,
    isPureFr,
    includeDetailedSolutions = false,
    targetSeriesCount,
  } = params;

  const isRibbon = themeId === "KOUZIBER_FICHE_CHAPITRE_RIBBON";
  const chapTitle = isAr ? chapter.chapterTitleAr : chapter.chapterTitleFr;
  const volHoraire = isAr ? chapter.volumeHoraireAr : chapter.volumeHoraireFr;

  const lblCapacites = isAr ? "القدرات المنتظرة" : "Capacités attendues";
  const lblOrientations = isAr
    ? "التوجيهات التربوية"
    : "Orientations pédagogiques";
  const lblPrerequis = isAr ? "المكتسبات القبلية" : "Pré-requis";
  const lblExtensions = isAr ? "الامتدادات" : "Extensions";
  const lblSommaire = isAr ? "فهرس محاور الدرس" : "Sommaire du chapitre";
  const lblObservation = isAr ? "لمحة تاريخية وإبستيمولوجية" : "Observation historique";
  const lblActivite = isAr ? "نشاط بنائي" : "Activité";
  const lblResume = isAr
    ? "خلاصة الدرس — الصيغ والخاصيات الأساسية"
    : "L'essentiel du chapitre — Résumé des formules";
  const lblNotionCol = isAr ? "المفهوم أو المبرهنة" : "Notion / Propriété";
  const lblFormulaCol = isAr ? "الصيغة الرياضية الأساسية" : "Formule / Résultat clé";
  const lblSerieTitle = isAr
    ? `سلسلة التمارين — ${chapTitle}`
    : `Série d'exercices — ${chapTitle}`;
  const lblCorrigeTitle = isAr
    ? `عناصر الإجابة والحلول المفصلة — ${chapTitle}`
    : `Corrigé détaillé de la série — ${chapTitle}`;
  const lblExPrefix = isAr ? "التمرين" : "Exercice";

  // في وضع العربية الصرفة نضمن عدم تسرب أي جملة فرنسية في الترويسة إذا كانت القيم الافتراضية فرنسية
  const cleanArMeta = (val: string, fallbackAr: string) => {
    if (!isAr) return val;
    if (/[A-Za-zéèà]{5,} (de|du|la|le|des|et|en) [A-Za-zéèà]{3,}/i.test(val)) {
      return fallbackAr;
    }
    return val;
  };
  const safeDirection = cleanArMeta(direction, "المديرية الإقليمية لوزارة التربية الوطنية");
  const safeSchool = cleanArMeta(school, "الثانوية التأهيلية");
  const safeProf = cleanArMeta(prof, "أستاذ مادة الرياضيات");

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

  const primaryHex = isRibbon ? "EA580C" : "0F766E";
  const secondaryHex = isRibbon ? "BE123C" : "1E3A8A";

  const preamble = `% ============================================================================
% ${
    isAr
      ? "قالب الأستاذ قزيبر إبراهيم المستقل 100% للدرس الكامل وسلسلة التمارين"
      : "Gabarit Authentique Pr. KOUZIBER Brahim — 100% Autonome pour Overleaf / XeLaTeX"
  }
% ============================================================================
\\documentclass[11pt,a4paper]{article}
\\usepackage{amsmath,amssymb,amsfonts,mathrsfs}
\\usepackage{geometry,array,tabularx,booktabs,multicol,xcolor,tikz}
\\usepackage[most]{tcolorbox}
${langPreamble}
\\geometry{top=1.5cm, bottom=1.5cm, left=${isRibbon ? "1.8cm" : "1.2cm"}, right=1.2cm}
\\setlength{\\parindent}{0pt}
\\setlength{\\columnsep}{16pt}

\\definecolor{kzPrimary}{HTML}{${primaryHex}}
\\definecolor{kzSecondary}{HTML}{${secondaryHex}}
\\definecolor{kzWarm}{HTML}{C2410C}
\\definecolor{kzGreen}{HTML}{15803D}
\\definecolor{kzRed}{HTML}{B91C1C}
\\definecolor{kzViolet}{HTML}{6D28D9}
% ألوان رمادية مسماة: الصيغة black!65 لا تصلح داخل colback=#3!5!white
\\colorlet{kzDemo}{black!65}
\\colorlet{kzRema}{black!55}

% صناديق cours.sty و Fiche Chapitre المدمجة بدون أي ملف خارجي
\\newtcolorbox{kzBox}[3][]{
  enhanced, breakable,
  colback=#3!5!white, colframe=#3,
  boxrule=0.85pt, leftrule=3.5pt, arc=3pt,
  fonttitle=\\bfseries, coltitle=white, colbacktitle=#3,
  attach boxed title to top ${isAr ? "right" : "left"}={yshift=-2mm, xshift=${isAr ? "-4mm" : "4mm"}},
  boxed title style={arc=2pt, boxrule=0pt},
  top=3.5mm, bottom=2mm, left=3mm, right=3mm,
  title={#2}, #1
}
\\newtcolorbox{kzExerBox}[2][]{
  enhanced, breakable,
  colback=white, colframe=kzPrimary,
  boxrule=0.75pt, leftrule=3pt, arc=2.5pt,
  fonttitle=\\bfseries, coltitle=kzPrimary, colbacktitle=kzPrimary!10!white,
  top=2mm, bottom=2mm, left=2.8mm, right=2.8mm,
  title={#2}, #1
}`;

  // الترويسة المؤسساتية + التأطير البيداغوجي
  const headerLatex = isRibbon
    ? `% [SYNC_SECTION:HEADER]
\\begin{tcolorbox}[enhanced, colback=kzPrimary!8!white, colframe=kzPrimary, boxrule=1.2pt, arc=4pt]
  \\textbf{\\Large ${chapTitle}} \\hfill \\textbf{${trackLabel}}\\\\[3pt]
  \\small ${safeDirection} \\;---\\; ${safeSchool} \\hfill ${
        isAr ? `الأستاذ : ${safeProf}` : `Prof. : ${safeProf}`
      } \\;(${year} \\;|\\; ${volHoraire})
\\end{tcolorbox}

% [SYNC_SECTION:SPEC_TABLE]
${
  scope !== "SERIE_SEULE"
    ? `\\renewcommand{\\arraystretch}{1.3}
\\begin{tabularx}{\\textwidth}{|X|X|}
\\hline
\\textbf{\\textcolor{kzRed}{${lblOrientations}}} & \\textbf{\\textcolor{kzGreen}{${lblCapacites}}} \\\\
${(isAr ? chapter.orientationsAr : chapter.orientationsFr)
  .map((x) => `$\\bullet$ ${x}`)
  .join("\\newline ")} &
${(isAr ? chapter.capacitiesAr : chapter.capacitiesFr)
  .map((x) => `$\\bullet$ ${x}`)
  .join("\\newline ")} \\\\ \\hline
\\textbf{\\textcolor{kzWarm}{${lblPrerequis}}} & \\textbf{\\textcolor{kzSecondary}{${lblExtensions}}} \\\\
${(isAr ? chapter.prerequisitesAr : chapter.prerequisitesFr)
  .map((x) => `$\\bullet$ ${x}`)
  .join("\\newline ")} &
${(isAr ? chapter.extensionsAr : chapter.extensionsFr)
  .map((x) => `$\\bullet$ ${x}`)
  .join("\\newline ")} \\\\ \\hline
\\end{tabularx}`
    : ""
}`
    : `% [SYNC_SECTION:HEADER]
\\begin{tcolorbox}[enhanced, colback=white, colframe=kzPrimary, boxrule=1.1pt, arc=3pt]
  \\textbf{${safeDirection}} \\hfill \\textbf{${trackLabel}}\\\\
  ${safeSchool} \\hfill ${
        isAr ? `الأستاذ : ${safeProf}` : `Prof. : ${safeProf}`
      }\\\\[4pt]
  \\centering{\\LARGE\\bfseries\\textcolor{kzPrimary}{${chapTitle}}}\\\\[2pt]
  {\\small ${
    isAr
      ? `السنة الدراسية : ${year} \\quad|\\quad الغلاف الزمني : ${volHoraire}`
      : `Année scolaire : ${year} \\quad|\\quad Volume horaire : ${volHoraire}`
  }}
\\end{tcolorbox}

% [SYNC_SECTION:SPEC_TABLE]
${
  scope !== "SERIE_SEULE"
    ? `\\begin{kzBox}{${lblCapacites}}{kzGreen}
\\begin{itemize}
${(isAr ? chapter.capacitiesAr : chapter.capacitiesFr)
  .map((c) => `  \\item ${c}`)
  .join("\n")}
\\end{itemize}
\\end{kzBox}

\\begin{kzBox}{${lblOrientations} \\& ${lblPrerequis}}{kzSecondary}
\\begin{itemize}
${(isAr ? chapter.orientationsAr : chapter.orientationsFr)
  .slice(0, 2)
  .map((o) => `  \\item ${o}`)
  .join("\n")}
${(isAr ? chapter.prerequisitesAr : chapter.prerequisitesFr)
  .slice(0, 2)
  .map((p) => `  \\item ${p}`)
  .join("\n")}
\\end{itemize}
\\end{kzBox}

\\begin{kzBox}{${lblSommaire}}{kzPrimary}
\\begin{enumerate}
${chapter.sections
  .map((s) => `  \\item \\textbf{${isAr ? s.titleAr : s.titleFr}}`)
  .join("\n")}
\\end{enumerate}
\\end{kzBox}`
    : ""
}`;

  const renderBlockLatex = (b: AuthenticCourseBlock): string => {
    const meta = getSemanticBlockMeta(b.kind, isAr);
    const colorMap: Record<CourseSemanticBlockKind, string> = {
      DEFI: "kzPrimary",
      THEO: "kzRed",
      PROPR: "kzWarm",
      DEMO: "kzDemo",
      REMA: "kzRema",
      INTERP: "kzViolet",
      EXMPL: "kzGreen",
      METH: "kzSecondary",
      APPL: "kzRed",
    };
    const subTitle = isAr ? b.titleAr : b.titleFr;
    const fullTitle = subTitle ? `${meta.label} : ${subTitle}` : meta.label;
    const body = formatContentForLatex(isAr ? b.contentAr : b.contentFr);
    const drillItems = isAr ? b.drillItemsAr : b.drillItemsFr;

    let drillLatex = "";
    if (drillItems && drillItems.length > 0) {
      if ((b.drillColumns || 1) >= 2 && drillItems.length >= 2) {
        drillLatex = `\n\\begin{multicols}{${b.drillColumns}}\n\\begin{enumerate}\n${drillItems
          .map((it) => `  \\item ${it}`)
          .join("\n")}\n\\end{enumerate}\n\\end{multicols}`;
      } else {
        drillLatex = `\n\\begin{enumerate}\n${drillItems
          .map((it) => `  \\item ${it}`)
          .join("\n")}\n\\end{enumerate}`;
      }
    }

    const figLatex = b.figureKind
      ? `\n${buildCoursePedagogicalFigureTikz(b.figureKind, isAr)}`
      : "";

    return `\\begin{kzBox}{${fullTitle}}{${colorMap[b.kind]}}
${body}${drillLatex}${figLatex}
\\end{kzBox}`;
  };

  // متن الدرس الكامل
  const courseBodyLatex =
    scope === "SERIE_SEULE"
      ? ""
      : `\n\\begin{kzBox}{${lblObservation}}{kzWarm}
${isAr ? chapter.historicalObservationAr : chapter.historicalObservationFr}
\\end{kzBox}

% [SYNC_SECTION:EXERCISES]
${chapter.sections
  .map((sec, sIdx) => {
    const secHeading = `\\section*{${sIdx + 1}. ${
      isAr ? sec.titleAr : sec.titleFr
    }}`;
    let actLatex = "";
    if (sec.activity) {
      const actTitle = isAr ? sec.activity.titleAr : sec.activity.titleFr;
      const actBody = isAr ? sec.activity.bodyAr : sec.activity.bodyFr;
      const actQs = isAr ? sec.activity.questionsAr : sec.activity.questionsFr;
      const actFig = sec.activity.figureKind
        ? `\n${buildCoursePedagogicalFigureTikz(sec.activity.figureKind, isAr)}`
        : "";
      actLatex = `\n\\begin{kzBox}{${lblActivite} — ${actTitle}}{kzViolet}
${actBody}
\\begin{enumerate}
${actQs.map((q) => `  \\item ${q}`).join("\n")}
\\end{enumerate}${actFig}
\\end{kzBox}\n`;
    }
    return `${secHeading}${actLatex}\n${sec.blocks
      .map(renderBlockLatex)
      .join("\n\n")}`;
  })
  .join("\n\n\\vspace{0.3cm}\n")}

\\vspace{0.3cm}
\\begin{kzBox}{${lblResume}}{kzPrimary}
\\renewcommand{\\arraystretch}{1.35}
\\begin{tabularx}{\\textwidth}{|p{4.8cm}|X|}
\\hline
\\textbf{${lblNotionCol}} & \\textbf{${lblFormulaCol}} \\\\ \\hline
${chapter.resumeTable
  .map(
    (r) =>
      `\\textbf{${isAr ? r.notionAr : r.notionFr}} & ${
        isAr ? r.formulaAr : r.formulaFr
      } \\\\ \\hline`
  )
  .join("\n")}
\\end{tabularx}
\\end{kzBox}

\\begin{center}
\\textit{« ${
          isAr ? chapter.closingQuote.quoteAr : chapter.closingQuote.quoteFr
        } »} --- \\textbf{${
          isAr ? chapter.closingQuote.authorAr : chapter.closingQuote.authorFr
        }}
\\end{center}`;

  // سلسلة التمارين الموضوعاتية
  const seriesList: AuthenticThematicSeriesExercise[] = targetSeriesCount
    ? chapter.thematicSeries.slice(0, Math.max(1, targetSeriesCount))
    : chapter.thematicSeries;

  let lastTheme = "";
  const seriesBodyLatex =
    scope === "COURS_SEUL"
      ? ""
      : `\n${scope === "COURS_ET_SERIE" ? "\\newpage\n" : "% [SYNC_SECTION:EXERCISES]\n"}\\section*{${lblSerieTitle}}
${seriesList
  .map((ex, idx) => {
    const theme = isAr ? ex.themeAr : ex.themeFr;
    const themeHeader =
      theme !== lastTheme ? `\\subsection*{${theme}}\n` : "";
    lastTheme = theme;

    const exTitle = `${lblExPrefix} ${String(idx + 1).padStart(2, "0")} (${
      ex.stars
    } · ${ex.level})`;
    const intro = isAr ? ex.introAr : ex.introFr;
    const qs = isAr ? ex.questionsAr : ex.questionsFr;
    const cols = ex.columns && ex.columns >= 2 && qs.length >= 2 ? ex.columns : 1;

    const enumBlock =
      cols >= 2
        ? `\\begin{multicols}{${cols}}\n\\begin{enumerate}\n${qs
            .map((q) => `  \\item ${q}`)
            .join("\n")}\n\\end{enumerate}\n\\end{multicols}`
        : `\\begin{enumerate}\n${qs
            .map((q) => `  \\item ${q}`)
            .join("\n")}\n\\end{enumerate}`;

    return `${themeHeader}\\begin{kzExerBox}{${exTitle}}
${intro ? `${intro}\n` : ""}${enumBlock}
\\end{kzExerBox}`;
  })
  .join("\n\n")}`;

  // عناصر الإجابة المفصلة للسلسلة
  const solutionsLatex =
    scope !== "COURS_SEUL" && includeDetailedSolutions
      ? `\n\n% [SYNC_SECTION:SOLUTIONS]
\\newpage
\\section*{${lblCorrigeTitle}}
${seriesList
  .map((ex, idx) => {
    const sols = isAr ? ex.solutionsAr : ex.solutionsFr;
    return `\\subsection*{${lblExPrefix} ${String(idx + 1).padStart(2, "0")}}
\\begin{enumerate}
${sols.map((s) => `  \\item ${s}`).join("\n")}
\\end{enumerate}`;
  })
  .join("\n\n")}`
      : "";

  return `${preamble}

\\begin{document}
${headerLatex}
${courseBodyLatex}
${seriesBodyLatex}${solutionsLatex}
\\end{document}`;
}

/**
 * يبني صفحة الطباعة المتجهية A4 عالية الدقة (1200 DPI Vector PDF Print HTML)
 * لقالبَي cours.sty و Fiche Chapitre مع خطاطات SVG ومعادلات KaTeX وجداول التلخيص والسلاسل المتعددة الأعمدة
 */
export function buildKouziberCoursSeriesVectorPrintHtml(
  params: BuildKouziberCoursSeriesLatexParams
): string {
  const {
    themeId,
    scope,
    chapter,
    school,
    direction,
    prof,
    trackLabel,
    year,
    isAr,
    includeDetailedSolutions = false,
    targetSeriesCount,
  } = params;

  const isRibbon = themeId === "KOUZIBER_FICHE_CHAPITRE_RIBBON";
  const dirAttr = isAr ? "rtl" : "ltr";
  const chapTitle = isAr ? chapter.chapterTitleAr : chapter.chapterTitleFr;
  const volHoraire = isAr ? chapter.volumeHoraireAr : chapter.volumeHoraireFr;
  const primaryColor = isRibbon ? "#ea580c" : "#0f766e";

  const seriesList = targetSeriesCount
    ? chapter.thematicSeries.slice(0, Math.max(1, targetSeriesCount))
    : chapter.thematicSeries;

  const headerHtml = isRibbon
    ? `<div style="border:2px solid #ea580c;border-radius:12px;background:linear-gradient(135deg,#fff7ed,#fff1f2);padding:12px 16px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#7c2d12;font-weight:700;">
          <span>${escapeXml(direction)} — ${escapeXml(school)}</span>
          <span>${escapeXml(trackLabel)} · ${escapeXml(year)}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;">
          <div style="font-size:20px;font-weight:900;color:#9a3412;">${escapeXml(
            isAr ? `جذاذة الفصل : ${chapTitle}` : `Fiche Chapitre : ${chapTitle}`
          )}</div>
          <span style="background:#ea580c;color:#fff;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:800;">${escapeXml(
            volHoraire
          )} · ${escapeXml(prof)}</span>
        </div>
      </div>`
    : `<div style="border:2px solid #0f766e;border-radius:10px;background:#ffffff;padding:12px 16px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#334155;font-weight:700;">
          <span>${escapeXml(direction)} · ${escapeXml(school)}</span>
          <span>${escapeXml(trackLabel)} · ${escapeXml(prof)}</span>
        </div>
        <div style="text-align:center;margin:6px 0 2px;font-size:21px;font-weight:900;color:#0f766e;">${escapeXml(
          chapTitle
        )}</div>
        <div style="text-align:center;font-size:11px;color:#475569;font-weight:600;">${escapeXml(
          isAr
            ? `السنة الدراسية : ${year} | الغلاف الزمني : ${volHoraire}`
            : `Année scolaire : ${year} | Volume horaire : ${volHoraire}`
        )}</div>
      </div>`;

  const matrixHtml =
    scope === "SERIE_SEULE"
      ? ""
      : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;font-size:11.5px;">
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:8px 10px;">
            <div style="font-weight:800;color:#b91c1c;margin-bottom:4px;">${
              isAr ? "التوجيهات التربوية" : "Les orientations pédagogiques"
            }</div>
            ${(isAr ? chapter.orientationsAr : chapter.orientationsFr)
              .map((o) => `<div>• ${renderCourseRichMathHtml(o)}</div>`)
              .join("")}
          </div>
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:8px 10px;">
            <div style="font-weight:800;color:#15803d;margin-bottom:4px;">${
              isAr ? "القدرات المنتظرة" : "Capacités attendues"
            }</div>
            ${(isAr ? chapter.capacitiesAr : chapter.capacitiesFr)
              .map((c) => `<div>• ${renderCourseRichMathHtml(c)}</div>`)
              .join("")}
          </div>
          <div style="background:#fefce8;border:1px solid #fef08a;border-radius:8px;padding:8px 10px;">
            <div style="font-weight:800;color:#a16207;margin-bottom:4px;">${
              isAr ? "المكتسبات القبلية" : "Les pré-requis"
            }</div>
            ${(isAr ? chapter.prerequisitesAr : chapter.prerequisitesFr)
              .map((p) => `<div>• ${renderCourseRichMathHtml(p)}</div>`)
              .join("")}
          </div>
          <div style="background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;padding:8px 10px;">
            <div style="font-weight:800;color:#1d4ed8;margin-bottom:4px;">${
              isAr ? "الامتدادات" : "Les extensions"
            }</div>
            ${(isAr ? chapter.extensionsAr : chapter.extensionsFr)
              .map((e) => `<div>• ${renderCourseRichMathHtml(e)}</div>`)
              .join("")}
          </div>
        </div>`;

  const courseSectionsHtml =
    scope === "SERIE_SEULE"
      ? ""
      : `<div style="background:#fff7ed;border-inline-start:4px solid #c2410c;border-radius:8px;padding:8px 12px;margin-bottom:12px;font-size:12px;">
          <strong style="color:#9a3412;">${
            isAr ? "لمحة تاريخية :" : "Avant-propos & Observation :"
          }</strong>
          ${renderCourseRichMathHtml(
            isAr
              ? chapter.historicalObservationAr
              : chapter.historicalObservationFr
          )}
        </div>` +
        chapter.sections
          .map((sec, sIdx) => {
            const actHtml = sec.activity
              ? `<div style="border:1.5px solid #6d28d9;background:#f5f3ff;border-radius:9px;padding:10px 12px;margin:8px 0;break-inside:avoid;">
                  <div style="font-weight:800;color:#5b21b6;font-size:12.5px;margin-bottom:4px;">${renderCourseInlineMathHtml(
                    isAr
                      ? `نشاط بنائي — ${sec.activity.titleAr}`
                      : `Activité — ${sec.activity.titleFr}`
                  )}</div>
                  <div style="display:grid;grid-template-columns:${
                    sec.activity.figureKind ? "1.35fr 1fr" : "1fr"
                  };gap:10px;align-items:center;">
                    <div style="font-size:12px;">
                      ${renderCourseRichMathHtml(
                        isAr ? sec.activity.bodyAr : sec.activity.bodyFr
                      )}
                      <ol style="margin:4px 0 0;padding-inline-start:18px;">
                        ${(isAr
                          ? sec.activity.questionsAr
                          : sec.activity.questionsFr
                        )
                          .map(
                            (q) =>
                              `<li style="margin:2px 0;">${renderCourseRichMathHtml(
                                q
                              )}</li>`
                          )
                          .join("")}
                      </ol>
                    </div>
                    ${
                      sec.activity.figureKind
                        ? `<div>${buildCoursePedagogicalFigureSvg(
                            sec.activity.figureKind,
                            isAr
                          )}</div>`
                        : ""
                    }
                  </div>
                </div>`
              : "";

            const blocksHtml = sec.blocks
              .map((b) => {
                const meta = getSemanticBlockMeta(b.kind, isAr);
                const sub = isAr ? b.titleAr : b.titleFr;
                const drill = isAr ? b.drillItemsAr : b.drillItemsFr;
                const drillGrid =
                  drill && drill.length > 0
                    ? `<div style="display:grid;grid-template-columns:repeat(${
                        b.drillColumns || 1
                      },minmax(0,1fr));gap:6px;margin-top:6px;border:1px solid ${
                        meta.borderHex
                      }55;border-radius:6px;padding:6px 8px;background:#ffffff;">
                        ${drill
                          .map(
                            (it, i) =>
                              `<div style="font-size:12px;"><strong>${
                                i + 1
                              })</strong> ${renderCourseRichMathHtml(it)}</div>`
                          )
                          .join("")}
                      </div>`
                    : "";
                return `<div style="border:1.2px solid ${meta.borderHex};border-inline-start:4.5px solid ${meta.borderHex};background:${meta.bgHex};border-radius:8px;padding:8px 12px;margin:8px 0;break-inside:avoid;">
                  <div style="display:inline-block;background:${meta.headerBgHex};color:#fff;font-weight:800;font-size:11px;padding:2px 9px;border-radius:5px;margin-bottom:5px;">
                    ${renderCourseInlineMathHtml(sub ? `${meta.label} — ${sub}` : meta.label)}
                  </div>
                  <div style="display:grid;grid-template-columns:${
                    b.figureKind ? "1.35fr 1fr" : "1fr"
                  };gap:10px;align-items:center;">
                    <div style="font-size:12px;">${renderCourseRichMathHtml(
                      isAr ? b.contentAr : b.contentFr
                    )}${drillGrid}</div>
                    ${
                      b.figureKind
                        ? `<div>${buildCoursePedagogicalFigureSvg(
                            b.figureKind,
                            isAr
                          )}</div>`
                        : ""
                    }
                  </div>
                </div>`;
              })
              .join("");

            return `<div style="margin-top:12px;">
              <div style="background:${primaryColor};color:#ffffff;font-weight:900;font-size:13.5px;padding:5px 12px;border-radius:7px;">
                ${sIdx + 1}. ${renderCourseInlineMathHtml(isAr ? sec.titleAr : sec.titleFr)}
              </div>
              ${actHtml}
              ${blocksHtml}
            </div>`;
          })
          .join("") +
        `<div style="margin-top:14px;break-inside:avoid;">
          <div style="font-weight:900;font-size:13px;color:${primaryColor};margin-bottom:5px;">${
          isAr
            ? "خلاصة الدرس — الصيغ والخاصيات الأساسية"
            : "L'essentiel du chapitre — Tableau récapitulatif"
        }</div>
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:${primaryColor};color:#ffffff;">
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:start;width:34%;">${
                  isAr ? "المفهوم" : "Notion"
                }</th>
                <th style="border:1px solid #cbd5e1;padding:6px 8px;text-align:start;">${
                  isAr ? "الصيغة / الخاصية" : "Formule / Propriété clé"
                }</th>
              </tr>
            </thead>
            <tbody>
              ${chapter.resumeTable
                .map(
                  (r, rIdx) => `<tr style="background:${
                    rIdx % 2 === 0 ? "#f8fafc" : "#ffffff"
                  };">
                    <td style="border:1px solid #cbd5e1;padding:5px 8px;font-weight:700;">${renderCourseRichMathHtml(
                      isAr ? r.notionAr : r.notionFr
                    )}</td>
                    <td style="border:1px solid #cbd5e1;padding:5px 8px;">${renderCourseRichMathHtml(
                      isAr ? r.formulaAr : r.formulaFr
                    )}</td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
          <div style="text-align:center;font-style:italic;font-size:11.5px;color:#475569;margin-top:10px;">
            « ${escapeXml(
              isAr ? chapter.closingQuote.quoteAr : chapter.closingQuote.quoteFr
            )} » — <strong>${escapeXml(
          isAr ? chapter.closingQuote.authorAr : chapter.closingQuote.authorFr
        )}</strong>
          </div>
        </div>`;

  let currentTheme = "";
  const seriesHtml =
    scope === "COURS_SEUL"
      ? ""
      : `<div style="${
          scope === "COURS_ET_SERIE" ? "page-break-before:always;" : ""
        }margin-top:14px;">
          <div style="background:#0f172a;color:#ffffff;font-weight:900;font-size:15px;padding:7px 14px;border-radius:8px;margin-bottom:10px;display:flex;justify-content:space-between;">
            <span>${escapeXml(
              isAr
                ? `سلسلة التمارين الموضوعاتية المتدرجة — ${chapTitle}`
                : `Série d'exercices thématique graduée — ${chapTitle}`
            )}</span>
            <span>${seriesList.length} ${isAr ? "تمارين" : "exercices"}</span>
          </div>
          ${seriesList
            .map((ex, idx) => {
              const theme = isAr ? ex.themeAr : ex.themeFr;
              const showTheme = theme !== currentTheme;
              currentTheme = theme;
              const qs = isAr ? ex.questionsAr : ex.questionsFr;
              const cols =
                ex.columns && ex.columns >= 2 && qs.length >= 2
                  ? ex.columns
                  : 1;
              return `${
                showTheme
                  ? `<div style="font-weight:900;font-size:12.5px;color:${primaryColor};border-bottom:1.5px solid ${primaryColor};padding-bottom:2px;margin:10px 0 6px;">◆ ${renderCourseInlineMathHtml(
                      theme
                    )}</div>`
                  : ""
              }
              <div style="border:1.2px solid #94a3b8;border-inline-start:4px solid ${primaryColor};border-radius:8px;padding:8px 12px;margin-bottom:8px;background:#ffffff;break-inside:avoid;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                  <strong style="font-size:12.5px;color:#0f172a;">${escapeXml(
                    isAr
                      ? `التمرين ${String(idx + 1).padStart(2, "0")}`
                      : `Exercice ${String(idx + 1).padStart(2, "0")}`
                  )}</strong>
                  <span style="font-size:11px;font-weight:800;color:${primaryColor};">${
                ex.stars
              } · ${ex.level}</span>
                </div>
                ${
                  (isAr ? ex.introAr : ex.introFr)
                    ? `<div style="font-size:12px;margin-bottom:4px;">${renderCourseRichMathHtml(
                        (isAr ? ex.introAr : ex.introFr) || ""
                      )}</div>`
                    : ""
                }
                <div style="display:grid;grid-template-columns:repeat(${cols},minmax(0,1fr));gap:6px;font-size:12px;">
                  ${qs
                    .map(
                      (q, qIdx) =>
                        `<div><strong>${qIdx + 1}.</strong> ${renderCourseRichMathHtml(
                          q
                        )}</div>`
                    )
                    .join("")}
                </div>
              </div>`;
            })
            .join("")}
        </div>`;

  const solutionsHtml =
    scope !== "COURS_SEUL" && includeDetailedSolutions
      ? `<div style="page-break-before:always;margin-top:14px;">
          <div style="background:#15803d;color:#ffffff;font-weight:900;font-size:14.5px;padding:7px 14px;border-radius:8px;margin-bottom:10px;">
            ${escapeXml(
              isAr
                ? `عناصر الإجابة والحلول المفصلة — ${chapTitle}`
                : `Corrigé détaillé de la série — ${chapTitle}`
            )}
          </div>
          ${seriesList
            .map(
              (ex, idx) => `<div style="border:1px solid #bbf7d0;background:#f0fdf4;border-radius:8px;padding:8px 12px;margin-bottom:8px;break-inside:avoid;font-size:12px;">
                <strong style="color:#14532d;">${escapeXml(
                  isAr
                    ? `حل التمرين ${String(idx + 1).padStart(2, "0")}`
                    : `Corrigé Exercice ${String(idx + 1).padStart(2, "0")}`
                )}</strong>
                <ol style="margin:4px 0 0;padding-inline-start:18px;">
                  ${(isAr ? ex.solutionsAr : ex.solutionsFr)
                    .map(
                      (s) =>
                        `<li style="margin:2px 0;">${renderCourseRichMathHtml(
                          s
                        )}</li>`
                    )
                    .join("")}
                </ol>
              </div>`
            )
            .join("")}
        </div>`
      : "";

  return `<!DOCTYPE html>
<html lang="${isAr ? "ar" : "fr"}" dir="${dirAttr}">
<head>
  <meta charset="UTF-8"/>
  <title>${escapeXml(chapTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@600;700;800;900&display=swap"/>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css"/>
  <style>
    @page { size: A4 portrait; margin: 10mm 11mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    body {
      margin: 0;
      padding: 0;
      font-family: 'Amiri', 'Cairo', 'Times New Roman', serif;
      color: #0f172a;
      background: #ffffff;
      line-height: 1.48;
    }
    .ribbon-shell {
      ${
        isRibbon
          ? isAr
            ? "border-right: 9px solid #ea580c; padding-right: 11px;"
            : "border-left: 9px solid #ea580c; padding-left: 11px;"
          : ""
      }
    }
    .katex, .katex-inline-math, .katex-display-block {
      direction: ltr !important;
      unicode-bidi: isolate !important;
    }
    .katex { font-size: 1.04em !important; }
    h1, h2, h3, h4 { break-after: avoid; page-break-after: avoid; }
    table, tr, svg { break-inside: avoid; page-break-inside: avoid; }
    p { margin: 2px 0; }
  </style>
</head>
<body>
  <div class="ribbon-shell">
    ${headerHtml}
    ${matrixHtml}
    ${courseSectionsHtml}
    ${seriesHtml}
    ${solutionsHtml}
  </div>
</body>
</html>`;
}

export function triggerKouziberCoursSeriesVectorPrint(
  params: BuildKouziberCoursSeriesLatexParams
): void {
  const html = buildKouziberCoursSeriesVectorPrintHtml(params);
  printHtmlDocument(html, { withMathStyles: true });
}
