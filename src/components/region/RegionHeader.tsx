import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Heart, Minus, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LivesDisplay } from '@/components/LivesDisplay';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Region, GlobalState, INITIAL_GLOBAL_LIVES } from '@/types/megalocker';
import { useMegalocker } from '@/contexts/MegalockerContext';

interface RegionHeaderProps {
  region: Region;
  progress: number;
  isRegionComplete: boolean;
  isUnilocker: boolean;
  globalState: GlobalState;
  onBack?: () => void;
  onLoseLife: () => Promise<void>;
  disabled: boolean;
}

export function RegionHeader({
  region,
  progress,
  isRegionComplete,
  isUnilocker,
  globalState,
  onLoseLife,
  disabled
}: RegionHeaderProps) {
  const [showLoseLifeDialog, setShowLoseLifeDialog] = useState(false);
  const { setAlolaVariant } = useMegalocker();
  const alolaVariant = globalState.alolaVariant ?? 'normal';

  const handleLoseLife = async () => {
    setShowLoseLifeDialog(false);
    await onLoseLife();
  };

  return (
    <>
      {/* Cabecera unificada de Región + Progreso + Vidas */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card-elevated p-5 space-y-4"
      >
        <div className="flex items-center gap-4">
          <div className="text-3xl w-14 h-14 rounded-2xl bg-background border border-white/[0.08] flex items-center justify-center shrink-0">
            {region.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h1 className="font-display text-2xl font-extrabold text-foreground">{region.name}</h1>
              <span className="text-sm font-bold text-primary font-mono">{progress}%</span>
            </div>
            <p className="text-muted-foreground text-xs sm:text-sm truncate">
              {region.id === 'alola' && alolaVariant === 'expanded'
                ? 'Pokémon US/UL Expandido (Gen 8–9)'
                : region.game}
            </p>
            {region.id === 'alola' && (
              <div className="mt-2 inline-flex items-center rounded-xl bg-background p-0.5 border border-white/[0.08] text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setAlolaVariant('normal')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    alolaVariant === 'normal'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Normal (Gen 7)
                </button>
                <button
                  type="button"
                  onClick={() => setAlolaVariant('expanded')}
                  className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                    alolaVariant === 'expanded'
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Expandida (Gen 8–9)
                </button>
              </div>
            )}
            <div className="mt-2.5 h-2 bg-background rounded-full overflow-hidden border border-white/[0.06]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`h-full rounded-full ${isRegionComplete ? 'bg-emerald-400' : 'bg-primary'}`}
              />
            </div>
          </div>
        </div>

        <div className="pt-3.5 border-t border-white/[0.06]">
          {isRegionComplete ? (
            <div className="flex items-center justify-center gap-3 py-2">
              <Trophy className="text-primary" size={24} />
              <span className="font-display font-extrabold text-lg text-primary">
                ¡Región Completada!
              </span>
              <Trophy className="text-primary" size={24} />
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-6">
                  <LivesDisplay
                    current={region.remainingLives}
                    max={region.startingLives}
                    size="md"
                    label={isUnilocker ? 'Vidas' : 'Región'}
                  />
                  {!isUnilocker && (
                    <>
                      <div className="h-9 w-px bg-white/[0.08]" />
                      <LivesDisplay
                        current={globalState.totalLives}
                        max={INITIAL_GLOBAL_LIVES}
                        size="md"
                        label="Globales"
                      />
                    </>
                  )}
                </div>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowLoseLifeDialog(true)}
                  disabled={disabled}
                  aria-label="Perder una vida"
                  title="Perder una vida"
                  className="flex items-center gap-2 rounded-xl font-semibold active:scale-95 cursor-pointer"
                >
                  <Minus size={15} />
                  <Heart size={15} />
                </Button>
              </div>

              <div className="mt-3 flex items-start gap-2 text-xs text-muted-foreground bg-background/80 border border-white/[0.05] rounded-xl p-2.5">
                <Shield size={14} className="flex-shrink-0 mt-0.5 text-primary/70" />
                <span>
                  {isUnilocker
                    ? `Tienes ${region.remainingLives} vidas restantes. Si llegan a 0, pierdes el reto.`
                    : region.remainingLives > 0
                      ? `Las vidas se descuentan primero de la región (${region.remainingLives} restantes)`
                      : 'Las vidas de la región agotadas. Se descuentan de las globales.'}
                </span>
              </div>
            </>
          )}
        </div>
      </motion.div>

      {/* Lose Life Confirmation Dialog */}
      <AlertDialog open={showLoseLifeDialog} onOpenChange={setShowLoseLifeDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Perder una vida?</AlertDialogTitle>
            <AlertDialogDescription>
              {isUnilocker
                ? `Se descontará de tus vidas (${region.remainingLives} restantes).`
                : region.remainingLives > 0 
                  ? `Se descontará de las vidas de ${region.name} (${region.remainingLives} restantes).`
                  : `Se descontará de las vidas globales (${globalState.totalLives} restantes).`
              }
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleLoseLife} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Perder vida
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
