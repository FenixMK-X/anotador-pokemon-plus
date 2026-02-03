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
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => navigate(`/region/${region.id}`)}
      className="glass-card p-4 cursor-pointer group relative overflow-hidden"
    >
      {/* Background glow for completed regions */}
      {isComplete && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
      )}
      
      <div className="relative flex items-center gap-4">
        {/* Region Icon */}
        <div className="text-3xl flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
          {region.icon}
        </div>
        
        {/* Region Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-display font-bold text-lg truncate">{region.name}</h3>
            {isComplete && (
              <Trophy size={16} className="text-primary flex-shrink-0" />
            )}
          </div>
          <p className="text-sm text-muted-foreground truncate">{region.game}</p>
          
          {/* Progress bar */}
          <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className={`h-full rounded-full ${isComplete ? 'gradient-gold' : 'bg-primary/60'}`}
            />
          </div>
          
          {/* Battle count */}
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Swords size={12} />
            <span>{completedBattles}/{totalBattles} combates</span>
          </div>
        </div>
        
        {/* Lives & Arrow */}
        <div className="flex items-center gap-3">
          {isComplete ? (
            <span className="text-xs font-semibold text-primary bg-primary/20 px-2 py-1 rounded-full">
              Completada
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
            className="text-muted-foreground group-hover:text-primary transition-colors" 
          />
        </div>
      </div>
    </motion.div>
  );
}
