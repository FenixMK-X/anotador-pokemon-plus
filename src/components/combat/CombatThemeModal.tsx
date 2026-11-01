import React from 'react';
import { X, Sparkles, Swords, User, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CombatThemeId, COMBAT_THEMES } from './themes/themeRegistry';

export interface CombatThemeConfig {
  arenaTheme: CombatThemeId;
  playerATheme: CombatThemeId;
  playerBTheme: CombatThemeId;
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
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-gray-900 border-2 border-red-500/50 rounded-2xl max-h-[90vh] flex flex-col shadow-2xl relative text-white overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-black/60 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg sm:text-xl font-black italic uppercase tracking-wider text-red-500">
              PERSONALIZAR INTERFAZ Y TEMAS
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-800 rounded-full transition-colors text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-6 min-h-0">
          {/* Option 1: Tema Principal de la Arena */}
          <div className="space-y-2">
            <label className="text-xs font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <Swords className="w-4 h-4 text-red-400" />
              Estilo de Campo / Arena
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {COMBAT_THEMES.map((theme) => {
                const isSelected = config.arenaTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => onChangeConfig({ ...config, arenaTheme: theme.id })}
                    className={`p-2.5 rounded-xl border-2 font-bold text-left transition-all flex flex-col gap-1 ${
                      isSelected
                        ? 'border-amber-400 bg-black/60 text-white shadow-[0_0_12px_rgba(251,191,36,0.4)] scale-98'
                        : 'border-gray-800 bg-black/30 text-gray-400 hover:border-gray-700 hover:text-gray-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{theme.icon}</span>
                      <span className="text-[9px] uppercase px-1 rounded bg-gray-800 text-gray-300 font-mono">
                        {theme.generation}
                      </span>
                    </div>
                    <span className={`text-xs font-black truncate ${isSelected ? 'text-amber-300' : 'text-white'}`}>
                      {theme.name}
                    </span>
                    <span className="text-[10px] text-gray-400 truncate">{theme.tag}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Option 2: HUD Jugador A (Vos) */}
          <div className="space-y-2">
            <label className="text-xs font-black text-cyan-300 uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-4 h-4 text-cyan-400" />
              HUD Jugador A (Tu Pokémon)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {COMBAT_THEMES.map((theme) => {
                const isSelected = config.playerATheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => onChangeConfig({ ...config, playerATheme: theme.id })}
                    className={`py-2 px-2.5 rounded-lg border font-bold text-xs transition-all flex items-center justify-between gap-1.5 ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200 shadow-md font-black'
                        : 'border-gray-800 bg-black/30 text-gray-400 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span>{theme.icon}</span>
                      <span className="truncate">{theme.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Option 3: HUD Jugador B (Rival) */}
          <div className="space-y-2">
            <label className="text-xs font-black text-red-300 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              HUD Jugador B (Pokémon Rival)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {COMBAT_THEMES.map((theme) => {
                const isSelected = config.playerBTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => onChangeConfig({ ...config, playerBTheme: theme.id })}
                    className={`py-2 px-2.5 rounded-lg border font-bold text-xs transition-all flex items-center justify-between gap-1.5 ${
                      isSelected
                        ? 'border-red-500 bg-red-950/60 text-red-200 shadow-md font-black'
                        : 'border-gray-800 bg-black/30 text-gray-400 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <span>{theme.icon}</span>
                      <span className="truncate">{theme.name}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end p-4 border-t border-gray-800 bg-black/60 shrink-0">
          <Button
            onClick={onClose}
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 shadow-lg"
          >
            Listo
          </Button>
        </div>
      </div>
    </div>
  );
};
