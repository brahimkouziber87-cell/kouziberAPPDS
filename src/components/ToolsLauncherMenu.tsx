import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, LayoutGrid } from "lucide-react";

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
}

interface ToolsLauncherMenuProps {
  items: ToolsLauncherItem[];
  label?: string;
}

/**
 * قائمة الأدوات المتخصصة: تجمع أزرار الأدوات الثانوية (الصوت، GeoGebra، OCR، LMS...)
 * في قائمة واحدة منظمة بدل عرضها كشارات ملونة متراصة في الشريط العلوي.
 * - تغلق عند النقر خارجها أو بالضغط على Escape؛
 * - تدعم التنقل بلوحة المفاتيح (الأسهم، Home، End) وتعيد التركيز إلى زر الفتح.
 */
export const ToolsLauncherMenu: React.FC<ToolsLauncherMenuProps> = ({ items, label = "الأدوات" }) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [position, setPosition] = useState<{ top: number; left: number; width: number } | null>(null);
  const menuId = useId();
  const activeCount = items.filter((i) => i.isActive).length;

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
    // نقل التركيز إلى أول عنصر عند الفتح
    requestAnimationFrame(() => itemRefs.current[0]?.focus());
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // تموضع القائمة في طبقة عليا (portal) حتى لا تختفي خلف بطاقات المحتوى
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const width = Math.min(window.innerWidth * 0.92, 544);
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
    const count = items.length;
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
      focusItem(items.length - 1);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className={`h-7 px-2.5 rounded-lg text-[11.5px] font-black whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
          open
            ? "bg-indigo-600 text-white border-indigo-500"
            : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
        }`}
        title="الأدوات المتخصصة: الصوت، GeoGebra، الحصص، شبكات 142-08، OCR، LMS، المفضلة..."
      >
        <LayoutGrid className={`w-3.5 h-3.5 shrink-0 ${open ? "text-white" : "text-indigo-600"}`} />
        <span>{label}</span>
        <span
          className={`font-mono tabular-nums text-[10px] px-1.5 rounded-full ${
            open ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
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
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            dir="rtl"
            style={{ position: "fixed", top: position.top, left: position.left, width: position.width }}
            className="rounded-2xl bg-white border border-slate-200 shadow-2xl p-2 z-[1000] text-right grid grid-cols-1 sm:grid-cols-2 gap-1 max-h-[70vh] overflow-y-auto"
          >
            {items.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    item.onClick();
                  }}
                  className={`w-full px-3 py-2 rounded-xl flex items-start gap-2.5 text-right transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    item.isActive ? "bg-rose-50 hover:bg-rose-100" : "hover:bg-slate-100"
                  }`}
                >
                  <span className="mt-0.5 w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                    <Icon className={`w-4 h-4 ${item.iconClassName}`} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-[12.5px] font-black text-slate-900">
                      {item.label}
                      {item.badge !== undefined && item.badge !== 0 && (
                        <span className="font-mono text-[10px] bg-amber-100 text-amber-900 px-1.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="block text-[11px] leading-snug text-slate-600 mt-0.5">
                      {item.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </div>
  );
};
