import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, LayoutGrid } from "lucide-react";

export type ToolsHubCategory =
  | "ASSESSMENT_CLASS"
  | "DESIGN_TEMPLATES"
  | "LABS_AI"
  | "ARCHIVE_EXPORT";

export const TOOLS_HUB_CATEGORY_META: Record<
  ToolsHubCategory,
  { title: string; subtitle: string }
> = {
  ASSESSMENT_CLASS: {
    title: "مركز التقويم والقسم",
    subtitle: "مسار · المذكرة 142-08 · المقارنة والحصص",
  },
  DESIGN_TEMPLATES: {
    title: "مركز التصميم والقوالب",
    subtitle: "القوالب · التنسيق · المفضلة",
  },
  LABS_AI: {
    title: "المختبرات والذكاء البيداغوجي",
    subtitle: "الصوت · الروائز · التدقيق الفني",
  },
  ARCHIVE_EXPORT: {
    title: "الأرشيف والتصدير السحابي",
    subtitle: "خزانة الفروض · LMS · الربط",
  },
};

export interface ToolsLauncherItem {
  id: string;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  /** صنف Tailwind للون الأيقونة فقط، لتبقى القائمة هادئة بصرياً */
  iconClassName: string;
  onClick: () => void;
  badge?: string | number;
  isActive?: boolean;
  category?: ToolsHubCategory;
}

interface ToolsLauncherMenuProps {
  items: ToolsLauncherItem[];
  label?: string;
}

/**
 * قائمة مراكز الأدوات المتخصصة: تجمع الأدوات الثانوية في 4 مراكز عمل منظمة
 * داخل نافذة فاتحة منسجمة مع مساحة العمل، مع دعم كامل للتنقل بلوحة المفاتيح.
 */
