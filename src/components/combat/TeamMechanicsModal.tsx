import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, Shield, Flame, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pokedex } from '@/data/pokedex';
import { ParsedMon } from '@/lib/saveParser';
import {
  MonSpecialMechanic,
  TeamMechanicsConfig,
  TERA_TYPES,
  TERA_TYPE_MAP,
  getAvailableMegaStones,
  getDefaultZCrystal,
  loadTeamMechanicsConfig,
  saveTeamMechanicsConfig,
} from '@/lib/showdown/mechanicsHelper';

interface TeamMechanicsModalProps {
  open: boolean;
  onClose: () => void;
  team: ParsedMon[];
  onSave?: (config: TeamMechanicsConfig) => void;
}

export const TeamMechanicsModal: React.FC<TeamMechanicsModalProps> = ({
  open,
  onClose,
  team,
  onSave,
}) => {
  const [config, setConfig] = useState<TeamMechanicsConfig>({});

  useEffect(() => {
    if (open) {
      const loaded = loadTeamMechanicsConfig();
      setConfig(loaded);
    }
  }, [open]);

  if (!open) return null;

  // Track which mechanics are currently assigned in the team to enforce max 1 of each per team
  const assignedMechanics = Object.entries(config).reduce(
    (acc, [slotStr, cfg]) => {
      const slot = Number(slotStr);
      if (cfg && cfg.mechanic !== 'none') {
        acc[cfg.mechanic] = slot;
      }
      return acc;
    },
    {} as Record<MonSpecialMechanic, number>
  );

  const handleSelectMechanic = (slot: number, mechanic: MonSpecialMechanic, mon: ParsedMon) => {
    setConfig((prev) => {
      const next = { ...prev };
      const current = next[slot]?.mechanic;

      // If clicking the currently selected mechanic, toggle it off
      if (current === mechanic) {
        delete next[slot];
        return next;
      }

      // If another slot already had this mechanic, remove it from that slot (max 1 per team)
      if (assignedMechanics[mechanic] !== undefined && assignedMechanics[mechanic] !== slot) {
        delete next[assignedMechanics[mechanic]];
      }

      const dexEntry = pokedex.find((p) => p.id === mon.species);
      const primaryType = dexEntry?.types?.[0] || 'Normal';
      const availableMegas = getAvailableMegaStones(mon.species);

      next[slot] = {
        mechanic,
        megaStone: availableMegas?.[0]?.itemShowdown || (mechanic === 'mega' ? 'Mega Stone' : undefined),
        zCrystal: mechanic === 'zmove' ? getDefaultZCrystal(primaryType) : undefined,
        teraType: mechanic === 'terastallize' ? (next[slot]?.teraType || primaryType) : undefined,
      };

      return next;
    });
  };

  const handleChangeTeraType = (slot: number, teraType: string) => {
    setConfig((prev) => ({
      ...prev,
      [slot]: {
        ...prev[slot],
        mechanic: 'terastallize',
        teraType,
      },
    }));
  };

  const handleChangeMegaStone = (slot: number, megaStone: string) => {
    setConfig((prev) => ({
      ...prev,
      [slot]: {
        ...prev[slot],
        mechanic: 'mega',
        megaStone,
      },
    }));
  };

  const handleSave = () => {
    saveTeamMechanicsConfig(config);
    if (onSave) onSave(config);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-gray-900 border-2 border-red-500/50 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-black/60 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg sm:text-xl font-black italic tracking-wide text-red-500">
              ASIGNAR MECÁNICAS DEL EQUIPO
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Description Banner */}
        <div className="bg-red-950/40 px-4 py-2 border-b border-red-500/20 text-xs text-red-200 shrink-0">
          📌 Cada Pokémon puede portar <strong>como máximo 1 mecánica</strong> (Mega, Cristal Z, Tera o Dynamax), y en todo el equipo solo podés llevar 1 de cada una.
        </div>

        {/* Team List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 min-h-0">
          {team.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-sm">
              No hay Pokémon en el equipo para configurar mecánicas.
            </div>
          ) : (
            team.map((mon, slot) => {
              const dexEntry = pokedex.find((p) => p.id === mon.species);
              const monName = mon.nickname || dexEntry?.name || `Pokémon #${mon.species}`;
              const currentMech = config[slot]?.mechanic || 'none';
              const availableMegas = getAvailableMegaStones(mon.species);

              return (
                <div
                  key={slot}
                  className="bg-black/40 border border-gray-800 rounded-xl p-3 sm:p-4 flex flex-col gap-3 hover:border-gray-700 transition-colors"
                >
                  {/* Pokémon Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://play.pokemonshowdown.com/sprites/dex/${dexEntry?.name?.toLowerCase().replace(/[^a-z0-9-]/g, '') || 'pikachu'}.png`}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).hidden = true;
                        }}
                        className="w-10 h-10 object-contain"
                        alt={monName}
                      />
                      <div>
                        <div className="font-bold text-sm sm:text-base text-white flex items-center gap-2">
                          <span>{monName}</span>
                          <span className="text-xs text-gray-400 font-mono">Lv.50</span>
                        </div>
                        <div className="flex gap-1 mt-0.5">
                          {dexEntry?.types?.map((t, idx) => (
                            <span
                              key={idx}
                              className="text-[9px] px-1.5 py-0.2 rounded bg-gray-800 text-gray-300 font-medium"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Status Badge */}
                    {currentMech !== 'none' && (
                      <span className="text-xs font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-black shadow-sm">
                        {currentMech === 'mega' && '★ Mega'}
                        {currentMech === 'zmove' && '⚡ Mov. Z'}
                        {currentMech === 'terastallize' && `✦ Tera ${config[slot]?.teraType || ''}`}
                        {currentMech === 'dynamax' && '♦ Dynamax'}
                      </span>
                    )}
                  </div>

                  {/* Mechanic Selector Buttons */}
                  <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                    {/* Ninguna */}
                    <button
                      onClick={() => handleSelectMechanic(slot, 'none', mon)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold transition-all ${
                        currentMech === 'none'
                          ? 'bg-gray-700 text-white border border-gray-500'
                          : 'bg-black/40 text-gray-400 hover:text-white border border-transparent'
                      }`}
                    >
                      Ninguna
                    </button>

                    {/* Mega */}
                    <button
                      onClick={() => handleSelectMechanic(slot, 'mega', mon)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                        currentMech === 'mega'
                          ? 'bg-red-600 text-white shadow-md font-black border border-white'
                          : assignedMechanics['mega'] !== undefined && assignedMechanics['mega'] !== slot
                          ? 'bg-black/20 text-gray-600 opacity-40 hover:opacity-100'
                          : 'bg-black/40 text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                      title={availableMegas ? `Mega Piedra: ${availableMegas[0].name}` : 'Mega Evolución'}
                    >
                      <span>★</span>
                      <span className="truncate">Mega</span>
                    </button>

                    {/* Movimiento Z */}
                    <button
                      onClick={() => handleSelectMechanic(slot, 'zmove', mon)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                        currentMech === 'zmove'
                          ? 'bg-yellow-500 text-black shadow-md font-black border border-white'
                          : assignedMechanics['zmove'] !== undefined && assignedMechanics['zmove'] !== slot
                          ? 'bg-black/20 text-gray-600 opacity-40 hover:opacity-100'
                          : 'bg-black/40 text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <span>⚡</span>
                      <span className="truncate">Mov. Z</span>
                    </button>

                    {/* Tera */}
                    <button
                      onClick={() => handleSelectMechanic(slot, 'terastallize', mon)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                        currentMech === 'terastallize'
                          ? 'bg-cyan-500 text-black shadow-md font-black border border-white'
                          : assignedMechanics['terastallize'] !== undefined && assignedMechanics['terastallize'] !== slot
                          ? 'bg-black/20 text-gray-600 opacity-40 hover:opacity-100'
                          : 'bg-black/40 text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <span>✦</span>
                      <span className="truncate">Tera</span>
                    </button>

                    {/* Dynamax */}
                    <button
                      onClick={() => handleSelectMechanic(slot, 'dynamax', mon)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                        currentMech === 'dynamax'
                          ? 'bg-purple-600 text-white shadow-md font-black border border-white'
                          : assignedMechanics['dynamax'] !== undefined && assignedMechanics['dynamax'] !== slot
                          ? 'bg-black/20 text-gray-600 opacity-40 hover:opacity-100'
                          : 'bg-black/40 text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <span>♦</span>
                      <span className="truncate">D-Max</span>
                    </button>
                  </div>

                  {/* Mega Stone Sub-selector (if species has multiple megas like Charizard / Mewtwo) */}
                  {currentMech === 'mega' && availableMegas && availableMegas.length > 1 && (
                    <div className="flex items-center gap-2 pt-1 border-t border-gray-800">
                      <span className="text-[11px] text-gray-400">Variante Mega:</span>
                      <div className="flex gap-2">
                        {availableMegas.map((mega) => (
                          <button
                            key={mega.itemShowdown}
                            onClick={() => handleChangeMegaStone(slot, mega.itemShowdown)}
                            className={`text-xs px-2 py-1 rounded font-bold transition-colors ${
                              (config[slot]?.megaStone || availableMegas[0].itemShowdown) === mega.itemShowdown
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                          >
                            {mega.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tera Type Sub-selector */}
                  {currentMech === 'terastallize' && (
                    <div className="flex items-center gap-2 pt-1 border-t border-gray-800">
                      <span className="text-[11px] text-gray-400">Tipo Tera:</span>
                      <select
                        value={config[slot]?.teraType || dexEntry?.types?.[0] || 'Normal'}
                        onChange={(e) => handleChangeTeraType(slot, e.target.value)}
                        className="bg-black border border-gray-700 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-cyan-400"
                      >
                        {TERA_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 p-4 border-t border-gray-800 bg-black/60 shrink-0">
          <Button variant="ghost" onClick={onClose} className="text-gray-400 hover:text-white">
            Cancelar
          </Button>
          <Button
            onClick={handleSave}
            className="bg-red-600 hover:bg-red-500 text-white font-bold px-6 shadow-lg"
          >
            <Check className="w-4 h-4 mr-2" />
            Guardar Mecánicas
          </Button>
        </div>
      </div>
    </div>
  );
};
