import React, { useState } from "react";
import { ButtonLarge } from "../../../../components/ButtonLarge";
import { ButtonSmall } from "../../../../components/ButtonSmall";
import { Step1Contacto } from "./Step1Contacto";
import { Step2Detalles } from "./Step2Detalles";
import { Step3Pago } from "./Step3Pago";
import { CotizacionExito } from "./CotizacionExito";
import okIcon from "../../../../assets/ok.svg";

export const Cotizar = ({ product, onBack, onContinue }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Paso 1: Información de contacto
    nombre: "",
    cuit: "",
    email: "",
    telefono: "",
    direccion: "",
    coordenadas: "",
    
    // Paso 2: Detalles del producto
    cantidad: 1,
    especificaciones: "",
    
    // Paso 3: Método de pago
    metodoPago: "",
    comentariosPago: ""
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const handlePrevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmitFinal = () => {
    // Aquí se enviaría la cotización al backend
    console.log("Cotización enviada:", formData);
    setCurrentStep(4); // Ir al paso de éxito
  };

  const handleVolverInicio = () => {
    onBack(); // Volver a la pantalla principal
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1Contacto
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleNextStep}
            onBack={onBack}
          />
        );
      case 2:
        return (
          <Step2Detalles
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleNextStep}
            onBack={handlePrevStep}
          />
        );
      case 3:
        return (
          <Step3Pago
            formData={formData}
            onInputChange={handleInputChange}
            onNext={handleSubmitFinal}
            onBack={handlePrevStep}
          />
        );
      case 4:
        return (
          <CotizacionExito
            onVolverInicio={handleVolverInicio}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="cotizar bg-light-background-color flex flex-col items-start w-full min-h-screen max-w-[440px] mx-auto">
      <div className="mobile-shop-header flex items-center self-stretch bg-light-background-color p-4">
        <button onClick={onBack} className="carousel-control">
          <div className="chevron-left">
            <svg width="16" height="30" viewBox="0 0 16 30" fill="none">
              <path d="M15 1L1 15L15 29" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
        </button>
      </div>

      <div className="mobile-shop-cards flex flex-col items-start self-stretch bg-light-background-color p-4 gap-4">
        <div className="main-content-wrapper flex flex-col items-center self-stretch py-5">
          <div className="main-content flex flex-col items-center self-stretch gap-2.5">
            <div className="section-title font-mobile-h1-mobile font-[number:var(--mobile-h1-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h1-mobile-font-size)] text-center tracking-[var(--mobile-h1-mobile-letter-spacing)] leading-[var(--mobile-h1-mobile-line-height)] [font-style:var(--mobile-h1-mobile-font-style)] self-stretch mt-[-1.00px]">
              Cotización
            </div>
          </div>
        </div>

        <div className="product bg-colorbackgroundlight-yellow rounded-[20px] flex items-center self-stretch p-5">
          <div className="container flex flex-col items-center flex-1">
            <div className="row-2 flex flex-col items-center self-stretch gap-3">
              <div className="col-md-2 flex flex-col items-center self-stretch">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="rectangle self-stretch h-[169.5px] object-cover rounded"
                />
              </div>
              <div className="col-md-2 flex flex-col items-center self-stretch">
                <div className="h-3 font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)] self-stretch mt-[-1.00px] text-center">
                  {product.name}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="main-content flex flex-col items-center self-stretch">
          <button className="h-section-title font-mobile-link-mobile font-[number:var(--mobile-link-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-link-mobile-font-size)] tracking-[var(--mobile-link-mobile-letter-spacing)] leading-[var(--mobile-link-mobile-line-height)] [font-style:var(--mobile-link-mobile-font-style)] self-stretch mt-[-1.00px] text-center underline bg-transparent border-none cursor-pointer">
            Elegir otro producto
          </button>
        </div>

        {/* Progress Indicator */}
        {currentStep < 4 && (
          <div data-status="In Progress" data-step={currentStep} className="w-full inline-flex justify-center items-start">
            <div className="flex-1 h-20 relative bg-black/0">
              <div className="w-24 left-[25.54px] top-[40.80px] absolute text-center justify-center text-zinc-800 text-sm font-semibold font-['Montserrat']">Datos de Contacto</div>
              <div className="w-8 h-8 left-[55px] top-0 absolute bg-neutral-900 rounded-2xl">
                <div className="w-6 h-6 left-[4px] top-[4px] absolute overflow-hidden">
                  <img src={okIcon} alt="✓" className="w-6 h-6" />
                </div>
              </div>
            </div>
            <div className="flex-1 h-20 relative bg-black/0">
              <div className={`w-32 h-[5px] left-[-60.67px] top-[13px] absolute ${currentStep > 1 ? 'bg-neutral-900' : 'bg-black/0'} rounded-[1px]`} />
              <div className="w-36 h-16 left-[8px] top-0 absolute bg-black/0">
                <div className="w-24 left-[27px] top-[41px] absolute text-center justify-center text-zinc-800 text-sm font-semibold font-['Montserrat']">Sobre el Producto</div>
                <div className={`w-8 h-8 left-[55px] top-0 absolute ${currentStep >= 2 ? 'bg-neutral-50 rounded-2xl outline outline-2 outline-offset-[-2px] outline-neutral-900' : 'bg-neutral-50 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300'}`}>
                  <div className="w-2.5 h-5 left-[11.33px] top-[6px] absolute justify-center text-zinc-800 text-sm font-semibold font-['Montserrat']">2</div>
                </div>
              </div>
            </div>
            <div className="flex-1 h-20 relative bg-black/0">
              <div className={`w-28 h-[5px] left-[-52.33px] top-[13px] absolute ${currentStep > 2 ? 'bg-neutral-900' : 'bg-black/0'} rounded-[1px]`} />
              <div className="w-36 h-16 left-[8px] top-0 absolute bg-black/0">
                <div className={`w-20 left-[28.33px] top-[40.80px] absolute text-center justify-center ${currentStep >= 3 ? 'text-zinc-800 text-sm font-semibold' : 'text-black/50 text-sm font-normal'} font-['Montserrat']`}>Método de Pago</div>
                <div className={`w-8 h-8 left-[55px] top-0 absolute ${currentStep >= 3 ? 'bg-neutral-50 rounded-2xl outline outline-2 outline-offset-[-2px] outline-neutral-900' : 'bg-neutral-50 rounded-2xl outline outline-1 outline-offset-[-1px] outline-stone-300'}`}>
                  <div className={`w-2.5 h-5 left-[11.67px] top-[6px] absolute justify-center ${currentStep >= 3 ? 'text-zinc-800' : 'text-zinc-600'} text-sm font-semibold font-['Montserrat']`}>3</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="content flex flex-col items-start self-stretch p-4 gap-8">
        {renderStep()}
      </div>
    </div>
  );
};
