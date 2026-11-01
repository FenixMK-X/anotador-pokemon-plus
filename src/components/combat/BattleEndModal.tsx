import React from 'react';
import { Trophy, Skull, RotateCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BattleEndModalProps {
  open: boolean;
  winner: string | null;
  isWinner: boolean;
  onClose: () => void;
}

export const BattleEndModal: React.FC<BattleEndModalProps> = ({
  open,
  winner,
  isWinner,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-300">
      <div className={`w-full max-w-sm rounded-3xl p-6 sm:p-8 text-center border-4 shadow-2xl space-y-6 ${
        isWinner
          ? 'bg-gradient-to-b from-amber-950/80 to-black border-amber-400 shadow-amber-500/30'
          : 'bg-gradient-to-b from-red-950/80 to-black border-red-600 shadow-red-600/30'
      }`}>
        {/* Icon Header */}
        <div className="flex justify-center">
          {isWinner ? (
            <div className="w-20 h-20 rounded-full bg-amber-500/20 border-4 border-amber-400 flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.6)] animate-bounce">
              <Trophy className="w-10 h-10 text-amber-400" />
            </div>
          ) : (
            <div className="w-20 h-20 rounded-full bg-red-600/20 border-4 border-red-500 flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.6)]">
              <Skull className="w-10 h-10 text-red-500" />
            </div>
          )}
        </div>

        {/* Title & Subtitle */}
        <div>
          <h2 className={`text-4xl font-black italic uppercase tracking-wider drop-shadow-[2px_2px_0_rgba(0,0,0,1)] ${
            isWinner ? 'text-amber-400' : 'text-red-500'
          }`}>
            {isWinner ? '¡VICTORIA!' : '¡DERROTA!'}
          </h2>
          <p className="text-white/80 font-mono text-sm mt-1">
            {winner ? `Ganador: ${winner}` : 'Combate finalizado.'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3 pt-2">
          <Button
            className="w-full h-12 text-base font-black italic uppercase bg-red-600 hover:bg-red-500 text-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)]"
            onClick={onClose}
          >
            <Home className="w-4 h-4 mr-2" />
            Volver a la Sala
          </Button>
        </div>
      </div>
    </div>
  );
};
