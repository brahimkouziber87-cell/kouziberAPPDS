import { useState } from "react";
import {
  BilingualLayout,
  CycleType,
  DMSubType,
  DocLanguage,
  EducationSystem,
  ExamModel,
  ExportFormat,
  HeaderStyle,
  ModuleType,
  SemesterType,
} from "../data/curriculum";
import { MoroccanDMType } from "../utils/seriesGenerator";
import { TeacherLogoVariant } from "../components/TeacherLogo";

export interface DocumentConfigInitialValues {
  educationSystem?: EducationSystem;
  school: string;
  prof: string;
  year: string;
  academy: string;
  direction: string;
  headerStyle: HeaderStyle;
  includeStudentBox: boolean;
  includeGradeBox: boolean;
  calculatorAllowed?: boolean;
  includeCompetencies?: boolean;
  includeTeacherLogo?: boolean;
  logoVariant?: TeacherLogoVariant;
  includeLogoWatermark?: boolean;
  customLogoUrl?: string | null;
  examModel: ExamModel;
  shuffleQuestions: boolean;
  shuffleExercises: boolean;
  docLang: DocLanguage;
  bilingualLayout: BilingualLayout;
  exportFormat: ExportFormat;
  activeModule: ModuleType;
  selectedTrackCode: string;
  semester: SemesterType;
  dsKey: string;
  dmSubType?: DMSubType;
  dmNumber?: string;
  dmDueDate?: string;
  serieExerciseCount?: number;
  includeHints?: boolean;
}

/**
 * خطاف مركزي لإدارة إعدادات الوثيقة والترويسة والمنهاج واللغة والنماذج والفروض المنزلية.
 */
export function useDocumentConfig(initial: DocumentConfigInitialValues) {
  const [educationSystem, setEducationSystem] = useState<EducationSystem>(
    initial.educationSystem || "MAROC_NATIONAL"
  );
  const isMission = educationSystem === "MISSION_FRANCAISE";

  const [school, setSchool] = useState<string>(initial.school);
  const [prof, setProf] = useState<string>(initial.prof);
  const [year, setYear] = useState<string>(initial.year);
  const [academy, setAcademy] = useState<string>(initial.academy);
  const [direction, setDirection] = useState<string>(initial.direction);
  const [headerStyle, setHeaderStyle] = useState<HeaderStyle>(initial.headerStyle);
  const [includeStudentBox, setIncludeStudentBox] = useState<boolean>(
    initial.includeStudentBox
  );
  const [includeGradeBox, setIncludeGradeBox] = useState<boolean>(initial.includeGradeBox);
  const [calculatorAllowed, setCalculatorAllowed] = useState<boolean>(
    initial.calculatorAllowed ?? true
  );
  const [includeCompetencies, setIncludeCompetencies] = useState<boolean>(
    initial.includeCompetencies ?? true
  );
  const [includeTeacherLogo, setIncludeTeacherLogo] = useState<boolean>(
    initial.includeTeacherLogo ?? true
  );
  const [logoVariant, setLogoVariant] = useState<TeacherLogoVariant>(
    initial.logoVariant || "DOC2APP_MONO"
  );
  const [includeLogoWatermark, setIncludeLogoWatermark] = useState<boolean>(
    initial.includeLogoWatermark ?? false
  );
  const [customLogoUrl, setCustomLogoUrl] = useState<string | null>(
    initial.customLogoUrl || null
  );

  const [examModel, setExamModel] = useState<ExamModel>(initial.examModel);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(initial.shuffleQuestions);
  const [shuffleExercises, setShuffleExercises] = useState<boolean>(initial.shuffleExercises);

  const [docLang, setDocLang] = useState<DocLanguage>(initial.docLang);
  const [bilingualLayout, setBilingualLayout] = useState<BilingualLayout>(
    initial.bilingualLayout
  );
  const [exportFormat, setExportFormat] = useState<ExportFormat>(initial.exportFormat);

  const [activeModule, setActiveModule] = useState<ModuleType>(initial.activeModule);
  const [cycleFilter, setCycleFilter] = useState<CycleType>("ALL");
  const [selectedTrackCode, setSelectedTrackCode] = useState<string>(
    initial.selectedTrackCode
  );
  const [semester, setSemester] = useState<SemesterType>(initial.semester);
  const [dsKey, setDsKey] = useState<string>(initial.dsKey);
  const [selectedLessonIdx, setSelectedLessonIdx] = useState<number>(0);

  const [dmSubType, setDmSubType] = useState<DMSubType>(
    initial.dmSubType || "DEVOIR_MAISON"
  );
  const [dmNumber, setDmNumber] = useState<string>(initial.dmNumber || "N° 1");
  const [dmDueDate, setDmDueDate] = useState<string>(initial.dmDueDate || "2026-11-15");
  const [serieExerciseCount, setSerieExerciseCount] = useState<number>(
    initial.serieExerciseCount || 6
  );
  const [includeHints, setIncludeHints] = useState<boolean>(initial.includeHints ?? true);
  const [moroccanDMType, setMoroccanDMType] = useState<MoroccanDMType>("RECHERCHE_SYNTHESE");
  const [includeLessonMemo, setIncludeLessonMemo] = useState<boolean>(true);
  const [includeDMContract, setIncludeDMContract] = useState<boolean>(true);

  return {
    educationSystem,
    setEducationSystem,
    isMission,
    school,
    setSchool,
    prof,
    setProf,
    year,
    setYear,
    academy,
    setAcademy,
    direction,
    setDirection,
    headerStyle,
    setHeaderStyle,
    includeStudentBox,
    setIncludeStudentBox,
    includeGradeBox,
    setIncludeGradeBox,
    calculatorAllowed,
    setCalculatorAllowed,
    includeCompetencies,
    setIncludeCompetencies,
    includeTeacherLogo,
    setIncludeTeacherLogo,
    logoVariant,
    setLogoVariant,
    includeLogoWatermark,
    setIncludeLogoWatermark,
    customLogoUrl,
    setCustomLogoUrl,
    examModel,
    setExamModel,
    shuffleQuestions,
    setShuffleQuestions,
    shuffleExercises,
    setShuffleExercises,
    docLang,
    setDocLang,
    bilingualLayout,
    setBilingualLayout,
    exportFormat,
    setExportFormat,
    activeModule,
    setActiveModule,
    cycleFilter,
    setCycleFilter,
    selectedTrackCode,
    setSelectedTrackCode,
    semester,
    setSemester,
    dsKey,
    setDsKey,
    selectedLessonIdx,
    setSelectedLessonIdx,
    dmSubType,
    setDmSubType,
    dmNumber,
    setDmNumber,
    dmDueDate,
    setDmDueDate,
    serieExerciseCount,
    setSerieExerciseCount,
    includeHints,
    setIncludeHints,
    moroccanDMType,
    setMoroccanDMType,
    includeLessonMemo,
    setIncludeLessonMemo,
    includeDMContract,
    setIncludeDMContract,
  };
}
