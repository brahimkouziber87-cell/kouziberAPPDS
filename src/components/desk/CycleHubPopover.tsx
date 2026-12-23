import React, { useMemo } from "react";
import { GraduationCap, X } from "lucide-react";
import { CURRICULUM_DB, type TrackData } from "../../data/curriculum";

export interface CycleHubPopoverProps {
  isOpen: boolean;
  selectedTrackCode: string;
  docLang: "AR" | "FR" | "BILINGUAL";
  onSelectTrack: (trackCode: string) => void;
  onClose: () => void;
}

interface CycleGroup {
  id: string;
  titleAr: string;
  titleFr: string;
  tracks: Array<{ code: string; data: TrackData }>;
}

/**
 * بوابة الأسلاك السريعة لاختيار المسلك من بين المسالك الـ 19 موزعة على بطاقات واضحة.
 * بأنواع TypeScript صارمة ومعزولة تماماً عن الطباعة (`print:hidden no-print`).
 */
export const CycleHubPopover: React.FC<CycleHubPopoverProps> = React.memo(
  ({ isOpen, selectedTrackCode, docLang, onSelectTrack, onClose }) => {
    const isFr = docLang === "FR";

    const groups = useMemo<CycleGroup[]>(() => {
      const entries = Object.entries(CURRICULUM_DB).map(([code, data]) => ({
        code,
        data,
      }));
      const bucket = (
        id: string,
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

    if (!isOpen) return null;

    return (
      <div
        dir={isFr ? "ltr" : "rtl"}
        data-cycle-hub-popover="true"
        className="print:hidden no-print fixed inset-0 z-[85] bg-slate-950/45 backdrop-blur-xs flex items-start justify-center pt-16 px-4"
        onClick={onClose}
      >
        <div
          className="w-full max-w-3xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-teal-700" />
              <h2 className="text-xs font-black text-slate-900">
                {isFr
                  ? `Sélecteur rapide des filières (${Object.keys(CURRICULUM_DB).length})`
                  : `بوابة الأسلاك والمسالك (${Object.keys(CURRICULUM_DB).length} مسلكاً)`}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition cursor-pointer"
              aria-label={isFr ? "Fermer" : "إغلاق"}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[72vh] overflow-y-auto">
            {groups.map((group) => (
              <div
                key={group.id}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-[11px] font-black text-slate-800">
                    {isFr ? group.titleFr : group.titleAr}
                  </h3>
                  <span className="text-[10px] font-mono font-bold text-slate-500">
                    {group.tracks.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.tracks.map(({ code, data }) => {
                    const active = code === selectedTrackCode;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => {
                          onSelectTrack(code);
                          onClose();
                        }}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                          active
                            ? "bg-teal-700 text-white border-teal-800 shadow-2xs"
                            : "bg-white text-slate-700 border-slate-200 hover:border-teal-400 hover:text-teal-900"
                        }`}
                      >
                        {isFr ? data.labelFr : data.labelAr}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
);

CycleHubPopover.displayName = "CycleHubPopover";

export default CycleHubPopover;
