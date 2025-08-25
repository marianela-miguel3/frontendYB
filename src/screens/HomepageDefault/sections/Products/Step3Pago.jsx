import React from "react";
import { ButtonLarge } from "../../../../components/ButtonLarge";

export const Step3Pago = ({ formData, onInputChange, onNext, onBack }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="step-content">
      <div className="main-content-2 flex flex-col items-center self-stretch gap-1">
        <div className="text-wrapper-9 font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-black text-[length:var(--mobile-h2-mobile-font-size)] tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)] self-stretch mt-[-1.00px]">
          Paso 3: Método de Pago
        </div>
        <p className="p font-mobile-helper-text font-[number:var(--mobile-helper-text-font-weight)] text-colortextprimary-text text-[length:var(--mobile-helper-text-font-size)] tracking-[var(--mobile-helper-text-letter-spacing)] leading-[var(--mobile-helper-text-line-height)] [font-style:var(--mobile-helper-text-font-style)] self-stretch">
          Selecciona tu método de pago preferido
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full mt-6">
        <div className="payment-methods space-y-4 mb-6">
          <div className="payment-option bg-colorbackgroundlight-yellow rounded-[20px] p-4">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="metodoPago"
                value="transferencia"
                checked={formData.metodoPago === "transferencia"}
                onChange={(e) => onInputChange('metodoPago', e.target.value)}
                className="w-4 h-4"
              />
              <div>
                <h3 className="font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)]">
                  Transferencia Bancaria
                </h3>
                <p className="font-mobile-helper-text text-colortextsecondary-text">
                  Pago mediante transferencia bancaria directa
                </p>
              </div>
            </div>
          </div>

          <div className="payment-option bg-colorbackgroundlight-yellow rounded-[20px] p-4">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="metodoPago"
                value="efectivo"
                checked={formData.metodoPago === "efectivo"}
                onChange={(e) => onInputChange('metodoPago', e.target.value)}
                className="w-4 h-4"
              />
              <div>
                <h3 className="font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)]">
                  Efectivo
                </h3>
                <p className="font-mobile-helper-text text-colortextsecondary-text">
                  Pago en efectivo al momento de la entrega
                </p>
              </div>
            </div>
          </div>

          <div className="payment-option bg-colorbackgroundlight-yellow rounded-[20px] p-4">
            <div className="flex items-center gap-3">
              <input
                type="radio"
                name="metodoPago"
                value="tarjeta"
                checked={formData.metodoPago === "tarjeta"}
                onChange={(e) => onInputChange('metodoPago', e.target.value)}
                className="w-4 h-4"
              />
              <div>
                <h3 className="font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)]">
                  Tarjeta de Crédito/Débito
                </h3>
                <p className="font-mobile-helper-text text-colortextsecondary-text">
                  Pago con tarjeta de crédito o débito
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="input flex flex-col items-start self-stretch gap-2 mb-6">
          <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              Comentarios adicionales sobre el pago
            </div>
          </div>
          <textarea
            value={formData.comentariosPago || ""}
            onChange={(e) => onInputChange('comentariosPago', e.target.value)}
            placeholder="Agrega cualquier comentario adicional sobre el método de pago..."
            className="w-full p-3 border border-gray-300 rounded-lg font-mobile-body text-colortextprimary-text"
            rows="3"
          />
        </div>

        <div className="buttons flex flex-col items-start self-stretch gap-4">
          <ButtonLarge
            type="submit"
            className="button-large-instance"
            prop="primary"
            status="active"
            text="Enviar Cotización"
            disabled={!formData.metodoPago}
          />
          <ButtonLarge
            type="button"
            onClick={onBack}
            className="button-large-instance"
            prop="secondary"
            status="active"
            text="Atrás"
          />
        </div>
      </form>
    </div>
  );
};
