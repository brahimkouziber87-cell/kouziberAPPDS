/**
 * مسح شامل: إنتاج جميع الوثائق لجميع المستويات واللغات والصيغ، وكشف العيوب في المخرجات.
 * التشغيل: npx tsx scripts/sweep_all_documents.ts
 */
import { CURRICULUM_DB, type TrackData, type ModuleType, type DocLanguage, type ExportFormat } from "../src/data/curriculum";
import { generateOfflineSourceCode, type GeneratorParams } from "../src/utils/docGenerator";

type Issue = { where: string; kind: string; detail: string };
const issues: Issue[] = [];
let produced = 0;

const BAD_TOKENS: Array<[RegExp, string]> = [
  [/\bundefined\b/, "undefined"],
  [/\bNaN\b/, "NaN"],
  [/\[object Object\]/, "[object Object]"],
  [/\bnull\b(?![-_])/, "null"],
  [/\bInfinity\b/, "Infinity"],
];

function checkLatex(src: string, where: string) {
  const begins = (src.match(/\\begin\{([^}]+)\}/g) || []).map((s) => s.slice(7, -1));
  const ends = (src.match(/\\end\{([^}]+)\}/g) || []).map((s) => s.slice(5, -1));
  const count = (arr: string[]) => arr.reduce<Record<string, number>>((m, k) => ((m[k] = (m[k] || 0) + 1), m), {});
  const b = count(begins);
  const e = count(ends);
  for (const k of new Set([...Object.keys(b), ...Object.keys(e)])) {
    if ((b[k] || 0) !== (e[k] || 0)) issues.push({ where, kind: "begin/end", detail: `${k}: ${b[k] || 0} begin / ${e[k] || 0} end` });
  }
  // توازن الأقواس المعقوفة (بعد حذف المهرّبة والتعليقات)
  const stripped = src
    .split("\n")
    .map((l) => l.replace(/(^|[^\\])%.*$/, "$1"))
    .join("\n")
    .replace(/\\[{}]/g, "");
  let depth = 0;
  let min = 0;
  for (const ch of stripped) {
    if (ch === "{") depth++;
    else if (ch === "}") depth--;
    if (depth < min) min = depth;
  }
  if (depth !== 0 || min < 0) issues.push({ where, kind: "braces", detail: `balance ${depth}, min ${min}` });
  if (!src.includes("\\documentclass")) issues.push({ where, kind: "structure", detail: "no \\documentclass" });
  if (!src.includes("\\end{document}")) issues.push({ where, kind: "structure", detail: "no \\end{document}" });
  // $ غير متوازنة (تقريبي، خارج \$)
  const dollars = (src.replace(/\\\$/g, "").match(/\$/g) || []).length;
  if (dollars % 2 !== 0) issues.push({ where, kind: "math $", detail: `odd count ${dollars}` });
}

function checkCommon(src: string, where: string) {
  if (!src || src.trim().length < 400) issues.push({ where, kind: "empty", detail: `length ${src?.length ?? 0}` });
  for (const [re, label] of BAD_TOKENS) {
    const m = src.match(re);
    if (m) {
      const i = src.search(re);
      issues.push({ where, kind: label, detail: src.slice(Math.max(0, i - 70), i + 40).replace(/\n/g, "⏎") });
    }
  }
}

function baseParams(track: TrackData, over: Partial<GeneratorParams>): GeneratorParams {
  return {
    track,
    sem: "S1",
    dsKey: Object.keys(track.semesters.S1)[0] || "DS1",
    school: "ثانوية الاختبار",
    prof: "الأستاذ",
    year: "2026/2027",
    academy: "الأكاديمية الجهوية",
    direction: "المديرية الإقليمية",
    headerStyle: "OFFICIAL_AREF",
    includeStudentBox: true,
    includeGradeBox: true,
    examModel: "A",
    shuffleQuestions: false,
    shuffleExercises: false,
    docLang: "AR",
    bilingualLayout: "SIDE_BY_SIDE",
    exportFormat: "LATEX",
    activeModule: "DS_142_08",
    n1: 40,
    n2: 40,
    n3: 20,
    fillBlanks: false,
    includeTICE: false,
    selectedLessonIdx: 0,
    diagDuration: "1h",
    system: track.system === "MISSION_FRANCAISE" ? "MISSION_FRANCAISE" : "MAROC_NATIONAL",
    includeDetailedSolutions: true,
    showQuestionBareme: true,
    variationSeed: 1,
    ...over,
  } as GeneratorParams;
}

const MODULES: Array<{ module: ModuleType; extra?: Partial<GeneratorParams>; label: string }> = [
  { module: "DS_142_08", label: "DS" },
  { module: "DM_SERIE", extra: { dmSubType: "DEVOIR_MAISON", dmNumber: "1" }, label: "DM" },
  { module: "DM_SERIE", extra: { dmSubType: "SERIE_TD" }, label: "SERIE" },
  { module: "FICHE_OP2007", label: "FICHE" },
  { module: "DIAGNOSTIC", label: "DIAG" },
  { module: "REPARTITION_CERTIF", label: "REPART" },
];
const LANGS: DocLanguage[] = ["AR", "FR", "BILINGUAL"];
const FORMATS: ExportFormat[] = ["LATEX"];

