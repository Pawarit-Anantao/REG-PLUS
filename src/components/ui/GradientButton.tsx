import type { ButtonHTMLAttributes, ReactNode } from "react";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * Reusable Figma Group 9 gradient-bordered button with smooth hover fill
 * transition and animated left-to-right stroke.
 */
export function GradientButton({
  children,
  className = "",
  type = "button",
  ...props
}: GradientButtonProps) {
  return (
    <button
      type={type}
      className={`reg-gradient-btn h-[35px] flex items-center justify-center cursor-pointer ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}
