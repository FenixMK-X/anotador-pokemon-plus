import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Copy,
  Calculator,
  Skull,
  X,
  Sparkles,
  GitFork,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import type { ParsedMon, ParsedSave } from '@/lib/saveParser';
import type { RandomizerData } from '@/types/randomizer';
import type { Battle } from '@/types/megalocker';
import { toShowdownFormat } from '@/lib/showdown/serializer';
import { getEffectiveMonAbility } from '@/lib/pokemonAbilities';
import { getSpeciesEvolutionsFromLog } from '@/lib/randomizerParser';
import { FORMS } from '@/data/forms';
import { ITEMS } from '@/data/items';
import { resolveItemInfo } from '@/data/usumExpansionData';
import { MOVES } from '@/data/moves';
import { NATURES } from '@/lib/saveParser/natures';
import { pokedex } from '@/data/pokedex';
import { pokemonEvolutions } from '@/data/pokemonEvolutions';
import { cn } from '@/lib/utils';

const speciesIndex = new Map(pokedex.map((p) => [p.id, p]));
const evoIndex = new Map<number, Array<{ evolvesTo: string; method: string }>>();
for (const evo of pokemonEvolutions) {
  if (evo.evolvesTo) {
    const list = evoIndex.get(evo.id) || [];
    list.push({ evolvesTo: evo.evolvesTo, method: evo.method || 'Evolución' });
    evoIndex.set(evo.id, list);
  }
}

export const TEAM_TYPE_LABELS: Record<string, string> = {
  normal: 'Normal', fire: 'Fuego', water: 'Agua', electric: 'Eléctrico', grass: 'Planta',
  ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno', ground: 'Tierra', flying: 'Volador',
  psychic: 'Psíquico', bug: 'Bicho', rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón',
  dark: 'Siniestro', steel: 'Acero', fairy: 'Hada',
};

export const TEAM_TYPE_COLORS: Record<string, string> = {
  normal: 'bg-stone-500', fire: 'bg-orange-600', water: 'bg-blue-600', electric: 'bg-amber-500',
  grass: 'bg-emerald-600', ice: 'bg-cyan-500', fighting: 'bg-red-700', poison: 'bg-purple-600',
  ground: 'bg-amber-700', flying: 'bg-indigo-400', psychic: 'bg-pink-600', bug: 'bg-lime-600',
  rock: 'bg-stone-600', ghost: 'bg-violet-700', dragon: 'bg-indigo-600', dark: 'bg-zinc-700',
  steel: 'bg-slate-500', fairy: 'bg-pink-400',
};

const POKEBALL_NAMES: Record<number, string> = {
  1: 'master-ball', 2: 'ultra-ball', 3: 'great-ball', 4: 'poke-ball',
  5: 'safari-ball', 6: 'net-ball', 7: 'dive-ball', 8: 'nest-ball',
  9: 'repeat-ball', 10: 'timer-ball', 11: 'luxury-ball', 12: 'premier-ball',
  13: 'dusk-ball', 14: 'heal-ball', 15: 'quick-ball', 16: 'cherish-ball',
  17: 'fast-ball', 18: 'level-ball', 19: 'lure-ball', 20: 'heavy-ball',
  21: 'love-ball', 22: 'friend-ball', 23: 'moon-ball', 24: 'sport-ball',
  25: 'dream-ball',
};

export const getPokeballName = (id?: number) => (id ? POKEBALL_NAMES[id] || 'poke-ball' : 'poke-ball');

const STAT_LABELS: Record<'hp' | 'atk' | 'def' | 'spa' | 'spd' | 'spe', string> = {
  hp: 'PS',
  atk: 'ATQ',
  def: 'DEF',
  spa: 'SPA',
  spd: 'SPD',
  spe: 'VEL',
};

