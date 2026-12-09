/**
 * منظومة الأستاذ قزيبر إبراهيم الموحدة والذكية (KOUZIBER Brahim Unified Master Suite)
 *
 * توحّد هذه المنظومة هوية قوالب الأستاذ قزيبر الخمسة وتجعلها تتكيّف تلقائياً وبسلاسة تامة
 * عند التنقل بين جميع الوثائق:
 *  - الفرض المحروس (DS)         ← Purple Modern A/B أو Sarith20 (لدراسة الدوال) أو Arabesque (للعربية)
 *  - الفرض المنزلي (DM)         ← هوية قزيبر الموحدة مع شريط تاريخ الإرجاع وصناديق Sarith20
 *  - الدرس والجذاذة (FICHE)     ← cours.sty أو Fiche Chapitre Ribbon
 *  - سلسلة التمارين (TD)        ← cours.sty (نطاق السلسلة بعمودين multicols)
 *  - التصحيح، التشخيصي، التوزيع ← ترث تلقائياً نفس لوحة الألوان والترويسة وإطار الصفحة
 */

import type {
  DMSubType,
  DocLanguage,
  ExamModel,
  LessonItem,
  ModuleType,
} from "../data/curriculum";
import type { PrintLayoutTemplateId } from "./printLayoutTemplates";
import {
  isKouziberAuthenticTemplate,
  type KouziberAuthenticThemeId,
} from "./kouziberAuthenticExamEngine";
import {
  isKouziberCoursSeriesTemplate,
  type KouziberCoursSeriesThemeId,
} from "./kouziberCoursAndSeriesEngine";

export type KouziberSuiteTemplateId =
  | KouziberAuthenticThemeId
  | KouziberCoursSeriesThemeId;

export function isAnyKouziberTemplate(
  id?: string | null
): id is KouziberSuiteTemplateId {
  return isKouziberAuthenticTemplate(id) || isKouziberCoursSeriesTemplate(id);
}

/**
 * يرصد ما إذا كانت الدروس المختارة تتضمن دراسة دالة وتمثيلها المبياني (C_f)
 * لاقتراح قالب Sarith20 المزود بشبكة المعلم المتعامد الممنظم (O, i, j).
 */
export function detectHasFunctionCurveStudy(lessons: LessonItem[]): boolean {
  if (!lessons || lessons.length === 0) return false;
  return lessons.some((l) => {
    const probe = `${l.lessonFr || ""} ${l.lessonAr || ""} ${(l.capacitiesFr || []).join(" ")} ${(l.capacitiesAr || []).join(" ")} ${l.sampleExerciseFr || ""} ${l.sampleExerciseAr || ""}`;
    return /étude\s+d[e']?\s*fonctions|دراسة\s+الدوال|courbe\s*\(?C_?f\)?|المنحنى\s*\(?C_?f\)?|logarithm|لوغاريتم|exponentiell|الأسية|représentation\s+graphique|التمثيل\s+المبياني/i.test(
      probe
    );
  });
}

export interface SmartKouziberResolveParams {
  currentTemplateId: PrintLayoutTemplateId;
  activeModule: ModuleType;
  dmSubType: DMSubType;
  docLang: DocLanguage;
  examModel: ExamModel;
  lessons: LessonItem[];
  preferredDsTheme?: KouziberAuthenticThemeId;
  preferredCoursTheme?: KouziberCoursSeriesThemeId;
  autoSuiteEnabled?: boolean;
}

/**
 * يحل القالب الطباعي الفعلي بسلاسة وانسجام تام مع نوع الوثيقة الحالي:
 * - إذا اختار الأستاذ قالباً خارج عائلة قزيبر (مثل النمط الوزاري أو العمودين)، يُحترم اختياره حرفياً.
 * - إذا كان داخل عائلة قزيبر (أو عند تفعيل الوضع الموحد)، ينتقل تلقائياً للنظير المطابق لكل وحدة:
 *   • FICHE_OP2007 أو DM_SERIE (سلسلة TD) ← قالب cours.sty أو Fiche Chapitre المفضل.
 *   • DS_142_08 أو DM_SERIE (فرض منزلي DM) ← قالب الفروض المفضل أو الأنسب سياقياً (Sarith20 / Arabesque / Purple A/B).
 *   • DIAGNOSTIC / REPARTITION_CERTIF      ← يحتفظ بهوية عائلة قزيبر اللونية والترويسة الموحدة.
 */
