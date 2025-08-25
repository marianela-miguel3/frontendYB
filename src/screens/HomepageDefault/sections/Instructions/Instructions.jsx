import React from "react";

export const Instructions = () => {
  return (
    <div className="flex items-center justify-center gap-2.5 px-[13px] py-0 relative self-stretch w-full flex-[0_0_auto] bg-colorbackgroundlight-yellow">
      <div className="gap-[30px] px-0 py-20 flex-1 grow flex flex-col items-center relative">
        <div className="flex flex-col items-center self-stretch w-full relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-center gap-2.5 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] font-mobile-h1-mobile font-[number:var(--mobile-h1-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h1-mobile-font-size)] text-center tracking-[var(--mobile-h1-mobile-letter-spacing)] leading-[var(--mobile-h1-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-h1-mobile-font-style)]">
              Cómo Cotizar
            </div>

            <div className="relative w-fit font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-h3-mobile-font-size)] text-center tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-h3-mobile-font-style)]">
              En 3 simples pasos
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-[30px] self-stretch w-full relative flex-[0_0_auto]">
          <div className="items-center flex flex-col relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex flex-col items-center gap-5 p-4 relative self-stretch w-full flex-[0_0_auto]">
              <img
                className="relative w-[60px] h-[60px] aspect-[1]"
                alt="Shopping bag"
                src="https://c.animaapp.com/jvso7xd7/img/shopping-bag.svg"
              />

              <div className="relative self-stretch font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)]">
                Elige el producto
              </div>

              <p className="relative self-stretch font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-h3-mobile-font-size)] text-center tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
                Si no lo encuentras en nuestra web, puedes contactarnos y te
                asesoramos.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex flex-col items-center gap-5 p-4 relative self-stretch w-full flex-[0_0_auto]">
              <img
                className="relative w-[60px] h-[60px] aspect-[1]"
                alt="Contract edit"
                src="https://c.animaapp.com/jvso7xd7/img/contract-edit.svg"
              />

              <div className="relative self-stretch font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)]">
                Completa el formulario
              </div>

              <p className="relative self-stretch font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-h3-mobile-font-size)] text-center tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
                Te ofrecemos un servicio de cotización personalizado y adaptado
                a tus necesidades.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="flex flex-col items-center gap-5 p-4 relative self-stretch w-full flex-[0_0_auto]">
              <img
                className="relative w-[60px] h-[60px] aspect-[1]"
                alt="Package"
                src="https://c.animaapp.com/jvso7xd7/img/package-2.svg"
              />

              <p className="relative self-stretch font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)]">
                Recibe el producto en tu casa
              </p>

              <p className="relative self-stretch font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-h3-mobile-font-size)] text-center tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
                Luego de confirmar la cotización, nos encargamos de que tu
                pedido llegue en tiempo y forma a tu casa.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
