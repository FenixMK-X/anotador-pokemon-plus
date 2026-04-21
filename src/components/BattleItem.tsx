import { motion } from 'framer-motion';
import { Check, Medal, Crown, Star, Shield, Flame, Swords } from 'lucide-react';
import { Battle, BattleCategory, BATTLE_CATEGORY_COLORS } from '@/types/megalocker';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { cn } from '@/lib/utils';

const BATTLE_CATEGORY_ICONS: Record<BattleCategory, React.ReactNode> = {
  gym: <Medal size={16} className="text-primary" />,
  dominant: <Flame size={16} className="text-warning" />,
  kahuna: <Star size={16} className="text-accent" />,
  elite: <Shield size={16} className="text-success" />,
  champion: <Crown size={16} className="text-primary" />,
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
  onToggle: () => void;
  onChallenge?: () => void; // Only set in Dual mode
}

export function BattleItem({ battle, onToggle, onChallenge }: BattleItemProps) {
  const { globalState } = useMegalocker();
  const CategoryIcon = BATTLE_CATEGORY_ICONS[battle.category];
  const displayLevel = globalState.difficulty === 'normal'
    ? Math.round(battle.maxLevel / 1.5)
    : battle.maxLevel;

  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      onClick={onToggle}
      className={cn(
        "glass-card p-4 cursor-pointer transition-all duration-300 border-l-[3px]",
        CATEGORY_BORDER_COLORS[battle.category],
        battle.completed && "opacity-50 border-l-success/40"
      )}
    >
      <div className="flex items-center gap-4">
        {/* Completion checkbox */}
        <motion.div 
          className={cn(
            "w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300",
            battle.completed 
              ? "bg-success border-success shadow-[0_0_10px_hsl(142_71%_45%/0.3)]" 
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
              <Check size={18} className="text-success-foreground" />
            </motion.div>
          )}
        </motion.div>
        
        {/* Battle Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {CategoryIcon}
            <span className={cn(
              "font-semibold truncate transition-all duration-300",
              battle.completed && "line-through text-muted-foreground"
            )}>
              {battle.name}
            </span>
          </div>
        </div>
        
        {/* Max Level Badge */}
        <div className={cn(
          "px-3 py-1 rounded-full text-sm font-bold border flex-shrink-0 transition-all duration-300",
          BATTLE_CATEGORY_COLORS[battle.category],
          battle.completed && "opacity-60"
        )}>
          Nv.{displayLevel}
        </div>

        {/* ⚔️ Challenge button (Dual mode only) */}
        {onChallenge && (
          <button
            onClick={(e) => { e.stopPropagation(); onChallenge(); }}
            title="Reto 1v1 con tu compañero"
            className="flex-shrink-0 w-9 h-9 rounded-xl bg-warning/15 hover:bg-warning/25 border border-warning/40 text-warning flex items-center justify-center active:scale-90 transition-all"
            aria-label="Iniciar reto de batalla"
          >
            <Swords size={16} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
