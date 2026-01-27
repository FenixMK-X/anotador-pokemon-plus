import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface LivesDisplayProps {
  current: number;
  max: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  label?: string;
}

export function LivesDisplay({ 
  current, 
  max, 
  size = 'md', 
  showLabel = true,
  label = 'Vidas'
}: LivesDisplayProps) {
  const percentage = (current / max) * 100;
  
  const getStatusColor = () => {
    if (percentage > 50) return 'text-success';
    if (percentage > 25) return 'text-warning';
    return 'text-danger';
  };

  const getGlowClass = () => {
    if (percentage > 50) return '';
    if (percentage > 25) return '';
    return 'animate-pulse-glow glow-danger';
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
      <div className={`flex items-center gap-2 ${getGlowClass()}`}>
        <motion.div
          animate={percentage <= 25 ? { scale: [1, 1.1, 1] } : {}}
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          <Heart 
            size={iconSizes[size]} 
            className={`${getStatusColor()} fill-current`} 
          />
        </motion.div>
        <span className={`font-display font-bold ${sizeClasses[size]} ${getStatusColor()}`}>
          {current}
          <span className="text-muted-foreground font-normal">/{max}</span>
        </span>
      </div>
    </div>
  );
}
