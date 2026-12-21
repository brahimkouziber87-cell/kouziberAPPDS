import { useEffect, useState } from "react";

const WORKSPACE_UI_MODE_STORAGE_KEY = "kouziber_workspace_ui_mode_v1";

/**
 * خطاف مركزي لإدارة وضع الواجهة (المكتبي / المتقدم) وحالات فتح وإغلاق النوافذ المنبثقة.
 */
export function useUiModals() {
  const [workspaceUiMode, setWorkspaceUiMode] = useState<"DESK" | "ADVANCED">(() => {
    if (typeof window === "undefined") return "DESK";
    try {
      const saved = window.localStorage.getItem(WORKSPACE_UI_MODE_STORAGE_KEY);
      return saved === "ADVANCED" ? "ADVANCED" : "DESK";
    } catch {
      return "DESK";
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(WORKSPACE_UI_MODE_STORAGE_KEY, workspaceUiMode);
    } catch {
      // ignore storage errors
    }
  }, [workspaceUiMode]);

  const [showLogoStudio, setShowLogoStudio] = useState<boolean>(false);
  const [showAPKModal, setShowAPKModal] = useState<boolean>(false);
  const [showSmartQcmScannerModal, setShowSmartQcmScannerModal] = useState<boolean>(false);
  const [showIndividualRemediationModal, setShowIndividualRemediationModal] =
    useState<boolean>(false);
  const [showCrossPlatformSyncModal, setShowCrossPlatformSyncModal] =
    useState<boolean>(false);
  const [isBaremeModalOpen, setIsBaremeModalOpen] = useState<boolean>(false);
  const [isExportCenterOpen, setIsExportCenterOpen] = useState<boolean>(false);
  const [isJsonConfigModalOpen, setIsJsonConfigModalOpen] = useState<boolean>(false);
  const [showAuditPanel, setShowAuditPanel] = useState<boolean>(false);
  const [showQuickEditor, setShowQuickEditor] = useState<boolean>(false);
  const [showCalligraphySimulator, setShowCalligraphySimulator] = useState<boolean>(false);
  const [showCompleteUnitDossierModal, setShowCompleteUnitDossierModal] =
    useState<boolean>(false);
  const [showCompanionBridgeModal, setShowCompanionBridgeModal] =
    useState<boolean>(false);
  const [showCentralFirebaseHubModal, setShowCentralFirebaseHubModal] =
    useState<boolean>(false);
  const [showSystemAuditSandboxModal, setShowSystemAuditSandboxModal] =
    useState<boolean>(false);
  const [showDiagnosticAndSpecStudioModal, setShowDiagnosticAndSpecStudioModal] =
    useState<boolean>(false);
  const [showMoroccanPortfolio14208Modal, setShowMoroccanPortfolio14208Modal] =
    useState<boolean>(false);
  const [showTeacherSpaceHubModal, setShowTeacherSpaceHubModal] =
    useState<boolean>(false);
  const [showQuickVoiceDictation, setShowQuickVoiceDictation] =
    useState<boolean>(false);
  const [showLatexCleanerModal, setShowLatexCleanerModal] = useState<boolean>(false);
  const [showPrintLayoutTemplatesModal, setShowPrintLayoutTemplatesModal] =
    useState<boolean>(false);
  const [showExerciseSolutionQrModal, setShowExerciseSolutionQrModal] =
    useState<boolean>(false);
  const [showNewExamWizard, setShowNewExamWizard] = useState<boolean>(false);
  const [showCommandPalette, setShowCommandPalette] = useState<boolean>(false);
  const [showClassroomProjection, setShowClassroomProjection] = useState<boolean>(false);
  const [showMassarGradebook, setShowMassarGradebook] = useState<boolean>(false);
  const [showCustomExamComposer, setShowCustomExamComposer] = useState<boolean>(false);
  const [showAsymptoteVisualizer, setShowAsymptoteVisualizer] = useState<boolean>(false);
  const [isBatchPrintModalOpen, setIsBatchPrintModalOpen] = useState<boolean>(false);
  const [showImportedExamStudio, setShowImportedExamStudio] = useState<boolean>(false);
  const [showAiDiagnosticsModal, setShowAiDiagnosticsModal] = useState<boolean>(false);
  const [showFavoritesModal, setShowFavoritesModal] = useState<boolean>(false);
  const [showDualExamComparisonModal, setShowDualExamComparisonModal] =
    useState<boolean>(false);
  const [showLmsExportModal, setShowLmsExportModal] = useState<boolean>(false);
  const [showMathInspectorStudioModal, setShowMathInspectorStudioModal] =
    useState<boolean>(false);
  const [showInteractiveQuizModal, setShowInteractiveQuizModal] = useState<boolean>(false);
  const [showWolframVerifierModal, setShowWolframVerifierModal] = useState<boolean>(false);
  const [showAdvancedPedagogyModal, setShowAdvancedPedagogyModal] =
    useState<boolean>(false);
  const [showDidacticChecklistModal, setShowDidacticChecklistModal] =
    useState<boolean>(false);
  const [showRemedialExamModal, setShowRemedialExamModal] = useState<boolean>(false);
  const [showPythonLabModal, setShowPythonLabModal] = useState<boolean>(false);
  const [showPedagogicalAiModal, setShowPedagogicalAiModal] = useState<boolean>(false);
  const [isExportDashboardOpen, setIsExportDashboardOpen] = useState<boolean>(false);
  const [isOcrScannerModalOpen, setIsOcrScannerModalOpen] = useState<boolean>(false);
  const [isWeeklyTimetableOpen, setIsWeeklyTimetableOpen] = useState<boolean>(false);
  const [isLessonPresentationOpen, setIsLessonPresentationOpen] = useState<boolean>(false);
  const [isGeoGebraLibraryOpen, setIsGeoGebraLibraryOpen] = useState<boolean>(false);
  const [isVoiceCommandStudioOpen, setIsVoiceCommandStudioOpen] = useState<boolean>(false);
  const [showFourProposalsModal, setShowFourProposalsModal] = useState<boolean>(false);
  const [showSevenStrategicProposalsModal, setShowSevenStrategicProposalsModal] =
    useState<boolean>(false);
  const [showReprographicsStudioModal, setShowReprographicsStudioModal] =
    useState<boolean>(false);

  return {
    workspaceUiMode,
    setWorkspaceUiMode,
    showLogoStudio,
    setShowLogoStudio,
    showAPKModal,
    setShowAPKModal,
    showSmartQcmScannerModal,
    setShowSmartQcmScannerModal,
    showIndividualRemediationModal,
    setShowIndividualRemediationModal,
    showCrossPlatformSyncModal,
    setShowCrossPlatformSyncModal,
    isBaremeModalOpen,
    setIsBaremeModalOpen,
    isExportCenterOpen,
    setIsExportCenterOpen,
    isJsonConfigModalOpen,
    setIsJsonConfigModalOpen,
    showAuditPanel,
    setShowAuditPanel,
    showQuickEditor,
    setShowQuickEditor,
    showCalligraphySimulator,
    setShowCalligraphySimulator,
    showCompleteUnitDossierModal,
    setShowCompleteUnitDossierModal,
    showCompanionBridgeModal,
    setShowCompanionBridgeModal,
    showCentralFirebaseHubModal,
    setShowCentralFirebaseHubModal,
    showSystemAuditSandboxModal,
    setShowSystemAuditSandboxModal,
    showDiagnosticAndSpecStudioModal,
    setShowDiagnosticAndSpecStudioModal,
    showMoroccanPortfolio14208Modal,
    setShowMoroccanPortfolio14208Modal,
    showTeacherSpaceHubModal,
    setShowTeacherSpaceHubModal,
    showQuickVoiceDictation,
    setShowQuickVoiceDictation,
    showLatexCleanerModal,
    setShowLatexCleanerModal,
    showPrintLayoutTemplatesModal,
    setShowPrintLayoutTemplatesModal,
    showExerciseSolutionQrModal,
    setShowExerciseSolutionQrModal,
    showNewExamWizard,
    setShowNewExamWizard,
    showCommandPalette,
    setShowCommandPalette,
    showClassroomProjection,
    setShowClassroomProjection,
    showMassarGradebook,
    setShowMassarGradebook,
    showCustomExamComposer,
    setShowCustomExamComposer,
    showAsymptoteVisualizer,
    setShowAsymptoteVisualizer,
    isBatchPrintModalOpen,
    setIsBatchPrintModalOpen,
    showImportedExamStudio,
    setShowImportedExamStudio,
    showAiDiagnosticsModal,
    setShowAiDiagnosticsModal,
    showFavoritesModal,
    setShowFavoritesModal,
    showDualExamComparisonModal,
    setShowDualExamComparisonModal,
    showLmsExportModal,
    setShowLmsExportModal,
    showMathInspectorStudioModal,
    setShowMathInspectorStudioModal,
    showInteractiveQuizModal,
    setShowInteractiveQuizModal,
    showWolframVerifierModal,
    setShowWolframVerifierModal,
    showAdvancedPedagogyModal,
    setShowAdvancedPedagogyModal,
    showDidacticChecklistModal,
    setShowDidacticChecklistModal,
    showRemedialExamModal,
    setShowRemedialExamModal,
    showPythonLabModal,
    setShowPythonLabModal,
    showPedagogicalAiModal,
    setShowPedagogicalAiModal,
    isExportDashboardOpen,
    setIsExportDashboardOpen,
    isOcrScannerModalOpen,
    setIsOcrScannerModalOpen,
    isWeeklyTimetableOpen,
    setIsWeeklyTimetableOpen,
    isLessonPresentationOpen,
    setIsLessonPresentationOpen,
    isGeoGebraLibraryOpen,
    setIsGeoGebraLibraryOpen,
    isVoiceCommandStudioOpen,
    setIsVoiceCommandStudioOpen,
    showFourProposalsModal,
    setShowFourProposalsModal,
    showSevenStrategicProposalsModal,
    setShowSevenStrategicProposalsModal,
    showReprographicsStudioModal,
    setShowReprographicsStudioModal,
  };
}
