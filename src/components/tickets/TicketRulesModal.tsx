import { motion, AnimatePresence } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { NORMAL_PRIZES, PREMIUM_PRIZES, GOD_PRIZES, MIRACLE_PRIZE, WILDCARD_PRIZES } from '@/data/prizes';

interface TicketRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function TicketRulesModal({ isOpen, onClose }: TicketRulesModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="glass-card-elevated w-full max-w-md max-h-[80vh] overflow-hidden flex flex-col relative"
          >
            <button 
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-muted-foreground transition-colors z-10 active:scale-95"
            >
              <X size={20} />
            </button>
            
            <div className="p-6 border-b border-white/10 shrink-0">
              <h2 className="font-display text-xl font-bold flex items-center gap-2">
                <Info className="text-primary" size={24} />
                Reglas de la Ruleta
              </h2>
            </div>

            <div className="p-6 overflow-y-auto space-y-8 relative" style={{ scrollbarWidth: 'thin' }}>
              <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-card to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-card to-transparent pointer-events-none" />
              
              {/* Drop rates section */}
              <section>
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Probabilidad de obtención</h3>
                <div className="space-y-4">
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="font-bold mb-3 flex items-center gap-2">🏅 Gimnasio / Dominante</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="w-16">Normal</span>
                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-foreground w-[60%]" /></div>
                        <span className="w-8 text-right font-medium text-foreground">60%</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="w-16 text-primary">Premium</span>
                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-primary w-[30%]" /></div>
                        <span className="w-8 text-right font-medium text-primary">30%</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="w-16 text-accent">God</span>
                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-accent w-[10%]" /></div>
                        <span className="w-8 text-right font-medium text-accent">10%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <div className="font-bold mb-3 flex items-center gap-2">🛡️ Alto Mando</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="w-16 text-primary">Premium</span>
                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-primary w-[60%]" /></div>
                        <span className="w-8 text-right font-medium text-primary">60%</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="w-16 text-accent">God</span>
                        <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-accent w-[40%]" /></div>
                        <span className="w-8 text-right font-medium text-accent">40%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 text-sm">
                    <div className="font-bold mb-2 flex items-center gap-2">👑 Campeón</div>
                    <p className="text-muted-foreground leading-relaxed">No otorga tickets. Recompensa especial por vencer: <span className="text-success font-bold">5 vidas globales</span> y <span className="text-warning font-bold">1 comodín</span>.</p>
                  </div>
                </div>
              </section>

              {/* Prizes section */}
              <section>
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Detalle de Premios</h3>
                <div className="space-y-3">
                  <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-white/5">
                    <div className="text-2xl shrink-0">🎟️</div>
                    <div className="text-sm">
                      <div className="font-bold mb-1">Ticket Normal</div>
                      <p className="text-muted-foreground leading-relaxed">
                        {NORMAL_PRIZES.map(p => p.name).join(', ')}. Probabilidad de huevos: 10%. Milagro: 0.01%
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
                    <div className="text-2xl shrink-0 drop-shadow-md">🌟</div>
                    <div className="text-sm">
                      <div className="font-bold text-primary mb-1">Ticket Premium</div>
                      <p className="text-muted-foreground leading-relaxed">
                        {PREMIUM_PRIZES.map(p => p.name).join(', ')}. Huevos: 30%. Milagro: 1%
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-3 rounded-xl bg-white/5 border border-accent/20 bg-gradient-to-r from-accent/5 to-transparent">
                    <div className="text-2xl shrink-0 drop-shadow-md">👑</div>
                    <div className="text-sm">
                      <div className="font-bold text-accent mb-1">Ticket God</div>
                      <p className="text-muted-foreground leading-relaxed">
                        {GOD_PRIZES.map(p => p.name).join(', ')}. Huevos: 45%. Milagro: 5%
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 p-3 rounded-xl bg-accent/10 border border-accent/20 bg-gradient-to-r from-accent/5 to-transparent mt-4">
                    <div className="text-2xl shrink-0 drop-shadow-md">🃏</div>
                    <div className="text-sm">
                      <div className="font-bold text-accent mb-1">Comodines</div>
                      <p className="text-muted-foreground leading-relaxed">
                        Premios posibles: {WILDCARD_PRIZES.map(p => p.name).join(', ')}. Se obtienen por hitos.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4 p-3 rounded-xl bg-warning/10 border border-warning/20 mt-4 relative overflow-hidden">
                    <div className="absolute inset-0 bg-warning/5 blur-xl pointer-events-none"></div>
                    <div className="text-2xl shrink-0 relative z-10 drop-shadow-lg">🌈</div>
                    <div className="text-sm relative z-10">
                      <div className="font-bold text-warning mb-1">{MIRACLE_PRIZE.name} (Ultra Raro)</div>
                      <p className="text-muted-foreground leading-relaxed text-warning/90">{MIRACLE_PRIZE.description}.</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
