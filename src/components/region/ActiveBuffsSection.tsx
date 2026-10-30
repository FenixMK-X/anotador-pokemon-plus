import { motion } from 'framer-motion';
import { Minus } from 'lucide-react';
import { ActiveBuffs } from '@/types/megalocker';

interface ActiveBuffsSectionProps {
  isUnilocker: boolean;
  activeBuffs: { key: keyof ActiveBuffs; emoji: string; label: string; leagueOnly?: boolean }[];
  buffs: ActiveBuffs;
  onUseBuff: (key: keyof ActiveBuffs, label: string) => Promise<void>;
}

export function ActiveBuffsSection({ isUnilocker, activeBuffs, buffs, onUseBuff }: ActiveBuffsSectionProps) {
  const visibleBuffs = activeBuffs.filter(b => isUnilocker ? b.key !== 'wildcards' : true);

  if (visibleBuffs.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.18 }}
      className="glass-card p-4 space-y-3"
    >
      <h3 className="font-display font-bold text-xs uppercase tracking-wider text-muted-foreground">
        Bonificaciones activas
      </h3>
      <div className="space-y-2">
        {visibleBuffs.map(buff => (
          <div key={buff.key} className="flex items-center justify-between bg-secondary/30 rounded-lg p-2.5">
            <div className="flex items-center gap-2">
              <span className="text-lg">{buff.emoji}</span>
              <span className="text-sm font-medium">{buff.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full text-sm">
                {buffs[buff.key]}
              </span>
              <button
                onClick={() => onUseBuff(buff.key, buff.label)}
                aria-label={`Usar ${buff.label}`}
                title={`Usar ${buff.label}`}
                className="w-7 h-7 rounded-lg bg-destructive/15 text-destructive flex items-center justify-center active:scale-90 transition-transform hover:bg-destructive/25"
              >
                <Minus size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
