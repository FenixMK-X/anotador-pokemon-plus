import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { ReactNode } from 'react';

export interface SetupOption<T extends string> {
  id: T;
  title: string;
  description: string;
  icon: ReactNode;
  colorTheme: 'success' | 'warning' | 'primary' | 'accent';
}

interface SetupOptionsPanelProps<T extends string> {
  title: string;
  subtitle: string;
  options: SetupOption<T>[];
  selectedId: T;
  onSelect: (id: T) => void;
  onConfirm: () => void;
  onBack: () => void;
  confirmLabel?: string;
  confirmTheme?: 'gold' | 'accent';
}

export function SetupOptionsPanel<T extends string>({
  title,
  subtitle,
  options,
  selectedId,
  onSelect,
  onConfirm,
  onBack,
  confirmLabel = 'Continuar',
  confirmTheme = 'gold'
}: SetupOptionsPanelProps<T>) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: -20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="w-full max-w-md space-y-8 relative z-10">
      <div className="text-center space-y-2">
        <h2 className="font-display text-3xl font-black text-gradient bg-gradient-to-br from-white to-white/70">{title}</h2>
        <p className="text-muted-foreground font-medium">{subtitle}</p>
      </div>

      <div className="space-y-4">
        {options.map((option) => {
          const isSelected = selectedId === option.id;
          
          let borderColor = 'border-white/5';
          let ringColor = '';
          let bgIconColor = 'bg-white/5 border border-white/10 group-hover:bg-white/10';
          let iconColor = 'text-muted-foreground group-hover:text-white';
          let titleColor = 'text-foreground';
          let shieldBgColor = '';
          let shieldIconColor = '';
          
          if (isSelected) {
            if (option.colorTheme === 'success') {
              borderColor = 'border-success/50';
              ringColor = 'ring-1 ring-success/30';
              bgIconColor = 'bg-success/20 border border-success/40';
              iconColor = 'text-success';
              titleColor = 'text-success';
              shieldBgColor = 'bg-success';
              shieldIconColor = 'text-success-foreground';
            } else if (option.colorTheme === 'warning') {
              borderColor = 'border-warning/50';
              ringColor = 'ring-1 ring-warning/30';
              bgIconColor = 'bg-warning/20 border border-warning/40';
              iconColor = 'text-warning';
              titleColor = 'text-warning';
              shieldBgColor = 'bg-warning';
              shieldIconColor = 'text-warning-foreground';
            } else if (option.colorTheme === 'primary') {
              borderColor = 'border-primary/50';
              ringColor = 'ring-1 ring-primary/30';
              bgIconColor = 'bg-primary/20 border border-primary/40';
              iconColor = 'text-primary';
              titleColor = 'text-primary';
              shieldBgColor = 'bg-primary';
              shieldIconColor = 'text-primary-foreground';
            } else if (option.colorTheme === 'accent') {
              borderColor = 'border-accent/50';
              ringColor = 'ring-1 ring-accent/30';
              bgIconColor = 'bg-accent/20 border border-accent/40';
              iconColor = 'text-accent';
              titleColor = 'text-accent';
              shieldBgColor = 'bg-accent';
              shieldIconColor = 'text-accent-foreground';
            }
          }

          return (
            <motion.button 
              key={option.id}
              whileHover={{ scale: 1.02, y: -2 }} 
              whileTap={{ scale: 0.98 }} 
              onClick={() => onSelect(option.id)} 
              className={`w-full text-left relative overflow-hidden p-6 transition-all glass-card group ${borderColor} ${ringColor}`}
            >
              <div className="relative flex items-center gap-5 z-10">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors ${bgIconColor}`}>
                  <div className={iconColor}>
                    {option.icon}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className={`font-display text-xl font-bold transition-colors ${titleColor}`}>{option.title}</h3>
                  <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{option.description}</p>
                </div>
                {isSelected && (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${shieldBgColor}`}>
                    <Shield size={14} className={shieldIconColor} />
                  </motion.div>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex gap-4">
        <motion.button whileTap={{ scale: 0.95 }} onClick={onBack} className="flex-1 py-3.5 rounded-2xl border border-white/10 bg-white/5 text-muted-foreground font-semibold hover:bg-white/10 transition-colors backdrop-blur-lg">Atrás</motion.button>
        <motion.button 
          whileHover={{ scale: 1.02 }} 
          whileTap={{ scale: 0.95 }} 
          onClick={onConfirm} 
          className={`flex-[2] py-3.5 rounded-2xl font-bold text-lg transition-all ${confirmTheme === 'gold' ? 'gradient-gold text-primary-foreground glow-gold' : 'gradient-accent text-accent-foreground glow-accent'}`}
        >
          {confirmLabel}
        </motion.button>
      </div>
    </motion.div>
  );
}
