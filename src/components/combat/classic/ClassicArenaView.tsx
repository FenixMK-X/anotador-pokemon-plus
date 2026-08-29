import React from 'react';
import { P5LifeBar } from '../persona5/P5LifeBar';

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
}) => {
  const myId = battleRequest?.side?.id || 'p1';
  const oppId = myId === 'p1' ? 'p2' : 'p1';

  const myState = battleState[myId as 'p1' | 'p2'];
  const oppState = battleState[oppId as 'p1' | 'p2'];

  const oppName = oppState?.name || 'Opponent';
  const myName = myState?.name || 'Player';

  return (
    <div className="w-full h-full flex flex-col bg-gray-900 font-sans select-none relative min-h-0 overflow-hidden">
      {/* 60% Arena */}
      <div className="flex-[6] relative overflow-hidden border-b-4 border-gray-800 bg-gradient-to-b from-[#87CEEB] to-[#E0F6FF] min-h-0">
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
              <div className="absolute top-[10%] right-[10%] bg-black/70 text-white p-2 rounded shadow-lg border border-gray-700 min-w-[200px] z-20 backdrop-blur-sm">
                <div className="flex justify-between items-center font-bold mb-1">
                  <span className="truncate max-w-[140px]">
                    {oppName} <span className="text-gray-400 text-xs font-normal">Lv{oppState.level || 50}</span>
                  </span>
                  {oppState.status && (
                    <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-black shadow-sm tracking-wider ${getStatusColor(oppState.status)}`}>
                      {oppState.status}
                    </span>
                  )}
                </div>
                <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden border border-black mb-1">
                  <div
                    className={`h-full transition-all duration-300 ${getHpColor(oppState.hp)}`}
                    style={{ width: `${getHpPercent(oppState.hp)}%` }}
                  />
                </div>
                <div className="text-right text-xs font-mono">{getHpPercent(oppState.hp).toFixed(1)}%</div>
              </div>
            )}

            <div className="absolute top-[20%] right-[20%] z-10 w-48 h-48 flex justify-center items-end">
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
              <div className="absolute bottom-[20%] right-[55%] bg-black/70 text-white p-2 rounded shadow-lg border border-gray-700 min-w-[200px] z-20 backdrop-blur-sm">
                <div className="flex justify-between items-center font-bold mb-1">
                  <span className="truncate max-w-[140px]">
                    {myName} <span className="text-gray-400 text-xs font-normal">Lv{myState.level || 50}</span>
                  </span>
                  {myState.status && (
                    <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-black shadow-sm tracking-wider ${getStatusColor(myState.status)}`}>
                      {myState.status}
                    </span>
                  )}
                </div>
                <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden border border-black mb-1">
                  <div
                    className={`h-full transition-all duration-300 ${getHpColor(myState.hp)}`}
                    style={{ width: `${getHpPercent(myState.hp)}%` }}
                  />
                </div>
                <div className="text-right text-xs font-mono">
                  {myState.hp?.includes('fnt') ? '0' : myState.hp?.split('/')[0] || '100'} / {myState.hp?.split('/')[1] || '100'}
                </div>
              </div>
            )}

            <div className="absolute bottom-[10%] left-[20%] z-20 w-56 h-56 flex justify-center items-end">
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

      {/* 40% Control Panel - strict containment */}
      <div className="flex-[4] flex bg-gray-800 text-white relative min-h-0 overflow-hidden">
        {/* Waiting overlay */}
        {(isWait || isBusy) && !selectedAction && (
          <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm">
            <span className="text-xl font-bold animate-pulse text-white drop-shadow-md">
              Esperando al rival...
            </span>
          </div>
        )}

        {/* Action Log - isolated scroll */}
        <div
          className="flex-1 border-r border-gray-700 p-4 overflow-y-auto font-mono text-sm leading-relaxed bg-black/40 text-gray-300 shadow-inner min-h-0"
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
        <div className="flex-1 p-3 flex flex-col bg-gray-900 shadow-inner min-h-0 overflow-hidden">
          {!forceSwitch && (
            <div className="flex gap-2 mb-3 shrink-0">
              <button
                className={`flex-1 py-2 rounded font-bold shadow-sm transition-colors ${
                  menuLevel !== 'pokemon'
                    ? 'bg-blue-600 text-white hover:bg-blue-500'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                onClick={() => setMenuLevel('root')}
              >
                Atacar
              </button>
              <button
                className={`flex-1 py-2 rounded font-bold shadow-sm transition-colors ${
                  menuLevel === 'pokemon'
                    ? 'bg-green-600 text-white hover:bg-green-500'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
                onClick={() => setMenuLevel('pokemon')}
              >
                Pokémon
              </button>
            </div>
          )}

          <div className="flex-1 overflow-y-auto pr-1 min-h-0" style={{ overscrollBehavior: 'contain' }}>
            {menuLevel !== 'pokemon' && !forceSwitch && (
              <div className="grid grid-cols-2 gap-2 h-full">
                {battleRequest?.active?.[0]?.moves?.map((move: any, idx: number) => {
                  const actionName = `move ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isDisabled = move.disabled;

                  return (
                    <button
                      key={idx}
                      disabled={isDisabled}
                      onClick={() => handleAction(actionName)}
                      className={`relative flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${
                        isSelected
                          ? 'border-yellow-400 bg-gray-700 shadow-lg scale-95'
                          : isDisabled
                          ? 'opacity-50 cursor-not-allowed border-gray-600 bg-gray-800'
                          : 'border-gray-600 hover:border-gray-400 bg-gray-800 shadow hover:shadow-md'
                      }`}
                    >
                      <span className="font-bold text-lg text-white">{isSelected ? '...' : move.move}</span>
                      <span className="mt-1 flex items-center gap-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-white/80">
                          {getTypeIcon(move.move)}
                        </span>
                        {typeof move.pp === 'number' && (
                          <span className="text-[10px] text-gray-400">
                            PP {move.pp}/{move.maxpp ?? move.pp}
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {(menuLevel === 'pokemon' || forceSwitch) && (
              <div className="grid grid-cols-2 gap-2">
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
                      className={`flex items-center gap-2 p-2 rounded-lg border-2 text-left transition-all ${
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
                        className="w-10 h-10 object-contain"
                        alt="poke"
                      />
                      <div className="flex-1 overflow-hidden">
                        <div className="font-bold truncate text-sm text-white">{poke.ident?.substring(4)}</div>
                        <div className="text-xs text-gray-400 truncate">{poke.condition}</div>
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
