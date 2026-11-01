import React, { useState, useEffect } from 'react';
import { Dex } from '@pkmn/dex';
import { Swords, Users, Loader2, Sparkles, Clock, AlertTriangle } from 'lucide-react';
import { CombatThemeId } from '../themeRegistry';
import { UniversalLifeBar } from '../huds/UniversalLifeBar';
import { CombatMechanicType } from '../../persona5/P5RadialMenu';
import { MOVES } from '@/data/moves';
import {
  getZMoveName,
  getMaxMoveName,
  loadTeamMechanicsConfig,
  isGigantamaxSpecies,
  isMoveCompatibleWithZCrystal,
  isMoveMatchingTeraType,
  getZCrystalType,
} from '@/lib/showdown/mechanicsHelper';
import { MOVE_TYPE_THEMES } from '../../classic/ClassicArenaView';

interface GenerationalArenaViewProps {
  actionLog: string;
  logRef: React.RefObject<HTMLDivElement>;
  battleRequest: any;
  battleState: { p1: any; p2: any };
  isWait: boolean;
  isBusy: boolean;
  selectedAction: string | null;
  menuLevel: 'none' | 'root' | 'moves' | 'pokemon' | 'mecanicas';
  forceSwitch: boolean;
  setMenuLevel: (level: 'none' | 'root' | 'moves' | 'pokemon' | 'mecanicas') => void;
  handleAction: (action: string) => void;
  getSpriteAnimClass: (side: string, isBack: boolean) => string;
  getTypeIcon: (moveNameRaw: string) => React.ReactNode;
  themeArena?: CombatThemeId;
  themePlayerA?: CombatThemeId;
  themePlayerB?: CombatThemeId;
  armedMechanic?: CombatMechanicType | null;
  usedMechanics?: Record<CombatMechanicType, boolean>;
  activeMonHasMechanic?: boolean;
  onToggleArmedMechanic?: (mechanic: CombatMechanicType) => void;
}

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

const MECHANICS_CONFIG: { key: CombatMechanicType; label: string; icon: string }[] = [
  { key: 'mega', label: 'Mega', icon: '★' },
  { key: 'terastallize', label: 'Tera', icon: '✦' },
  { key: 'zmove', label: 'Z-Move', icon: '⚡' },
  { key: 'dynamax', label: 'D-Max', icon: '♦' },
];

