import React, { useState } from 'react';
import { Sparkles, Crown, Swords, ArrowLeft, CheckCircle2 } from 'lucide-react';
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

interface CombatTeamPreviewViewProps {
  myTeam: ParsedMon[];
  opponentTeam?: Array<{ species: string; name?: string }>;
  isHost: boolean;
  isPractice?: boolean;
  isReady: boolean;
  opponentReady?: boolean;
  onConfirmReady: (finalTeam: ParsedMon[], config: TeamMechanicsConfig) => void;
  onCancel: () => void;
}

export const CombatTeamPreviewView: React.FC<CombatTeamPreviewViewProps> = ({
  myTeam: initialTeam,
  opponentTeam = [],
  isHost,
  isPractice = false,
  isReady,
  opponentReady = false,
  onConfirmReady,
  onCancel,
}) => {
  const [team, setTeam] = useState<ParsedMon[]>(initialTeam);
  const [config, setConfig] = useState<TeamMechanicsConfig>(() => loadTeamMechanicsConfig());

  // Track mechanics assigned in team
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
    if (slot === 0 || slot >= team.length) return;

    const newTeam = [...team];
    const [selectedMon] = newTeam.splice(slot, 1);
    newTeam.unshift(selectedMon);

    // Remap mechanics
    const newConfig: TeamMechanicsConfig = {};
    const oldConfig = { ...config };

    if (oldConfig[slot]) newConfig[0] = oldConfig[slot];

    let newIdx = 1;
    for (let i = 0; i < team.length; i++) {
      if (i === slot) continue;
      if (oldConfig[i]) newConfig[newIdx] = oldConfig[i];
      newIdx++;
    }

    setTeam(newTeam);
    setConfig(newConfig);
  };

  const handleSelectMechanic = (slot: number, mechanic: MonSpecialMechanic, mon: ParsedMon) => {
    if (isReady) return;
    setConfig((prev) => {
      const next = { ...prev };
      const current = next[slot]?.mechanic;

      if (current === mechanic) {
        delete next[slot];
        return next;
      }

      if (assignedMechanics[mechanic] !== undefined && assignedMechanics[mechanic] !== slot) {
        delete next[assignedMechanics[mechanic]];
      }

      const dexEntry = pokedex.find((p) => p.id === mon.species);
      const primaryType = dexEntry?.types?.[0] || 'Normal';
      const availableMegas = getAvailableMegaStones(mon.species);

      if (mechanic === 'mega' && (!availableMegas || availableMegas.length === 0)) {
        return prev;
      }

      next[slot] = {
        mechanic,
        megaStone: availableMegas?.[0]?.itemShowdown,
        zCrystal: mechanic === 'zmove' ? getDefaultZCrystal(primaryType) : undefined,
        teraType: mechanic === 'terastallize' ? (next[slot]?.teraType || primaryType) : undefined,
      };

      return next;
    });
  };

  const handleChangeTeraType = (slot: number, teraType: string) => {
    if (isReady) return;
    setConfig((prev) => ({
      ...prev,
      [slot]: { ...prev[slot], mechanic: 'terastallize', teraType },
    }));
  };

  const handleChangeMegaStone = (slot: number, megaStone: string) => {
    if (isReady) return;
    setConfig((prev) => ({
      ...prev,
      [slot]: { ...prev[slot], mechanic: 'mega', megaStone },
    }));
  };

  const handleChangeZCrystal = (slot: number, zCrystal: string) => {
    if (isReady) return;
    setConfig((prev) => ({
      ...prev,
      [slot]: { ...prev[slot], mechanic: 'zmove', zCrystal },
    }));
  };

  const handleReadyClick = () => {
    saveTeamMechanicsConfig(config);
    try {
      const stored = localStorage.getItem('megalocker-team-save');
      const existing = stored ? JSON.parse(stored) : {};
      localStorage.setItem('megalocker-team-save', JSON.stringify({
        ...existing,
        team,
        formatLabel: existing.formatLabel || 'Partida Guardada (Personalizada)'
      }));
    } catch (e) {
      console.error(e);
    }
    onConfirmReady(team, config);
  };

  return (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-gray-950 via-[#100508] to-black text-white p-3 sm:p-5 overflow-y-auto min-h-0">
      <div className="max-w-4xl mx-auto w-full space-y-4">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-black/60 p-4 rounded-2xl border border-red-500/40 shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-3">
            <button
              onClick={onCancel}
              className="p-2 hover:bg-gray-800 rounded-xl transition-colors text-gray-400 hover:text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400 fill-amber-400" />
                <h1 className="text-xl sm:text-2xl font-black italic uppercase tracking-wider text-red-500">
                  TEAM PREVIEW & ESTRATEGIA
                </h1>
              </div>
              <p className="text-xs text-gray-400">
                Elegí con quién empezar (Líder) y asigná las mecánicas antes de la batalla.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <Button
              onClick={handleReadyClick}
              disabled={isReady}
              className={`h-12 px-6 font-black italic uppercase text-sm sm:text-base tracking-wider rounded-xl shadow-lg transition-all ${
                isReady
                  ? 'bg-emerald-600 text-white cursor-default animate-pulse'
                  : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/30'
              }`}
            >
              {isReady ? (
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  {isPractice ? '¡Iniciando Combate!' : opponentReady ? '¡Ambos Listos!' : 'Esperando al Rival...'}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Swords className="w-5 h-5" />
                  ¡Listo para el Combate!
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Budget Bar */}
        <div className="bg-black/60 p-3 rounded-xl border border-gray-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-amber-300 flex items-center gap-1">
            <Sparkles className="w-4 h-4" /> Presupuesto de Mecánicas Especiales (Máx. 1 de cada una):
          </span>
          <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
            <span className={`px-2 py-0.5 rounded border font-bold ${assignedMechanics['mega'] !== undefined ? 'bg-red-900/60 border-red-500 text-red-200' : 'bg-gray-800/40 border-gray-700 text-gray-500'}`}>
              ★ Mega: {assignedMechanics['mega'] !== undefined ? '1/1' : '0/1'}
            </span>
            <span className={`px-2 py-0.5 rounded border font-bold ${assignedMechanics['terastallize'] !== undefined ? 'bg-cyan-900/60 border-cyan-500 text-cyan-200' : 'bg-gray-800/40 border-gray-700 text-gray-500'}`}>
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

        {/* OPPONENT PREVIEW (IF CONNECTED OR BOT) */}
        <div className="bg-black/50 border border-gray-800 p-3 sm:p-4 rounded-2xl">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              {isPractice ? '🤖 Equipo Rival (Bot IA Competitivo)' : '⚔️ Equipo Rival Conectado'}
            </span>
            {!isPractice && (
              <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${opponentReady ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'}`}>
                {opponentReady ? '✓ Rival Listo' : '⏳ Rival configurando equipo'}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            {opponentTeam.length > 0 ? (
              opponentTeam.map((op, idx) => (
                <div key={idx} className="flex items-center gap-1.5 bg-gray-900/80 px-2.5 py-1.5 rounded-xl border border-gray-800">
                  <img
                    src={`https://play.pokemonshowdown.com/sprites/dex/${op.species.toLowerCase().replace(/[^a-z0-9-]/g, '')}.png`}
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = 'https://play.pokemonshowdown.com/sprites/dex/pikachu.png'; }}
                    className="w-6 h-6 object-contain"
                    alt={op.species}
                  />
                  <span className="text-xs font-bold capitalize text-gray-200">{op.name || op.species}</span>
                </div>
              ))
            ) : (
              <div className="text-xs text-gray-500 italic py-1">
                {isPractice ? 'Charizard, Blastoise, Venusaur (Nivel 50 Competitivo)' : 'El rival revelará su equipo al iniciar la batalla.'}
              </div>
            )}
          </div>
        </div>

        {/* YOUR TEAM LIST & LEAD / MECHANICS SELECTOR */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
            🎮 Tu Equipo (Haz clic en un Pokémon para elegirlo como Líder o asignarle mecánicas):
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {team.map((mon, slot) => {
              const dexEntry = pokedex.find((p) => p.id === mon.species);
              const monName = mon.nickname || dexEntry?.name || `Pokémon #${mon.species}`;
              const currentMech = config[slot]?.mechanic || 'none';
              const availableMegas = getAvailableMegaStones(mon.species);
              const hasGmaxCapability = isGigantamaxSpecies(dexEntry?.name || '');
              const isLead = slot === 0;

              return (
                <div
                  key={slot}
                  className={`p-3 sm:p-4 rounded-2xl border-2 transition-all flex flex-col justify-between gap-3 ${
                    isLead
                      ? 'bg-amber-950/30 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.25)]'
                      : currentMech !== 'none'
                      ? 'bg-black/60 border-red-500/50 shadow-md'
                      : 'bg-black/40 border-gray-800 hover:border-gray-700'
                  }`}
                >
                  {/* Mon Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gray-900 border border-gray-700 flex items-center justify-center p-1 relative">
                        <img
                          src={`https://play.pokemonshowdown.com/sprites/dex/${dexEntry?.name?.toLowerCase().replace(/[^a-z0-9-]/g, '') || 'pikachu'}.png`}
                          onError={(e) => { (e.currentTarget as HTMLImageElement).hidden = true; }}
                          className="w-full h-full object-contain"
                          alt={monName}
                        />
                        {isLead && (
                          <div className="absolute -top-2 -left-2 bg-amber-400 text-black p-1 rounded-full shadow">
                            <Crown className="w-3 h-3 fill-black" />
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-base text-white">{monName}</span>
                          <span className="text-xs font-mono text-gray-400">Lv.50</span>
                        </div>
                        <div className="flex gap-1 mt-0.5">
                          {dexEntry?.types?.map((t, idx) => (
                            <span key={idx} className="text-[9px] px-1.5 py-0.2 rounded bg-gray-800 text-gray-300 font-medium">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      {isLead ? (
                        <span className="px-2.5 py-1 bg-amber-400 text-black text-xs font-black rounded-lg flex items-center gap-1 shadow">
                          <Crown className="w-3.5 h-3.5 fill-black" /> LÍDER (EMPIEZA 1º)
                        </span>
                      ) : (
                        <button
                          onClick={() => handleSetLead(slot)}
                          disabled={isReady}
                          className="px-2.5 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/50 text-amber-300 font-bold text-xs flex items-center gap-1 transition-all disabled:opacity-50"
                        >
                          <Crown className="w-3 h-3" /> Hacer Líder
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Inline Special Mechanic Selector */}
                  <div className="grid grid-cols-5 gap-1 text-xs">
                    <button
                      onClick={() => handleSelectMechanic(slot, 'none', mon)}
                      disabled={isReady}
                      className={`py-1.5 rounded-lg font-bold transition-all disabled:opacity-50 ${
                        currentMech === 'none'
                          ? 'bg-gray-700 text-white border border-gray-500'
                          : 'bg-black/50 text-gray-400 hover:text-white'
                      }`}
                    >
                      Ninguna
                    </button>

                    <button
                      onClick={() => handleSelectMechanic(slot, 'mega', mon)}
                      disabled={isReady || !availableMegas || availableMegas.length === 0}
                      className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-0.5 ${
                        !availableMegas || availableMegas.length === 0
                          ? 'bg-black/30 text-gray-600 opacity-40 cursor-not-allowed'
                          : currentMech === 'mega'
                          ? 'bg-red-600 text-white font-black shadow border border-white'
                          : 'bg-black/50 text-gray-300 hover:text-white'
                      }`}
                      title={!availableMegas || availableMegas.length === 0 ? 'Esta especie no posee Mega Evolución' : 'Asignar Mega Piedra'}
                    >
                      <span>★</span>
                      <span className="truncate">Mega</span>
                    </button>

                    <button
                      onClick={() => handleSelectMechanic(slot, 'zmove', mon)}
                      disabled={isReady}
                      className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-0.5 disabled:opacity-50 ${
                        currentMech === 'zmove'
                          ? 'bg-yellow-500 text-black font-black shadow border border-white'
                          : 'bg-black/50 text-gray-300 hover:text-white'
                      }`}
                    >
                      <span>⚡</span>
                      <span className="truncate">Z</span>
                    </button>

                    <button
                      onClick={() => handleSelectMechanic(slot, 'terastallize', mon)}
                      disabled={isReady}
                      className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-0.5 disabled:opacity-50 ${
                        currentMech === 'terastallize'
                          ? 'bg-cyan-500 text-black font-black shadow border border-white'
                          : 'bg-black/50 text-gray-300 hover:text-white'
                      }`}
                    >
                      <span>✦</span>
                      <span className="truncate">Tera</span>
                    </button>

                    <button
                      onClick={() => handleSelectMechanic(slot, 'dynamax', mon)}
                      disabled={isReady}
                      className={`py-1.5 rounded-lg font-bold transition-all flex items-center justify-center gap-0.5 disabled:opacity-50 ${
                        currentMech === 'dynamax'
                          ? 'bg-rose-600 text-white font-black shadow border border-white'
                          : 'bg-black/50 text-gray-300 hover:text-white'
                      }`}
                    >
                      <span>♦</span>
                      <span className="truncate">{hasGmaxCapability ? 'Gigamax' : 'D-Max'}</span>
                    </button>
                  </div>

                  {/* Sub-variant selectors (Mega Stone, Tera Type, Z-Crystal) */}
                  {currentMech === 'mega' && availableMegas && availableMegas.length > 1 && (
                    <div className="flex items-center gap-2 pt-1 border-t border-gray-800/80 text-xs">
                      <span className="text-[10px] text-red-300 font-bold">Piedra:</span>
                      <div className="flex gap-1.5">
                        {availableMegas.map((mega) => (
                          <button
                            key={mega.itemShowdown}
                            onClick={() => handleChangeMegaStone(slot, mega.itemShowdown)}
                            disabled={isReady}
                            className={`text-[11px] px-2 py-0.5 rounded-md font-bold transition-all disabled:opacity-50 ${
                              (config[slot]?.megaStone || availableMegas[0].itemShowdown) === mega.itemShowdown
                                ? 'bg-red-600 text-white shadow'
                                : 'bg-gray-800 text-gray-400 hover:text-white'
                            }`}
                          >
                            {mega.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentMech === 'terastallize' && (
                    <div className="flex items-center gap-2 pt-1 border-t border-gray-800/80 text-xs">
                      <span className="text-[10px] text-cyan-300 font-bold">Teratipo:</span>
                      <select
                        value={config[slot]?.teraType || dexEntry?.types?.[0] || 'Normal'}
                        onChange={(e) => handleChangeTeraType(slot, e.target.value)}
                        disabled={isReady}
                        className="bg-black border border-cyan-500/40 rounded px-1.5 py-0.5 text-xs text-cyan-200 font-bold focus:outline-none"
                      >
                        {TERA_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t} {TERA_TYPE_MAP[t] ? `(${TERA_TYPE_MAP[t]})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {currentMech === 'zmove' && (
                    <div className="flex items-center gap-2 pt-1 border-t border-gray-800/80 text-xs">
                      <span className="text-[10px] text-amber-300 font-bold">Cristal Z:</span>
                      <select
                        value={config[slot]?.zCrystal || getDefaultZCrystal(dexEntry?.types?.[0] || 'Normal')}
                        onChange={(e) => handleChangeZCrystal(slot, e.target.value)}
                        disabled={isReady}
                        className="bg-black border border-amber-500/40 rounded px-1.5 py-0.5 text-xs text-amber-200 font-bold focus:outline-none"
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
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
