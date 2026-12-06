/**
 * أمان النسخ إلى الحافظة: تستدعي أغلب أزرار «نسخ» في التطبيق navigator.clipboard.writeText دون معالجة الفشل.
 * يفشل هذا الاستدعاء حين لا تكون الصفحة في التركيز، أو داخل إطار غير آمن، أو عند رفض الإذن،
 * فينتج استثناء غير معالَج ولا يُنسخ شيء. نلف الدالة مرة واحدة: عند الفشل نجرب طريقة execCommand("copy") القديمة.
 */
function legacyCopy(text: string): boolean {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function installClipboardSafety(): void {
  if (typeof navigator === "undefined") return;
  const clip = navigator.clipboard as (Clipboard & { __kouziberSafe?: boolean }) | undefined;
  if (!clip || clip.__kouziberSafe || typeof clip.writeText !== "function") {
    return;
  }
  const original = clip.writeText.bind(clip);
  const safeWriteText = (text: string): Promise<void> =>
    original(text).catch((err: unknown) => {
      if (legacyCopy(String(text ?? ""))) return;
      console.warn("تعذر النسخ إلى الحافظة:", err instanceof Error ? err.message : err);
    });
  try {
    Object.defineProperty(clip, "writeText", { value: safeWriteText, configurable: true, writable: true });
    Object.defineProperty(clip, "__kouziberSafe", { value: true });
  } catch {
    // بعض المتصفحات تمنع إعادة التعريف: نترك السلوك الأصلي
  }
}
