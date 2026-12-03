import type { Metadata } from "next";
import { Sarabun } from "next/font/google";
import "./globals.css";

const sarabun = Sarabun({
  variable: "--font-sarabun",
  subsets: ["thai", "latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "CU REG PLUS - เข้าสู่ระบบลงทะเบียนจุฬาฯ",
  description: "เข้าสู่ระบบลงทะเบียนจุฬาลงกรณ์มหาวิทยาลัย CU REG PLUS",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${sarabun.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-[#0f1020] font-sans">
        {children}
      </body>
    </html>
  );
}
