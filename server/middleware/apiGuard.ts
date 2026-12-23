import type { NextFunction, Request, Response } from "express";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import zlib from "zlib";

const FIREBASE_CERTS_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";

let cachedFirebaseCerts: Record<string, string> | null = null;
let cachedFirebaseCertsExpiresAt = 0;
let cachedFirebaseProjectId: string | null | undefined = undefined;

function getFirebaseProjectId(): string | null {
  if (cachedFirebaseProjectId !== undefined) return cachedFirebaseProjectId;
  const fromEnv = process.env.FIREBASE_PROJECT_ID?.trim();
  if (fromEnv) {
    cachedFirebaseProjectId = fromEnv;
    return cachedFirebaseProjectId;
  }
  try {
    const cfgPath = path.resolve(process.cwd(), "firebase-applet-config.json");
    const parsed = JSON.parse(fs.readFileSync(cfgPath, "utf8")) as {
      projectId?: string;
    };
    cachedFirebaseProjectId =
      typeof parsed?.projectId === "string" && parsed.projectId.trim()
        ? parsed.projectId.trim()
        : null;
  } catch {
    cachedFirebaseProjectId = null;
  }
  return cachedFirebaseProjectId;
}

async function getFirebasePublicCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedFirebaseCerts && now < cachedFirebaseCertsExpiresAt) {
    return cachedFirebaseCerts;
  }
  const resp = await fetch(FIREBASE_CERTS_URL);
  if (!resp.ok) {
    throw new Error(`Failed to fetch Firebase public keys (${resp.status})`);
  }
  const certs = (await resp.json()) as Record<string, string>;
  const cacheControl = resp.headers.get("cache-control") || "";
  const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
  const ttlSec = maxAgeMatch ? Math.max(60, Number(maxAgeMatch[1])) : 3600;
  cachedFirebaseCerts = certs;
  cachedFirebaseCertsExpiresAt = now + ttlSec * 1000;
  return certs;
}

