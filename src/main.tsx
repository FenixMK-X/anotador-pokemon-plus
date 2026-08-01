import { createRoot } from "react-dom/client";
import App from "./App.tsx";

// Local fonts — no network dependency
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/exo-2/400.css";
import "@fontsource/exo-2/500.css";
import "@fontsource/exo-2/600.css";
import "@fontsource/exo-2/700.css";
import "@fontsource/exo-2/800.css";
import "@fontsource/exo-2/900.css";

import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
