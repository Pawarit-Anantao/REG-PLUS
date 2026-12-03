"use client";

import { Eye, EyeOff, Trash2 } from "lucide-react";
import type { CourseItem, CourseSection } from "@/data/courses";

interface ScheduledCourseCardProps {
  course: CourseItem;
  activeSection: CourseSection;
  hidden: boolean;
  conflictTitles: string[];
  onToggleHidden: () => void;
  onChangeSection: (section: string) => void;
  onRemove: () => void;
}

/**
 * Scheduled course card matching Figma TV - 12 (28:72):
 * supports visible (gray border), hidden (muted), and conflict (red border) states.
 */
export function ScheduledCourseCard({
  course,
  activeSection,
  hidden,
  conflictTitles,
  onToggleHidden,
  onChangeSection,
  onRemove,
}: ScheduledCourseCardProps) {
  const hasConflict = !hidden && conflictTitles.length > 0;

  return (
    <article
      className={`w-full rounded-[12px] bg-white px-[26px] py-[18px] transition-colors ${
        hasConflict
          ? "border-2 border-[#ef4444]"
          : "border border-[#4e5951]"
      }`}
    >
      {/* Top Row: Code, Title, Section Select, Credits Pill, Hide/Show Button */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className={hidden ? "opacity-45" : undefined}>
          <div className="flex flex-wrap items-center gap-x-[15px] gap-y-1">
            <span className="text-[26px] font-bold leading-[32px] text-[#000000]">
              {course.code}
            </span>
            <span className="text-[26px] font-bold leading-[32px] text-[#000000]">
              {course.shortTitle}
            </span>
            <select
              aria-label={`เลือกตอนเรียน ${course.code}`}
              value={activeSection.section}
              onChange={(e) => onChangeSection(e.target.value)}
              className="bg-transparent text-[20px] font-normal text-[#000000] focus:outline-none cursor-pointer"
            >
              {course.sections.map((sec) => (
                <option key={sec.section} value={sec.section}>
                  SEC {sec.section}
                </option>
              ))}
            </select>
          </div>
          <p className="text-[20px] font-normal leading-[26px] text-[#4e5951]">
            {course.thaiTitle}
          </p>
        </div>

        <div className="flex items-center gap-[12px]">
          <span
            className={`inline-flex items-center justify-center rounded-full border border-[#ff2575] bg-white px-3 h-[26px] text-[18px] font-normal text-[#ff2575] ${
              hidden ? "opacity-45" : ""
            }`}
          >
            {course.credits} หน่วยกิต
          </span>

          <button
            type="button"
            onClick={onToggleHidden}
            className="inline-flex items-center gap-2 rounded-full bg-[#0f1020] px-4 h-[32px] text-[18px] font-normal text-white cursor-pointer hover:opacity-85 transition-opacity"
          >
            <span>{hidden ? "แสดงในตาราง" : "ซ่อนจากตาราง"}</span>
            {hidden ? (
              <EyeOff size={17} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Eye size={17} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom Row: Schedule Metadata, Conflict Warning, Delete Button */}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div
          className={`flex flex-wrap gap-x-7 gap-y-1 text-[19px] ${
            hidden ? "opacity-45" : ""
          }`}
        >
          <div>
            <p className="text-[#4e5951]">วัน-เวลาเรียน</p>
            <p className="text-[#000000] font-normal">
              {activeSection.schedule}
            </p>
          </div>
          <div>
            <p className="text-[#4e5951]">อาคาร</p>
            <p className="text-[#000000] font-normal">
              {activeSection.building} {activeSection.room}
            </p>
          </div>
          <div>
            <p className="text-[#4e5951]">วิธีสอน</p>
            <p className="text-[#000000] font-normal">{activeSection.method}</p>
          </div>
          <div>
            <p className="text-[#4e5951]">จำนวนนิสิต</p>
            <p className="text-[#000000] font-normal">
              {activeSection.enrolled}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 ml-auto">
          {hasConflict && (
            <p className="text-[19px] font-normal text-[#ef4444]">
              เวลาเรียนชนกับ {conflictTitles.join(", ")}
            </p>
          )}
          <button
            type="button"
            onClick={onRemove}
            aria-label={`ลบรายวิชา ${course.code}`}
            className="p-1 text-[#4e5951] hover:text-[#ef4444] cursor-pointer transition-colors"
          >
            <Trash2 size={20} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
