export interface GradeCourseEntry {
  code: string;
  title: string;
  shortName: string;
  credits: number;
  grade: string;
}

export interface GradeSemesterRecord {
  id: string;
  label: string;
  semesterText: string;
  yearText: string;
  courses: GradeCourseEntry[];
}

export interface CreditTrackCourse {
  code: string;
  shortName: string;
  credits: number;
  term: string;
  grade: string;
}

export interface CreditTrackGroup {
  id: string;
  title: string;
  requiredCredits: number;
  defaultOpen: boolean;
  items: CreditTrackCourse[];
  availableElectives?: Array<{
    code: string;
    shortName: string;
    credits: number;
  }>;
}

export const GRADE_OPTIONS = [
  "-",
  "A",
  "B+",
  "B",
  "C+",
  "C",
  "D+",
  "D",
  "P",
  "F",
  "W",
];

const GRADE_POINT_MAP: Record<string, number> = {
  A: 4.0,
  "B+": 3.5,
  B: 3.0,
  "C+": 2.5,
  C: 2.0,
  "D+": 1.5,
  D: 1.0,
  F: 0.0,
};

export function isPassingGrade(grade: string): boolean {
  return grade !== "-" && grade !== "F" && grade !== "W" && grade !== "";
}

export const GRADE_SEMESTER_RECORDS: GradeSemesterRecord[] = [
  {
    id: "1/2567",
    label: "1/2567",
    semesterText: "ภาคการศึกษาต้น",
    yearText: "ปีการศึกษา 2567",
    courses: [
      { code: "2201111", title: "THE USE OF THE THAI LANGUAGE", shortName: "USE THAI LANG", credits: 3, grade: "A" },
      { code: "2202111", title: "ENGLISH I", shortName: "ENGLISH I", credits: 3, grade: "B+" },
      { code: "2204181", title: "EASTERN CIVILIZATION", shortName: "EAST CIV", credits: 3, grade: "A" },
      { code: "2206102", title: "RESEARCH AND REPORT WRITING", shortName: "RES & REPO", credits: 2, grade: "A" },
      { code: "2207143", title: "REASONING", shortName: "REASONNING", credits: 3, grade: "B+" },
      { code: "2208101", title: "INTRODUCTION TO DRAMATIC ARTS", shortName: "INTRO DRAMA", credits: 3, grade: "B" },
    ],
  },
  {
    id: "2/2567",
    label: "2/2567",
    semesterText: "ภาคการศึกษาปลาย",
    yearText: "ปีการศึกษา 2567",
    courses: [
      { code: "2201152", title: "THAI LITERATURE", shortName: "THAI LIT", credits: 3, grade: "B+" },
      { code: "2202112", title: "ENGLISH II", shortName: "ENGLISH II", credits: 3, grade: "B" },
      { code: "2202124", title: "INTRODUCTION TO TRANSLATION", shortName: "INTRO TRANSL", credits: 3, grade: "B+" },
      { code: "2204182", title: "WESTERN CIVILIZATION", shortName: "WEST CIV", credits: 3, grade: "A" },
      { code: "2207102", title: "GENERAL PHILOSOPHY", shortName: "GEN PHILOS", credits: 3, grade: "B" },
      { code: "2209161", title: "INTRODUCTION TO LANGUAGE", shortName: "INTRO LANG", credits: 3, grade: "A" },
    ],
  },
  {
    id: "1/2568",
    label: "1/2568",
    semesterText: "ภาคการศึกษาต้น",
    yearText: "ปีการศึกษา 2568",
    courses: [
      { code: "2200220", title: "THAI CIVILIZATION", shortName: "THAI CIV", credits: 3, grade: "A" },
      { code: "2210260", title: "INTRODUCTION TO LITERATURE", shortName: "INTRO LIT", credits: 3, grade: "B+" },
      { code: "2206212", title: "INFORMATION LANDSCAPES", shortName: "INFO LAND", credits: 3, grade: "A" },
      { code: "2206216", title: "INFORMATION USERS AND SERVICES", shortName: "INFO USER SERV", credits: 3, grade: "A" },
      { code: "2206289", title: "DATA COMMUNICATIONS AND NETWORKING IN INFORMATION WORK", shortName: "DATA COMM", credits: 3, grade: "B+" },
    ],
  },
  {
    id: "2/2568",
    label: "2/2568",
    semesterText: "ภาคการศึกษาปลาย",
    yearText: "ปีการศึกษา 2568",
    courses: [
      { code: "2205200", title: "MAN AND GEOGRAPHY", shortName: "MAN/GEOG", credits: 3, grade: "B+" },
      { code: "2206228", title: "INTRODUCTION TO DATA AND INFORMATION CURATION", shortName: "INTRO DIC", credits: 3, grade: "A" },
      { code: "2206261", title: "PRINCIPLES OF MANAGEMENT FOR THE HUMANITIES", shortName: "PRIN MGT HUMAN", credits: 3, grade: "B+" },
      { code: "2206290", title: "INTRODUCTION TO DIGITAL HUMANITIES", shortName: "INTRO DIGIT", credits: 3, grade: "A" },
      { code: "2206283", title: "INFORMATION RETRIEVAL SYSTEM", shortName: "INFO RETR SYST", credits: 3, grade: "B" },
    ],
  },
  {
    id: "1/2569",
    label: "1/2569",
    semesterText: "ภาคการศึกษาต้น",
    yearText: "ปีการศึกษา 2569",
    courses: [
      { code: "2206299", title: "BASIC CONCEPTS OF COMPUTING", shortName: "BASIC CON COMP", credits: 1, grade: "A" },
      { code: "2201327", title: "THAI PROFESSIONAL WRITING", shortName: "PRO WRIT", credits: 3, grade: "A" },
      { code: "2206333", title: "SYSTEM DESIGN FOR INFORMATION WORK", shortName: "SYS DES INFO", credits: 3, grade: "B+" },
      { code: "2206385", title: "DATABASE MANAGEMENT FOR THE HUMANITIES", shortName: "DATA MGT HUMAN", credits: 3, grade: "A" },
      { code: "2206313", title: "INFORMATION LITERACY INSTRUCTIONS", shortName: "INFO LIT INST", credits: 3, grade: "B+" },
    ],
  },
];

