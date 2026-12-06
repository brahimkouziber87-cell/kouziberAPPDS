/**
 * تصدير ملفات LaTeX لكل المستويات ولكل أنواع الوثائق (للتجميع الفعلي بـ xelatex).
 * التشغيل: npx tsx scripts/export_all_latex.ts <outDir> [AR,FR,BILINGUAL] [LATEX|TYPST]
 */
import { mkdirSync, writeFileSync } from "fs";
import { CURRICULUM_DB, type ModuleType } from "../src/data/curriculum";
import { generateOfflineSourceCode } from "../src/utils/docGenerator";

const outDir = process.argv[2];
const langs = (process.argv[3] || "AR,FR,BILINGUAL").split(",");
const fmt = process.argv[4] || "LATEX";
mkdirSync(outDir, { recursive: true });
const mods: Array<[ModuleType, any, string]> = [
  ["DS_142_08", { examModel: "BOTH" }, "DS"],
  ["DM_SERIE", { dmSubType: "DEVOIR_MAISON", dmNumber: "1" }, "DM"],
  ["DM_SERIE", { dmSubType: "SERIE_TD" }, "SERIE"],
  ["FICHE_OP2007", {}, "FICHE"],
  ["DIAGNOSTIC", {}, "DIAG"],
  ["REPARTITION_CERTIF", {}, "REPART"],
];
let n = 0;
for (const [code, t] of Object.entries(CURRICULUM_DB)) {
  const sem = "S2"; // الدورة الثانية تضم المسائل الأغنى (تكامل، متتاليات، احتمالات...)
  const dsKeys = Object.keys(t.semesters[sem]);
  const dsKey = dsKeys[dsKeys.length - 1];
  for (const lang of langs) {
    for (const [m, x, label] of mods) {
      const src = generateOfflineSourceCode({
        track: t, sem, dsKey, school: "Lycée Test", prof: "Prof", year: "2026/2027", academy: "AREF", direction: "DP",
        headerStyle: "OFFICIAL_AREF", includeStudentBox: true, includeGradeBox: true, examModel: "A", shuffleQuestions: false,
        shuffleExercises: false, docLang: lang as any, bilingualLayout: "SIDE_BY_SIDE", exportFormat: fmt as any, activeModule: m,
        n1: 40, n2: 40, n3: 20, fillBlanks: false, includeTICE: false, selectedLessonIdx: 0, diagDuration: "1h",
        system: t.system === "MISSION_FRANCAISE" ? "MISSION_FRANCAISE" : "MAROC_NATIONAL",
        includeDetailedSolutions: true, showQuestionBareme: true, variationSeed: 1, ...x,
      } as any);
      writeFileSync(`${outDir}/${code}__${label}__${lang}.${fmt === "TYPST" ? "typ" : "tex"}`, src);
      n++;
    }
  }
}
console.log(`exported ${n} files to ${outDir}`);
