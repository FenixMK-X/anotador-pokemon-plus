import React, { useState, useEffect, useMemo } from 'react';
import { Dex } from '@pkmn/dex';
import { Swords, Users, Loader2, Sparkles, Clock, AlertTriangle, ShieldAlert } from 'lucide-react';
import {
  CombatMechanicType,
  getZMoveName,
  getMaxMoveName,
  loadTeamMechanicsConfig,
  isMoveCompatibleWithZCrystal,
  isMoveMatchingTeraType,
  getZCrystalType,
  TERA_ICONS,
  isMegaStoneItem,
  isZCrystalItem,
} from '@/lib/showdown/mechanicsHelper';
import { ParsedMon } from '@/lib/saveParser';
import { EN_ITEMS } from '@/data/englishNames';
import { pokedex } from '@/data/pokedex';
import { ShowdownLifeBar, TeamBallInfo } from './ShowdownLifeBar';
import { MOVES } from '@/data/moves';
import type { BattleRequest, BattleRequestMove, BattleRequestPokemon, BattleState } from '@/lib/showdown/battleTypes';

interface ClassicArenaViewProps {
  actionLog: string;
  logRef: React.RefObject<HTMLDivElement>;
  battleRequest: BattleRequest | null;
  battleState: BattleState;
  isWait: boolean;
  isBusy: boolean;
  selectedAction: string | null;
  menuLevel: 'none' | 'root' | 'moves' | 'pokemon' | 'mecanicas';
  forceSwitch: boolean;
  setMenuLevel: (level: 'none' | 'root' | 'moves' | 'pokemon' | 'mecanicas') => void;
  handleAction: (action: string) => void;
  getSpriteAnimClass: (side: string, isBack: boolean) => string;
  getTypeIcon: (moveNameRaw: string) => React.ReactNode;
  armedMechanic?: CombatMechanicType | null;
  usedMechanics?: Record<CombatMechanicType, boolean>;
  activeMonHasMechanic?: boolean;
  onToggleArmedMechanic?: (mechanic: CombatMechanicType) => void;
  myTeam?: ParsedMon[];
}

export const MOVE_TYPE_THEMES: Record<
  string,
  {
    bgGradient: string;
    borderColor: string;
    badgeBg: string;
    textColor: string;
    icon: string;
    label: string;
  }
> = {
  Normal: { bgGradient: 'from-zinc-700 to-zinc-800', borderColor: 'border-zinc-400', badgeBg: 'bg-zinc-900 text-zinc-100', textColor: 'text-white', icon: '🔘', label: 'Normal' },
  Fire: { bgGradient: 'from-orange-600 via-amber-600 to-red-600', borderColor: 'border-orange-400', badgeBg: 'bg-red-950 text-orange-200', textColor: 'text-white', icon: '🔥', label: 'Fuego' },
  Water: { bgGradient: 'from-blue-600 via-cyan-600 to-sky-700', borderColor: 'border-cyan-400', badgeBg: 'bg-blue-950 text-cyan-200', textColor: 'text-white', icon: '💧', label: 'Agua' },
  Grass: { bgGradient: 'from-emerald-600 via-green-600 to-lime-700', borderColor: 'border-emerald-400', badgeBg: 'bg-emerald-950 text-green-200', textColor: 'text-white', icon: '🌿', label: 'Planta' },
  Electric: { bgGradient: 'from-amber-400 via-yellow-400 to-amber-500', borderColor: 'border-yellow-200', badgeBg: 'bg-yellow-950 text-amber-200', textColor: 'text-zinc-950 font-black', icon: '⚡', label: 'Eléctrico' },
  Ice: { bgGradient: 'from-cyan-400 via-teal-400 to-blue-500', borderColor: 'border-cyan-200', badgeBg: 'bg-cyan-950 text-cyan-200', textColor: 'text-zinc-950 font-black', icon: '❄️', label: 'Hielo' },
  Fighting: { bgGradient: 'from-red-800 via-rose-800 to-amber-900', borderColor: 'border-red-500', badgeBg: 'bg-red-950 text-rose-200', textColor: 'text-white', icon: '🥊', label: 'Lucha' },
  Poison: { bgGradient: 'from-purple-700 via-fuchsia-800 to-indigo-900', borderColor: 'border-purple-400', badgeBg: 'bg-purple-950 text-purple-200', textColor: 'text-white', icon: '☠️', label: 'Veneno' },
  Ground: { bgGradient: 'from-amber-700 via-yellow-700 to-stone-800', borderColor: 'border-amber-400', badgeBg: 'bg-amber-950 text-amber-200', textColor: 'text-white', icon: '🏜️', label: 'Tierra' },
  Flying: { bgGradient: 'from-indigo-500 via-sky-600 to-blue-700', borderColor: 'border-indigo-300', badgeBg: 'bg-indigo-950 text-indigo-200', textColor: 'text-white', icon: '🦅', label: 'Volador' },
  Psychic: { bgGradient: 'from-pink-600 via-rose-600 to-fuchsia-700', borderColor: 'border-pink-300', badgeBg: 'bg-pink-950 text-pink-200', textColor: 'text-white', icon: '🔮', label: 'Psíquico' },
  Bug: { bgGradient: 'from-lime-600 via-emerald-600 to-green-800', borderColor: 'border-lime-400', badgeBg: 'bg-lime-950 text-lime-200', textColor: 'text-white', icon: '🐛', label: 'Bicho' },
  Rock: { bgGradient: 'from-yellow-800 via-amber-800 to-stone-800', borderColor: 'border-yellow-500', badgeBg: 'bg-stone-900 text-yellow-200', textColor: 'text-white', icon: '🪨', label: 'Roca' },
  Ghost: { bgGradient: 'from-purple-900 via-indigo-950 to-slate-900', borderColor: 'border-purple-400', badgeBg: 'bg-purple-950 text-purple-200', textColor: 'text-white', icon: '👻', label: 'Fantasma' },
  Dragon: { bgGradient: 'from-indigo-700 via-purple-700 to-violet-900', borderColor: 'border-indigo-400', badgeBg: 'bg-indigo-950 text-indigo-200', textColor: 'text-white', icon: '🐉', label: 'Dragón' },
  Dark: { bgGradient: 'from-stone-800 via-zinc-900 to-neutral-950', borderColor: 'border-stone-500', badgeBg: 'bg-black text-stone-300', textColor: 'text-white', icon: '🌑', label: 'Siniestro' },
  Steel: { bgGradient: 'from-slate-500 via-zinc-500 to-stone-600', borderColor: 'border-slate-300', badgeBg: 'bg-slate-800 text-slate-200', textColor: 'text-white', icon: '⚙️', label: 'Acero' },
  Fairy: { bgGradient: 'from-pink-400 via-rose-400 to-pink-500', borderColor: 'border-pink-200', badgeBg: 'bg-pink-900 text-pink-100', textColor: 'text-zinc-950 font-black', icon: '✨', label: 'Hada' },
};

