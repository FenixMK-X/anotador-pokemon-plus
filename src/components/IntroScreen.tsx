import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface IntroScreenProps {
  onComplete: () => void;
}

export function IntroScreen({ onComplete }: IntroScreenProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // La secuencia dura 4.5 segundos en total
    const timer = setTimeout(() => {
      setIsVisible(false); // Inicia el fade out de salida
      setTimeout(onComplete, 1000); // Espera a que termine el fade out para desmontar
    }, 4500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          {/* Texto de presentación */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
            className="mb-8 text-sm md:text-lg font-medium tracking-[0.3em] text-slate-400 uppercase"
          >
            Desarrollado por
          </motion.div>

          {/* Logo animado (Aparece después) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1.5, delay: 1.8, ease: "easeOut" }}
            className="relative w-64 md:w-80"
          >
            {/* Truco CSS: invertimos los colores para que el logo oscuro sobre blanco 
                se convierta en un logo brillante sobre fondo oscuro. Al usar mix-blend-screen,
                el fondo se vuelve transparente e invisible contra el bg-slate-950 */}
            <img 
              src="/fenix-logo.jpg" 
              alt="FenixMK-X Logo" 
              className="w-full h-auto object-contain mix-blend-screen"
              style={{ filter: "invert(1) grayscale(100%) contrast(1.2)" }} 
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
