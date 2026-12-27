import {
  BilingualLayout,
  BranchColorGradientMode,
  CURRICULUM_DB,
  DMSubType,
  DocFontFamily,
  DocFontSize,
  DocLanguage,
  DSQuestionDensity,
  EducationSystem,
  ExamModel,
  ExportFormat,
  normalizeExportFormat,
  GeoGebraResource,
  HeaderStyle,
  InsertedFigure,
  LessonHeaderIconId,
  ModuleType,
  MoroccanDSStructureMode,
  MoroccanQCMItem,
  QCMScoringMode,
  SemesterType,
  SolutionDisplayMode,
} from "../data/curriculum";
import { TeacherLogoVariant } from "../components/TeacherLogo";
import { MoroccanDMType } from "./seriesGenerator";
import {
  DEFAULT_TCOLORBOX_CONFIG,
  LatexPackageTheme,
  PaperSurfaceTexture,
  StudentGridStyle,
  TcolorboxCustomConfig,
} from "./latexPackagesAndMath";
import { AppliedTitleCalligraphyConfig } from "../components/ArabicCalligraphySimulator";
import { GridGranularity } from "./evaluationGridExporter";
import { PythonAlgorithmPreset } from "../data/pythonAlgorithms";
import {
  secureGetItem,
  secureGetItemSync,
  secureSetItem,
  isEncryptedPayload,
} from "./cryptoStorage";
import {
  listPedagogicalRecords,
  savePedagogicalRecord,
} from "./pedagogicalIndexedDbEngine";
import {
  listGoldenModels,
  saveGoldenModel,
  type GoldenModelDocType,
  type GoldenModelLanguage,
  type GoldenModelRecord,
} from "../services/goldenModelsService";
import type { SavedExamRecord } from "../services/firebaseExamsService";

export interface ExamConfigBlueprintJSON {
  meta: {
    schemaVersion: "2.0.0" | "3.0.0";
    appIdentifier: "pedagogical-math-studio-lycee";
    exportedAt: string;
    configName: string;
    notes?: string;
    deviceHint?: string;
  };
  identity: {
    educationSystem: EducationSystem;
    school: string;
    prof: string;
    year: string;
    academy: string;
    direction: string;
    headerStyle: HeaderStyle;
    includeStudentBox: boolean;
    includeGradeBox: boolean;
    calculatorAllowed: boolean;
    includeCompetencies: boolean;
    includeTeacherLogo: boolean;
    logoVariant: TeacherLogoVariant;
    includeLogoWatermark: boolean;
    customLogoUrl?: string | null;
  };
  examStructure: {
    activeModule: ModuleType;
    selectedTrackCode: string;
    semester: SemesterType;
    dsKey: string;
    selectedLessonIdx: number;
    examModel: ExamModel;
    shuffleQuestions: boolean;
    shuffleExercises: boolean;
    dsStructureMode: MoroccanDSStructureMode;
    dsQuestionDensity: DSQuestionDensity;
    includeMoroccanExamDirectives: boolean;
    dmSubType: DMSubType;
    dmNumber: string;
    dmDueDate: string;
    serieExerciseCount: number;
    includeHints: boolean;
    moroccanDMType: MoroccanDMType;
    includeLessonMemo: boolean;
    includeDMContract: boolean;
    diagDuration: string;
    diagType: string;
    ficheScenarioDisplayMode?: "GRID_OFFICIAL" | "CARDS_BY_SESSION" | "BOTH";
    ficheContentDetailLevel?: "FULL_WITH_PROOFS" | "SYNTHETIC_OFFICIAL";
    includeFichePlanningMatrix?: boolean;
    includeFicheTICE?: boolean;
    includeFicheFormativeEval?: boolean;
  };
  gradingAndLessons: {
    isCustomLessonMode: boolean;
    selectedLessonIndices: number[];
    selectedLessonRefs: Array<{
      index: number;
      lessonAr: string;
      lessonFr: string;
      weight: number;
    }>;
    customWeightsMap: Record<string, number>;
    customLessonIconsMap?: Record<string, LessonHeaderIconId>;
    customQuestionBaremesMap: Record<string, number[]>;
    customQuestionLevelsMap: Record<string, Array<"N1" | "N2" | "N3">>;
    customQuestionsMap: Record<string, { ar: string[]; fr: string[] }>;
    n1: number;
    n2: number;
    n3: number;
    fillBlanks: boolean;
    includeTICE: boolean;
    showQuestionBareme: boolean;
    includeGradingScaleTable: boolean;
    includeSelfEvalGrid: boolean;
    qcmQuestionCount?: number;
    qcmScoringMode?: QCMScoringMode;
    customQcmItems?: MoroccanQCMItem[];
    include2DSpecMatrix?: boolean;
    includeOMRBubbleSheet?: boolean;
    omrQuestionCount?: number;
    enableFourModelsABCD?: boolean;
    includeDidacticVigilanceSheet?: boolean;
    includeIndividualGradingStrip?: boolean;
    includeRescueHintsAndContinuity?: boolean;
  };
  appearanceAndExport: {
    docLang: DocLanguage;
    bilingualLayout: BilingualLayout;
    exportFormat: ExportFormat;
    pageOrientation: "PORTRAIT" | "LANDSCAPE";
    docFontFamily: DocFontFamily;
    docFontSize: DocFontSize;
    latexPackageTheme: LatexPackageTheme;
    paperSurface: PaperSurfaceTexture;
    customDocTitle: string;
    customDocSubtitle: string;
    customHeaderNote: string;
    customExerciseTitles: Record<number, string>;
    includeDetailedSolutions: boolean;
    solutionDisplayMode: SolutionDisplayMode;
    includeAnswerWorkspace: boolean;
    handwrittenSolutionsOnly: boolean;
    includeExamFormulaSheet: boolean;
    includeDSStudentSelfCheck: boolean;
    includePostExamRemediationSheet: boolean;
    includeOfficialExamCoverSheet: boolean;
    enableBranchColorGradient?: boolean;
    branchColorMode?: BranchColorGradientMode;
    tcolorboxConfig?: TcolorboxCustomConfig;
    appliedTitleCalligraphy?: AppliedTitleCalligraphyConfig;
    studentGridStyle?: StudentGridStyle;
    workspaceHeightMode?: "ADAPTIVE" | "COMPACT" | "GENEROUS";
    includeCustomEvalGridSheet?: boolean;
    evalGridGranularity?: GridGranularity;
    evalGridStudentCount?: number;
    showA4LivePageBreaks?: boolean;
    economicTwoUpPrintMode?: boolean;
    includeInteractiveQrFooter?: boolean;
  };
  workspaceExtensions?: {
    autoAttachGeoGebra?: boolean;
    geoGebraResourcesMap?: Record<string, GeoGebraResource>;
    isGeoGebra3DMode?: boolean;
    selectedSpatialPresetId?:
      | "SPHERE_PLANE"
      | "VECTOR_CROSS_PRODUCT"
      | "TETRAHEDRON_SECTION"
      | "LINES_IN_SPACE";
    insertedFigures?: InsertedFigure[];
    attachedPythonAlgorithms?: PythonAlgorithmPreset[];
    selectedAiModel?: "gemini-3.8-flash" | "gemini-4-argon";
    viewMode?: "CODE" | "PREVIEW" | "SPLIT";
    previewZoom?: number;
    syncScrollEnabled?: boolean;
    isInlineEditable?: boolean;
    showAnswerKey?: boolean;
    localStorageSnapshot?: Record<string, string>;
  };
}

