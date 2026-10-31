import { memo } from 'react';
import { motion } from 'framer-motion';
import { Check, Medal, Crown, Star, Shield, Flame } from 'lucide-react';
import { Battle, BattleCategory, Difficulty, BATTLE_CATEGORY_COLORS } from '@/types/megalocker';
import type { RandomizerTrainerTeam } from '@/types/randomizer';
import { cn } from '@/lib/utils';

const BATTLE_CATEGORY_ICONS: Record<BattleCategory, React.ReactNode> = {
  gym: <Medal size={16} className="text-primary shrink-0" />,
  dominant: <Flame size={16} className="text-warning shrink-0" />,
  kahuna: <Star size={16} className="text-accent shrink-0" />,
  elite: <Shield size={16} className="text-success shrink-0" />,
  champion: <Crown size={16} className="text-primary shrink-0" />,
};

const CATEGORY_BORDER_COLORS: Record<BattleCategory, string> = {
  gym: 'border-l-primary/60',
  dominant: 'border-l-warning/60',
  kahuna: 'border-l-accent/60',
  elite: 'border-l-success/60',
  champion: 'border-l-primary/60',
};

interface BattleItemProps {
  battle: Battle;
  difficulty: Difficulty;
  onToggle: (battleId: string) => void;
  isNext?: boolean;
  trainerTeam?: RandomizerTrainerTeam | null;
}

// Memoized: only re-renders when this specific battle (or difficulty/isNext) changes
export const BattleItem = memo(function BattleItem({ battle, difficulty, onToggle, isNext = false, trainerTeam }: BattleItemProps) {
  const CategoryIcon = BATTLE_CATEGORY_ICONS[battle.category];
  const displayLevel = difficulty === 'normal'
    ? Math.round(battle.maxLevel / 1.5)
    : battle.maxLevel;

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={() => onToggle(battle.id)}
      className={cn(
        "glass-card p-3.5 sm:p-4 cursor-pointer transition-all duration-300 border-l-[3px] scroll-mt-28",
        CATEGORY_BORDER_COLORS[battle.category],
        battle.completed && "opacity-50 border-l-success/40",
        isNext && !battle.completed && "ring-1 ring-amber-400/50 shadow-[0_4px_20px_-4px_rgba(245,158,11,0.25)] bg-gradient-to-r from-amber-500/[0.08] to-transparent"
      )}
    >
      <div className="flex items-center gap-3.5 sm:gap-4">
        {/* Completion checkbox */}
        <motion.div 
          className={cn(
            "w-7 h-7 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300",
            battle.completed 
              ? "bg-success border-success shadow-[0_0_10px_hsl(142_71%_45%/0.3)]" 
              : isNext
              ? "border-primary bg-primary/10 shadow-[0_0_10px_hsl(45_93%_58%/0.25)]"
              : "border-muted-foreground/30 hover:border-primary hover:shadow-[0_0_8px_hsl(45_93%_58%/0.2)]"
          )}
          whileHover={!battle.completed ? { scale: 1.1 } : {}}
        >
          {battle.completed && (
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <Check size={16} className="text-success-foreground" />
            </motion.div>
          )}
        </motion.div>
        
        {/* Battle Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <div className="flex items-center gap-1.5 min-w-0">
              {CategoryIcon}
              <span className={cn(
                "font-semibold text-sm sm:text-base truncate transition-all duration-300",
                battle.completed && "line-through text-muted-foreground"
              )}>
                {battle.name}
              </span>
            </div>
            {isNext && !battle.completed && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-[10px] font-bold text-amber-300 uppercase tracking-wider flex-shrink-0 shadow-[0_0_10px_rgba(245,158,11,0.25)]">
                <Flame size={12} className="text-amber-400 fill-amber-400 animate-pulse shrink-0" />
                Siguiente
              </span>
            )}
          </div>

          {/* Randomizer Log Trainer Team Overlay */}
          {trainerTeam && trainerTeam.pokemon && trainerTeam.pokemon.length > 0 && (
            <div className="flex items-center gap-1 mt-1.5 overflow-x-auto pb-0.5 hide-scrollbar">
              <span className="text-[9px] text-amber-400 font-bold font-mono shrink-0 flex items-center gap-0.5">
                🎲 Log:
              </span>
              {trainerTeam.pokemon.map((p, pIdx) => (
                <div 
                  key={pIdx} 
                  className="flex items-center gap-1 bg-black/40 border border-amber-500/25 px-1.5 py-0.5 rounded text-[10px] shrink-0"
                  title={`${p.species} Nv.${p.level} • Habilidad: ${p.ability || 'N/A'}${p.heldItem ? ` • Objeto: ${p.heldItem}` : ''}`}
                >
                  <span className="font-semibold text-white/90">{p.species}</span>
                  <span className="text-[9px] text-amber-400 font-mono font-bold">Nv.{p.level}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Max Level Badge */}
        <div className={cn(
          "px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold border flex-shrink-0 transition-all duration-300",
          BATTLE_CATEGORY_COLORS[battle.category],
          battle.completed && "opacity-60"
        )}>
          Nv.{displayLevel}
        </div>
      </div>
    </motion.div>
  );
});
