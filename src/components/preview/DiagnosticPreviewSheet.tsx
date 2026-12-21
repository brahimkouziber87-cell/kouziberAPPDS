import React from "react";

export interface DiagnosticPreviewSheetProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * عارض الرائز التشخيصي وبداية السنة — مكوّن مستقل محمّل كسولياً بـ React.lazy و React.memo.
 */
export const DiagnosticPreviewSheet: React.FC<DiagnosticPreviewSheetProps> =
  React.memo(({ children, className = "" }) => {
    return (
      <div
        data-preview-sheet="DIAGNOSTIC"
        className={`preview-sheet-diagnostic ${className}`}
      >
        {children}
      </div>
    );
  });

DiagnosticPreviewSheet.displayName = "DiagnosticPreviewSheet";

export default DiagnosticPreviewSheet;