export function resolveSmartKouziberTemplateForContext(
  params: SmartKouziberResolveParams
): PrintLayoutTemplateId {
  const {
    currentTemplateId,
    activeModule,
    dmSubType,
    docLang,
    examModel,
    lessons,
    preferredDsTheme,
    preferredCoursTheme,
    autoSuiteEnabled = true,
  } = params;

  // احترام أي قالب غير قزيبر اختاره الأستاذ يدوياً
  if (!isAnyKouziberTemplate(currentTemplateId)) {
    return currentTemplateId;
  }

  // إذا أوقف الأستاذ التبديل السياقي الذكي، نحتفظ بالقالب الحالي كما هو
  if (!autoSuiteEnabled) {
    return currentTemplateId;
  }

  const isCoursOrSerieModule =
    activeModule === "FICHE_OP2007" ||
    (activeModule === "DM_SERIE" && dmSubType === "SERIE_TD");

  if (isCoursOrSerieModule) {
    if (isKouziberCoursSeriesTemplate(currentTemplateId)) {
      return currentTemplateId;
    }
    return preferredCoursTheme || "KOUZIBER_COURS_STY";
  }

  // الفروض المحروسة (DS) والفروض المنزلية (DM) والتشخيصي والتوزيع السنوي
  if (isKouziberAuthenticTemplate(currentTemplateId)) {
    return currentTemplateId;
  }

  // عند الانتقال من درس/سلسلة (cours.sty / Fiche) إلى DS أو DM أو تشخيصي:
  if (preferredDsTheme) {
    return preferredDsTheme;
  }

  // اختيار سياقي ذكي:
  if (activeModule === "DS_142_08" && examModel === "BOTH") {
    return "KOUZIBER_PURPLE_MODERN_AB";
  }
  if (activeModule === "DS_142_08" && detectHasFunctionCurveStudy(lessons)) {
    return "KOUZIBER_SARITH20_CIRCUIT";
  }
  if (docLang === "AR") {
    return "KOUZIBER_ARABESQUE_RIBBON";
  }
  return "KOUZIBER_PURPLE_MODERN_AB";
}

export interface KouziberSuitePalette {
  accentHex: string;
  secondaryHex: string;
  softBgHex: string;
  borderHex: string;
  badgeTextHex: string;
  ribbonBorderClass: string;
  nameAr: string;
  nameFr: string;
}

export function getKouziberSuitePalette(
  templateId: PrintLayoutTemplateId
): KouziberSuitePalette {
  switch (templateId) {
    case "KOUZIBER_SARITH20_CIRCUIT":
      return {
        accentHex: "#0f766e",
        secondaryHex: "#0369a1",
        softBgHex: "#f0fdfa",
        borderHex: "#0f766e",
        badgeTextHex: "#ffffff",
        ribbonBorderClass: "border-teal-700",
        nameAr: "قزيبر Sarith20 المتجهي",
        nameFr: "KOUZIBER Sarith20 Circuit",
      };
    case "KOUZIBER_ARABESQUE_RIBBON":
      return {
        accentHex: "#6d28d9",
        secondaryHex: "#be123c",
        softBgHex: "#f5f3ff",
        borderHex: "#6d28d9",
        badgeTextHex: "#ffffff",
        ribbonBorderClass: "border-violet-700",
        nameAr: "قزيبر الشريط الزخرفي",
        nameFr: "KOUZIBER Ruban Arabesque",
      };
    case "KOUZIBER_FICHE_CHAPITRE_RIBBON":
      return {
        accentHex: "#ea580c",
        secondaryHex: "#be123c",
        softBgHex: "#fff7ed",
        borderHex: "#ea580c",
        badgeTextHex: "#ffffff",
        ribbonBorderClass: "border-orange-600",
        nameAr: "قزيبر جذاذة الشريط المرجاني",
        nameFr: "KOUZIBER Fiche Chapitre Corail",
      };
    case "KOUZIBER_COURS_STY":
      return {
        accentHex: "#0f766e",
        secondaryHex: "#1d4ed8",
        softBgHex: "#f0fdfa",
        borderHex: "#0f766e",
        badgeTextHex: "#ffffff",
        ribbonBorderClass: "border-teal-800",
        nameAr: "قزيبر cours.sty للدرس والسلسلة",
        nameFr: "KOUZIBER cours.sty",
      };
    case "KOUZIBER_PURPLE_MODERN_AB":
    default:
      return {
        accentHex: "#7e22ce",
        secondaryHex: "#0f766e",
        softBgHex: "#faf5ff",
        borderHex: "#7e22ce",
        badgeTextHex: "#ffffff",
        ribbonBorderClass: "border-purple-700",
        nameAr: "قزيبر البنفسجي المزدوج A/B",
        nameFr: "KOUZIBER Violet Moderne A/B",
      };
  }
}

/**
 * تنسيق النقطة بالفاصلة العشرية المغربية/الفرنسية (0,75 ن / 4,5 pts)
 */
export function formatKouziberBaremeLabel(
  points: number | string,
  isFr: boolean
): string {
  const num = typeof points === "number" ? points : parseFloat(String(points).replace(",", "."));
  if (!Number.isFinite(num)) return String(points);
  const formatted = num
    .toFixed(2)
    .replace(/\.00$/, "")
    .replace(/(\.\d)0$/, "$1")
    .replace(".", ",");
  if (isFr) {
    return `${formatted} ${num > 1 ? "pts" : "pt"}`;
  }
  return `${formatted} ن`;
}
