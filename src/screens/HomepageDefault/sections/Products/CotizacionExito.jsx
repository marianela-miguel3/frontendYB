import React from "react";
import confirmacionImg from "../../../../assets/confirmacion.png";

export const CotizacionExito = ({ onVolverInicio }) => {
  return (
    <div style={{
      width: "100%",
      minHeight: "100vh",
      background: "#FEFEFE",
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "flex-start",
      display: "inline-flex"
    }}>
      <div style={{
        alignSelf: "stretch",
        flex: "1 1 0",
        paddingLeft: "20px",
        paddingRight: "20px",
        paddingTop: "16px",
        paddingBottom: "16px",
        background: "#FFF7E0",
        overflow: "hidden",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "16px",
        display: "flex"
      }}>
        <div style={{
          alignSelf: "stretch",
          overflow: "hidden",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          display: "flex"
        }}>
                     <div style={{
             alignSelf: "stretch",
             overflow: "hidden",
             flexDirection: "column",
             justifyContent: "flex-start",
             alignItems: "center",
             gap: "40px",
             display: "flex"
           }}>
             <img 
               style={{
                 width: "120px",
                 height: "124px",
                 maxWidth: "100%"
               }}
               src={confirmacionImg} 
               alt="Icono de confirmación"
             />
                         <div style={{
               alignSelf: "stretch",
               textAlign: "center",
               color: "#292B32",
               fontSize: "clamp(24px, 6vw, 36px)",
               fontFamily: "Montserrat",
               fontWeight: "800",
               lineHeight: "1.2",
               letterSpacing: "0.40px",
               wordWrap: "break-word"
             }}>
               ¡Cotización en Proceso!
             </div>
                         <div style={{
               alignSelf: "stretch",
               textAlign: "center",
               color: "#292B32",
               fontSize: "clamp(18px, 4.5vw, 28px)",
               fontFamily: "Montserrat",
               fontWeight: "600",
               lineHeight: "1.3",
               letterSpacing: "0.20px",
               wordWrap: "break-word"
             }}>
               Recibimos tu propuesta y nos comunicaremos en los próximos días
             </div>
             <div style={{
               alignSelf: "stretch",
               textAlign: "center",
               color: "#292B32",
               fontSize: "clamp(18px, 4.5vw, 28px)",
               fontFamily: "Montserrat",
               fontWeight: "600",
               lineHeight: "1.3",
               letterSpacing: "0.20px",
               wordWrap: "break-word"
             }}>
               ¡Gracias por elegirnos!
             </div>
                         <div 
               data-prop="Primary" 
               data-status="Active" 
               style={{
                 width: "100%",
                 maxWidth: "360px",
                 paddingLeft: "20px",
                 paddingRight: "20px",
                 paddingTop: "16px",
                 paddingBottom: "16px",
                 background: "#171717",
                 overflow: "hidden",
                 borderRadius: "8px",
                 flexDirection: "column",
                 justifyContent: "flex-start",
                 alignItems: "center",
                 gap: "10px",
                 display: "flex",
                 cursor: "pointer"
               }}
               onClick={onVolverInicio}
             >
              <div style={{
                textAlign: "center",
                color: "#F3F3F3",
                fontSize: "16px",
                fontFamily: "Montserrat",
                fontWeight: "700",
                lineHeight: "24px",
                letterSpacing: "0.20px",
                wordWrap: "break-word"
              }}>
                Volver al inicio
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
