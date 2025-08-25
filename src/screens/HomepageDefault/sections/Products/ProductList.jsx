import React from "react";
import { ButtonMedium } from "../../../../components/ButtonMedium";
import "./ProductList.css";

export const ProductList = ({ category, onBack, onCotizar }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star">★</span>);
    }
    
         if (hasHalfStar) {
       stars.push(<span key="half" className="star">☆</span>);
     }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }
    
    return stars;
  };

  const handleCotizar = (product) => {
    onCotizar(product);
  };

  return (
    <div className="product-list bg-light-background-color flex flex-col items-center justify-center gap-5 px-4 py-0 w-full max-w-[440px] mx-auto">
             <button 
         onClick={onBack}
         className="back-button underline font-mobile-link-mobile font-[number:var(--mobile-link-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-link-mobile-font-size)] text-center tracking-[var(--mobile-link-mobile-letter-spacing)] leading-[var(--mobile-link-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-link-mobile-font-style)] bg-transparent border-none cursor-pointer self-start mb-4"
       >
        ← Volver a categorías
      </button>

      <div className="row flex flex-col items-center self-stretch py-5">
        <div className="main-content flex flex-col items-center self-stretch gap-2.5">
          <div className="section-title font-mobile-h1-mobile font-[number:var(--mobile-h1-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h1-mobile-font-size)] text-center tracking-[var(--mobile-h1-mobile-letter-spacing)] leading-[var(--mobile-h1-mobile-line-height)] [font-style:var(--mobile-h1-mobile-font-style)] self-stretch mt-[-1.00px]">
            {category.name}
          </div>
        </div>
      </div>

      <div className="container flex flex-col items-center self-stretch gap-[30px]">
                 {category.products.map((product) => (
           <div key={product.id} className="card bg-colorbackgroundlight-yellow border border-colorbackgroundyellow-85 rounded-[20px] flex flex-col items-center self-stretch gap-[10px] p-0">
             <div className="row-wrapper flex flex-col items-start self-stretch flex-1">
               <div className="row-2 flex flex-col items-start self-stretch gap-[30px]">
                <div className="carousel-wrapper flex items-center justify-center self-stretch border border-colorbackgroundyellow-85 rounded-t-[20px] overflow-hidden">
                  <div 
                    className="carousel flex-1 h-[276px] rounded-[5px] bg-cover bg-center"
                    style={{ backgroundImage: `url(${product.image})` }}
                  />
                </div>
                
                <div className="col-md-2 flex flex-col items-start self-stretch gap-[22px] p-5">
                  <div className="h font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] [font-style:var(--mobile-h2-mobile-font-style)] self-stretch mt-[-1.00px]">
                    {product.name}
                  </div>
                  
                                     <div className="div-2 flex items-center gap-[10px]">
                     <div className="stars flex gap-1 text-yellow-400">
                       {renderStars(product.rating)}
                     </div>
                     <div className="h-2 font-h-6 font-[number:var(--h-6-font-weight)] text-colortextsecondary-text text-[length:var(--h-6-font-size)] tracking-[var(--h-6-letter-spacing)] leading-[var(--h-6-line-height)] [font-style:var(--h-6-font-style)] whitespace-nowrap">
                       {product.reviews} Reviews
                     </div>
                   </div>
                  
                  <p className="paragraph font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextsecondary-text text-[length:var(--mobile-h3-mobile-font-size)] tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)] self-stretch">
                    {product.description}
                  </p>
                  
                  <div className="hr w-full h-px bg-colorbackgroundyellow-85" />
                  
                  <div className="product-colors flex items-center gap-[10px]">
                    {product.colors.map((color, index) => (
                      <div 
                        key={index}
                        className="ellipse w-[30px] h-[30px] rounded-[15px]"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  
                  <div className="div-2 flex items-center gap-[10px]">
                    <ButtonMedium
                      className="!flex-[0_0_auto]"
                      prop="primary"
                      status="active"
                      text="Cotizar"
                      onClick={() => handleCotizar(product)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
