import React from "react";

export const ButtonLarge = ({ prop, status, className, text = "Button", onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`all-[unset] box-border flex flex-col w-[360px] items-center gap-2.5 px-5 py-4 relative bg-colorbackgroundblack rounded-lg overflow-hidden ${className}`}
    >
      <div className="relative w-fit mt-[-1.00px] font-mobile-button-text-mobile font-[number:var(--mobile-button-text-mobile-font-weight)] text-colortextwhite text-[length:var(--mobile-button-text-mobile-font-size)] text-center tracking-[var(--mobile-button-text-mobile-letter-spacing)] leading-[var(--mobile-button-text-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-button-text-mobile-font-style)]">
        {text}
      </div>
    </button>
  );
};