export const GenerationalArenaView: React.FC<GenerationalArenaViewProps> = ({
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
  themeArena = 'classic',
  themePlayerA = 'classic',
  themePlayerB = 'classic',
  armedMechanic = null,
  usedMechanics = { mega: false, terastallize: false, zmove: false, dynamax: false },
  activeMonHasMechanic = false,
  onToggleArmedMechanic,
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

  const getArenaBackground = () => {
    switch (themeArena) {
      case 'sunmoon':
        return 'bg-gradient-to-b from-sky-400 via-amber-200 to-emerald-600';
      case 'xy':
        return 'bg-gradient-to-b from-slate-900 via-indigo-950 to-cyan-950';
      case 'blackwhite':
        return 'bg-gradient-to-b from-[#2b3a4a] via-[#1a232c] to-[#0f141a]';
      case 'heartgold':
        return 'bg-gradient-to-b from-[#d49b6a] via-[#8c5836] to-[#422213]';
      case 'terastal':
        return 'bg-gradient-to-b from-[#1a052e] via-[#350d5e] to-[#0d0218]';
      case 'cyberpunk':
        return 'bg-gradient-to-b from-[#20002c] via-[#5c0054] to-[#000000]';
      default:
        return 'bg-gradient-to-b from-[#87CEEB] to-[#E0F6FF]';
    }
  };

  const getArenaPadClasses = () => {
    switch (themeArena) {
      case 'xy':
        return 'bg-cyan-500/20 rounded-full border border-cyan-400/40 shadow-[0_0_15px_rgba(6,182,212,0.4)]';
      case 'sunmoon':
        return 'bg-amber-400/30 rounded-full border-2 border-amber-300/50 shadow-[0_0_20px_rgba(251,191,36,0.5)]';
      case 'terastal':
        return 'bg-fuchsia-500/25 rounded-full border-2 border-fuchsia-400/60 shadow-[0_0_25px_rgba(217,70,239,0.6)]';
      case 'cyberpunk':
        return 'bg-pink-500/20 border-2 border-cyan-400 shadow-[0_0_20px_rgba(236,72,153,0.5)]';
      case 'blackwhite':
        return 'bg-slate-700/40 rounded-none border-2 border-slate-500/60 shadow-[4px_4px_0_rgba(0,0,0,0.8)]';
      case 'heartgold':
        return 'bg-amber-950/60 rounded-full border-2 border-amber-600/50 shadow-inner';
      default:
        return 'bg-emerald-800/30 rounded-full border border-emerald-500/20';
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-gray-950 font-sans select-none relative min-h-0 overflow-hidden">
      {/* 55-60% Battle Stage */}
      <div className={`flex-[5] sm:flex-[6] relative overflow-hidden border-b-4 border-gray-800 ${getArenaBackground()} min-h-0`}>
        {/* Background Overlay Texture */}
        {themeArena === 'classic' && (
          <div className="absolute inset-0 opacity-40 bg-[url('https://play.pokemonshowdown.com/sprites/gen5bgs/clearsky.png')] bg-cover bg-center pointer-events-none" />
        )}
        {themeArena === 'sunmoon' && (
          <div className="absolute inset-0 bg-radial-at-t from-yellow-300/30 via-transparent to-transparent pointer-events-none" />
        )}
        {themeArena === 'cyberpunk' && (
          <div className="absolute inset-0 bg-[linear-gradient(rgba(236,72,153,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.15)_1px,transparent_1px)] bg-[size:30px_30px] [transform:perspective(300px)_rotateX(50deg)] origin-bottom pointer-events-none" />
        )}

        {/* NON-BLOCKING STATUS BADGE (Top Center) */}
        {(isWait || isBusy) && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-40 px-3.5 py-1.5 bg-black/85 border border-amber-400/80 rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.6)] flex items-center gap-2 backdrop-blur-md pointer-events-none animate-fadeIn">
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

        {/* OPPONENT (Top Right) */}
        {oppState && (
          <>
            <UniversalLifeBar
              theme={themePlayerB}
              name={oppName}
              level={oppState.level || 50}
              hp={oppState.hp || '100/100'}
              status={oppState.status}
              isOpponent={true}
              teraType={oppState.teraType}
              isMega={oppState.species?.toLowerCase().includes('-mega')}
              isGmax={oppState.species?.toLowerCase().includes('-gmax')}
            />

            {/* Pad Rival */}
            <div className={`absolute top-[28%] right-[14%] sm:top-[30%] sm:right-[18%] z-0 w-32 h-10 sm:w-44 sm:h-14 transform rotate-[-4deg] ${getArenaPadClasses()}`} />

            <div className="absolute top-[16%] right-[16%] sm:top-[20%] sm:right-[20%] z-10 w-36 h-36 sm:w-48 sm:h-48 flex justify-center items-end pointer-events-none">
              <img
                src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
                onError={(e) => {
                  e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`;
                }}
                className={`max-h-full object-contain filter drop-shadow-[0_12px_12px_rgba(0,0,0,0.6)] ${
                  oppState.hp?.includes('fnt') ? 'opacity-0 scale-75 transition-all duration-500' : ''
                } ${getSpriteAnimClass(oppId, true)}`}
                alt="Opponent"
              />
            </div>
          </>
        )}

        {/* PLAYER (Bottom Left) */}
        {myState && (
          <>
            {/* Pad Jugador */}
            <div className={`absolute bottom-[6%] left-[8%] sm:bottom-[8%] sm:left-[16%] z-10 w-44 h-12 sm:w-56 sm:h-16 transform rotate-[2deg] ${getArenaPadClasses()}`} />

            <div className="absolute bottom-[8%] left-[10%] sm:bottom-[10%] sm:left-[20%] z-20 w-40 h-40 sm:w-56 sm:h-56 flex justify-center items-end pointer-events-none">
              <img
                src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
                onError={(e) => {
                  e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/dex/${myState.species}.png`;
                }}
                className={`max-h-full object-contain filter drop-shadow-[0_16px_16px_rgba(0,0,0,0.7)] ${
                  myState.hp?.includes('fnt') ? 'opacity-0 scale-75 transition-all duration-500' : ''
                } ${getSpriteAnimClass(myId, false)}`}
                alt="Active"
              />
            </div>

            <UniversalLifeBar
              theme={themePlayerA}
              name={myName}
              level={myState.level || 50}
              hp={myState.hp || '100/100'}
              status={myState.status}
              isOpponent={false}
              teraType={myState.teraType}
              isMega={myState.species?.toLowerCase().includes('-mega')}
              isGmax={myState.species?.toLowerCase().includes('-gmax')}
            />
          </>
        )}
      </div>

      {/* Mobile Tab Switcher (< 640px) */}
      <div className="flex sm:hidden bg-black/90 border-b border-gray-800 text-xs font-bold shrink-0">
        <button
          onClick={() => setMobileTab('actions')}
          className={`flex-1 py-2 text-center transition-colors flex items-center justify-center gap-1.5 ${
            mobileTab === 'actions' ? 'bg-red-600 text-white font-black' : 'text-gray-400 hover:text-white'
          }`}
        >
          <Swords className="w-3.5 h-3.5" />
          <span>Acciones</span>
        </button>
        <button
          onClick={() => setMobileTab('log')}
          className={`flex-1 py-2 text-center transition-colors ${
            mobileTab === 'log' ? 'bg-red-600 text-white font-black' : 'text-gray-400 hover:text-white'
          }`}
        >
          Registro ({actionLog.split('\n').filter(Boolean).length})
        </button>
      </div>

      {/* 45-40% Control Panel */}
      <div className="flex-[5] sm:flex-[4] flex flex-col sm:flex-row bg-gray-900 text-white relative min-h-0 overflow-hidden">
        {/* Action Log */}
        <div
          className={`flex-1 border-b sm:border-b-0 sm:border-r border-gray-800 p-2.5 sm:p-3 overflow-y-auto font-mono text-xs sm:text-[13px] leading-relaxed bg-black/50 text-gray-300 shadow-inner min-h-0 ${
            mobileTab === 'log' ? 'flex flex-col' : 'hidden sm:block'
          }`}
          id="actionLogContainer"
          ref={logRef}
          style={{ overscrollBehavior: 'contain' }}
        >
          <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider mb-1.5 flex items-center justify-between border-b border-gray-800 pb-1">
            <span>Historial de Batalla</span>
            <span className="text-amber-400 text-[9px] font-mono">Showdown</span>
          </div>
          {actionLog.split('\n').map((l: string, i: number) => {
            if (!l.trim()) return null;
            const isFaint = l.toLowerCase().includes('se debilitó') || l.toLowerCase().includes('fainted');
            const isCrit = l.toLowerCase().includes('crítico') || l.toLowerCase().includes('critical');
            const isEff = l.toLowerCase().includes('super eficaz') || l.toLowerCase().includes('supereffective');
            const isTurn = l.startsWith('---') || l.toLowerCase().includes('turno');

            return (
              <div
                key={i}
                className={`mb-1 px-1 rounded ${
                  isTurn
                    ? 'text-amber-300 font-bold bg-amber-950/30 border-l-2 border-amber-500 pl-1.5 my-1'
                    : isFaint
                    ? 'text-red-400 font-bold bg-red-950/40'
                    : isCrit
                    ? 'text-yellow-300 font-semibold'
                    : isEff
                    ? 'text-emerald-300 font-semibold'
                    : 'text-gray-300'
                }`}
              >
                {l}
              </div>
            );
          })}
        </div>

        {/* Action Menus */}
        <div
          className={`flex-1 p-2 sm:p-3 flex flex-col bg-gray-950 shadow-inner min-h-0 overflow-hidden ${
            mobileTab === 'actions' ? 'flex' : 'hidden sm:flex'
          }`}
        >
          {!forceSwitch && (
            <div className="space-y-2 mb-2 shrink-0">
              {/* Primary Action Buttons */}
              <div className="flex gap-2">
                <button
                  disabled={isActionsLocked}
                  className={`flex-1 py-1.5 sm:py-2 px-3 rounded-lg font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    menuLevel !== 'pokemon'
                      ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white ring-1 ring-white/20'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  } ${isActionsLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
                  onClick={() => setMenuLevel('root')}
                >
                  <Swords className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Atacar</span>
                </button>
                <button
                  disabled={isActionsLocked}
                  className={`flex-1 py-1.5 sm:py-2 px-3 rounded-lg font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-1.5 ${
                    menuLevel === 'pokemon'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white ring-1 ring-white/20'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white'
                  } ${isActionsLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
                  onClick={() => setMenuLevel('pokemon')}
                >
                  <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Equipo</span>
                </button>
              </div>

              {/* Mechanics Toolbar (Mega, Tera, Z-Move, Dynamax) */}
              {menuLevel !== 'pokemon' && (
                <div className="flex gap-1.5 p-1 bg-black/60 rounded-lg border border-gray-800 shadow-inner">
                  {MECHANICS_CONFIG.map((mec) => {
                    const isUsed = usedMechanics[mec.key];
                    const isArmed = armedMechanic === mec.key;
                    const isDisabled = isActionsLocked || isUsed || (activeMonHasMechanic && !isArmed);

                    return (
                      <button
                        key={mec.key}
                        disabled={isDisabled}
                        onClick={() => onToggleArmedMechanic && onToggleArmedMechanic(mec.key)}
                        className={`flex-1 py-1 px-1 rounded text-[10px] sm:text-xs font-black transition-all flex items-center justify-center gap-1 border ${
                          isArmed
                            ? 'bg-gradient-to-r from-amber-400 to-yellow-500 text-black border-white shadow-lg scale-[1.02] ring-2 ring-white animate-pulse'
                            : isDisabled
                            ? 'opacity-30 bg-gray-900 border-gray-800 text-gray-500 cursor-not-allowed'
                            : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700 hover:text-white'
                        }`}
                        title={
                          isUsed
                            ? 'Mecánica ya consumida'
                            : activeMonHasMechanic && !isArmed
                            ? 'El Pokémon ya tiene una mecánica activa'
                            : `Armar ${mec.label}`
                        }
                      >
                        <span>{mec.icon}</span>
                        <span className="truncate">{isArmed ? `¡${mec.label.toUpperCase()}!` : mec.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* FORCE SWITCH ALERT */}
          {forceSwitch && (
            <div className="mb-2 p-2 bg-amber-500/15 border border-amber-500/40 rounded-lg flex items-center gap-2 text-amber-300 text-xs font-bold animate-pulse shrink-0">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Tu Pokémon cayó. ¡Seleccioná un sustituto para ingresar!</span>
            </div>
          )}

          {/* Moves / Party Grid */}
          <div className="flex-1 overflow-y-auto pr-0.5 min-h-0" style={{ overscrollBehavior: 'contain' }}>
            {menuLevel !== 'pokemon' && !forceSwitch && (
              <div className="grid grid-cols-2 gap-2 h-full content-start">
                {battleRequest?.active?.[0]?.moves?.map((move: any, idx: number) => {
                  const actionName = `move ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isMoveDisabled = move.disabled || isActionsLocked;

                  const dexMove = Dex.moves.get(move.move || '');
                  const moveType =
                    dexMove?.type ||
                    Object.values(MOVES).find((m) => m.name.toLowerCase() === (move.move || '').toLowerCase())?.type ||
                    'Normal';

                  const typeTheme = MOVE_TYPE_THEMES[moveType] || MOVE_TYPE_THEMES.Normal;
                  const catInfo = getCategoryIcon(dexMove?.category);

                  const activeReq = battleRequest?.active?.[0];
                  const rawIdx = battleRequest?.side?.pokemon?.findIndex((p: any) => p.active);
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
                      mechanicPill = { text: 'PODER Z', bg: 'bg-yellow-400 text-black font-black' };
                    } else {
                      mechanicPill = { text: `NO ${getZCrystalType(zCrystal) || 'Z'}`, bg: 'bg-zinc-800 text-zinc-400' };
                    }
                  } else if (armedMechanic === 'dynamax') {
                    displayName = `♦ ${getMaxMoveName(moveType)}`;
                    mechanicPill = { text: 'D-MAX', bg: 'bg-red-600 text-white font-black' };
                  } else if (armedMechanic === 'mega') {
                    displayName = `★ ${move.move}`;
                    mechanicPill = { text: 'MEGA', bg: 'bg-amber-400 text-black font-black' };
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
                      className={`relative flex flex-col justify-between p-2 sm:p-2.5 rounded-xl border-2 min-h-[64px] sm:min-h-[76px] transition-all shadow-md overflow-hidden text-left ${
                        isSelected
                          ? 'border-yellow-400 ring-4 ring-yellow-400/30 scale-95 shadow-2xl brightness-110'
                          : isMoveDisabled
                          ? 'opacity-40 grayscale cursor-not-allowed border-gray-800 bg-gray-900'
                          : `bg-gradient-to-br ${typeTheme.bgGradient} ${typeTheme.borderColor} hover:brightness-110 hover:scale-[1.02] active:scale-95`
                      }`}
                    >
                      <div className="flex items-start justify-between gap-1 w-full">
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

                      <div className="flex items-center gap-2 text-[9px] sm:text-[10px] text-white/90 font-mono drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)] mt-0.5">
                        <span>Pot: <strong className="font-bold">{dexMove?.basePower || '—'}</strong></span>
                        <span>Prec: <strong className="font-bold">{dexMove?.accuracy === true ? '—' : `${dexMove?.accuracy ?? 100}%`}</strong></span>
                      </div>

                      <div className="flex items-center justify-between gap-1 w-full mt-1 pt-1 border-t border-black/20 text-[9px] sm:text-[10px]">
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

            {/* SWITCH DRAWER */}
            {(menuLevel === 'pokemon' || forceSwitch) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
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
                      className={`flex items-center gap-2.5 p-2 sm:p-2.5 rounded-xl border-2 text-left transition-all min-h-[56px] shadow-md ${
                        isSelected
                          ? 'border-yellow-400 bg-gray-800 shadow-xl ring-2 ring-yellow-400/40 scale-95'
                          : isCurrentActive
                          ? 'border-cyan-500 bg-cyan-950/40 cursor-default ring-1 ring-cyan-500/40'
                          : isFainted
                          ? 'border-red-950 bg-red-950/20 opacity-40 cursor-not-allowed grayscale'
                          : isActionsLocked
                          ? 'border-gray-800 bg-gray-900 opacity-60 cursor-not-allowed'
                          : 'border-gray-700 hover:border-gray-400 bg-gray-900 hover:bg-gray-800 hover:shadow-lg'
                      }`}
                    >
                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center bg-black/40 rounded-lg border border-gray-700">
                        <img
                          src={`https://play.pokemonshowdown.com/sprites/dex/${speciesRaw
                            .toLowerCase()
                            .replace(/[^a-z0-9-]/g, '')}.png`}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).hidden = true;
                          }}
                          className={`w-9 h-9 sm:w-11 sm:h-11 object-contain ${
                            isFainted ? 'opacity-30' : ''
                          }`}
                          alt={speciesRaw}
                        />
                        {isCurrentActive && (
                          <span className="absolute -top-1.5 -right-1.5 w-3 h-3 rounded-full bg-cyan-400 ring-2 ring-gray-950 animate-ping" />
                        )}
                      </div>

                      <div className="flex-1 overflow-hidden min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-0.5">
                          <span className="font-extrabold text-xs sm:text-sm text-white truncate">
                            {speciesRaw}
                          </span>
                          {isCurrentActive ? (
                            <span className="text-[9px] font-black text-cyan-300 bg-cyan-950 border border-cyan-500/50 px-1.5 py-0.2 rounded">
                              EN COMBATE
                            </span>
                          ) : isFainted ? (
                            <span className="text-[9px] font-black text-red-300 bg-red-950 border border-red-500/50 px-1.5 py-0.2 rounded">
                              DEBILITADO
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono text-gray-400">
                              {hpPct.toFixed(0)}%
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1 mb-1">
                          {monTypes.map((t) => {
                            const th = MOVE_TYPE_THEMES[t] || MOVE_TYPE_THEMES.Normal;
                            return (
                              <span
                                key={t}
                                className={`text-[8px] font-bold px-1 py-0.1 rounded ${th.badgeBg}`}
                              >
                                {th.icon} {th.label}
                              </span>
                            );
                          })}
                        </div>

                        <div className="w-full h-1.5 sm:h-2 bg-gray-800 rounded-full overflow-hidden border border-black/50">
                          <div
                            className={`h-full transition-all duration-300 ${hpCol}`}
                            style={{ width: `${hpPct}%` }}
                          />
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
