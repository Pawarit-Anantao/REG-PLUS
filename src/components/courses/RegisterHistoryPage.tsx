"use client";

import { useRouter } from "next/navigation";
import { CourseSidebar } from "@/components/courses/CourseSidebar";
import { useSchedule } from "@/components/courses/ScheduleProvider";
import { TopNavbar } from "@/components/courses/TopNavbar";
import { GradientButton } from "@/components/ui/GradientButton";

/**
 * Registration history page (จท11) matching Figma TV - 13 (113:126).
 */
export function RegisterHistoryPage() {
  const router = useRouter();
  const { registeredCourses } = useSchedule();

  return (
    <div className="min-h-screen w-full bg-white flex flex-col">
      <TopNavbar />

      <div className="flex-1 flex flex-col lg:flex-row">
        <CourseSidebar />

        <main className="flex-1 min-w-0 px-6 lg:px-[40px] py-8 lg:pt-[48px]">
          <div className="w-full max-w-[1140px]">
            {/* Centered Title & Semester */}
            <div className="text-center">
              <h1 className="text-[32px] md:text-[36px] font-bold leading-tight text-[#000000]">
                ประวัติการลงทะเบียนเรียน จท11
              </h1>
              <div className="mt-2 flex items-center justify-center gap-6 text-[22px] font-bold text-[#4e5951]">
                <span>ภาคการศึกษาต้น</span>
                <span>ปีการศึกษา 2569</span>
                <span>1/2569</span>
              </div>
            </div>

            {/* Student Info Row */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-[22px] font-bold text-[#000000]">
              <div className="flex flex-wrap items-center gap-6">
                <span>คณะอักษรศาสตร์</span>
                <span>MAJOR CODE 2206</span>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <span>ชื่อ-นามสกุล: นายเมธาวี แซ่บอีหลี</span>
                <span>เลขประจำตัวนิสิต 674077767</span>
              </div>
            </div>

            {/* History Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[940px] border-collapse text-[21px] font-bold text-[#000000]">
                <thead>
                  <tr className="bg-[#f0f0f0]">
                    <th className="w-[75px] border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      NO.
                    </th>
                    <th className="w-[130px] border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      COURSE NO.
                    </th>
                    <th className="border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      ABBREVIATED NAME
                    </th>
                    <th className="w-[110px] border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      SECTION
                    </th>
                    <th className="w-[110px] border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      MARK
                    </th>
                    <th className="w-[110px] border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      SECTION
                    </th>
                    <th className="w-[110px] border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      CREDIT
                    </th>
                    <th className="w-[175px] border border-[#c7c7c7] px-3 py-3 text-center font-bold">
                      TIME/DATE
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {registeredCourses.map((item, index) => (
                    <tr key={`${item.courseCode}-${index}`}>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center">
                        {index + 1}
                      </td>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center">
                        {item.courseCode}
                      </td>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center whitespace-nowrap">
                        {item.shortTitle}
                      </td>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center">
                        {item.section}
                      </td>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center">
                        {item.mark}
                      </td>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center">
                        {item.reserveSection}
                      </td>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center">
                        {item.credits}
                      </td>
                      <td className="border border-[#c7c7c7] px-3 py-3 text-center whitespace-nowrap">
                        {item.timestamp}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Footer Notice & Close Button */}
            <p className="mt-5 text-[21px] font-bold text-[#4e5951]">
              <span className="text-[#ff2575]">โปรดทราบ</span> จท 11
              เป็นการแสดงประวัติการแสดงความจำนงของภาคการศึกษานั้นเท่านั้น
              มิใช่การแสดงว่าได้รายวิชาหรือไม่
            </p>

            <div className="mt-6 flex justify-end">
              <GradientButton
                onClick={() => router.push("/courses/register")}
                className="w-[155px] h-[40px] !rounded-[8px] [&::after]:!rounded-[6.7px] !text-[22px]"
              >
                ปิดหน้านี้
              </GradientButton>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
