import React from "react";
import { ButtonLarge } from "../../../../components/ButtonLarge";

export const Step3Confirmacion = ({ formData, product, onInputChange, onConfirm, onBack }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(formData);
  };

  return (
    <div className="step-content">
      <div className="main-content-2 flex flex-col items-center self-stretch gap-1">
        <div className="text-wrapper-9 font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-black text-[length:var(--mobile-h2-mobile-font-size)] tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)] self-stretch mt-[-1.00px]">
          Paso 3: Confirmación
        </div>
        <p className="p font-mobile-helper-text font-[number:var(--mobile-helper-text-font-weight)] text-colortextprimary-text text-[length:var(--mobile-helper-text-font-size)] tracking-[var(--mobile-helper-text-letter-spacing)] leading-[var(--mobile-helper-text-line-height)] [font-style:var(--mobile-helper-text-font-style)] self-stretch">
          Revisa los datos antes de enviar tu cotización
        </p>
      </div>

      <div className="w-full mt-6">
        {/* Resumen del Producto */}
        <div className="product-summary bg-colorbackgroundlight-yellow rounded-[20px] p-4 mb-6">
          <h3 className="font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] mb-2">
            Producto Seleccionado
          </h3>
          <div className="flex items-center gap-3">
            <img 
              src={product.image} 
              alt={product.name}
              className="w-16 h-16 object-cover rounded"
            />
            <div>
              <p className="font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextprimary-text">
                {product.name}
              </p>
              <p className="font-mobile-helper-text text-colortextsecondary-text">
                Precio: {product.price}
              </p>
            </div>
          </div>
        </div>

        {/* Resumen de Datos de Contacto */}
        <div className="contact-summary bg-colorbackgroundlight-yellow rounded-[20px] p-4 mb-6">
          <h3 className="font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] mb-2">
            Datos de Contacto
          </h3>
          <div className="space-y-2">
            <p><strong>Nombre:</strong> {formData.nombre}</p>
            <p><strong>CUIT/CUIL:</strong> {formData.cuit}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Teléfono:</strong> {formData.telefono}</p>
            <p><strong>Dirección:</strong> {formData.direccion}</p>
          </div>
        </div>

        {/* Resumen de Detalles del Producto */}
        <div className="details-summary bg-colorbackgroundlight-yellow rounded-[20px] p-4 mb-6">
          <h3 className="font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] mb-2">
            Detalles Adicionales
          </h3>
          <div className="space-y-2">
            <p><strong>Cantidad:</strong> {formData.cantidad}</p>
            <p><strong>Especificaciones:</strong> {formData.especificaciones || "No especificadas"}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="w-full">
          <div className="input flex flex-col items-start self-stretch gap-2 mb-6">
            <div className="title flex items-start self-stretch gap-1">
              <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
                Acepto los términos y condiciones *
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.terminosAceptados}
                onChange={(e) => onInputChange('terminosAceptados', e.target.checked)}
                required
                className="w-4 h-4"
              />
              <label className="font-mobile-body text-colortextsecondary-text">
                He leído y acepto los términos y condiciones
              </label>
            </div>
          </div>

          <div className="buttons flex flex-col items-start self-stretch gap-4">
            <ButtonLarge
              type="submit"
              className="button-large-instance"
              prop="primary"
              status="active"
              text="Confirmar Cotización"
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
    </div>
  );
};
