import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calculator, Swords, Shield, Sun, CloudRain, Sparkles, Copy, Check, Zap, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { pokedex } from '@/data/pokedex';
import { MOVES } from '@/data/moves';
import { calculateDamage, type DamageCalcParams } from '@/lib/calculator/damageCalculator';
import { TYPES_LIST, TYPE_NAMES_ES, TYPE_COLORS } from '@/lib/calculator/typeMatrix';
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
  const [moveName, setMoveName] = useState('Rayo');
  const [movePower, setMovePower] = useState(90);
  const [moveType, setMoveType] = useState('electric');
  const [moveCategory, setMoveCategory] = useState<'physical' | 'special'>('special');

  // Entorno
  const [weather, setWeather] = useState<'none' | 'sun' | 'rain' | 'sandstorm' | 'snow'>('none');

  // Copiado
  const [copied, setCopied] = useState(false);

  // Encontrar Pokémon
  const attackerPkm = useMemo(() => {
    return pokedex.find(p => p.name.toLowerCase() === attackerQuery.toLowerCase()) || pokedex[24] || pokedex[0];
  }, [attackerQuery]);

  const defenderPkm = useMemo(() => {
    return pokedex.find(p => p.name.toLowerCase() === defenderQuery.toLowerCase()) || pokedex[129] || pokedex[1];
  }, [defenderQuery]);

  // Ejecutar cálculo de daño
  const calcResult = useMemo(() => {
    const params: DamageCalcParams = {
      attacker: {
        name: attackerPkm.name,
        level: attackerLevel,
        types: attackerPkm.types,
        baseStats: {
          hp: attackerPkm.hp,
          atk: attackerPkm.atk,
          def: attackerPkm.def,
          spa: attackerPkm.spa,
          spd: attackerPkm.spd,
          spe: attackerPkm.spe,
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
          hp: defenderPkm.hp,
          atk: defenderPkm.atk,
          def: defenderPkm.def,
          spa: defenderPkm.spa,
          spd: defenderPkm.spd,
          spe: defenderPkm.spe,
        },
        stage: defenderStage,
        item: defenderItem,
        isTerastallized: defenderTera,
        teraType: defenderTeraType,
        hasReflect: hasReflect,
        hasLightScreen: hasLightScreen,
      },
      move: {
        name: moveName,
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
    moveName, movePower, moveType, moveCategory, weather,
  ]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${calcResult.description} — ${calcResult.koChance}`);
    setCopied(true);
    toast.success('Cálculo copiado al portapapeles');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-card border border-border/80 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:px-6 border-b border-border/60 bg-muted/40">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-primary/20 text-primary border border-primary/30">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-foreground flex items-center gap-2">
                Calculadora de Daño Táctica
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-primary/20 text-primary font-mono">
                  Showdown Engine
                </span>
              </h2>
              <p className="text-xs text-muted-foreground">
                Fórmula canónica de daño con efectividades, STAB, clima y etapas.
              </p>
            </div>
          </div>

          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Panel de Resultado Superior */}
        <div className="p-4 md:p-6 bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-b border-border/60">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Porcentaje y Daño */}
            <div className="w-full md:w-auto">
              <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                Rango de Daño Estimado
              </div>
              <div className="text-2xl md:text-4xl font-black text-foreground flex items-baseline gap-2">
                <span className={calcResult.minPercent >= 100 ? 'text-red-500' : 'text-primary'}>
                  {calcResult.minDamage} - {calcResult.maxDamage} PS
                </span>
                <span className="text-lg md:text-2xl font-bold text-muted-foreground">
                  ({calcResult.minPercent}% - {calcResult.maxPercent}%)
                </span>
              </div>
              <div className="text-sm font-bold text-primary flex items-center gap-2 mt-1">
                <span>{calcResult.koChance}</span>
                {calcResult.isStab && (
                  <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono">
                    STAB x1.5
                  </span>
                )}
                {calcResult.effectiveness !== 1 && (
                  <span className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                    calcResult.effectiveness > 1 ? 'bg-red-500/20 text-red-300' : 'bg-emerald-500/20 text-emerald-300'
                  }`}>
                    x{calcResult.effectiveness} Efectividad
                  </span>
                )}
              </div>
            </div>

            {/* Botón de Copiar */}
            <Button
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="gap-2 shrink-0 border-border/60 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              {copied ? '¡Copiado!' : 'Copiar Cálculo'}
            </Button>
          </div>

          {/* Barra de Vida Visual */}
          <div className="w-full h-3 bg-muted rounded-full overflow-hidden mt-4 border border-border/40 relative">
            <div
              className={`h-full transition-all duration-300 ${
                calcResult.maxPercent >= 100 ? 'bg-red-500' : calcResult.maxPercent >= 50 ? 'bg-yellow-500' : 'bg-emerald-500'
              }`}
              style={{ width: `${Math.min(100, calcResult.maxPercent)}%` }}
            />
          </div>
        </div>

        {/* Cuerpo del Formulario */}
        <div className="p-4 md:p-6 overflow-y-auto space-y-6 flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Lado Atacante */}
            <div className="p-4 rounded-xl bg-card border border-border/60 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border/40">
                <span className="font-bold text-sm text-foreground flex items-center gap-2">
                  <Swords className="w-4 h-4 text-orange-500" /> Atacante
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-orange-500/10 text-orange-400">
                  {attackerPkm.types.join(' / ')}
                </span>
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">Especie:</label>
                <select
                  value={attackerPkm.name}
                  onChange={(e) => setAttackerQuery(e.target.value)}
                  className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs font-medium"
                >
                  {pokedex.slice(0, 300).map(p => (
                    <option key={p.id} value={p.name}>#{String(p.id).padStart(3, '0')} - {p.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">Nivel:</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={attackerLevel}
                    onChange={(e) => setAttackerLevel(Number(e.target.value))}
                    className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">Boost (Etapa Atk/SpA):</label>
                  <select
                    value={attackerStage}
                    onChange={(e) => setAttackerStage(Number(e.target.value))}
                    className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs font-mono"
                  >
                    {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(s => (
                      <option key={s} value={s}>{s > 0 ? `+${s}` : s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">Objeto Equipado:</label>
                <select
                  value={attackerItem}
                  onChange={(e) => setAttackerItem(e.target.value)}
                  className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs"
                >
                  <option value="none">Ninguno</option>
                  <option value="life-orb">Vidasfera (Life Orb x1.3)</option>
                  <option value="choice-band">Cinta Elección (Choice Band x1.5 Atk)</option>
                  <option value="choice-specs">Gafas Elección (Choice Specs x1.5 SpA)</option>
                </select>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isCritical}
                    onChange={(e) => setIsCritical(e.target.checked)}
                    className="rounded text-primary"
                  />
                  <span>Golpe Crítico (x1.5)</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={attackerTera}
                    onChange={(e) => setAttackerTera(e.target.checked)}
                    className="rounded text-primary"
                  />
                  <span>Teracristalización</span>
                </label>
              </div>
            </div>

            {/* Lado Defensor */}
            <div className="p-4 rounded-xl bg-card border border-border/60 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border/40">
                <span className="font-bold text-sm text-foreground flex items-center gap-2">
                  <Shield className="w-4 h-4 text-blue-500" /> Defensor
                </span>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400">
                  {defenderPkm.types.join(' / ')} (PS Max: {calcResult.defenderMaxHp})
                </span>
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">Especie:</label>
                <select
                  value={defenderPkm.name}
                  onChange={(e) => setDefenderQuery(e.target.value)}
                  className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs font-medium"
                >
                  {pokedex.slice(0, 300).map(p => (
                    <option key={p.id} value={p.name}>#{String(p.id).padStart(3, '0')} - {p.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">Nivel:</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={defenderLevel}
                    onChange={(e) => setDefenderLevel(Number(e.target.value))}
                    className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground block mb-1">Boost (Etapa Def/SpD):</label>
                  <select
                    value={defenderStage}
                    onChange={(e) => setDefenderStage(Number(e.target.value))}
                    className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs font-mono"
                  >
                    {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map(s => (
                      <option key={s} value={s}>{s > 0 ? `+${s}` : s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasReflect}
                    onChange={(e) => setHasReflect(e.target.checked)}
                    className="rounded text-primary"
                  />
                  <span>Reflejo (Físico x0.5)</span>
                </label>
                <label className="flex items-center gap-2 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasLightScreen}
                    onChange={(e) => setHasLightScreen(e.target.checked)}
                    className="rounded text-primary"
                  />
                  <span>Pantalla de Luz (Especial x0.5)</span>
                </label>
              </div>
            </div>
          </div>

          {/* Configuración del Movimiento y Entorno */}
          <div className="p-4 rounded-xl bg-card border border-border/60 space-y-3">
            <div className="font-bold text-sm text-foreground flex items-center gap-2 pb-2 border-b border-border/40">
              <Zap className="w-4 h-4 text-yellow-500" /> Movimiento y Clima
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-xs text-muted-foreground block mb-1">Nombre Movimiento:</label>
                <input
                  type="text"
                  value={moveName}
                  onChange={(e) => setMoveName(e.target.value)}
                  className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs"
                />
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">Potencia Base (BP):</label>
                <input
                  type="number"
                  min="0"
                  max="250"
                  value={movePower}
                  onChange={(e) => setMovePower(Number(e.target.value))}
                  className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs font-mono"
                />
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">Tipo Elemental:</label>
                <select
                  value={moveType}
                  onChange={(e) => setMoveType(e.target.value)}
                  className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs"
                >
                  {TYPES_LIST.map(t => (
                    <option key={t} value={t}>{TYPE_NAMES_ES[t] || t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">Categoría:</label>
                <select
                  value={moveCategory}
                  onChange={(e) => setMoveCategory(e.target.value as 'physical' | 'special')}
                  className="w-full bg-muted/60 border border-border/60 rounded-lg p-2 text-xs"
                >
                  <option value="physical">Físico</option>
                  <option value="special">Especial</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <label className="text-xs text-muted-foreground block mb-1">Condición Climática:</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'none', label: 'Despejado' },
                  { id: 'sun', label: 'Sol Intenso (Fuego x1.5, Agua x0.5)' },
                  { id: 'rain', label: 'Lluvia (Agua x1.5, Fuego x0.5)' },
                  { id: 'sandstorm', label: 'Tormenta de Arena' },
                  { id: 'snow', label: 'Nieve' },
                ].map(w => (
                  <button
                    key={w.id}
                    onClick={() => setWeather(w.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                      weather === w.id
                        ? 'bg-primary text-primary-foreground border-primary font-bold shadow'
                        : 'bg-muted/40 border-border/60 text-muted-foreground hover:bg-muted'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
