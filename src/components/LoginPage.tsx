import Image from "next/image";
import { BrandPanel } from "@/components/login/BrandPanel";
import { GradientDivider } from "@/components/login/GradientDivider";
import { LoginForm } from "@/components/login/LoginForm";
import { LoginNotices } from "@/components/login/LoginNotices";
import { TermsTrigger } from "@/components/login/TermsTrigger";

/**
 * CU REG PLUS login page composed of modular brand, divider, form,
 * notices, and terms components.
 */
export default function LoginPage() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col md:flex-row overflow-x-hidden">
      <BrandPanel />
      <GradientDivider />

      <main className="relative flex-1 bg-white overflow-hidden flex flex-col justify-between min-h-[540px] md:min-h-screen">
        {/* Top subtle pattern (Rectangle 16) + white fade mask (Rectangle 17) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[278px] overflow-hidden select-none"
        >
          <Image
            src="/images/bg-pattern.png"
            alt=""
            width={714}
            height={485}
            priority
            className="w-full min-w-[714px] h-[485px] -mt-[208px] object-cover object-left"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-[127px] h-[921px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 48.56%, rgba(255,255,255,0) 100%)",
          }}
        />

        <TermsTrigger />

        <div className="relative z-10 flex flex-col items-center px-6 pt-[21px] pb-8">
          <h1 className="text-[40px] md:text-[44px] font-bold leading-snug text-[#0f1020] text-center">
            เข้าสู่ระบบลงทะเบียนจุฬาฯ
          </h1>
          <p className="mt-1 text-[24px] font-normal leading-relaxed text-[#4e5951] text-center">
            กรุณาป้อนเลขประจำตัวนิสิต/เลขประจำตัวเจ้าหน้าที่&nbsp; และรหัสผ่าน
          </p>

          <LoginForm />
        </div>

        <LoginNotices />
      </main>
    </div>
  );
}