export const ToolsLauncherMenu: React.FC<ToolsLauncherMenuProps> = ({
  items,
  label = "مراكز الأدوات",
}) => {
  const [open, setOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"ALL" | ToolsHubCategory>("ALL");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [position, setPosition] = useState<{ top: number; left: number; width: number } | null>(null);
  const menuId = useId();
  const activeCount = items.filter((i) => i.isActive).length;

  const availableCategories = useMemo(() => {
    const order: ToolsHubCategory[] = [
      "ASSESSMENT_CLASS",
      "DESIGN_TEMPLATES",
      "LABS_AI",
      "ARCHIVE_EXPORT",
    ];
    return order.filter((cat) => items.some((i) => (i.category || "ASSESSMENT_CLASS") === cat));
  }, [items]);

  const visibleItems = useMemo(() => {
    if (activeCategory === "ALL") return items;
    return items.filter((i) => (i.category || "ASSESSMENT_CLASS") === activeCategory);
  }, [items, activeCategory]);

  const groupedSections = useMemo(() => {
    if (activeCategory !== "ALL") {
      return [
        {
          category: activeCategory,
          meta: TOOLS_HUB_CATEGORY_META[activeCategory],
          items: visibleItems,
        },
      ];
    }
    return availableCategories.map((cat) => ({
      category: cat,
      meta: TOOLS_HUB_CATEGORY_META[cat],
      items: items.filter((i) => (i.category || "ASSESSMENT_CLASS") === cat),
    }));
  }, [activeCategory, availableCategories, items, visibleItems]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!containerRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(() => itemRefs.current[0]?.focus());
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const width = Math.min(window.innerWidth * 0.94, 620);
      const left = Math.max(8, Math.min(rect.left, window.innerWidth - width - 8));
      setPosition({ top: rect.bottom + 8, left, width });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

  if (items.length === 0) return null;

  const focusItem = (index: number) => {
    const count = visibleItems.length;
    if (count === 0) return;
    itemRefs.current[(index + count) % count]?.focus();
  };

  const onMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const current = itemRefs.current.findIndex((el) => el === document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusItem(current + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusItem(current - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusItem(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusItem(visibleItems.length - 1);
    }
  };

  let flatIndex = 0;

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className={`h-7 px-2.5 rounded-lg text-[12px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          open
            ? "bg-slate-900 text-white border-slate-900"
            : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
        }`}
        title="مراكز الأدوات المتخصصة: التقويم والقسم، القوالب، المختبرات، الأرشيف والتصدير"
      >
        <LayoutGrid className={`w-3.5 h-3.5 shrink-0 ${open ? "text-teal-300" : "text-teal-700"}`} />
        <span>{label}</span>
        <span
          className={`font-mono tabular-nums text-[11px] px-1.5 rounded-md ${
            open ? "bg-white/15 text-teal-200" : "bg-slate-100 text-slate-600"
          }`}
        >
          {items.length}
        </span>
        {activeCount > 0 && (
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" aria-label="أداة نشطة" />
        )}
        <ChevronDown className={`w-3 h-3 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>

      {createPortal(
        <AnimatePresence>
          {open && position && (
            <motion.div
              ref={menuRef}
              id={menuId}
              role="menu"
              aria-label={label}
              onKeyDown={onMenuKeyDown}
              initial={{ opacity: 0, y: 6, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.985 }}
              transition={{ duration: 0.14 }}
              dir="rtl"
              style={{
                position: "fixed",
                top: position.top,
                left: position.left,
                width: position.width,
              }}
              className="studio-dropdown-panel rounded-2xl p-3 z-[1000] text-right max-h-[76vh] overflow-y-auto studio-scroll space-y-3"
            >
              {/* تصفية حسب مراكز العمل الأربعة */}
              {availableCategories.length > 1 && (
                <div className="flex flex-wrap items-center gap-1 pb-2 border-b border-slate-200/80">
                  <button
                    type="button"
                    onClick={() => setActiveCategory("ALL")}
                    className={`px-2.5 py-1 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                      activeCategory === "ALL"
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                    }`}
                  >
                    الكل ({items.length})
                  </button>
                  {availableCategories.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`px-2.5 py-1 rounded-lg text-[12px] font-bold transition cursor-pointer ${
                        activeCategory === cat
                          ? "bg-teal-700 text-white"
                          : "bg-slate-100 text-slate-700 hover:bg-slate-200/70"
                      }`}
                    >
                      {TOOLS_HUB_CATEGORY_META[cat].title}
                    </button>
                  ))}
                </div>
              )}

              {/* عرض المراكز المصنفة */}
              <div className="space-y-3">
                {groupedSections.map((section) => (
                  <div key={section.category} className="space-y-1.5">
                    <div className="flex items-center justify-between px-1">
                      <span className="text-[12px] font-black text-slate-900">
                        {section.meta.title}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {section.meta.subtitle}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                      {section.items.map((item) => {
                        const Icon = item.icon;
                        const currentIndex = flatIndex++;
                        return (
                          <button
                            key={item.id}
                            ref={(el) => {
                              itemRefs.current[currentIndex] = el;
                            }}
                            type="button"
                            role="menuitem"
                            onClick={() => {
                              setOpen(false);
                              item.onClick();
                            }}
                            className={`w-full px-3 py-2 rounded-xl flex items-start gap-2.5 text-right border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                              item.isActive
                                ? "bg-teal-50/90 border-teal-200 hover:bg-teal-100/70"
                                : "bg-slate-50/50 border-transparent hover:bg-slate-100/90 hover:border-slate-200/80"
                            }`}
                          >
                            <span className="mt-0.5 w-7 h-7 rounded-lg bg-white border border-slate-200/80 flex items-center justify-center shrink-0">
                              <Icon className={`w-4 h-4 ${item.iconClassName}`} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex items-center gap-1.5 text-[12.5px] font-bold text-slate-900">
                                <span className="truncate">{item.label}</span>
                                {item.badge !== undefined && item.badge !== 0 && (
                                  <span className="font-mono text-[11px] bg-teal-50 text-teal-800 border border-teal-200 px-1.5 rounded-md shrink-0">
                                    {item.badge}
                                  </span>
                                )}
                              </span>
                              <span className="block text-[11.5px] leading-snug text-slate-500 mt-0.5">
                                {item.description}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};
