"use client";

import { useState } from "react";
import { TermsModal } from "@/components/login/TermsModal";

/**
 * Top-right terms link and its associated modal dialog.
 */
export function TermsTrigger() {
  const [showTerms, setShowTerms] = useState(false);

  return (
    <>
      <div className="relative z-10 flex justify-end pt-[35px] pr-[33px]">
        <button
          type="button"
          onClick={() => setShowTerms(true)}
          className="text-[24px] font-normal leading-normal text-[#ff2575] underline cursor-pointer hover:opacity-80 transition-opacity"
        >
          ข้อกำหนด
        </button>
      </div>
      <TermsModal open={showTerms} onClose={() => setShowTerms(false)} />
    </>
  );
}
