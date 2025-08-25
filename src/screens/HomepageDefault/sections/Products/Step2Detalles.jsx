import React, { useState } from "react";
import { ButtonLarge } from "../../../../components/ButtonLarge";
import { Check } from "../../../../components/Check";

export const Step2Detalles = ({ formData, onInputChange, onNext, onBack }) => {
  const [tienePrecio, setTienePrecio] = useState(formData.tienePrecio || false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  const handlePrecioChange = (isYes) => {
    setTienePrecio(isYes);
  };

  return (
    <>
      <div className="main-content flex flex-col items-center self-stretch gap-1">
        <div className="text-wrapper-8 font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-black text-[length:var(--mobile-h2-mobile-font-size)] tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)] self-stretch mt-[-1.00px]">
          Sobre el Producto
        </div>
        <p className="p font-mobile-helper-text font-[number:var(--mobile-helper-text-font-weight)] text-colortextprimary-text text-[length:var(--mobile-helper-text-font-size)] tracking-[var(--mobile-helper-text-letter-spacing)] leading-[var(--mobile-helper-text-line-height)] [font-style:var(--mobile-helper-text-font-style)] self-stretch">
          Los campos marcados con * son obligatorios
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full">
        <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
          <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              Descripción General *
            </div>
          </div>
          <div className="input-form-control bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
            <textarea
              value={formData.especificaciones}
              onChange={(e) => onInputChange('especificaciones', e.target.value)}
              placeholder="Escribe aquí"
              className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full h-20 resize-none"
              required
            />
          </div>
        </div>

        <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
          <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              Número de Serie
            </div>
          </div>
          <div className="email-wrapper bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
            <input
              type="text"
              placeholder="Escribe aquí"
              className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
            />
          </div>
        </div>

        <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
          <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              Información Adicional
            </div>
          </div>
          <div className="input-form-control-2 bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
            <textarea
              placeholder="Escribe aquí"
              className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full h-20 resize-none"
            />
          </div>
        </div>

        <div className="check-2 flex flex-col items-start self-stretch gap-3 mb-6">
          <div className="title flex items-start self-stretch gap-1">
            <p className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              ¿Tienes propuesta de precio en Argentina?
            </p>
          </div>
          <div className="row-3 flex gap-4">
            <Check
              className="design-component-instance-node"
              status={tienePrecio === true ? "active" : "default"}
              text="Sí"
              onChange={() => handlePrecioChange(true)}
            />
            <Check
              className="design-component-instance-node"
              status={tienePrecio === false ? "active" : "default"}
              text="No"
              onChange={() => handlePrecioChange(false)}
            />
          </div>
        </div>

        {tienePrecio ? (
          <>
            <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
              <div className="title flex items-start self-stretch gap-1">
                <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
                  Rango de Precios
                </div>
              </div>
              <div className="input-form-control-2 bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
                <input
                  type="text"
                  placeholder="Escribe aquí"
                  className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
                />
              </div>
            </div>

            <div className="input flex flex-col items-start self-stretch gap-2 mb-6">
              <div className="title flex items-start self-stretch gap-1">
                <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
                  Adjuntar Presupuestos
                </div>
              </div>
              <div className="email-wrapper bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
                <input
                  type="file"
                  className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
                />
              </div>
              <div className="title flex items-start self-stretch gap-1">
                <p className="form-control-2 font-mobile-helper-text font-[number:var(--mobile-helper-text-font-weight)] text-colortextprimary-text text-[length:var(--mobile-helper-text-font-size)] tracking-[var(--mobile-helper-text-letter-spacing)] leading-[var(--mobile-helper-text-line-height)] [font-style:var(--mobile-helper-text-font-style)]">
                  Formatos permitidos: PDF, JPG, PNG
                </p>
              </div>
            </div>
          </>
        ) : null}

        <div className="flex gap-4 mt-6">
          <ButtonLarge
            type="button"
            onClick={onBack}
            variant="secondary"
            className="flex-1"
            text="Atrás"
          />
          <ButtonLarge
            type="submit"
            variant="primary"
            className="flex-1"
            text="Continuar"
          />
        </div>
      </form>
    </>
  );
};
