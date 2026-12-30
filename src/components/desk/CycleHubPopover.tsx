import React, { useEffect, useMemo, useState } from "react";
import { GraduationCap } from "lucide-react";
import { CURRICULUM_DB, type TrackData } from "../../data/curriculum";
import {
  DESK_ACTION_ICONS,
  DESK_CYCLE_ICON_MAP,
  DESK_ICON_STROKE,
  type DeskCycleId,
} from "./deskIcons";

const CheckIcon = DESK_ACTION_ICONS.saved;
const CloseIcon = DESK_ACTION_ICONS.close;
const SearchIcon = DESK_ACTION_ICONS.search;

export interface CycleHubPopoverProps {
  isOpen: boolean;
  selectedTrackCode: string;
  docLang: "AR" | "FR" | "BILINGUAL";
  savedCountsByTrack?: Readonly<Record<string, number>>;
  onSelectTrack: (trackCode: string) => void;
  onClose: () => void;
}

interface CycleGroup {
  id: DeskCycleId;
  titleAr: string;
  titleFr: string;
  tracks: Array<{ code: string; data: TrackData }>;
}

type TrackStreamKind = "AR" | "BIOF" | "AEFE";

function getTrackStreamKind(code: string, data: TrackData): TrackStreamKind {
  if (data.system === "MISSION_FRANCAISE") return "AEFE";
  if (/\bBIOF\b/i.test(data.labelFr) || code === "1BAC_SM") return "BIOF";
  return "AR";
}

function getTrackStreamBadgeClass(
  kind: TrackStreamKind,
  active: boolean
): string {
  if (active) {
    return "bg-white/20 text-white border-white/25";
  }
  if (kind === "AEFE") {
    return "bg-indigo-50 text-indigo-800 border-indigo-200";
  }
  if (kind === "BIOF") {
    return "bg-sky-50 text-sky-800 border-sky-200";
  }
  return "bg-slate-100 text-slate-600 border-slate-200";
}

/**
 * بوابة الأسلاك السريعة لاختيار المسلك من بين المسالك الـ 19 موزعة على بطاقات واضحة
 * بأيقونات الأسلاك الموحّدة وشارات التمييز بين المسلك العام (AR) والدولي (BIOF / AEFE).
 */
