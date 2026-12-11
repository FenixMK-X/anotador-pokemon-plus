import { memo } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface LivesDisplayProps {
  current: number;
  max: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
}

export const LivesDisplay = memo(function LivesDisplay({ 
  current, 
  max, 
  size = 'md', 
  showLabel = true,
  label = 'Vidas'
}: LivesDisplayProps) {
  const percentage = max > 0 ? (current / max) * 100 : 0;
  
  const getStatusColor = () => {
    if (percentage > 50) return 'text-success';
    if (percentage > 25) return 'text-warning';
    return 'text-destructive';
  };

  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const iconSizes = {
    sm: 16,
    md: 24,
    lg: 36,
  };

  return (
    <div className="flex flex-col items-center gap-1">
      {showLabel && (
        <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
          {label}
        </span>
      )}
      <div className="flex items-center gap-2">
        <motion.div
          animate={percentage <= 25 ? { scale: [1, 1.15, 1] } : {}}
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          <Heart 
            size={iconSizes[size]} 
            className={`${getStatusColor()} fill-current transition-colors duration-500`} 
          />
        </motion.div>
        <span className={`font-display font-bold tabular-nums ${sizeClasses[size]} ${getStatusColor()} transition-colors duration-500`}>
          {current}
          <span className="text-muted-foreground font-normal">/{max}</span>
        </span>
      </div>
    </div>
  );
});
