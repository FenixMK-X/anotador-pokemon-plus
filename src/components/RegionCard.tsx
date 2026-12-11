import { memo } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Trophy, Swords } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Region, Battle } from '@/types/megalocker';
import { LivesDisplay } from './LivesDisplay';

interface RegionCardProps {
  region: Region;
  battles: Battle[];
  isActive?: boolean;
}

export const RegionCard = memo(function RegionCard({ region, battles, isActive = false }: RegionCardProps) {
  const navigate = useNavigate();
  
  const completedBattles = battles.filter(b => b.completed).length;
  const totalBattles = battles.length;
  const progress = totalBattles > 0 ? (completedBattles / totalBattles) * 100 : 0;
  const isComplete = completedBattles === totalBattles && totalBattles > 0;

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      onClick={() => navigate(`/region/${region.id}`)}
      className={`relative cursor-pointer group overflow-hidden rounded-2xl border bg-[#111116] transition-all duration-200 ${
        isComplete
          ? 'border-emerald-500/35 hover:border-emerald-400/60'
          : isActive
          ? 'border-primary/55 hover:border-primary shadow-[0_8px_24px_-12px_hsl(351_86%_56%/0.4)]'
          : 'border-white/[0.08] hover:border-white/[0.18]'
      }`}
    >
      <div className="relative p-4">
        <div className="flex items-center gap-3.5">
          <div className="text-3xl flex-shrink-0 w-13 h-13 p-2.5 rounded-xl bg-background border border-white/[0.07] flex items-center justify-center">
            {region.icon}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-base sm:text-lg truncate text-foreground">{region.name}</h3>
              {isActive && !isComplete && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-[11px] font-bold text-primary">
                  En curso
                </span>
              )}
              {isComplete && (
                <Trophy size={15} className="text-emerald-400 flex-shrink-0" />
              )}
            </div>
            <p className="text-xs text-muted-foreground truncate mt-0.5">{region.game}</p>

            {/* Progress bar limpia */}
            <div className="mt-2.5 h-2 rounded-full overflow-hidden bg-background border border-white/[0.05]">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`h-full rounded-full ${isComplete ? 'bg-emerald-400' : 'bg-primary'}`}
              />
            </div>

            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <Swords size={12} />
              <span>{completedBattles}/{totalBattles} combates</span>
              <span className="ml-auto text-foreground font-semibold font-mono">{Math.round(progress)}%</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isComplete ? (
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/25">
                ✓ Lista
              </span>
            ) : (
              <LivesDisplay
                current={region.remainingLives}
                max={region.startingLives}
                size="sm"
                showLabel={false}
              />
            )}
            <ChevronRight
              size={18}
              className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
});
