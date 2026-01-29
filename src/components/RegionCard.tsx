import React, { forwardRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Trophy, Swords, Minus, Heart, Check, MoreVertical } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Region, Battle } from '@/types/megalocker';
import { LivesDisplay } from './LivesDisplay';
import { useMegalocker } from '@/contexts/MegalockerContext';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface RegionCardProps {
  region: Region;
  battles: Battle[];
}

export const RegionCard = forwardRef<HTMLDivElement, RegionCardProps>(
  function RegionCard({ region, battles }, ref) {
    const navigate = useNavigate();
    const { loseLife, toggleBattleComplete, globalState } = useMegalocker();
    const [isOpen, setIsOpen] = useState(false);
    
    const completedBattles = battles.filter(b => b.completed).length;
    const totalBattles = battles.length;
    const progress = totalBattles > 0 ? (completedBattles / totalBattles) * 100 : 0;
    const isComplete = completedBattles === totalBattles && totalBattles > 0;
    
    const pendingBattles = battles.filter(b => !b.completed);

    const handleLoseLife = async (e: React.MouseEvent) => {
      e.stopPropagation();
      await loseLife(region.id);
    };

    const handleToggleBattle = async (e: React.MouseEvent, battleId: string) => {
      e.stopPropagation();
      await toggleBattleComplete(battleId);
    };

    const handleCardClick = () => {
      if (!isOpen) {
        navigate(`/region/${region.id}`);
      }
    };

    return (
      <motion.div
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleCardClick}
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
          
          {/* Lives & Quick Actions */}
          <div className="flex items-center gap-2">
            <LivesDisplay 
              current={region.remainingLives} 
              max={region.startingLives} 
              size="sm"
              showLabel={false}
            />
            
            {/* Quick Action Popover */}
            <Popover open={isOpen} onOpenChange={setIsOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  <MoreVertical size={18} className="text-muted-foreground" />
                </Button>
              </PopoverTrigger>
              
              <PopoverContent 
                className="w-80 p-4" 
                side="top" 
                align="end"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{region.icon}</span>
                      <div>
                        <h4 className="font-display font-bold">{region.name}</h4>
                        <p className="text-xs text-muted-foreground">{region.game}</p>
                      </div>
                    </div>
                    <LivesDisplay 
                      current={region.remainingLives} 
                      max={region.startingLives} 
                      size="sm"
                      showLabel={false}
                    />
                  </div>
                  
                  {/* Lose Life Button */}
                  <Button
                    variant="destructive"
                    size="sm"
                    className="w-full flex items-center justify-center gap-2"
                    onClick={handleLoseLife}
                    disabled={globalState.isMegalockerLost}
                  >
                    <Minus size={16} />
                    <Heart size={16} />
                    <span>Perder Vida</span>
                  </Button>
                  
                  {/* Pending Battles */}
                  {pendingBattles.length > 0 ? (
                    <div>
                      <h5 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Combates Pendientes ({pendingBattles.length})
                      </h5>
                      <ScrollArea className="h-32">
                        <div className="space-y-1 pr-2">
                          {pendingBattles.map((battle) => (
                            <div 
                              key={battle.id}
                              className="flex items-center justify-between p-2 rounded-md bg-secondary/50 hover:bg-secondary transition-colors"
                            >
                              <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium truncate">{battle.name}</p>
                                <p className="text-xs text-muted-foreground">Nv. {battle.maxLevel}</p>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 flex-shrink-0 text-success hover:text-success hover:bg-success/20"
                                onClick={(e) => handleToggleBattle(e, battle.id)}
                              >
                                <Check size={16} />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>
                  ) : (
                    <div className="text-center py-2">
                      <Trophy className="mx-auto text-primary mb-1" size={24} />
                      <p className="text-sm text-muted-foreground">¡Todos los combates completados!</p>
                    </div>
                  )}
                </div>
              </PopoverContent>
            </Popover>
            
            <ChevronRight 
              size={20} 
              className="text-muted-foreground group-hover:text-primary transition-colors" 
            />
          </div>
        </div>
      </motion.div>
    );
  }
);
