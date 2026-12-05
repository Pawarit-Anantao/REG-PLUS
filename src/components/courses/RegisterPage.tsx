"use client";

import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CourseSidebar } from "@/components/courses/CourseSidebar";
import { useSchedule } from "@/components/courses/ScheduleProvider";
import { TopNavbar } from "@/components/courses/TopNavbar";
import { GradientButton } from "@/components/ui/GradientButton";
import { INITIAL_COURSES } from "@/data/courses";

interface RegisterRow {
  id: number;
  courseCode: string;
  shortTitle: string;
  section: string;
  mark: string;
  reserveSection: string;
  credits: string;
  cancelled: boolean;
}

function createEmptyRow(id: number): RegisterRow {
  return {
    id,
    courseCode: "",
    shortTitle: "",
    section: "",
    mark: "เท่านั้น",
    reserveSection: "",
    credits: "",
    cancelled: false,
  };
}

/**
 * Course registration page matching Figma TV - 14 (136:619).
 */
export function RegisterPage() {
  const router = useRouter();
  const { entries, getCourse, confirmRegistration } = useSchedule();

  const [rows, setRows] = useState<RegisterRow[]>(() => [
    createEmptyRow(1),
    createEmptyRow(2),
    createEmptyRow(3),
    createEmptyRow(4),
  ]);
  const [nextId, setNextId] = useState(5);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAutoFill = () => {
    const visibleEntries = entries.filter((entry) => !entry.hidden);
    const sourceEntries = visibleEntries.length > 0 ? visibleEntries : entries;

    const filled = sourceEntries
      .map((entry, idx) => {
        const course = getCourse(entry.courseCode);
        if (!course) return null;
        return {
          id: nextId + idx,
          courseCode: course.code,
          shortTitle: course.shortTitle,
          section: entry.section,
          mark: "เท่านั้น",
          reserveSection: "",
          credits: String(course.credits),
          cancelled: false,
        };
      })
      .filter((row): row is RegisterRow => row !== null);

    if (filled.length === 0) {
      setErrorMessage("ยังไม่มีรายวิชาในหน้าจัดตารางเรียน กรุณาเพิ่มรายวิชาก่อน");
      return;
    }

    setRows(filled);
    setNextId((prev) => prev + filled.length);
    setErrorMessage(null);
  };

  const handleAddRow = () => {
    setRows((prev) => [...prev, createEmptyRow(nextId)]);
    setNextId((prev) => prev + 1);
  };

  const handleClearAll = () => {
    setRows([createEmptyRow(nextId)]);
    setNextId((prev) => prev + 1);
    setErrorMessage(null);
  };

  const handleUpdateCode = (id: number, code: string) => {
    const trimmed = code.trim();
    const matched = INITIAL_COURSES.find((c) => c.code === trimmed);
    setRows((prev) =>
      prev.map((row) =>
        row.id === id
          ? {
              ...row,
              courseCode: code,
              shortTitle: matched ? matched.shortTitle : row.shortTitle,
              credits: matched ? String(matched.credits) : row.credits,
              section:
                matched && !row.section
                  ? (matched.sections[0]?.section ?? "1")
                  : row.section,
            }
          : row
      )
    );
  };

  const handleUpdateField = <K extends keyof RegisterRow>(
    id: number,
    key: K,
    value: RegisterRow[K]
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [key]: value } : row))
    );
  };

  const handleConfirm = () => {
    const activeRows = rows.filter(
      (row) => !row.cancelled && row.courseCode.trim() !== ""
    );
    if (activeRows.length === 0) {
      setErrorMessage("กรุณาระบุรหัสรายวิชาอย่างน้อย 1 รายวิชา");
      return;
    }

    confirmRegistration(
      activeRows.map((row) => ({
        courseCode: row.courseCode.trim(),
        shortTitle: row.shortTitle.trim() || "-",
        section: row.section.trim() || "1",
        mark: row.mark,
        reserveSection: row.reserveSection.trim(),
        credits: row.credits.trim(),
      }))
    );
    router.push("/courses/register/history");
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <TopNavbar />

      <div className="flex-1 flex flex-col lg:flex-row">
        <CourseSidebar />

        <main className="flex-1 min-w-0 px-6 lg:px-[40px] py-8 lg:pt-[48px]">
          <div className="w-full max-w-[1140px]">
            {/* Header Row */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-baseline gap-5">
                <h1 className="text-[32px] md:text-[36px] font-bold leading-tight text-[#000000]">
                  รายวิชาที่ต้องลงทะเบียนเรียน
                </h1>
                <div className="flex items-center gap-4 text-[22px] font-bold text-[#4e5951]">
                  <span>ภาคการศึกษาต้น</span>
                  <span>ปีการศึกษา 2569</span>
                </div>
              </div>

              <GradientButton
                onClick={handleAutoFill}
                className="px-6 h-[38px] !rounded-full [&::after]:!rounded-full !text-[22px]"
              >
                กรอกอัตโนมัติ
              </GradientButton>
            </div>

            {/* Registration Table */}
            <div className="mt-7 overflow-x-auto">
              <div className="min-w-[940px]">
                {/* Header */}
                <div className="grid grid-cols-[85px_150px_1fr_300px_115px_140px] bg-[#f0f0f0] border border-[#c7c7c7] text-[21px] font-bold text-[#000000]">
                  <div className="py-3 px-3 text-center border-r border-[#c7c7c7]">
                    ลำดับที่
                  </div>
                  <div className="py-3 px-3 text-center border-r border-[#c7c7c7]">
                    รหัสรายวิชา
                  </div>
                  <div className="py-3 px-3 text-center border-r border-[#c7c7c7]">
                    ชื่อย่อรายวิชา
                  </div>
                  <div className="py-3 px-3 text-center border-r border-[#c7c7c7]">
                    ตอนเรียน
                  </div>
                  <div className="py-3 px-3 text-center border-r border-[#c7c7c7]">
                    หน่วยกิต
                  </div>
                  <div className="py-3 px-3 text-center">ยกเลิกรายวิชา</div>
                </div>

                {/* Rows */}
                <div className="mt-4 space-y-4">
                  {rows.map((row, index) => (
                    <div
                      key={row.id}
                      className={`grid grid-cols-[85px_150px_1fr_300px_115px_140px] items-center text-[21px] font-bold text-[#000000] ${
                        row.cancelled ? "opacity-45" : ""
                      }`}
                    >
                      <div className="text-center">{index + 1}</div>

                      <div className="flex justify-center">
                        <input
                          type="text"
                          value={row.courseCode}
                          onChange={(e) =>
                            handleUpdateCode(row.id, e.target.value)
                          }
                          aria-label={`รหัสรายวิชาลำดับที่ ${index + 1}`}
                          placeholder="รหัสวิชา"
                          className="w-[128px] h-[38px] border border-[#c7c7c7] bg-white px-2 text-center text-[21px] font-bold text-[#000000] focus:outline-none focus:border-[#4e5951]"
                        />
                      </div>

                      <div className="px-4 truncate">
                        {row.shortTitle || "-"}
                      </div>

                      <div className="flex justify-center">
                        <div className="inline-flex">
                          <input
                            type="text"
                            value={row.section}
                            onChange={(e) =>
                              handleUpdateField(row.id, "section", e.target.value)
                            }
                            aria-label={`ตอนเรียนลำดับที่ ${index + 1}`}
                            className="w-[90px] h-[38px] border border-[#c7c7c7] bg-white px-2 text-center text-[21px] font-bold text-[#000000] focus:outline-none focus:border-[#4e5951]"
                          />
                          <div className="relative -ml-[1px]">
                            <select
                              value={row.mark}
                              onChange={(e) =>
                                handleUpdateField(row.id, "mark", e.target.value)
                              }
                              aria-label={`เงื่อนไขตอนเรียนลำดับที่ ${index + 1}`}
                              className="w-[100px] h-[38px] appearance-none border border-[#c7c7c7] bg-white pl-3 pr-7 text-[21px] font-bold text-[#000000] focus:outline-none cursor-pointer"
                            >
                              <option value="เท่านั้น">เท่านั้น</option>
                              <option value="สำรอง">สำรอง</option>
                              <option value="ทั้งหมด">ทั้งหมด</option>
                            </select>
                            <ChevronDown
                              size={17}
                              strokeWidth={2}
                              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#000000]"
                              aria-hidden="true"
                            />
                          </div>
                          <input
                            type="text"
                            value={row.reserveSection}
                            onChange={(e) =>
                              handleUpdateField(
                                row.id,
                                "reserveSection",
                                e.target.value
                              )
                            }
                            aria-label={`ตอนเรียนสำรองลำดับที่ ${index + 1}`}
                            className="-ml-[1px] w-[90px] h-[38px] border border-[#c7c7c7] bg-white px-2 text-center text-[21px] font-bold text-[#000000] focus:outline-none focus:border-[#4e5951]"
                          />
                        </div>
                      </div>

                      <div className="flex justify-center">
                        <input
                          type="text"
                          value={row.credits}
                          onChange={(e) =>
                            handleUpdateField(row.id, "credits", e.target.value)
                          }
                          aria-label={`หน่วยกิตลำดับที่ ${index + 1}`}
                          className="w-[90px] h-[38px] border border-[#c7c7c7] bg-white px-2 text-center text-[21px] font-bold text-[#000000] focus:outline-none focus:border-[#4e5951]"
                        />
                      </div>

                      <div className="flex justify-center">
                        <input
                          type="checkbox"
                          checked={row.cancelled}
                          onChange={(e) =>
                            handleUpdateField(
                              row.id,
                              "cancelled",
                              e.target.checked
                            )
                          }
                          aria-label={`ยกเลิกรายวิชาลำดับที่ ${index + 1}`}
                          className="size-[20px] rounded-[3px] border border-[#c7c7c7] accent-[#ff2575] cursor-pointer"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Add Course Row Button */}
            <div className="mt-9 flex justify-center">
              <button
                type="button"
                onClick={handleAddRow}
                className="inline-flex items-center gap-2.5 text-[22px] font-bold text-[#000000] cursor-pointer hover:opacity-80 transition-opacity"
              >
                <span>เพิ่มวิชา</span>
                <span className="reg-gradient-btn w-[31px] h-[31px] !rounded-full [&::after]:!rounded-full flex items-center justify-center">
                  <span className="relative z-10 flex items-center justify-center">
                    <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                </span>
              </button>
            </div>

            {errorMessage && (
              <p
                role="alert"
                className="mt-4 text-center text-[21px] font-bold text-[#ff2575]"
              >
                {errorMessage}
              </p>
            )}

            {/* Bottom Actions */}
            <div className="mt-10 flex flex-wrap items-center justify-end gap-8">
              <GradientButton
                onClick={handleConfirm}
                className="w-[140px] h-[40px] !rounded-[8px] [&::after]:!rounded-[6.7px] !text-[22px]"
              >
                ยืนยัน
              </GradientButton>

              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex items-center gap-2 text-[21px] font-bold text-[#ff2575] underline cursor-pointer hover:opacity-80 transition-opacity"
              >
                <Trash2 size={19} strokeWidth={2} aria-hidden="true" />
                <span>ยกเลิกการเพิ่มทุกรายวิชา</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