export function computeSemesterSummary(semesterId: string) {
  const index = GRADE_SEMESTER_RECORDS.findIndex((s) => s.id === semesterId);
  const current = GRADE_SEMESTER_RECORDS[index] ?? GRADE_SEMESTER_RECORDS[0];
  const cumulativeSemesters = GRADE_SEMESTER_RECORDS.slice(
    0,
    index >= 0 ? index + 1 : 1
  );

  const calcStats = (list: GradeCourseEntry[]) => {
    let ca = 0;
    let cg = 0;
    let gradedCredits = 0;
    let points = 0;
    for (const c of list) {
      ca += c.credits;
      if (isPassingGrade(c.grade)) {
        cg += c.credits;
      }
      if (c.grade in GRADE_POINT_MAP) {
        gradedCredits += c.credits;
        points += c.credits * GRADE_POINT_MAP[c.grade];
      }
    }
    const gpa = gradedCredits > 0 ? points / gradedCredits : 0;
    return { ca, cg, gpa, points };
  };

  const sem = calcStats(current.courses);
  const cum = calcStats(cumulativeSemesters.flatMap((s) => s.courses));

  return [
    { label: "CA", value: sem.ca.toFixed(1) },
    { label: "CG", value: sem.cg.toFixed(1) },
    { label: "GPA", value: sem.gpa.toFixed(2) },
    { label: "CAX", value: cum.ca.toFixed(1) },
    { label: "CGX", value: cum.cg.toFixed(1) },
    { label: "GPAX", value: cum.gpa.toFixed(2) },
    { label: "GPX", value: cum.points.toFixed(1) },
  ];
}

function buildGradeLookup() {
  const map = new Map<string, { term: string; grade: string }>();
  for (const sem of GRADE_SEMESTER_RECORDS) {
    for (const c of sem.courses) {
      map.set(c.code, { term: sem.id, grade: c.grade });
    }
  }
  return map;
}

const GRADE_LOOKUP = buildGradeLookup();

function fromReport(
  code: string,
  shortName: string,
  credits: number
): CreditTrackCourse {
  const found = GRADE_LOOKUP.get(code);
  return {
    code,
    shortName,
    credits,
    term: found?.term ?? "-",
    grade: found?.grade ?? "-",
  };
}

