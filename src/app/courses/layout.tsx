import { Mada } from "next/font/google";
import { ScheduleProvider } from "@/components/courses/ScheduleProvider";

const mada = Mada({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-mada",
});

/**
 * Route-scoped layout for /courses that loads the Mada display font
 * and shared schedule state without modifying the root layout.
 */
export default function CoursesLayout({ children }: LayoutProps<"/courses">) {
  return (
    <div className={mada.variable}>
      <ScheduleProvider>{children}</ScheduleProvider>
    </div>
  );
}
