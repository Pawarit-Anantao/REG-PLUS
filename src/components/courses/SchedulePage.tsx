"use client";

import { ArrowUpDown, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { CourseSidebar } from "@/components/courses/CourseSidebar";
import { ScheduledCourseCard } from "@/components/courses/ScheduledCourseCard";
import { useSchedule } from "@/components/courses/ScheduleProvider";
import {
  parseSectionSchedule,
  TimetableGrid,
  type VisibleScheduleBlock,
} from "@/components/courses/TimetableGrid";
import { TopNavbar } from "@/components/courses/TopNavbar";
import { GradientButton } from "@/components/ui/GradientButton";

/**
 * Interactive Timetable Planner page matching Figma TV - 11 (18:317) and TV - 12 (28:72).
 */
export function SchedulePage() {
  const {
    entries,
    getCourse,
    toggleHidden,
    changeSection,
    removeCourse,
    importFromGetReg,
  } = useSchedule();
  const [gridMode, setGridMode] = useState<"class" | "exam">("class");
  const [registeredNotice, setRegisteredNotice] = useState(false);

  const resolvedEntries = useMemo(() => {
    return entries
      .map((entry) => {
        const course = getCourse(entry.courseCode);
        if (!course) return null;
        const activeSection =
          course.sections.find((s) => s.section === entry.section) ??
          course.sections[0];
        const parsed = parseSectionSchedule(activeSection.schedule);
        return { entry, course, activeSection, parsed };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [entries, getCourse]);

  const visibleBlocks = useMemo<VisibleScheduleBlock[]>(() => {
    return resolvedEntries
      .filter((item) => !item.entry.hidden && item.parsed !== null)
      .map((item) => ({
        course: item.course,
        section: item.activeSection,
        day: item.parsed!.day,
        startHour: item.parsed!.startHour,
        endHour: item.parsed!.endHour,
      }));
  }, [resolvedEntries]);

  const totalCredits = useMemo(() => {
    return resolvedEntries
      .filter((item) => !item.entry.hidden)
      .reduce((sum, item) => sum + item.course.credits, 0);
  }, [resolvedEntries]);

  const getConflictTitles = (
    code: string,
    parsed: ReturnType<typeof parseSectionSchedule>
  ) => {
    if (!parsed) return [];
    return resolvedEntries
      .filter((other) => {
        if (other.course.code === code || other.entry.hidden || !other.parsed) {
          return false;
        }
        return (
          other.parsed.day === parsed.day &&
          parsed.startHour < other.parsed.endHour &&
          other.parsed.startHour < parsed.endHour
        );
      })
      .map((other) => other.course.shortTitle);
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <TopNavbar />

      <div className="flex-1 flex flex-col lg:flex-row">
        <CourseSidebar />

        <main className="flex-1 min-w-0 px-6 lg:px-[48px] py-8 lg:pt-[48px]">
          <div className="w-full max-w-[1060px]">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-[32px] md:text-[36px] font-bold leading-tight text-[#000000]">
                จัดตารางเรียน
              </h1>

              <GradientButton
                onClick={() => setRegisteredNotice(true)}
                className="px-6 h-[35px] !rounded-full [&::after]:!rounded-full !text-[21px]"
              >
                ลงทะเบียนตามนี้
              </GradientButton>
            </div>

            {registeredNotice && (
              <div
                role="status"
                className="mt-4 rounded-[8px] border border-[#ff2575]/40 bg-[#fff5f8] px-4 py-2.5 flex items-center justify-between text-[20px] text-[#0f1020]"
              >
                <span>
                  บันทึกแผนลงทะเบียนจำนวน {totalCredits} หน่วยกิตเรียบร้อยแล้ว
                </span>
                <button
                  type="button"
                  onClick={() => setRegisteredNotice(false)}
                  className="text-[#ff2575] underline cursor-pointer"
                >
                  ปิด
                </button>
              </div>
            )}

            {/* Timetable Grid */}
            <div className="mt-5">
              <TimetableGrid blocks={visibleBlocks} mode={gridMode} />
            </div>

            {/* Bottom Toolbar */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={importFromGetReg}
                  className="inline-flex items-center gap-2 rounded-full border border-[#4e5951] bg-white pl-4 pr-1.5 h-[36px] text-[20px] text-[#000000] cursor-pointer hover:border-[#000000] transition-colors"
                >
                  <span>นำเข้าจาก GET REG</span>
                  <span className="w-[24px] h-[24px] rounded-full bg-[#0f1020] text-white flex items-center justify-center">
                    <Plus size={15} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setGridMode((prev) => (prev === "class" ? "exam" : "class"))
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#0f1020] px-4 h-[36px] text-[20px] text-white cursor-pointer hover:opacity-85 transition-opacity"
                >
                  <span>
                    {gridMode === "class" ? "ตารางสอบ" : "ตารางเรียน"}
                  </span>
                  <ArrowUpDown size={15} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              <p className="text-[21px] font-normal text-[#000000]">
                หน่วยกิตทั้งหมด {totalCredits} หน่วยกิต
              </p>
            </div>

            {/* Scheduled Course Cards */}
            <div className="mt-8 space-y-4">
              {resolvedEntries.length === 0 ? (
                <p className="py-8 text-center text-[22px] text-[#4e5951]">
                  ยังไม่มีรายวิชาในตารางเรียน กด &quot;นำเข้าจาก GET REG&quot;
                  หรือเพิ่มรายวิชาจากหน้าค้นหารายวิชา
                </p>
              ) : (
                resolvedEntries.map(({ entry, course, activeSection, parsed }) => (
                  <ScheduledCourseCard
                    key={course.code}
                    course={course}
                    activeSection={activeSection}
                    hidden={entry.hidden}
                    conflictTitles={getConflictTitles(course.code, parsed)}
                    onToggleHidden={() => toggleHidden(course.code)}
                    onChangeSection={(sec) => changeSection(course.code, sec)}
                    onRemove={() => removeCourse(course.code)}
                  />
                ))
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
