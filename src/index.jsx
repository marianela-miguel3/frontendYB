import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HomepageDefault } from "./screens/HomepageDefault";

createRoot(document.getElementById("app")).render(
  <StrictMode>
    <HomepageDefault />
  </StrictMode>,
);
