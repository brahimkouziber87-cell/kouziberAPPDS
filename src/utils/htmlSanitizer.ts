/**
 * معقم موحد لمخرجات HTML و SVG والصيغ الرياضية عبر DOMPurify
 * Unified DOMPurify Sanitizer for KaTeX HTML, SVG diagrams, imported .tex HTML, and OCR previews
 *
 * - في المتصفح (Browser): يمرر كل مخرج عبر DOMPurify.sanitize بقائمة سماح مضبوطة تحفظ وسوم
 *   KaTeX (<math>, <semantics>, <mrow>, <annotation>...) ورسوم SVG الهندسية مع حظر XSS بالكامل.
 * - في بيئة Node.js (الاختبارات الآلية / SSR): يستخدم fallback تنظيف صارم بالتعابير النمطية
 *   حتى تعمل جميع الاختبارات دون الحاجة إلى window/DOM.
 */

import DOMPurify from "dompurify";

export interface UnifiedSanitizationResult {
  sanitizedHtml: string;
  removedThreatsCount: number;
  removedTags: string[];
  removedAttributes: string[];
  isClean: boolean;
  engine: "DOMPURIFY" | "NODE_FALLBACK";
}

const ALLOWED_MATH_AND_PEDAGOGICAL_TAGS = [
  "span",
  "div",
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "sub",
  "sup",
  "code",
  "pre",
  "small",
  "ol",
  "ul",
  "li",
  "table",
  "thead",
  "tbody",
  "tfoot",
  "tr",
  "th",
  "td",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "hr",
  // KaTeX MathML tags
  "math",
  "semantics",
  "mrow",
  "mi",
  "mn",
  "mo",
  "ms",
  "mtext",
  "mspace",
  "mfrac",
  "msqrt",
  "mroot",
  "msub",
  "msup",
  "msubsup",
  "munder",
  "mover",
  "munderover",
  "mtable",
  "mtr",
  "mtd",
  "mstyle",
  "mpadded",
  "menclose",
  "annotation",
  // Vector SVG tags
  "svg",
  "g",
  "path",
  "circle",
  "ellipse",
  "rect",
  "line",
  "polyline",
  "polygon",
  "text",
  "tspan",
  "defs",
  "lineargradient",
  "radialgradient",
  "stop",
  "clippath",
  "marker",
  "pattern",
  "mask",
  "use",
];

const FORBIDDEN_TAGS = [
  "script",
  "iframe",
  "object",
  "embed",
  "applet",
  "meta",
  "link",
  "base",
  "form",
  "input",
  "textarea",
  "select",
  "button",
  "foreignobject",
];

const FORBIDDEN_ATTRS = [
  "onerror",
  "onload",
  "onclick",
  "onmouseover",
  "onfocus",
  "onblur",
  "onchange",
  "onsubmit",
  "onanimationstart",
  "ontoggle",
  "srcdoc",
  "formaction",
];

