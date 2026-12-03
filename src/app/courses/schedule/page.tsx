import type { Metadata } from "next";
import { SchedulePage } from "@/components/courses/SchedulePage";

export const metadata: Metadata = {
  title: "จัดตารางเรียน | CU REG PLUS",
  description: "จัดตารางเรียนและตรวจสอบตารางสอบ จุฬาลงกรณ์มหาวิทยาลัย",
};

export default function ScheduleRoute() {
  return <SchedulePage />;
}
