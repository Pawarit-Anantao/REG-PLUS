"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CourseCard } from "@/components/courses/CourseCard";
import { CourseSidebar } from "@/components/courses/CourseSidebar";
import { FacultyFilterPanel } from "@/components/courses/FacultyFilterPanel";
import { useSchedule } from "@/components/courses/ScheduleProvider";
import { TopNavbar } from "@/components/courses/TopNavbar";
import { INITIAL_COURSES } from "@/data/courses";

const EXAM_DATES = ["ทั้งหมด", "27/พ.ย./69", "28/พ.ย./69"];
const SEMESTERS = ["2568/1", "2568/2", "2569/1"];

/**
 * Interactive Course Search & Exam/Class Timetable Inquiry page (Figma TV - 7).
 */
export function CoursesPage() {
  const [semester, setSemester] = useState("2568/1");
  const [searchQuery, setSearchQuery] = useState("");
  const [examDate, setExamDate] = useState("ทั้งหมด");
  const [examTimeStart, setExamTimeStart] = useState("");
  const [examTimeEnd, setExamTimeEnd] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(
    null
  );
  const { entries, toggleCourse, hasCourse } = useSchedule();

  const handleResetFilters = () => {
    setSearchQuery("");
    setExamDate("ทั้งหมด");
    setExamTimeStart("");
    setExamTimeEnd("");
    setSelectedFaculty(null);
    setSelectedDepartment(null);
  };

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INITIAL_COURSES.filter((course) => {
      if (selectedFaculty && course.faculty !== selectedFaculty) {
        return false;
      }
      if (
        selectedDepartment &&
        course.department !== selectedDepartment &&
        !course.departments?.includes(selectedDepartment)
      ) {
        return false;
      }
      if (examDate !== "ทั้งหมด" && course.examDate !== examDate) {
        return false;
      }
      if (!q) return true;
      return (
        course.code.toLowerCase().includes(q) ||
        course.shortTitle.toLowerCase().includes(q) ||
        course.fullTitle.toLowerCase().includes(q) ||
        course.thaiTitle.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedFaculty, selectedDepartment, examDate]);

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <TopNavbar />

      <div className="flex-1 flex flex-col lg:flex-row">
        <CourseSidebar />

        <main className="flex-1 px-6 lg:px-[40px] py-8 lg:pt-[48px]">
          <div className="max-w-[1140px] flex flex-col xl:flex-row gap-8 xl:gap-14">
            <div className="flex-1 min-w-0 max-w-[812px]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-[32px] md:text-[36px] font-bold leading-tight text-[#000000]">
                  สอบถามตารางสอนตารางสอบ
                </h1>

                <div className="flex items-center gap-[10px]">
                  <select
                    aria-label="เลือกภาคการศึกษา"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="h-[37px] rounded-[4px] border border-[#c7c7c7] bg-white px-2 text-[21px] text-[#4e5951] focus:outline-none cursor-pointer"
                  >
                    {SEMESTERS.map((sem) => (
                      <option key={sem} value={sem}>
                        {sem}
                      </option>
                    ))}
                  </select>

                  <div className="relative">
                    <Link
                      href="/courses/schedule"
                      className="reg-gradient-btn px-3 h-[35px] !rounded-[4px] [&::after]:!rounded-[2.7px] !text-[21px] flex items-center justify-center cursor-pointer"
                    >
                      <span className="relative z-10">จัดตารางเรียน</span>
                    </Link>
                    <span
                      aria-label={`จำนวนวิชาในตาราง ${entries.length}`}
                      className="absolute -top-2 -right-2 w-[21px] h-[21px] rounded-full bg-[#ff2575] text-white text-[15px] font-bold flex items-center justify-center leading-none"
                    >
                      {entries.length}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative mt-[22px]">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ค้นหารหัสวิชา หรือชื่อรายวิชา..."
                  aria-label="ค้นหารายวิชา"
                  className="w-full h-[38px] rounded-[4px] border border-[#c7c7c7] bg-white pl-3 pr-10 text-[21px] text-[#000000] placeholder:text-[#919191] focus:outline-none focus:border-[#8e8e8e]"
                />
                <Search
                  size={20}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-black/35"
                />
              </div>

              <div className="mt-[12px] flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[21px] text-[#4e5951]">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  <div className="flex items-center gap-2">
                    <label htmlFor="exam-date">วันสอบ</label>
                    <select
                      id="exam-date"
                      value={examDate}
                      onChange={(e) => setExamDate(e.target.value)}
                      className="bg-transparent text-[#4e5951] focus:outline-none cursor-pointer"
                    >
                      {EXAM_DATES.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <span>เวลาสอบ</span>
                    <input
                      type="text"
                      aria-label="เวลาเริ่มสอบ"
                      placeholder="08:30"
                      value={examTimeStart}
                      onChange={(e) => setExamTimeStart(e.target.value)}
                      className="w-[76px] h-[29px] rounded-[4px] border border-[#c7c7c7] bg-white px-2 text-center text-[19px] text-[#0f1020] focus:outline-none"
                    />
                    <span>-</span>
                    <input
                      type="text"
                      aria-label="เวลาสิ้นสุดสอบ"
                      placeholder="11:30"
                      value={examTimeEnd}
                      onChange={(e) => setExamTimeEnd(e.target.value)}
                      className="w-[76px] h-[29px] rounded-[4px] border border-[#c7c7c7] bg-white px-2 text-center text-[19px] text-[#0f1020] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-[20px] font-normal text-[#ff2575] underline underline-offset-2 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  ล้าง
                </button>
              </div>

              <div className="mt-[22px] space-y-4">
                {filteredCourses.length === 0 ? (
                  <p className="py-8 text-center text-[22px] text-[#4e5951]">
                    ไม่พบรายวิชาที่ตรงกับเงื่อนไขการค้นหา
                  </p>
                ) : (
                  filteredCourses.map((course) => (
                    <CourseCard
                      key={course.code}
                      course={course}
                      isAdded={hasCourse(course.code)}
                      onToggleAdd={toggleCourse}
                    />
                  ))
                )}
              </div>
            </div>

            <FacultyFilterPanel
              selectedFaculty={selectedFaculty}
              selectedDepartment={selectedDepartment}
              onSelectFaculty={setSelectedFaculty}
              onSelectDepartment={setSelectedDepartment}
            />
          </div>
        </main>
      </div>
    </div>
  );
}
