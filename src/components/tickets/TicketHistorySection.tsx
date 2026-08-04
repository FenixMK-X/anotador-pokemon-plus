import { motion } from 'framer-motion';
import { Target, Trophy, Clock } from 'lucide-react';
import { PrizeHistoryEntry, RouletteStats } from '@/types/megalocker';

interface TicketHistorySectionProps {
  prizeHistory: PrizeHistoryEntry[];
  rouletteStats: RouletteStats;
}

export function TicketHistorySection({ prizeHistory, rouletteStats }: TicketHistorySectionProps) {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="grid grid-cols-2 gap-3 mt-4"
      >
        <div className="glass-card p-4 text-center">
          <Target size={20} className="mx-auto mb-1 text-primary opacity-80" />
          <div className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Tiradas</div>
          <div className="font-display font-bold text-2xl">{rouletteStats.totalSpins}</div>
        </div>
        <div className="glass-card p-4 text-center">
          <Trophy size={20} className="mx-auto mb-1 text-warning opacity-80" />
          <div className="text-sm text-muted-foreground uppercase tracking-widest mb-1">Épicos</div>
          <div className="font-display font-bold text-2xl text-warning">{rouletteStats.epicPrizesWon}</div>
        </div>
      </motion.div>

      {prizeHistory.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card-elevated p-6 mt-6"
        >
          <h3 className="font-display font-bold text-sm uppercase tracking-widest text-muted-foreground/80 flex items-center gap-2 mb-4">
            <Clock size={16} />
            Últimos Premios
          </h3>
          <div className="space-y-2">
            {prizeHistory.slice(0, 5).map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5">
                <div className="flex items-center gap-3">
                  <span className="text-xl">
                    {entry.prize.tier === 'god' ? '👑' : entry.prize.tier === 'premium' ? '🌟' : '🎟️'}
                  </span>
                  <div>
                    <div className="font-bold text-sm">{entry.prize.name.replace(/\+/g, '')}</div>
                    <div className="text-xs text-muted-foreground">{entry.prize.description.replace(/\+/g, '')}</div>
                  </div>
                </div>
                <div className="text-[10px] text-muted-foreground/60 whitespace-nowrap">
                  {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </>
  );
}
