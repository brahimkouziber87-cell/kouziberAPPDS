import React from "react";
import type { AuthenticCourseAndSeriesChapter } from "../../data/kouziberAuthenticCoursSeriesBank";
import { renderCourseRichMathHtml } from "../../utils/kouziberCoursAndSeriesEngine";

export interface SummaryPreviewSheetProps {
  chapter?: AuthenticCourseAndSeriesChapter | null;
  isFr?: boolean;
  isRibbon?: boolean;
  children?: React.ReactNode;
  className?: string;
}

/**
 * عارض الملخص المركز للدرس والتوزيع السنوي — مكوّن مستقل محمّل كسولياً بـ React.lazy و React.memo.
 */
export const SummaryPreviewSheet: React.FC<SummaryPreviewSheetProps> =
  React.memo(({ chapter, isFr = false, isRibbon = false, children, className = "" }) => {
    if (children) {
      return (
        <div
          data-preview-sheet="SUMMARY"
          className={`preview-sheet-summary ${className}`}
        >
          {children}
        </div>
      );
    }

    if (!chapter) return null;
    const isArDoc = !isFr;

    return (
      <div
        data-preview-sheet="SUMMARY"
        className={`avoid-break rounded-xl border-2 border-slate-800 overflow-hidden bg-white ${className}`}
      >
        <div
          className={`px-4 py-2 text-white font-black text-sm ${
            isRibbon ? "bg-orange-700" : "bg-teal-900"
          }`}
        >
          {isFr
            ? `L'essentiel du chapitre — ${chapter.chapterTitleFr}`
            : `خلاصة الدرس المركز — ${chapter.chapterTitleAr}`}
        </div>
        <table className="w-full text-xs md:text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-900 border-b border-slate-300">
              <th className="p-2.5 text-start w-1/3 border-e border-slate-300 font-black">
                {isFr ? "Notion / Théorème" : "المفهوم أو الخاصية"}
              </th>
              <th className="p-2.5 text-start font-black">
                {isFr
                  ? "Formule / Caractérisation clé"
                  : "الصيغة الرياضية الأساسية"}
              </th>
            </tr>
          </thead>
          <tbody>
            {chapter.resumeTable.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
              >
                <td className="p-2.5 border-t border-e border-slate-200 font-bold text-slate-900">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: renderCourseRichMathHtml(
                        isArDoc ? row.notionAr : row.notionFr
                      ),
                    }}
                  />
                </td>
                <td className="p-2.5 border-t border-slate-200 text-slate-900">
                  <div
                    dangerouslySetInnerHTML={{
                      __html: renderCourseRichMathHtml(
                        isArDoc ? row.formulaAr : row.formulaFr
                      ),
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  });

SummaryPreviewSheet.displayName = "SummaryPreviewSheet";

export default SummaryPreviewSheet;
