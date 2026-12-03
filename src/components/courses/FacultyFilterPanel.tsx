"use client";

import { ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { FACULTIES } from "@/data/courses";

interface FacultyFilterPanelProps {
  selectedFaculty: string | null;
  selectedDepartment: string | null;
  onSelectFaculty: (faculty: string | null) => void;
  onSelectDepartment: (department: string | null) => void;
}

/**
 * Right-hand filter panel with all Chula faculties and departments.
 * Selecting any faculty brings it to the top of the list and highlights it in pink.
 */
export function FacultyFilterPanel({
  selectedFaculty,
  selectedDepartment,
  onSelectFaculty,
  onSelectDepartment,
}: FacultyFilterPanelProps) {
  const [openFaculties, setOpenFaculties] = useState<Record<string, boolean>>({
    คณะอักษรศาสตร์: true,
  });

  const orderedFaculties = useMemo(() => {
    if (!selectedFaculty) return FACULTIES;
    const selected = FACULTIES.find((f) => f.name === selectedFaculty);
    if (!selected) return FACULTIES;
    return [selected, ...FACULTIES.filter((f) => f.name !== selectedFaculty)];
  }, [selectedFaculty]);

  const handleFacultyClick = (name: string) => {
    if (selectedFaculty === name && !selectedDepartment) {
      // Toggle expand/collapse if already selected at top, or clear selection when collapsed
      setOpenFaculties((prev) => ({ ...prev, [name]: !prev[name] }));
      return;
    }
    onSelectDepartment(null);
    onSelectFaculty(name);
    setOpenFaculties((prev) => ({ ...prev, [name]: true }));
  };

  return (
    <aside className="w-full xl:w-[240px] min-h-[608px] shrink-0 rounded-[8px] border border-[#c7c7c7] bg-white p-[15px] self-start">
      <div className="space-y-[10px]">
        {orderedFaculties.map((faculty) => {
          const isOpen = !!openFaculties[faculty.name];
          const isFacultySelected = selectedFaculty === faculty.name;

          return (
            <div key={faculty.name}>
              <button
                type="button"
                onClick={() => handleFacultyClick(faculty.name)}
                className={`w-full flex items-center justify-between gap-2 text-left text-[21px] font-normal px-1 py-0.5 cursor-pointer transition-colors ${
                  isFacultySelected
                    ? "text-[#ff2575]"
                    : "text-[#4e5951] hover:text-[#000000]"
                }`}
              >
                <span className="leading-[26px]">{faculty.name}</span>
                <ChevronRight
                  size={15}
                  strokeWidth={2}
                  className={`shrink-0 transition-transform ${
                    isOpen ? "rotate-90" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <ul className="mt-[6px] pl-1.5 space-y-[2px]">
                  {faculty.departments.map((dept) => {
                    const isSelected =
                      isFacultySelected && selectedDepartment === dept;
                    return (
                      <li key={dept}>
                        <button
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              onSelectDepartment(null);
                            } else {
                              onSelectFaculty(faculty.name);
                              onSelectDepartment(dept);
                            }
                          }}
                          className={`w-full text-left px-1.5 py-1 text-[19px] leading-[24px] cursor-pointer transition-colors ${
                            isSelected
                              ? "text-[#ff2575]"
                              : "text-[#919191] hover:text-[#4e5951]"
                          }`}
                        >
                          {dept}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