const getHpPercent = (hpStr: string) => {
  if (!hpStr) return 100;
  if (hpStr.includes('fnt')) return 0;
  const m = hpStr.match(/^(\d+)\/(\d+)/);
  if (m) return (parseInt(m[1]) / parseInt(m[2])) * 100;
  return 100;
};

const getHpColor = (hpStr: string) => {
  const p = getHpPercent(hpStr);
  if (p > 50) return 'bg-emerald-500';
  if (p > 20) return 'bg-amber-400';
  return 'bg-red-500';
};

const getCategoryIcon = (category?: string) => {
  switch (category?.toLowerCase()) {
    case 'physical':
      return { label: 'Físico', icon: '💥', bg: 'bg-red-600 text-white' };
    case 'special':
      return { label: 'Especial', icon: '🌀', bg: 'bg-indigo-600 text-white' };
    case 'status':
      return { label: 'Estado', icon: '🛡️', bg: 'bg-zinc-600 text-white' };
    default:
      return { label: 'Ataque', icon: '⚔️', bg: 'bg-gray-600 text-white' };
  }
};

const MECHANICS_CONFIG: { key: CombatMechanicType; label: string; icon: string; ringColor: string }[] = [
  { key: 'mega', label: 'Mega Evolución', icon: '★', ringColor: 'ring-amber-400' },
  { key: 'terastallize', label: 'Teracristalización', icon: '✦', ringColor: 'ring-fuchsia-400' },
  { key: 'zmove', label: 'Movimiento Z', icon: '⚡', ringColor: 'ring-yellow-400' },
  { key: 'dynamax', label: 'Dinamax / Gigamax', icon: '♦', ringColor: 'ring-red-500' },
];

function parseGender(details?: string): 'M' | 'F' | 'N' {
  if (!details) return 'N';
  if (details.includes(', M')) return 'M';
  if (details.includes(', F')) return 'F';
  return 'N';
}

