import type { Metadata } from "next";
import { CoursesPage } from "@/components/courses/CoursesPage";

export const metadata: Metadata = {
  title: "สอบถามตารางสอนตารางสอบ | CU REG PLUS",
  description: "ค้นหารายวิชาและจัดตารางเรียน จุฬาลงกรณ์มหาวิทยาลัย",
};

export default function CoursesRoute() {
  return <CoursesPage />;
}

