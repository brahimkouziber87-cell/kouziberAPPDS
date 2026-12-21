import React from "react";

export interface PreviewSheetShellProps {
  children: React.ReactNode;
  className?: string;
  sheetKind: "DS_142_08";
}

/**
 * عارض الفروض المحروسة الموحّد (DS 142-08) — مكوّن مستقل محمّل كسولياً بـ React.lazy و React.memo
 * لعزل شجرة DOM الخاصة بالفروض المحروسة عن باقي الوحدات البيداغوجية.
 */
export const DSPreviewSheet: React.FC<PreviewSheetShellProps> = React.memo(
  ({ children, className = "", sheetKind }) => {
    return (
      <div
        data-preview-sheet={sheetKind}
        className={`preview-sheet-ds ${className}`}
      >
        {children}
      </div>
    );
  }
);

DSPreviewSheet.displayName = "DSPreviewSheet";

export default DSPreviewSheet;
