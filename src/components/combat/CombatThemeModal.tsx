import React from 'react';
import { X, Sparkles, Swords } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface CombatThemeConfig {
  arenaTheme: 'classic' | 'persona5';
  playerATheme: 'classic' | 'persona5';
  playerBTheme: 'classic' | 'persona5';
}

interface CombatThemeModalProps {
  open: boolean;
  onClose: () => void;
  config: CombatThemeConfig;
  onChangeConfig: (newConfig: CombatThemeConfig) => void;
}

export const CombatThemeModal: React.FC<CombatThemeModalProps> = ({
  open,
  onClose,
  config,
  onChangeConfig,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="w-full max-w-md bg-gray-900 border-2 border-red-500/50 rounded-2xl p-6 shadow-2xl relative text-white space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-black italic uppercase tracking-wider text-red-500">
              Personalizar Interfaz
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Option 1: Tema Principal de la Arena */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
            <Swords className="w-4 h-4 text-red-400" />
            Estilo de Campo / Arena
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onChangeConfig({ ...config, arenaTheme: 'classic' })}
              className={`p-3 rounded-xl border-2 font-bold text-sm transition-all flex flex-col items-center gap-1 ${
                config.arenaTheme === 'classic'
                  ? 'border-blue-500 bg-blue-600/30 text-white shadow-lg'
                  : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
              }`}
            >
              <span>Clásica (Showdown)</span>
              <span className="text-[10px] font-normal text-white/50">Panel 60/40 Tradicional</span>
            </button>

            <button
              onClick={() => onChangeConfig({ ...config, arenaTheme: 'persona5' })}
              className={`p-3 rounded-xl border-2 font-bold text-sm transition-all flex flex-col items-center gap-1 ${
                config.arenaTheme === 'persona5'
                  ? 'border-red-500 bg-red-600/30 text-white shadow-lg'
                  : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600'
              }`}
            >
              <span className="text-red-400 font-black">Persona 5 Royal</span>
              <span className="text-[10px] font-normal text-white/50">Manga 3D + Menú Radial</span>
            </button>
          </div>
        </div>

        {/* Option 2: HUD Jugador A (Vos) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            HUD Jugador A (Tu Pokémon)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onChangeConfig({ ...config, playerATheme: 'classic' })}
              className={`py-2 px-3 rounded-lg border font-bold text-xs transition-all ${
                config.playerATheme === 'classic'
                  ? 'border-blue-500 bg-blue-600/40 text-white'
                  : 'border-gray-700 bg-gray-800/80 text-gray-400'
              }`}
            >
              HUD Clásico
            </button>
            <button
              onClick={() => onChangeConfig({ ...config, playerATheme: 'persona5' })}
              className={`py-2 px-3 rounded-lg border font-bold text-xs transition-all ${
                config.playerATheme === 'persona5'
                  ? 'border-red-500 bg-red-600/40 text-red-300'
                  : 'border-gray-700 bg-gray-800/80 text-gray-400'
              }`}
            >
              HUD Persona 5
            </button>
          </div>
        </div>

        {/* Option 3: HUD Jugador B (Rival) */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            HUD Jugador B (Rival / Oponente)
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onChangeConfig({ ...config, playerBTheme: 'classic' })}
              className={`py-2 px-3 rounded-lg border font-bold text-xs transition-all ${
                config.playerBTheme === 'classic'
                  ? 'border-blue-500 bg-blue-600/40 text-white'
                  : 'border-gray-700 bg-gray-800/80 text-gray-400'
              }`}
            >
              HUD Clásico
            </button>
            <button
              onClick={() => onChangeConfig({ ...config, playerBTheme: 'persona5' })}
              className={`py-2 px-3 rounded-lg border font-bold text-xs transition-all ${
                config.playerBTheme === 'persona5'
                  ? 'border-red-500 bg-red-600/40 text-red-300'
                  : 'border-gray-700 bg-gray-800/80 text-gray-400'
              }`}
            >
              HUD Persona 5
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2">
          <Button
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold h-11"
            onClick={onClose}
          >
            Aceptar
          </Button>
        </div>
      </div>
    </div>
  );
};
