import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, ShieldCheck, Swords, ChevronDown, ChevronUp, Sparkles, AlertTriangle } from 'lucide-react';
import { TYPES_LIST, TYPE_NAMES_ES, TYPE_COLORS, analyzeTeamSynergy } from '@/lib/calculator/typeMatrix';
import type { ParsedMon } from '@/lib/saveParser';
import { pokedex } from '@/data/pokedex';

const speciesIndex = new Map(pokedex.map(p => [p.id, p]));

interface TeamWeaknessMatrixProps {
  team: ParsedMon[];
}

export const TeamWeaknessMatrix: React.FC<TeamWeaknessMatrixProps> = ({ team }) => {
  const [expanded, setExpanded] = useState(false);

  // Mapear el equipo para el análisis
  const teamData = team.map(mon => {
    const pkm = speciesIndex.get(mon.speciesId);
    return {
      name: mon.nickname || mon.species || pkm?.name || `Mon #${mon.speciesId}`,
      types: pkm?.types || ['normal'],
      moves: (mon.moves || []).map(m => {
        // Extraer tipo de movimiento si existe
        return m.name;
      }),
    };
  });

  const analysis = analyzeTeamSynergy(teamData);

  if (team.length === 0) return null;

  return (
    <div className="w-full bg-card/80 backdrop-blur-md border border-border/80 rounded-2xl p-4 md:p-6 shadow-xl transition-all mb-6">
      {/* Header con resumen interactivo */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-lg md:text-xl text-foreground flex items-center gap-2">
              Matriz de Coberturas y Sinergia Defensiva
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                {team.length} Pokémon
              </span>
            </h3>
            <p className="text-xs md:text-sm text-muted-foreground">
              Análisis matemático de debilidades, resistencias y coberturas de tu equipo.
            </p>
          </div>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-secondary/60 hover:bg-secondary text-foreground border border-border/60 transition-all cursor-pointer"
        >
          {expanded ? (
            <>
              Ocultar Tabla Detallada <ChevronUp className="w-4 h-4" />
            </>
          ) : (
            <>
              Ver Matriz Completa 18x18 <ChevronDown className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Alertas Rápidas y Coberturas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4">
        {/* Debilidades Críticas */}
        <div className={`p-3.5 rounded-xl border transition-all ${
          analysis.criticalWeaknesses.length > 0
            ? 'bg-red-500/10 border-red-500/30 text-red-400'
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
        }`}>
          <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
            {analysis.criticalWeaknesses.length > 0 ? (
              <>
                <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
                <span>Vulnerabilidades Críticas Compartidas</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <span>Equipo Defensivamente Balanceado</span>
              </>
            )}
          </div>
          {analysis.criticalWeaknesses.length > 0 ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground mr-1">Ten cuidado con:</span>
              {analysis.criticalWeaknesses.map(t => (
                <span
                  key={t}
                  className={`text-xs px-2 py-0.5 rounded-md font-bold ${TYPE_COLORS[t] || 'bg-red-500 text-white'}`}
                >
                  {TYPE_NAMES_ES[t] || t} (3+ débiles)
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              No tienes 3 o más Pokémon débiles a un mismo tipo sin contar con alguna resistencia o inmunidad.
            </p>
          )}
        </div>

        {/* Resumen de Cobertura */}
        <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
          <div className="flex items-center justify-between font-bold text-sm mb-1.5">
            <div className="flex items-center gap-2">
              <Swords className="w-4 h-4 text-blue-400" />
              <span>Balance Elemental del Equipo</span>
            </div>
            <span className="text-xs font-mono bg-blue-500/20 px-2 py-0.5 rounded-full text-blue-300">
              18 Tipos
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Revisa la tabla expandible para planificar tus cambios de combate sin arriesgar vidas de Megalocker.
          </p>
        </div>
      </div>

      {/* Tabla Expandible 18 Tipos */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-x-auto pt-4 transition-all"
          >
            <table className="w-full text-xs text-left border-collapse border border-border/40 rounded-xl overflow-hidden">
              <thead className="bg-muted/60 text-muted-foreground font-semibold">
                <tr>
                  <th className="p-2.5 border-b border-border/40">Tipo Atacante</th>
                  <th className="p-2.5 border-b border-border/40 text-center text-red-400 font-bold">Débiles (2x/4x)</th>
                  <th className="p-2.5 border-b border-border/40 text-center text-emerald-400 font-bold">Resisten (0.5x/0.25x)</th>
                  <th className="p-2.5 border-b border-border/40 text-center text-purple-400 font-bold">Inmunes (0x)</th>
                  {analysis.profiles.map((p, idx) => (
                    <th key={idx} className="p-2.5 border-b border-border/40 text-center font-mono max-w-[90px] truncate" title={p.name}>
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {TYPES_LIST.map(t => {
                  const s = analysis.summary[t];
                  return (
                    <tr key={t} className="hover:bg-muted/30 transition-colors">
                      {/* Tipo */}
                      <td className="p-2 font-bold flex items-center gap-1.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${TYPE_COLORS[t] || 'bg-stone-500 text-white'}`}>
                          {TYPE_NAMES_ES[t] || t}
                        </span>
                      </td>

                      {/* Débiles */}
                      <td className="p-2 text-center font-bold">
                        {s.weakCount > 0 ? (
                          <span className={`px-2 py-0.5 rounded-full text-[11px] ${
                            s.weakCount >= 3 ? 'bg-red-500/30 text-red-400 font-black' : 'bg-red-500/10 text-red-400'
                          }`}>
                            {s.weakCount}
                          </span>
                        ) : (
                          <span className="text-muted-foreground/30">-</span>
                        )}
                      </td>

                      {/* Resisten */}
                      <td className="p-2 text-center font-bold">
                        {s.resistCount > 0 ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px]">
                            {s.resistCount}
                          </span>
                        ) : (
                          <span className="text-muted-foreground/30">-</span>
                        )}
                      </td>

                      {/* Inmunes */}
                      <td className="p-2 text-center font-bold">
                        {s.immuneCount > 0 ? (
                          <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[11px]">
                            {s.immuneCount}
                          </span>
                        ) : (
                          <span className="text-muted-foreground/30">-</span>
                        )}
                      </td>

                      {/* Cada Pokémon individual */}
                      {analysis.profiles.map((p, idx) => {
                        const mult = p.multipliers[t];
                        let badgeClass = 'text-muted-foreground/40';
                        let label = '1x';

                        if (mult === 0) {
                          badgeClass = 'bg-purple-500/30 text-purple-300 font-bold px-1.5 py-0.5 rounded';
                          label = '0x';
                        } else if (mult === 4) {
                          badgeClass = 'bg-red-600/40 text-red-300 font-black px-1.5 py-0.5 rounded animate-pulse';
                          label = '4x';
                        } else if (mult === 2) {
                          badgeClass = 'bg-red-500/20 text-red-400 font-bold px-1.5 py-0.5 rounded';
                          label = '2x';
                        } else if (mult === 0.25) {
                          badgeClass = 'bg-emerald-600/40 text-emerald-300 font-black px-1.5 py-0.5 rounded';
                          label = '¼x';
                        } else if (mult === 0.5) {
                          badgeClass = 'bg-emerald-500/20 text-emerald-400 font-bold px-1.5 py-0.5 rounded';
                          label = '½x';
                        }

                        return (
                          <td key={idx} className="p-2 text-center font-mono text-[11px]">
                            <span className={badgeClass}>{label}</span>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
