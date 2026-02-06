import { motion } from 'framer-motion';
import { Check, Medal, Crown, Star, Shield, Flame } from 'lucide-react';
import { Battle, BattleCategory, BATTLE_CATEGORY_COLORS } from '@/types/megalocker';
import { cn } from '@/lib/utils';

// Icons for each battle category
const BATTLE_CATEGORY_ICONS: Record<BattleCategory, React.ReactNode> = {
  gym: <Medal size={16} className="text-primary" />,
  dominant: <Flame size={16} className="text-warning" />,
  kahuna: <Star size={16} className="text-accent" />,
  elite: <Shield size={16} className="text-success" />,
  champion: <Crown size={16} className="text-primary" />,
};

interface BattleItemProps {
  battle: Battle;
  onToggle: () => void;
}

export function BattleItem({ battle, onToggle }: BattleItemProps) {
  const CategoryIcon = BATTLE_CATEGORY_ICONS[battle.category];

  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
      className={cn(
        "glass-card p-4 cursor-pointer transition-all",
        battle.completed && "opacity-60"
      )}
    >
      <div className="flex items-center gap-4">
        {/* Completion checkbox */}
        <div 
          className={cn(
            "w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all",
            battle.completed 
              ? "bg-success border-success" 
              : "border-muted-foreground/30 hover:border-primary"
          )}
        >
          {battle.completed && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <Check size={18} className="text-success-foreground" />
            </motion.div>
          )}
        </div>
        
        {/* Battle Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {CategoryIcon}
            <span className={cn(
              "font-semibold truncate",
              battle.completed && "line-through text-muted-foreground"
            )}>
              {battle.name}
            </span>
          </div>
        </div>
        
        {/* Max Level Badge */}
        <div className={cn(
          "px-3 py-1 rounded-full text-sm font-medium border flex-shrink-0",
          BATTLE_CATEGORY_COLORS[battle.category]
        )}>
          Nv. {battle.maxLevel}
        </div>
      </div>
    </motion.div>
  );
}
