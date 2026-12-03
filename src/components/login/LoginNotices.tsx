/**
 * Footer help notices for CUNET password and faculty registration contact info,
 * structured for clear scanning and readability.
 */
export function LoginNotices() {
  return (
    <footer className="relative z-10 px-6 pb-[36px] text-[#4e5951]">
      <div className="mx-auto w-full max-w-[533px] space-y-[12px]">
        <p className="text-[21px] font-normal leading-[28px]">
          รหัสผ่าน
          คือรหัสผ่านที่ใช้กับระบบอินเตอร์เน็ตของสำนักบริหารเทคโนโลยีสารสนเทศ
          จุฬาลงกรณ์มหาวิทยาลัย
        </p>

        <div className="space-y-[2px]">
          <p className="text-[23px] font-bold leading-[30px] text-[#0f1020]">
            กรณีนิสิตลืมรหัสผ่าน CUNET สำหรับการเข้าสู่ระบบ
          </p>
          <p className="text-[21px] font-normal leading-[28px]">
            ติดต่อที่สำนักบริหารเทคโนโลยีสารสนเทศ อาคารจามจุรี 3 ชั้น 4 โทร.{" "}
            <a
              href="tel:022183314"
              className="underline-offset-2 hover:underline"
            >
              02-218-3314
            </a>{" "}
            อีเมล{" "}
            <a
              href="mailto:help@chula.ac.th"
              className="underline-offset-2 hover:underline"
            >
              help@chula.ac.th
            </a>
          </p>
        </div>

        <p className="text-[21px] font-normal leading-[28px]">
          หากนิสิตมีปัญหาเกี่ยวกับ &quot;รหัสลงทะเบียนเรียน&quot; /
          &quot;รหัสรายวิชา&quot; ติดต่อที่ทะเบียนคณะของนิสิต
        </p>

        <p className="md:hidden pt-2 text-[21px] font-normal leading-[28px] text-[#505050]">
          @2026 CU REG PLUS. All Right Reserved
        </p>
      </div>
    </footer>
  );
}
