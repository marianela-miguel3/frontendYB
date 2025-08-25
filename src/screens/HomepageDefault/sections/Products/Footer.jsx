import React from "react";

export const Footer = ({ className, colMd, logo }) => {
  return (
    <div className={`footer ${className}`}>
      <div className="footer-content">
        <img src={logo} alt="Logo" className="footer-logo" />
        <div className="footer-text">
          <p>Yellow Bear Store</p>
          <p>¡Contáctanos!</p>
        </div>
      </div>
    </div>
  );
};