const t0 = Date.now();
for (const [code, track] of Object.entries(CURRICULUM_DB)) {
  for (const sem of ["S1", "S2"] as const) {
    const dsKeys = Object.keys(track.semesters[sem] || {});
    if (dsKeys.length === 0) issues.push({ where: `${code}/${sem}`, kind: "curriculum", detail: "no DS keys" });
    for (const dsKey of dsKeys) {
      const lessons = track.semesters[sem][dsKey] || [];
      if (lessons.length === 0) issues.push({ where: `${code}/${sem}/${dsKey}`, kind: "curriculum", detail: "no lessons" });
      for (const m of MODULES) {
        // الجذاذة والتشخيص والتوزيع لا تتعلق بالفرض: نكتفي بالفرض الأول من كل دورة
        if (["FICHE", "DIAG", "REPART"].includes(m.label) && dsKey !== dsKeys[0]) continue;
        for (const lang of LANGS) {
          for (const fmt of FORMATS) {
            const where = `${code}/${sem}/${dsKey}/${m.label}/${lang}/${fmt}`;
            try {
              const src = generateOfflineSourceCode(
                baseParams(track, { sem, dsKey, activeModule: m.module, docLang: lang, exportFormat: fmt, examModel: "BOTH", ...(m.extra || {}) })
              );
              produced++;
              checkCommon(src, where);
              if (fmt === "LATEX") checkLatex(src, where);
            } catch (e: any) {
              issues.push({ where, kind: "CRASH", detail: String(e?.stack || e).split("\n").slice(0, 3).join(" | ") });
            }
          }
        }
      }
      // كل درس في الجذاذة
      lessons.forEach((_, idx) => {
        if (idx === 0) return;
        const where = `${code}/${sem}/${dsKey}/FICHE#${idx}/AR/LATEX`;
        try {
          const src = generateOfflineSourceCode(baseParams(track, { sem, dsKey, activeModule: "FICHE_OP2007", selectedLessonIdx: idx }));
          produced++;
          checkCommon(src, where);
          checkLatex(src, where);
        } catch (e: any) {
          issues.push({ where, kind: "CRASH", detail: String(e?.message || e) });
        }
      });
    }
  }

  // فحص قوالب الأستاذ قزيبر إبراهيم الخمسة لكل مسلك (AR & FR)
  for (const lang of ["AR", "FR"] as const) {
    for (const tpl of [
      "KOUZIBER_PURPLE_MODERN_AB",
      "KOUZIBER_SARITH20_CIRCUIT",
      "KOUZIBER_ARABESQUE_RIBBON",
    ] as const) {
      const where = `${code}/KOUZIBER_DS/${tpl}/${lang}/LATEX`;
      try {
        const src = generateOfflineSourceCode(
          baseParams(track, {
            activeModule: "DS_142_08",
            docLang: lang,
            examModel: "BOTH",
            printLayoutTemplateId: tpl,
          })
        );
        produced++;
        checkCommon(src, where);
        checkLatex(src, where);
      } catch (e: any) {
        issues.push({ where, kind: "CRASH", detail: String(e?.message || e) });
      }
    }
    for (const tpl of ["KOUZIBER_COURS_STY", "KOUZIBER_FICHE_CHAPITRE_RIBBON"] as const) {
      for (const mod of [
        { activeModule: "FICHE_OP2007" as const, tag: "COURS_ET_SERIE" },
        { activeModule: "DM_SERIE" as const, dmSubType: "SERIE_TD" as const, tag: "SERIE_SEULE" },
      ]) {
        const where = `${code}/KOUZIBER_COURS/${tpl}/${mod.tag}/${lang}/LATEX`;
        try {
          const src = generateOfflineSourceCode(
            baseParams(track, {
              activeModule: mod.activeModule,
              dmSubType: mod.dmSubType,
              docLang: lang,
              printLayoutTemplateId: tpl,
            })
          );
          produced++;
          checkCommon(src, where);
          checkLatex(src, where);
        } catch (e: any) {
          issues.push({ where, kind: "CRASH", detail: String(e?.message || e) });
        }
      }
    }
  }
}

// تجميع: نوع العيب ← عدد، مع أمثلة
const byKind = new Map<string, Issue[]>();
for (const i of issues) {
  const k = `${i.kind}`;
  if (!byKind.has(k)) byKind.set(k, []);
  byKind.get(k)!.push(i);
}
console.log(`Tracks: ${Object.keys(CURRICULUM_DB).length} · documents produced: ${produced} · issues: ${issues.length} · ${((Date.now() - t0) / 1000).toFixed(1)}s`);
for (const [k, list] of [...byKind.entries()].sort((a, b) => b[1].length - a[1].length)) {
  // تجميع حسب الوحدة/اللغة/الصيغة
  const pattern = new Map<string, number>();
  for (const i of list) {
    const p = i.where.split("/").slice(3).join("/").replace(/#\d+/, "#n");
    pattern.set(p, (pattern.get(p) || 0) + 1);
  }
  console.log(`\n== ${k}: ${list.length}`);
  console.log("   by doc: " + [...pattern.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([p, n]) => `${p}=${n}`).join(", "));
  const tracks = [...new Set(list.map((i) => i.where.split("/")[0]))];
  console.log("   tracks: " + tracks.join(" "));
  for (const ex of list.slice(0, 3)) console.log(`   - ${ex.where}: ${ex.detail.slice(0, 220)}`);
}
