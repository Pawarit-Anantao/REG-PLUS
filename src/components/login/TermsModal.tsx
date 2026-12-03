"use client";

import { X } from "lucide-react";
import { GradientButton } from "@/components/ui/GradientButton";

interface TermsModalProps {
  open: boolean;
  onClose: () => void;
}

const TERMS_ITEMS = [
  "นิสิตจะต้องดำเนินการด้วยตนเอง และห้ามดำเนินการแทนนิสิตผู้อื่น มิฉะนั้นนิสิตจะถูกลงโทษทางวินัย",
  "นิสิตต้องรับผิดชอบผลการลงทะเบียนเรียนที่เกิดขึ้นจากรหัสผ่าน (Password) ของนิสิต",
  "สำนักงานการทะเบียนกำหนดให้นิสิตแต่ละคนยืนยันการลงทะเบียนเรียนได้ไม่เกินวันละ 10 ครั้ง",
  "นิสิตต้องตรวจสอบผลการลงทะเบียนเรียนทันทีทุกครั้งหลังจากที่ทำการลงทะเบียนเรียนสาย เพิ่ม-ลดรายวิชา หรือเปลี่ยนตอนเรียนผ่านทางอินเทอร์เน็ตและควรพิมพ์ผลการลงทะเบียนเรียน (CR54) หลังหมดกำหนดการเพิ่ม-ลดรายวิชา เพื่อตรวจสอบและเก็บไว้เป็นหลักฐาน",
  "ห้ามมิให้นิสิตกระทำการใดๆ อันเป็นการเข้าถึงระบบคอมพิวเตอร์โดยมิชอบ การลักลอบสำเนาหรือโอนถ่ายข้อมูล การก่อกวนระบบคอมพิวเตอร์ หรือการอื่นใดซึ่งอาจทำให้ระบบคอมพิวเตอร์เสียหาย (ระเบียบจุฬาลงกรณ์มหาวิทยาลัย ว่าด้วยวินัยนิสิต ฉบับที่ ๒ ข้อ ๘/๒)เช่นเขียนโปรแกรมยืนยันผลการลงทะเบียนเรียนแทนตัวนิสิต เป็นต้น นิสิตจะถูกลงโทษทางวินัย และ ห้ามเข้าระบบ",
  "สามารถรองรับการใช้งานได้ทุก Browser",
  "ใช้งานได้ดีใน Internet Explorer",
];

/**
 * Modal dialog displaying official CU registration login terms matching Figma (11:171).
 */
export function TermsModal({ open, onClose }: TermsModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="terms-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/15 backdrop-blur-[6px] p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[708px] rounded-[16px] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.12)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative flex items-center justify-center h-[56px] px-12 border-b border-[#d5d1d1]">
          <h2
            id="terms-title"
            className="text-[30px] font-bold leading-[38px] text-[#000000] text-center"
          >
            ข้อกำหนดการเข้าสู่ระบบการลงทะเบียนเรียน
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่าง"
            className="absolute right-[11px] top-1/2 -translate-y-1/2 w-[40px] h-[40px] flex items-center justify-center text-[#000000] cursor-pointer hover:opacity-70 transition-opacity"
          >
            <X size={20} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="px-[21px] pt-[12px] pb-[16px] max-h-[65vh] overflow-y-auto text-[24px] font-normal leading-[32px] text-[#505050]">
          <p>
            การเข้าสู่ระบบการลงทะเบียนเรียนของสำนักงานการทะเบียน มีข้อกำหนดดังนี้
          </p>
          <ul className="list-disc pl-[26px]">
            {TERMS_ITEMS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <div className="flex justify-end px-[12px] py-[16px] border-t border-[#d5d1d1]">
          <GradientButton onClick={onClose} className="w-[145px]">
            ปิดหน้านี้
          </GradientButton>
        </div>
      </div>
    </div>
  );
}
