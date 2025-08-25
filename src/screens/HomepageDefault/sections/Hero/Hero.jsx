import React from "react";
import { ButtonLarge } from "../../../../components/ButtonLarge";

export const Hero = ({ onIniciarCotizacion }) => {
  return (
    <div className="flex flex-col items-center px-4 py-0 relative self-stretch w-full flex-[0_0_auto] bg-light-background-color">
      <div className="flex flex-col items-center justify-center relative self-stretch w-full flex-[0_0_auto] rounded-[20px] overflow-hidden bg-[url(https://c.animaapp.com/jvso7xd7/img/container@2x.png)] bg-cover bg-[50%_50%]">
        {/* Overlay para transparencia */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        {/* Contenido con z-index para estar por encima del overlay */}
        <div className="relative z-10 flex flex-col items-center gap-[66px] px-0 py-20 self-stretch w-full flex-[0_0_auto]">
          <div className="flex flex-col items-center gap-8 px-4 py-0 self-stretch w-full relative flex-[0_0_auto]">
            <div className="relative self-stretch mt-[-0.94px] font-mobile-h1-mobile font-[number:var(--mobile-h1-mobile-font-weight)] text-white text-[length:var(--mobile-h1-mobile-font-size)] text-center tracking-[var(--mobile-h1-mobile-letter-spacing)] leading-[var(--mobile-h1-mobile-line-height)] [font-style:var(--mobile-h1-mobile-font-style)] drop-shadow-lg">
              Productos y Bienes Importados
            </div>

            <p className="relative self-stretch font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-white text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)] drop-shadow-lg">
              ¡Con datos mínimos te contactamos!
            </p>

            <ButtonLarge
              className="!self-stretch !flex-[0_0_auto] !w-full"
              prop="primary"
              status="active"
              text="Iniciar cotización"
              onClick={onIniciarCotizacion}
            />
          </div>
        </div>
      </div>
    </div>
  );
};