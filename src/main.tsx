import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { injectSpeedInsights } from '@vercel/speed-insights';

import { toast } from "sonner";

// Global handler for IndexedDB/Storage errors
window.addEventListener('unhandledrejection', (event) => {
  const err = event.reason;
  if (err?.name === 'QuotaExceededError' || err?.message?.toLowerCase().includes('database') || err?.message?.toLowerCase().includes('indexeddb') || err?.message?.toLowerCase().includes('storage')) {
    toast.error('Error de almacenamiento', {
      description: 'No se pudo guardar. ¿Estás en modo incógnito o sin espacio libre?',
      duration: 8000,
    });
  }
});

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

injectSpeedInsights();

createRoot(document.getElementById("root")!).render(<App />);
