import React, { useMemo, useState } from "react";
import {
  BookOpen,
  Calculator,
  CloudUpload,
  Compass,
  FileCode2,
  FileSpreadsheet,
  FolderOpen,
  GraduationCap,
  Layers,
  LayoutGrid,
  Printer,
  QrCode,
  ScanLine,
  Search,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";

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
}

const CATEGORIES: Array<{
  id: AdvancedToolCategoryId;
  labelAr: string;
  descAr: string;
  icon: React.FC<{ className?: string }>;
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
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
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
    badgeClass: "bg-fuchsia-50 text-fuchsia-800 border-fuchsia-200",
  },
];

/**
 * درج موحد لتنظيم النوافذ والأدوات المتخصصة في الوضع المتقدم ضمن 5 فئات واضحة،
 * بدلاً من تكدس أزرار النوافذ المنبثقة في الشريط العلوي.
 */
export const AdvancedToolsDrawer: React.FC<AdvancedToolsDrawerProps> = React.memo(
  ({ isOpen, onClose, tools }) => {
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

    if (!isOpen) return null;

    return (
      <div
        dir="rtl"
        className="fixed inset-0 z-[90] bg-slate-950/55 backdrop-blur-xs flex justify-start"
        onClick={onClose}
      >
        <aside
          className="w-full max-w-2xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-5 py-4 border-b border-slate-200 bg-gradient-to-l from-slate-900 to-teal-950 text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center">
                <LayoutGrid className="w-5 h-5 text-cyan-300" />
              </div>
              <div>
                <h2 className="text-sm font-black">
                  درج الأدوات والنوافذ المتقدمة ({tools.length})
                </h2>
                <p className="text-[11px] text-slate-300">
                  مصنّفة في 5 فئات وظيفية لسهولة الوصول دون ازدحام
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer"
              aria-label="إغلاق الدرج"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Search & Categories */}
          <div className="p-4 border-b border-slate-100 space-y-3 bg-slate-50">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن أداة (مثل: مسار، OCR، GeoGebra، تصدير)..."
                className="w-full rounded-xl border border-slate-300 bg-white pr-9 pl-3 py-2 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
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
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-black border transition cursor-pointer inline-flex items-center gap-1.5 ${
                      active
                        ? "bg-teal-900 text-white border-teal-950"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>
                      {cat.labelAr} ({count})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Grid */}
          <div className="flex-1 overflow-y-auto p-4 space-y-5">
            {CATEGORIES.filter(
              (cat) => activeCategory === "ALL" || activeCategory === cat.id
            ).map((cat) => {
              const items = filtered.filter((t) => t.category === cat.id);
              if (items.length === 0) return null;
              const Icon = cat.icon;
              return (
                <section key={cat.id} className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-black border inline-flex items-center gap-1.5 ${cat.badgeClass}`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {cat.labelAr}
                    </span>
                    <span className="text-[11px] text-slate-500">
                      {cat.descAr}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {items.map((tool) => (
                      <button
                        key={tool.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          tool.onOpen();
                        }}
                        className="text-right rounded-xl border border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40 p-3 transition cursor-pointer group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-slate-900 group-hover:text-teal-900">
                            {tool.labelAr}
                          </span>
                          <Sparkles className="w-3.5 h-3.5 text-slate-300 group-hover:text-teal-600 shrink-0" />
                        </div>
                        <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                          {tool.descAr}
                        </p>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })}

            {filtered.length === 0 && (
              <div className="text-center py-12 text-xs font-bold text-slate-500">
                لا توجد أداة مطابقة للبحث.
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 border-t border-slate-200 bg-slate-50 text-[11px] text-slate-500 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5" />
              الوضع المتقدم — وصول سريع مصنّف لجميع الأدوات
            </span>
            <span className="inline-flex items-center gap-2 text-slate-400">
              <FileCode2 className="w-3.5 h-3.5" />
              <Printer className="w-3.5 h-3.5" />
              <Compass className="w-3.5 h-3.5" />
              <QrCode className="w-3.5 h-3.5" />
              <Layers className="w-3.5 h-3.5" />
              <FolderOpen className="w-3.5 h-3.5" />
              <FileSpreadsheet className="w-3.5 h-3.5" />
            </span>
          </div>
        </aside>
      </div>
    );
  }
);

AdvancedToolsDrawer.displayName = "AdvancedToolsDrawer";

export default AdvancedToolsDrawer;
