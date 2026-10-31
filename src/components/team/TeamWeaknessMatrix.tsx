import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Swords, AlertTriangle, Sparkles, LayoutGrid, TableProperties, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TYPES_LIST, TYPE_NAMES_ES, TYPE_COLORS, analyzeTeamSynergy, getDefensiveMultiplier } from '@/lib/calculator/typeMatrix';
import type { ParsedMon } from '@/lib/saveParser';
import { pokedex } from '@/data/pokedex';
import { MOVES } from '@/data/moves';

const speciesIndex = new Map(pokedex.map(p => [p.id, p]));

interface TeamWeaknessMatrixModalProps {
  isOpen: boolean;
  onClose: () => void;
  team: ParsedMon[];
}

export const TeamWeaknessMatrixModal: React.FC<TeamWeaknessMatrixModalProps> = ({ isOpen, onClose, team }) => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'offensive' | 'table'>('grid');

  if (!isOpen || !team || team.length === 0) return null;

  // Mapear el equipo para el análisis
  const teamData = (team || []).map(mon => {
    if (!mon) return { id: 1, name: 'Pokémon', types: ['normal'], moves: [] };
    const pkm = mon.species ? speciesIndex.get(mon.species) : undefined;
    return {
      id: mon.species || 0,
      name: mon.nickname || pkm?.name || (mon.species ? `Mon #${mon.species}` : 'Pokémon'),
      types: pkm?.types || ['normal'],
      moves: (mon.moves || []).map(m => {
        if (typeof m === 'number') {
          return MOVES[m]?.type || '';
        }
        if (typeof m === 'object' && m !== null) {
          return (m as { type?: string; name?: string }).type || (m as { type?: string; name?: string }).name || '';
        }
        if (typeof m === 'string') {
          return m;
        }
        return '';
      }).filter(Boolean),
    };
  });

  const analysis = analyzeTeamSynergy(teamData);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md pb-28 sm:pb-16 overflow-y-auto animate-in fade-in duration-150">
      <div className="relative w-full max-w-4xl bg-[#090d16] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] my-auto">
        {/* Header Compacto */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-emerald-500/10 via-primary/10 to-blue-500/10 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-white flex items-center gap-2 leading-none">
                Sinergia y Coberturas del Equipo
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono">
                  {team.length} Pokémon
                </span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Selector de Vista (Panel Defensivo vs Cobertura Ofensiva vs Tabla) */}
            <div className="flex items-center bg-black/40 rounded-lg p-0.5 border border-white/10">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-2 py-1 rounded-md text-[11px] font-medium flex items-center gap-1 transition-all cursor-pointer ${
                  viewMode === 'grid' ? 'bg-emerald-500/25 text-emerald-300 font-bold' : 'text-white/50 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3 h-3" /> Panel
              </button>
              <button
                onClick={() => setViewMode('offensive')}
                className={`px-2 py-1 rounded-md text-[11px] font-medium flex items-center gap-1 transition-all cursor-pointer ${
                  viewMode === 'offensive' ? 'bg-orange-500/25 text-orange-300 font-bold' : 'text-white/50 hover:text-white'
                }`}
              >
                <Swords className="w-3 h-3" /> Ofensiva
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`px-2 py-1 rounded-md text-[11px] font-medium flex items-center gap-1 transition-all cursor-pointer ${
                  viewMode === 'table' ? 'bg-emerald-500/25 text-emerald-300 font-bold' : 'text-white/50 hover:text-white'
                }`}
              >
                <TableProperties className="w-3 h-3" /> Tabla 18x18
              </button>
            </div>

            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Cerrar" className="rounded-full h-7 w-7 text-white/70 hover:text-white hover:bg-white/10 active:scale-95">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Resumen Superior de Alertas */}
        <div className="px-4 py-2 bg-[#0d1322] border-b border-white/10 shrink-0">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              {viewMode === 'offensive' ? (
                analysis.uncoveredOffensiveTypes.length > 0 ? (
                  <>
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                      <span>Sin cobertura supereficaz contra:</span>
                    </div>
                    {analysis.uncoveredOffensiveTypes.map(t => (
                      <span
                        key={t}
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${TYPE_COLORS[t] || 'bg-stone-500 text-white'}`}
                      >
                        {TYPE_NAMES_ES[t] || t}
                      </span>
                    ))}
                  </>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>¡Cobertura Ofensiva Total! (18/18 tipos golpeados supereficaz)</span>
                  </div>
                )
              ) : (
                analysis.criticalWeaknesses.length > 0 ? (
                  <>
                    <div className="flex items-center gap-1 text-xs font-bold text-red-400">
                      <AlertTriangle className="w-3.5 h-3.5 animate-pulse text-red-500" />
                      <span>Vulnerabilidad Crítica:</span>
                    </div>
                    {analysis.criticalWeaknesses.map(t => (
                      <span
                        key={t}
                        onClick={() => setSelectedType(t)}
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold cursor-pointer transition-transform hover:scale-105 ${TYPE_COLORS[t] || 'bg-red-500 text-white'}`}
                      >
                        {TYPE_NAMES_ES[t] || t} (3+ débiles)
                      </span>
                    ))}
                  </>
                ) : (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Equipo balanceado defensivamente (Sin debilidades triples huérfanas)</span>
                  </div>
                )
              )}
            </div>

            <div className="text-[11px] text-white/60 flex items-center gap-1.5 shrink-0">
              {viewMode === 'offensive' ? (
                <span className="font-mono text-orange-400 font-bold">
                  {analysis.coveredOffensiveTypes.length} / 18 Cubiertos ({Math.round((analysis.coveredOffensiveTypes.length / 18) * 100)}%)
                </span>
              ) : (
                <span className="font-mono text-blue-400 font-bold">18 Tipos Analizados</span>
              )}
            </div>
          </div>
        </div>

        {/* Cuerpo Principal */}
        <div className="p-3 sm:p-4 bg-[#070a11] overflow-y-auto flex-1">
          {viewMode === 'grid' && (
            <div className="space-y-3">
              {/* Cuadrícula Táctica de 18 Tipos (6x3) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {TYPES_LIST.map(t => {
                  const s = analysis.summary[t];
                  const isSelected = selectedType === t;
                  const hasWeakness = s.weakCount > 0;
                  const isCritical = s.weakCount >= 3;

                  return (
                    <button
                      key={t}
                      onClick={() => setSelectedType(isSelected ? null : t)}
                      className={`p-2 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                        isSelected
                          ? 'bg-white/10 border-primary shadow-[0_0_12px_rgba(255,255,255,0.15)] scale-[1.02]'
                          : isCritical
                          ? 'bg-red-500/10 border-red-500/40 hover:bg-red-500/15'
                          : hasWeakness
                          ? 'bg-white/[0.03] border-white/10 hover:bg-white/[0.06]'
                          : 'bg-emerald-500/5 border-emerald-500/20 hover:bg-emerald-500/10'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${TYPE_COLORS[t] || 'bg-stone-500 text-white'}`}>
                          {TYPE_NAMES_ES[t] || t}
                        </span>
                        {isCritical && (
                          <span className="text-[9px] px-1 rounded bg-red-500 text-white font-black animate-pulse">
                            ¡OJO!
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] font-mono">
                        {s.weakCount > 0 ? (
                          <span className={`font-bold ${isCritical ? 'text-red-400 font-black' : 'text-orange-300'}`}>
                            {s.weakCount} Déb.
                          </span>
                        ) : (
                          <span className="text-white/30">0 Déb.</span>
                        )}
                        <span className="text-white/20">|</span>
                        {s.resistCount > 0 ? (
                          <span className="text-emerald-400 font-bold">{s.resistCount} Res.</span>
                        ) : (
                          <span className="text-white/30">0 Res.</span>
                        )}
                        {s.immuneCount > 0 && (
                          <span className="text-purple-300 font-bold">({s.immuneCount} Inm.)</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Detalle Spotlight del Tipo Seleccionado (Foco en los 6 Pokémon) */}
              {selectedType && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 rounded-xl bg-white/[0.04] border border-primary/30"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-2">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      Impacto del Tipo{' '}
                      <span className={`px-2 py-0.5 rounded text-[11px] font-bold ${TYPE_COLORS[selectedType]}`}>
                        {TYPE_NAMES_ES[selectedType]}
                      </span>{' '}
                      en tus Pokémon:
                    </span>
                    <button
                      onClick={() => setSelectedType(null)}
                      className="text-[10px] text-white/50 hover:text-white cursor-pointer"
                    >
                      Cerrar detalle ✕
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                    {analysis.profiles.map((p, idx) => {
                      const mult = p.multipliers[selectedType];
                      const monInfo = teamData[idx];

                      let badge = 'text-white/40 border-white/10 bg-black/30';
                      let text = '1x Normal';

                      if (mult === 0) {
                        badge = 'text-purple-300 border-purple-500/40 bg-purple-500/20 font-bold';
                        text = '0x Inmune';
                      } else if (mult === 4) {
                        badge = 'text-red-300 border-red-500/60 bg-red-500/30 font-black animate-pulse';
                        text = '4x Crítico';
                      } else if (mult === 2) {
                        badge = 'text-orange-300 border-orange-500/40 bg-orange-500/20 font-bold';
                        text = '2x Débil';
                      } else if (mult === 0.25) {
                        badge = 'text-emerald-300 border-emerald-500/60 bg-emerald-500/30 font-black';
                        text = '¼x Muy Res.';
                      } else if (mult === 0.5) {
                        badge = 'text-emerald-400 border-emerald-500/40 bg-emerald-500/20 font-bold';
                        text = '½x Resiste';
                      }

                      return (
                        <div key={idx} className={`p-2 rounded-lg border text-center ${badge}`}>
                          <div className="w-8 h-8 mx-auto mb-1">
                            <img
                              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${monInfo?.id || 1}.png`}
                              alt={p.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="text-[10px] font-bold truncate">{p.name}</div>
                          <div className="text-[9px] font-mono mt-0.5">{text}</div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {viewMode === 'offensive' && (
            /* Vista de Cobertura Ofensiva */
            <div className="space-y-3">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
                {TYPES_LIST.map(t => {
                  const isCovered = analysis.coveredOffensiveTypes.includes(t);
                  // Encontrar qué miembros del equipo tienen ataque supereficaz contra este tipo
                  const counters = teamData.filter(mon => 
                    mon.moves.some(atkType => getDefensiveMultiplier(atkType, [t]) >= 2)
                  );

                  return (
                    <div
                      key={t}
                      className={`p-2.5 rounded-xl border text-left transition-all relative overflow-hidden flex flex-col justify-between min-h-[92px] ${
                        isCovered
                          ? 'bg-emerald-500/10 border-emerald-500/40'
                          : 'bg-white/[0.02] border-white/10 opacity-70'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${TYPE_COLORS[t] || 'bg-stone-500 text-white'}`}>
                            {TYPE_NAMES_ES[t] || t}
                          </span>
                          {isCovered ? (
                            <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-300 font-bold flex items-center gap-0.5">
                              <CheckCircle2 className="w-2.5 h-2.5 inline" /> 2x
                            </span>
                          ) : (
                            <span className="text-[9px] px-1 rounded bg-white/10 text-white/50 font-mono">
                              Neutro
                            </span>
                          )}
                        </div>

                        <div className="text-[10px] text-muted-foreground">
                          {isCovered ? (
                            <span className="text-emerald-400 font-medium">Cubierto por:</span>
                          ) : (
                            <span className="text-white/40 italic">Sin ventaja</span>
                          )}
                        </div>
                      </div>

                      {counters.length > 0 ? (
                        <div className="flex items-center gap-1 mt-1.5 overflow-hidden">
                          {counters.slice(0, 3).map((c, i) => (
                            <div
                              key={i}
                              title={c.name}
                              className="w-5 h-5 rounded-full bg-black/40 border border-emerald-500/40 overflow-hidden shrink-0 flex items-center justify-center"
                            >
                              <img
                                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${c.id || 1}.png`}
                                alt={c.name}
                                className="w-full h-full object-contain"
                              />
                            </div>
                          ))}
                          {counters.length > 3 && (
                            <span className="text-[9px] text-white/50 font-mono">+{counters.length - 3}</span>
                          )}
                        </div>
                      ) : (
                        <div className="text-[9px] text-amber-400/80 font-mono mt-1">⚠️ Hueco</div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {viewMode === 'table' && (
            /* Vista Tabla 18x18 Pro con Cabecera y Columna Sticky */
            <div className="max-h-[62vh] overflow-auto rounded-xl border border-white/10 shadow-inner relative hide-scrollbar">
              <table className="w-full text-xs text-left border-collapse">
                <thead className="sticky top-0 bg-[#0d1322] text-white/70 font-semibold text-[11px] z-20 shadow-md">
                  <tr>
                    <th className="p-2 border-b border-white/10 sticky left-0 bg-[#0d1322] z-30 shadow-[2px_0_5px_rgba(0,0,0,0.5)]">
                      Tipo
                    </th>
                    <th className="p-2 border-b border-white/10 text-center text-red-400">Débiles</th>
                    <th className="p-2 border-b border-white/10 text-center text-emerald-400">Resisten</th>
                    <th className="p-2 border-b border-white/10 text-center text-purple-400">Inmunes</th>
                    {analysis.profiles.map((p, idx) => {
                      const mon = teamData[idx];
                      return (
                        <th key={idx} className="p-2 border-b border-white/10 text-center font-mono min-w-[70px] max-w-[90px]">
                          <div className="w-6 h-6 mx-auto mb-0.5">
                            <img
                              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon?.id || 1}.png`}
                              alt={p.name}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="truncate text-[10px] text-white font-bold leading-tight">{p.name}</div>
                          <div className="flex items-center justify-center gap-0.5 mt-0.5">
                            {mon?.types.map(t => (
                              <span key={t} className={`text-[8px] px-1 rounded font-bold ${TYPE_COLORS[t] || 'bg-stone-500'}`}>
                                {t.slice(0, 3).toUpperCase()}
                              </span>
                            ))}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-[11px]">
                  {TYPES_LIST.map(t => {
                    const s = analysis.summary[t];
                    const isSelected = selectedType === t;
                    return (
                      <tr
                        key={t}
                        onClick={() => setSelectedType(isSelected ? null : t)}
                        className={`transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-primary/20 hover:bg-primary/25 border-l-4 border-l-primary'
                            : 'hover:bg-white/[0.04]'
                        }`}
                      >
                        <td className="p-1.5 font-bold sticky left-0 bg-[#090d16] z-10 border-r border-white/10 shadow-[2px_0_5px_rgba(0,0,0,0.5)]">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] ${TYPE_COLORS[t]}`}>
                            {TYPE_NAMES_ES[t]}
                          </span>
                        </td>
                        <td className="p-1.5 text-center font-mono font-bold text-red-400">{s.weakCount || '-'}</td>
                        <td className="p-1.5 text-center font-mono font-bold text-emerald-400">{s.resistCount || '-'}</td>
                        <td className="p-1.5 text-center font-mono font-bold text-purple-400">{s.immuneCount || '-'}</td>
                        {analysis.profiles.map((p, idx) => {
                          const mult = p.multipliers[t];
                          let color = 'text-white/30';
                          let label = '1x';
                          if (mult === 0) { color = 'text-purple-300 font-bold'; label = '0x'; }
                          else if (mult === 4) { color = 'text-red-400 font-black'; label = '4x'; }
                          else if (mult === 2) { color = 'text-orange-400 font-bold'; label = '2x'; }
                          else if (mult === 0.25) { color = 'text-emerald-300 font-black'; label = '¼x'; }
                          else if (mult === 0.5) { color = 'text-emerald-400 font-bold'; label = '½x'; }
                          return (
                            <td key={idx} className={`p-1.5 text-center font-mono ${color}`}>{label}</td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
