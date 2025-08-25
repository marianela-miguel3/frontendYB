import React from "react";

export const FooterWrapper = ({
  className,
  logo = "https://c.animaapp.com/jvso7xd7/img/logo.svg",
  colMd = "https://c.animaapp.com/jvso7xd7/img/col-md-6.svg",
}) => {
  return (
    <div
      className={`flex flex-col w-[440px] items-start gap-2.5 px-6 py-[30px] relative bg-[linear-gradient(90deg,rgba(255,201,56,0.8)_0%,rgba(255,240,199,1)_100%)] ${className}`}
    >
      <div className="inline-flex flex-col items-start gap-3 relative flex-[0_0_auto]">
        <img
          className="relative self-stretch w-full flex-[0_0_auto]"
          alt="Logo"
          src={logo}
        />

        <div className="flex flex-col items-start gap-2.5 self-stretch w-full relative flex-[0_0_auto]">
          <div className="relative w-fit mt-[-1.00px] font-mobile-button-text-mobile font-[number:var(--mobile-button-text-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-button-text-mobile-font-size)] tracking-[var(--mobile-button-text-mobile-letter-spacing)] leading-[var(--mobile-button-text-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-button-text-mobile-font-style)]">
            Yellow Bear Store
          </div>
        </div>

        <div className="flex flex-col items-start gap-2.5 self-stretch w-full relative flex-[0_0_auto]">
          <div className="inline-flex items-center justify-center gap-2.5 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-h3-mobile-font-style)]">
              ¡Contáctanos!
            </div>
          </div>
        </div>

        <img
          className="w-[243px] relative flex-[0_0_auto]"
          alt="Col md"
          src={colMd}
        />
      </div>
    </div>
  );
};
