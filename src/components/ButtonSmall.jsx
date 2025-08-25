import React from "react";

export const ButtonSmall = ({ className, prop, status, text, onClick }) => {
  return (
    <button
      className={`button-small ${className} ${prop} ${status}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
};
