import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Swords, Shield, Zap, Copy, Check, Sparkles, Search, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pokedex } from '@/data/pokedex';
import { calculateDamage, type DamageCalcParams } from '@/lib/calculator/damageCalculator';
import { TYPES_LIST, TYPE_NAMES_ES, TYPE_COLORS } from '@/lib/calculator/typeMatrix';
import { DETAILED_MOVES, findMoveByName, type DetailedMove } from '@/lib/calculator/moveData';
import { OFFENSIVE_ITEMS, DEFENSIVE_ITEMS } from '@/lib/calculator/itemData';
import { toast } from 'sonner';

interface DamageCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialAttackerSpecies?: string;
  initialDefenderSpecies?: string;
}

export const DamageCalculatorModal: React.FC<DamageCalculatorModalProps> = ({
  isOpen,
  onClose,
  initialAttackerSpecies,
  initialDefenderSpecies,
}) => {
  // Atacante
  const [attackerQuery, setAttackerQuery] = useState(initialAttackerSpecies || 'Pikachu');
  const [attackerLevel, setAttackerLevel] = useState(50);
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

  useEffect(() => {
    if (initialAttackerSpecies) {
      setAttackerQuery(initialAttackerSpecies);
    }
  }, [initialAttackerSpecies, isOpen]);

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

  // Filtrar movimientos para el autocompletado
  const filteredMoves = useMemo(() => {
    if (!moveSearch || !moveSearch.trim()) return DETAILED_MOVES.slice(0, 15);
    const q = moveSearch.toLowerCase().trim();
    return DETAILED_MOVES.filter(m => 
      (m.name && m.name.toLowerCase().includes(q)) || 
      (m.nameEn && m.nameEn.toLowerCase().includes(q))
    ).slice(0, 15);
  }, [moveSearch]);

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

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div className="relative w-full max-w-4xl bg-[#090d16] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[96vh]">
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

        {/* Panel de Resultado Superior (Zero Scroll, Ultra Claro) */}
        <div className="px-4 py-3 bg-[#0d1322] border-b border-white/10 shrink-0">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            {/* Rango de Daño */}
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="shrink-0 flex items-center gap-2">
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${attackerPkm.id}.png`}
                  alt={attackerPkm.name}
                  className="w-12 h-12 object-contain drop-shadow"
                />
                <span className="text-xs font-bold text-orange-400">VS</span>
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${defenderPkm.id}.png`}
                  alt={defenderPkm.name}
                  className="w-12 h-12 object-contain drop-shadow"
                />
              </div>

              <div>
                <div className="flex items-baseline gap-2">
                  <span className={`text-xl sm:text-2xl font-black ${calcResult.minPercent >= 100 ? 'text-red-400' : 'text-primary'}`}>
                    {calcResult.minDamage} - {calcResult.maxDamage} PS
                  </span>
                  <span className="text-sm sm:text-base font-bold text-white/90">
                    ({calcResult.minPercent}% - {calcResult.maxPercent}%)
                  </span>
                </div>
                <div className="flex items-center gap-1.5 flex-wrap text-xs mt-0.5">
                  <span className="font-bold text-emerald-400">{calcResult.koChance}</span>
                  {calcResult.isStab && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono">
                      STAB 1.5x
                    </span>
                  )}
                  {calcResult.effectiveness !== 1 && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                      calcResult.effectiveness > 1 ? 'bg-red-500/25 text-red-300 font-bold' : 'bg-blue-500/25 text-blue-300'
                    }`}>
                      x{calcResult.effectiveness} Efectividad
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Barra Visual de PS y Botón */}
            <div className="flex items-center gap-3 w-full sm:w-64 shrink-0">
              <div className="flex-1">
                <div className="flex justify-between text-[10px] text-white/60 mb-1">
                  <span>PS Rival</span>
                  <span className="font-mono">{calcResult.defenderMaxHp} PS</span>
                </div>
                <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-white/10">
                  <div
                    className={`h-full transition-all duration-300 ${
                      calcResult.maxPercent >= 100 ? 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]' : calcResult.maxPercent >= 50 ? 'bg-amber-400' : 'bg-emerald-400'
                    }`}
                    style={{ width: `${Math.min(100, calcResult.maxPercent)}%` }}
                  />
                </div>
              </div>

              <Button
                onClick={handleCopy}
                variant="outline"
                size="sm"
                className="h-8 px-2.5 text-xs gap-1 border-white/10 hover:bg-white/10 text-white shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Listo' : 'Copiar'}
              </Button>
            </div>
          </div>
        </div>

        {/* Formulario Compacto de 3 Columnas (Zero Scroll) */}
        <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#070a11] overflow-y-auto">
          {/* Columna 1: Atacante */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5">
            <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
              <span className="font-bold text-xs text-orange-400 flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5" /> Atacante
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-orange-500/10 text-orange-300">
                {attackerPkm.types.join('/')}
              </span>
            </div>

            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Especie:</label>
              <select
                value={attackerPkm.name}
                onChange={(e) => setAttackerQuery(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white"
              >
                {pokedex.map(p => (
                  <option key={p.id} value={p.name} className="bg-[#0f172a]">#{String(p.id).padStart(3, '0')} - {p.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Nivel:</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={attackerLevel}
                  onChange={(e) => setAttackerLevel(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs font-mono text-white text-center"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Boost Atk/SpA:</label>
                <select
                  value={attackerStage}
                  onChange={(e) => setAttackerStage(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs font-mono text-white"
                >
                  {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(s => (
                    <option key={s} value={s} className="bg-[#0f172a]">{s > 0 ? `+${s}` : s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Objeto Ofensivo:</label>
              <select
                value={attackerItem}
                onChange={(e) => setAttackerItem(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white"
              >
                <optgroup label="General / Competitivo" className="bg-[#0f172a] text-yellow-300 font-bold">
                  {OFFENSIVE_ITEMS.filter(i => i.category === 'offensive').map(item => (
                    <option key={item.id} value={item.id} className="bg-[#0f172a] text-white font-normal">
                      {item.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Específicos de Especie" className="bg-[#0f172a] text-purple-300 font-bold">
                  {OFFENSIVE_ITEMS.filter(i => i.category === 'special').map(item => (
                    <option key={item.id} value={item.id} className="bg-[#0f172a] text-white font-normal">
                      {item.name}
                    </option>
                  ))}
                </optgroup>
                <optgroup label="Potenciadores de Tipo (+20%)" className="bg-[#0f172a] text-emerald-300 font-bold">
                  {OFFENSIVE_ITEMS.filter(i => i.category === 'type-boost').map(item => (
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

          {/* Columna 2: Movimiento Inteligente con Auto-Asignación */}
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-2.5 relative">
            <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
              <span className="font-bold text-xs text-yellow-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" /> Movimiento y Clima
              </span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${TYPE_COLORS[moveType] || 'bg-stone-500 text-white'}`}>
                {TYPE_NAMES_ES[moveType] || moveType}
              </span>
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
                    // Buscar coincidencia exacta al escribir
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
                <span className="text-[9px] text-white/40">Sugeridos:</span>
                {suggestedMoves.map(m => (
                  <button
                    key={m.id}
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
                  onChange={(e) => setMoveCategory(e.target.value as string)}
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
                {[
                  { id: 'none', label: 'Limpio' },
                  { id: 'sun', label: '☀️ Sol' },
                  { id: 'rain', label: '🌧️ Lluvia' },
                  { id: 'sandstorm', label: '🌪️ Arena' },
                  { id: 'snow', label: '❄️ Nieve' },
                ].map(w => (
                  <button
                    key={w.id}
                    onClick={() => setWeather(w.id as string)}
                    className={`px-1.5 py-1 rounded text-[10px] font-medium border transition-all cursor-pointer truncate ${
                      weather === w.id
                        ? 'bg-primary text-white border-primary font-bold shadow'
                        : 'bg-black/30 border-white/10 text-white/60 hover:text-white'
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
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-300">
                {defenderPkm.types.join('/')}
              </span>
            </div>

            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Especie:</label>
              <select
                value={defenderPkm.name}
                onChange={(e) => setDefenderQuery(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white"
              >
                {pokedex.map(p => (
                  <option key={p.id} value={p.name} className="bg-[#0f172a]">#{String(p.id).padStart(3, '0')} - {p.name}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Nivel:</label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={defenderLevel}
                  onChange={(e) => setDefenderLevel(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs font-mono text-white text-center"
                />
              </div>
              <div>
                <label className="text-[10px] text-white/50 block mb-0.5">Boost Def/SpD:</label>
                <select
                  value={defenderStage}
                  onChange={(e) => setDefenderStage(Number(e.target.value))}
                  className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs font-mono text-white"
                >
                  {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(s => (
                    <option key={s} value={s} className="bg-[#0f172a]">{s > 0 ? `+${s}` : s}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-white/50 block mb-0.5">Objeto Defensivo:</label>
              <select
                value={defenderItem}
                onChange={(e) => setDefenderItem(e.target.value)}
                className="w-full bg-black/50 border border-white/15 rounded-lg p-1.5 text-xs text-white"
              >
                <optgroup label="Defensa / Utilidad" className="bg-[#0f172a] text-blue-300 font-bold">
                  {DEFENSIVE_ITEMS.filter(i => i.category === 'defensive' || i.category === 'offensive').map(item => (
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
    </div>
  );
};
