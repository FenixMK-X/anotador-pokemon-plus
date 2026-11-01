import React, { useState, useEffect } from 'react';
import { Dex } from '@pkmn/dex';
import { CombatThemeId } from '../themeRegistry';
import { UniversalLifeBar } from '../huds/UniversalLifeBar';
import { CombatMechanicType } from '../../persona5/P5RadialMenu';
import { MOVES } from '@/data/moves';
import { getZMoveName, getMaxMoveName, loadTeamMechanicsConfig, isGigantamaxSpecies, isMoveCompatibleWithZCrystal, isMoveMatchingTeraType, getZCrystalType } from '@/lib/showdown/mechanicsHelper';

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
  getTypeIcon,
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

  const oppName = oppState?.name || 'Opponent';
  const myName = myState?.name || 'Player';

  // Environment styling per theme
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
        return 'border border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)] bg-cyan-950/60 rounded-xl clip-hex';
      case 'terastal':
        return 'border-2 border-fuchsia-400 shadow-[0_0_25px_rgba(217,70,239,0.7)] bg-fuchsia-950/50 rounded-2xl';
      case 'cyberpunk':
        return 'border-2 border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.8)] bg-black/90';
      case 'sunmoon':
        return 'border-2 border-amber-400/80 shadow-[0_0_15px_rgba(251,191,36,0.6)] bg-amber-950/50 rounded-full';
      case 'heartgold':
        return 'border-2 border-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.6)] bg-[#2c1d11]/80 rounded-full';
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
          <div className="absolute inset-0 opacity-40 bg-[url('https://play.pokemonshowdown.com/sprites/gen5bgs/clearsky.png')] bg-cover bg-center" />
        )}
        {themeArena === 'sunmoon' && (
          <div className="absolute inset-0 bg-radial-at-t from-yellow-300/30 via-transparent to-transparent pointer-events-none" />
        )}
        {themeArena === 'cyberpunk' && (
          <div className="absolute inset-0 bg-[linear-gradient(rgba(236,72,153,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.15)_1px,transparent_1px)] bg-[size:30px_30px] [transform:perspective(300px)_rotateX(50deg)] origin-bottom pointer-events-none" />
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

            <div className="absolute top-[16%] right-[16%] sm:top-[20%] sm:right-[20%] z-10 w-36 h-36 sm:w-48 sm:h-48 flex justify-center items-end">
              <img
                src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
                onError={(e) => {
                  e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`;
                }}
                className={`max-h-full object-contain filter drop-shadow-[0_12px_12px_rgba(0,0,0,0.6)] ${
                  oppState.hp?.includes('fnt') ? 'opacity-0' : ''
                } ${getSpriteAnimClass(oppId, true)}`}
                alt="Opponent"
              />
            </div>
          </>
        )}

        {/* PLAYER (Bottom Left) */}
        {myState && (
          <>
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

            {/* Pad Player */}
            <div className={`absolute bottom-[10%] left-[10%] sm:bottom-[12%] sm:left-[16%] z-0 w-40 h-12 sm:w-56 sm:h-16 transform rotate-[3deg] ${getArenaPadClasses()}`} />

            <div className="absolute bottom-[8%] left-[10%] sm:bottom-[10%] sm:left-[20%] z-20 w-40 h-40 sm:w-56 sm:h-56 flex justify-center items-end">
              <img
                src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
                onError={(e) => {
                  e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/dex/${myState.species}.png`;
                }}
                className={`max-h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.7)] ${
                  myState.hp?.includes('fnt') ? 'opacity-0' : ''
                } ${getSpriteAnimClass(myId, false)}`}
                alt="Active"
              />
            </div>
          </>
        )}
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex sm:hidden bg-black/90 border-b border-gray-800 text-xs font-bold shrink-0">
        <button
          onClick={() => setMobileTab('actions')}
          className={`flex-1 py-2 text-center transition-colors ${
            mobileTab === 'actions' ? 'bg-red-600 text-white font-black' : 'text-gray-400 hover:text-white'
          }`}
        >
          Acciones de Combate
        </button>
        <button
          onClick={() => setMobileTab('log')}
          className={`flex-1 py-2 text-center transition-colors ${
            mobileTab === 'log' ? 'bg-red-600 text-white font-black' : 'text-gray-400 hover:text-white'
          }`}
        >
          Registro de Batalla
        </button>
      </div>

      {/* 45-40% Control Panel */}
      <div className="flex-[5] sm:flex-[4] flex flex-col sm:flex-row bg-gray-900 text-white relative min-h-0 overflow-hidden">
        {/* Waiting overlay */}
        {(isWait || isBusy) && !selectedAction && (
          <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm">
            <span className="text-lg sm:text-xl font-bold animate-pulse text-white drop-shadow-md">
              Esperando al rival...
            </span>
          </div>
        )}

        {/* Action Log */}
        <div
          className={`flex-1 border-b sm:border-b-0 sm:border-r border-gray-800 p-3 sm:p-4 overflow-y-auto font-mono text-xs sm:text-sm leading-relaxed bg-black/50 text-gray-300 shadow-inner min-h-0 ${
            mobileTab === 'log' ? 'flex flex-col' : 'hidden sm:block'
          }`}
          id="actionLogContainer"
          ref={logRef}
          style={{ overscrollBehavior: 'contain' }}
        >
          {actionLog.split('\n').map((l: string, i: number) => (
            <div key={i} className="mb-1">
              {l}
            </div>
          ))}
        </div>

        {/* Action Menus */}
        <div
          className={`flex-1 p-2.5 sm:p-3 flex flex-col bg-gray-950 shadow-inner min-h-0 overflow-hidden ${
            mobileTab === 'actions' ? 'flex' : 'hidden sm:flex'
          }`}
        >
          {!forceSwitch && (
            <div className="space-y-2 mb-2 sm:mb-3 shrink-0">
              {/* Primary Buttons */}
              <div className="flex gap-2">
                <button
                  className={`flex-1 py-1.5 sm:py-2 rounded-lg font-bold text-xs sm:text-sm shadow-sm transition-colors ${
                    menuLevel !== 'pokemon'
                      ? 'bg-red-600 text-white hover:bg-red-500'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                  onClick={() => setMenuLevel('root')}
                >
                  Atacar
                </button>
                <button
                  className={`flex-1 py-1.5 sm:py-2 rounded-lg font-bold text-xs sm:text-sm shadow-sm transition-colors ${
                    menuLevel === 'pokemon'
                      ? 'bg-blue-600 text-white hover:bg-blue-500'
                      : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                  }`}
                  onClick={() => setMenuLevel('pokemon')}
                >
                  Pokémon
                </button>
              </div>

              {/* Mechanics Toolbar (Only shows the active mon's assigned mechanic) */}
              {menuLevel !== 'pokemon' && (() => {
                const activeReq = battleRequest?.active?.[0];
                const rawIdx = battleRequest?.side?.pokemon?.findIndex((p: any) => p.active);
                const activeSlotIdx = (rawIdx !== undefined && rawIdx >= 0) ? rawIdx : 0;
                const teamMechanics = loadTeamMechanicsConfig();
                const currentMonMech = teamMechanics[activeSlotIdx];

                // Determinar qué mecánica tiene disponible el Pokémon activo
                let mecKey: CombatMechanicType | null = null;
                if (activeReq?.canMegaEvo || currentMonMech?.mechanic === 'mega') mecKey = 'mega';
                else if (activeReq?.canTerastallize || currentMonMech?.mechanic === 'terastallize') mecKey = 'terastallize';
                else if (activeReq?.canZMove || currentMonMech?.mechanic === 'zmove') mecKey = 'zmove';
                else if (activeReq?.canDynamax || currentMonMech?.mechanic === 'dynamax') mecKey = 'dynamax';
                else if (currentMonMech && currentMonMech.mechanic !== 'none') mecKey = currentMonMech.mechanic as CombatMechanicType;

                if (!mecKey) {
                  return null;
                }

                const isUsed = usedMechanics[mecKey];
                const isArmed = armedMechanic === mecKey;
                const isDisabled = isUsed || (activeMonHasMechanic && !isArmed);
                const isGmax = isGigantamaxSpecies(myState?.species || '');

                let label = 'Activar Mecánica';
                let icon = '★';
                let colorCls = 'bg-red-950/60 border-red-500/50 text-red-200';

                if (mecKey === 'mega') {
                  label = `Mega Evolución (${currentMonMech?.megaStone || 'Mega Piedra'})`;
                  icon = '★';
                  colorCls = 'bg-red-950/60 border-red-500/50 text-red-200';
                } else if (mecKey === 'terastallize') {
                  const tType = activeReq?.canTerastallize || currentMonMech?.teraType || 'Estándar';
                  label = `Teracristalizar: Tipo ${tType}`;
                  icon = '✦';
                  colorCls = 'bg-purple-950/60 border-purple-500/50 text-purple-200';
                } else if (mecKey === 'zmove') {
                  label = `Poder Z: ${currentMonMech?.zCrystal || 'Cristal Z'}`;
                  icon = '⚡';
                  colorCls = 'bg-amber-950/60 border-amber-500/50 text-amber-200';
                } else if (mecKey === 'dynamax') {
                  label = isGmax ? 'Forma Gigamax (3 Turnos)' : 'Forma Dynamax (3 Turnos)';
                  icon = '♦';
                  colorCls = 'bg-rose-950/60 border-rose-500/50 text-rose-200';
                }

                return (
                  <div className="p-1 bg-black/60 rounded-lg border border-gray-800">
                    <button
                      disabled={isDisabled}
                      onClick={() => onToggleArmedMechanic && onToggleArmedMechanic(mecKey)}
                      className={`w-full py-1.5 px-2 rounded-lg text-xs font-black transition-all flex items-center justify-center gap-2 border ${
                        isArmed
                          ? 'bg-amber-400 text-black border-white shadow-lg scale-[1.01] ring-2 ring-white animate-pulse'
                          : isDisabled
                          ? 'opacity-40 bg-gray-900 border-gray-800 text-gray-500 cursor-not-allowed'
                          : `${colorCls} hover:brightness-125`
                      }`}
                    >
                      <span className="text-base">{icon}</span>
                      <span>{isArmed ? `¡${label.toUpperCase()} ARMADO!` : label}</span>
                    </button>
                  </div>
                );
              })()}
            </div>
          )}

          {/* Moves / Party Grid */}
          <div className="flex-1 overflow-y-auto pr-1 min-h-0" style={{ overscrollBehavior: 'contain' }}>
            {menuLevel !== 'pokemon' && !forceSwitch && (
              <div className="grid grid-cols-2 gap-2 h-full content-start">
                {battleRequest?.active?.[0]?.moves?.map((move: any, idx: number) => {
                  const actionName = `move ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isDisabled = move.disabled;

                  // Find move type for Z-Move and Max-Move conversion
                  const dexMove = Dex.moves.get(move.move || '');
                  const moveType = dexMove?.type || Object.values(MOVES).find((m) => m.name.toLowerCase() === (move.move || '').toLowerCase())?.type || 'Normal';

                  const activeReq = battleRequest?.active?.[0];
                  const rawIdx = battleRequest?.side?.pokemon?.findIndex((p: any) => p.active);
                  const activeSlotIdx = (rawIdx !== undefined && rawIdx >= 0) ? rawIdx : 0;
                  const teamMechanics = loadTeamMechanicsConfig();
                  const currentMonMech = teamMechanics[activeSlotIdx];
                  const zCrystal = currentMonMech?.zCrystal;
                  const teraType = activeReq?.canTerastallize || currentMonMech?.teraType;
                  const isZCompatible = isMoveCompatibleWithZCrystal(moveType, zCrystal, activeReq?.canZMove);
                  const isTeraMatch = isMoveMatchingTeraType(moveType, teraType);

                  let displayName = move.move;
                  let badgeText = armedMechanic ? armedMechanic.toUpperCase().slice(0, 4) : '';
                  if (armedMechanic === 'zmove') {
                    if (isZCompatible) {
                      displayName = `⚡ ${getZMoveName(moveType)}`;
                      badgeText = 'PODER Z';
                    } else {
                      displayName = move.move;
                      badgeText = `NO ${getZCrystalType(zCrystal) || 'Z'}`;
                    }
                  } else if (armedMechanic === 'dynamax') {
                    displayName = `♦ ${getMaxMoveName(moveType)}`;
                    badgeText = 'D-MAX';
                  } else if (armedMechanic === 'mega') {
                    displayName = `★ ${move.move}`;
                    badgeText = 'MEGA';
                  } else if (armedMechanic === 'terastallize') {
                    displayName = isTeraMatch ? `✦ ${move.move} (TERA)` : `✦ ${move.move}`;
                    badgeText = isTeraMatch ? 'BOOST' : 'TERA';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isDisabled}
                      onClick={() => handleAction(actionName)}
                      className={`relative flex flex-col items-center justify-center p-2 sm:p-3 rounded-lg border-2 min-h-[52px] sm:min-h-[64px] transition-all ${
                        isSelected
                          ? 'border-amber-400 bg-gray-800 shadow-lg scale-95'
                          : isDisabled
                          ? 'opacity-50 cursor-not-allowed border-gray-800 bg-gray-900'
                          : 'border-gray-700 hover:border-gray-500 bg-gray-900 shadow hover:shadow-md'
                      }`}
                    >
                      <span className={`font-bold text-xs sm:text-sm truncate max-w-full ${armedMechanic ? 'text-amber-300 font-black' : 'text-white'}`}>
                        {isSelected ? '...' : displayName}
                      </span>
                      <span className="mt-0.5 sm:mt-1 flex items-center gap-1">
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-white/80">
                          {getTypeIcon(move.move)}
                        </span>
                        {typeof move.pp === 'number' && (
                          <span className="text-[9px] sm:text-[10px] text-gray-400">
                            PP {move.pp}/{move.maxpp ?? move.pp}
                          </span>
                        )}
                        {armedMechanic && (
                          <span className="text-[9px] font-black text-amber-400 bg-black/60 px-1 rounded">
                            {badgeText}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {(menuLevel === 'pokemon' || forceSwitch) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                  const actionName = `switch ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isFainted = poke.condition === '0 fnt';
                  const isCurrentActive = poke.active && !isFainted;

                  return (
                    <button
                      key={idx}
                      disabled={isCurrentActive || isFainted}
                      onClick={() => handleAction(actionName)}
                      className={`flex items-center gap-2 p-2 rounded-lg border-2 text-left transition-all min-h-[48px] ${
                        isSelected
                          ? 'border-amber-400 bg-gray-800 shadow-lg scale-95'
                          : isCurrentActive
                          ? 'border-blue-500 bg-blue-950/40 cursor-default'
                          : isFainted
                          ? 'border-red-900/50 opacity-50 bg-red-950/20 cursor-not-allowed'
                          : 'border-gray-700 hover:border-gray-500 bg-gray-900 shadow hover:shadow-md'
                      }`}
                    >
                      <img
                        src={`https://play.pokemonshowdown.com/sprites/dex/${poke.details
                          ?.split(',')[0]
                          .toLowerCase()
                          .replace(/[^a-z0-9-]/g, '')}.png`}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).hidden = true;
                        }}
                        className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                        alt="poke"
                      />
                      <div className="flex-1 overflow-hidden">
                        <div className="font-bold truncate text-xs sm:text-sm text-white">
                          {poke.ident?.substring(4)}
                        </div>
                        <div className="text-[10px] sm:text-xs text-gray-400 truncate">{poke.condition}</div>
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
