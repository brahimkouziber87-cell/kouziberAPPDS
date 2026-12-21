/**
 * خزنة النماذج المرجعية للأستاذ (Golden Models Vault)
 * Golden Models Vault Service — IndexedDB + localStorage/Memory Fallback + JSON Export/Import
 *
 * تحفظ نماذج الأستاذ إبراهيم كوزيبر المرجعية (.tex أو نصوص منظمة) مصنّفة حسب:
 * - نوع الوثيقة من الستة: COURS | FICHE | SERIE | DS | DM | SUMMARY
 * - المسلك/المستوى (trackCode أو ALL)
 * - اللغة (AR | FR | BILINGUAL)
 * - وسم «نموذج مفضّل» (isFavorite) وتحديد «مرجع افتراضي» (isDefault)
 *
 * كما توفر محرك مطابقة ذكي (findBestGoldenModel) لاختيار أقرب نموذج مطابق
 * وحقنه تلقائياً كـ Few-Shot Example عند توليد الوثائق الجديدة.
 */

export type GoldenModelDocType =
  | "COURS"
  | "FICHE"
  | "SERIE"
  | "DS"
  | "DM"
  | "SUMMARY";

export type GoldenModelLanguage = "AR" | "FR" | "BILINGUAL";

export interface GoldenModelRecord {
  id: string;
  title: string;
  docType: GoldenModelDocType;
  trackCode: string; // e.g., "1BAC_SE", "2BAC_PC", "1BAC_LETTRES", or "ALL"
  language: GoldenModelLanguage;
  format: "LATEX" | "TEXT";
  content: string;
  notes?: string;
  isFavorite: boolean;
  isDefault: boolean;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface CreateGoldenModelInput {
  id?: string;
  title: string;
  docType: GoldenModelDocType;
  trackCode: string;
  language: GoldenModelLanguage;
  format?: "LATEX" | "TEXT";
  content: string;
  notes?: string;
  isFavorite?: boolean;
  isDefault?: boolean;
}

export interface GoldenModelMatchCriteria {
  docType: GoldenModelDocType;
  trackCode: string;
  language: GoldenModelLanguage;
}

export const GOLDEN_MODEL_DOC_TYPE_LABELS_AR: Record<GoldenModelDocType, string> = {
  COURS: "درس كامل",
  FICHE: "جذاذة تربوية",
  SERIE: "سلسلة تمارين",
  DS: "فرض محروس",
  DM: "فرض منزلي",
  SUMMARY: "ملخص مركز",
};

const DB_NAME = "kouziber_golden_models_vault_v1";
const DB_VERSION = 1;
const STORE_NAME = "golden_models";
const LOCAL_FALLBACK_KEY = "kouziber_golden_models_fallback_v1";

// مخزن احتياطي في الذاكرة لبيئة Node.js أثناء الاختبارات الآلية
const memoryVault = new Map<string, GoldenModelRecord>();

function hasIndexedDb(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.indexedDB !== "undefined" &&
    window.indexedDB !== null
  );
}

function openVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!hasIndexedDb()) {
      reject(new Error("IndexedDB unavailable"));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Failed to open IndexedDB"));
  });
}

function persistFallbackMirror(items: GoldenModelRecord[]): void {
  memoryVault.clear();
  for (const it of items) {
    memoryVault.set(it.id, it);
  }
  if (typeof window !== "undefined" && window.localStorage) {
    try {
      window.localStorage.setItem(LOCAL_FALLBACK_KEY, JSON.stringify(items));
    } catch {
      // ignore quota limits
    }
  }
}

