import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Calculator,
  ChevronLeft,
  CloudUpload,
  GraduationCap,
  LayoutGrid,
  ScanLine,
  Search,
  SearchX,
  Wrench,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DESK_ICON_STROKE } from "./desk/deskIcons";

export type AdvancedToolCategoryId =
  | "DAILY_PROD"
  | "EVAL_INSPECT"
  | "IMPORT_OCR"
  | "EXPORT_SYNC"
  | "MATH_LAB";

export interface AdvancedToolItem {
  id: string;
  labelAr: string;
  descAr: string;
  category: AdvancedToolCategoryId;
  onOpen: () => void;
}

export interface AdvancedToolsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  tools: AdvancedToolItem[];
  onSwitchToClassicAdvanced?: () => void;
  docLang?: "AR" | "FR" | "BILINGUAL";
}

const CATEGORIES: ReadonlyArray<{
  id: AdvancedToolCategoryId;
  labelAr: string;
  descAr: string;
  icon: LucideIcon;
  badgeClass: string;
}> = [
  {
    id: "DAILY_PROD",
    labelAr: "الإنتاج اليومي",
    descAr: "الدروس، الجذاذات، السلاسل، الخطوط والقوالب",
    icon: BookOpen,
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
  },
  {
    id: "EVAL_INSPECT",
    labelAr: "التقويم والتفتيش",
    descAr: "مذكرة 142-08، التنقيط، مسار، التفتيش والدعم",
    icon: GraduationCap,
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
  },
  {
    id: "IMPORT_OCR",
    labelAr: "الاستيراد والرقمنة",
    descAr: "المسح الضوئي OCR، QCM، استيراد LaTeX والإملاء الصوتي",
    icon: ScanLine,
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
  },
  {
    id: "EXPORT_SYNC",
    labelAr: "التصدير والمزامنة",
    descAr: "PDF، Overleaf، Moodle، Drive، Firebase والطباعة",
    icon: CloudUpload,
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  {
    id: "MATH_LAB",
    labelAr: "المختبر الرياضي",
    descAr: "GeoGebra، WolframAlpha، Python، المقاربات والذكاء",
    icon: Calculator,
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
  },
];

/**
 * درج موحد لتنظيم النوافذ والأدوات المتخصصة ضمن 5 فئات وظيفية بهوية teal/slate،
 * معزول تماماً عن الطباعة (`print:hidden no-print`).
 */
export const AdvancedToolsDrawer: React.FC<AdvancedToolsDrawerProps> = React.memo(
  ({ isOpen, onClose, tools, onSwitchToClassicAdvanced, docLang = "AR" }) => {
    const isFr = docLang === "FR";
    const [activeCategory, setActiveCategory] = useState<
      "ALL" | AdvancedToolCategoryId
    >("ALL");
    const [query, setQuery] = useState<string>("");

    const filtered = useMemo(() => {
      const q = query.trim().toLowerCase();
      return tools.filter((t) => {
        if (activeCategory !== "ALL" && t.category !== activeCategory) {
          return false;
        }
        if (!q) return true;
        return (
          t.labelAr.toLowerCase().includes(q) ||
          t.descAr.toLowerCase().includes(q)
        );
      });
    }, [tools, activeCategory, query]);

    useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (ev: KeyboardEvent) => {
        if (ev.key === "Escape") onClose();
      };
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
      <div
        dir="rtl"
        role="dialog"
        aria-modal="true"
        aria-label="درج الأدوات والنوافذ المتقدمة"
        className="print:hidden no-print fixed inset-0 z-[90] bg-slate-950/55 backdrop-blur-xs flex justify-start"
        onClick={onClose}
      >
        <aside
          className="w-full max-w-2xl bg-white h-full shadow-2xl border-e border-slate-200 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* الرأس */}
          <div className="px-5 py-4 border-b border-slate-200 bg-gradient-to-l from-slate-900 to-teal-950 text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                <LayoutGrid
                  className="w-5 h-5 text-teal-300"
                  strokeWidth={DESK_ICON_STROKE.STAT}
                />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-black truncate">
                  درج الأدوات والنوافذ المتقدمة ({tools.length})
                </h2>
                <p className="text-[11px] text-slate-300 truncate">
                  مصنّفة في 5 فئات وظيفية للوصول السريع دون ازدحام
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <kbd className="hidden sm:inline-flex items-center font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-white/10 border border-white/20 text-slate-200">
                Ctrl+K
              </kbd>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer"
                aria-label="إغلاق الدرج"
              >
                <X className="w-4 h-4" strokeWidth={DESK_ICON_STROKE.CARD} />
              </button>
            </div>
          </div>

          {/* البحث وفلاتر الفئات */}
          <div className="p-4 border-b border-slate-100 space-y-3 bg-slate-50">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-500 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={DESK_ICON_STROKE.CARD}
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن أداة (مثل: مسار، OCR، GeoGebra، تصدير)..."
                aria-label="بحث عن أداة"
                className="w-full rounded-xl border border-slate-300 bg-white ps-9 pe-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                aria-pressed={activeCategory === "ALL"}
                onClick={() => setActiveCategory("ALL")}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black border transition cursor-pointer ${
                  activeCategory === "ALL"
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                الكل ({tools.length})
              </button>
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const count = tools.filter((t) => t.category === cat.id).length;
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black border transition cursor-pointer inline-flex items-center gap-1.5 ${
                      active
                        ? "bg-teal-800 text-white border-teal-900"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Icon
                      className="w-3.5 h-3.5 shrink-0"
                      strokeWidth={DESK_ICON_STROKE.CONTROL}
                    />
                    <span>
                      {cat.labelAr} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* شبكة بطاقات الأدوات */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {CATEGORIES.filter(
              (cat) => activeCategory === "ALL" || activeCategory === cat.id
            ).map((cat) => {
              const items = filtered.filter((t) => t.category === cat.id);
              if (items.length === 0) return null;
              const Icon = cat.icon;
              return (
                <section key={cat.id} className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-black border inline-flex items-center gap-1.5 shrink-0 ${cat.badgeClass}`}
                      >
                        <Icon
                          className="w-3.5 h-3.5 shrink-0"
                          strokeWidth={DESK_ICON_STROKE.CONTROL}
                        />
                        {cat.labelAr}
                      </span>
                      <span className="text-[11px] text-slate-500 truncate">
                        {cat.descAr}
                      </span>
                    </div>
                    <span className="text-[10.5px] font-mono font-bold text-slate-500 tabular-nums shrink-0">
                      {items.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-stretch">
                    {items.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          tool.onOpen();
                        }}
                        className="text-start rounded-xl border border-slate-200/90 bg-white shadow-2xs hover:border-teal-300 hover:shadow-sm hover:bg-teal-50/30 p-3 transition-all cursor-pointer group h-full flex flex-col justify-between gap-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-slate-900 group-hover:text-teal-900 transition-colors">
                            {tool.labelAr}
                          </span>
                          <ChevronLeft
                            className="w-4 h-4 text-slate-300 group-hover:text-teal-700 ltr:rotate-180 transition-colors shrink-0"
                            strokeWidth={DESK_ICON_STROKE.CARD}
                          />
                        </div>
                        <p className="text-[11px] text-slate-600 line-clamp-2 leading-relaxed">
                          {tool.descAr}
                        </p>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })}

            {filtered.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 py-10 px-4 text-center space-y-2">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center mx-auto text-teal-700">
                  <SearchX
                    className="w-5 h-5"
                    strokeWidth={DESK_ICON_STROKE.STAT}
                  />
                </div>
                <p className="text-xs font-black text-slate-700">
                  لا توجد أداة مطابقة للبحث.
                </p>
              </div>
            )}
          </div>

          {/* الشريط السفلي مع زر الانتقال الاختياري للوضع المتقدم الكامل وإبراز الاختصارات */}
          <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50 text-[11px] text-slate-600 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Wrench
                  className="w-3.5 h-3.5 text-teal-700 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.CONTROL}
                />
                <span>
                  {isFr
                    ? "Accès rapide classé (sans quitter le bureau)"
                    : "وصول سريع مصنّف (فوق الوضع المكتبي)"}
                </span>
              </span>
              {onSwitchToClassicAdvanced && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onSwitchToClassicAdvanced();
                  }}
                  className="print:hidden no-print inline-flex items-center gap-1 rounded-lg bg-slate-900 hover:bg-slate-800 text-white px-2.5 py-1 text-[10.5px] font-black transition cursor-pointer"
                >
                  <span>
                    {isFr
                      ? "Interface avancée complète"
                      : "الوضع المتقدم الكامل"}
                  </span>
                </button>
              )}
            </div>
            <div className="inline-flex items-center gap-2.5 text-[10.5px] font-semibold text-slate-500">
              <span className="inline-flex items-center gap-1">
                <span>{isFr ? "Ouvrir" : "فتح الدرج"}</span>
                <kbd className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white border border-slate-300 text-slate-700 shadow-2xs">
                  Ctrl+K
                </kbd>
              </span>
              <span className="inline-flex items-center gap-1">
                <span>{isFr ? "Fermer" : "إغلاق"}</span>
                <kbd className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white border border-slate-300 text-slate-700 shadow-2xs">
                  Esc
                </kbd>
              </span>
            </div>
          </div>
        </aside>
      </div>
    );
  }
);

AdvancedToolsDrawer.displayName = "AdvancedToolsDrawer";

export default AdvancedToolsDrawer;