async function verifyFirebaseIdToken(token: string): Promise<boolean> {
  const parts = token.split(".");
  if (parts.length !== 3 || token.length < 40) return false;
  try {
    const header = JSON.parse(
      Buffer.from(parts[0], "base64url").toString("utf8")
    ) as { alg?: string; kid?: string };
    const payload = JSON.parse(
      Buffer.from(parts[1], "base64url").toString("utf8")
    ) as {
      aud?: string;
      iss?: string;
      sub?: string;
      exp?: number;
      iat?: number;
    };

    if (header.alg !== "RS256" || typeof header.kid !== "string" || !header.kid) {
      return false;
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (
      typeof payload.sub !== "string" ||
      payload.sub.length === 0 ||
      payload.sub.length > 128 ||
      typeof payload.exp !== "number" ||
      payload.exp <= nowSec ||
      typeof payload.iat !== "number" ||
      payload.iat > nowSec + 300
    ) {
      return false;
    }

    const projectId = getFirebaseProjectId();
    if (projectId) {
      if (
        payload.aud !== projectId ||
        payload.iss !== `https://securetoken.google.com/${projectId}`
      ) {
        return false;
      }
    }

    const certs = await getFirebasePublicCerts();
    const certPem = certs[header.kid];
    if (!certPem) return false;

    const verifier = crypto.createVerify("RSA-SHA256");
    verifier.update(`${parts[0]}.${parts[1]}`);
    verifier.end();
    return verifier.verify(certPem, Buffer.from(parts[2], "base64url"));
  } catch {
    return false;
  }
}

export interface RateLimiterOptions {
  windowMs: number;
  maxRequests: number;
  labelAr?: string;
}

export interface OcrPayloadValidationResult {
  valid: boolean;
  statusCode?: number;
  errorAr?: string;
  payloadBytes?: number;
}

const ALLOWED_OCR_MIME_PREFIXES = ["image/", "application/pdf"];
const MAX_OCR_PAYLOAD_BYTES = 12 * 1024 * 1024; // 12 MB max base64 payload

/**
 * التحقق الصارم من سلامة حمولات المسح الضوئي (OCR) من حيث الحجم ونوع الملف قبل معالجتها
 */
export function validateOcrPayload(body: any): OcrPayloadValidationResult {
  if (!body || typeof body !== "object") {
    return {
      valid: false,
      statusCode: 400,
      errorAr: "جسم الطلب غير صالح (JSON غير مكتمل).",
    };
  }

  const { fileBase64, fileMimeType } = body;

  if (fileMimeType && typeof fileMimeType === "string") {
    const normalizedMime = fileMimeType.toLowerCase().trim();
    const allowed = ALLOWED_OCR_MIME_PREFIXES.some((prefix) =>
      normalizedMime.startsWith(prefix)
    );
    if (!allowed) {
      return {
        valid: false,
        statusCode: 400,
        errorAr: `صيغة الملف (${fileMimeType}) غير مدعومة في الـ OCR. الصيغ المقبولة: صور (PNG/JPG/WebP) أو PDF.`,
      };
    }
  }

  if (typeof fileBase64 === "string" && fileBase64.length > 0) {
    const rawLength = Buffer.byteLength(fileBase64, "utf8");
    if (rawLength > MAX_OCR_PAYLOAD_BYTES) {
      return {
        valid: false,
        statusCode: 413,
        errorAr: "حجم الوثيقة الممسوحة يتجاوز الحد الأقصى المسموح به (12 ميغابايت). يرجى تقليص الدقة ثم المحاولة مجدداً.",
        payloadBytes: rawLength,
      };
    }
    return { valid: true, payloadBytes: rawLength };
  }

  return { valid: true, payloadBytes: 0 };
}

/**
 * محدد معدل الطلبات (Sliding Window Rate Limiter) لحماية نقاط نهاية الذكاء الاصطناعي والـ OCR
 */
export function createApiRateLimiter(options: RateLimiterOptions) {
  const { windowMs, maxRequests, labelAr = "واجهة الذكاء الاصطناعي" } = options;
  const buckets = new Map<string, number[]>();

  const cleanupOldTimestamps = (timestamps: number[], cutoff: number) =>
    timestamps.filter((t) => t > cutoff);

  const middleware = (req: Request, res: Response, next: NextFunction) => {
    // لا نعتمد ترويسة X-Forwarded-For مباشرة لأن العميل يستطيع تزويرها لتجاوز الحد؛
    // req.ip يحترم إعداد "trust proxy" في Express عند التشغيل خلف وكيل موثوق.
    const clientIp = req.ip || req.socket?.remoteAddress || "local";

    const now = Date.now();
    const cutoff = now - windowMs;
    const recent = cleanupOldTimestamps(buckets.get(clientIp) || [], cutoff);

    if (recent.length >= maxRequests) {
      const oldest = recent[0] ?? now;
      const retryAfterSec = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
      res.setHeader("Retry-After", String(retryAfterSec));
      res.setHeader("X-RateLimit-Limit", String(maxRequests));
      res.setHeader("X-RateLimit-Remaining", "0");
      return res.status(429).json({
        success: false,
        error: `تم تجاوز الحد المسموح به من الطلبات على ${labelAr}. يرجى الانتظار ${retryAfterSec} ثانية ثم إعادة المحاولة.`,
        retryAfterSeconds: retryAfterSec,
      });
    }

    recent.push(now);
    buckets.set(clientIp, recent);
    if (buckets.size > 1000) {
      // حماية الذاكرة من التضخم طويل الأمد
      for (const [key, list] of buckets.entries()) {
        if (cleanupOldTimestamps(list, cutoff).length === 0) {
          buckets.delete(key);
        }
      }
    }

    res.setHeader("X-RateLimit-Limit", String(maxRequests));
    res.setHeader("X-RateLimit-Remaining", String(Math.max(0, maxRequests - recent.length)));
    return next();
  };

  middleware.reset = () => buckets.clear();
  middleware.getTrackedClientsCount = () => buckets.size;
  return middleware;
}

/**
 * وسيط الأمان وضغط الاستجابات JSON عبر zlib.gzip (بدون X-Frame-Options: DENY للحفاظ على توافق iframe)
 */
export function securityAndCompressionMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
  const isProd = process.env.NODE_ENV === "production";
  const frameAncestors =
    process.env.ALLOWED_FRAME_ANCESTORS?.trim() ||
    (isProd ? "'self' https://aistudio.google.com https://*.googleusercontent.com" : "*");
  const scriptSrc = isProd
    ? "script-src 'self' 'unsafe-inline' https:"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:";
  res.setHeader(
    "Content-Security-Policy",
    `default-src 'self' https: data: blob:; ${scriptSrc}; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; font-src 'self' data: blob: https:; connect-src 'self' https: ws: wss:; object-src 'none'; base-uri 'self'; frame-ancestors ${frameAncestors};`
  );

  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  if (!acceptEncoding.includes("gzip")) {
    return next();
  }

  const originalJson = res.json.bind(res);
  res.json = ((body: unknown) => {
    try {
      const jsonStr = JSON.stringify(body);
      if (jsonStr && jsonStr.length >= 2048 && !res.headersSent) {
        const compressed = zlib.gzipSync(Buffer.from(jsonStr, "utf8"));
        res.setHeader("Content-Encoding", "gzip");
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Vary", "Accept-Encoding");
        return res.status(res.statusCode || 200).send(compressed);
      }
    } catch {
      // الرجوع إلى res.json القياسي عند أي طارئ
    }
    return originalJson(body);
  }) as Response["json"];

  return next();
}

/**
 * وسيط تحقق اختياري عبر التوقيع التشفيري لـ Firebase ID Token لمسارات الذكاء الاصطناعي في الإنتاج العمومي.
 * يعمل فقط عند ضبط REQUIRE_FIREBASE_AUTH=true؛ ويبقى الوضع المحلي/التطويري سلساً دون انقطاع.
 */
export function createOptionalFirebaseAuthMiddleware() {
  return async (req: Request, res: Response, next: NextFunction) => {
    const requireAuth = process.env.REQUIRE_FIREBASE_AUTH === "true";
    if (!requireAuth) {
      return next();
    }
    const authHeader = String(req.headers.authorization || "");
    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        error: "يتطلب هذا المسار في بيئة الإنتاج مصادقة عبر Firebase ID Token (Authorization: Bearer ...).",
      });
    }
    const token = authHeader.slice(7).trim();
    const isValid = await verifyFirebaseIdToken(token);
    if (!isValid) {
      return res.status(401).json({
        success: false,
        error: "رمز Firebase ID Token غير صالح أو منتهي الصلاحية.",
      });
    }
    return next();
  };
}
