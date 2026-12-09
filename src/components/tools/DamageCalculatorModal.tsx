import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Swords, Shield, Zap, Copy, Check, Sparkles, Search, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pokedex } from '@/data/pokedex';
import { calculateDamage, type DamageCalcParams } from '@/lib/calculator/damageCalculator';
import { TYPES_LIST, TYPE_NAMES_ES, TYPE_COLORS } from '@/lib/calculator/typeMatrix';
import { DETAILED_MOVES, findMoveByName, type DetailedMove } from '@/lib/calculator/moveData';
import { OFFENSIVE_ITEMS, DEFENSIVE_ITEMS } from '@/lib/calculator/itemData';
import { MOVES } from '@/data/moves';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

import type { RandomizerTrainerPokemon } from '@/types/randomizer';

interface DamageCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAttackerSpecies?: string;
  initialDefenderSpecies?: string;
  initialAttackerLevel?: number;
  initialAttackerMoves?: number[];
  pendingBossName?: string;
  pendingBossPokemon?: string;
  pendingBossLevel?: number;
  pendingBossTeam?: RandomizerTrainerPokemon[];
}

export const DamageCalculatorModal: React.FC<DamageCalculatorModalProps> = ({
  isOpen,
  onClose,
  initialAttackerSpecies,
  initialDefenderSpecies,
  initialAttackerLevel,
  initialAttackerMoves,
  pendingBossName,
  pendingBossPokemon,
  pendingBossLevel,
  pendingBossTeam,
}) => {
  // Atacante
  const [attackerQuery, setAttackerQuery] = useState(initialAttackerSpecies || 'Pikachu');
  const [attackerLevel, setAttackerLevel] = useState(initialAttackerLevel || 50);
  const [attackerStage, setAttackerStage] = useState(0);
  const [attackerItem, setAttackerItem] = useState('none');
  const [attackerTera, setAttackerTera] = useState(false);
  const [attackerTeraType, setAttackerTeraType] = useState('electric');
  const [isCritical, setIsCritical] = useState(false);

  // Defensor
  const [defenderQuery, setDefenderQuery] = useState(initialDefenderSpecies || 'Gyarados');
  const [defenderLevel, setDefenderLevel] = useState(50);
  const [defenderStage, setDefenderStage] = useState(0);
  const [defenderItem, setDefenderItem] = useState('none');
  const [defenderTera, setDefenderTera] = useState(false);
  const [defenderTeraType, setDefenderTeraType] = useState('water');
  const [hasReflect, setHasReflect] = useState(false);
  const [hasLightScreen, setHasLightScreen] = useState(false);

  // Movimiento
  const [moveSearch, setMoveSearch] = useState('Rayo');
  const [movePower, setMovePower] = useState(90);
  const [moveType, setMoveType] = useState('electric');
  const [moveCategory, setMoveCategory] = useState<'physical' | 'special'>('special');
  const [showMoveDropdown, setShowMoveDropdown] = useState(false);
  const [moveTypeFilter, setMoveTypeFilter] = useState<string>('all');

  useEffect(() => {
    if (initialAttackerSpecies) {
      setAttackerQuery(initialAttackerSpecies);
    }
  }, [initialAttackerSpecies, isOpen]);

  useEffect(() => {
    if (initialAttackerLevel) {
      setAttackerLevel(initialAttackerLevel);
    }
  }, [initialAttackerLevel, isOpen]);

  // Entorno
  const [weather, setWeather] = useState<'none' | 'sun' | 'rain' | 'sandstorm' | 'snow'>('none');
  const [copied, setCopied] = useState(false);

  // Encontrar Pokémon
  const attackerPkm = useMemo(() => {
    const q = (attackerQuery || '').toLowerCase().trim();
    return pokedex.find(p => p && p.name && p.name.toLowerCase() === q) || pokedex[24] || pokedex[0] || { name: 'Pikachu', id: 25, types: ['electric'], stats: { hp: 35, atk: 55, def: 40, spa: 50, spd: 50, spe: 90 } };
  }, [attackerQuery]);

  const defenderPkm = useMemo(() => {
    const q = (defenderQuery || '').toLowerCase().trim();
    return pokedex.find(p => p && p.name && p.name.toLowerCase() === q) || pokedex[129] || pokedex[1] || { name: 'Gyarados', id: 130, types: ['water', 'flying'], stats: { hp: 95, atk: 125, def: 79, spa: 60, spd: 100, spe: 81 } };
  }, [defenderQuery]);

  // Ataques reales aprendidos del Pokémon atacante si se pasaron por prop
  const attackerActualMoves = useMemo(() => {
    if (!initialAttackerMoves || initialAttackerMoves.length === 0) return [];
    return initialAttackerMoves
      .map(id => {
        const m = MOVES[id];
        if (!m) return null;
        const detailed = findMoveByName(m.name);
        if (detailed) return detailed;
        // MOVES solo guarda nombre y tipo: sin datos de poder, se usa un fallback neutro.
        const fallback: DetailedMove = {
          id,
          name: m.name,
          nameEn: m.name,
          power: 0,
          type: m.type || 'normal',
          category: 'physical',
        };
        return fallback;
      })
      .filter(Boolean) as DetailedMove[];
  }, [initialAttackerMoves]);

  // Filtrar movimientos para el autocompletado y por tipo seleccionado
  const filteredMoves = useMemo(() => {
    let list = DETAILED_MOVES;
    if (moveTypeFilter !== 'all') {
      list = list.filter(m => m.type.toLowerCase() === moveTypeFilter.toLowerCase());
    }
    if (!moveSearch || !moveSearch.trim()) return list.slice(0, 15);
    const q = moveSearch.toLowerCase().trim();
    return list.filter(m => 
      (m.name && m.name.toLowerCase().includes(q)) || 
      (m.nameEn && m.nameEn.toLowerCase().includes(q))
    ).slice(0, 15);
  }, [moveSearch, moveTypeFilter]);

  // Selección automática de movimiento
  const handleSelectMove = (m: DetailedMove) => {
    if (!m) return;
    setMoveSearch(m.name || 'Ataque');
    setMovePower(m.power ?? 50);
    setMoveType(m.type || 'normal');
    setMoveCategory(m.category || 'physical');
    setShowMoveDropdown(false);
  };

  // Movimientos sugeridos según el tipo del atacante
  const suggestedMoves = useMemo(() => {
    const types = attackerPkm?.types || ['normal'];
    return DETAILED_MOVES.filter(m => types.includes(m.type) && m.power > 0).slice(0, 4);
  }, [attackerPkm]);

  // Ejecutar cálculo de daño
  const calcResult = useMemo(() => {
    const params: DamageCalcParams = {
      attacker: {
        name: attackerPkm.name,
        level: attackerLevel,
        types: attackerPkm.types,
        baseStats: {
          hp: attackerPkm.stats?.hp || 50,
          atk: attackerPkm.stats?.atk || 50,
          def: attackerPkm.stats?.def || 50,
          spa: attackerPkm.stats?.spa || 50,
          spd: attackerPkm.stats?.spd || 50,
          spe: attackerPkm.stats?.spe || 50,
        },
        stage: attackerStage,
        item: attackerItem,
        isTerastallized: attackerTera,
        teraType: attackerTeraType,
        isCritical: isCritical,
      },
      defender: {
        name: defenderPkm.name,
        level: defenderLevel,
        types: defenderPkm.types,
        baseStats: {
          hp: defenderPkm.stats?.hp || 50,
          atk: defenderPkm.stats?.atk || 50,
          def: defenderPkm.stats?.def || 50,
          spa: defenderPkm.stats?.spa || 50,
          spd: defenderPkm.stats?.spd || 50,
          spe: defenderPkm.stats?.spe || 50,
        },
        stage: defenderStage,
        item: defenderItem,
        isTerastallized: defenderTera,
        teraType: defenderTeraType,
        hasReflect: hasReflect,
        hasLightScreen: hasLightScreen,
      },
      move: {
        name: moveSearch || 'Ataque',
        power: movePower,
        type: moveType,
        category: moveCategory,
      },
      environment: {
        weather: weather,
      },
    };

    return calculateDamage(params);
  }, [
    attackerPkm, attackerLevel, attackerStage, attackerItem, attackerTera, attackerTeraType, isCritical,
    defenderPkm, defenderLevel, defenderStage, defenderItem, defenderTera, defenderTeraType, hasReflect, hasLightScreen,
    moveSearch, movePower, moveType, moveCategory, weather,
  ]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${calcResult.description} — ${calcResult.koChance}`);
    setCopied(true);
    toast.success('Cálculo copiado');
    setTimeout(() => setCopied(false), 2000);
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md pb-28 sm:pb-16 overflow-y-auto animate-in fade-in duration-150">
      <div className="relative w-full max-w-4xl bg-[#090d16] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh] my-auto">
        {/* Header Compacto */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-gradient-to-r from-orange-500/10 via-primary/10 to-blue-500/10 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-primary/20 text-primary border border-primary/30">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-bold text-sm text-white flex items-center gap-2 leading-none">
                Calculadora de Daño Táctica
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary font-mono">
                  Showdown Formula
                </span>
              </h2>
            </div>
          </div>

          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Cerrar" className="rounded-full h-7 w-7 text-white/70 hover:text-white hover:bg-white/10 active:scale-95">
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Hero Result Banner (Cálculo en Tiempo Real) */}
        <div className="px-4 py-3 bg-gradient-to-b from-[#0f172a] to-[#070a11] border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-2">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${attackerPkm.id || 25}.png`}
                alt={attackerPkm.name}
                className="w-10 h-10 object-contain drop-shadow"
              />
              <span className="text-xs font-bold text-white/50">VS</span>
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${defenderPkm.id || 130}.png`}
                alt={defenderPkm.name}
                className="w-10 h-10 object-contain drop-shadow"
              />
            </div>

            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-xl sm:text-2xl font-black text-yellow-400 font-mono tracking-tight">
                  {calcResult.minDamage} - {calcResult.maxDamage} PS
                </span>
                <span className="text-sm font-bold text-white/80 font-mono">
                  ({calcResult.minPercent}% - {calcResult.maxPercent}%)
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-bold text-primary flex items-center gap-1">
                  <Swords className="w-3 h-3 inline" /> {calcResult.koChance}
                </span>
                {calcResult.isStab && (
                  <span className="text-[10px] bg-primary/20 text-primary font-bold px-1.5 rounded">
                    STAB 1.5x
                  </span>
                )}
                {calcResult.effectiveness !== 1 && (
                  <span className={`text-[10px] font-bold px-1.5 rounded ${
                    calcResult.effectiveness > 1 ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'
                  }`}>
                    x{calcResult.effectiveness} Efectividad
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] text-white/50 font-mono">PS Rival</div>
              <div className="text-xs font-mono font-bold text-white/80">{calcResult.defenderMaxHp} PS</div>
            </div>
            {/* Barra visual de PS del rival */}
            <div className="w-24 sm:w-32 bg-black/50 rounded-full h-2.5 overflow-hidden border border-white/10 hidden sm:block">
              <div
                className={`h-full transition-all duration-300 ${
                  calcResult.minPercent >= 100 ? 'bg-red-500' : calcResult.minPercent >= 50 ? 'bg-yellow-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${Math.min(100, calcResult.maxPercent)}%` }}
              />
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="text-xs border-white/10 hover:bg-white/10 h-8 gap-1.5"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </Button>
          </div>
        </div>

        {/* 3 Columnas Tácticas: Atacante | Movimiento | Defensor */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-3 sm:p-4 overflow-y-auto flex-1 bg-[#070a11]">
          {/* Columna 1: Atacante */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
              <span className="font-bold text-xs text-orange-400 flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5" /> Atacante
              </span>
              <span className="text-[10px] font-mono text-white/50">{attackerPkm.types.join('/')}</span>
            </div>

            {/* Selector de Pokémon */}
            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Especie:</label>
              <select
                value={attackerQuery}
                onChange={(e) => setAttackerQuery(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white font-medium focus:border-primary"
              >
                {pokedex.map(p => (
                  <option key={p.id} value={p.name} className="bg-[#0f172a] text-white">
                    #{String(p.id).padStart(3, '0')} - {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Nivel y Boost */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Nivel:</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={attackerLevel}
                  onChange={(e) => setAttackerLevel(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1 text-xs font-mono text-white text-center font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Boost Atk/SpA:</label>
                <select
                  value={attackerStage}
                  onChange={(e) => setAttackerStage(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1 text-xs text-white font-mono text-center font-bold"
                >
                  <option value={-6}>-6</option>
                  <option value={-5}>-5</option>
                  <option value={-4}>-4</option>
                  <option value={-3}>-3</option>
                  <option value={-2}>-2</option>
                  <option value={-1}>-1</option>
                  <option value={0}>0</option>
                  <option value={1}>+1</option>
                  <option value={2}>+2</option>
                  <option value={3}>+3</option>
                  <option value={4}>+4</option>
                  <option value={5}>+5</option>
                  <option value={6}>+6</option>
                </select>
              </div>
            </div>

            {/* Objeto Ofensivo */}
            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Objeto Ofensivo:</label>
              <select
                value={attackerItem}
                onChange={(e) => setAttackerItem(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white font-medium"
              >
                {OFFENSIVE_ITEMS.map(item => (
                  <option key={item.id} value={item.id} className="bg-[#0f172a]">
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Crítico y Teracristal */}
            <div className="flex items-center justify-between pt-1 text-[11px]">
              <label className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isCritical}
                  onChange={(e) => setIsCritical(e.target.checked)}
                  className="rounded text-primary h-3.5 w-3.5"
                />
                <span>Crítico (1.5x)</span>
              </label>
              <label className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={attackerTera}
                  onChange={(e) => setAttackerTera(e.target.checked)}
                  className="rounded text-primary h-3.5 w-3.5"
                />
                <span>Teracristal</span>
              </label>
            </div>
          </div>

          {/* Columna 2: Movimiento Inteligente con Filtros Rápidos */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5 relative">
            <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
              <span className="font-bold text-xs text-yellow-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" /> Movimiento y Clima
              </span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${TYPE_COLORS[moveType] || 'bg-stone-500 text-white'}`}>
                {TYPE_NAMES_ES[moveType] || moveType}
              </span>
            </div>

            {/* Accesos directos a los movimientos reales aprendidos del Pokémon atacante */}
            {attackerActualMoves.length > 0 && (
              <div className="p-2 rounded-lg bg-yellow-400/5 border border-yellow-400/20">
                <span className="text-[10px] text-yellow-400 font-bold block mb-1.5">
                  Ataques aprendidos de {attackerPkm.name}:
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {attackerActualMoves.map(m => (
                    <button
                      key={m.id || m.name}
                      type="button"
                      onClick={() => handleSelectMove(m)}
                      className={`text-[9px] px-2 py-1 rounded-md border font-bold transition-all cursor-pointer flex items-center gap-1 active:scale-95 ${
                        moveSearch.toLowerCase() === m.name.toLowerCase()
                          ? 'bg-yellow-400 text-yellow-950 border-yellow-400 shadow-sm'
                          : 'bg-white/5 hover:bg-white/15 text-white/90 border-white/15'
                      }`}
                    >
                      <span>{m.name}</span>
                      <span className="opacity-70 font-mono">({m.power > 0 ? m.power : '-'})</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Filtro rápido por tipo elemental */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10px] text-white/50">Filtro por Tipo:</label>
                {moveTypeFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setMoveTypeFilter('all')}
                    className="text-[9px] text-white/50 hover:text-white cursor-pointer"
                  >
                    Restablecer ✕
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[9px]">
                <button
                  type="button"
                  onClick={() => setMoveTypeFilter('all')}
                  className={`px-1.5 py-0.5 rounded font-bold transition-all cursor-pointer shrink-0 ${
                    moveTypeFilter === 'all' ? 'bg-yellow-400 text-yellow-950' : 'bg-white/5 text-white/50 hover:text-white'
                  }`}
                >
                  Todos
                </button>
                {TYPES_LIST.map(t => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setMoveTypeFilter(t === moveTypeFilter ? 'all' : t)}
                    className={`px-1.5 py-0.5 rounded font-bold transition-all cursor-pointer shrink-0 ${
                      moveTypeFilter === t ? `${TYPE_COLORS[t]} ring-1 ring-white shadow-sm` : 'bg-white/5 text-white/50 hover:text-white'
                    }`}
                  >
                    {TYPE_NAMES_ES[t]}
                  </button>
                ))}
              </div>
            </div>

            {/* Selector de Movimiento con Autocompletado */}
            <div className="relative">
              <div className="flex items-center justify-between mb-0.5">
                <label className="text-[10px] text-white/50">Buscar / Escribir Ataque:</label>
                <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-0.5">
                  <CheckCircle2 className="w-2.5 h-2.5" /> Auto-asigna BP y Tipo
                </span>
              </div>
              <div className="relative">
                <input
                  type="text"
                  value={moveSearch}
                  onFocus={() => setShowMoveDropdown(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (filteredMoves.length > 0) {
                        handleSelectMove(filteredMoves[0]);
                      }
                    }
                  }}
                  onChange={(e) => {
                    setMoveSearch(e.target.value);
                    setShowMoveDropdown(true);
                    const exact = findMoveByName(e.target.value);
                    if (exact) {
                      setMovePower(exact.power);
                      setMoveType(exact.type);
                      setMoveCategory(exact.category);
                    }
                  }}
                  placeholder="Ej: Rayo, Terremoto, Lanzallamas..."
                  className="w-full bg-black/50 border border-white/20 focus:border-yellow-400 rounded-lg p-1.5 text-xs text-white placeholder:text-white/30 font-medium"
                />
              </div>

              {/* Dropdown flotante con resultados */}
              {showMoveDropdown && (
                <div 
                  className="absolute left-0 right-0 top-full mt-1 z-50 bg-[#0f172a] border border-white/20 rounded-xl shadow-2xl max-h-48 overflow-y-auto divide-y divide-white/5"
                  onMouseLeave={() => setShowMoveDropdown(false)}
                >
                  {filteredMoves.length > 0 ? (
                    filteredMoves.map(m => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => handleSelectMove(m)}
                        className="w-full px-2.5 py-1.5 text-left text-xs flex items-center justify-between hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[9px] px-1 py-0.2 rounded font-bold ${TYPE_COLORS[m.type]}`}>
                            {TYPE_NAMES_ES[m.type] || m.type}
                          </span>
                          <span className="font-bold text-white">{m.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-white/60 font-mono">
                          <span className="text-yellow-400 font-bold">{m.power > 0 ? `${m.power} BP` : 'Estado'}</span>
                          <span>•</span>
                          <span>{m.category === 'physical' ? 'Físico' : 'Especial'}</span>
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="p-2 text-center text-xs text-white/40">
                      No se encontraron ataques. Puedes escribir la potencia manualmente.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Accesos Rápidos de Ataques del Tipo del Atacante */}
            {suggestedMoves.length > 0 && (
              <div className="flex items-center gap-1 flex-wrap pt-0.5">
                <span className="text-[9px] text-white/40">Sugeridos STAB:</span>
                {suggestedMoves.map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMove(m)}
                    className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 hover:bg-white/15 text-white/80 border border-white/10 transition-all cursor-pointer truncate max-w-[100px]"
                    title={`${m.name} (${m.power} BP)`}
                  >
                    {m.name} ({m.power})
                  </button>
                ))}
              </div>
            )}

            {/* Ajuste Manual de Potencia, Tipo y Categoría */}
            <div className="grid grid-cols-3 gap-1.5">
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Potencia (BP):</label>
                <input
                  type="number"
                  min="0"
                  max="250"
                  value={movePower}
                  onChange={(e) => setMovePower(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1 text-xs font-mono text-white text-center font-bold text-yellow-300"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Tipo:</label>
                <select
                  value={moveType}
                  onChange={(e) => setMoveType(e.target.value)}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1 text-xs text-white font-medium"
                >
                  {TYPES_LIST.map(t => (
                    <option key={t} value={t} className="bg-[#0f172a]">{TYPE_NAMES_ES[t] || t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Categoría:</label>
                <select
                  value={moveCategory}
                  onChange={(e) => setMoveCategory(e.target.value as 'physical' | 'special')}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1 text-xs text-white font-medium"
                >
                  <option value="physical" className="bg-[#0f172a]">Físico</option>
                  <option value="special" className="bg-[#0f172a]">Especial</option>
                </select>
              </div>
            </div>

            {/* Clima */}
            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Clima:</label>
              <div className="grid grid-cols-3 gap-1">
                {([
                  { id: 'none', label: 'Limpio' },
                  { id: 'sun', label: '☀️ Sol' },
                  { id: 'rain', label: '🌧️ Lluvia' },
                  { id: 'sandstorm', label: '🌪️ Arena' },
                  { id: 'snow', label: '❄️ Nieve' },
                ] as const).map(w => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setWeather(w.id)}
                    className={`py-1 rounded text-[10px] font-medium transition-colors cursor-pointer ${
                      weather === w.id ? 'bg-yellow-400 text-yellow-950 font-bold' : 'bg-black/30 text-white/60 hover:text-white'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Columna 3: Defensor */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
              <span className="font-bold text-xs text-blue-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" /> Defensor
              </span>
              <span className="text-[10px] font-mono text-white/50">{defenderPkm.types.join('/')}</span>
            </div>

            {/* Botón / Selector Táctico: Cargar Rival Pendiente */}
            {pendingBossTeam && pendingBossTeam.length > 0 ? (
              <div className="space-y-1.5 p-2 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
                  <span className="flex items-center gap-1">
                    <Swords className="w-3 h-3 text-amber-400" />
                    Equipo de {pendingBossName || 'Rival'}:
                  </span>
                  <span className="text-[9px] text-white/40 font-mono">Elige uno</span>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 hide-scrollbar">
                  {pendingBossTeam.map((p, idx) => {
                    const isSelected = defenderQuery.toLowerCase() === p.species.toLowerCase();
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setDefenderQuery(p.species);
                          setDefenderLevel(p.level);
                          toast.success(`Defensor cargado: ${p.species} (Nv. ${p.level})`, {
                            description: `Habilidad: ${p.ability || 'N/A'}${p.item ? ` • Objeto: ${p.item}` : ''}`,
                            icon: '🎯',
                          });
                        }}
                        className={cn(
                          "px-2 py-1 rounded-lg text-xs font-semibold shrink-0 transition-all cursor-pointer flex items-center gap-1 border",
                          isSelected
                            ? "bg-amber-500/30 border-amber-400 text-amber-200 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                            : "bg-black/30 border-white/10 hover:border-amber-400/50 text-white/80"
                        )}
                      >
                        <span>{p.species}</span>
                        <span className="text-[10px] text-amber-400 font-mono">Nv.{p.level}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : pendingBossPokemon ? (
              <button
                type="button"
                onClick={() => {
                  setDefenderQuery(pendingBossPokemon);
                  if (pendingBossLevel) setDefenderLevel(pendingBossLevel);
                  toast.success(`Defensor cargado: ${pendingBossPokemon} (Nv. ${pendingBossLevel || 50})`, {
                    description: `Pokémon insignia de ${pendingBossName || 'Rival'}`,
                  });
                }}
                className="w-full py-1.5 px-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer active:scale-95 shadow-sm"
              >
                <Swords className="w-3.5 h-3.5 text-red-400" />
                <span>Cargar Rival: {pendingBossName ? `${pendingBossName} (${pendingBossPokemon})` : pendingBossPokemon}</span>
              </button>
            ) : null}

            {/* Selector de Pokémon Defensor */}
            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Especie:</label>
              <select
                value={defenderQuery}
                onChange={(e) => setDefenderQuery(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white font-medium focus:border-blue-400"
              >
                {pokedex.map(p => (
                  <option key={p.id} value={p.name} className="bg-[#0f172a] text-white">
                    #{String(p.id).padStart(3, '0')} - {p.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Nivel y Boost */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Nivel:</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={defenderLevel}
                  onChange={(e) => setDefenderLevel(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1 text-xs font-mono text-white text-center font-bold"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Boost Def/SpD:</label>
                <select
                  value={defenderStage}
                  onChange={(e) => setDefenderStage(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1 text-xs text-white font-mono text-center font-bold"
                >
                  <option value={-6}>-6</option>
                  <option value={-5}>-5</option>
                  <option value={-4}>-4</option>
                  <option value={-3}>-3</option>
                  <option value={-2}>-2</option>
                  <option value={-1}>-1</option>
                  <option value={0}>0</option>
                  <option value={1}>+1</option>
                  <option value={2}>+2</option>
                  <option value={3}>+3</option>
                  <option value={4}>+4</option>
                  <option value={5}>+5</option>
                  <option value={6}>+6</option>
                </select>
              </div>
            </div>

            {/* Objeto Defensivo */}
            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Objeto Defensivo:</label>
              <select
                value={defenderItem}
                onChange={(e) => setDefenderItem(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white font-medium"
              >
                <optgroup label="Objetos Generales" className="bg-[#0f172a]">
                  {DEFENSIVE_ITEMS.filter(i => i.category !== 'berry').map(item => (
                    <option key={item.id} value={item.id} className="bg-[#0f172a] text-white font-normal">
                      {item.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Bayas Reductoras de Daño (-50%)" className="bg-[#0f172a] text-amber-300 font-bold">
                  {DEFENSIVE_ITEMS.filter(i => i.category === 'berry').map(item => (
                    <option key={item.id} value={item.id} className="bg-[#0f172a] text-white font-normal">
                      {item.name}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="flex items-center justify-between pt-1 text-[11px]">
              <label className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasReflect}
                  onChange={(e) => setHasReflect(e.target.checked)}
                  className="rounded text-primary h-3.5 w-3.5"
                />
                <span>Reflejo (½)</span>
              </label>
              <label className="flex items-center gap-1.5 text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasLightScreen}
                  onChange={(e) => setHasLightScreen(e.target.checked)}
                  className="rounded text-primary h-3.5 w-3.5"
                />
                <span>Luz (½)</span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
