import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import "./App.css";
import "./Curve.css";
import "./Examples.css";
import "./Portfolio.css";
import "./MoShowcase.css";
import "./Branding.css";

createRoot(document.getElementById("root")!).render(<App />);
