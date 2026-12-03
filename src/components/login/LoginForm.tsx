"use client";

import { Eye, EyeOff, Volume2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { GradientButton } from "@/components/ui/GradientButton";

const CAPTCHA_CODE = "IJ3K";

/**
 * Interactive login form with student/staff ID, password visibility toggle,
 * audio captcha, clear action, and form validation.
 */
export function LoginForm() {
  const router = useRouter();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);

  const handleClear = () => {
    setUserId("");
    setPassword("");
    setCaptcha("");
    setStatusMessage(null);
  };

  const handleSpeakCaptcha = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      CAPTCHA_CODE.split("").join(" ")
    );
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userId.trim() || !password.trim() || !captcha.trim()) {
      setStatusMessage({
        type: "error",
        text: "กรุณากรอกเลขประจำตัว รหัสผ่าน และรหัสยืนยันให้ครบถ้วน",
      });
      return;
    }
    if (captcha.trim().toUpperCase() !== CAPTCHA_CODE) {
      setStatusMessage({
        type: "error",
        text: "รหัสยืนยันไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง",
      });
      return;
    }
    setStatusMessage({
      type: "success",
      text: "กำลังเข้าสู่ระบบลงทะเบียนจุฬาฯ...",
    });
    router.push("/courses");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-[92px] w-full max-w-[388px] flex flex-col items-center"
      noValidate
    >
      <div className="w-full space-y-[10px]">
        {/* Row 1: Student / Staff ID */}
        <div className="flex items-center justify-between gap-[15px]">
          <label
            htmlFor="user-id"
            className="text-[26px] font-normal leading-normal text-[#0f1020] whitespace-nowrap"
          >
            เลขประจำตัว
          </label>
          <input
            id="user-id"
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            autoComplete="username"
            className="w-[285px] h-[36px] rounded-[4px] border border-[#4e5951] bg-white px-2.5 text-[24px] font-normal text-[#0f1020] focus:outline-none focus:border-[#0f1020]"
          />
        </div>

        {/* Row 2: Password */}
        <div className="flex items-center justify-between gap-[15px]">
          <label
            htmlFor="password"
            className="text-[26px] font-normal leading-normal text-[#0f1020] whitespace-nowrap"
          >
            รหัสผ่าน
          </label>
          <div className="relative w-[285px]">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              className="w-full h-[36px] rounded-[4px] border border-[#4e5951] bg-white pl-2.5 pr-8 text-[24px] font-normal text-[#0f1020] focus:outline-none focus:border-[#0f1020]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
              className="absolute right-[7px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] flex items-center justify-center text-[#ff2575] cursor-pointer hover:opacity-80"
            >
              {showPassword ? (
                <EyeOff size={18} strokeWidth={1.9} aria-hidden="true" />
              ) : (
                <Eye size={18} strokeWidth={1.9} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Row 3: Captcha + Frame 46 instruction */}
        <div>
          <div className="flex items-center justify-between gap-[15px] pt-[4px]">
            <div className="flex items-center">
              <span
                aria-label={`รหัสยืนยัน ${CAPTCHA_CODE}`}
                className="text-[48px] font-bold leading-[52px] text-[#0f1020] select-none tracking-tight"
              >
                {CAPTCHA_CODE}
              </span>
              <button
                type="button"
                onClick={handleSpeakCaptcha}
                aria-label="ฟังเสียงรหัสยืนยัน"
                className="ml-[11px] w-[21px] h-[21px] flex items-center justify-center text-[#ff2575] cursor-pointer hover:opacity-80"
              >
                <Volume2 size={21} strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>
            <input
              id="captcha"
              type="text"
              aria-label="รหัสยืนยัน"
              value={captcha}
              onChange={(e) => setCaptcha(e.target.value)}
              className="w-[285px] h-[36px] rounded-[4px] border border-[#4e5951] bg-white px-2.5 text-[24px] font-normal text-[#0f1020] focus:outline-none focus:border-[#0f1020]"
            />
          </div>

          {/* Frame 46: Captcha instruction */}
          <div className="flex justify-end mt-[2px]">
            <div className="w-[285px]">
              <div className="flex flex-row items-center gap-[5px]">
                <span className="font-normal text-[26px] leading-none text-[#4E5951] flex-none">
                  *
                </span>
                <span className="font-normal text-[21px] leading-[26px] text-[#4E5951] whitespace-nowrap">
                  ป้อนค่าตามภาพที่เห็น 4 หลัก ก่อนกดปุ่ม ตกลง
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {statusMessage && (
        <p
          role="status"
          className={`mt-3 text-[22px] font-normal ${
            statusMessage.type === "error" ? "text-[#ff2575]" : "text-[#0f1020]"
          }`}
        >
          {statusMessage.text}
        </p>
      )}

      {/* Action Buttons */}
      <div
        className={`${
          statusMessage ? "mt-[20px]" : "mt-[37px]"
        } flex items-center justify-center gap-[9.5px]`}
      >
        <GradientButton onClick={handleClear} className="w-[183.51px]">
          ล้างทั้งหมด
        </GradientButton>
        <GradientButton type="submit" className="w-[183.51px]">
          เข้าสู่ระบบ
        </GradientButton>
      </div>
    </form>
  );
}