function readFallbackMirror(): GoldenModelRecord[] {
  if (typeof window !== "undefined" && window.localStorage) {
    try {
      const raw = window.localStorage.getItem(LOCAL_FALLBACK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch {
      // fall through to memoryVault
    }
  }
  return Array.from(memoryVault.values());
}

function generateId(docType: GoldenModelDocType): string {
  return `gm_${docType.toLowerCase()}_${Date.now().toString(36)}_${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

/**
 * استرجاع جميع النماذج المرجعية المخزّنة محلياً
 */
export async function listGoldenModels(): Promise<GoldenModelRecord[]> {
  if (hasIndexedDb()) {
    try {
      const db = await openVaultDb();
      const records = await new Promise<GoldenModelRecord[]>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => resolve((req.result || []) as GoldenModelRecord[]);
        req.onerror = () => reject(req.error);
      });
      db.close();
      records.sort((a, b) => {
        if (a.isDefault !== b.isDefault) return a.isDefault ? -1 : 1;
        if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
        return b.updatedAtIso.localeCompare(a.updatedAtIso);
      });
      persistFallbackMirror(records);
      return records;
    } catch {
      // fallback below
    }
  }
  return readFallbackMirror().sort((a, b) => {
    if (a.isDefault !== b.isDefault) return a.isDefault ? -1 : 1;
    if (a.isFavorite !== b.isFavorite) return a.isFavorite ? -1 : 1;
    return b.updatedAtIso.localeCompare(a.updatedAtIso);
  });
}

/**
 * حفظ أو تحديث نموذج مرجعي في الخزنة المحلية
 */
export async function saveGoldenModel(
  input: CreateGoldenModelInput
): Promise<GoldenModelRecord> {
  const now = new Date().toISOString();
  const cleanContent = String(input.content || "").trim();
  if (!cleanContent) {
    throw new Error("محتوى النموذج المرجعي لا يمكن أن يكون فارغاً.");
  }

  const record: GoldenModelRecord = {
    id: input.id || generateId(input.docType),
    title: String(input.title || "نموذج مرجعي").trim().slice(0, 200),
    docType: input.docType,
    trackCode: String(input.trackCode || "ALL").trim() || "ALL",
    language: input.language || "FR",
    format:
      input.format ||
      (/\\documentclass|\\begin\{|\\section|\\subsection/i.test(cleanContent)
        ? "LATEX"
        : "TEXT"),
    content: cleanContent,
    notes: input.notes?.trim() || undefined,
    isFavorite: Boolean(input.isFavorite),
    isDefault: Boolean(input.isDefault),
    createdAtIso: now,
    updatedAtIso: now,
  };

  const existing = await listGoldenModels();
  let nextList = existing.filter((x) => x.id !== record.id);
  // عند تعيين النموذج كمرجع افتراضي لنفس نوع الوثيقة والمسلك، نُلغي الوسم الافتراضي عن غيره
  if (record.isDefault) {
    nextList = nextList.map((item) =>
      item.docType === record.docType && item.trackCode === record.trackCode
        ? { ...item, isDefault: false }
        : item
    );
  }
  const finalRecords = [record, ...nextList];

  if (hasIndexedDb()) {
    try {
      const db = await openVaultDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        store.clear();
        for (const r of finalRecords) {
          store.put(r);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // ignore IndexedDB failure, fallback mirror updated below
    }
  }

  persistFallbackMirror(finalRecords);
  return record;
}

/**
 * حذف نموذج مرجعي من الخزنة
 */
export async function deleteGoldenModel(id: string): Promise<void> {
  const existing = await listGoldenModels();
  const next = existing.filter((x) => x.id !== id);
  if (hasIndexedDb()) {
    try {
      const db = await openVaultDb();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // ignore
    }
  }
  persistFallbackMirror(next);
}

/**
 * تبديل وسم «نموذج مفضّل» أو «مرجع افتراضي»
 */
export async function updateGoldenModelFlags(
  id: string,
  patch: Partial<Pick<GoldenModelRecord, "isFavorite" | "isDefault">>
): Promise<GoldenModelRecord | null> {
  const existing = await listGoldenModels();
  const target = existing.find((x) => x.id === id);
  if (!target) return null;
  return saveGoldenModel({
    ...target,
    isFavorite: patch.isFavorite ?? target.isFavorite,
    isDefault: patch.isDefault ?? target.isDefault,
  });
}

/**
 * تصدير كامل الخزنة إلى نص JSON قابل للنسخ الاحتياطي والنقل
 */
export async function exportGoldenModelsToJson(): Promise<string> {
  const models = await listGoldenModels();
  return JSON.stringify(
    {
      schema: "kouziber-golden-models-v1",
      exportedAtIso: new Date().toISOString(),
      count: models.length,
      models,
    },
    null,
    2
  );
}

/**
 * استيراد نماذج مرجعية من ملف JSON إلى الخزنة مع دمج ذكي ومنع التكرار
 */
export async function importGoldenModelsFromJson(
  jsonText: string
): Promise<{ importedCount: number; totalCount: number }> {
  const parsed = JSON.parse(jsonText);
  const rawList = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed?.models)
    ? parsed.models
    : null;
  if (!rawList) {
    throw new Error("صيغة ملف JSON غير صالحة لخزنة النماذج المرجعية.");
  }

  let importedCount = 0;
  for (const raw of rawList) {
    if (!raw || typeof raw.content !== "string" || !raw.content.trim()) continue;
    await saveGoldenModel({
      id: typeof raw.id === "string" ? raw.id : undefined,
      title: String(raw.title || "نموذج مستورد"),
      docType: (
        ["COURS", "FICHE", "SERIE", "DS", "DM", "SUMMARY"] as const
      ).includes(raw.docType)
        ? raw.docType
        : "DS",
      trackCode: String(raw.trackCode || "ALL"),
      language: (["AR", "FR", "BILINGUAL"] as const).includes(raw.language)
        ? raw.language
        : "FR",
      format: raw.format === "TEXT" ? "TEXT" : "LATEX",
      content: raw.content,
      notes: typeof raw.notes === "string" ? raw.notes : undefined,
      isFavorite: Boolean(raw.isFavorite),
      isDefault: Boolean(raw.isDefault),
    });
    importedCount++;
  }
  const all = await listGoldenModels();
  return { importedCount, totalCount: all.length };
}

/**
 * اختيار أقرب نموذج مرجعي مطابق لمعايير الوثيقة الحالية لاستعماله كـ Few-Shot Example
 */
export function selectBestGoldenModelSync(
  models: GoldenModelRecord[],
  criteria: GoldenModelMatchCriteria
): GoldenModelRecord | null {
  if (!models || models.length === 0) return null;

  const scored = models
    .map((m) => {
      let score = 0;
      if (m.docType === criteria.docType) score += 100;
      if (m.trackCode === criteria.trackCode) score += 50;
      else if (m.trackCode === "ALL") score += 20;
      if (m.language === criteria.language) score += 30;
      else if (m.language === "BILINGUAL") score += 15;
      if (m.isDefault) score += 25;
      if (m.isFavorite) score += 10;
      return { model: m, score };
    })
    .filter((entry) => entry.score >= 100) // يجب على الأقل مطابقة نوع الوثيقة
    .sort((a, b) => b.score - a.score);

  return scored[0]?.model || null;
}

export async function findBestGoldenModel(
  criteria: GoldenModelMatchCriteria
): Promise<GoldenModelRecord | null> {
  const all = await listGoldenModels();
  return selectBestGoldenModelSync(all, criteria);
}

/**
 * بناء مقطع Few-Shot جاهز للحقن في الموجّه (Prompt) داخل server.ts
 */
export function buildGoldenModelFewShotBlock(
  model: GoldenModelRecord | null,
  maxChars: number = 3500
): string {
  if (!model || !model.content.trim()) return "";
  const snippet =
    model.content.length > maxChars
      ? `${model.content.slice(0, maxChars)}\n... [truncated]`
      : model.content;
  return [
    `=== GOLDEN REFERENCE MODEL (Few-Shot Example) ===`,
    `Title: ${model.title}`,
    `DocType: ${model.docType} | Track: ${model.trackCode} | Language: ${model.language} | Format: ${model.format}`,
    `Instruction: Strictly mirror the didactic structure, phrasing tone, exercise progression, barème style, and correction layout of the reference model below.`,
    snippet,
    `=== END GOLDEN REFERENCE MODEL ===`,
  ].join("\n");
}
