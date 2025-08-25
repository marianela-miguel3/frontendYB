import React from "react";

export const ButtonMedium = ({
  prop,
  status,
  className,
  text = "Iniciar Cotización",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`inline-flex flex-col items-center gap-2.5 px-10 py-4 relative rounded-lg overflow-hidden border-2 border-solid border-colorbackgroundblack cursor-pointer ${className}`}
    >
      <div className="relative w-fit mt-[-2.00px] font-mobile-button-text-mobile font-[number:var(--mobile-button-text-mobile-font-weight)] text-colorbackgroundblack text-[length:var(--mobile-button-text-mobile-font-size)] text-center tracking-[var(--mobile-button-text-mobile-letter-spacing)] leading-[var(--mobile-button-text-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-button-text-mobile-font-style)]">
        {text}
      </div>
    </button>
  );
};
