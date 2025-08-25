import React, { useState } from "react";
import { ButtonLarge } from "../../../../components/ButtonLarge";
import { ButtonSmall } from "../../../../components/ButtonSmall";
import { LocationPicker } from "../../../../components/LocationPicker/LocationPicker";

export const Step1Contacto = ({ formData, onInputChange, onNext, onBack }) => {
  const [showMap, setShowMap] = useState(false);
  const [locationData, setLocationData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  const handleOpenMap = () => {
    setShowMap(true);
  };

  const handleCloseMap = () => {
    setShowMap(false);
  };

  const handleLocationSelect = (location) => {
    setLocationData(location);
    // Actualizar el campo de dirección con las coordenadas o dirección
    const locationText = location.address || `Coordenadas: ${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`;
    onInputChange('direccion', locationText);
    // También guardar las coordenadas en formData si es necesario
    onInputChange('coordenadas', `${location.lat},${location.lng}`);
  };

  return (
    <>
      <div className="main-content-2 flex flex-col items-center self-stretch gap-1">
        <div className="text-wrapper-9 font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-black text-[length:var(--mobile-h2-mobile-font-size)] tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)] self-stretch mt-[-1.00px]">
          Datos de Contacto
        </div>
        <p className="p font-mobile-helper-text font-[number:var(--mobile-helper-text-font-weight)] text-colortextprimary-text text-[length:var(--mobile-helper-text-font-size)] tracking-[var(--mobile-helper-text-letter-spacing)] leading-[var(--mobile-helper-text-line-height)] [font-style:var(--mobile-helper-text-font-style)] self-stretch">
          Los campos marcados con * son obligatorios
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full">
        <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
          <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              Nombre o razón social *
            </div>
          </div>
          <div className="input-form-control bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
            <input
              type="text"
              value={formData.nombre}
              onChange={(e) => onInputChange('nombre', e.target.value)}
              placeholder="Escribe tu nombre"
              className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
              required
            />
          </div>
        </div>

        <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
          <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              CUIT/CUIL (Argentina) *
            </div>
          </div>
          <div className="input-form-control bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
            <input
              type="text"
              value={formData.cuit}
              onChange={(e) => onInputChange('cuit', e.target.value)}
              placeholder="Escribe tu CUIT/CUIL"
              className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
              required
            />
          </div>
        </div>

        <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
                     <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              Correo electrónico *
            </div>
          </div>
          <div className="input-form-control bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
            <input
              type="email"
              value={formData.email}
              onChange={(e) => onInputChange('email', e.target.value)}
              placeholder="Escribe tu mail"
              className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
              required
            />
          </div>
        </div>

        <div className="input flex flex-col items-start self-stretch gap-2 mb-4">
          <div className="title flex items-start self-stretch gap-1">
            <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
              Teléfono *
            </div>
          </div>
          <div className="input-form-control bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
            <input
              type="tel"
              value={formData.telefono}
              onChange={(e) => onInputChange('telefono', e.target.value)}
              placeholder="Escribe tu teléfono"
              className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
              required
            />
          </div>
        </div>

        <div className="input-2 flex flex-col items-start self-stretch gap-3 mb-6">
          <div className="input flex flex-col items-start self-stretch gap-2">
            <div className="title flex items-start self-stretch gap-1">
              <div className="form-control font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
                Dirección de entrega *
              </div>
            </div>
            <div className="input-form-control bg-colorbackgroundprimary border border-colorstrokegray rounded-[5px] p-4 self-stretch">
              <input
                type="text"
                value={formData.direccion}
                onChange={(e) => onInputChange('direccion', e.target.value)}
                placeholder="Escribe tu dirección"
                className="email font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)] bg-transparent border-none outline-none w-full"
                required
              />
            </div>
          </div>
          <ButtonSmall
            className="design-component-instance-node"
            prop="secondary"
            status="active"
            text="Seleccionar en el mapa"
            onClick={handleOpenMap}
          />
        </div>

        <div className="buttons flex flex-col items-start self-stretch gap-6">
          <ButtonLarge
            type="submit"
            className="button-large-instance"
            prop="primary"
            status="active"
            text="Siguiente"
          />
          <ButtonLarge
            type="button"
            onClick={onBack}
            className="button-large-instance"
            prop="secondary"
            status="active"
            text="Cancelar"
          />
        </div>
      </form>

      {/* Location Picker Modal */}
      {showMap && (
        <LocationPicker
          onLocationSelect={handleLocationSelect}
          onClose={handleCloseMap}
          initialLocation={locationData}
        />
      )}
    </>
  );
};