export interface SavedLocalConfigPreset {
  id: string;
  title: string;
  savedAt: string;
  trackCode: string;
  module: ModuleType;
  blueprint: ExamConfigBlueprintJSON;
}

const LOCAL_VAULT_STORAGE_KEY = "pedagogical_math_exam_config_vault_v1";

// المفاتيح المحلية المسموح بنقلها ضمن لقطة مساحة العمل بين الأجهزة
const PORTABLE_STORAGE_KEYS_PREFIXES = [
  "pedagogical_math_",
  "prof_math_",
  "spec_matrix_2d_",
  "student_eval_",
  "kouziber_",
  "math_platform_",
];

export function capturePortableLocalStorageSnapshot(): Record<string, string> {
  const snapshot: Record<string, string> = {};
  try {
    if (typeof window === "undefined" || !window.localStorage) return snapshot;
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (!key) continue;
      if (
        PORTABLE_STORAGE_KEYS_PREFIXES.some((prefix) => key.startsWith(prefix))
      ) {
        const val = window.localStorage.getItem(key);
        if (typeof val === "string" && val.length < 250_000) {
          snapshot[key] = val;
        }
      }
    }
  } catch {
    // ignore storage read errors
  }
  return snapshot;
}

export function restorePortableLocalStorageSnapshot(
  snapshot?: Record<string, string>
): number {
  if (!snapshot || typeof snapshot !== "object") return 0;
  let restoredCount = 0;
  try {
    if (typeof window === "undefined" || !window.localStorage) return 0;
    Object.entries(snapshot).forEach(([key, value]) => {
      if (
        typeof key === "string" &&
        typeof value === "string" &&
        PORTABLE_STORAGE_KEYS_PREFIXES.some((prefix) => key.startsWith(prefix))
      ) {
        window.localStorage.setItem(key, value);
        restoredCount++;
      }
    });
  } catch {
    // ignore quota errors
  }
  return restoredCount;
}

// ===================================================================
// IndexedDB Engine for Multi-Year Persistent Storage (No 5MB Quota Limit)
// ===================================================================
const IDB_NAME = "PedagogicalMathStudioArchivesDB";
const IDB_STORE_NAME = "examArchives";
const IDB_VERSION = 1;

function openStudioIndexedDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB is not available in this environment"));
      return;
    }
    const request = window.indexedDB.open(IDB_NAME, IDB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(IDB_STORE_NAME)) {
        const store = db.createObjectStore(IDB_STORE_NAME, { keyPath: "id" });
        store.createIndex("savedAt", "savedAt", { unique: false });
        store.createIndex("trackCode", "trackCode", { unique: false });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * حفظ نسخة أرشيفية كاملة في IndexedDB (تجاوز حد 5MB في localStorage)
 */
export async function saveExamArchiveToIndexedDB(
  preset: SavedLocalConfigPreset
): Promise<SavedLocalConfigPreset[]> {
  try {
    const db = await openStudioIndexedDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE_NAME, "readwrite");
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.put(preset);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("Failed saving to IndexedDB, fallback to local vault:", err);
  }
  return saveConfigToLocalVault(preset);
}

/**
 * استيراد مجموعة قوالب دفعة واحدة إلى IndexedDB و localStorage عند استعادة نسخة احتياطية
 */
export async function importArchivesBatchToIndexedDB(
  presets: SavedLocalConfigPreset[]
): Promise<SavedLocalConfigPreset[]> {
  if (!Array.isArray(presets) || presets.length === 0) {
    return loadExamArchivesFromIndexedDB();
  }
  for (const preset of presets) {
    if (preset && preset.id && preset.blueprint) {
      await saveExamArchiveToIndexedDB(preset);
    }
  }
  return loadExamArchivesFromIndexedDB();
}

/**
 * استرجاع جميع الأرشيفات التاريخية من IndexedDB مع دمج أرشيف localStorage
 */
export async function loadExamArchivesFromIndexedDB(): Promise<
  SavedLocalConfigPreset[]
