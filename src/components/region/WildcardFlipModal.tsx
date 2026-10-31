import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-sm flex flex-col items-center justify-center"
          >
            {!isFlipping && !wildcardResult && (
              <button
                onClick={handleClose}
                aria-label="Cerrar"
                className="absolute -top-12 right-0 p-2 text-muted-foreground hover:text-foreground transition-colors active:scale-95"
              >
                Cerrar
              </button>
            )}

            <div className="text-center mb-8">
              <h2 className="font-display text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary drop-shadow-md">
                Comodín Misterioso
              </h2>
              <p className="text-muted-foreground mt-2 font-medium">
                {wildcardResult ? '¡Este es tu premio!' : 'Toca la carta para revelar tu premio'}
              </p>
            </div>

            {/* The Flip Card */}
            <div
              className="relative w-64 h-96 perspective-1000 cursor-pointer group"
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
                className="w-full h-full relative preserve-3d"
                animate={{ rotateY: wildcardResult ? 180 : 0 }}
                transition={{ duration: 0.8, type: 'spring', stiffness: 60, damping: 15 }}
              >
                {/* Front of card (Hidden state) */}
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-gradient-to-br from-accent/90 to-primary/90 shadow-[0_0_30px_rgba(var(--accent),0.5)] border-2 border-white/20 flex flex-col items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_60%)]" />
                  <Sparkles className="w-24 h-24 text-white opacity-80 mb-4 animate-pulse" />
                  <span className="text-6xl">❓</span>
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-1000 ease-in-out" />
                </div>

                {/* Back of card (Revealed state) */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl glass-card-elevated border-2 border-white/30 flex flex-col items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.2)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent_70%)]" />
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: wildcardResult ? 1 : 0 }}
                    transition={{ delay: 0.3, type: "spring", bounce: 0.5 }}
                    className="flex flex-col items-center"
                  >
                    {wildcardResult?.effect === 'revive' && (
                      <>
                        <div className="w-28 h-28 rounded-full bg-yellow-500/20 border border-yellow-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(234,179,8,0.4)]">
                          <Heart className="w-16 h-16 text-yellow-400 fill-yellow-400" />
                        </div>
                        <h3 className="font-display font-black text-2xl text-yellow-400 text-center px-4 leading-tight">Revivir Pokémon</h3>
                      </>
                    )}
                    {wildcardResult?.effect === 'extra_capture' && (
                      <>
                        <div className="w-28 h-28 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                          <span className="text-6xl">🎯</span>
                        </div>
                        <h3 className="font-display font-black text-2xl text-green-400 text-center px-4 leading-tight">Captura Extra</h3>
                      </>
                    )}
                    {wildcardResult?.effect === 'random_egg' && (
                      <>
                        <div className="w-28 h-28 rounded-full bg-purple-500/20 border border-purple-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                          <span className="text-6xl">🥚</span>
                        </div>
                        <h3 className="font-display font-black text-2xl text-purple-400 text-center px-4 leading-tight">Huevo Random</h3>
                      </>
                    )}
                    {wildcardResult?.effect === 'shiny_charm' && (
                      <>
                        <div className="w-28 h-28 rounded-full bg-sky-500/20 border border-sky-500/50 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(14,165,233,0.4)]">
                          <span className="text-6xl">✨</span>
                        </div>
                        <h3 className="font-display font-black text-2xl text-sky-400 text-center px-4 leading-tight">Pokémon Shiny</h3>
                      </>
                    )}
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Action Buttons after reveal */}
            <AnimatePresence>
              {wildcardResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="mt-8 flex flex-col gap-3 w-full"
                >
                  {wildcardResult.effect === 'revive' && (
                    <Button
                      size="lg"
                      className="w-full bg-yellow-500 text-yellow-950 hover:bg-yellow-400 font-bold text-lg"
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
                    className="w-full border-white/20 hover:bg-white/10"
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
    </AnimatePresence>
  );
}
