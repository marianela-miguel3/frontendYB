import React from "react";
import { ButtonMedium } from "../ButtonMedium";

export const Card = ({ className, text = "Equipamiento agrícola", onViewProducts }) => {
  return (
    <div
      className={`flex flex-col w-[360px] h-[481px] items-start justify-end gap-2.5 relative rounded-xl overflow-hidden bg-[url(https://c.animaapp.com/jvso7xd7/img/card-1@2x.png)] bg-cover bg-[50%_50%] ${className}`}
    >
      <div className="flex flex-col items-start justify-end gap-[26px] px-[41px] py-9 relative self-stretch w-full flex-[0_0_auto] bg-colorbackgroundyellow-85">
        <div className="relative self-stretch mt-[-1.00px] font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)]">
          {text}
        </div>

        <ButtonMedium
          className="!flex-[0_0_auto]"
          prop="secondary"
          status="active"
          text="Ver productos"
          onClick={onViewProducts}
        />
      </div>
    </div>
  );
};
