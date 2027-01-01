import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/sora";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import { App } from "./App";
import { printConsoleEasterEgg } from "./utils/consoleEasterEgg";

printConsoleEasterEgg();

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("Root element #root not found");
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
