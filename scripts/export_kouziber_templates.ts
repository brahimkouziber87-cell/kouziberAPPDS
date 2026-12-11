/**
 * تصدير ملفات LaTeX بقوالب Kouziber (الفروض والدروس والسلاسل) للتجميع الفعلي بـ xelatex.
 * التشغيل: npx tsx scripts/export_kouziber_templates.ts <outDir> [AR,FR,BILINGUAL] [all]
 * بدون all: عينة من 6 مستويات تمثيلية؛ مع all: كل المستويات.
 */
import { mkdirSync, writeFileSync } from "fs";
import { CURRICULUM_DB, type ModuleType } from "../src/data/curriculum";
import { generateOfflineSourceCode } from "../src/utils/docGenerator";

const outDir = process.argv[2];
const langs = (process.argv[3] || "AR,FR,BILINGUAL").split(",");
const allTracks = process.argv[4] === "all";
mkdirSync(outDir, { recursive: true });

const TEMPLATES = [
  "KOUZIBER_PURPLE_MODERN_AB",
  "KOUZIBER_SARITH20_CIRCUIT",
  "KOUZIBER_ARABESQUE_RIBBON",
  "KOUZIBER_COURS_STY",
  "KOUZIBER_FICHE_CHAPITRE_RIBBON",
];
const mods: Array<[ModuleType, Record<string, unknown>, string]> = [
  ["DS_142_08", { examModel: "BOTH" }, "DS"],
  ["DM_SERIE", { dmSubType: "SERIE_TD" }, "SERIE"],
  ["FICHE_OP2007", {}, "FICHE"],
];
const sample = ["TCS", "1BAC_SM", "1BAC_LETTRES", "2BAC_PC", "2BAC_SM", "TERM_SPE_FR"];

let n = 0;
for (const [code, t] of Object.entries(CURRICULUM_DB)) {
  if (!allTracks && !sample.includes(code)) continue;
  const sem = "S2";
  const dsKeys = Object.keys(t.semesters[sem]);
  const dsKey = dsKeys[dsKeys.length - 1];
  const isMission = t.system === "MISSION_FRANCAISE";
  for (const lang of isMission ? ["FR"] : langs) {
    for (const tpl of TEMPLATES) {
      for (const [m, x, label] of mods) {
        const src = generateOfflineSourceCode({
          track: t, sem, dsKey, school: "Lycée Test", prof: "Prof", year: "2026/2027", academy: "AREF", direction: "DP",
          headerStyle: "OFFICIAL_AREF", includeStudentBox: true, includeGradeBox: true, examModel: "A", shuffleQuestions: false,
          shuffleExercises: false, docLang: lang as any, bilingualLayout: "SIDE_BY_SIDE", exportFormat: "LATEX", activeModule: m,
          n1: 40, n2: 40, n3: 20, fillBlanks: false, includeTICE: false, selectedLessonIdx: 0, diagDuration: "1h",
          system: isMission ? "MISSION_FRANCAISE" : "MAROC_NATIONAL",
          includeDetailedSolutions: true, showQuestionBareme: true, variationSeed: 1,
          printLayoutTemplateId: tpl, ...x,
        } as any);
        writeFileSync(`${outDir}/${code}__${tpl.replace("KOUZIBER_", "K_")}__${label}__${lang}.tex`, src);
        n++;
      }
    }
  }
}
console.log(`exported ${n} files to ${outDir}`);
