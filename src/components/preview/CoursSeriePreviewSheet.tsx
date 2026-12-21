import React from "react";
import {
  renderCourseInlineMathHtml,
  renderCourseRichMathHtml,
} from "../../utils/kouziberCoursAndSeriesEngine";
import type { AuthenticCourseAndSeriesChapter } from "../../data/kouziberAuthenticCoursSeriesBank";

export interface CoursSeriePreviewSheetProps {
  chapter: AuthenticCourseAndSeriesChapter;
  direction: string;
  school: string;
  prof: string;
  year: string;
  trackLabel: string;
  isFr: boolean;
  isRibbon: boolean;
  serieExerciseCount: number;
  includeDetailedSolutions: boolean;
}

/**
 * عارض سلاسل التمارين الموضوعاتية المتدرجة (cours.sty / Fiche Chapitre)
 * مكوّن مستقل محمّل كسولياً بـ React.lazy و React.memo.
 */
export const CoursSeriePreviewSheet: React.FC<CoursSeriePreviewSheetProps> =
  React.memo(
    ({
      chapter,
      direction,
      school,
      prof,
      year,
      trackLabel,
      isFr,
      isRibbon,
      serieExerciseCount,
      includeDetailedSolutions,
    }) => {
      const isArDoc = !isFr;
      const seriesToDisplay = chapter.thematicSeries.slice(
        0,
        Math.max(1, serieExerciseCount)
      );
      let prevTheme = "";

      return (
        <div
          data-preview-sheet="COURS_SERIE"
          className={`space-y-4 text-xs md:text-sm ${
            isRibbon
              ? isFr
                ? "border-l-[10px] border-orange-600 pl-4"
                : "border-r-[10px] border-orange-600 pr-4"
              : ""
          }`}
        >
          <div
            data-sync-section="HEADER"
            className={`rounded-xl p-4 border-2 ${
              isRibbon
                ? "border-orange-600 bg-gradient-to-r from-orange-50 to-rose-50"
                : "border-teal-800 bg-white"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700">
              <span>
                {direction} — {school}
              </span>
              <span>
                {trackLabel} · {prof} ({year})
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <h3
                className={`text-lg md:text-xl font-black ${
                  isRibbon ? "text-orange-900" : "text-teal-900"
                }`}
              >
                {isFr
                  ? `Série d'exercices thématique — ${chapter.chapterTitleFr}`
                  : `سلسلة التمارين الموضوعاتية المتدرجة — ${chapter.chapterTitleAr}`}
              </h3>
              <span
                className={`px-3 py-0.5 rounded-full text-xs font-black text-white ${
                  isRibbon ? "bg-orange-600" : "bg-teal-700"
                }`}
              >
                {seriesToDisplay.length}{" "}
                {isFr ? "exercices gradués" : "تمارين متدرجة"}
              </span>
            </div>
          </div>

          <div data-sync-section="EXERCISES" className="space-y-3">
            {seriesToDisplay.map((ex, idx) => {
              const theme = isArDoc ? ex.themeAr : ex.themeFr;
              const showThemeHeading = theme !== prevTheme;
              prevTheme = theme;
              const qs = isArDoc ? ex.questionsAr : ex.questionsFr;
              const cols =
                ex.columns && ex.columns >= 2 && qs.length >= 2
                  ? ex.columns
                  : 1;
              return (
                <React.Fragment key={idx}>
                  {showThemeHeading && (
                    <div
                      className={`font-black text-xs md:text-sm border-b-2 pb-1 pt-2 flex items-center gap-1.5 ${
                        isRibbon
                          ? "text-orange-800 border-orange-500"
                          : "text-teal-900 border-teal-700"
                      }`}
                    >
                      <span>◆</span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: renderCourseInlineMathHtml(theme),
                        }}
                      />
                    </div>
                  )}
                  <div
                    className={`avoid-break rounded-xl border bg-white p-3.5 space-y-2 shadow-2xs ${
                      isRibbon
                        ? "border-orange-300 border-s-4 border-s-orange-600"
                        : "border-slate-300 border-s-4 border-s-teal-700"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="font-black text-slate-950">
                        {isFr
                          ? `Exercice ${String(idx + 1).padStart(2, "0")}`
                          : `التمرين ${String(idx + 1).padStart(2, "0")}`}
                      </span>
                      <span
                        className={`text-xs font-black px-2 py-0.5 rounded ${
                          isRibbon
                            ? "bg-orange-100 text-orange-900"
                            : "bg-teal-50 text-teal-900"
                        }`}
                      >
                        {ex.stars} · {ex.level}
                      </span>
                    </div>
                    {(isArDoc ? ex.introAr : ex.introFr) && (
                      <div
                        className="text-slate-800"
                        dangerouslySetInnerHTML={{
                          __html: renderCourseRichMathHtml(
                            (isArDoc ? ex.introAr : ex.introFr) || ""
                          ),
                        }}
                      />
                    )}
                    <div
                      className={`grid gap-2 ${
                        cols === 3
                          ? "grid-cols-1 md:grid-cols-3"
                          : cols === 2
                          ? "grid-cols-1 md:grid-cols-2"
                          : "grid-cols-1"
                      }`}
                    >
                      {qs.map((q, qIdx) => (
                        <div
                          key={qIdx}
                          className="flex items-start gap-1.5 leading-relaxed"
                        >
                          <span className="font-black text-slate-900 shrink-0">
                            {qIdx + 1}.
                          </span>
                          <div
                            className="flex-1"
                            dangerouslySetInnerHTML={{
                              __html: renderCourseRichMathHtml(q),
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {includeDetailedSolutions && (
            <div
              data-sync-section="SOLUTIONS"
              className="pt-4 border-t-2 border-emerald-700 space-y-3"
            >
              <h4 className="font-black text-sm md:text-base text-emerald-950 bg-emerald-100 border border-emerald-300 px-3.5 py-2 rounded-lg">
                {isFr
                  ? `Corrigé détaillé de la série — ${chapter.chapterTitleFr}`
                  : `عناصر الإجابة والحلول المفصلة — ${chapter.chapterTitleAr}`}
              </h4>
              {seriesToDisplay.map((ex, idx) => (
                <div
                  key={idx}
                  className="avoid-break rounded-lg border border-emerald-300 bg-emerald-50/40 p-3 space-y-1.5"
                >
                  <div className="font-black text-emerald-900">
                    {isFr
                      ? `Corrigé Exercice ${String(idx + 1).padStart(2, "0")}`
                      : `حل التمرين ${String(idx + 1).padStart(2, "0")}`}
                  </div>
                  <ol className="list-decimal list-inside space-y-1 text-slate-800">
                    {(isArDoc ? ex.solutionsAr : ex.solutionsFr).map(
                      (sol, sIdx) => (
                        <li
                          key={sIdx}
                          className="leading-relaxed"
                          dangerouslySetInnerHTML={{
                            __html: renderCourseRichMathHtml(sol),
                          }}
                        />
                      )
                    )}
                  </ol>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
  );

CoursSeriePreviewSheet.displayName = "CoursSeriePreviewSheet";

export default CoursSeriePreviewSheet;
