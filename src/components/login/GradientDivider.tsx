/**
 * Animated rainbow gradient divider separating the brand panel and login form.
 */
export function GradientDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[2px] w-full md:h-auto md:self-stretch md:w-[2px] shrink-0 overflow-hidden"
    >
      {/* Mobile horizontal rainbow flow */}
      <div className="reg-divider-horizontal md:hidden absolute inset-y-0 left-0 w-[200%]" />
      {/* Desktop vertical rainbow flow */}
      <div className="reg-divider-vertical hidden md:block absolute inset-x-0 top-0 h-[200%]" />
    </div>
  );
}
