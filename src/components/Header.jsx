import React from "react";
import logo from "../assets/logo.svg";

const Header = () => {
  return (
    <header className="w-full bg-gradient-to-r from-[rgba(255,201,56,0.8)] to-[#FFF0C7] flex items-center justify-center py-3">
      <div className="navbar-brand flex items-center justify-center w-full px-5">
        <div className="content flex flex-col items-center justify-center gap-1 flex-1">
          {/* Logo */}
          <img className="img self-stretch flex-[0_0_auto] relative w-16 h-16 mx-auto" alt="Logo" src={logo} />

          <div className="row flex items-end justify-center pb-1 self-stretch flex-[0_0_auto]">
            <div className="text-wrapper font-mobile-h2-mobile font-[number:var(--mobile-h2-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h2-mobile-font-size)] text-center tracking-[var(--mobile-h2-mobile-letter-spacing)] leading-[var(--mobile-h2-mobile-line-height)] whitespace-nowrap [font-style:var(--mobile-h2-mobile-font-style)] mr-2">
              Yellow Bear Store S.A
            </div>

            {/* Mask group icon - será reemplazado con imagen real */}
            <div className="mask-group aspect-[0.97] h-[36.16px] relative w-[35px] bg-yellow-600 rounded"></div>
          </div>

          <p className="div self-stretch font-mobile-h3-mobile font-[number:var(--mobile-h3-mobile-font-weight)] text-colortextprimary-text text-[length:var(--mobile-h3-mobile-font-size)] text-center tracking-[var(--mobile-h3-mobile-letter-spacing)] leading-[var(--mobile-h3-mobile-line-height)] [font-style:var(--mobile-h3-mobile-font-style)]">
            Somos COMEX. Pensamos COMEX. Hacemos COMEX
          </p>

          {/* Row icon - será reemplazado con imagen real */}
          <div className="img self-stretch flex-[0_0_auto] relative w-full">
            <div className="w-6 h-6 bg-yellow-500 rounded-full mx-auto mt-2"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
