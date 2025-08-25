import React, { useState } from "react";
import { Card } from "../../../../components/Card";
import { ProductList } from "./ProductList";
import { Cotizar } from "./Cotizar";

export const Products = () => {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProducts, setShowProducts] = useState(false);
  const [showCotizar, setShowCotizar] = useState(false);

  const categories = [
    {
      id: 1,
      name: "Maquinaria Agrícola (Nuevas y Usadas)",
      className: "card-instance",
      products: [
        {
          id: 1,
          name: "Tractor John Deere 5075E",
          description: "Tractor agrícola de 75HP con transmisión PowerReverser",
          price: "$45,000",
          rating: 4.8,
          reviews: 12,
          image: "https://c.animaapp.com/jvso7xd7/img/card-1@2x.png",
          colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
        },
        {
          id: 2,
          name: "Cosechadora New Holland CR",
          description: "Cosechadora automática con sistema de trilla avanzado",
          price: "$120,000",
          rating: 4.9,
          reviews: 8,
          image: "https://c.animaapp.com/jvso7xd7/img/card-2@2x.png",
          colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
        }
      ]
    },
    {
      id: 2,
      name: "Maquinaria para consumo masivo",
      className: "design-component-instance-node",
      products: [
        {
          id: 3,
          name: "Máquina Envasadora Automática",
          description: "Sistema automático de envasado para productos alimenticios",
          price: "$25,000",
          rating: 4.5,
          reviews: 15,
          image: "https://c.animaapp.com/jvso7xd7/img/card-3@2x.png",
          colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
        }
      ]
    },
    {
      id: 3,
      name: "Soluciones Digitales",
      className: "card-2",
      products: [
        {
          id: 4,
          name: "MacBook Air 2017 A1466",
          description: "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.",
          price: "$899",
          rating: 4.7,
          reviews: 10,
          image: "https://c.animaapp.com/jvso7xd7/img/image.png",
          colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
        },
        {
          id: 5,
          name: "iPad Pro 12.9\"",
          description: "Tablet profesional con pantalla Liquid Retina XDR",
          price: "$1,099",
          rating: 4.8,
          reviews: 23,
          image: "https://c.animaapp.com/jvso7xd7/img/carousel-2.png",
          colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
        }
      ]
    },
    {
      id: 4,
      name: "Consumo ABC1 (Mayorista)",
      className: "card-3",
      products: [
        {
          id: 6,
          name: "Smart TV 65\" 4K UHD",
          description: "Televisor inteligente con resolución 4K y Android TV",
          price: "$699",
          rating: 4.6,
          reviews: 45,
          image: "https://c.animaapp.com/jvso7xd7/img/carousel-2-2.png",
          colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
        }
      ]
    },
    {
      id: 5,
      name: "Tecnología Industrial",
      className: "card-4",
      products: [
        {
          id: 7,
          name: "Robot Industrial KUKA",
          description: "Brazo robótico para automatización industrial",
          price: "$85,000",
          rating: 4.9,
          reviews: 7,
          image: "https://c.animaapp.com/jvso7xd7/img/carousel-2-3.png",
          colors: ["#007bff", "#28a745", "#dc3545", "#343a40"]
        }
      ]
    }
  ];

  const displayedCategories = showAllCategories ? categories : categories.slice(0, 3);

  const handleShowMore = () => {
    setShowAllCategories(true);
  };

  const handleShowLess = () => {
    setShowAllCategories(false);
  };

  const handleViewProducts = (category) => {
    console.log("Mostrando productos para la categoría:", category.name);
    setSelectedCategory(category);
    setShowProducts(true);
  };

  const handleCotizar = (product) => {
    console.log("Iniciando cotización para el producto:", product.name);
    setSelectedProduct(product);
    setShowCotizar(true);
  };

  const handleBackToCategories = () => {
    setShowProducts(false);
    setSelectedCategory(null);
  };

  const handleBackToProducts = () => {
    setShowCotizar(false);
    setSelectedProduct(null);
  };

  const handleContinueCotizacion = (formData) => {
    console.log("Datos de cotización:", formData);
    console.log("Producto seleccionado:", selectedProduct);
    // Aquí puedes manejar el envío de la cotización
    alert("¡Cotización enviada con éxito!");
    handleBackToProducts();
  };

  if (showCotizar && selectedProduct) {
    return (
      <Cotizar 
        product={selectedProduct}
        onBack={handleBackToProducts}
        onContinue={handleContinueCotizacion}
      />
    );
  }

  if (showProducts && selectedCategory) {
    return (
      <ProductList 
        category={selectedCategory}
        onBack={handleBackToCategories}
        onCotizar={handleCotizar}
      />
    );
  }

  return (
    <div className="products bg-light-background-color flex flex-col items-center justify-center gap-5 px-4 py-0 w-full max-w-[440px] mx-auto">
      <div className="row flex flex-col items-center self-stretch py-5">
        <div className="main-content flex flex-col items-center self-stretch gap-2.5">
          <div className="section-title font-mobile-h1-mobile font-[number:var(--mobile-h1-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h1-mobile-font-size)] text-center tracking-[var(--mobile-h1-mobile-letter-spacing)] leading-[var(--mobile-h1-mobile-line-height)] [font-style:var(--mobile-h1-mobile-font-style)] self-stretch mt-[-1.00px]">
            Categorías Sugeridas
          </div>

          <p className="paragraph font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-h3-mobile-font-size)] text-center tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)] self-stretch">
            Conoce la variedad de productos que puedes importar
          </p>
        </div>
      </div>

      <div className="container flex flex-col items-center self-stretch gap-[30px]">
        {displayedCategories.map((category) => (
          <Card
            key={category.id}
            className={`${category.className} !self-stretch !w-full`}
            text={category.name}
            onViewProducts={() => handleViewProducts(category)}
          />
        ))}
      </div>

      {!showAllCategories ? (
        <button 
          onClick={handleShowMore}
          className="div underline font-mobile-link-mobile font-[number:var(--mobile-link-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-link-mobile-font-size)] text-center tracking-[var(--mobile-link-mobile-letter-spacing)] leading-[var(--mobile-link-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-link-mobile-font-style)] bg-transparent border-none cursor-pointer"
        >
          Ver más
        </button>
      ) : (
        <button 
          onClick={handleShowLess}
          className="div underline font-mobile-link-mobile font-[number:var(--mobile-link-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-link-mobile-font-size)] text-center tracking-[var(--mobile-link-mobile-letter-spacing)] leading-[var(--mobile-link-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-link-mobile-font-style)] bg-transparent border-none cursor-pointer"
        >
          Ver menos
        </button>
      )}
    </div>
  );
};
