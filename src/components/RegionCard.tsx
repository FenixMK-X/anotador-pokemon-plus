import { motion } from 'framer-motion';
import { ChevronRight, Trophy, Swords } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Region, Battle } from '@/types/megalocker';
import { LivesDisplay } from './LivesDisplay';

interface RegionCardProps {
  region: Region;
  battles: Battle[];
}

export function RegionCard({ region, battles }: RegionCardProps) {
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
      className={`glass-card-elevated p-4 cursor-pointer group relative overflow-hidden ${isComplete ? 'glow-gold' : ''}`}
    >
      {/* Subtle gradient overlay for completed regions */}
      {isComplete && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-primary/4" />
      )}
      
      <div className="relative flex items-center gap-4">
        {/* Region Icon with background */}
        <div className="text-3xl flex-shrink-0 w-14 h-14 rounded-2xl bg-secondary/80 flex items-center justify-center border border-border/30">
          {region.icon}
        </div>
        
        {/* Region Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-bold text-lg truncate">{region.name}</h3>
            {isComplete && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              >
                <Trophy size={16} className="text-primary flex-shrink-0" />
              </motion.div>
            )}
          </div>
          <p className="text-sm text-muted-foreground truncate">{region.game}</p>
          
          {/* Progress bar */}
          <div className="mt-2.5 h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`h-full rounded-full ${isComplete ? 'gradient-gold' : 'bg-primary/70'}`}
            />
          </div>
          
          {/* Battle count */}
          <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
            <Swords size={12} />
            <span>{completedBattles}/{totalBattles} combates</span>
            <span className="ml-auto text-primary/80 font-semibold">{Math.round(progress)}%</span>
          </div>
        </div>
        
        {/* Lives & Arrow */}
        <div className="flex items-center gap-3">
          {isComplete ? (
            <span className="text-xs font-bold text-primary bg-primary/15 px-3 py-1.5 rounded-full border border-primary/20">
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
            className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" 
          />
        </div>
      </div>
    </motion.div>
  );
}
