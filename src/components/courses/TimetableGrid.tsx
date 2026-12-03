"use client";

import type { CourseItem, CourseSection } from "@/data/courses";

export interface VisibleScheduleBlock {
  course: CourseItem;
  section: CourseSection;
  day: "MON" | "TUE" | "WED" | "THU" | "FRI";
  startHour: number;
  endHour: number;
}

const DAYS: Array<"MON" | "TUE" | "WED" | "THU" | "FRI"> = [
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
];
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

const DAY_PREFIX_MAP: Record<string, VisibleScheduleBlock["day"]> = {
  MO: "MON",
  TU: "TUE",
  WE: "WED",
  TH: "THU",
  FR: "FRI",
};

export function parseSectionSchedule(schedule: string): {
  day: VisibleScheduleBlock["day"];
  startHour: number;
  endHour: number;
} | null {
  const match = schedule.match(/^([A-Z]{2})(\d{2}):\d{2}-(\d{2}):\d{2}$/);
  if (!match) return null;
  const day = DAY_PREFIX_MAP[match[1]];
  if (!day) return null;
  return {
    day,
    startHour: Number(match[2]),
    endHour: Number(match[3]),
  };
}

interface TimetableGridProps {
  blocks: VisibleScheduleBlock[];
  mode: "class" | "exam";
}

/**
 * Weekly timetable grid (Day/Time x 8..18) matching Figma TV - 11 (18:317),
 * with an alternate exam-schedule view when toggled.
 */
export function TimetableGrid({ blocks, mode }: TimetableGridProps) {
  if (mode === "exam") {
    return (
      <div className="w-full overflow-x-auto border border-[#c7c7c7] bg-white">
        <table className="w-full border-collapse text-left text-[20px]">
          <thead>
            <tr className="bg-[#f0f0f0] text-[#000000] font-bold">
              <th className="border-b border-r border-[#c7c7c7] px-3 py-2">
                รหัสวิชา
              </th>
              <th className="border-b border-r border-[#c7c7c7] px-3 py-2">
                ชื่อรายวิชา
              </th>
              <th className="border-b border-r border-[#c7c7c7] px-3 py-2">
                สอบกลางภาค
              </th>
              <th className="border-b border-[#c7c7c7] px-3 py-2">
                สอบปลายภาค
              </th>
            </tr>
          </thead>
          <tbody>
            {blocks.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-8 text-center text-[#4e5951]"
                >
                  ไม่มีรายวิชาที่แสดงในตาราง
                </td>
              </tr>
            ) : (
              blocks.map(({ course }) => (
                <tr key={course.code} className="border-b border-[#e5e5e5]">
                  <td className="border-r border-[#c7c7c7] px-3 py-2 font-bold">
                    {course.code}
                  </td>
                  <td className="border-r border-[#c7c7c7] px-3 py-2">
                    {course.shortTitle}
                  </td>
                  <td className="border-r border-[#c7c7c7] px-3 py-2 text-[#4e5951]">
                    {course.midtermExam}
                  </td>
                  <td className="px-3 py-2 text-[#ff2575]">
                    {course.finalExam}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="w-full overflow-x-auto border border-[#c7c7c7] bg-white">
      <table className="w-full min-w-[820px] table-fixed border-collapse text-center">
        <thead>
          <tr className="h-[46px] bg-[#f0f0f0] text-[20px] font-bold text-[#000000]">
            <th className="w-[84px] border-b border-r border-[#c7c7c7] font-bold">
              Day/Time
            </th>
            <th className="w-[56px] border-b border-r border-[#c7c7c7] bg-white" />
            {HOURS.map((hr) => (
              <th
                key={hr}
                className="border-b border-r last:border-r-0 border-[#c7c7c7] font-bold"
              >
                {hr}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {DAYS.map((day) => {
            const dayBlocks = blocks
              .filter((b) => b.day === day)
              .sort((a, b) => a.startHour - b.startHour);

            const cells: React.ReactNode[] = [];
            let hourIdx = 0;

            while (hourIdx < HOURS.length) {
              const hr = HOURS[hourIdx];
              const match = dayBlocks.find((b) => b.startHour === hr);

              if (match) {
                const span = Math.min(
                  Math.max(match.endHour - match.startHour, 1),
                  HOURS.length - hourIdx
                );
                cells.push(
                  <td
                    key={`${day}-${hr}`}
                    colSpan={span}
                    className="border-b border-r last:border-r-0 border-[#c7c7c7] p-0 align-middle"
                  >
                    <div className="h-[68px] w-full bg-[#000000] px-3 flex flex-col justify-center text-left text-white leading-tight">
                      <div className="text-[18px] font-bold truncate">
                        {match.course.code}&nbsp;&nbsp;{match.course.shortTitle}
                      </div>
                      <div className="text-[17px] font-normal text-white/95 truncate">
                        {match.section.building} {match.section.room}
                        &nbsp;&nbsp;&nbsp;&nbsp;SEC {match.section.section}
                      </div>
                    </div>
                  </td>
                );
                hourIdx += span;
              } else {
                cells.push(
                  <td
                    key={`${day}-${hr}`}
                    className="h-[68px] border-b border-r last:border-r-0 border-[#c7c7c7]"
                  />
                );
                hourIdx += 1;
              }
            }

            return (
              <tr key={day} className="h-[68px] last:[&>td]:border-b-0">
                <td className="border-b border-r border-[#c7c7c7] bg-[#f0f0f0] text-[20px] font-bold text-[#000000]">
                  {day}
                </td>
                <td className="border-b border-r border-[#c7c7c7]" />
                {cells}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
