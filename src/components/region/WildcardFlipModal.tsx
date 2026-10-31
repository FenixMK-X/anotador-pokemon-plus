import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { useMegalocker } from '@/contexts/MegalockerContext';

interface WildcardFlipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function WildcardFlipModal({ isOpen, onClose }: WildcardFlipModalProps) {
  const navigate = useNavigate();
  const { useWildcard: triggerWildcard } = useMegalocker();
  const [isFlipping, setIsFlipping] = useState(false);
  const [wildcardResult, setWildcardResult] = useState<{ effect: 'revive' | 'extra_capture' | 'random_egg' | 'shiny_charm' } | null>(null);

  const handleClose = () => {
    // Reset state when closing
    setTimeout(() => {
      setWildcardResult(null);
      setIsFlipping(false);
    }, 300);
    onClose();
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/95 backdrop-blur-xl pb-28 sm:pb-16 overflow-y-auto">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm flex flex-col items-center justify-center my-auto"
          >
            {/* Elegant Circular Close Button */}
            {!isFlipping && (
              <button
                onClick={handleClose}
                aria-label="Cerrar modal de comodín"
                className="absolute -top-12 right-0 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-muted-foreground hover:text-white transition-all active:scale-90 shadow-md backdrop-blur-md"
              >
                <X className="w-5 h-5" />
              </button>
            )}

            <div className="text-center mb-6">
              <h2 className="font-display text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary drop-shadow-md">
                Comodín Misterioso
              </h2>
              <p className="text-muted-foreground mt-2 font-medium text-sm">
                {wildcardResult ? '¡Este es tu premio!' : 'Toca la carta para revelar tu premio'}
              </p>
            </div>

            {/* The Flip Card Container */}
            <div
              className="relative w-64 h-96 [perspective:1000px] cursor-pointer group select-none"
              role="button"
              tabIndex={0}
              aria-label="Revelar comodín"
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && !isFlipping && !wildcardResult) {
                  e.preventDefault();
                  (e.currentTarget as HTMLDivElement).click();
                }
              }}
              onClick={async () => {
                if (isFlipping || wildcardResult) return;
                setIsFlipping(true);
                const result = await triggerWildcard();
                if (result) {
                  setTimeout(() => {
                    setWildcardResult(result);
                    setIsFlipping(false);
                    const desc = 'Guardado en tu inventario de la región';
                    if (result.effect === 'revive') {
                      toast.success('¡Has ganado un Revivir!', { icon: '✨', description: desc, duration: 3500 });
                    } else if (result.effect === 'extra_capture') {
                      toast.success('¡Has ganado una Captura Extra!', { icon: '🎯', description: desc, duration: 3500 });
                    } else if (result.effect === 'random_egg') {
                      toast.success('¡Has ganado un Huevo Random!', { icon: '🥚', description: desc, duration: 3500 });
                    } else if (result.effect === 'shiny_charm') {
                      toast.success('¡Has ganado un Pokémon Shiny!', { icon: '✨', description: desc, duration: 3500 });
                    }
                  }, 600);
                } else {
                  setIsFlipping(false);
                  handleClose();
                  toast.error('No tienes comodines.');
                }
              }}
            >
              <motion.div
                className="w-full h-full relative"
                style={{ transformStyle: 'preserve-3d' }}
                animate={{ rotateY: wildcardResult ? 180 : 0 }}
                transition={{ duration: 0.8, type: 'spring', stiffness: 60, damping: 15 }}
              >
                {/* Front of card (Hidden state) - Fades out completely once revealed to eliminate 3D ghosting */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br from-accent to-primary shadow-[0_0_30px_rgba(var(--accent),0.5)] border-2 border-white/20 flex flex-col items-center justify-center overflow-hidden transition-opacity duration-300 ${
                    wildcardResult ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(0deg)',
                  }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.25),transparent_65%)]" />
                  <Sparkles className="w-24 h-24 text-white opacity-90 mb-4 animate-pulse drop-shadow-md" />
                  <span className="text-6xl drop-shadow-lg">❓</span>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out" />
                </div>

                {/* Back of card (Revealed state) - Opaque slate-900 backing with zero transparency bleed */}
                <div
                  className={`absolute inset-0 rounded-2xl bg-slate-900 border-2 border-primary/40 flex flex-col items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.15)] transition-opacity duration-300 ${
                    wildcardResult ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.08),transparent_70%)]" />
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: wildcardResult ? 1 : 0 }}
                    transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                    className="flex flex-col items-center px-4 text-center z-10"
                  >
                    {wildcardResult?.effect === 'revive' && (
                      <>
                        <div className="w-24 h-24 rounded-full bg-yellow-500/20 border border-yellow-500/50 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(234,179,8,0.4)]">
                          <Heart className="w-14 h-14 text-yellow-400 fill-yellow-400 animate-pulse" />
                        </div>
                        <h3 className="font-display font-black text-2xl text-yellow-400 leading-tight">Revivir Pokémon</h3>
                        <p className="text-xs text-muted-foreground mt-2 max-w-[210px] leading-relaxed">
                          Revive a un compañero caído en combate desde el Cementerio.
                        </p>
                      </>
                    )}
                    {wildcardResult?.effect === 'extra_capture' && (
                      <>
                        <div className="w-24 h-24 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                          <span className="text-5xl">🎯</span>
                        </div>
                        <h3 className="font-display font-black text-2xl text-green-400 leading-tight">Captura Extra</h3>
                        <p className="text-xs text-muted-foreground mt-2 max-w-[210px] leading-relaxed">
                          Te permite atrapar un Pokémon adicional en cualquier ruta o zona.
                        </p>
                      </>
                    )}
                    {wildcardResult?.effect === 'random_egg' && (
                      <>
                        <div className="w-24 h-24 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                          <span className="text-5xl">🥚</span>
                        </div>
                        <h3 className="font-display font-black text-2xl text-purple-400 leading-tight">Huevo Random</h3>
                        <p className="text-xs text-muted-foreground mt-2 max-w-[210px] leading-relaxed">
                          Eclosiona un huevo misterioso con una especie sorpresa para tu equipo.
                        </p>
                      </>
                    )}
                    {wildcardResult?.effect === 'shiny_charm' && (
                      <>
                        <div className="w-24 h-24 rounded-full bg-sky-500/20 border border-sky-500/50 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(14,165,233,0.4)]">
                          <span className="text-5xl">✨</span>
                        </div>
                        <h3 className="font-display font-black text-2xl text-sky-400 leading-tight">Pokémon Shiny</h3>
                        <p className="text-xs text-muted-foreground mt-2 max-w-[210px] leading-relaxed">
                          Otorga la bendición variocolor a un miembro de tu equipo o caja.
                        </p>
                      </>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Action Buttons after reveal - Centered, comfortable max-width, elevated from bottom bar */}
            <AnimatePresence>
              {wildcardResult && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6 flex flex-col gap-2.5 w-full max-w-xs"
                >
                  {wildcardResult.effect === 'revive' && (
                    <Button
                      size="lg"
                      className="w-full bg-yellow-500 text-yellow-950 hover:bg-yellow-400 font-bold text-base shadow-lg active:scale-95 transition-transform"
                      onClick={() => {
                        handleClose();
                        navigate('/graveyard', { state: { reviveMode: 'revives' } });
                      }}
                    >
                      Ir al Cementerio Ahora
                    </Button>
                  )}
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full border-white/20 hover:bg-white/10 text-foreground font-semibold active:scale-95 transition-transform"
                    onClick={handleClose}
                  >
                    Guardar para más tarde
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