function runNodeFallbackSanitizer(rawHtml: string): UnifiedSanitizationResult {
  let output = rawHtml;
  const removedTags: string[] = [];
  const removedAttributes: string[] = [];

  for (const tag of FORBIDDEN_TAGS) {
    const pairedRegex = new RegExp(`<${tag}\\b[^>]*>[\\s\\S]*?<\\/${tag}>`, "gi");
    const matches = output.match(pairedRegex);
    if (matches && matches.length > 0) {
      removedTags.push(...matches.map(() => `<${tag}>`));
      output = output.replace(pairedRegex, "");
    }
    const selfClosingRegex = new RegExp(`<${tag}\\b[^>]*\\/?>`, "gi");
    const selfMatches = output.match(selfClosingRegex);
    if (selfMatches && selfMatches.length > 0) {
      removedTags.push(...selfMatches.map(() => `<${tag}/>`));
      output = output.replace(selfClosingRegex, "");
    }
  }

  output = output.replace(
    /(?:[\s/]+)(on[a-z0-9_-]+|srcdoc)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,
    (_m, attrName: string) => {
      removedAttributes.push(attrName.toLowerCase());
      return "";
    }
  );

  output = output.replace(
    /(?:[\s/]+)(href|src|xlink:href|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
    (fullMatch, attrName: string, qDouble?: string, qSingle?: string, unquoted?: string) => {
      const rawVal = qDouble ?? qSingle ?? unquoted ?? "";
      const normalizedVal = rawVal
        .replace(/&#x([0-9a-f]+);?/gi, (_m, hex) =>
          String.fromCharCode(parseInt(hex, 16) || 0)
        )
        .replace(/&#(\d+);?/g, (_m, dec) =>
          String.fromCharCode(parseInt(dec, 10) || 0)
        )
        .replace(/[\u0000-\u0020]+/g, "")
        .toLowerCase();

      if (
        normalizedVal.startsWith("javascript:") ||
        normalizedVal.startsWith("vbscript:") ||
        normalizedVal.startsWith("data:text/html") ||
        normalizedVal.startsWith("data:image/svg+xml")
      ) {
        removedAttributes.push(`${attrName.toLowerCase()}:protocol`);
        return "";
      }
      return fullMatch;
    }
  );

  const cssExprRegex = /expression\s*\([^)]*\)|url\s*\(\s*['"]?\s*javascript:[^)]*\)/gi;
  if (cssExprRegex.test(output)) {
    removedAttributes.push("style:expression");
    output = output.replace(cssExprRegex, "");
  }

  const removedThreatsCount = removedTags.length + removedAttributes.length;
  return {
    sanitizedHtml: output,
    removedThreatsCount,
    removedTags,
    removedAttributes,
    isClean: removedThreatsCount === 0,
    engine: "NODE_FALLBACK",
  };
}

/**
 * تعقيم موحد عبر DOMPurify (في المتصفح) مع fallback صارم في Node.js
 */
export function sanitizeHtmlWithDomPurify(
  rawHtml: string
): UnifiedSanitizationResult {
  if (!rawHtml || typeof rawHtml !== "string") {
    return {
      sanitizedHtml: "",
      removedThreatsCount: 0,
      removedTags: [],
      removedAttributes: [],
      isClean: true,
      engine: typeof window !== "undefined" ? "DOMPURIFY" : "NODE_FALLBACK",
    };
  }

  const canUseDomPurify =
    typeof window !== "undefined" &&
    DOMPurify &&
    typeof DOMPurify.sanitize === "function" &&
    DOMPurify.isSupported === true;

  if (!canUseDomPurify) {
    return runNodeFallbackSanitizer(rawHtml);
  }

  const preCheck = runNodeFallbackSanitizer(rawHtml);
  const purified = String(
    DOMPurify.sanitize(rawHtml, {
      ALLOWED_TAGS: ALLOWED_MATH_AND_PEDAGOGICAL_TAGS,
      FORBID_TAGS: FORBIDDEN_TAGS,
      FORBID_ATTR: FORBIDDEN_ATTRS,
      ADD_ATTR: [
        "xmlns",
        "viewBox",
        "preserveAspectRatio",
        "aria-hidden",
        "aria-label",
        "role",
        "dir",
        "style",
        "class",
        "encoding",
        "stroke",
        "stroke-width",
        "stroke-dasharray",
        "stroke-linecap",
        "stroke-linejoin",
        "fill",
        "fill-opacity",
        "opacity",
        "points",
        "d",
        "x",
        "y",
        "x1",
        "y1",
        "x2",
        "y2",
        "cx",
        "cy",
        "r",
        "rx",
        "ry",
        "width",
        "height",
        "transform",
        "text-anchor",
        "dominant-baseline",
        "font-size",
        "font-weight",
        "font-family",
        "marker-end",
        "marker-start",
        "offset",
        "stop-color",
        "stop-opacity",
      ],
      ALLOW_DATA_ATTR: false,
      USE_PROFILES: { html: true, svg: true, mathMl: true },
    })
  );

  const removedThreatsCount =
    preCheck.removedThreatsCount > 0
      ? preCheck.removedThreatsCount
      : purified !== rawHtml && /<(script|iframe|object|embed|foreignobject)/i.test(rawHtml)
      ? 1
      : 0;

  return {
    sanitizedHtml: purified,
    removedThreatsCount,
    removedTags: preCheck.removedTags,
    removedAttributes: preCheck.removedAttributes,
    isClean: removedThreatsCount === 0,
    engine: "DOMPURIFY",
  };
}

/**
 * دالة مختصرة لتعقيم مخرجات HTML الرياضية (KaTeX + نصوص مستوردة من .tex أو OCR) قبل dangerouslySetInnerHTML
 */
export function sanitizeMathHtml(rawHtml: string): string {
  return sanitizeHtmlWithDomPurify(rawHtml).sanitizedHtml;
}
