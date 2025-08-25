import React from "react";
import { ButtonLarge } from "./ButtonLarge";

export const Container = () => {
  return (
    <div className="container bg-gradient-to-r from-[rgba(255,201,56,0.56)] to-[rgba(255,240,199,0.7)] rounded-2xl flex flex-col items-center justify-center overflow-hidden">
      <div className="row flex flex-col items-center self-stretch gap-16 py-20">
        <div className="col-md flex flex-col items-center self-stretch gap-8 px-4">
          <div className="headline font-mobile-h1-mobile font-[number:var(--mobile-h1-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h1-mobile-font-size)] text-center tracking-[var(--mobile-h1-mobile-letter-spacing)] leading-[var(--mobile-h1-mobile-line-height)] [font-style:var(--mobile-h1-mobile-font-style)] self-stretch mt-[-0.94px]">
            Productos y Bienes importados
          </div>

          <p className="text-wrapper font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)] self-stretch">
            ¡Con datos minimos te contactamos!
          </p>

          <ButtonLarge
            className="button-large-instance self-stretch flex-[0_0_auto] w-full"
            prop="primary"
            status="active"
            text="iniciar cotización"
          />
        </div>
      </div>
    </div>
  );
};

export default Container;
