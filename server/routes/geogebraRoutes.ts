import express, { Router } from "express";
import QRCode from "qrcode";

export interface GeogebraRouterDeps {
  isSafeHttpUrl: (value: unknown) => boolean;
}

/**
 * مسارات رفع وتوليد رموز QR لملفات وموارد GeoGebra.
 */
export function createGeogebraRouter(deps: GeogebraRouterDeps): Router {
  const router = express.Router();
  const { isSafeHttpUrl } = deps;
  void isSafeHttpUrl;

  router.post("/geogebra/upload", async (req, res) => {
    try {
      const {
        fileName,
        fileBase64,
        fileSizeKb,
        lessonKey,
        titleAr,
        titleFr,
        customUrl,
      } = req.body;

      const cleanFileName = fileName || "Figure_GeoGebra.ggb";
      const is3D =
        /3d|espace|sphere|plan|polyedre|vect/i.test(cleanFileName) ||
        /فضائية|فلكة|مستوى|متجهي/i.test(titleAr || lessonKey || "");
      const isComplex =
        /complex|arg|rot|trans/i.test(cleanFileName) ||
        /عقدية|دوران|تحاكي/i.test(titleAr || lessonKey || "");

      let targetUrl = isSafeHttpUrl(customUrl) ? String(customUrl).trim() : "";
      if (!targetUrl) {
        const materialMatch = cleanFileName.match(/([a-zA-Z0-9]{8})/);
        if (materialMatch) {
          targetUrl = `https://www.geogebra.org/m/${materialMatch[1]}`;
        } else if (is3D) {
          targetUrl = "https://www.geogebra.org/3d";
        } else if (isComplex) {
          targetUrl = "https://www.geogebra.org/geometry";
        } else {
          targetUrl = "https://www.geogebra.org/classic";
        }
      }

      const qrCodeDataUrl = await QRCode.toDataURL(targetUrl, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 256,
        color: {
          dark: "#0f172a",
          light: "#ffffff",
        },
      });

      const resource = {
        id: `ggb_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
        lessonKey: lessonKey || "__ALL_GEOMETRY__",
        titleAr:
          titleAr ||
          `مرفق تفاعلي مخصص: ${cleanFileName.replace(/\.[^/.]+$/, "")}`,
        titleFr:
          titleFr ||
          `Support interactif : ${cleanFileName.replace(/\.[^/.]+$/, "")}`,
        type: "GGB_FILE",
        fileName: cleanFileName,
        fileSizeKb: fileSizeKb || 24,
        ggbBase64: fileBase64,
        interactiveUrl: targetUrl,
        qrCodeDataUrl,
        isCustomUploaded: true,
        previewSvgType: is3D
          ? "ESPACE_3D"
          : isComplex
          ? "NOMBRES_COMPLEXES"
          : "PRODUIT_SCALAIRE",
        instructionsAr:
          "امسح رمز QR أو افتح ملف .ggb المرفق لمعاينة وتحريك الشكل الهندسي ثلاثي/ثنائي الأبعاد واستنتاج الخاصيات.",
        instructionsFr:
          "Scannez le code QR ou ouvrez le fichier .ggb pour manipuler la figure géométrique et conjecturer les résultats.",
        showInteractiveIframe: true,
      };

      res.json({
        success: true,
        message: "تم تحليل وتحديث ملف GeoGebra وتوليد رمز QR بدقة فائقة بنجاح",
        resource,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "خطأ أثناء معالجة ملف GeoGebra";
      res.status(500).json({ error: message });
    }
  });

  router.post("/geogebra/generate-qr", async (req, res) => {
    try {
      const { url } = req.body;
      if (!isSafeHttpUrl(url)) {
        return res.status(400).json({ error: "رابط صالح (http أو https) مطلوب لتوليد رمز QR" });
      }

      const qrCodeDataUrl = await QRCode.toDataURL(url, {
        errorCorrectionLevel: "H",
        margin: 1,
        width: 256,
        color: {
          dark: "#0f172a",
          light: "#ffffff",
        },
      });

      res.json({ success: true, qrCodeDataUrl, url });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "تعذر توليد رمز QR";
      res.status(500).json({ error: message });
    }
  });

  // واجهة برمجة التطبيقات (API) للبحث والتحقق من صحة الصيغ الرياضية المعقدة عبر WolframAlpha + المحرك الرمزي

  return router;
}
