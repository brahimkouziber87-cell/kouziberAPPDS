import React, { useEffect, useMemo } from "react";
import { CheckCircle2, CircleDashed, X } from "lucide-react";
import type {
  LessonItem,
  SemesterType,
  TrackData,
} from "../../data/curriculum";
import type { SavedExamRecord } from "../../services/firebaseExamsService";
import {
  computeChapterBundleStatus,
  type ChapterBundleStatusSummary,
} from "./deskLibraryTypes";
import { DESK_ACTION_ICONS, DESK_ICON_STROKE } from "./deskIcons";

export interface TrackCurriculumModalProps {
  isOpen: boolean;
  currentTrack: TrackData;
  selectedLessonIdx: number;
  docLang: "AR" | "FR" | "BILINGUAL";
  records: readonly SavedExamRecord[];
  onSelectLesson: (
    semester: SemesterType,
    dsKey: string,
    flatLessonIdx: number
  ) => void;
  onClose: () => void;
}

interface MappedCurriculumLesson {
  lesson: LessonItem;
  semester: SemesterType;
  dsKey: string;
  flatIdx: number;
  bundle: ChapterBundleStatusSummary;
}

interface TrackCurriculumSummary {
  s1Lessons: MappedCurriculumLesson[];
  s2Lessons: MappedCurriculumLesson[];
  totalLessons: number;
  coveredLessonsCount: number;
  totalSavedForTrack: number;
  overallPercent: number;
}

const MapIcon = DESK_ACTION_ICONS.curriculumMap;
const LibraryIcon = DESK_ACTION_ICONS.library;

/**
 * نافذة «خريطة المسلك» التفاعلية لعرض جميع دروس المسلك النشط موزّعة على الدورتين S1 و S2،
 * متزامنة حياً مع مصدر حقيقة الوثائق المحفوظة ومعزولة تماماً عن الطباعة (`print:hidden no-print`).
 */
