import React, { useState } from "react";
import { Breadcrumb } from "./Breadcrumb";
import { ButtonLarge } from "../../../../components/ButtonLarge";
import { Check } from "../../../../components/Check";
import { Footer } from "./Footer";
import "./style.css";

export const CotizarCheck = () => {
  const [tienePrecio, setTienePrecio] = useState(false);

  const handlePrecioChange = (isYes) => {
    setTienePrecio(isYes);
  };

  return (
    <div className="cotizar-check">
      <div className="mobile-shop-header">
        <div className="carousel-control">
          <div className="chevron-left">
            <div className="vector-2">←</div>
          </div>
        </div>
      </div>
      <Breadcrumb
        className="design-component-instance-node"
        status="in-progress"
        step="two"
      />
      <div className="content">
        <div className="section-title-wrapper">
          <div className="section-title">Cotización</div>
        </div>
        <div className="product">
          <div className="container">
            <div className="row-2">
              <div className="col-md-2">
                <div className="rectangle">Product Image</div>
              </div>
              <div className="col-md-2">
                <div className="h-2">MacBook Air 2017 A1466</div>
              </div>
            </div>
          </div>
        </div>
        <div className="section-title-wrapper">
          <div className="h-section-title">Elegir otro producto</div>
        </div>
      </div>
      <div className="form">
        <div className="main-content">
          <div className="text-wrapper-8">Sobre el Producto</div>
          <p className="p">Los campos marcados con * son obligatorios</p>
        </div>
        <div className="input">
          <div className="title">
            <div className="form-control">Descripción General *</div>
          </div>
          <div className="input-form-control">
            <div className="email">Escribe aquí</div>
          </div>
        </div>
        <div className="input">
          <div className="title">
            <div className="form-control">Número de Serie</div>
          </div>
          <div className="email-wrapper">
            <div className="email">Escribe aquí</div>
          </div>
        </div>
        <div className="input">
          <div className="title">
            <div className="form-control">Información Adicional</div>
          </div>
          <div className="input-form-control-2">
            <div className="email">Escribe aquí</div>
          </div>
        </div>
        <div className="check-2">
          <div className="title">
            <p className="form-control">
              ¿Tienes propuesta de precio en Argentina?
            </p>
          </div>
          <div className="row-3">
            <Check
              className="design-component-instance-node"
              radioButtonStatus="selected"
              status="default"
              text="Sí"
              onClick={() => handlePrecioChange(true)}
            />
            <Check
              className="design-component-instance-node"
              radioButtonStatus="default"
              status="default"
              text="No"
              onClick={() => handlePrecioChange(false)}
            />
          </div>
        </div>
        {tienePrecio && (
          <>
            <div className="input">
              <div className="title">
                <div className="form-control">Rango de Precios</div>
              </div>
              <div className="input-form-control-2">
                <div className="email">Escribe aquí</div>
              </div>
            </div>
            <div className="input">
              <div className="title">
                <div className="form-control">Adjuntar Presupuestos</div>
              </div>
              <div className="email-wrapper">
                <div className="email">Selecciona un archivo</div>
              </div>
              <div className="title">
                <p className="form-control-2">Formatos permitidos: PDF, JPG, PNG</p>
              </div>
            </div>
          </>
        )}
        <div className="buttons">
          <ButtonLarge
            className="button-large-instance"
            prop="primary"
            status="active"
            text="Continuar"
          />
          <ButtonLarge
            className="button-large-instance"
            prop="secondary"
            status="active"
            text="Cancelar"
          />
        </div>
      </div>
      <Footer
        className="footer-instance"
        colMd="col-md-6-2.svg"
        logo="logo-2.svg"
      />
    </div>
  );
};
