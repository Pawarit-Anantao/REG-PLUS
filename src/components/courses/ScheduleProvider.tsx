"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { INITIAL_COURSES, type CourseItem } from "@/data/courses";

export interface ScheduledCourseEntry {
  courseCode: string;
  section: string;
  hidden: boolean;
}

export interface RegisteredCourseRecord {
  courseCode: string;
  shortTitle: string;
  section: string;
  mark: string;
  reserveSection: string;
  credits: string;
  timestamp: string;
}

interface ScheduleContextValue {
  entries: ScheduledCourseEntry[];
  registeredCourses: RegisteredCourseRecord[];
  toggleCourse: (code: string) => void;
  removeCourse: (code: string) => void;
  toggleHidden: (code: string) => void;
  changeSection: (code: string, section: string) => void;
  importFromGetReg: () => void;
  confirmRegistration: (records: Omit<RegisteredCourseRecord, "timestamp">[]) => void;
  hasCourse: (code: string) => boolean;
  getCourse: (code: string) => CourseItem | undefined;
}

const DEFAULT_ENTRIES: ScheduledCourseEntry[] = [
  { courseCode: "2206289", section: "1", hidden: false },
  { courseCode: "2209310", section: "1", hidden: false },
  { courseCode: "2110215", section: "1", hidden: false },
  { courseCode: "2301107", section: "1", hidden: false },
];

const DEFAULT_REGISTERED_COURSES: RegisteredCourseRecord[] = [
  {
    courseCode: "2206289",
    shortTitle: "DATA COMM NETWORK",
    section: "1",
    mark: "เท่านั้น",
    reserveSection: "",
    credits: "",
    timestamp: "5/12/26, 23:27:08",
  },
  {
    courseCode: "2206290",
    shortTitle: "INTRO DIGIT HUMAN",
    section: "3",
    mark: "เท่านั้น",
    reserveSection: "",
    credits: "",
    timestamp: "5/13/26, 9:15 AM",
  },
  {
    courseCode: "2206333",
    shortTitle: "SYS DES INFO",
    section: "2",
    mark: "เท่านั้น",
    reserveSection: "",
    credits: "",
    timestamp: "5/14/26, 11:30 AM",
  },
  {
    courseCode: "2206385",
    shortTitle: "DATA MGT HUMAN",
    section: "1",
    mark: "เท่านั้น",
    reserveSection: "",
    credits: "",
    timestamp: "5/15/26, 1:45 PM",
  },
  {
    courseCode: "2209372",
    shortTitle: "INTRO COMPU LING",
    section: "4",
    mark: "เท่านั้น",
    reserveSection: "",
    credits: "",
    timestamp: "5/16/26, 8:00 AM",
  },
  {
    courseCode: "2209384",
    shortTitle: "NLU",
    section: "3",
    mark: "เท่านั้น",
    reserveSection: "",
    credits: "",
    timestamp: "5/17/26, 4:20 PM",
  },
];

function formatRegistrationTimestamp(date: Date): string {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const year = String(date.getFullYear()).slice(-2);
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${day}/${month}/${year}, ${hh}:${mm}:${ss}`;
}

const ScheduleContext = createContext<ScheduleContextValue | null>(null);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] =
    useState<ScheduledCourseEntry[]>(DEFAULT_ENTRIES);
  const [registeredCourses, setRegisteredCourses] = useState<
    RegisteredCourseRecord[]
  >(DEFAULT_REGISTERED_COURSES);

  const value = useMemo<ScheduleContextValue>(
    () => ({
      entries,
      registeredCourses,
      toggleCourse: (code: string) => {
        setEntries((prev) =>
          prev.some((e) => e.courseCode === code)
            ? prev.filter((e) => e.courseCode !== code)
            : [...prev, { courseCode: code, section: "1", hidden: false }]
        );
      },
      removeCourse: (code: string) => {
        setEntries((prev) => prev.filter((e) => e.courseCode !== code));
      },
      toggleHidden: (code: string) => {
        setEntries((prev) =>
          prev.map((e) =>
            e.courseCode === code ? { ...e, hidden: !e.hidden } : e
          )
        );
      },
      changeSection: (code: string, section: string) => {
        setEntries((prev) =>
          prev.map((e) => (e.courseCode === code ? { ...e, section } : e))
        );
      },
      importFromGetReg: () => {
        setEntries(DEFAULT_ENTRIES);
      },
      confirmRegistration: (records) => {
        const timestamp = formatRegistrationTimestamp(new Date());
        setRegisteredCourses(
          records.map((rec) => ({
            ...rec,
            timestamp,
          }))
        );
      },
      hasCourse: (code: string) => entries.some((e) => e.courseCode === code),
      getCourse: (code: string) =>
        INITIAL_COURSES.find((c) => c.code === code),
    }),
    [entries, registeredCourses]
  );

  return (
    <ScheduleContext.Provider value={value}>
      {children}
    </ScheduleContext.Provider>
  );
}

export function useSchedule() {
  const ctx = useContext(ScheduleContext);
  if (!ctx) {
    throw new Error("useSchedule must be used within ScheduleProvider");
  }
  return ctx;
}
