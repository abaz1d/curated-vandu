import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "../../Website/index.css";
import App from "../../Website/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
