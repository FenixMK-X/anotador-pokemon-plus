import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { ReactNode } from 'react';

interface ModeCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  tags: string[];
  colorClass: 'primary' | 'accent';
  onClick: () => void;
}

export function ModeCard({ title, description, icon, tags, colorClass, onClick }: ModeCardProps) {
  const isPrimary = colorClass === 'primary';
  
  return (
    <motion.button 
      whileHover={{ scale: 1.02, y: -4 }} 
      whileTap={{ scale: 0.98 }} 
      onClick={onClick} 
      className="w-full text-left relative overflow-hidden p-6 transition-all glass-card-elevated group" 
      style={{ boxShadow: isPrimary ? '0 8px 32px hsl(45 93% 58% / 0.15)' : '0 8px 32px hsl(350 80% 60% / 0.15)' }}
    >
      <div className={`absolute -top-10 -right-10 w-40 h-40 rounded-full blur-[50px] transition-colors ${isPrimary ? 'bg-primary/10 group-hover:bg-primary/20' : 'bg-accent/10 group-hover:bg-accent/20'}`} />
      <div className="relative flex items-center gap-5 z-10">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform ${isPrimary ? 'gradient-gold' : 'bg-accent/20 border border-accent/40'}`}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className={`font-display text-xl font-bold transition-colors ${isPrimary ? 'text-primary group-hover:text-primary/90' : 'text-accent group-hover:text-accent/90'}`}>
            {title}
          </h3>
          <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{description}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {tags.map(tag => (
              <span key={tag} className={`text-[10px] px-2.5 py-1 rounded-full border font-semibold tracking-wide uppercase ${isPrimary ? 'bg-primary/10 text-primary border-primary/20' : 'bg-accent/10 text-accent border-accent/20'}`}>
                {tag}
              </span>
            ))}
          </div>
        </div>
        <ChevronRight size={24} className={`group-hover:translate-x-1 transition-all flex-shrink-0 ${isPrimary ? 'text-primary/50 group-hover:text-primary' : 'text-accent/50 group-hover:text-accent'}`} />
      </div>
    </motion.button>
  );
}
