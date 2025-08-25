import React from "react";

export const ContainerWrapper = () => {
  return (
    <div className="flex items-center justify-center gap-2.5 px-4 py-0 relative self-stretch w-full flex-[0_0_auto] bg-colorbackgroundprimary">
      <div className="gap-5 px-0 py-10 flex-1 grow flex flex-col items-center relative">
        <div className="flex flex-col items-center self-stretch w-full relative flex-[0_0_auto]">
          <div className="inline-flex flex-col items-center gap-2.5 relative flex-[0_0_auto]">
            <div className="relative w-fit mt-[-1.00px] font-mobile-h1-mobile font-[number:var(--mobile-h1-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h1-mobile-font-size)] text-center tracking-[var(--mobile-h1-mobile-letter-spacing)] leading-[var(--mobile-h1-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-h1-mobile-font-style)]">
              Sobre Nosotros
            </div>
          </div>
        </div>

        <p className="relative self-stretch [font-family:'Montserrat',Helvetica] font-normal text-colortextsecondary-text text-sm text-center tracking-[0] leading-[normal]">
          <span className="font-mobile-body font-[number:var(--mobile-body-font-weight)] text-[#626262] text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] [font-style:var(--mobile-body-font-style)] leading-[var(--mobile-body-line-height)]">
            Somos un{" "}
          </span>

          <span className="font-[number:var(--mobile-bold-font-weight)] font-mobile-bold [font-style:var(--mobile-bold-font-style)] tracking-[var(--mobile-bold-letter-spacing)] leading-[var(--mobile-bold-line-height)] text-[length:var(--mobile-bold-font-size)]">
            grupo de empresas con experiencias
            <br />
            en Agro y comercio mayorista
          </span>

          <span className="font-mobile-body font-[number:var(--mobile-body-font-weight)] text-[#626262] text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] [font-style:var(--mobile-body-font-style)] leading-[var(--mobile-body-line-height)]">
            {" "}
            que estamos vía
            <br />
            consultoría y soluciones físicas contribuyendo
            <br />
            para que puedas crear valor.
          </span>
        </p>

        <p className="relative self-stretch [font-family:'Montserrat',Helvetica] font-normal text-colortextsecondary-text text-sm text-center tracking-[0] leading-[normal]">
          <span className="font-mobile-body font-[number:var(--mobile-body-font-weight)] text-[#626262] text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] [font-style:var(--mobile-body-font-style)] leading-[var(--mobile-body-line-height)]">
            Yellow Bear Store S.A. (CUIT 30718963830) es
            <br />
            la parte de comercialización nacional e<br />
            importada,{" "}
          </span>

          <span className="font-[number:var(--mobile-bold-font-weight)] font-mobile-bold [font-style:var(--mobile-bold-font-style)] tracking-[var(--mobile-bold-letter-spacing)] leading-[var(--mobile-bold-line-height)] text-[length:var(--mobile-bold-font-size)]">
            nos caracteriza la actitud y la
            <br />
            creatividad.
          </span>
        </p>

        <div className="flex flex-col items-center justify-center gap-[30px] self-stretch w-full relative flex-[0_0_auto]">
          <div className="flex flex-col items-center relative self-stretch w-full flex-[0_0_auto]">
            <div className="items-center gap-4 px-0 py-3 flex-[0_0_auto] flex flex-col relative self-stretch w-full">
              <img
                className="relative w-[50px] h-[50px] aspect-[1]"
                alt="Vector"
                src="https://c.animaapp.com/jvso7xd7/img/vector.svg"
              />

              <div className="relative self-stretch font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)]">
                Consultoría en Comercio Exterior
              </div>

              <p className="relative self-stretch [font-family:'Montserrat',Helvetica] font-normal text-colortextsecondary-text text-sm text-center tracking-[0] leading-[normal]">
                <span className="font-mobile-body font-[number:var(--mobile-body-font-weight)] text-[#626262] text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] [font-style:var(--mobile-body-font-style)] leading-[var(--mobile-body-line-height)]">
                  Además del servicio integral de ingresos de
                  <br />
                  mercancías a tu puerta, podemos pensar
                  <br />
                  juntos{" "}
                </span>

                <span className="font-[number:var(--mobile-bold-font-weight)] font-mobile-bold [font-style:var(--mobile-bold-font-style)] tracking-[var(--mobile-bold-letter-spacing)] leading-[var(--mobile-bold-line-height)] text-[length:var(--mobile-bold-font-size)]">
                  cómo integrar el COMEX en tu cadena
                  <br />
                  de valor.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
