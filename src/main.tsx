import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./globals.css";
import "./App.css";
import "./Curve.css";
import "./Portfolio.css";
import "./MoShowcase.css";
import "./Branding.css";
import "./SectionCopy.css";
import "./Polish.css";
import "./SocialButtons.css";
import "./ReferenceMarquee.css";

const root = document.getElementById("root")!;

if (root.hasChildNodes()) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
