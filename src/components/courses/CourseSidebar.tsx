"use client";

import { ChevronRight, Star } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface SidebarSubmenuItem {
  label: string;
  href: string | null;
  hasStar?: boolean;
}

const COURSE_SUBMENU: SidebarSubmenuItem[] = [
  { label: "ค้นหารายวิชา", href: "/courses" },
  { label: "จัดตารางเรียน", href: "/courses/schedule", hasStar: true },
  { label: "ตรวจสอบตารางสอบ", href: null },
  { label: "ผลการศึกษา Unofficial", href: "/courses/grades" },
  { label: "ตารางเรียน", href: null },
  { label: "ตารางสอบ", href: null },
  { label: "ทะเบียนชื่อและระเบียนประวัติ", href: null },
  { label: "ตรวจสอบผลคะแนน", href: null },
  { label: "สถานที่สอบวัดความรู้พื้นฐาน", href: null },
  { label: "หลักฐานรับรองแสดงสถานภาพการเป็นนิสิต", href: null },
];

const REGISTER_SUBMENU: SidebarSubmenuItem[] = [
  { label: "ลงปกติ", href: "/courses/register" },
  { label: "เตรียมเพิ่มรายวิชา", href: null },
  { label: "ลงสาย/เพิ่ม/ลด", href: null },
  { label: "แสดงความจำนงขอถอนรายวิชา", href: null },
];

/**
 * Left navigation sidebar with uniform collapsible dropdowns and active route highlighting.
 */
export function CourseSidebar() {
  const pathname = usePathname();
  const isRegisterRoute = pathname.startsWith("/courses/register");
  const [personalOpen, setPersonalOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(!isRegisterRoute);
  const [registerOpen, setRegisterOpen] = useState(isRegisterRoute);

  return (
    <aside className="w-full lg:w-[256px] shrink-0 border-b lg:border-b-0 lg:border-r border-[#d5d1d1] px-6 lg:pl-[33px] lg:pr-[22px] py-6 lg:pt-[57px]">
      <nav aria-label="เมนูด้านข้าง" className="space-y-[17px]">
        <Link
          href="/"
          className="block text-[24px] font-normal text-[#000000] hover:text-[#ff2575] transition-colors"
        >
          เข้าสู่ระบบ
        </Link>

        <div>
          <button
            type="button"
            onClick={() => setPersonalOpen((prev) => !prev)}
            className="w-full flex items-center justify-between text-[24px] font-normal text-[#000000] cursor-pointer hover:text-[#ff2575] focus:outline-none transition-colors"
          >
            <span>สอบถามข้อมูลส่วนบุคคล</span>
            <ChevronRight
              size={16}
              strokeWidth={2}
              className={`transition-transform ${personalOpen ? "rotate-90" : ""}`}
              aria-hidden="true"
            />
          </button>

          {personalOpen && (
            <ul className="mt-3 pl-3 space-y-1 text-[21px] text-[#4e5951]">
              <li className="py-0.5 hover:text-[#000000] cursor-pointer transition-colors">
                ประวัตินิสิต
              </li>
              <li className="py-0.5 hover:text-[#000000] cursor-pointer transition-colors">
                ข้อมูลติดต่อ
              </li>
            </ul>
          )}
        </div>

        <div>
          <button
            type="button"
            onClick={() => setCoursesOpen((prev) => !prev)}
            className="w-full flex items-center justify-between text-[24px] font-normal text-[#000000] cursor-pointer hover:text-[#ff2575] focus:outline-none transition-colors"
          >
            <span>ตารางเรียนและวิชาเรียน</span>
            <ChevronRight
              size={16}
              strokeWidth={2}
              className={`transition-transform ${coursesOpen ? "rotate-90" : ""}`}
              aria-hidden="true"
            />
          </button>

          {coursesOpen && (
            <ul className="mt-3 pl-3 space-y-1 text-[21px]">
              {COURSE_SUBMENU.map((item) => {
                const isActive = item.href !== null && pathname === item.href;
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className={`flex items-center gap-1.5 w-full py-0.5 text-left transition-colors ${
                          isActive
                            ? "text-[#ff2575] font-normal"
                            : "text-[#4e5951] hover:text-[#000000]"
                        }`}
                      >
                        {"hasStar" in item && item.hasStar && (
                          <Star
                            size={14}
                            className="shrink-0 fill-[#ff2575] text-[#ff2575]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="w-full py-0.5 text-left text-[#4e5951] hover:text-[#000000] focus:outline-none cursor-pointer transition-colors"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div>
          <button
            type="button"
            onClick={() => setRegisterOpen((prev) => !prev)}
            className="w-full flex items-center justify-between text-[24px] font-normal text-[#000000] cursor-pointer hover:text-[#ff2575] focus:outline-none transition-colors"
          >
            <span>ลงทะเบียนเรียน</span>
            <ChevronRight
              size={16}
              strokeWidth={2}
              className={`transition-transform ${registerOpen ? "rotate-90" : ""}`}
              aria-hidden="true"
            />
          </button>

          {registerOpen && (
            <ul className="mt-3 pl-3 space-y-1 text-[21px]">
              {REGISTER_SUBMENU.map((item) => {
                const isActive = item.href !== null && isRegisterRoute;
                return (
                  <li key={item.label}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className={`flex items-center gap-1.5 w-full py-0.5 text-left transition-colors ${
                          isActive
                            ? "text-[#ff2575] font-normal"
                            : "text-[#4e5951] hover:text-[#000000]"
                        }`}
                      >
                        {"hasStar" in item && item.hasStar && (
                          <Star
                            size={14}
                            className="shrink-0 fill-[#ff2575] text-[#ff2575]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{item.label}</span>
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="w-full py-0.5 text-left text-[#4e5951] hover:text-[#000000] focus:outline-none cursor-pointer transition-colors"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </nav>
    </aside>
  );
}
