// Precarga los chunks de las páginas principales cuando el hilo principal está
// libre (requestIdleCallback). En mobile, la primera navegación a cada ruta ya
// no espera descarga + parse del chunk: el módulo queda en caché del bundler y
// lazy() lo resuelve casi instantáneamente, evitando flashes de LoadingScreen.
const mainPageLoaders = [
  () => import("@/pages/Dashboard"),
  () => import("@/pages/RegionsPage"),
  () => import("@/pages/RegionDetailPage"),
  () => import("@/pages/ReferenciaPage"),
  () => import("@/pages/PokedexPage"),
  () => import("@/pages/GraveyardPage"),
];

let prefetched = false;

export function prefetchMainRoutes() {
  if (prefetched) return;
  prefetched = true;

  const load = () => {
    // Escalonado: un chunk por idle-period para no competir con interacciones.
    mainPageLoaders.forEach((loader, i) => {
      setTimeout(() => loader().catch(() => {}), i * 250);
    });
  };

  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(load, { timeout: 4000 });
  } else {
    setTimeout(load, 2000);
  }
}
