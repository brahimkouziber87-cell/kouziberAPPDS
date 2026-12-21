import { useRef, useState } from "react";
import { User } from "firebase/auth";
import { DriveFileItem } from "../services/googleDrive";

export interface LibrarySyncInitialSnapshot<TSnapshot> {
  initialHistoryEntry: TSnapshot;
}

/**
 * خطاف مركزي لإدارة سجل التراجع/الإعادة وحالة المزامنة السحابية مع Google Drive.
 */
export function useLibrarySync<TSnapshot>(
  initial: LibrarySyncInitialSnapshot<TSnapshot>
) {
  const [history, setHistory] = useState<TSnapshot[]>([
    initial.initialHistoryEntry,
  ]);
  const [historyIndex, setHistoryIndex] = useState<number>(0);
  const isHistoryNavigatingRef = useRef<boolean>(false);

  const [driveUser, setDriveUser] = useState<User | null>(null);
  const [driveToken, setDriveToken] = useState<string | null>(null);
  const [isLoggingInDrive, setIsLoggingInDrive] = useState<boolean>(false);
  const [isUploadingDrive, setIsUploadingDrive] = useState<boolean>(false);
  const [showDrivePanel, setShowDrivePanel] = useState<boolean>(false);
  const [driveFiles, setDriveFiles] = useState<DriveFileItem[]>([]);
  const [isLoadingDriveFiles, setIsLoadingDriveFiles] = useState<boolean>(false);
  const [fileToDelete, setFileToDelete] = useState<DriveFileItem | null>(null);

  const [driveAutoSyncEnabled, setDriveAutoSyncEnabled] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem("prof_math_drive_auto_sync_enabled");
      return stored === null ? true : stored === "true";
    } catch {
      return true;
    }
  });
  const [lastDriveSyncTime, setLastDriveSyncTime] = useState<Date | null>(null);
  const [isSyncingDriveSettings, setIsSyncingDriveSettings] = useState<boolean>(false);
  const autoSyncDebounceTimerRef = useRef<number | null>(null);
  const isInitialMountRef = useRef<boolean>(true);

  return {
    history,
    setHistory,
    historyIndex,
    setHistoryIndex,
    isHistoryNavigatingRef,
    driveUser,
    setDriveUser,
    driveToken,
    setDriveToken,
    isLoggingInDrive,
    setIsLoggingInDrive,
    isUploadingDrive,
    setIsUploadingDrive,
    showDrivePanel,
    setShowDrivePanel,
    driveFiles,
    setDriveFiles,
    isLoadingDriveFiles,
    setIsLoadingDriveFiles,
    fileToDelete,
    setFileToDelete,
    driveAutoSyncEnabled,
    setDriveAutoSyncEnabled,
    lastDriveSyncTime,
    setLastDriveSyncTime,
    isSyncingDriveSettings,
    setIsSyncingDriveSettings,
    autoSyncDebounceTimerRef,
    isInitialMountRef,
  };
}
