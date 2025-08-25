import React from "react";

export const HeaderWrapper = ({
  className,
  logo = "https://c.animaapp.com/jvso7xd7/img/logo-1.svg",
  row = "https://c.animaapp.com/jvso7xd7/img/row.svg",
}) => {
  return (
    <div
      className={`flex w-[440px] items-center justify-center px-5 py-0 relative bg-[linear-gradient(90deg,rgba(255,201,56,0.8)_0%,rgba(255,240,199,1)_100%)] ${className}`}
    >
      <div className="flex items-center justify-center px-0 py-3 relative flex-1 grow">
        <div className="flex flex-col items-center justify-center gap-1 relative flex-1 grow">
          <img
            className="relative self-stretch w-full flex-[0_0_auto]"
            alt="Logo"
            src={logo}
          />

          <div className="flex items-end justify-center pt-0 pb-1 px-0 relative self-stretch w-full flex-[0_0_auto]">
            <div className="relative w-fit font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-h2-mobile-font-style)]">
              Yellow Bear Store S.A
            </div>

            <img
              className="relative w-[35px] h-[36.16px] aspect-[0.97]"
              alt="Mask group"
              src="https://c.animaapp.com/jvso7xd7/img/mask-group-1@2x.png"
            />
          </div>

          <p className="relative self-stretch font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] text-center tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
            Somos COMEX. Pensamos COMEX. Hacemos COMEX
          </p>

          <img
            className="relative self-stretch w-full flex-[0_0_auto]"
            alt="Row"
            src={row}
          />
        </div>
      </div>
    </div>
  );
};