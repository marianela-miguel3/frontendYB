import React, { useState } from "react";
import { ContainerWrapper } from "./sections/ContainerWrapper";
import { Footer } from "./sections/Footer";
import { Header } from "./sections/Header";
import { Hero } from "./sections/Hero";
import { Instructions } from "./sections/Instructions";
import { Products } from "./sections/Products";
import { Cotizar } from "./sections/Products/Cotizar";

export const HomepageDefault = () => {
  const [showCotizacionDirecta, setShowCotizacionDirecta] = useState(false);

  // Producto genérico para cotización directa
  const productoGenerico = {
    id: "cotizacion-directa",
    name: "Cotización General",
    description: "Cotización para productos y bienes importados",
    price: "Consultar",
    rating: 5.0,
    reviews: 0,
    image: "https://c.animaapp.com/jvso7xd7/img/container@2x.png",
    colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
  };

  const handleIniciarCotizacion = () => {
    setShowCotizacionDirecta(true);
  };

  const handleVolverInicio = () => {
    setShowCotizacionDirecta(false);
  };

  const handleContinueCotizacion = (formData) => {
    console.log("Cotización directa enviada:", formData);
    console.log("Producto genérico:", productoGenerico);
    // Aquí puedes manejar el envío de la cotización
    setShowCotizacionDirecta(false);
  };

  // Si está en modo cotización directa, mostrar el formulario
  if (showCotizacionDirecta) {
    return (
      <Cotizar 
        product={productoGenerico}
        onBack={handleVolverInicio}
        onContinue={handleContinueCotizacion}
      />
    );
  }

  return (
    <div
      className="flex flex-col w-full max-w-[440px] mx-auto items-start gap-5 relative bg-colorbackgroundprimary min-h-screen"
      data-model-id="1:383"
    >
      <Header />
      <Hero onIniciarCotizacion={handleIniciarCotizacion} />
      <Products />
      <Instructions />
      <ContainerWrapper />
      <Footer />
    </div>
  );
};