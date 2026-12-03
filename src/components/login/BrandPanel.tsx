import Image from "next/image";

/**
 * Left brand panel featuring an organic, patternless multi-blob pastel gradient,
 * blurred glow, CU REG PLUS logo, and copyright notice.
 */
export function BrandPanel() {
  return (
    <section className="relative md:w-[49.53%] min-h-[280px] md:min-h-screen bg-white overflow-hidden flex flex-col items-center justify-center">
      {/* Organic patternless pastel mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-40"
        style={{
          background:
            "linear-gradient(196deg, rgba(255, 255, 255, 0.14) -15.8%, rgba(196, 230, 255, 0.22) 54.3%, rgba(255, 137, 137, 0.18) 124.39%)",
        }}
      >
        <div className="reg-brand-blob-1 absolute -top-[10%] -left-[10%] w-[85%] h-[85%] rounded-full blur-[24px]" />
        <div className="reg-brand-blob-2 absolute -bottom-[15%] -left-[5%] w-[80%] h-[80%] rounded-full blur-[28px]" />
        <div className="reg-brand-blob-3 absolute top-[10%] right-[-15%] w-[75%] h-[75%] rounded-full blur-[28px]" />
      </div>

      {/* Center Logo with white soft glow */}
      <div className="relative z-10 flex items-center justify-center md:-mt-[61px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute w-[244px] h-[244px] rounded-full bg-white blur-[25px]"
        />
        <Image
          src="/images/reg-plus-logo.svg"
          alt="CU REG PLUS Logo"
          width={191}
          height={149}
          priority
          className="relative z-10 w-[191px] h-[149px] select-none"
        />
      </div>

      {/* Bottom-left Copyright */}
      <p className="hidden md:block absolute left-[24px] bottom-[23px] z-10 text-[22px] font-normal leading-normal text-[#505050]">
        @2026 CU REG PLUS. All Right Reserved
      </p>
    </section>
  );
}
