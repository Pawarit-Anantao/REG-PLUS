import Link from "next/link";

/**
 * Top dark-to-plum gradient navigation bar matching Figma TV - 7.
 */
export function TopNavbar() {
  return (
    <header
      className="w-full h-[79px] shrink-0 flex items-center px-6 md:px-[33px]"
      style={{
        background: "linear-gradient(180deg, #000000 0%, #3d0c1f 100%)",
      }}
    >
      <Link
        href="/"
        className="text-white text-[26px] font-black tracking-wide leading-none select-none"
        style={{ fontFamily: "var(--font-mada), sans-serif" }}
      >
        REG PLUS
      </Link>

      <nav
        aria-label="เมนูหลัก"
        className="ml-8 md:ml-[195px] flex items-center gap-6 md:gap-[35px] text-white text-[22px] md:text-[24px] font-normal"
      >
        <Link href="/courses" className="hover:opacity-80 transition-opacity">
          ข้อมูลส่วนบุคคล
        </Link>
        <Link href="/courses" className="hover:opacity-80 transition-opacity">
          ตารางเรียนและวิชาเรียน
        </Link>
        <Link href="/courses" className="hover:opacity-80 transition-opacity">
          ข้อมูลทั่วไป
        </Link>
      </nav>
    </header>
  );
}
