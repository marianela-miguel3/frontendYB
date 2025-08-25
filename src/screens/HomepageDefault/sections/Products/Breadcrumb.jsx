import React, { useState } from "react";

export const Breadcrumb = ({ className, status, step }) => {
  return (
    <div className={`breadcrumb ${className}`}>
      <div className={`step ${status === "in-progress" ? "active" : ""}`}>
        Step {step}
      </div>
    </div>
  );
};