interface TeamMonDetailCardProps {
  mon: ParsedMon;
  slotNumber: number;
  saveFormat?: ParsedSave['format'];
  randomizerData: RandomizerData | null;
  nextBattle: Battle | null;
  isDead: boolean;
  layout: 'panel' | 'wide' | 'modal';
  showStats: boolean;
  onToggleStats: () => void;
  onCycleSlot: (dir: 'prev' | 'next') => void;
  onOpenCalc: (speciesName: string, level: number, moves: number[]) => void;
  onKill: (mon: ParsedMon, speciesName: string) => void;
  onClose?: () => void;
}

export function TeamMonDetailCard({
  mon,
  slotNumber,
  saveFormat,
  randomizerData,
  nextBattle,
  isDead,
  layout,
  showStats,
  onToggleStats,
  onCycleSlot,
  onOpenCalc,
  onKill,
  onClose,
}: TeamMonDetailCardProps) {
  const data = mon.species ? speciesIndex.get(mon.species) : undefined;
  const name = data?.name ?? `#${mon.species}`;
  const formDetails =
    mon.species && mon.form !== undefined && FORMS[mon.species]?.[mon.form]
      ? FORMS[mon.species][mon.form]
      : null;

  const actualTypes = formDetails?.types?.length ? formDetails.types : data?.types || ['normal'];
  const nat = mon.nature ? NATURES.find((n) => n.name === mon.nature) : null;
  const spriteId = formDetails ? formDetails.id : mon.species;
  const effectiveAbility = getEffectiveMonAbility(mon, randomizerData);

  const logEvos = getSpeciesEvolutionsFromLog(mon.species, randomizerData);
  const evolutions = logEvos.length > 0 ? logEvos : mon.species ? evoIndex.get(mon.species) || [] : [];
  const isEvoFromLog = logEvos.length > 0;

  const itemInfo =
    mon.heldItemId && mon.heldItemId > 0
      ? resolveItemInfo(mon.heldItemId, saveFormat) ?? ITEMS[mon.heldItemId]
      : null;

  const overCap = Boolean(nextBattle && mon.level > nextBattle.maxLevel);
  const hpPct =
    mon.maxHp && mon.currentHp !== undefined
      ? Math.max(0, Math.min(100, (mon.currentHp / mon.maxHp) * 100))
      : null;

  const isWide = layout === 'wide';

  return (
    <div
      className={cn(
        'relative rounded-2xl border bg-[#111116] text-foreground transition-all',
        layout === 'modal'
          ? 'w-full max-w-md max-h-[86vh] overflow-y-auto p-5 shadow-2xl bg-[#0e0e13]'
          : 'p-5 glass-card-elevated',
        isDead ? 'grayscale opacity-75 border-red-500/35' : 'border-white/[0.1]'
      )}
    >
      {/* Barra superior: navegación de slots y acciones tácticas */}
      <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3 mb-4 flex-wrap">
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onCycleSlot('prev')}
            className="h-8 w-8 rounded-lg bg-[#09090d] border border-white/[0.08] hover:border-primary/40 text-muted-foreground hover:text-white cursor-pointer"
            title="Pokémon anterior"
          >
            <ChevronLeft size={16} />
          </Button>
          <span className="text-xs font-mono font-extrabold text-primary bg-primary/15 px-2.5 py-1 rounded-lg border border-primary/30">
            SLOT 0{slotNumber}
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onCycleSlot('next')}
            className="h-8 w-8 rounded-lg bg-[#09090d] border border-white/[0.08] hover:border-primary/40 text-muted-foreground hover:text-white cursor-pointer"
            title="Pokémon siguiente"
          >
            <ChevronRight size={16} />
          </Button>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const text = toShowdownFormat([mon], randomizerData);
              navigator.clipboard.writeText(text);
              toast.success(`Set de ${mon.nickname || name} copiado`, { icon: '📋' });
            }}
            className="h-8 px-2.5 text-xs font-semibold rounded-lg bg-[#09090d] hover:bg-white/[0.08] text-white/85 border border-white/[0.1] cursor-pointer"
            title="Copiar set Showdown"
          >
            <Copy size={12} className="mr-1" /> Set
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              const cleanMoves = (mon.moves?.filter((m) => typeof m === 'number' && m > 0) || []) as number[];
              onOpenCalc(name, mon.level, cleanMoves);
            }}
            className="h-8 px-2.5 text-xs font-semibold rounded-lg bg-warning/10 hover:bg-warning/20 text-warning border border-warning/30 cursor-pointer"
            title="Calcular daño con este Pokémon"
          >
            <Calculator size={12} className="mr-1" /> Calc
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => onKill(mon, name)}
            className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/15 rounded-lg border border-white/[0.08] cursor-pointer"
            title="Reportar como caído"
          >
            <Skull size={14} />
          </Button>

          {onClose && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              aria-label="Cerrar ficha"
              title="Cerrar ficha (Escape)"
              className="h-8 w-8 rounded-lg bg-white/10 hover:bg-primary/25 hover:text-primary text-white/80 cursor-pointer border border-white/10"
            >
              <X size={16} />
            </Button>
          )}
        </div>
      </div>

      {/* Cuerpo principal: 3 columnas en Web panorámico, 2 bloques limpios en PC/Modal */}
      <div className={cn('grid gap-4', isWide ? 'grid-cols-12 items-start' : 'grid-cols-1')}>
        {/* Zona 1: Identidad + HP + Naturaleza */}
        <div className={cn(isWide ? 'col-span-4 space-y-3' : 'space-y-4')}>
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 rounded-2xl bg-[#09090d] border border-white/[0.08] flex items-center justify-center shrink-0">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${spriteId}.png`}
                alt={name}
                className="w-18 h-18 object-contain drop-shadow-xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`;
                }}
              />
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${getPokeballName(mon.pokeballId)}.png`}
                alt="Ball"
                className="absolute -bottom-1 -right-1 w-5 h-5 object-contain"
              />
            </div>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-extrabold text-white truncate" title={name}>
                    {mon.nickname || name}
                  </h2>
                  {mon.nickname && (
                    <p className="text-xs font-medium text-muted-foreground truncate">{name}</p>
                  )}
                </div>
                <div className="text-right shrink-0">
                  <span className="text-sm font-mono font-extrabold text-primary tabular-nums">
                    Nv. {mon.level}
                  </span>
                  {overCap && nextBattle && (
                    <span className="block text-[10px] font-bold text-warning mt-0.5">
                      ⚠ Límite {nextBattle.maxLevel}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {actualTypes.map((t) => (
                  <span
                    key={t}
                    className={cn(
                      'text-[10px] font-bold uppercase px-2 py-0.5 rounded-md text-white',
                      TEAM_TYPE_COLORS[t] || 'bg-zinc-600'
                    )}
                  >
                    {TEAM_TYPE_LABELS[t] || t}
                  </span>
                ))}
                {formDetails && (
                  <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-white/10 text-white/90 border border-white/15">
                    {formDetails.suffix.replace(/-/g, ' ')}
                  </span>
                )}
                {mon.shiny && <Sparkles size={13} className="text-warning" />}
                {mon.gender === 'M' && <span className="text-blue-400 font-bold text-xs">♂</span>}
                {mon.gender === 'F' && <span className="text-pink-400 font-bold text-xs">♀</span>}
              </div>

              {mon.nature && (
                <div className="pt-0.5">
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#09090d] border border-white/[0.08] inline-flex items-center gap-1.5 text-white/85">
                    {mon.nature}
                    {!nat || (!nat.increasedStat && !nat.decreasedStat) ? (
                      <span className="text-muted-foreground">(Neutra)</span>
                    ) : (
                      <span className="flex gap-1 text-[10px] font-bold font-mono">
                        {nat.increasedStat && <span className="text-emerald-400">+{nat.increasedStat.toUpperCase()}</span>}
                        {nat.decreasedStat && <span className="text-primary">-{nat.decreasedStat.toUpperCase()}</span>}
                      </span>
                    )}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Barra de HP */}
          <div className="p-2.5 rounded-xl bg-[#09090d] border border-white/[0.07]">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">PS Actuales</span>
              <span className="font-mono font-bold text-white tabular-nums">
                {mon.currentHp ?? '?'} <span className="text-muted-foreground font-normal">/ {mon.maxHp ?? '?'}</span>
              </span>
            </div>
            {hpPct !== null && (
              <div className="w-full h-2 rounded-full bg-black/70 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${hpPct}%`,
                    backgroundColor: hpPct > 50 ? '#10b981' : hpPct > 20 ? '#f59e0b' : '#ef2346',
                  }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Zona 2: Habilidad + Objeto + Evolución + Movimientos */}
        <div className={cn(isWide ? 'col-span-5 space-y-3.5' : 'space-y-4')}>
          <div className={cn('grid gap-2 text-xs', layout === 'modal' ? 'grid-cols-2' : 'grid-cols-3')}>
            <div className="p-2.5 rounded-xl bg-[#09090d] border border-white/[0.07]">
              <div className="flex items-center justify-between gap-1 mb-0.5">
                <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Habilidad</span>
                {effectiveAbility.isRandomized && (
                  <span className="text-[9px] font-bold text-warning bg-warning/15 border border-warning/30 px-1 rounded">
                    Log
                  </span>
                )}
              </div>
              <p className={cn('font-bold capitalize truncate', effectiveAbility.isRandomized ? 'text-warning' : 'text-white')}>
                {effectiveAbility.name}
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-[#09090d] border border-white/[0.07]">
              <span className="block text-[10px] uppercase tracking-wider text-muted-foreground mb-0.5">Objeto</span>
              <div className="flex items-center gap-1.5 min-w-0">
                {itemInfo?.sprite && (
                  <img src={itemInfo.sprite} alt="" className="w-4 h-4 object-contain shrink-0" />
                )}
                <span className="font-bold text-white truncate">
                  {mon.heldItemId === undefined
                    ? 'Reimportar'
                    : mon.heldItemId === 0
                      ? 'Sin objeto'
                      : itemInfo?.name || `#${mon.heldItemId}`}
                </span>
              </div>
            </div>

            <div
              className={cn(
                'p-2.5 rounded-xl bg-[#09090d] border',
                layout === 'modal' && 'col-span-2',
                isEvoFromLog ? 'border-warning/40' : 'border-white/[0.07]'
              )}
            >
              <span className={cn('flex items-center gap-1 text-[10px] uppercase tracking-wider mb-0.5', isEvoFromLog ? 'text-warning' : 'text-muted-foreground')}>
                <GitFork size={11} />
                Evolución
              </span>
              {evolutions.length > 0 ? (
                <p className="font-bold text-white truncate" title={evolutions.map((e) => `→ ${e.evolvesTo} (${e.method})`).join(' · ')}>
                  → {evolutions[0].evolvesTo} <span className="text-muted-foreground font-normal">({evolutions[0].method})</span>
                </p>
              ) : (
                <p className="text-muted-foreground font-medium">Etapa final</p>
              )}
            </div>
          </div>

          {/* Movimientos 2x2 */}
          {mon.moves && mon.moves.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                Movimientos
              </span>
              <div className="grid grid-cols-2 gap-2">
                {mon.moves
                  .filter((m) => m > 0)
                  .map((moveId, i) => {
                    const move = MOVES[moveId];
                    if (!move) return null;
                    return (
                      <div
                        key={i}
                        className="flex items-center justify-between gap-2 bg-[#09090d] rounded-xl px-3 py-2 border border-white/[0.07]"
                      >
                        <span className="text-xs font-semibold text-white truncate min-w-0" title={move.name}>
                          {move.name}
                        </span>
                        <span
                          className={cn(
                            'text-[9px] font-bold uppercase px-1.5 py-0.5 rounded text-white shrink-0',
                            TEAM_TYPE_COLORS[move.type] || 'bg-zinc-600'
                          )}
                        >
                          {TEAM_TYPE_LABELS[move.type]?.slice(0, 3) || move.type.slice(0, 3)}
                        </span>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>

        {/* Zona 3: Barras de Stats Base + Desplegable IVs/EVs */}
        <div className={cn(isWide ? 'col-span-3 space-y-2.5' : 'space-y-3 pt-1 border-t border-white/[0.06]')}>
          {data?.stats && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                  Stats Base
                </span>
                {(mon.ivs || mon.evs) && (
                  <button
                    type="button"
                    onClick={onToggleStats}
                    className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    {showStats ? 'Ocultar IVs/EVs' : 'Ver IVs/EVs'}
                  </button>
                )}
              </div>

              <div className={cn('grid gap-x-4 gap-y-1.5 text-xs', isWide ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3')}>
                {(['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const).map((statKey) => {
                  const val = data.stats?.[statKey] ?? 0;
                  const pct = Math.min(100, Math.round((val / 150) * 100));
                  return (
                    <div key={statKey} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-muted-foreground font-semibold">{STAT_LABELS[statKey]}</span>
                        <span className="font-mono font-bold text-white tabular-nums">{val}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#09090d] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-primary transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {showStats && (mon.ivs || mon.evs) && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-[#09090d] rounded-xl p-3 border border-white/[0.08] overflow-x-auto"
            >
              <table className="w-full text-[11px] font-mono">
                <thead>
                  <tr className="text-muted-foreground border-b border-white/[0.08]">
                    <th className="text-left pb-1.5">STAT</th>
                    <th className="text-center pb-1.5">BASE</th>
                    <th className="text-center pb-1.5">IV</th>
                    <th className="text-center pb-1.5">EV</th>
                    <th className="text-center pb-1.5 text-white">TOTAL</th>
                  </tr>
                </thead>
                <tbody>
                  {(['hp', 'atk', 'def', 'spa', 'spd', 'spe'] as const).map((stat) => {
                    const base = data?.stats?.[stat] ?? 0;
                    const iv = mon.ivs?.[stat] ?? 0;
                    const ev = mon.evs?.[stat] ?? 0;
                    const level = mon.level || 100;

                    let total = mon.stats?.[stat];
                    if (!total && base > 0) {
                      if (stat === 'hp') {
                        total = base === 1 ? 1 : Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + level + 10;
                      } else {
                        let natMod = 1.0;
                        if (nat) {
                          if (nat.increasedStat === stat) natMod = 1.1;
                          if (nat.decreasedStat === stat) natMod = 0.9;
                        }
                        total = Math.floor((Math.floor(((2 * base + iv + Math.floor(ev / 4)) * level) / 100) + 5) * natMod);
                      }
                    }

                    return (
                      <tr key={stat} className="border-b border-white/[0.05] last:border-0">
                        <td className="py-1 text-muted-foreground uppercase">{STAT_LABELS[stat]}</td>
                        <td className="py-1 text-center text-muted-foreground">{base || '-'}</td>
                        <td
                          className={cn(
                            'py-1 text-center',
                            iv === 31 ? 'text-emerald-400 font-bold' : iv === 0 ? 'text-primary font-bold' : 'text-white/85'
                          )}
                        >
                          {mon.ivs?.[stat] ?? '-'}
                        </td>
                        <td className={cn('py-1 text-center', ev === 252 ? 'text-warning font-bold' : 'text-white/85')}>
                          {mon.evs?.[stat] ?? '-'}
                        </td>
                        <td className="py-1 text-center text-white font-bold">{total || '-'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
