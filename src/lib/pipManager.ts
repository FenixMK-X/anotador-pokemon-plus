// Administrador de Document Picture-in-Picture (PiP) para Modo Overlay Flotante
// Permite abrir una ventana del sistema operativo siempre visible (Always-on-Top)
// sobre cualquier emulador (mGBA, Desmume, Citra, Ryujinx, etc.) en PC.

export interface PipWindowOptions {
  width?: number;
  height?: number;
}

let activePipWindow: Window | null = null;

export function isDocumentPipSupported(): boolean {
  return typeof window !== 'undefined' && 'documentPictureInPicture' in window;
}

export function getActivePipWindow(): Window | null {
  return activePipWindow;
}

export function closeActivePipWindow(): void {
  if (activePipWindow && !activePipWindow.closed) {
    activePipWindow.close();
  }
  activePipWindow = null;
}

/**
 * Copia todas las hojas de estilo y etiquetas <style> del documento principal al PiP
 * para que Tailwind CSS, fuentes personalizadas y estilos se rendericen idénticos.
 */
export function copyStylesToPipWindow(targetDoc: Document): void {
  // Copiar links de estilos externos (CSS, Google Fonts)
  Array.from(document.styleSheets).forEach((styleSheet) => {
    try {
      if (styleSheet.href) {
        const newLinkEl = document.createElement('link');
        newLinkEl.rel = 'stylesheet';
        newLinkEl.href = styleSheet.href;
        targetDoc.head.appendChild(newLinkEl);
      } else if (styleSheet.cssRules) {
        const newStyleEl = document.createElement('style');
        Array.from(styleSheet.cssRules).forEach((rule) => {
          newStyleEl.appendChild(document.createTextNode(rule.cssText));
        });
        targetDoc.head.appendChild(newStyleEl);
      }
    } catch {
      // Ignorar reglas con restricciones CORS si las hubiera
    }
  });

  // Copiar etiquetas <style> en el head
  const headStyles = document.head.querySelectorAll('style');
  headStyles.forEach((style) => {
    targetDoc.head.appendChild(style.cloneNode(true));
  });

  // Configurar fondo oscuro y tipografía base en el body del PiP
  targetDoc.documentElement.classList.add('dark');
  targetDoc.body.style.margin = '0';
  targetDoc.body.style.padding = '0';
  targetDoc.body.style.backgroundColor = '#070b12';
  targetDoc.body.style.color = '#f1f5f9';
  targetDoc.body.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  targetDoc.body.style.overflowX = 'hidden';
}

/**
 * Solicita una ventana de Document Picture-in-Picture.
 * Si no está soportado por el navegador (ej: Firefox), usa fallback con window.open('/hud').
 */
export async function openPipWindow(options: PipWindowOptions = {}): Promise<Window | null> {
  const width = options.width || 380;
  const height = options.height || 620;

  // Si ya hay una ventana activa, la enfocamos
  if (activePipWindow && !activePipWindow.closed) {
    activePipWindow.focus();
    return activePipWindow;
  }

  if (isDocumentPipSupported()) {
    try {
      const pipAPI = (window as unknown as { documentPictureInPicture: { requestWindow: (opts: { width: number; height: number }) => Promise<Window> } }).documentPictureInPicture;
      const pipWin = await pipAPI.requestWindow({
        width,
        height
      });

      copyStylesToPipWindow(pipWin.document);
      activePipWindow = pipWin;

      pipWin.addEventListener('pagehide', () => {
        activePipWindow = null;
      });

      return pipWin;
    } catch (err) {
      console.warn('[PiP] Error al abrir Document Picture-in-Picture nativo, usando fallback:', err);
    }
  }

  // Fallback: Ventana popup compacta desacoplada
  const left = window.screen.availWidth - width - 20;
  const top = 40;
  const popup = window.open(
    '/hud',
    'MegalockerMiniHUD',
    `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=no,toolbar=no,menubar=no,location=no`
  );

  if (popup) {
    activePipWindow = popup;
    popup.focus();
  }

  return popup;
}