> {
  const localList = loadSavedConfigVault();
  if (typeof window === "undefined" || !window.indexedDB) {
    return localList;
  }
  try {
    const db = await openStudioIndexedDB();
    const idbList = await new Promise<SavedLocalConfigPreset[]>(
      (resolve, reject) => {
        const tx = db.transaction(IDB_STORE_NAME, "readonly");
        const store = tx.objectStore(IDB_STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      }
    );

    if (idbList && idbList.length > 0) {
      const map = new Map<string, SavedLocalConfigPreset>();
      idbList.forEach((p) => map.set(p.id, p));
      localList.forEach((p) => {
        if (!map.has(p.id)) map.set(p.id, p);
      });
      return Array.from(map.values()).sort(
        (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
      );
    }
  } catch (err) {
    console.warn("IndexedDB load fallback to localStorage:", err);
  }
  return localList;
}

/**
 * حذف أرشيف محدد من IndexedDB و localStorage
 */
export async function deleteExamArchiveFromIndexedDB(
  id: string
): Promise<SavedLocalConfigPreset[]> {
  try {
    const db = await openStudioIndexedDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE_NAME, "readwrite");
      const store = tx.objectStore(IDB_STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("IndexedDB delete fallback:", err);
  }
  return deleteConfigFromLocalVault(id);
}

export interface FullWorkspaceBackupJSON {
  appIdentifier: "pedagogical-math-studio-lycee";
  exportType: "FULL_ARCHIVES_BACKUP";
  schemaVersion: "4.0.0" | "3.0.0";
  exportedAt: string;
  totalArchives: number;
  totalUnitDossiers: number;
  totalGoldenModels: number;
  currentWorkspace: ExamConfigBlueprintJSON | null;
  localStorageSnapshot: Record<string, string>;
  archives: SavedLocalConfigPreset[];
  unitDossiers: SavedExamRecord[];
  goldenModels: GoldenModelRecord[];
}

export interface FullWorkspaceRestoreSummary {
  valid: boolean;
  schemaVersion: string;
  restoredUnitDossiersCount: number;
  restoredGoldenModelsCount: number;
  restoredArchivesCount: number;
  restoredLocalStorageKeysCount: number;
  errors: string[];
}

/**
 * تجميع الحمولة الشاملة للنسخ الاحتياطي (الأرشيفات + مكتبة الوثائق unit_dossiers + خزنة النماذج المرجعية golden_models + لقطة localStorage)
 */
export async function buildFullWorkspaceBackupPayload(
  currentWorkspaceBlueprint?: ExamConfigBlueprintJSON
): Promise<FullWorkspaceBackupJSON> {
  const [archives, idbDossiers, goldenModels] = await Promise.all([
    loadExamArchivesFromIndexedDB(),
    listPedagogicalRecords<SavedExamRecord>("unit_dossiers").catch(() => []),
    listGoldenModels().catch(() => []),
  ]);

  const dossierMap = new Map<string, SavedExamRecord>();
  if (typeof window !== "undefined" && window.localStorage) {
    try {
      const rawMirror = window.localStorage.getItem(
        "math_platform_firebase_exams_mirror_v1"
      );
      if (rawMirror) {
        const parsedMirror: unknown = JSON.parse(rawMirror);
        if (Array.isArray(parsedMirror)) {
          for (const rec of parsedMirror) {
            if (rec && typeof rec === "object" && "id" in rec && "trackCode" in rec) {
              const typed = rec as SavedExamRecord;
              if (typed.id && typed.trackCode) {
                dossierMap.set(typed.id, typed);
              }
            }
          }
        }
      }
    } catch {
      // ignore local mirror read error
    }
  }

  for (const entry of idbDossiers) {
    const payload = entry?.payload;
    if (payload && payload.id && payload.trackCode) {
      const prev = dossierMap.get(payload.id);
      if (
        !prev ||
        (payload.updatedAtIso || payload.createdAtIso || "").localeCompare(
          prev.updatedAtIso || prev.createdAtIso || ""
        ) >= 0
      ) {
        dossierMap.set(payload.id, payload);
      }
    }
  }

  const unitDossiers = Array.from(dossierMap.values()).sort((a, b) =>
    (b.updatedAtIso || b.createdAtIso || "").localeCompare(
      a.updatedAtIso || a.createdAtIso || ""
    )
  );

  return {
    appIdentifier: "pedagogical-math-studio-lycee",
    exportType: "FULL_ARCHIVES_BACKUP",
    schemaVersion: "4.0.0",
    exportedAt: new Date().toISOString(),
    totalArchives: archives.length,
    totalUnitDossiers: unitDossiers.length,
    totalGoldenModels: goldenModels.length,
    currentWorkspace: currentWorkspaceBlueprint || null,
    localStorageSnapshot: capturePortableLocalStorageSnapshot(),
    archives,
    unitDossiers,
    goldenModels,
  };
}

/**
 * استرجاع شامل ومتوافق خلفياً (يدعم v4.0.0 الشامل وملفات v3.0.0 القديمة وملفات خزنة النماذج المستقلة)
 */
export async function restoreFullWorkspaceBackupPayload(
  rawInput: unknown
): Promise<FullWorkspaceRestoreSummary> {
  if (!rawInput || typeof rawInput !== "object") {
    return {
      valid: false,
      schemaVersion: "unknown",
      restoredUnitDossiersCount: 0,
      restoredGoldenModelsCount: 0,
      restoredArchivesCount: 0,
      restoredLocalStorageKeysCount: 0,
      errors: ["ملف النسخة الاحتياطية غير صالح أو فارغ."],
    };
  }

  const obj = rawInput as Record<string, unknown>;
  const isFullBackup =
    obj.exportType === "FULL_ARCHIVES_BACKUP" ||
    obj.appIdentifier === "pedagogical-math-studio-lycee" ||
    Array.isArray(obj.unitDossiers) ||
    Array.isArray(obj.archives);
  const isStandaloneGoldenVault =
    obj.schema === "kouziber-golden-models-v1" && Array.isArray(obj.models);

  if (!isFullBackup && !isStandaloneGoldenVault) {
    return {
      valid: false,
      schemaVersion: "unknown",
      restoredUnitDossiersCount: 0,
      restoredGoldenModelsCount: 0,
      restoredArchivesCount: 0,
      restoredLocalStorageKeysCount: 0,
      errors: [
        "هذا الملف لا يطابق صيغة النسخ الاحتياطي الشامل لمنصة الرياضيات.",
      ],
    };
  }

  const schemaVersion =
    typeof obj.schemaVersion === "string"
      ? obj.schemaVersion
      : isStandaloneGoldenVault
      ? "kouziber-golden-models-v1"
      : "3.0.0";

  let restoredLocalStorageKeysCount = 0;
  if (
    obj.localStorageSnapshot &&
    typeof obj.localStorageSnapshot === "object"
  ) {
    restoredLocalStorageKeysCount = restorePortableLocalStorageSnapshot(
      obj.localStorageSnapshot as Record<string, string>
    );
  }

  let restoredArchivesCount = 0;
  if (Array.isArray(obj.archives) && obj.archives.length > 0) {
    const validPresets = obj.archives.filter(
      (p): p is SavedLocalConfigPreset =>
        Boolean(p && typeof p === "object" && "id" in p && "blueprint" in p)
    );
    if (validPresets.length > 0) {
      await importArchivesBatchToIndexedDB(validPresets);
      restoredArchivesCount = validPresets.length;
    }
  }

  // استخراج وثائق المكتب المحفوظة (من الحقل الصريح unitDossiers أو من مرآة localStorage في نسخ v3.0.0 القديمة)
  const incomingDossiers: SavedExamRecord[] = [];
  if (Array.isArray(obj.unitDossiers)) {
    for (const item of obj.unitDossiers) {
      if (!item || typeof item !== "object") continue;
      const candidate =
        "payload" in item &&
        (item as { payload?: unknown }).payload &&
        typeof (item as { payload?: unknown }).payload === "object"
          ? ((item as { payload: SavedExamRecord }).payload)
          : (item as SavedExamRecord);
      if (
        typeof candidate.id === "string" &&
        candidate.id &&
        typeof candidate.trackCode === "string" &&
        candidate.trackCode
      ) {
        incomingDossiers.push(candidate);
      }
    }
  } else if (
    obj.localStorageSnapshot &&
    typeof obj.localStorageSnapshot === "object"
  ) {
    const legacyRaw = (obj.localStorageSnapshot as Record<string, unknown>)[
      "math_platform_firebase_exams_mirror_v1"
    ];
    if (typeof legacyRaw === "string") {
      try {
        const parsedLegacy: unknown = JSON.parse(legacyRaw);
        if (Array.isArray(parsedLegacy)) {
          for (const item of parsedLegacy) {
            if (
              item &&
              typeof item === "object" &&
              typeof (item as SavedExamRecord).id === "string" &&
              typeof (item as SavedExamRecord).trackCode === "string"
            ) {
              incomingDossiers.push(item as SavedExamRecord);
            }
          }
        }
      } catch {
        // ignore malformed legacy mirror
      }
    }
  }

  let restoredUnitDossiersCount = 0;
  if (incomingDossiers.length > 0) {
    const mergedById = new Map<string, SavedExamRecord>();
    if (typeof window !== "undefined" && window.localStorage) {
      try {
        const rawExisting = window.localStorage.getItem(
          "math_platform_firebase_exams_mirror_v1"
        );
        if (rawExisting) {
          const parsedExisting: unknown = JSON.parse(rawExisting);
          if (Array.isArray(parsedExisting)) {
            for (const existing of parsedExisting) {
              if (
                existing &&
                typeof existing === "object" &&
                typeof (existing as SavedExamRecord).id === "string"
              ) {
                mergedById.set(
                  (existing as SavedExamRecord).id,
                  existing as SavedExamRecord
                );
              }
            }
          }
        }
      } catch {
        // ignore storage read error
      }
    }
    for (const rec of incomingDossiers) {
      await savePedagogicalRecord<SavedExamRecord>({
        storeName: "unit_dossiers",
        id: rec.id,
        titleAr: rec.titleAr || "وثيقة مسترجعة",
        trackCode: rec.trackCode,
        lessonId: `${rec.trackCode}_S${rec.semester || 1}_${rec.examKey || "DS1"}`,
        payload: rec,
      });
      mergedById.set(rec.id, rec);
      restoredUnitDossiersCount++;
    }
    if (typeof window !== "undefined" && window.localStorage) {
      try {
        const mergedMirror = Array.from(mergedById.values()).sort((a, b) =>
          (b.updatedAtIso || b.createdAtIso || "").localeCompare(
            a.updatedAtIso || a.createdAtIso || ""
          )
        );
        window.localStorage.setItem(
          "math_platform_firebase_exams_mirror_v1",
          JSON.stringify(mergedMirror)
        );
      } catch {
        // ignore storage quota errors
      }
    }
  }

  const rawGoldenList = Array.isArray(obj.goldenModels)
    ? obj.goldenModels
    : isStandaloneGoldenVault && Array.isArray(obj.models)
    ? obj.models
    : [];

  const validDocTypes: readonly GoldenModelDocType[] = [
    "COURS",
    "FICHE",
    "SERIE",
    "DS",
    "DM",
    "SUMMARY",
  ];
  const validLangs: readonly GoldenModelLanguage[] = ["AR", "FR", "BILINGUAL"];

  let restoredGoldenModelsCount = 0;
  for (const rawModel of rawGoldenList) {
    if (!rawModel || typeof rawModel !== "object") continue;
    const m = rawModel as Partial<GoldenModelRecord>;
    if (typeof m.content !== "string" || !m.content.trim()) continue;
    const safeDocType: GoldenModelDocType =
      typeof m.docType === "string" &&
      (validDocTypes as readonly string[]).includes(m.docType)
        ? (m.docType as GoldenModelDocType)
        : "DS";
    const safeLang: GoldenModelLanguage =
      typeof m.language === "string" &&
      (validLangs as readonly string[]).includes(m.language)
        ? (m.language as GoldenModelLanguage)
        : "FR";
    await saveGoldenModel({
      id: typeof m.id === "string" && m.id ? m.id : undefined,
      title: String(m.title || "نموذج مرجعي مسترجع"),
      docType: safeDocType,
      trackCode: String(m.trackCode || "ALL"),
      language: safeLang,
      format: m.format === "TEXT" ? "TEXT" : "LATEX",
      content: m.content,
      notes: typeof m.notes === "string" ? m.notes : undefined,
      isFavorite: Boolean(m.isFavorite),
      isDefault: Boolean(m.isDefault),
    });
    restoredGoldenModelsCount++;
  }

  return {
    valid: true,
    schemaVersion,
    restoredUnitDossiersCount,
    restoredGoldenModelsCount,
    restoredArchivesCount,
    restoredLocalStorageKeysCount,
    errors: [],
  };
}

/**
 * تصدير الأرشيف الكامل لجميع فروض ووثائق الأستاذ + خزنة النماذج المرجعية + حالة مساحة العمل الحالية كملف JSON مجمع للنسخ الاحتياطي
 */
export async function exportAllArchivesBackupJSON(
  currentWorkspaceBlueprint?: ExamConfigBlueprintJSON
): Promise<void> {
  const payload = await buildFullWorkspaceBackupPayload(
    currentWorkspaceBlueprint
  );
  const dateStr = new Date().toISOString().slice(0, 10);
  const jsonString = JSON.stringify(payload, null, 2);
  const blob = new Blob([jsonString], {
    type: "application/json;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Workspace_Backup_Mathematiques_Lycee_${dateStr}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function loadSavedConfigVault(): SavedLocalConfigPreset[] {
  try {
    const raw = secureGetItemSync(LOCAL_VAULT_STORAGE_KEY) || localStorage.getItem(LOCAL_VAULT_STORAGE_KEY);
    if (!raw) return [];
    if (isEncryptedPayload(raw)) {
      // إذا كان مشفراً ولم يُفك بعد بالذاكرة، سيتم جلبه لاحقاً عبر loadSavedConfigVaultAsync
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * جلب الأرشيف المحلي مع فك التشفير التلقائي عند تفعيل نظام الحماية المشفر
 */
export async function loadSavedConfigVaultAsync(): Promise<SavedLocalConfigPreset[]> {
  try {
    const raw = await secureGetItem(LOCAL_VAULT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return loadSavedConfigVault();
  }
}

export function saveConfigToLocalVault(
  preset: SavedLocalConfigPreset
): SavedLocalConfigPreset[] {
  try {
    const existing = loadSavedConfigVault().filter((p) => p.id !== preset.id);
    const updated = [preset, ...existing].slice(0, 50);
    const jsonStr = JSON.stringify(updated);
    // تشفير وحفظ فوري في LocalStorage
    secureSetItem(LOCAL_VAULT_STORAGE_KEY, jsonStr).catch((e) =>
      console.warn("Secure vault async save warning:", e)
    );
    return updated;
  } catch {
    return loadSavedConfigVault();
  }
}

export function deleteConfigFromLocalVault(
  id: string
): SavedLocalConfigPreset[] {
  try {
    const updated = loadSavedConfigVault().filter((p) => p.id !== id);
    const jsonStr = JSON.stringify(updated);
    secureSetItem(LOCAL_VAULT_STORAGE_KEY, jsonStr).catch((e) =>
      console.warn("Secure vault async delete warning:", e)
    );
    return updated;
  } catch {
    return loadSavedConfigVault();
  }
}


export function downloadExamConfigAsJSON(
  blueprint: ExamConfigBlueprintJSON,
  customFileName?: string
): void {
  const safeTrack = blueprint.examStructure.selectedTrackCode || "MATH";
  const safeMod = blueprint.examStructure.activeModule || "DS";
  const safeDs = blueprint.examStructure.dsKey || "S1";
  const datePart = new Date().toISOString().slice(0, 10);
  const fileName =
    customFileName ||
    `Workspace_${safeTrack}_${safeMod}_${safeDs}_Modele_${blueprint.examStructure.examModel}_${datePart}.json`;

  const jsonString = JSON.stringify(blueprint, null, 2);
  const blob = new Blob([jsonString], {
    type: "application/json;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fileName.endsWith(".json") ? fileName : `${fileName}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  normalizedBlueprint?: ExamConfigBlueprintJSON;
  bundledArchives?: SavedLocalConfigPreset[];
}

/**
 * فحص وتدقيق ملف JSON المستورد والتأكد من سلامة البنية والمسالك وتوزيع النقط وحالة مساحة العمل الكاملة
 */
export function validateAndNormalizeExamConfigJSON(
  rawInput: unknown
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!rawInput || typeof rawInput !== "object") {
    return {
      valid: false,
      errors: [
        "ملف JSON غير صالح أو فارغ. يرجى اختيار ملف مساحة عمل أو إعدادات فرض صحيح (.json).",
      ],
      warnings: [],
    };
  }

  let obj = rawInput as Record<string, any>;
  let bundledArchives: SavedLocalConfigPreset[] | undefined;

  // دعم ملف النسخ الاحتياطي الشامل (FULL_ARCHIVES_BACKUP) الذي يضم currentWorkspace و archives
  if (
    obj.exportType === "FULL_ARCHIVES_BACKUP" &&
    Array.isArray(obj.archives)
  ) {
    bundledArchives = obj.archives;
    if (obj.currentWorkspace && typeof obj.currentWorkspace === "object") {
      obj = {
        ...obj.currentWorkspace,
        workspaceExtensions: {
          ...(obj.currentWorkspace.workspaceExtensions || {}),
          localStorageSnapshot:
            obj.localStorageSnapshot ||
            obj.currentWorkspace.workspaceExtensions?.localStorageSnapshot,
        },
      };
    } else if (obj.archives.length > 0 && obj.archives[0]?.blueprint) {
      obj = obj.archives[0].blueprint;
      warnings.push(
        `تم اكتشاف حزمة أرشيف شاملة تضم ${obj.archives.length} قوالب محفوظة؛ سيتم استيراد القوالب وتطبيق أحدث قالب على مساحة العمل.`
      );
    }
  }

  // دعم استيراد كل من الصيغة المهيكلة الكاملة (v2.0.0 / v3.0.0) أو صيغة التفضيلات المسطحة (v1)
  const isStructured =
    obj.meta?.appIdentifier === "pedagogical-math-studio-lycee" ||
    (obj.examStructure && obj.gradingAndLessons);

  if (!isStructured && !obj.selectedTrackCode && !obj.educationSystem) {
    return {
      valid: false,
      errors: [
        "هذا الملف لا يحتوي على بنية مساحة عمل أو إعدادات فرض محروس خاصة بمنصة الهندسة البيداغوجية للرياضيات.",
      ],
      warnings: [],
    };
  }

  const trackCode: string =
    obj.examStructure?.selectedTrackCode || obj.selectedTrackCode || "2BAC_PC";
  const resolvedTrackCode = CURRICULUM_DB[trackCode] ? trackCode : "2BAC_PC";
  if (!CURRICULUM_DB[trackCode]) {
    warnings.push(
      `المسلك "${trackCode}" غير موجود في قاعدة البيانات الحالية؛ تم استبداله تلقائياً بمسلك 2BAC_PC.`
    );
  }

  const rawN1 = Number(obj.gradingAndLessons?.n1 ?? obj.n1 ?? 35);
  const rawN2 = Number(obj.gradingAndLessons?.n2 ?? obj.n2 ?? 45);
  const rawN3 = Number(obj.gradingAndLessons?.n3 ?? obj.n3 ?? 20);
  const sumN = rawN1 + rawN2 + rawN3;

  let n1 = rawN1;
  let n2 = rawN2;
  let n3 = rawN3;
  if (sumN !== 100 || rawN1 < 5 || rawN2 < 5 || rawN3 < 0) {
    warnings.push(
      `مجموع نسب المستويات المهارية في الملف كان (${sumN}%)؛ تمت موازنته تلقائياً إلى 100% وفق المذكرة 142-08.`
    );
    n1 = 35;
    n2 = 45;
    n3 = 20;
  }

  const trackObj = CURRICULUM_DB[resolvedTrackCode];
  const allLessonsForTrack = [
    ...Object.values(trackObj.semesters.S1).flat(),
    ...Object.values(trackObj.semesters.S2).flat(),
  ];

  let selectedLessonIndices: number[] = Array.isArray(
    obj.gradingAndLessons?.selectedLessonIndices ?? obj.selectedLessonIndices
  )
    ? (
        obj.gradingAndLessons?.selectedLessonIndices ??
        obj.selectedLessonIndices
      ).filter(
        (idx: unknown) =>
          typeof idx === "number" && idx >= 0 && idx < allLessonsForTrack.length
      )
    : [0, Math.min(1, Math.max(0, allLessonsForTrack.length - 1))];

  if (
    Array.isArray(obj.gradingAndLessons?.selectedLessonRefs) &&
    obj.gradingAndLessons.selectedLessonRefs.length > 0
  ) {
    const matchedByTitle: number[] = [];
    for (const ref of obj.gradingAndLessons.selectedLessonRefs) {
      const foundIdx = allLessonsForTrack.findIndex(
        (l) => l.lessonFr === ref.lessonFr || l.lessonAr === ref.lessonAr
      );
      if (foundIdx !== -1 && !matchedByTitle.includes(foundIdx)) {
        matchedByTitle.push(foundIdx);
      }
    }
    if (matchedByTitle.length > 0) {
      selectedLessonIndices = matchedByTitle;
    }
  }

  if (selectedLessonIndices.length === 0 && allLessonsForTrack.length > 0) {
    selectedLessonIndices = [0];
  }

  const normalizedBlueprint: ExamConfigBlueprintJSON = {
    meta: {
      schemaVersion: "3.0.0",
      appIdentifier: "pedagogical-math-studio-lycee",
      exportedAt: obj.meta?.exportedAt || new Date().toISOString(),
      configName:
        obj.meta?.configName ||
        `مساحة عمل ${resolvedTrackCode} - ${obj.examStructure?.dsKey || obj.dsKey || "DS1"}`,
      notes: obj.meta?.notes || "",
      deviceHint: obj.meta?.deviceHint || "",
    },
    identity: {
      educationSystem:
        obj.identity?.educationSystem ||
        obj.educationSystem ||
        "MAROC_NATIONAL",
      school: obj.identity?.school || obj.school || "ROOSEVELT SCHOOL 2",
      prof: obj.identity?.prof || obj.prof || "Prof. KOUZIBER Brahim",
      year: obj.identity?.year || obj.year || "2026-2027",
      academy:
        obj.identity?.academy ||
        obj.academy ||
        "الأكاديمية الجهوية للتربية والتكوين لجهة الدار البيضاء-سطات",
      direction:
        obj.identity?.direction || obj.direction || "المديرية الإقليمية أنفا",
      headerStyle:
        obj.identity?.headerStyle || obj.headerStyle || "OFFICIAL_AREF",
      includeStudentBox: Boolean(
        obj.identity?.includeStudentBox ?? obj.includeStudentBox ?? true
      ),
      includeGradeBox: Boolean(
        obj.identity?.includeGradeBox ?? obj.includeGradeBox ?? true
      ),
      calculatorAllowed: Boolean(
        obj.identity?.calculatorAllowed ?? obj.calculatorAllowed ?? true
      ),
      includeCompetencies: Boolean(
        obj.identity?.includeCompetencies ?? obj.includeCompetencies ?? true
      ),
      includeTeacherLogo: Boolean(
        obj.identity?.includeTeacherLogo ?? obj.includeTeacherLogo ?? true
      ),
      logoVariant:
        obj.identity?.logoVariant || obj.logoVariant || "ROYAL_GOLD",
      includeLogoWatermark: Boolean(
        obj.identity?.includeLogoWatermark ?? obj.includeLogoWatermark ?? false
      ),
      customLogoUrl:
        obj.identity?.customLogoUrl !== undefined
          ? obj.identity.customLogoUrl
          : obj.customLogoUrl || null,
    },
    examStructure: {
      activeModule:
        obj.examStructure?.activeModule || obj.activeModule || "DS_142_08",
      selectedTrackCode: resolvedTrackCode,
      semester: obj.examStructure?.semester || obj.semester || "S1",
      dsKey: obj.examStructure?.dsKey || obj.dsKey || "DS1",
      selectedLessonIdx: Number(
        obj.examStructure?.selectedLessonIdx ?? obj.selectedLessonIdx ?? 0
      ),
      examModel: obj.examStructure?.examModel || obj.examModel || "A",
      shuffleQuestions: Boolean(
        obj.examStructure?.shuffleQuestions ?? obj.shuffleQuestions ?? true
      ),
      shuffleExercises: Boolean(
        obj.examStructure?.shuffleExercises ?? obj.shuffleExercises ?? false
      ),
      dsStructureMode:
        obj.examStructure?.dsStructureMode ||
        obj.dsStructureMode ||
        "EXERCICES_ET_PROBLEME",
      dsQuestionDensity:
        obj.examStructure?.dsQuestionDensity ||
        obj.dsQuestionDensity ||
        "INTENSIVE",
      includeMoroccanExamDirectives: Boolean(
        obj.examStructure?.includeMoroccanExamDirectives ??
          obj.includeMoroccanExamDirectives ??
          true
      ),
      dmSubType:
        obj.examStructure?.dmSubType || obj.dmSubType || "DEVOIR_MAISON",
      dmNumber: obj.examStructure?.dmNumber || obj.dmNumber || "N° 1",
      dmDueDate: obj.examStructure?.dmDueDate || obj.dmDueDate || "2026-11-15",
      serieExerciseCount: Number(
        obj.examStructure?.serieExerciseCount ?? obj.serieExerciseCount ?? 6
      ),
      includeHints: Boolean(
        obj.examStructure?.includeHints ?? obj.includeHints ?? true
      ),
      moroccanDMType:
        obj.examStructure?.moroccanDMType ||
        obj.moroccanDMType ||
        "RECHERCHE_SYNTHESE",
      includeLessonMemo: Boolean(
        obj.examStructure?.includeLessonMemo ?? obj.includeLessonMemo ?? true
      ),
      includeDMContract: Boolean(
        obj.examStructure?.includeDMContract ?? obj.includeDMContract ?? true
      ),
      diagDuration: obj.examStructure?.diagDuration || obj.diagDuration || "1h",
      diagType: obj.examStructure?.diagType || obj.diagType || "MIXED",
      ficheScenarioDisplayMode:
        obj.examStructure?.ficheScenarioDisplayMode || "BOTH",
      ficheContentDetailLevel:
        obj.examStructure?.ficheContentDetailLevel || "FULL_WITH_PROOFS",
      includeFichePlanningMatrix: Boolean(
        obj.examStructure?.includeFichePlanningMatrix ?? true
      ),
      includeFicheTICE: Boolean(obj.examStructure?.includeFicheTICE ?? true),
      includeFicheFormativeEval: Boolean(
        obj.examStructure?.includeFicheFormativeEval ?? true
      ),
    },
    gradingAndLessons: {
      isCustomLessonMode: Boolean(
        obj.gradingAndLessons?.isCustomLessonMode ??
          obj.isCustomLessonMode ??
          false
      ),
      selectedLessonIndices,
      selectedLessonRefs: Array.isArray(
        obj.gradingAndLessons?.selectedLessonRefs
      )
        ? obj.gradingAndLessons.selectedLessonRefs
        : [],
      customWeightsMap:
        obj.gradingAndLessons?.customWeightsMap &&
        typeof obj.gradingAndLessons.customWeightsMap === "object"
          ? obj.gradingAndLessons.customWeightsMap
          : obj.customWeightsMap && typeof obj.customWeightsMap === "object"
          ? obj.customWeightsMap
          : {},
      customLessonIconsMap:
        obj.gradingAndLessons?.customLessonIconsMap &&
        typeof obj.gradingAndLessons.customLessonIconsMap === "object"
          ? obj.gradingAndLessons.customLessonIconsMap
          : obj.customLessonIconsMap &&
            typeof obj.customLessonIconsMap === "object"
          ? obj.customLessonIconsMap
          : {},
      customQuestionBaremesMap:
        obj.gradingAndLessons?.customQuestionBaremesMap &&
        typeof obj.gradingAndLessons.customQuestionBaremesMap === "object"
          ? obj.gradingAndLessons.customQuestionBaremesMap
          : {},
      customQuestionLevelsMap:
        obj.gradingAndLessons?.customQuestionLevelsMap &&
        typeof obj.gradingAndLessons.customQuestionLevelsMap === "object"
          ? obj.gradingAndLessons.customQuestionLevelsMap
          : {},
      customQuestionsMap:
        obj.gradingAndLessons?.customQuestionsMap &&
        typeof obj.gradingAndLessons.customQuestionsMap === "object"
          ? obj.gradingAndLessons.customQuestionsMap
          : {},
      n1,
      n2,
      n3,
      fillBlanks: Boolean(
        obj.gradingAndLessons?.fillBlanks ?? obj.fillBlanks ?? true
      ),
      includeTICE: Boolean(
        obj.gradingAndLessons?.includeTICE ?? obj.includeTICE ?? true
      ),
      showQuestionBareme: Boolean(
        obj.gradingAndLessons?.showQuestionBareme ??
          obj.showQuestionBareme ??
          true
      ),
      includeGradingScaleTable: Boolean(
        obj.gradingAndLessons?.includeGradingScaleTable ??
          obj.includeGradingScaleTable ??
          true
      ),
      includeSelfEvalGrid: Boolean(
        obj.gradingAndLessons?.includeSelfEvalGrid ??
          obj.includeSelfEvalGrid ??
          true
      ),
      qcmQuestionCount: Number(
        obj.gradingAndLessons?.qcmQuestionCount ?? 4
      ),
      qcmScoringMode:
        obj.gradingAndLessons?.qcmScoringMode || "JUSTIFICATION_REQUIRED",
      customQcmItems: Array.isArray(obj.gradingAndLessons?.customQcmItems)
        ? obj.gradingAndLessons.customQcmItems
        : [],
      include2DSpecMatrix: Boolean(
        obj.gradingAndLessons?.include2DSpecMatrix ?? true
      ),
      includeOMRBubbleSheet: Boolean(
        obj.gradingAndLessons?.includeOMRBubbleSheet ?? false
      ),
      omrQuestionCount: Number(
        obj.gradingAndLessons?.omrQuestionCount ?? 10
      ),
      enableFourModelsABCD: Boolean(
        obj.gradingAndLessons?.enableFourModelsABCD ?? false
      ),
      includeDidacticVigilanceSheet: Boolean(
        obj.gradingAndLessons?.includeDidacticVigilanceSheet ?? false
      ),
      includeIndividualGradingStrip: Boolean(
        obj.gradingAndLessons?.includeIndividualGradingStrip ?? true
      ),
      includeRescueHintsAndContinuity: Boolean(
        obj.gradingAndLessons?.includeRescueHintsAndContinuity ?? true
      ),
    },
    appearanceAndExport: {
      docLang: obj.appearanceAndExport?.docLang || obj.docLang || "FR",
      bilingualLayout:
        obj.appearanceAndExport?.bilingualLayout ||
        obj.bilingualLayout ||
        "SIDE_BY_SIDE",
      exportFormat:
        normalizeExportFormat(obj.appearanceAndExport?.exportFormat || obj.exportFormat),
      pageOrientation:
        obj.appearanceAndExport?.pageOrientation ||
        obj.pageOrientation ||
        "PORTRAIT",
      docFontFamily:
        obj.appearanceAndExport?.docFontFamily ||
        obj.docFontFamily ||
        "ACADEMIC_SERIF",
      docFontSize:
        obj.appearanceAndExport?.docFontSize || obj.docFontSize || "NORMAL",
      latexPackageTheme:
        obj.appearanceAndExport?.latexPackageTheme ||
        obj.latexPackageTheme ||
        "TCOLORBOX",
      paperSurface:
        obj.appearanceAndExport?.paperSurface ||
        obj.paperSurface ||
        "PLAIN_WHITE",
      customDocTitle: obj.appearanceAndExport?.customDocTitle || "",
      customDocSubtitle: obj.appearanceAndExport?.customDocSubtitle || "",
      customHeaderNote: obj.appearanceAndExport?.customHeaderNote || "",
      customExerciseTitles:
        obj.appearanceAndExport?.customExerciseTitles &&
        typeof obj.appearanceAndExport.customExerciseTitles === "object"
          ? obj.appearanceAndExport.customExerciseTitles
          : {},
      includeDetailedSolutions: Boolean(
        obj.appearanceAndExport?.includeDetailedSolutions ??
          obj.includeDetailedSolutions ??
          false
      ),
      solutionDisplayMode:
        obj.appearanceAndExport?.solutionDisplayMode ||
        obj.solutionDisplayMode ||
        "SEPARATE_PAGE_ANNEXES",
      includeAnswerWorkspace: Boolean(
        obj.appearanceAndExport?.includeAnswerWorkspace ??
          obj.includeAnswerWorkspace ??
          false
      ),
      handwrittenSolutionsOnly: Boolean(
        obj.appearanceAndExport?.handwrittenSolutionsOnly ?? false
      ),
      includeExamFormulaSheet: Boolean(
        obj.appearanceAndExport?.includeExamFormulaSheet ?? false
      ),
      includeDSStudentSelfCheck: Boolean(
        obj.appearanceAndExport?.includeDSStudentSelfCheck ?? true
      ),
      includePostExamRemediationSheet: Boolean(
        obj.appearanceAndExport?.includePostExamRemediationSheet ?? false
      ),
      includeOfficialExamCoverSheet: Boolean(
        obj.appearanceAndExport?.includeOfficialExamCoverSheet ?? false
      ),
      enableBranchColorGradient: Boolean(
        obj.appearanceAndExport?.enableBranchColorGradient ??
          obj.enableBranchColorGradient ??
          true
      ),
      branchColorMode:
        obj.appearanceAndExport?.branchColorMode ||
        obj.branchColorMode ||
        "AUTO_BY_LESSON",
      tcolorboxConfig:
        obj.appearanceAndExport?.tcolorboxConfig &&
        typeof obj.appearanceAndExport.tcolorboxConfig === "object"
          ? {
              ...DEFAULT_TCOLORBOX_CONFIG,
              ...obj.appearanceAndExport.tcolorboxConfig,
            }
          : DEFAULT_TCOLORBOX_CONFIG,
      appliedTitleCalligraphy:
        obj.appearanceAndExport?.appliedTitleCalligraphy &&
        typeof obj.appearanceAndExport.appliedTitleCalligraphy === "object"
          ? obj.appearanceAndExport.appliedTitleCalligraphy
          : {
              fontId: "DEFAULT_DOC",
              scale: "BALANCED",
              ornament: "NONE",
              scope: "HEADER_TITLES",
            },
      studentGridStyle:
        obj.appearanceAndExport?.studentGridStyle || "SEYES_FRENCH",
      workspaceHeightMode:
        obj.appearanceAndExport?.workspaceHeightMode || "ADAPTIVE",
      includeCustomEvalGridSheet: Boolean(
        obj.appearanceAndExport?.includeCustomEvalGridSheet ?? false
      ),
      evalGridGranularity:
        obj.appearanceAndExport?.evalGridGranularity || "BY_QUESTION",
      evalGridStudentCount: Number(
        obj.appearanceAndExport?.evalGridStudentCount ?? 25
      ),
      showA4LivePageBreaks: Boolean(
        obj.appearanceAndExport?.showA4LivePageBreaks ?? false
      ),
      economicTwoUpPrintMode: Boolean(
        obj.appearanceAndExport?.economicTwoUpPrintMode ?? false
      ),
      includeInteractiveQrFooter: Boolean(
        obj.appearanceAndExport?.includeInteractiveQrFooter ?? true
      ),
    },
    workspaceExtensions: {
      autoAttachGeoGebra: Boolean(
        obj.workspaceExtensions?.autoAttachGeoGebra ?? true
      ),
      geoGebraResourcesMap:
        obj.workspaceExtensions?.geoGebraResourcesMap &&
        typeof obj.workspaceExtensions.geoGebraResourcesMap === "object"
          ? obj.workspaceExtensions.geoGebraResourcesMap
          : {},
      isGeoGebra3DMode: Boolean(
        obj.workspaceExtensions?.isGeoGebra3DMode ?? true
      ),
      selectedSpatialPresetId:
        obj.workspaceExtensions?.selectedSpatialPresetId || "SPHERE_PLANE",
      insertedFigures: Array.isArray(obj.workspaceExtensions?.insertedFigures)
        ? obj.workspaceExtensions.insertedFigures
        : [],
      attachedPythonAlgorithms: Array.isArray(
        obj.workspaceExtensions?.attachedPythonAlgorithms
      )
        ? obj.workspaceExtensions.attachedPythonAlgorithms
        : [],
      selectedAiModel:
        obj.workspaceExtensions?.selectedAiModel === "gemini-4-argon"
          ? "gemini-4-argon"
          : "gemini-3.8-flash",
      viewMode:
        obj.workspaceExtensions?.viewMode === "CODE" ||
        obj.workspaceExtensions?.viewMode === "SPLIT"
          ? obj.workspaceExtensions.viewMode
          : "PREVIEW",
      previewZoom: Number(obj.workspaceExtensions?.previewZoom ?? 100),
      syncScrollEnabled: Boolean(
        obj.workspaceExtensions?.syncScrollEnabled ?? true
      ),
      isInlineEditable: Boolean(
        obj.workspaceExtensions?.isInlineEditable ?? false
      ),
      showAnswerKey: Boolean(obj.workspaceExtensions?.showAnswerKey ?? true),
      localStorageSnapshot:
        obj.workspaceExtensions?.localStorageSnapshot &&
        typeof obj.workspaceExtensions.localStorageSnapshot === "object"
          ? obj.workspaceExtensions.localStorageSnapshot
          : undefined,
    },
  };

  return {
    valid: true,
    errors,
    warnings,
    normalizedBlueprint,
    bundledArchives,
  };
}
