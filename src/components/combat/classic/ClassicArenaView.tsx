import React, { useState, useEffect } from 'react';
import { P5LifeBar } from '../persona5/P5LifeBar';
import { CombatMechanicType } from '../persona5/P5RadialMenu';

interface ClassicArenaViewProps {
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
  themePlayerA?: 'classic' | 'persona5';
  themePlayerB?: 'classic' | 'persona5';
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
  if (p > 50) return 'bg-green-500';
  if (p > 20) return 'bg-yellow-400';
  return 'bg-red-500';
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'brn': return 'bg-red-500 text-white';
    case 'par': return 'bg-yellow-400 text-black';
    case 'slp': return 'bg-gray-400 text-white';
    case 'frz': return 'bg-blue-300 text-black';
    case 'psn':
    case 'tox': return 'bg-purple-500 text-white';
    case 'fnt': return 'bg-red-900 text-white';
    default: return 'bg-gray-700 text-white';
  }
};

const MECHANICS_CONFIG: { key: CombatMechanicType; label: string; icon: string }[] = [
  { key: 'mega', label: 'Mega', icon: '★' },
  { key: 'terastallize', label: 'Tera', icon: '✦' },
  { key: 'zmove', label: 'Z-Move', icon: '⚡' },
  { key: 'dynamax', label: 'D-Max', icon: '♦' },
];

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
  getTypeIcon,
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

  return (
    <div className="w-full h-full flex flex-col bg-gray-900 font-sans select-none relative min-h-0 overflow-hidden">
      {/* 55-60% Arena */}
      <div className="flex-[5] sm:flex-[6] relative overflow-hidden border-b-4 border-gray-800 bg-gradient-to-b from-[#87CEEB] to-[#E0F6FF] min-h-0">
        <div className="absolute inset-0 opacity-40 bg-[url('https://play.pokemonshowdown.com/sprites/gen5bgs/clearsky.png')] bg-cover bg-center" />

        {/* OPPONENT (Top Right) */}
        {oppState && (
          <>
            {themePlayerB === 'persona5' ? (
              <P5LifeBar
                name={oppName}
                level={oppState.level || 50}
                hp={oppState.hp || '100/100'}
                status={oppState.status}
                isOpponent={true}
              />
            ) : (
              <div className="absolute top-[8%] right-[6%] sm:top-[10%] sm:right-[10%] bg-black/75 text-white p-2 sm:p-2.5 rounded-lg shadow-lg border border-gray-700 min-w-[170px] sm:min-w-[200px] z-20 backdrop-blur-sm">
                <div className="flex justify-between items-center font-bold mb-1">
                  <span className="truncate max-w-[120px] sm:max-w-[140px] text-xs sm:text-sm">
                    {oppName} <span className="text-gray-400 text-[10px] sm:text-xs font-normal">Lv{oppState.level || 50}</span>
                  </span>
                  {oppState.status && (
                    <span className={`text-[9px] sm:text-[10px] uppercase px-1.5 py-0.5 rounded font-black shadow-sm tracking-wider ${getStatusColor(oppState.status)}`}>
                      {oppState.status}
                    </span>
                  )}
                </div>
                <div className="w-full h-2 sm:h-2.5 bg-gray-800 rounded-full overflow-hidden border border-black mb-1">
                  <div
                    className={`h-full transition-all duration-300 ${getHpColor(oppState.hp)}`}
                    style={{ width: `${getHpPercent(oppState.hp)}%` }}
                  />
                </div>
                <div className="text-right text-[10px] sm:text-xs font-mono">{getHpPercent(oppState.hp).toFixed(1)}%</div>
              </div>
            )}

            <div className="absolute top-[16%] right-[16%] sm:top-[20%] sm:right-[20%] z-10 w-36 h-36 sm:w-48 sm:h-48 flex justify-center items-end">
              <img
                src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
                onError={(e) => {
                  e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`;
                }}
                className={`max-h-full object-contain filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] ${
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
            {themePlayerA === 'persona5' ? (
              <P5LifeBar
                name={myName}
                level={myState.level || 50}
                hp={myState.hp || '100/100'}
                status={myState.status}
                isOpponent={false}
              />
            ) : (
              <div className="absolute bottom-[14%] right-[45%] sm:bottom-[20%] sm:right-[55%] bg-black/75 text-white p-2 sm:p-2.5 rounded-lg shadow-lg border border-gray-700 min-w-[170px] sm:min-w-[200px] z-20 backdrop-blur-sm">
                <div className="flex justify-between items-center font-bold mb-1">
                  <span className="truncate max-w-[120px] sm:max-w-[140px] text-xs sm:text-sm">
                    {myName} <span className="text-gray-400 text-[10px] sm:text-xs font-normal">Lv{myState.level || 50}</span>
                  </span>
                  {myState.status && (
                    <span className={`text-[9px] sm:text-[10px] uppercase px-1.5 py-0.5 rounded font-black shadow-sm tracking-wider ${getStatusColor(myState.status)}`}>
                      {myState.status}
                    </span>
                  )}
                </div>
                <div className="w-full h-2 sm:h-2.5 bg-gray-800 rounded-full overflow-hidden border border-black mb-1">
                  <div
                    className={`h-full transition-all duration-300 ${getHpColor(myState.hp)}`}
                    style={{ width: `${getHpPercent(myState.hp)}%` }}
                  />
                </div>
                <div className="text-right text-[10px] sm:text-xs font-mono">
                  {myState.hp?.includes('fnt') ? '0' : myState.hp?.split('/')[0] || '100'} / {myState.hp?.split('/')[1] || '100'}
                </div>
              </div>
            )}

            <div className="absolute bottom-[8%] left-[10%] sm:bottom-[10%] sm:left-[20%] z-20 w-40 h-40 sm:w-56 sm:h-56 flex justify-center items-end">
              <img
                src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
                onError={(e) => {
                  e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/dex/${myState.species}.png`;
                }}
                className={`max-h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)] ${
                  myState.hp?.includes('fnt') ? 'opacity-0' : ''
                } ${getSpriteAnimClass(myId, false)}`}
                alt="Active"
              />
            </div>
          </>
        )}
      </div>

      {/* Mobile Tab Switcher (< 640px) */}
      <div className="flex sm:hidden bg-black/90 border-b border-gray-700 text-xs font-bold shrink-0">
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

      {/* 45-40% Control Panel - strict containment */}
      <div className="flex-[5] sm:flex-[4] flex flex-col sm:flex-row bg-gray-800 text-white relative min-h-0 overflow-hidden">
        {/* Waiting overlay */}
        {(isWait || isBusy) && !selectedAction && (
          <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm">
            <span className="text-lg sm:text-xl font-bold animate-pulse text-white drop-shadow-md">
              Esperando al rival...
            </span>
          </div>
        )}

        {/* Action Log - isolated scroll */}
        <div
          className={`flex-1 border-b sm:border-b-0 sm:border-r border-gray-700 p-3 sm:p-4 overflow-y-auto font-mono text-xs sm:text-sm leading-relaxed bg-black/40 text-gray-300 shadow-inner min-h-0 ${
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
          className={`flex-1 p-2.5 sm:p-3 flex flex-col bg-gray-900 shadow-inner min-h-0 overflow-hidden ${
            mobileTab === 'actions' ? 'flex' : 'hidden sm:flex'
          }`}
        >
          {!forceSwitch && (
            <div className="space-y-2 mb-2 sm:mb-3 shrink-0">
              {/* Primary Action Buttons */}
              <div className="flex gap-2">
                <button
                  className={`flex-1 py-1.5 sm:py-2 rounded-lg font-bold text-xs sm:text-sm shadow-sm transition-colors ${
                    menuLevel !== 'pokemon'
                      ? 'bg-blue-600 text-white hover:bg-blue-500'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => setMenuLevel('root')}
                >
                  Atacar
                </button>
                <button
                  className={`flex-1 py-1.5 sm:py-2 rounded-lg font-bold text-xs sm:text-sm shadow-sm transition-colors ${
                    menuLevel === 'pokemon'
                      ? 'bg-green-600 text-white hover:bg-green-500'
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                  onClick={() => setMenuLevel('pokemon')}
                >
                  Pokémon
                </button>
              </div>

              {/* Mechanics Toolbar (Mega, Tera, Z-Move, Dynamax) */}
              {menuLevel !== 'pokemon' && (
                <div className="flex gap-1.5 p-1 bg-black/50 rounded-lg border border-gray-700">
                  {MECHANICS_CONFIG.map((mec) => {
                    const isUsed = usedMechanics[mec.key];
                    const isArmed = armedMechanic === mec.key;
                    const isDisabled = isUsed || (activeMonHasMechanic && !isArmed);

                    return (
                      <button
                        key={mec.key}
                        disabled={isDisabled}
                        onClick={() => onToggleArmedMechanic && onToggleArmedMechanic(mec.key)}
                        className={`flex-1 py-1 px-1 rounded text-[10px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                          isArmed
                            ? 'bg-amber-400 text-black shadow-md font-black scale-105 ring-2 ring-white'
                            : isDisabled
                            ? 'opacity-30 bg-gray-800 text-gray-500 cursor-not-allowed'
                            : 'bg-gray-800 text-gray-200 hover:bg-gray-700 hover:text-white'
                        }`}
                        title={isUsed ? 'Mecánica ya usada en esta partida' : activeMonHasMechanic && !isArmed ? 'El Pokémon ya tiene una mecánica activa' : `Armar ${mec.label}`}
                      >
                        <span>{mec.icon}</span>
                        <span>{mec.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="flex-1 overflow-y-auto pr-1 min-h-0" style={{ overscrollBehavior: 'contain' }}>
            {menuLevel !== 'pokemon' && !forceSwitch && (
              <div className="grid grid-cols-2 gap-2 h-full content-start">
                {battleRequest?.active?.[0]?.moves?.map((move: any, idx: number) => {
                  const actionName = `move ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isDisabled = move.disabled;

                  return (
                    <button
                      key={idx}
                      disabled={isDisabled}
                      onClick={() => handleAction(actionName)}
                      className={`relative flex flex-col items-center justify-center p-2 sm:p-3 rounded-lg border-2 min-h-[52px] sm:min-h-[64px] transition-all ${
                        isSelected
                          ? 'border-yellow-400 bg-gray-700 shadow-lg scale-95'
                          : isDisabled
                          ? 'opacity-50 cursor-not-allowed border-gray-600 bg-gray-800'
                          : 'border-gray-600 hover:border-gray-400 bg-gray-800 shadow hover:shadow-md'
                      }`}
                    >
                      <span className="font-bold text-sm sm:text-base text-white truncate max-w-full">
                        {isSelected ? '...' : move.move}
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
                            +{armedMechanic.toUpperCase().slice(0, 4)}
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
                          ? 'border-yellow-400 bg-gray-700 shadow-lg scale-95'
                          : isCurrentActive
                          ? 'border-blue-500 bg-blue-900/40 cursor-default'
                          : isFainted
                          ? 'border-red-900/50 opacity-50 bg-red-900/10 cursor-not-allowed'
                          : 'border-gray-600 hover:border-gray-400 bg-gray-800 shadow hover:shadow-md'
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