export const CycleHubPopover: React.FC<CycleHubPopoverProps> = React.memo(
  ({
    isOpen,
    selectedTrackCode,
    docLang,
    savedCountsByTrack,
    onSelectTrack,
    onClose,
  }) => {
    const isFr = docLang === "FR";
    const [searchQuery, setSearchQuery] = useState("");

    useEffect(() => {
      if (!isOpen) setSearchQuery("");
    }, [isOpen]);

    const groups = useMemo<CycleGroup[]>(() => {
      const entries = Object.entries(CURRICULUM_DB).map(([code, data]) => ({
        code,
        data,
      }));
      const bucket = (
        id: DeskCycleId,
        titleAr: string,
        titleFr: string,
        pred: (item: { code: string; data: TrackData }) => boolean
      ): CycleGroup => ({
        id,
        titleAr,
        titleFr,
        tracks: entries.filter(pred),
      });

      const list: CycleGroup[] = [
        bucket(
          "TC",
          "الجذع المشترك",
          "Tronc Commun",
          ({ data }) => data.system !== "MISSION_FRANCAISE" && data.cycle === "TC"
        ),
        bucket(
          "1BAC",
          "الأولى باكالوريا",
          "1ère Baccalauréat",
          ({ data }) =>
            data.system !== "MISSION_FRANCAISE" && data.cycle === "1BAC"
        ),
        bucket(
          "2BAC",
          "الثانية باكالوريا",
          "2ème Baccalauréat",
          ({ data }) =>
            data.system !== "MISSION_FRANCAISE" && data.cycle === "2BAC"
        ),
        bucket(
          "AEFE",
          "البعثة الفرنسية (AEFE)",
          "Lycée Français (AEFE)",
          ({ data }) => data.system === "MISSION_FRANCAISE"
        ),
      ];

      return list.filter((g) => g.tracks.length > 0);
    }, []);

    const filteredGroups = useMemo<CycleGroup[]>(() => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return groups;
      return groups
        .map((group) => ({
          ...group,
          tracks: group.tracks.filter(({ code, data }) =>
            `${code} ${data.labelAr} ${data.labelFr}`
              .toLowerCase()
              .includes(q)
          ),
        }))
        .filter((g) => g.tracks.length > 0);
    }, [groups, searchQuery]);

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
        dir={isFr ? "ltr" : "rtl"}
        role="dialog"
        aria-modal="true"
        aria-label={isFr ? "Sélecteur rapide des filières" : "بوابة الأسلاك والمسالك"}
        data-cycle-hub-popover="true"
        className="print:hidden no-print fixed inset-0 z-[85] bg-slate-950/45 backdrop-blur-xs flex items-start justify-center pt-16 pb-6 px-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                <GraduationCap
                  className="w-4 h-4"
                  strokeWidth={DESK_ICON_STROKE.CARD}
                />
              </div>
              <h2 className="text-xs font-black text-slate-900 truncate">
                {isFr
                  ? `Sélecteur rapide des filières (${Object.keys(CURRICULUM_DB).length})`
                  : `بوابة الأسلاك والمسالك (${Object.keys(CURRICULUM_DB).length} مسلكاً)`}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold text-slate-500">
                <span className="px-1.5 py-0.5 rounded border bg-slate-100 text-slate-600 border-slate-200 font-mono">
                  AR
                </span>
                <span className="px-1.5 py-0.5 rounded border bg-sky-50 text-sky-800 border-sky-200 font-mono">
                  BIOF
                </span>
                <span className="px-1.5 py-0.5 rounded border bg-indigo-50 text-indigo-800 border-indigo-200 font-mono">
                  AEFE
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition cursor-pointer"
                aria-label={isFr ? "Fermer" : "إغلاق"}
              >
                <CloseIcon className="w-4 h-4" strokeWidth={DESK_ICON_STROKE.CARD} />
              </button>
            </div>
          </div>

          {/* شريط البحث السريع داخل المسالك الـ 19 */}
          <div className="px-4 py-2.5 border-b border-slate-100 bg-white">
            <div className="relative">
              <SearchIcon
                className="w-3.5 h-3.5 text-slate-500 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={DESK_ICON_STROKE.CONTROL}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isFr
                    ? "Rechercher une filière (ex: 2BAC, PC, SM, AEFE)..."
                    : "ابحث عن مسلك (مثال: الثانية باك، علوم فيزيائية، BIOF)..."
                }
                aria-label={isFr ? "Filtrer les filières" : "تصفية المسالك"}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 ps-8 pe-3 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white transition"
              />
            </div>
          </div>

          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3.5 max-h-[65vh] overflow-y-auto items-stretch">
            {filteredGroups.length === 0 ? (
              <div className="md:col-span-2 py-8 text-center text-xs font-bold text-slate-500">
                {isFr
                  ? "Aucune filière ne correspond à votre recherche."
                  : "لا يوجد مسلك مطابق لعبارة البحث."}
              </div>
            ) : (
              filteredGroups.map((group) => {
              const cycleSpec = DESK_CYCLE_ICON_MAP[group.id];
              const CycleIcon = cycleSpec.icon;
              const hasActiveTrack = group.tracks.some(
                ({ code }) => code === selectedTrackCode
              );

              return (
                <section
                  key={group.id}
                  className={`rounded-xl border p-3.5 space-y-2.5 flex flex-col transition-all ${
                    hasActiveTrack
                      ? "border-teal-300 bg-teal-50/25 shadow-xs"
                      : "border-slate-200/90 bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
                    <div className="flex items-center gap-2 min-w-0">
                      <div
                        className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${cycleSpec.badgeClass}`}
                      >
                        <CycleIcon
                          className="w-4 h-4"
                          strokeWidth={DESK_ICON_STROKE.CARD}
                        />
                      </div>
                      <h3 className="text-xs font-black text-slate-900 truncate">
                        {isFr ? group.titleFr : group.titleAr}
                      </h3>
                    </div>
                    <span className="text-[10.5px] font-mono font-bold px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-slate-600 tabular-nums shrink-0">
                      {group.tracks.length}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {group.tracks.map(({ code, data }) => {
                      const active = code === selectedTrackCode;
                      const streamKind = getTrackStreamKind(code, data);
                      const savedCount = savedCountsByTrack?.[code] ?? 0;

                      return (
                        <button
                          key={code}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            onSelectTrack(code);
                            onClose();
                          }}
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer text-start ${
                            active
                              ? "bg-teal-700 text-white border-teal-800 shadow-xs ring-2 ring-teal-200"
                              : "bg-white text-slate-800 border-slate-200 hover:border-teal-400 hover:bg-teal-50/40 hover:text-teal-950"
                          }`}
                        >
                          {active && (
                            <CheckIcon
                              className="w-3.5 h-3.5 shrink-0"
                              strokeWidth={2.5}
                            />
                          )}
                          <span className="leading-snug">
                            {isFr ? data.labelFr : data.labelAr}
                          </span>
                          <span
                            className={`px-1.5 py-0.5 rounded border text-[9.5px] font-mono font-black shrink-0 ${getTrackStreamBadgeClass(
                              streamKind,
                              active
                            )}`}
                          >
                            {streamKind}
                          </span>
                          {savedCount > 0 && (
                            <span
                              title={
                                isFr
                                  ? `${savedCount} document(s) enregistré(s)`
                                  : `${savedCount} وثيقة محفوظة`
                              }
                              className={`px-1.5 py-0.5 rounded text-[9.5px] font-mono font-black tabular-nums shrink-0 ${
                                active
                                  ? "bg-white/25 text-white"
                                  : "bg-emerald-50 text-emerald-800 border border-emerald-200"
                              }`}
                            >
                              {savedCount}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })
            )}
          </div>
        </div>
      </div>
    );
  }
);

CycleHubPopover.displayName = "CycleHubPopover";

export default CycleHubPopover;
