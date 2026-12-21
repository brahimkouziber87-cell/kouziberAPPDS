import React from "react";

export interface FichePreviewSheetProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * عارض الجذاذة التربوية الرسمية OP 2007 وملفات الدروس الكاملة (cours.sty / Fiche Chapitre)
 * مكوّن مستقل محمّل كسولياً بـ React.lazy و React.memo.
 */
export const FichePreviewSheet: React.FC<FichePreviewSheetProps> = React.memo(
  ({ children, className = "" }) => {
    return (
      <div
        data-preview-sheet="FICHE_OP2007"
        className={`preview-sheet-fiche ${className}`}
      >
        {children}
      </div>
    );
  }
);

FichePreviewSheet.displayName = "FichePreviewSheet";

export default FichePreviewSheet;
