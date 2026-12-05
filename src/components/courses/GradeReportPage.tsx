"use client";

import { ChevronDown, ChevronRight, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { CourseSidebar } from "@/components/courses/CourseSidebar";
import { TopNavbar } from "@/components/courses/TopNavbar";
import {
  computeSemesterSummary,
  GRADE_OPTIONS,
  GRADE_SEMESTER_RECORDS,
  INITIAL_CREDIT_TRACK_GROUPS,
  isPassingGrade,
  type CreditTrackGroup,
} from "@/data/creditTracker";

/**
 * Unofficial Student Grade Report & Credit Tracker page matching Figma TV - 15 (145:350).
 */
export function GradeReportPage() {
  const [groups, setGroups] = useState<CreditTrackGroup[]>(
    INITIAL_CREDIT_TRACK_GROUPS
  );
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      INITIAL_CREDIT_TRACK_GROUPS.map((g) => [g.id, g.defaultOpen])
    )
  );
  const [editingGroupId, setEditingGroupId] = useState<string | null>(null);
  const [selectedElective, setSelectedElective] = useState<
    Record<string, string>
  >({});

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleGradeChange = (groupId: string, code: string, grade: string) => {
    setGroups((prev) =>
      prev.map((group) =>
        group.id === groupId
          ? {
              ...group,
              items: group.items.map((item) =>
                item.code === code
                  ? {
                      ...item,
                      grade,
                      term:
                        grade !== "-" && item.term === "-"
                          ? "1/2569"
                          : item.term,
                    }
                  : item
              ),
            }
          : group
      )
    );
  };

  const handleAddElective = (groupId: string) => {
    const group = groups.find((g) => g.id === groupId);
    if (!group?.availableElectives?.length) return;
    const candidateCode =
      selectedElective[groupId] ?? group.availableElectives[0].code;
    const spec = group.availableElectives.find((e) => e.code === candidateCode);
    if (!spec || group.items.some((i) => i.code === spec.code)) return;

    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? {
              ...g,
              items: [
                ...g.items,
                {
                  code: spec.code,
                  shortName: spec.shortName,
                  credits: spec.credits,
                  term: "1/2569",
                  grade: "A",
                },
              ],
            }
          : g
      )
    );
  };

  const handleRemoveElective = (groupId: string, code: string) => {
    setGroups((prev) =>
      prev.map((g) =>
        g.id === groupId
          ? { ...g, items: g.items.filter((i) => i.code !== code) }
          : g
      )
    );
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <TopNavbar />

      <div className="flex-1 flex flex-col lg:flex-row">
        <CourseSidebar />

        <main className="flex-1 min-w-0 px-6 lg:px-[40px] py-8 lg:pt-[48px]">
          <div className="w-full max-w-[1220px] flex flex-col xl:flex-row gap-8 xl:gap-10">
            {/* Left Column: Grade Report */}
            <div className="flex-1 min-w-0">
              <div className="relative flex flex-col items-center">
                <h1 className="text-[32px] md:text-[36px] font-bold leading-tight text-[#000000] text-center">
                  STUDENT GRADE REPORT
                </h1>
                <p className="mt-1 text-[21px] font-bold text-[#4e5951] text-center">
                  ณ วันที่ 4 ธันวาคม 2569
                </p>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="mt-2 sm:mt-0 sm:absolute sm:right-0 sm:top-1.5 text-[21px] font-bold text-[#ff2575] underline cursor-pointer hover:opacity-80 transition-opacity"
                >
                  Print All Grade Report
                </button>
              </div>

              {/* Student Metadata */}
              <div className="mt-8 space-y-1.5 text-[21px] font-bold">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-[#000000]">
                    ชื่อ-นามสกุล นายปวริศ อนันเต่า
                  </span>
                  <span className="text-[#4e5951]">
                    คณะอักษรศาสตร์ MAJOR CODE 2206
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <span className="text-[#4e5951]">
                    เลขประจำตัวนิสิต 676676666
                  </span>
                </div>
              </div>

              {/* Semesters Stacked Vertically */}
              <div className="mt-4 space-y-10">
                {GRADE_SEMESTER_RECORDS.map((semester) => {
                  const gpaSummary = computeSemesterSummary(semester.id);
                  return (
                    <section key={semester.id}>
                      <h2 className="text-[21px] font-bold text-[#000000]">
                        {semester.semesterText} &nbsp;&nbsp;{" "}
                        {semester.yearText}
                      </h2>

                      {/* Course Grades Table */}
                      <div className="mt-3 overflow-x-auto">
                        <table className="w-full min-w-[680px] border-collapse text-[20px] font-bold text-[#000000]">
                          <thead>
                            <tr className="bg-[#f0f0f0]">
                              <th className="w-[145px] border border-[#c7c7c7] px-4 py-2.5 text-center font-bold">
                                COURSE NO.
                              </th>
                              <th className="border border-[#c7c7c7] px-4 py-2.5 text-center font-bold">
                                COURSE TITLE
                              </th>
                              <th className="w-[115px] border border-[#c7c7c7] px-4 py-2.5 text-center font-bold">
                                CREDIT
                              </th>
                              <th className="w-[115px] border border-[#c7c7c7] px-4 py-2.5 text-center font-bold">
                                GRADE
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {semester.courses.map((row) => (
                              <tr key={row.code}>
                                <td className="border border-[#c7c7c7] px-4 py-2 text-center">
                                  {row.code}
                                </td>
                                <td className="border border-[#c7c7c7] px-4 py-2 text-center">
                                  {row.title}
                                </td>
                                <td className="border border-[#c7c7c7] px-4 py-2 text-center">
                                  {row.credits.toFixed(1)}
                                </td>
                                <td className="border border-[#c7c7c7] px-4 py-2 text-center">
                                  {row.grade}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* GPA Summary Table */}
                      <div className="mt-4 overflow-x-auto">
                        <table className="w-full min-w-[680px] border-collapse bg-[#f0f0f0] text-[20px] font-bold text-[#000000]">
                          <thead>
                            <tr>
                              {gpaSummary.map((col) => (
                                <th
                                  key={col.label}
                                  className="border border-[#c7c7c7] px-3 py-2 text-center font-bold"
                                >
                                  {col.label}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              {gpaSummary.map((col) => (
                                <td
                                  key={col.label}
                                  className="border border-[#c7c7c7] px-3 py-2 text-center"
                                >
                                  {col.value}
                                </td>
                              ))}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>

            {/* Right Panel: Credit Tracker */}
            <aside className="w-full xl:w-[375px] shrink-0 border border-[#c7c7c7] bg-white p-6 self-start xl:mt-[98px]">
              <h2 className="text-[26px] font-bold text-center text-[#000000]">
                ติดตามหน่วยกิต
              </h2>

              <div className="mt-5 space-y-5">
                {groups.map((group) => {
                  const isOpen = openGroups[group.id];
                  const isEditing = editingGroupId === group.id;
                  const earnedCredits = group.items
                    .filter((item) => isPassingGrade(item.grade))
                    .reduce((sum, item) => sum + item.credits, 0);
                  const isCompleted = earnedCredits >= group.requiredCredits;
                  const unaddedElectives =
                    group.availableElectives?.filter(
                      (e) => !group.items.some((i) => i.code === e.code)
                    ) ?? [];

                  return (
                    <div key={group.id}>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.id)}
                        className="w-full flex items-center justify-between text-[22px] font-bold text-[#000000] cursor-pointer hover:text-[#ff2575] focus:outline-none transition-colors"
                      >
                        <span className="text-left">{group.title}</span>
                        {isOpen ? (
                          <ChevronDown
                            size={20}
                            strokeWidth={2}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            size={20}
                            strokeWidth={2}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      {isOpen && (
                        <div className="mt-2.5 space-y-1.5">
                          {group.items.map((item) => (
                            <div
                              key={`${group.id}-${item.code}`}
                              className="grid grid-cols-[74px_1fr_56px_auto] items-center gap-2.5 text-[19px] font-bold text-[#4e5951]"
                            >
                              <span>{item.code}</span>
                              <span className="truncate">{item.shortName}</span>
                              <span className="text-right">{item.term}</span>
                              {isEditing ? (
                                <div className="flex items-center gap-1.5">
                                  <select
                                    value={item.grade}
                                    onChange={(e) =>
                                      handleGradeChange(
                                        group.id,
                                        item.code,
                                        e.target.value
                                      )
                                    }
                                    aria-label={`เกรดวิชา ${item.code}`}
                                    className="h-[28px] rounded border border-[#c7c7c7] bg-white px-1.5 text-[17px] text-[#000000] focus:outline-none cursor-pointer"
                                  >
                                    {GRADE_OPTIONS.map((g) => (
                                      <option key={g} value={g}>
                                        {g}
                                      </option>
                                    ))}
                                  </select>
                                  {group.availableElectives && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleRemoveElective(group.id, item.code)
                                      }
                                      aria-label={`ลบ ${item.code}`}
                                      className="text-[#ff2575] hover:opacity-75 cursor-pointer"
                                    >
                                      <Trash2 size={16} aria-hidden="true" />
                                    </button>
                                  )}
                                </div>
                              ) : (
                                <span
                                  className={`text-right min-w-[24px] ${
                                    item.grade === "F"
                                      ? "text-[#ff2575]"
                                      : isPassingGrade(item.grade)
                                        ? "text-[#000000]"
                                        : "text-[#919191]"
                                  }`}
                                >
                                  {item.grade}
                                </span>
                              )}
                            </div>
                          ))}

                          {isEditing && unaddedElectives.length > 0 && (
                            <div className="pt-2 flex items-center gap-2">
                              <select
                                value={
                                  selectedElective[group.id] ??
                                  unaddedElectives[0].code
                                }
                                onChange={(e) =>
                                  setSelectedElective((prev) => ({
                                    ...prev,
                                    [group.id]: e.target.value,
                                  }))
                                }
                                aria-label={`เลือกวิชาเพิ่มใน${group.title}`}
                                className="flex-1 min-w-0 h-[30px] rounded border border-[#c7c7c7] bg-white px-2 text-[17px] text-[#000000] focus:outline-none cursor-pointer"
                              >
                                {unaddedElectives.map((opt) => (
                                  <option key={opt.code} value={opt.code}>
                                    {opt.code} {opt.shortName}
                                  </option>
                                ))}
                              </select>
                              <button
                                type="button"
                                onClick={() => handleAddElective(group.id)}
                                aria-label="เพิ่มวิชาในหมวดนี้"
                                className="h-[30px] px-2.5 rounded bg-[#0f1020] text-white text-[17px] flex items-center gap-1 cursor-pointer hover:opacity-85"
                              >
                                <Plus size={15} aria-hidden="true" />
                                <span>เพิ่ม</span>
                              </button>
                            </div>
                          )}

                          <div className="pt-2 flex items-center justify-between text-[19px] font-bold">
                            <span
                              className={
                                isCompleted
                                  ? "text-[#3db013]"
                                  : "text-[#ff2575]"
                              }
                            >
                              {isCompleted
                                ? "ลงครบทุกตัวแล้ว"
                                : `ลงแล้ว ${earnedCredits}/${group.requiredCredits} หน่วยกิต`}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setEditingGroupId(isEditing ? null : group.id)
                              }
                              className="text-[#ff2575] underline cursor-pointer hover:opacity-80"
                            >
                              {isEditing ? "เสร็จสิ้น" : "แก้ไข"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
