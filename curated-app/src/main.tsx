import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../old/Website/index.css";
import App from "../../old/Website/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
