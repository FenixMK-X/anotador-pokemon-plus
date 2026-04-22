import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { registerSW } from "virtual:pwa-register";

createRoot(document.getElementById("root")!).render(<App />);

// ─────────────────────────────────────────────────────────────
// Service Worker: auto-update silencioso
// ─────────────────────────────────────────────────────────────
// Detecta entornos de preview (iframe de Lovable) y desregistra
// cualquier SW existente para no servir builds cacheados durante
// el desarrollo. En producción registra el SW con polling cada
// 60 segundos y recarga automáticamente cuando hay nueva versión.

const isInIframe = (() => {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
})();

const isPreviewHost =
  typeof window !== "undefined" &&
  (window.location.hostname.includes("id-preview--") ||
    window.location.hostname.includes("lovableproject.com") ||
    window.location.hostname.includes("lovable.app") === false &&
      window.location.hostname !== "localhost" &&
      window.location.hostname.endsWith(".lovable.dev"));

if (isPreviewHost || isInIframe) {
  // Limpia cualquier SW que estuviera registrado previamente en
  // contextos donde no debe estar activo (preview / editor).
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then((regs) => {
      regs.forEach((r) => r.unregister());
    });
  }
} else if ("serviceWorker" in navigator) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      // Hay una nueva versión esperando. Como skipWaiting+clientsClaim
      // están activos, basta con activar y recargar.
      updateSW(true).then(() => {
        // Pequeño delay para que el SW tome control antes de recargar.
        setTimeout(() => window.location.reload(), 100);
      });
    },
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      // Polling cada 60 s para detectar nuevos despliegues mientras
      // la app está abierta (sin esperar a un cierre/apertura completo).
      const POLL_MS = 60_000;
      setInterval(() => {
        registration.update().catch(() => {});
      }, POLL_MS);
      // También chequea cada vez que la pestaña vuelve a primer plano.
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") {
          registration.update().catch(() => {});
        }
      });
      window.addEventListener("online", () => {
        registration.update().catch(() => {});
      });
    },
  });
}