export const ClassicArenaView: React.FC<ClassicArenaViewProps> = ({
  actionLog,
  logRef,
  battleRequest,
  battleState,
  isWait,
  isBusy,
  selectedAction,
  menuLevel,
  forceSwitch,
  setMenuLevel,
  handleAction,
  getSpriteAnimClass,
  armedMechanic = null,
  usedMechanics = { mega: false, terastallize: false, zmove: false, dynamax: false },
  activeMonHasMechanic = false,
  onToggleArmedMechanic,
  myTeam = [],
}) => {
  const [mobileTab, setMobileTab] = useState<'actions' | 'log'>('actions');

  useEffect(() => {
    if (forceSwitch) {
      setMobileTab('actions');
    }
  }, [forceSwitch]);

  const myId = battleRequest?.side?.id || 'p1';
  const oppId = myId === 'p1' ? 'p2' : 'p1';

  const myState = battleState[myId as 'p1' | 'p2'];
  const oppState = battleState[oppId as 'p1' | 'p2'];

  const oppName = oppState?.name || 'Rival';
  const myName = myState?.name || 'Mi Pokémon';

  const isActionsLocked = isBusy || isWait || Boolean(selectedAction);

  // Parse Genders
  const myGender = parseGender(myState?.rawDetails || battleRequest?.side?.pokemon?.find((p: BattleRequestPokemon) => p.active)?.details);
  const oppGender = parseGender(oppState?.rawDetails);

  // Player 6-Pokeball Team Status
  const myTeamBalls: TeamBallInfo[] = useMemo(() => {
    const list = battleRequest?.side?.pokemon || [];
    if (list.length === 0) return Array.from({ length: 6 }, () => ({ fainted: false }));
    return list.slice(0, 6).map((p: BattleRequestPokemon) => ({
      fainted: p.condition?.includes('fnt'),
      status: p.condition?.includes(' ') ? p.condition.split(' ')[1] : undefined,
      active: Boolean(p.active),
    }));
  }, [battleRequest]);

  // Opponent Team Fainted Tracker
  const oppFaintedNames = useMemo(() => {
    const set = new Set<string>();
    const lines = actionLog.split('\n');
    for (const line of lines) {
      const parts = line.split('|');
      if (parts[1] === 'faint') {
        const side = parts[2]?.substring(0, 2);
        if (side === oppId) {
          const name = parts[2]?.substring(5)?.trim();
          if (name) set.add(name);
        }
      }
    }
    return set;
  }, [actionLog, oppId]);

  const oppTeamBalls: TeamBallInfo[] = useMemo(() => {
    const total = 6;
    const faintedCount = oppFaintedNames.size;
    return Array.from({ length: total }, (_, i) => ({
      fainted: i < faintedCount,
      active: i === 0 && !oppState?.hp?.includes('fnt'),
    }));
  }, [oppFaintedNames, oppState]);

  // Active Pokemon Mechanics evaluation with item & configuration detection
  const activeReq = battleRequest?.active?.[0];
  const rawIdx = battleRequest?.side?.pokemon?.findIndex((p: BattleRequestPokemon) => p.active);
  const activeSlotIdx = rawIdx !== undefined && rawIdx >= 0 ? rawIdx : 0;
  const activeShowdownMon = battleRequest?.side?.pokemon?.[activeSlotIdx];

  // Match corresponding ParsedMon from myTeam if available
  const matchingParsedMon = useMemo(() => {
    if (!myTeam || myTeam.length === 0) return null;
    const slotMon = myTeam[activeSlotIdx];
    if (slotMon) {
      const dexEntry = pokedex.find(p => p.id === slotMon.species);
      const cleanIdent = (activeShowdownMon?.ident || activeShowdownMon?.details || '').toLowerCase();
      // Solo se comparan nombres no vacíos: includes('') siempre es true (hallazgo de auditoría v50.9).
      const candidates = [slotMon.nickname, dexEntry?.name]
        .map(n => (n || '').trim().toLowerCase())
        .filter(Boolean);
      if (candidates.some(n => cleanIdent.includes(n))) {
        return slotMon;
      }
    }
    const details = (activeShowdownMon?.details || activeShowdownMon?.ident || '').toLowerCase();
    return myTeam.find(m => {
      const dexEntry = pokedex.find(p => p.id === m.species);
      const spName = (dexEntry?.name || '').toLowerCase();
      const nick = (m.nickname || '').toLowerCase();
      return (spName && details.includes(spName)) || (nick && details.includes(nick));
    }) || slotMon || null;
  }, [myTeam, activeSlotIdx, activeShowdownMon]);

  const teamMechanics = loadTeamMechanicsConfig();
  const currentMonMech = teamMechanics[activeSlotIdx];

  // Resolve items from Showdown side or save file
  const showdownItem = activeShowdownMon?.item || '';
  const savedItem = matchingParsedMon?.heldItemId ? EN_ITEMS[matchingParsedMon.heldItemId] : '';
  const speciesDexId = matchingParsedMon?.species;

  // 1. MEGA EVOLUTION:
  // Requires Mega Stone equipped in save/showdown, or explicitly assigned in mechanics config
  const hasMegaStone =
    Boolean(activeReq?.canMegaEvo) ||
    isMegaStoneItem(showdownItem, speciesDexId) ||
    isMegaStoneItem(savedItem, speciesDexId) ||
    (currentMonMech?.mechanic === 'mega' && Boolean(currentMonMech.megaStone));

  const canMega = hasMegaStone && !usedMechanics.mega && !activeMonHasMechanic;

  // 2. MOVIMIENTO Z:
  // Requires Z-Crystal equipped in save/showdown, or explicitly assigned in mechanics config
  const hasZCrystal =
    Boolean(activeReq?.canZMove && activeReq.canZMove.length > 0) ||
    isZCrystalItem(showdownItem) ||
    isZCrystalItem(savedItem) ||
    (currentMonMech?.mechanic === 'zmove' && Boolean(currentMonMech.zCrystal));

  const canZ = hasZCrystal && !usedMechanics.zmove;

  // 3. DINAMAX / GIGAMAX:
  // Showdown in customgame sets canDynamax: true unconditionally.
  // Therefore, Dynamax ONLY activates if user explicitly configured 'dynamax' for this slot!
  const hasDynamaxConfig = currentMonMech?.mechanic === 'dynamax';
  const canDyna = hasDynamaxConfig && !usedMechanics.dynamax && !activeMonHasMechanic;

  // 4. TERACRISTALIZACIÓN (UNIVERSAL DEFAULT):
  // Rule: "la unica mecanica que se debe activar si no se tiene ninguna de las demas es el tera tipo"
  // If the mon has NO Mega, NO Z-Move, and NO Dynamax available, OR if Tera was explicitly configured:
  const hasAnyOtherSpecial = canMega || canZ || canDyna;
  const isTeraExplicitlyConfigured = currentMonMech?.mechanic === 'terastallize' || Boolean(activeReq?.canTerastallize);

  const canTera = (!hasAnyOtherSpecial || isTeraExplicitlyConfigured) && !usedMechanics.terastallize && !activeMonHasMechanic;

  const availableMechanics = useMemo(() => {
    // If Pokémon has a specialized mechanic (Mega, Z, or Dyna), show ONLY that mechanic
    if (canMega) {
      return MECHANICS_CONFIG.filter(m => m.key === 'mega');
    }
    if (canZ) {
      return MECHANICS_CONFIG.filter(m => m.key === 'zmove');
    }
    if (canDyna) {
      return MECHANICS_CONFIG.filter(m => m.key === 'dynamax');
    }
    // Universal default when no specialized mechanic is equipped/configured
    if (canTera) {
      return MECHANICS_CONFIG.filter(m => m.key === 'terastallize');
    }
    return [];
  }, [canMega, canZ, canDyna, canTera]);

  return (
    <div className="w-full h-full flex flex-col bg-slate-950 font-sans select-none relative min-h-0 overflow-hidden">
      {/* 1. ARENA VIEWPORT (Max 50-52vh to guarantee bottom move controls never get sliced) */}
      <div className="flex-[5] max-h-[50vh] sm:max-h-[52vh] relative overflow-hidden border-b-2 border-slate-800/80 bg-gradient-to-b from-[#2b4c7e] via-[#4a7bb0] to-[#79a9cc] min-h-0 flex items-center justify-center">
        {/* Sky / Cloud Stadium Backdrop */}
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-300/40 via-sky-600/20 to-transparent pointer-events-none" />

        {/* 3D Battle Floor Grid & Ground Field */}
        <div className="absolute bottom-0 left-0 right-0 h-3/5 bg-gradient-to-t from-emerald-900/90 via-emerald-800/60 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.35)_0%,_transparent_75%)] pointer-events-none" />

        {/* NON-BLOCKING STATUS BADGE (Top Center) */}
        {(isWait || isBusy) && (
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 px-3 py-1 bg-black/85 border border-amber-400/80 rounded-full shadow-[0_4px_16px_rgba(0,0,0,0.7)] flex items-center gap-2 backdrop-blur-md pointer-events-none animate-fadeIn">
            {isBusy ? (
              <>
                <Loader2 className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                <span className="text-xs font-bold text-amber-300 tracking-wide">
                  Resolviendo turno...
                </span>
              </>
            ) : (
              <>
                <Clock className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                <span className="text-xs font-bold text-cyan-300 tracking-wide">
                  Esperando decisión del rival...
                </span>
              </>
            )}
          </div>
        )}

        {/* FRAMED SHOWDOWN BATTLEFIELD CONTAINER (Centers and brings battlers into authentic proximity) */}
        <div className="w-full h-full max-w-[860px] xl:max-w-[940px] mx-auto relative overflow-hidden flex flex-col justify-between p-2">
          {/* OPPONENT (Top Right Area) */}
          {oppState && (
            <>
              {/* Opponent LifeBar (Top-Left within framed arena) */}
              <ShowdownLifeBar
                name={oppName}
                level={oppState.level || 50}
                hp={oppState.hp || '100/100'}
                status={oppState.status}
                gender={oppGender}
                isOpponent={true}
                teraType={oppState.teraType}
                isMega={oppState.species?.toLowerCase().includes('-mega')}
                isGmax={oppState.species?.toLowerCase().includes('-gmax')}
                teamBalls={oppTeamBalls}
              />

              {/* Opponent Ground Platform Pad */}
              <div className="absolute top-[28%] right-[14%] sm:top-[30%] sm:right-[18%] z-0 w-36 h-9 sm:w-52 sm:h-12 bg-emerald-950/70 rounded-[100%] border border-emerald-400/40 blur-[0.4px] shadow-[0_8px_16px_rgba(0,0,0,0.6)] transform rotate-[-2deg]" />

              {/* Opponent Animated Front Sprite */}
              <div className="absolute top-[10%] right-[14%] sm:top-[12%] sm:right-[18%] z-10 w-36 h-36 sm:w-48 sm:h-48 flex justify-center items-end pointer-events-none">
                <img
                  src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
                  onError={(e) => {
                    e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`;
                  }}
                  className={`max-h-full object-contain filter drop-shadow-[0_12px_14px_rgba(0,0,0,0.7)] ${
                    oppState.hp?.includes('fnt') ? 'opacity-0 scale-75 transition-all duration-500' : ''
                  } ${getSpriteAnimClass(oppId, true)}`}
                  alt="Opponent"
                />
              </div>
            </>
          )}

          {/* PLAYER (Bottom Left Area) */}
          {myState && (
            <>
              {/* Player Ground Platform Pad */}
              <div className="absolute bottom-[3%] left-[10%] sm:bottom-[5%] sm:left-[14%] z-10 w-44 h-11 sm:w-60 sm:h-14 bg-emerald-950/80 rounded-[100%] border border-emerald-400/50 blur-[0.4px] shadow-[0_10px_20px_rgba(0,0,0,0.7)] transform rotate-[2deg]" />

              {/* Player Animated Back Sprite */}
              <div className="absolute bottom-[4%] left-[12%] sm:bottom-[6%] sm:left-[16%] z-20 w-40 h-40 sm:w-56 sm:h-56 flex justify-center items-end pointer-events-none">
                <img
                  src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
                  onError={(e) => {
                    e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/dex/${myState.species}.png`;
                  }}
                  className={`max-h-full object-contain filter drop-shadow-[0_16px_18px_rgba(0,0,0,0.75)] ${
                    myState.hp?.includes('fnt') ? 'opacity-0 scale-75 transition-all duration-500' : ''
                  } ${getSpriteAnimClass(myId, false)}`}
                  alt="Active"
                />
              </div>

              {/* Player LifeBar (Bottom-Right within framed arena) */}
              <ShowdownLifeBar
                name={myName}
                level={myState.level || 50}
                hp={myState.hp || '100/100'}
                status={myState.status}
                gender={myGender}
                isOpponent={false}
                teraType={myState.teraType}
                isMega={myState.species?.toLowerCase().includes('-mega')}
                isGmax={myState.species?.toLowerCase().includes('-gmax')}
                teamBalls={myTeamBalls}
              />
            </>
          )}
        </div>
      </div>

      {/* MOBILE TAB SELECTOR (< 640px) */}
      <div className="flex sm:hidden bg-slate-900 border-b border-slate-800 text-xs font-bold shrink-0">
        <button
          onClick={() => setMobileTab('actions')}
          className={`flex-1 py-1.5 text-center transition-colors flex items-center justify-center gap-1.5 ${
            mobileTab === 'actions'
              ? 'bg-red-600 text-white font-black shadow-inner'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Swords className="w-3.5 h-3.5" />
          <span>Acciones</span>
        </button>
        <button
          onClick={() => setMobileTab('log')}
          className={`flex-1 py-1.5 text-center transition-colors ${
            mobileTab === 'log'
              ? 'bg-red-600 text-white font-black shadow-inner'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Registro ({actionLog.split('\n').filter(Boolean).length})
        </button>
      </div>

      {/* 2. CONTROL PANEL (Takes remaining 50% height with minimum 230px, ensuring moves NEVER get clipped) */}
      <div className="flex-[5] min-h-[230px] flex flex-col sm:flex-row bg-slate-900 text-white relative min-h-0 overflow-hidden">
        {/* ACTION LOG PANEL (Left Column on Desktop / Tab on Mobile) */}
        <div
          className={`w-full sm:w-[320px] md:w-[380px] shrink-0 border-b sm:border-b-0 sm:border-r border-slate-800 p-2 sm:p-2.5 overflow-y-auto font-mono text-xs leading-relaxed bg-black/60 text-slate-300 shadow-inner min-h-0 ${
            mobileTab === 'log' ? 'flex flex-col' : 'hidden sm:flex sm:flex-col'
          }`}
          id="actionLogContainer"
          ref={logRef}
          style={{ overscrollBehavior: 'contain' }}
        >
          <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-1 flex items-center justify-between border-b border-slate-800 pb-1 shrink-0">
            <span>Historial Showdown</span>
            <span className="text-emerald-400 text-[9px] font-mono">Live</span>
          </div>
          <div className="flex-1 overflow-y-auto min-h-0 space-y-0.5 pr-1">
            {actionLog.split('\n').map((l: string, i: number) => {
              if (!l.trim()) return null;
              const isFaint = l.toLowerCase().includes('se debilitó') || l.toLowerCase().includes('fainted');
              const isCrit = l.toLowerCase().includes('crítico') || l.toLowerCase().includes('critical');
              const isEff = l.toLowerCase().includes('super eficaz') || l.toLowerCase().includes('súper efectivo');
              const isTurn = l.startsWith('---') || l.toLowerCase().includes('turno');

              return (
                <div
                  key={i}
                  className={`px-1 rounded text-[11px] leading-snug ${
                    isTurn
                      ? 'text-amber-300 font-bold bg-amber-950/40 border-l-2 border-amber-500 pl-1.5 my-1'
                      : isFaint
                      ? 'text-red-400 font-bold bg-red-950/40'
                      : isCrit
                      ? 'text-yellow-300 font-semibold'
                      : isEff
                      ? 'text-emerald-300 font-semibold'
                      : 'text-slate-300'
                  }`}
                >
                  {l}
                </div>
              );
            })}
          </div>
        </div>

        {/* INTERACTIVE ACTIONS PANEL (Right Column on Desktop / Tab on Mobile) */}
        <div
          className={`flex-1 p-2 sm:p-2.5 flex flex-col bg-slate-950 shadow-inner min-h-0 overflow-hidden ${
            mobileTab === 'actions' ? 'flex' : 'hidden sm:flex'
          }`}
        >
          {/* HEADER: ATACAR / EQUIPO TABS & SPECIAL MECHANICS TOOLBAR */}
          {!forceSwitch && (
            <div className="space-y-1.5 mb-1.5 shrink-0">
              <div className="flex gap-2">
                <button
                  disabled={isActionsLocked}
                  className={`flex-1 py-1.5 px-3 rounded-lg font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    menuLevel !== 'pokemon'
                      ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-red-900/40 ring-1 ring-white/20'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  } ${isActionsLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
                  onClick={() => setMenuLevel('root')}
                >
                  <Swords className="w-3.5 h-3.5" />
                  <span>Atacar</span>
                </button>
                <button
                  disabled={isActionsLocked}
                  className={`flex-1 py-1.5 px-3 rounded-lg font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    menuLevel === 'pokemon'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-emerald-900/40 ring-1 ring-white/20'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white'
                  } ${isActionsLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
                  onClick={() => setMenuLevel('pokemon')}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Equipo ({battleRequest?.side?.pokemon?.filter((p: BattleRequestPokemon) => !p.condition?.includes('fnt')).length || 0})</span>
                </button>
              </div>

              {/* SPECIAL MECHANICS TOOLBAR (Filtered strictly by equipped items or universal Tera) */}
              {menuLevel !== 'pokemon' && availableMechanics.length > 0 && (
                <div className="flex gap-1.5 p-1 bg-black/60 rounded-lg border border-slate-800/80 shadow-inner">
                  {availableMechanics.map((mec) => {
                    const isArmed = armedMechanic === mec.key;
                    const isDisabled = isActionsLocked;

                    let buttonLabel = mec.label;
                    if (mec.key === 'terastallize') {
                      const teraType = activeReq?.canTerastallize || currentMonMech?.teraType;
                      buttonLabel = teraType ? `Teracristalizar (${teraType})` : 'Teracristalización';
                    }

                    return (
                      <button
                        key={mec.key}
                        disabled={isDisabled}
                        onClick={() => onToggleArmedMechanic && onToggleArmedMechanic(mec.key)}
                        className={`flex-1 py-1 px-1.5 rounded text-[10px] sm:text-xs font-black transition-all flex items-center justify-center gap-1.5 border ${
                          isArmed
                            ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 border-white shadow-lg scale-[1.01] ring-2 ring-white animate-pulse'
                            : isDisabled
                            ? 'opacity-30 bg-slate-900 border-slate-800 text-slate-500 cursor-not-allowed'
                            : 'bg-slate-800/90 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                        title={`Activar ${mec.label}`}
                      >
                        <span className="text-xs sm:text-sm">{mec.icon}</span>
                        <span className="truncate">{isArmed ? `¡${mec.label.toUpperCase()} ACTIVA!` : buttonLabel}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* FORCE SWITCH PROMPT */}
          {forceSwitch && (
            <div className="mb-1.5 p-2 bg-amber-500/15 border border-amber-500/40 rounded-lg flex items-center gap-2 text-amber-300 text-xs font-bold animate-pulse shrink-0">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Tu Pokémon cayó debilitado. ¡Seleccioná un sustituto para ingresar!</span>
            </div>
          )}

          {/* MAIN ACTIONS CONTAINER: GRID 2x2 WITH ZERO OVERFLOW CLIPPING */}
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            {/* 1. MOVES GRID (2x2 Auto-balanced) */}
            {menuLevel !== 'pokemon' && !forceSwitch && (
              <div className="grid grid-cols-2 grid-rows-2 gap-2 h-full min-h-0">
                {battleRequest?.active?.[0]?.moves?.map((move: BattleRequestMove, idx: number) => {
                  const actionName = `move ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isMoveDisabled = Boolean(move.disabled) || isActionsLocked;

                  const dexMove = Dex.moves.get(move.move || '');
                  const moveType =
                    dexMove?.type ||
                    Object.values(MOVES).find((m) => m.name.toLowerCase() === (move.move || '').toLowerCase())?.type ||
                    'Normal';

                  const typeTheme = MOVE_TYPE_THEMES[moveType] || MOVE_TYPE_THEMES.Normal;
                  const catInfo = getCategoryIcon(dexMove?.category);

                  // Specialized Mechanic Transformations
                  const activeReq = battleRequest?.active?.[0];
                  const rawIdx = battleRequest?.side?.pokemon?.findIndex((p: BattleRequestPokemon) => p.active);
                  const activeSlotIdx = rawIdx !== undefined && rawIdx >= 0 ? rawIdx : 0;
                  const teamMechanics = loadTeamMechanicsConfig();
                  const currentMonMech = teamMechanics[activeSlotIdx];
                  const zCrystal = currentMonMech?.zCrystal;
                  const teraType = activeReq?.canTerastallize || currentMonMech?.teraType;
                  const isZCompatible = isMoveCompatibleWithZCrystal(moveType, zCrystal, activeReq?.canZMove);
                  const isTeraMatch = isMoveMatchingTeraType(moveType, teraType);

                  let displayName = move.move;
                  let mechanicPill: { text: string; bg: string } | null = null;

                  if (armedMechanic === 'zmove') {
                    if (isZCompatible) {
                      displayName = `⚡ ${getZMoveName(moveType)}`;
                      mechanicPill = { text: 'PODER Z', bg: 'bg-yellow-400 text-slate-950 font-black' };
                    } else {
                      mechanicPill = { text: `NO ${getZCrystalType(zCrystal) || 'Z'}`, bg: 'bg-zinc-800 text-zinc-400' };
                    }
                  } else if (armedMechanic === 'dynamax') {
                    displayName = `♦ ${getMaxMoveName(moveType)}`;
                    mechanicPill = { text: 'D-MAX', bg: 'bg-red-600 text-white font-black' };
                  } else if (armedMechanic === 'mega') {
                    displayName = `★ ${move.move}`;
                    mechanicPill = { text: 'MEGA', bg: 'bg-amber-400 text-slate-950 font-black' };
                  } else if (armedMechanic === 'terastallize') {
                    displayName = isTeraMatch ? `✦ ${move.move} (TERA)` : `✦ ${move.move}`;
                    mechanicPill = { text: isTeraMatch ? 'BOOST' : 'TERA', bg: 'bg-fuchsia-500 text-white font-black' };
                  }

                  const ppCurrent = move.pp ?? 0;
                  const ppMax = move.maxpp ?? ppCurrent;
                  const isLowPP = ppCurrent <= 2;

                  return (
                    <button
                      key={idx}
                      disabled={isMoveDisabled}
                      onClick={() => handleAction(actionName)}
                      className={`relative h-full min-h-0 flex flex-col justify-between p-2 sm:p-2.5 rounded-xl border-2 transition-all shadow-md overflow-hidden text-left ${
                        isSelected
                          ? 'border-yellow-400 ring-4 ring-yellow-400/30 scale-[0.98] shadow-2xl brightness-110'
                          : isMoveDisabled
                          ? 'opacity-40 grayscale cursor-not-allowed border-slate-800 bg-slate-900'
                          : `bg-gradient-to-br ${typeTheme.bgGradient} ${typeTheme.borderColor} hover:brightness-110 hover:scale-[1.01] active:scale-95`
                      }`}
                    >
                      {/* Top: Move Name + Mechanic Badge */}
                      <div className="flex items-start justify-between gap-1 w-full shrink-0">
                        <span
                          className={`font-black text-xs sm:text-sm leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] truncate ${
                            typeTheme.textColor
                          }`}
                        >
                          {isSelected ? 'Cargando orden...' : displayName}
                        </span>
                        {mechanicPill && (
                          <span
                            className={`shrink-0 text-[8px] sm:text-[9px] px-1.5 py-0.5 rounded shadow ${mechanicPill.bg}`}
                          >
                            {mechanicPill.text}
                          </span>
                        )}
                      </div>

                      {/* Middle: Power, Accuracy & Priority Details */}
                      <div className="flex items-center gap-2 text-[9px] sm:text-[10px] text-white/90 font-mono drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
                        <span>Pot: <strong className="font-bold">{dexMove?.basePower || '—'}</strong></span>
                        <span>Prec: <strong className="font-bold">{dexMove?.accuracy === true ? '—' : `${dexMove?.accuracy ?? 100}%`}</strong></span>
                        {dexMove?.priority && dexMove.priority !== 0 ? (
                          <span className="text-amber-300 font-bold">
                            Prio {dexMove.priority > 0 ? `+${dexMove.priority}` : dexMove.priority}
                          </span>
                        ) : null}
                      </div>

                      {/* Bottom Row: Type + Category + PP Badge */}
                      <div className="flex items-center justify-between gap-1 w-full pt-1 border-t border-black/20 text-[9px] sm:text-[10px] shrink-0">
                        <div className="flex items-center gap-1">
                          <span
                            className={`px-1.5 py-0.2 rounded font-black uppercase tracking-wider text-[8px] sm:text-[9px] shadow-sm ${typeTheme.badgeBg}`}
                          >
                            {typeTheme.icon} {typeTheme.label}
                          </span>
                          <span
                            className={`px-1 py-0.2 rounded font-bold text-[8px] sm:text-[9px] ${catInfo.bg}`}
                            title={catInfo.label}
                          >
                            {catInfo.icon}
                          </span>
                        </div>
                        <span
                          className={`font-mono font-bold px-1.5 py-0.2 rounded ${
                            isLowPP
                              ? 'bg-red-950 text-red-200 border border-red-500 animate-pulse'
                              : 'bg-black/50 text-white'
                          }`}
                        >
                          PP {ppCurrent}/{ppMax}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* 2. POKÉMON SWITCH DRAWER */}
            {(menuLevel === 'pokemon' || forceSwitch) && (
              <div className="flex-1 overflow-y-auto pr-0.5 grid grid-cols-1 sm:grid-cols-2 gap-2 content-start">
                {battleRequest?.side?.pokemon?.map((poke: BattleRequestPokemon, idx: number) => {
                  const actionName = `switch ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isFainted = poke.condition === '0 fnt';
                  const isCurrentActive = poke.active && !isFainted;
                  const isSwitchDisabled = isActionsLocked || isCurrentActive || isFainted;

                  const speciesRaw = poke.details?.split(',')[0]?.trim() || '';
                  const dexMon = Dex.species.get(speciesRaw);
                  const monTypes = dexMon?.types || ['Normal'];

                  const hpPct = getHpPercent(poke.condition);
                  const hpCol = getHpColor(poke.condition);

                  return (
                    <button
                      key={idx}
                      disabled={isSwitchDisabled}
                      onClick={() => handleAction(actionName)}
                      className={`flex items-center gap-2.5 p-2 sm:p-2.5 rounded-xl border-2 text-left transition-all min-h-[54px] shadow-md ${
                        isSelected
                          ? 'border-yellow-400 bg-slate-800 shadow-xl ring-2 ring-yellow-400/40 scale-95'
                          : isCurrentActive
                          ? 'border-cyan-500 bg-cyan-950/40 cursor-default ring-1 ring-cyan-500/40'
                          : isFainted
                          ? 'border-red-950 bg-red-950/20 opacity-40 cursor-not-allowed grayscale'
                          : isActionsLocked
                          ? 'border-slate-800 bg-slate-900 opacity-60 cursor-not-allowed'
                          : 'border-slate-700 hover:border-slate-400 bg-slate-900 hover:bg-slate-800 hover:shadow-lg'
                      }`}
                    >
                      {/* Pokemon Icon */}
                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center bg-black/40 rounded-lg border border-slate-700">
                        <img
                          src={`https://play.pokemonshowdown.com/sprites/dex/${speciesRaw
                            .toLowerCase()
                            .replace(/[^a-z0-9]/g, '')}.png`}
                          onError={(e) => {
                            e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${speciesRaw
                              .toLowerCase()
                              .replace(/[^a-z0-9]/g, '')}.png`;
                          }}
                          className="w-full h-full object-contain filter drop-shadow"
                          alt={speciesRaw}
                        />
                        {isCurrentActive && (
                          <span className="absolute -top-1.5 -right-1.5 bg-cyan-500 text-black text-[8px] font-black px-1 rounded-full uppercase">
                            ACT
                          </span>
                        )}
                      </div>

                      {/* Info & Health */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <span className="font-bold text-xs sm:text-sm text-white truncate">
                            {poke.ident?.substring(4) || speciesRaw}
                          </span>
                          <div className="flex items-center gap-1">
                            {monTypes.map((t) => (
                              <span
                                key={t}
                                className="text-[8px] font-black uppercase px-1 py-0.2 rounded bg-black/60 text-slate-300 border border-slate-700"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Health Bar */}
                        <div className="w-full h-1.5 bg-black/60 rounded-full overflow-hidden border border-slate-800 mb-0.5">
                          <div className={`h-full ${hpCol} transition-all duration-300`} style={{ width: `${hpPct}%` }} />
                        </div>

                        <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
                          <span>{poke.condition}</span>
                          {isFainted ? (
                            <span className="text-red-400 font-bold">DEBILITADO</span>
                          ) : (
                            <span>{hpPct.toFixed(0)}%</span>
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
