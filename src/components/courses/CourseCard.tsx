"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import type { CourseItem } from "@/data/courses";

interface CourseCardProps {
  course: CourseItem;
  isAdded: boolean;
  onToggleAdd: (code: string) => void;
}

/**
 * Course card matching Figma Component 1 (36:372):
 * - Default: gray #4e5951 border, summary info, and '+' button.
 * - Clicked/Expanded: static gradient border (no animation) + dropdown panel
 *   showing full course details, exam dates, and section table.
 */
export function CourseCard({ course, isAdded, onToggleAdd }: CourseCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-full">
      {/* Upper Card (Rectangle 18) */}
      <article
        onClick={() => setExpanded((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setExpanded((prev) => !prev);
          }
        }}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        className={`relative z-10 w-full px-[26px] py-[18px] cursor-pointer select-none ${
          expanded ? "reg-course-card-active" : "reg-course-card"
        }`}
      >
        {/* Top Row: Code + Short Title + Credits Pill */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-[15px]">
              <span className="text-[26px] font-bold leading-[32px] text-[#000000]">
                {course.code}
              </span>
              <span className="text-[26px] font-bold leading-[32px] text-[#000000]">
                {course.shortTitle}
              </span>
            </div>
            <p className="text-[20px] font-normal leading-[26px] text-[#4e5951]">
              {course.thaiTitle}
            </p>
          </div>

          <span className="shrink-0 inline-flex items-center justify-center rounded-full border border-[#ff2575] bg-white px-3 h-[26px] text-[18px] font-normal text-[#ff2575]">
            {course.credits} หน่วยกิต
          </span>
        </div>

        {/* Bottom Row: Day Badge + Condition + Add Button */}
        <div className="mt-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-[14px]">
            <span className="inline-flex items-center justify-center w-[52px] h-[21px] rounded-full bg-[#ffd7d7] text-[16px] font-bold text-[#ff2575]">
              {course.dayBadge}
            </span>
            <span className="text-[19px] font-normal text-[#4e5951]">
              เงื่อนไขรายวิชา : {course.condition}
            </span>
          </div>

          <div
            className="flex items-center gap-[10px]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[19px] font-normal text-[#000000]">
              {isAdded ? "เพิ่มในตารางแล้ว" : "เพิ่มลงตารางเรียน"}
            </span>
            <button
              type="button"
              onClick={() => onToggleAdd(course.code)}
              aria-label={
                isAdded ? "นำออกจากตารางเรียน" : "เพิ่มลงตารางเรียน"
              }
              className="reg-gradient-btn w-[31px] h-[31px] !rounded-full [&::after]:!rounded-full flex items-center justify-center cursor-pointer"
            >
              <span className="relative z-10 flex items-center justify-center">
                {isAdded ? (
                  <Check size={18} strokeWidth={2.5} aria-hidden="true" />
                ) : (
                  <Plus size={18} strokeWidth={2.5} aria-hidden="true" />
                )}
              </span>
            </button>
          </div>
        </div>
      </article>

      {/* Dropdown Details Box (Rectangle 20) */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
          expanded
            ? "grid-rows-[1fr] opacity-100 mt-1"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="rounded-[12px] border border-[#c7c7c7] bg-white px-[26px] py-[18px] space-y-2.5">
            <p className="text-[22px] font-bold leading-[28px] text-[#000000]">
              {course.fullTitle}
            </p>
            <div className="flex flex-wrap gap-x-6 text-[19px] text-[#4e5951]">
              <span>
                {course.faculty} ( {course.department} )
              </span>
              <span>ปีการศึกษา {course.semester}</span>
            </div>
            <div className="flex flex-wrap gap-x-4 pt-1 text-[19px]">
              <span className="text-[#ff2575] font-normal">
                {course.creditDetail}
              </span>
              <span className="text-[#000000]">
                วันสอบกลางภาค :{" "}
                <span className="text-[#ff2575]">{course.midtermExam}</span>
              </span>
              <span className="text-[#000000]">
                วันสอบปลายภาค :{" "}
                <span className="text-[#ff2575]">{course.finalExam}</span>
              </span>
            </div>

            <div className="overflow-x-auto pt-2">
              <table className="w-full text-center border-collapse text-[18px]">
                <thead>
                  <tr className="bg-[#ebebeb] text-[#000000] font-bold">
                    <th className="px-2 py-1">ตอนเรียน</th>
                    <th className="px-2 py-1">วิธีสอน</th>
                    <th className="px-2 py-1">วัน-เวลาเรียน</th>
                    <th className="px-2 py-1">อาคาร</th>
                    <th className="px-2 py-1">ห้อง</th>
                    <th className="px-2 py-1">ผู้สอน</th>
                    <th className="px-2 py-1">หมายเหตุ</th>
                    <th className="px-2 py-1">จำนวนนิสิต</th>
                  </tr>
                </thead>
                <tbody>
                  {course.sections.map((sec, idx) => (
                    <tr
                      key={`${sec.section}-${idx}`}
                      className="text-[#000000] border-b border-[#f5f5f5] last:border-b-0"
                    >
                      <td className="px-2 py-1.5">{sec.section}</td>
                      <td className="px-2 py-1.5">{sec.method}</td>
                      <td className="px-2 py-1.5">{sec.schedule}</td>
                      <td className="px-2 py-1.5">{sec.building}</td>
                      <td className="px-2 py-1.5">{sec.room}</td>
                      <td className="px-2 py-1.5">{sec.instructor}</td>
                      <td className="px-2 py-1.5">{sec.note}</td>
                      <td className="px-2 py-1.5">{sec.enrolled}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
