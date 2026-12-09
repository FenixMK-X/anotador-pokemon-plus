import React, { useState, useEffect } from 'react';
import { Sparkles, Zap, Shield, Flame, Check, X, Info, Crown, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pokedex } from '@/data/pokedex';
import { ParsedMon } from '@/lib/saveParser';
import {
  MonSpecialMechanic,
  TeamMechanicsConfig,
  TERA_TYPES,
  TERA_TYPE_MAP,
  Z_CRYSTAL_MAP,
  getAvailableMegaStones,
  getDefaultZCrystal,
  isGigantamaxSpecies,
  loadTeamMechanicsConfig,
  saveTeamMechanicsConfig,
} from '@/lib/showdown/mechanicsHelper';
import { TERA_ICONS } from '@/lib/showdown/mechanicsHelper';

interface TeamMechanicsModalProps {
  open: boolean;
  onClose: () => void;
  team: ParsedMon[];
  onSave?: (config: TeamMechanicsConfig, team: ParsedMon[]) => void;
}

export const TeamMechanicsModal: React.FC<TeamMechanicsModalProps> = ({
  open,
  onClose,
  team,
  onSave,
}) => {
  const [config, setConfig] = useState<TeamMechanicsConfig>({});
  const [currentTeam, setCurrentTeam] = useState<ParsedMon[]>(team);

  useEffect(() => {
    if (open) {
      const loaded = loadTeamMechanicsConfig();
      setConfig(loaded);
      setCurrentTeam(team);
    }
  }, [open, team]);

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

  const handleSetLead = (slot: number) => {
    if (slot === 0 || slot >= currentTeam.length) return;

    // Move slot to position 0 (Lead)
    const newTeam = [...currentTeam];
    const [selectedMon] = newTeam.splice(slot, 1);
    newTeam.unshift(selectedMon);

    // Remap mechanics config accordingly
    const newConfig: TeamMechanicsConfig = {};
    const oldConfig = { ...config };

    if (oldConfig[slot]) newConfig[0] = oldConfig[slot];

    let newIdx = 1;
    for (let i = 0; i < currentTeam.length; i++) {
      if (i === slot) continue;
      if (oldConfig[i]) newConfig[newIdx] = oldConfig[i];
      newIdx++;
    }

    setCurrentTeam(newTeam);
    setConfig(newConfig);
  };

  const handleSelectMechanic = (slot: number, mechanic: MonSpecialMechanic, mon: ParsedMon) => {
    setConfig((prev) => {
      const next = { ...prev };
      const current = next[slot]?.mechanic;

      // If clicking the currently selected mechanic, toggle it off
      if (current === mechanic) {
        delete next[slot];
        return next;
      }

      // If another slot already had this mechanic, reassign it (max 1 per team)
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

  const handleChangeZCrystal = (slot: number, zCrystal: string) => {
    setConfig((prev) => ({
      ...prev,
      [slot]: {
        ...prev[slot],
        mechanic: 'zmove',
        zCrystal,
      },
    }));
  };

  const handleSave = () => {
    saveTeamMechanicsConfig(config);
    try {
      localStorage.setItem('megalocker-team-save', JSON.stringify({ team: currentTeam }));
    } catch (e) {
      console.error(e);
    }
    if (onSave) onSave(config, currentTeam);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-gray-900 border-2 border-red-500/50 rounded-2xl w-full max-w-2xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-white">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-black/60 shrink-0">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg sm:text-xl font-black italic tracking-wide text-red-500">
              ASIGNAR MECÁNICAS & ELEGIR LÍDER (TEAM PREVIEW)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-gray-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Budget & Lead instructions Bar */}
        <div className="bg-black/60 px-4 py-2.5 border-b border-gray-800 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <div className="flex items-center gap-1.5 text-amber-300 font-bold">
            <Crown className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>El Pokémon en Slot 1 (LÍDER) empieza la batalla en el Turno 1.</span>
          </div>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            <span className={`px-2 py-0.5 rounded border font-bold ${assignedMechanics['mega'] !== undefined ? 'bg-red-900/60 border-red-500 text-red-200' : 'bg-gray-800/40 border-gray-700 text-gray-500'}`}>
              ★ Mega: {assignedMechanics['mega'] !== undefined ? '1/1' : '0/1'}
            </span>
            <span className={`px-2 py-0.5 rounded border font-bold ${assignedMechanics['terastallize'] !== undefined ? 'bg-purple-900/60 border-purple-500 text-purple-200' : 'bg-gray-800/40 border-gray-700 text-gray-500'}`}>
              ✦ Tera: {assignedMechanics['terastallize'] !== undefined ? '1/1' : '0/1'}
            </span>
            <span className={`px-2 py-0.5 rounded border font-bold ${assignedMechanics['zmove'] !== undefined ? 'bg-amber-900/60 border-amber-500 text-amber-200' : 'bg-gray-800/40 border-gray-700 text-gray-500'}`}>
              ⚡ Mov.Z: {assignedMechanics['zmove'] !== undefined ? '1/1' : '0/1'}
            </span>
            <span className={`px-2 py-0.5 rounded border font-bold ${assignedMechanics['dynamax'] !== undefined ? 'bg-rose-900/60 border-rose-500 text-rose-200' : 'bg-gray-800/40 border-gray-700 text-gray-500'}`}>
              ♦ D-Max: {assignedMechanics['dynamax'] !== undefined ? '1/1' : '0/1'}
            </span>
          </div>
        </div>

        {/* Team List */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3 min-h-0">
          {currentTeam.length === 0 ? (
            <div className="text-center py-8 text-gray-400 text-sm">
              No hay Pokémon en el equipo para configurar.
            </div>
          ) : (
            currentTeam.map((mon, slot) => {
              const dexEntry = pokedex.find((p) => p.id === mon.species);
              const monName = mon.nickname || dexEntry?.name || `Pokémon #${mon.species}`;
              const currentMech = config[slot]?.mechanic || 'none';
              const availableMegas = getAvailableMegaStones(mon.species);
              const hasGmaxCapability = isGigantamaxSpecies(dexEntry?.name || '');
              const isLead = slot === 0;

              return (
                <div
                  key={slot}
                  className={`border rounded-xl p-3 sm:p-4 flex flex-col gap-2.5 transition-all ${
                    isLead
                      ? 'bg-amber-950/20 border-amber-400/70 shadow-lg'
                      : currentMech !== 'none'
                      ? 'bg-black/60 border-amber-500/40 shadow-md'
                      : 'bg-black/30 border-gray-800 hover:border-gray-700'
                  }`}
                >
                  {/* Pokémon Header & Lead Selector */}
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
                          {isLead && (
                            <span className="px-2 py-0.5 bg-amber-400 text-black text-[10px] font-black rounded-md flex items-center gap-1 shadow">
                              <Crown className="w-3 h-3 fill-black" />
                              LÍDER (EMPIEZA 1º)
                            </span>
                          )}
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

                    <div className="flex items-center gap-2">
                      {!isLead && (
                        <button
                          onClick={() => handleSetLead(slot)}
                          className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold text-xs flex items-center gap-1 transition-all"
                          title="Hacer que este Pokémon sea el primero en salir al combate"
                        >
                          <Crown className="w-3.5 h-3.5" />
                          <span>Hacer Líder</span>
                        </button>
                      )}

                      {/* Status Badge */}
                      {currentMech !== 'none' && (
                        <span className="text-xs font-black uppercase px-2 py-0.5 rounded bg-amber-400 text-black shadow-sm flex items-center gap-1">
                          {currentMech === 'mega' && `★ Mega (${config[slot]?.megaStone?.replace('ite', '') || ''})`}
                          {currentMech === 'zmove' && `⚡ Z (${config[slot]?.zCrystal?.replace('ium Z', '') || ''})`}
                          {currentMech === 'terastallize' && `✦ Tera ${config[slot]?.teraType || ''}`}
                          {currentMech === 'dynamax' && (hasGmaxCapability ? '♦ Gigamax' : '♦ Dynamax')}
                        </span>
                      )}
                    </div>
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
                          : 'bg-black/40 text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                      title={availableMegas ? `Mega Piedra disponible: ${availableMegas[0].name}` : 'Mega Evolución'}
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
                          ? 'bg-rose-600 text-white shadow-md font-black border border-white'
                          : 'bg-black/40 text-gray-300 hover:text-white hover:bg-gray-800'
                      }`}
                    >
                      <span>♦</span>
                      <span className="truncate">{hasGmaxCapability ? 'Gigamax' : 'D-Max'}</span>
                    </button>
                  </div>

                  {/* Mega Stone Sub-selector (e.g. Charizardita X vs Y, Mewtwonita X vs Y) */}
                  {currentMech === 'mega' && availableMegas && availableMegas.length > 1 && (
                    <div className="flex items-center gap-2 pt-2 border-t border-gray-800">
                      <span className="text-[11px] font-bold text-red-300">Variante Mega:</span>
                      <div className="flex gap-2">
                        {availableMegas.map((mega) => (
                          <button
                            key={mega.itemShowdown}
                            onClick={() => handleChangeMegaStone(slot, mega.itemShowdown)}
                            className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-all ${
                              (config[slot]?.megaStone || availableMegas[0].itemShowdown) === mega.itemShowdown
                                ? 'bg-red-600 text-white shadow-md ring-1 ring-white'
                                : 'bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                          >
                            {mega.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tera Type Sub-selector with all 18 types */}
                  {currentMech === 'terastallize' && (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-800">
                      <span className="text-[11px] font-bold text-cyan-300">Tipo Teracristal:</span>
                      <select
                        value={config[slot]?.teraType || dexEntry?.types?.[0] || 'Normal'}
                        onChange={(e) => handleChangeTeraType(slot, e.target.value)}
                        className="bg-black border border-cyan-500/40 rounded-lg px-2 py-1 text-xs text-cyan-200 focus:outline-none focus:border-cyan-400 font-bold"
                      >
                        {TERA_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t} {TERA_TYPE_MAP[t] ? `(${TERA_TYPE_MAP[t]})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {/* Z-Crystal Custom Selector */}
                  {currentMech === 'zmove' && (
                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-800">
                      <span className="text-[11px] font-bold text-amber-300">Cristal Z Equipado:</span>
                      <select
                        value={config[slot]?.zCrystal || getDefaultZCrystal(dexEntry?.types?.[0] || 'Normal')}
                        onChange={(e) => handleChangeZCrystal(slot, e.target.value)}
                        className="bg-black border border-amber-500/40 rounded-lg px-2 py-1 text-xs text-amber-200 focus:outline-none focus:border-amber-400 font-bold"
                      >
                        {Object.entries(Z_CRYSTAL_MAP).map(([typeName, crystalName]) => (
                          <option key={crystalName} value={crystalName}>
                            {crystalName} (Tipo {typeName})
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
            Guardar Equipo & Mecánicas
          </Button>
        </div>
      </div>
    </div>
  );
};
