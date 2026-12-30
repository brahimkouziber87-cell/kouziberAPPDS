import type { LucideIcon } from "lucide-react";
import {
  AlertCircle,
  AlertTriangle,
  Award,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  CircleDashed,
  ClipboardList,
  Compass,
  Copy,
  Download,
  Eye,
  FileCheck2,
  FileCode2,
  FileText,
  Filter,
  FolderHeart,
  FolderOpen,
  Globe,
  GraduationCap,
  History,
  Languages,
  Layers,
  LayoutGrid,
  List,
  ListChecks,
  LogOut,
  Map,
  Maximize2,
  Minimize2,
  MoreHorizontal,
  NotebookPen,
  PanelRightClose,
  PanelRightOpen,
  PenLine,
  Printer,
  RefreshCw,
  RotateCcw,
  Save,
  Scale,
  Search,
  SearchX,
  Target,
  Trash2,
  Upload,
  UserCheck,
  Wrench,
  X,
} from "lucide-react";
import type { DeskDocumentTabId } from "./deskLibraryTypes";

export type DeskCycleId = "TC" | "1BAC" | "2BAC" | "AEFE";

export interface DeskIconSpec {
  icon: LucideIcon;
  badgeClass: string;
  iconClass: string;
  accentBorderClass: string;
}

/**
 * ثوابت المقاسات وسُمك الخط المعتمدة للنظام البصري في فضاء المكتب.
 */
export const DESK_ICON_SIZE = {
  CONTROL: 14,
  CARD: 16,
  STAT: 18,
  HERO: 20,
} as const;

export const DESK_ICON_STROKE = {
  CONTROL: 2,
  CARD: 1.75,
  STAT: 1.75,
} as const;

/**
 * الخريطة الدلالية الموحّدة لأنواع الوثائق الستة (lucide-react فقط).
 */
export const DESK_DOC_ICON_MAP: Record<DeskDocumentTabId, DeskIconSpec> = {
  COURS: {
    icon: BookOpen,
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    iconClass: "text-teal-700",
    accentBorderClass: "border-s-teal-600",
  },
  SUMMARY: {
    icon: FileText,
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    iconClass: "text-sky-700",
    accentBorderClass: "border-s-sky-500",
  },
  FICHE: {
    icon: ClipboardList,
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    iconClass: "text-indigo-700",
    accentBorderClass: "border-s-indigo-500",
  },
  SERIE: {
    icon: ListChecks,
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    iconClass: "text-amber-700",
    accentBorderClass: "border-s-amber-500",
  },
  DS: {
    icon: FileCheck2,
    badgeClass: "bg-rose-50 text-rose-900 border-rose-200",
    iconClass: "text-rose-700",
    accentBorderClass: "border-s-rose-500",
  },
  DM: {
    icon: NotebookPen,
    badgeClass: "bg-slate-100 text-slate-800 border-slate-200",
    iconClass: "text-slate-700",
    accentBorderClass: "border-s-slate-400",
  },
};

/**
 * الخريطة الدلالية لبطاقات الأسلاك الأربع في بوابة المسالك.
 */
export const DESK_CYCLE_ICON_MAP: Record<DeskCycleId, DeskIconSpec> = {
  TC: {
    icon: Compass,
    badgeClass: "bg-teal-50 text-teal-800 border-teal-200",
    iconClass: "text-teal-700",
    accentBorderClass: "border-s-teal-600",
  },
  "1BAC": {
    icon: Layers,
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    iconClass: "text-sky-700",
    accentBorderClass: "border-s-sky-500",
  },
  "2BAC": {
    icon: GraduationCap,
    badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
    iconClass: "text-slate-800",
    accentBorderClass: "border-s-slate-600",
  },
  AEFE: {
    icon: Globe,
    badgeClass: "bg-indigo-50 text-indigo-800 border-indigo-200",
    iconClass: "text-indigo-700",
    accentBorderClass: "border-s-indigo-500",
  },
};

/**
 * خريطة الإجراءات الأساسية المشتركة في فضاء العمل والبطاقات.
 */
export const DESK_ACTION_ICONS = {
  print: Printer,
  export: Download,
  latex: FileCode2,
  save: Save,
  saved: Check,
  duplicate: Copy,
  delete: Trash2,
  focusEnter: Maximize2,
  focusExit: Minimize2,
  vault: BookmarkCheck,
  language: Languages,
  edition: UserCheck,
  sidebarCollapse: PanelRightClose,
  sidebarExpand: PanelRightOpen,
  logout: LogOut,
  more: MoreHorizontal,
  edit: PenLine,
  tools: Wrench,
  emptySearch: SearchX,
  library: FolderHeart,
  curriculumMap: Map,
  certification: Award,
  backupExport: Download,
  backupImport: Upload,
  resume: History,
  coverage: Target,
  warning: AlertTriangle,
  equalize: Scale,
  variant: RefreshCw,
  preview: Eye,
  search: Search,
  filter: Filter,
  reset: RotateCcw,
  open: FolderOpen,
  close: X,
  checkCircle: CheckCircle2,
  circleDashed: CircleDashed,
  alertCircle: AlertCircle,
  viewGrid: LayoutGrid,
  viewList: List,
} as const satisfies Record<string, LucideIcon>;

export function getDeskDocIconSpec(tabId: DeskDocumentTabId): DeskIconSpec {
  return DESK_DOC_ICON_MAP[tabId];
}