export const INITIAL_CREDIT_TRACK_GROUPS: CreditTrackGroup[] = [
  {
    id: "gen-ed-special",
    title: "ศึกษาทั่วไปกลุ่มพิเศษ (6 นก.)",
    requiredCredits: 6,
    defaultOpen: false,
    items: [
      fromReport("2201111", "USE THAI LANG", 3),
      fromReport("2207143", "REASONNING", 3),
    ],
  },
  {
    id: "arts-foundation",
    title: "วิชาพื้นฐานอักษรศาสตร์ (42 นก.)",
    requiredCredits: 42,
    defaultOpen: true,
    items: [
      fromReport("2200220", "THAI CIV", 3),
      fromReport("2201152", "THAI LIT", 3),
      fromReport("2201327", "PRO WRIT", 3),
      fromReport("2202111", "ENGLISH I", 3),
      fromReport("2202112", "ENGLISH II", 3),
      fromReport("2202124", "INTRO TRANSL", 3),
      fromReport("2204181", "EAST CIV", 3),
      fromReport("2204182", "WEST CIV", 3),
      fromReport("2205200", "MAN/GEOG", 3),
      fromReport("2206102", "RES & REPO", 2),
      fromReport("2206299", "BASIC CON COMP", 1),
      fromReport("2207102", "GEN PHILOS", 3),
      fromReport("2208101", "INTRO DRAMA", 3),
      fromReport("2209161", "INTRO LANG", 3),
      fromReport("2210260", "INTRO LIT", 3),
    ],
  },
  {
    id: "major-required",
    title: "วิชาบังคับเอก (18 นก.)",
    requiredCredits: 18,
    defaultOpen: true,
    items: [
      fromReport("2206212", "INFO LAND", 3),
      fromReport("2206216", "INFO USER SERV", 3),
      fromReport("2206228", "INTRO DIC", 3),
      fromReport("2206261", "PRIN MGT HUMAN", 3),
      fromReport("2206333", "SYS DES INFO", 3),
      fromReport("2206493", "CAP PROJ IS", 3),
    ],
  },
  {
    id: "major-specific",
    title: "วิชาข้อกำหนดเฉพาะ (12 นก.)",
    requiredCredits: 12,
    defaultOpen: false,
    items: [
      fromReport("2206289", "DATA COMM", 3),
      fromReport("2206290", "INTRO DIGIT", 3),
      fromReport("2206283", "INFO RETR SYST", 3),
    ],
    availableElectives: [
      { code: "2205317", shortName: "COMP PROG GEOG I", credits: 3 },
      { code: "2206214", shortName: "INFO SOCIETY", credits: 3 },
      { code: "2206249", shortName: "SYS THINK HUM", credits: 3 },
      { code: "2206283", shortName: "INFO RETR SYST", credits: 3 },
      { code: "2206289", shortName: "DATA COMM", credits: 3 },
      { code: "2206290", shortName: "INTRO DIGIT", credits: 3 },
      { code: "2206356", shortName: "LIB COL MGT ORG", credits: 3 },
      { code: "2206386", shortName: "USE IN DE INF WRK", credits: 3 },
      { code: "2206415", shortName: "MKT PR INFO ORG", credits: 3 },
      { code: "2206484", shortName: "INFO REPACKAGING", credits: 3 },
    ],
  },
  {
    id: "major-expert",
    title: "กลุ่มวิชาเชี่ยวชาญ (18 นก.)",
    requiredCredits: 18,
    defaultOpen: false,
    items: [
      fromReport("2206385", "DATA MGT HUMAN", 3),
      fromReport("2206313", "INFO LIT INST", 3),
    ],
    availableElectives: [
      { code: "2206285", shortName: "DIGIT INFO RES", credits: 3 },
      { code: "2206313", shortName: "INFO LIT INST", credits: 3 },
      { code: "2206315", shortName: "MOD PUB TRADE", credits: 3 },
      { code: "2206352", shortName: "EDRL PROF", credits: 3 },
      { code: "2206353", shortName: "EDRL DIS", credits: 3 },
      { code: "2206358", shortName: "BUSINESS INFO SOU", credits: 3 },
      { code: "2206366", shortName: "STAT HUMAN RES", credits: 3 },
      { code: "2206375", shortName: "ARCHIVES MGT", credits: 3 },
      { code: "2206376", shortName: "CUL HERI INFO MGT", credits: 3 },
      { code: "2206379", shortName: "OFFICE RECS MGT", credits: 3 },
      { code: "2206385", shortName: "DATA MGT HUMAN", credits: 3 },
      { code: "2206437", shortName: "KNOWLEDGE MGT ORG", credits: 3 },
      { code: "2206439", shortName: "RES DATA MGT", credits: 3 },
      { code: "2206442", shortName: "TOOLS DIGIT HUMAN", credits: 3 },
      { code: "2206489", shortName: "INDEP STUDY", credits: 3 },
    ],
  },
];