export const TrackCurriculumModal: React.FC<TrackCurriculumModalProps> =
  React.memo(
    ({
      isOpen,
      currentTrack,
      selectedLessonIdx,
      docLang,
      records,
      onSelectLesson,
      onClose,
    }) => {
      const isFr = docLang === "FR";

      useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (ev: KeyboardEvent) => {
          if (ev.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
      }, [isOpen, onClose]);

      const summary = useMemo<TrackCurriculumSummary>(() => {
        const s1Lessons: MappedCurriculumLesson[] = [];
        const s2Lessons: MappedCurriculumLesson[] = [];
        let flatIdx = 0;

        const processSemester = (
          sem: SemesterType,
          target: MappedCurriculumLesson[]
        ) => {
          const dsMap = currentTrack.semesters[sem] || {};
          for (const [dsKey, lessons] of Object.entries(dsMap)) {
            for (const lesson of lessons) {
              const bundle = computeChapterBundleStatus(
                records,
                currentTrack.code,
                lesson.lessonAr,
                lesson.lessonFr
              );
              target.push({
                lesson,
                semester: sem,
                dsKey,
                flatIdx,
                bundle,
              });
              flatIdx += 1;
            }
          }
        };

        processSemester("S1", s1Lessons);
        processSemester("S2", s2Lessons);

        const allMapped = [...s1Lessons, ...s2Lessons];
        const totalLessons = allMapped.length;
        const coveredLessonsCount = allMapped.filter(
          (item) => item.bundle.completedCount > 0
        ).length;
        const totalSlotsCompleted = allMapped.reduce(
          (acc, item) => acc + item.bundle.completedCount,
          0
        );
        const totalSlotsPossible = totalLessons * 6;
        const overallPercent =
          totalSlotsPossible > 0
            ? Math.round((totalSlotsCompleted / totalSlotsPossible) * 100)
            : 0;
        const totalSavedForTrack = records.filter(
          (rec) => rec.trackCode === currentTrack.code
        ).length;

        return {
          s1Lessons,
          s2Lessons,
          totalLessons,
          coveredLessonsCount,
          totalSavedForTrack,
          overallPercent,
        };
      }, [currentTrack, records]);

      if (!isOpen) return null;

      const semesterSections: ReadonlyArray<{
        id: SemesterType;
        title: string;
        items: MappedCurriculumLesson[];
      }> = [
        {
          id: "S1",
          title: isFr ? "Semestre 1 (S1)" : "الدورة الأولى (S1)",
          items: summary.s1Lessons,
        },
        {
          id: "S2",
          title: isFr ? "Semestre 2 (S2)" : "الدورة الثانية (S2)",
          items: summary.s2Lessons,
        },
      ];

      return (
        <div
          dir={isFr ? "ltr" : "rtl"}
          role="dialog"
          aria-modal="true"
          aria-label={isFr ? "Carte du programme de la filière" : "خريطة المسلك"}
          data-track-curriculum-modal="true"
          className="print:hidden no-print fixed inset-0 z-[88] bg-slate-950/50 backdrop-blur-xs flex items-start justify-center pt-10 sm:pt-14 pb-6 px-4"
          onClick={onClose}
        >
          <div
            className="w-full max-w-4xl max-h-[84vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* الترويسة */}
            <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center shrink-0">
                  <MapIcon
                    className="w-4 h-4"
                    strokeWidth={DESK_ICON_STROKE.CARD}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-black text-slate-900 truncate">
                      {isFr ? "Carte du programme" : "خريطة المسلك"}
                    </h2>
                    <span className="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[10.5px] font-bold text-teal-800 shrink-0">
                      {currentTrack.code.replace(/_/g, " ")}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-600 truncate">
                    {isFr ? currentTrack.labelFr : currentTrack.labelAr}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={isFr ? "Fermer la carte du programme" : "إغلاق خريطة المسلك"}
                className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" strokeWidth={DESK_ICON_STROKE.CARD} />
              </button>
            </div>

            {/* شريط ملخص الإنجاز الإجمالي */}
            <div className="px-4 sm:px-5 py-3 border-b border-slate-100 bg-white grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-slate-600">
                    {isFr ? "Chapitres couverts" : "الدروس المغطاة"}
                  </div>
                  <div className="text-base font-black text-slate-900 tabular-nums">
                    {summary.coveredLessonsCount} / {summary.totalLessons}
                  </div>
                </div>
                <CheckCircle2
                  className="w-[18px] h-[18px] text-teal-700 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.STAT}
                />
              </div>

              <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold text-slate-600">
                    {isFr ? "Documents enregistrés" : "إجمالي الوثائق المحفوظة"}
                  </div>
                  <div className="text-base font-black text-slate-900 tabular-nums">
                    {summary.totalSavedForTrack}
                  </div>
                </div>
                <LibraryIcon
                  className="w-[18px] h-[18px] text-teal-700 shrink-0"
                  strokeWidth={DESK_ICON_STROKE.STAT}
                />
              </div>

              <div className="rounded-xl border border-slate-200/90 bg-slate-50/70 px-3.5 py-2.5 flex flex-col justify-center gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-600">
                    {isFr ? "Avancement global" : "نسبة الإنجاز الإجمالية"}
                  </span>
                  <span className="text-xs font-mono font-black text-teal-800 tabular-nums">
                    {summary.overallPercent}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-700 transition-all duration-300"
                    style={{ width: `${summary.overallPercent}%` }}
                  />
                </div>
              </div>
            </div>

            {/* توزيع الدروس على الدورتين S1 و S2 */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5 bg-slate-50/40">
              {semesterSections.map((section) => (
                <section key={section.id} className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-200/80">
                    <h3 className="text-xs font-black text-slate-900">
                      {section.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10.5px] font-mono font-bold text-slate-600 tabular-nums">
                      {section.items.length}{" "}
                      {isFr ? "chapitres" : "دروس"}
                    </span>
                  </div>

                  {section.items.length === 0 ? (
                    <p className="text-xs font-semibold text-slate-600 py-3">
                      {isFr
                        ? "Aucun chapitre défini pour ce semestre."
                        : "لا توجد دروس مدرجة في هذه الدورة."}
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 items-stretch">
                      {section.items.map((item) => {
                        const isSelected = item.flatIdx === selectedLessonIdx;
                        const lessonTitle = isFr
                          ? item.lesson.lessonFr || item.lesson.lessonAr
                          : item.lesson.lessonAr || item.lesson.lessonFr;

                        return (
                          <button
                            key={`${item.semester}_${item.dsKey}_${item.flatIdx}`}
                            type="button"
                            onClick={() => {
                              onSelectLesson(
                                item.semester,
                                item.dsKey,
                                item.flatIdx
                              );
                              onClose();
                            }}
                            className={`rounded-xl border p-3 text-start transition-all cursor-pointer h-full flex flex-col justify-between gap-2.5 ${
                              isSelected
                                ? "border-teal-500 bg-teal-50/45 shadow-xs ring-1 ring-teal-200"
                                : "border-slate-200/90 bg-white shadow-2xs hover:border-teal-300 hover:shadow-sm"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-2 min-w-0">
                                <span
                                  className={`mt-0.5 px-1.5 py-0.5 rounded-md text-[10.5px] font-mono font-black tabular-nums shrink-0 ${
                                    isSelected
                                      ? "bg-teal-700 text-white"
                                      : "bg-slate-100 text-slate-700"
                                  }`}
                                >
                                  {String(item.flatIdx + 1).padStart(2, "0")}
                                </span>
                                <div className="min-w-0">
                                  <div
                                    title={lessonTitle}
                                    className="text-xs font-black text-slate-900 line-clamp-2 leading-snug"
                                  >
                                    {lessonTitle}
                                  </div>
                                  <div className="text-[10.5px] font-mono font-semibold text-slate-600 mt-0.5">
                                    {item.dsKey}
                                  </div>
                                </div>
                              </div>

                              <span
                                className={`px-2 py-0.5 rounded-md text-[10.5px] font-mono font-black tabular-nums shrink-0 border ${
                                  item.bundle.completedCount > 0
                                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                    : "bg-slate-50 text-slate-600 border-slate-200"
                                }`}
                              >
                                {item.bundle.completedCount}/
                                {item.bundle.totalCount}
                              </span>
                            </div>

                            {/* 6 شارات مصغرة متسقة مع ChapterBundleStrip */}
                            <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-slate-100">
                              {item.bundle.slots.map((slot) => {
                                const done = slot.count > 0;
                                const shortLabel = isFr
                                  ? slot.shortFr
                                  : slot.shortAr;
                                const fullLabel = isFr
                                  ? slot.labelFr
                                  : slot.labelAr;

                                return (
                                  <span
                                    key={slot.tabId}
                                    title={
                                      done
                                        ? `${fullLabel} (${slot.count})`
                                        : fullLabel
                                    }
                                    className={`inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-bold border whitespace-nowrap ${
                                      done
                                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                        : "bg-slate-50/80 text-slate-600 border-dashed border-slate-300"
                                    }`}
                                  >
                                    {done ? (
                                      <CheckCircle2
                                        className="w-3 h-3 text-emerald-600 shrink-0"
                                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                                      />
                                    ) : (
                                      <CircleDashed
                                        className="w-3 h-3 text-slate-500 shrink-0"
                                        strokeWidth={DESK_ICON_STROKE.CONTROL}
                                      />
                                    )}
                                    <span>{shortLabel}</span>
                                    {slot.count > 1 && (
                                      <span className="font-mono text-[9.5px] font-black text-emerald-900 tabular-nums">
                                        ×{slot.count}
                                      </span>
                                    )}
                                  </span>
                                );
                              })}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* التذييل */}
            <div className="px-4 sm:px-5 py-2.5 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-600">
              <span>
                {isFr
                  ? "Cliquez sur un chapitre pour l'ouvrir immédiatement dans l'éditeur."
                  : "انقر على أي درس لفتحه فوراً داخل المحرر."}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span>{isFr ? "Fermer" : "إغلاق"}</span>
                <kbd className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-white border border-slate-300 text-slate-700 shadow-2xs">
                  Esc
                </kbd>
              </span>
            </div>
          </div>
        </div>
      );
    }
  );

TrackCurriculumModal.displayName = "TrackCurriculumModal";

export default TrackCurriculumModal;
