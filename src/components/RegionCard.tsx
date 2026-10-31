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
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/region/${region.id}`)}
      className={`relative cursor-pointer group overflow-hidden rounded-2xl border transition-all duration-300 ${
        isComplete 
          ? 'border-primary/25' 
          : isActive
          ? 'border-primary/60 ring-1 ring-primary/40'
          : 'border-border/30 hover:border-border/50'
      }`}
      style={{
        background: isComplete
          ? 'linear-gradient(135deg, hsl(45 93% 58% / 0.06) 0%, hsl(222 47% 13%) 40%, hsl(222 47% 11%) 100%)'
          : isActive
          ? 'linear-gradient(135deg, hsl(45 93% 58% / 0.08) 0%, hsl(222 47% 15%) 40%, hsl(222 47% 11%) 100%)'
          : 'linear-gradient(135deg, hsl(222 47% 14%) 0%, hsl(222 47% 10%) 100%)',
        boxShadow: isComplete
          ? '0 4px 24px -4px hsl(45 93% 58% / 0.15), inset 0 1px 0 hsl(45 93% 58% / 0.08)'
          : isActive
          ? '0 4px 24px -4px hsl(45 93% 58% / 0.25), inset 0 1px 0 hsl(45 93% 58% / 0.15)'
          : '0 4px 24px -4px hsl(222 47% 4% / 0.5), inset 0 1px 0 hsl(210 40% 96% / 0.03)',
      }}
    >
      <div className="relative p-4">
        <div className="flex items-center gap-4">
          <motion.div 
            className="text-3xl flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center border border-border/20"
            style={{
              background: 'linear-gradient(135deg, hsl(222 47% 18%) 0%, hsl(222 47% 14%) 100%)',
            }}
            whileHover={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.4 }}
          >
            {region.icon}
          </motion.div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-lg truncate">{region.name}</h3>
              {isActive && !isComplete && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-bold text-primary uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                  En curso
                </span>
              )}
              {isComplete && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Trophy size={16} className="text-primary flex-shrink-0 drop-shadow-sm" />
                </motion.div>
              )}
            </div>
            <p className="text-xs text-muted-foreground truncate">{region.game}</p>
            
            {/* Progress bar */}
            <div className="mt-2.5 h-2 rounded-full overflow-hidden" style={{ background: 'hsl(222 30% 16%)' }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{
                  background: isComplete
                    ? 'linear-gradient(90deg, hsl(45 93% 58%), hsl(38 92% 50%))'
                    : 'linear-gradient(90deg, hsl(45 93% 58% / 0.6), hsl(45 93% 58% / 0.8))',
                }}
              />
            </div>
            
            <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
              <Swords size={12} />
              <span>{completedBattles}/{totalBattles} combates</span>
              <span className="ml-auto text-primary/80 font-semibold">{Math.round(progress)}%</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {isComplete ? (
              <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20">
                ✓ Completada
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
              size={20} 
              className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200" 
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
});
