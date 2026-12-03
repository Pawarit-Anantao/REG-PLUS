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

interface ScheduleContextValue {
  entries: ScheduledCourseEntry[];
  toggleCourse: (code: string) => void;
  removeCourse: (code: string) => void;
  toggleHidden: (code: string) => void;
  changeSection: (code: string, section: string) => void;
  importFromGetReg: () => void;
  hasCourse: (code: string) => boolean;
  getCourse: (code: string) => CourseItem | undefined;
}

const DEFAULT_ENTRIES: ScheduledCourseEntry[] = [
  { courseCode: "2206289", section: "1", hidden: false },
  { courseCode: "2209310", section: "1", hidden: false },
  { courseCode: "2110215", section: "1", hidden: false },
  { courseCode: "2301107", section: "1", hidden: false },
];

const ScheduleContext = createContext<ScheduleContextValue | null>(null);

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [entries, setEntries] =
    useState<ScheduledCourseEntry[]>(DEFAULT_ENTRIES);

  const value = useMemo<ScheduleContextValue>(
    () => ({
      entries,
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
      hasCourse: (code: string) => entries.some((e) => e.courseCode === code),
      getCourse: (code: string) =>
        INITIAL_COURSES.find((c) => c.code === code),
    }),
    [entries]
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
