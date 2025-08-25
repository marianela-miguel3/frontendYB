import React from "react";

export const Check = ({ 
  className, 
  status = "default", 
  text = "", 
  onClick,
  radioButtonStatus = "default",
  name,
  checked,
  onChange
}) => {
  const isChecked = status === "active" || checked;

  const handleClick = () => {
    const newChecked = !isChecked;
    if (onClick) {
      onClick(newChecked);
    }
    if (onChange) {
      onChange(newChecked);
    }
  };

  return (
    <div 
      className={`check flex items-center gap-2 cursor-pointer ${className}`}
      onClick={handleClick}
    >
      <div className={`check-box w-5 h-5 border-2 rounded-sm flex items-center justify-center ${
        isChecked 
          ? "bg-colorprimary border-colorprimary" 
          : "bg-white border-colorstrokegray"
      }`}>
        {isChecked && (
          <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
            <path d="M1 4.5L4.5 8L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
      {text && (
        <span className="text font-mobile-body font-[number:var(--mobile-body-font-weight)] text-colortextprimary-text text-[length:var(--mobile-body-font-size)] tracking-[var(--mobile-body-letter-spacing)] leading-[var(--mobile-body-line-height)] [font-style:var(--mobile-body-font-style)]">
          {text}
        </span>
      )}
    </div>
  );
};
