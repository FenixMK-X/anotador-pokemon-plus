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
      {/* Header with gradient */}
      <motion.div 
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-1 pb-2"
      >
        <div className="flex items-center gap-4">
          <div className="text-4xl w-16 h-16 rounded-2xl bg-secondary/80 flex items-center justify-center border border-border/30">
            {region.icon}
          </div>
          <div className="flex-1">
            <h1 className="font-display text-2xl font-extrabold">{region.name}</h1>
            <p className="text-muted-foreground text-sm">
              {region.id === 'alola' && alolaVariant === 'expanded'
                ? 'Pokémon US/UL Expandido (Gen 8–9)'
                : region.game}
            </p>
            {region.id === 'alola' && (
              <div className="mt-2 inline-flex items-center rounded-xl bg-secondary/80 p-0.5 border border-border/40 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setAlolaVariant('normal')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    alolaVariant === 'normal'
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Normal (Gen 7)
                </button>
                <button
                  type="button"
                  onClick={() => setAlolaVariant('expanded')}
                  className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                    alolaVariant === 'expanded'
                      ? 'bg-accent text-accent-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Expandida (Gen 8–9)
                </button>
              </div>
            )}
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full ${isRegionComplete ? 'gradient-gold' : 'bg-primary/70'}`}
                />
              </div>
              <span className="text-xs font-bold text-primary">{progress}%</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lives Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card-elevated p-4"
      >
        {isRegionComplete ? (
          <motion.div 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="flex items-center justify-center gap-3 py-3"
          >
            <Trophy className="text-primary" size={28} />
            <span className="font-display font-extrabold text-xl text-primary">
              ¡Región Completada!
            </span>
            <Trophy className="text-primary" size={28} />
          </motion.div>
        ) : (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <LivesDisplay 
                  current={region.remainingLives} 
                  max={region.startingLives} 
                  size="md"
                  label={isUnilocker ? 'Vidas' : 'Región'}
                />
                {!isUnilocker && (
                  <>
                    <div className="h-10 w-px bg-border/30" />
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
                className="flex items-center gap-2 rounded-xl active:scale-95"
              >
                <Minus size={16} />
                <Heart size={16} />
              </Button>
            </div>
            
            <div className="mt-3 flex items-start gap-2 text-xs text-muted-foreground bg-secondary/50 rounded-lg p-2.5">
              <Shield size={14} className="flex-shrink-0 mt-0.5 text-primary/60" />
              <span>
                {isUnilocker
                  ? `Tienes ${region.remainingLives} vidas restantes. Si llegan a 0, pierdes el reto.`
                  : region.remainingLives > 0 
                    ? `Las vidas se descuentan primero de la región (${region.remainingLives} restantes)`
                    : 'Las vidas de la región agotadas. Se descuentan de las globales.'
                }
              </span>
            </div>
          </>
        )}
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
