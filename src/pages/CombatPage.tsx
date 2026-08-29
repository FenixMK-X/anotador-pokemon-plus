import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Backpack, RefreshCcw, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dex } from '@pkmn/dex';
import React, { Component } from 'react';

class ArenaErrorBoundary extends Component {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: any) {
    return { hasError: true, error };
  }
  render() {
    if ((this.state as any).hasError) {
      return (
        <div style={{position:'absolute', inset:0, zIndex:9999, backgroundColor:'black', color:'red', padding:'2rem', overflow:'auto', fontFamily:'monospace'}}>
          <h2 style={{fontSize:'1.5rem', fontWeight:'bold', marginBottom:'1rem'}}>CRASH EN BATTLE ARENA</h2>
          <p style={{marginBottom:'1rem'}}>{(this.state as any).error?.toString()}</p>
        </div>
      );
    }
    return (this.props as any).children;
  }
}

import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { EN_MOVES } from '@/data/englishNames';
import { MOVES } from '@/data/moves';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';
import { toast } from 'sonner';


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
  switch(status) {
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

const BattleArenaView = ({ actionLog, logRef, battleRequest, battleState, isWait, isBusy, selectedAction, menuLevel, forceSwitch, setMenuLevel, handleAction, getSpriteAnimClass, getTypeIcon }: any) => {
  const myId = battleRequest?.side?.id || 'p1';
  const oppId = myId === 'p1' ? 'p2' : 'p1';
  
  const myState = battleState[myId as 'p1'|'p2'];
  const oppState = battleState[oppId as 'p1'|'p2'];

  const oppName = oppState?.name || 'Opponent';
  const myName = myState?.name || 'Player';

  return (
    <div className="w-full h-full flex flex-col bg-gray-900 font-sans select-none relative">
      {/* 60% Arena */}
      <div className="flex-[6] relative overflow-hidden border-b-4 border-gray-800 bg-gradient-to-b from-[#87CEEB] to-[#E0F6FF]">
        <div className="absolute inset-0 opacity-40 bg-[url('https://play.pokemonshowdown.com/sprites/gen5bgs/clearsky.png')] bg-cover bg-center"></div>
        
        {/* OPPONENT (Top Right) */}
        {oppState && (
          <>
            <div className="absolute top-[10%] right-[10%] bg-black/70 text-white p-2 rounded shadow-lg border border-gray-700 min-w-[200px] z-20 backdrop-blur-sm">
              <div className="flex justify-between items-center font-bold mb-1">
                <span className="truncate max-w-[140px]">{oppName} <span className="text-gray-400 text-xs font-normal">Lv{oppState.level||50}</span></span>
                {oppState.status && <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-black shadow-sm tracking-wider ${getStatusColor(oppState.status)}`}>{oppState.status}</span>}
              </div>
              <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden border border-black mb-1">
                <div className={`h-full transition-all duration-300 ${getHpColor(oppState.hp)}`} style={{ width: `${getHpPercent(oppState.hp)}%` }}></div>
              </div>
              <div className="text-right text-xs font-mono">{getHpPercent(oppState.hp).toFixed(1)}%</div>
            </div>
            
            <div className="absolute top-[20%] right-[20%] z-10 w-48 h-48 flex justify-center items-end">
              <img 
                src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
                onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`; }}
                className={`max-h-full object-contain filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)] ${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(oppId, true)}`}
                alt="Opponent" />
            </div>
          </>
        )}

        {/* PLAYER (Bottom Left) */}
        {myState && (
          <>
            <div className="absolute bottom-[20%] right-[55%] bg-black/70 text-white p-2 rounded shadow-lg border border-gray-700 min-w-[200px] z-20 backdrop-blur-sm">
              <div className="flex justify-between items-center font-bold mb-1">
                <span className="truncate max-w-[140px]">{myName} <span className="text-gray-400 text-xs font-normal">Lv{myState.level||50}</span></span>
                {myState.status && <span className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-black shadow-sm tracking-wider ${getStatusColor(myState.status)}`}>{myState.status}</span>}
              </div>
              <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden border border-black mb-1">
                <div className={`h-full transition-all duration-300 ${getHpColor(myState.hp)}`} style={{ width: `${getHpPercent(myState.hp)}%` }}></div>
              </div>
              <div className="text-right text-xs font-mono">{myState.hp?.includes('fnt') ? '0' : (myState.hp?.split('/')[0]||'100')} / {myState.hp?.split('/')[1]||'100'}</div>
            </div>

            <div className="absolute bottom-[10%] left-[20%] z-20 w-56 h-56 flex justify-center items-end">
              <img 
                src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
                onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/dex/${myState.species}.png`; }}
                className={`max-h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)] ${myState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(myId, false)}`}
                alt="Active" />
            </div>
          </>
        )}
      </div>

      {/* 40% Control Panel */}
      <div className="flex-[4] flex bg-gray-800 text-white relative">
        {/* Waiting overlay */}
        {(isWait || isBusy) && !selectedAction && (
          <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm">
            <span className="text-xl font-bold animate-pulse text-white drop-shadow-md">Esperando al rival...</span>
          </div>
        )}

        {/* Action Log */}
        <div className="flex-1 border-r border-gray-700 p-4 overflow-y-auto font-mono text-sm leading-relaxed bg-black/40 text-gray-300 shadow-inner" id="actionLogContainer" ref={logRef}>
           {actionLog.split('\n').map((l: string, i: number) => <div key={i} className="mb-1">{l}</div>)}
        </div>

        {/* Action Menus */}
        <div className="flex-1 p-3 flex flex-col bg-gray-900 shadow-inner">
          {!forceSwitch && (
            <div className="flex gap-2 mb-3">
              <button 
                className={`flex-1 py-2 rounded font-bold shadow-sm transition-colors ${menuLevel !== 'pokemon' ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                onClick={() => setMenuLevel('root')}>
                Atacar
              </button>
              <button 
                className={`flex-1 py-2 rounded font-bold shadow-sm transition-colors ${menuLevel === 'pokemon' ? 'bg-green-600 text-white hover:bg-green-500' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
                onClick={() => setMenuLevel('pokemon')}>
                Pokémon
              </button>
            </div>
          )}

          <div className="flex-1 overflow-y-auto pr-1">
            {menuLevel !== 'pokemon' && !forceSwitch && (
              <div className="grid grid-cols-2 gap-2 h-full">
                {battleRequest?.active?.[0]?.moves?.map((move: any, idx: number) => {
                  const actionName = `move ${idx + 1}`;
                  const isSelected = selectedAction === actionName;
                  const isDisabled = move.disabled;
                  
                  return (
                    <button key={idx} 
                      disabled={isDisabled}
                      onClick={() => handleAction(actionName)}
                      className={`relative flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${isSelected ? 'border-yellow-400 bg-gray-700 shadow-lg scale-95' : isDisabled ? 'opacity-50 cursor-not-allowed border-gray-600 bg-gray-800' : 'border-gray-600 hover:border-gray-400 bg-gray-800 shadow hover:shadow-md'}`}>
                      <span className="font-bold text-lg text-white">{isSelected ? '...' : move.move}</span>
                      <span className="mt-1 flex items-center gap-1">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-white/80">{getTypeIcon(move.move)}</span>
                        {typeof move.pp === 'number' && (
                          <span className="text-[10px] text-gray-400">PP {move.pp}/{move.maxpp ?? move.pp}</span>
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
                    <button key={idx}
                      disabled={isCurrentActive || isFainted}
                      onClick={() => handleAction(actionName)}
                      className={`flex items-center gap-2 p-2 rounded-lg border-2 text-left transition-all ${isSelected ? 'border-yellow-400 bg-gray-700 shadow-lg scale-95' : isCurrentActive ? 'border-blue-500 bg-blue-900/40 cursor-default' : isFainted ? 'border-red-900/50 opacity-50 bg-red-900/10 cursor-not-allowed' : 'border-gray-600 hover:border-gray-400 bg-gray-800 shadow hover:shadow-md'}`}>
                      <img src={`https://play.pokemonshowdown.com/sprites/dex/${poke.details?.split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '')}.png`} onError={(e) => { (e.currentTarget as HTMLImageElement).hidden = true; }} className="w-10 h-10 object-contain" />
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

export default function CombatPage() {
  const navigate = useNavigate();
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();
  
  const [inputRoom, setInputRoom] = useState('');
  const [normalizeLevel, setNormalizeLevel] = useState(false);
  const [normalizeStats, setNormalizeStats] = useState(false);
  const [battleRequest, setBattleRequest] = useState<any>(null);
  const [battleState, setBattleState] = useState<{ p1: any, p2: any }>({ p1: null, p2: null });
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [actionLog, setActionLog] = useState<string>('');
  const pushLog = (line: string) => {
    setActionLog(prev => {
      const next = prev ? `${prev}\n${line}` : line;
      const lines = next.split('\n');
      return lines.slice(-50).join('\n');
    });
  };
  const logRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [actionLog]);
  const [logQueue, setLogQueue] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [spriteAnim, setSpriteAnim] = useState<{ p1: string, p2: string }>({ p1: '', p2: '' });
  const [menuLevel, setMenuLevel] = useState<'none'|'root'|'moves'|'pokemon'|'mecanicas'>('none');
  const engineRef = useRef<LocalBattleEngine | null>(null);

  const moveTypes = useRef<Record<string, string>>({});
  useEffect(() => {
    if (Object.keys(moveTypes.current).length === 0) {
      const map: Record<string, string> = {};
      for (const [id, enName] of Object.entries(EN_MOVES)) {
        const type = MOVES[Number(id)]?.type;
        if (type) map[enName.toLowerCase().replace(/[^a-z0-9]/g, '')] = type;
      }
      moveTypes.current = map;
    }
  }, []);

  const TYPE_COLORS_MAP: Record<string, string> = {
    fire: '#f08030', water: '#6890f0', grass: '#78c850', electric: '#f8d030',
    ice: '#98d8d8', fighting: '#c03028', poison: '#a040a0', ground: '#e0c068',
    flying: '#a890f0', psychic: '#f85888', bug: '#a8b820', rock: '#b8a038',
    ghost: '#705898', dragon: '#7038f8', dark: '#705848', steel: '#b8b8d0', fairy: '#ee99ac', normal: '#a8a878'
  };
  const TYPE_ICONS: Record<string, string> = {
    fire: '🔥', water: '💧', grass: '🌿', electric: '⚡', ice: '❄️', fighting: '👊', poison: '☠️', ground: '🌍',
    flying: '🌪️', psychic: '👁️', bug: '🐛', rock: '🪨', ghost: '👻', dragon: '🐉', dark: '🌙', steel: '⚙️', fairy: '✨', normal: '⭐'
  };
  const getTypeIcon = (moveNameRaw: string) => {
    if (!moveNameRaw) return null;
    const moveId = moveNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '');
    const type = moveTypes.current[moveId] || 'normal';
    return <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border-2 border-black mr-1 text-[11px]" style={{backgroundColor: TYPE_COLORS_MAP[type] || TYPE_COLORS_MAP.normal}}>{TYPE_ICONS[type] || TYPE_ICONS.normal}</span>;
  };

  const handleBattleLog = (chunk: string) => {
    const lines = chunk.split('\n').filter(l => l.trim());
    setLogQueue(prev => [...prev, ...lines]);
  };

  useEffect(() => {
    if (status === 'idle' || status === 'error') {
      if (engineRef.current) { engineRef.current.destroy(); engineRef.current = null; }
      setLogQueue([]);
      setBattleState({ p1: null, p2: null });
      setBattleRequest(null);
    }
  }, [status]);

  useEffect(() => {
    return () => { if (engineRef.current) { engineRef.current.destroy(); engineRef.current = null; } };
  }, []);

  // Queue animation processor
  useEffect(() => {
    if (logQueue.length === 0 || isAnimating) return;
    setIsAnimating(true);
    const line = logQueue[0];
    let delay = 30;

    if (line.startsWith('|request|')) {
      try {
        const reqJson = JSON.parse(line.substring(9));
        setBattleRequest(reqJson);
        setSelectedAction(null);
        setMenuLevel('none');
        // Poblar el estado de batalla del lado propio desde el request inicial
        if (reqJson?.side?.id && reqJson?.active?.[0]) {
          const mySide = reqJson.side.id as 'p1' | 'p2';
          const active = reqJson.active[0];
          const activePoke = (reqJson.side.pokemon || []).find((p: any) => p.active);
          const hpNum = activePoke?.condition?.split(' ')[0] ?? active?.hp ?? '0/0';
          const status = activePoke?.condition?.split(' ')[1] ?? '';
          setBattleState(prev => ({
            ...prev,
            [mySide]: {
              ...(prev[mySide] || {}),
              name: activePoke?.ident?.substring(4) || activePoke?.ident || 'Player',
              species: activePoke?.details?.split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '') || '',
              level: parseInt(activePoke?.details?.match(/L(\d+)/)?.[1] || '50'),
              hp: hpNum,
              status,
              rawDetails: activePoke?.details || '',
            },
          }));
        }
      } catch(e) { console.error("Error parsing request JSON:", e); }
    } else {
      const parts = line.split('|');
      const action = parts[1];

      if (action === 'move') {
        const attackerSide = (parts[2]?.substring(0, 2) || '') as 'p1'|'p2';
        const moveName = parts[3] || '';
        
        let category = 'physical';
        try {
          const moveData = Dex.moves.get(moveName);
          if (moveData && moveData.category) {
            category = moveData.category.toLowerCase(); // 'physical', 'special', or 'status'
          }
        } catch (e) {
          // fallback if Dex fails
        }
        
        pushLog(`${parts[2]?.substring(5)} usó ${moveName}!`);
        if (attackerSide === 'p1' || attackerSide === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [attackerSide]: category }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [attackerSide]: '' })), 600);
        }
        delay = 800;
      } else if (action === '-damage' || action === '-heal') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const hpRaw = parts[3] || '';
        const hp = hpRaw.split(' ')[0];
        const status = hpRaw.split(' ')[1];
        if (player === 'p1' || player === 'p2') {
          setSpriteAnim(prev => ({ ...prev, [player]: 'hit' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 400);
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp, ...(status !== undefined ? {status} : {}) } }));
        }
        if (action === '-heal') pushLog('Se recuperó HP.');
        delay = 1200;
      } else if (action === 'switch' || action === 'drag') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const name = (parts[2]?.substring(5) || '').trim();
        const rawDetails = parts[3] || '';
        const species = rawDetails.split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '');
        const hpRaw = parts[4] || '';
        const hp = hpRaw.split(' ')[0];
        const status = hpRaw.split(' ')[1] || '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { name, species, hp, status, rawDetails } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'enter' }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 600);
        }
        pushLog(`¡${name} entró al campo!`);
        delay = 900;
      } else if (action === 'faint') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp: '0 fnt' } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'faint' }));
        }
        pushLog(`${parts[2]?.substring(5)} se debilitó...`);
        delay = 1200;
      } else if (action === '-supereffective') {
        pushLog('¡Es súper efectivo!'); delay = 600;
      } else if (action === '-resisted') {
        pushLog('No es muy efectivo...'); delay = 600;
      } else if (action === '-crit') {
        pushLog('¡Golpe crítico!'); delay = 500;
      } else if (action === '-miss') {
        pushLog('¡El ataque falló!'); delay = 800;
      } else if (action === '-immune') {
        const pokeName = parts[2] ? parts[2].substring(5) : 'el objetivo';
        pushLog(`¡No afecta a ${pokeName}!`); delay = 1000;
      } else if (action === '-fail') {
        pushLog('¡Pero falló!'); delay = 800;
      } else if (action === '-block') {
        pushLog('¡El ataque fue bloqueado!'); delay = 800;
      } else if (action === '-prepare') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        const moveName = parts[3] || '';
        pushLog(`¡${pokeName} se está preparando para ${moveName}!`); delay = 1000;
      } else if (action === '-mustrecharge') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        pushLog(`¡${pokeName} debe recargar energía!`); delay = 1000;
      } else if (action === '-weather') {
        const weather = parts[2] || '';
        if (weather && weather !== 'none') {
          pushLog(`El clima cambió a ${weather}`); delay = 1000;
        } else if (weather === 'none') {
          pushLog('El clima se despejó'); delay = 1000;
        }
      } else if (action === '-fieldstart') {
        const field = parts[2] || '';
        pushLog(`Se activó ${field}`); delay = 1000;
      } else if (action === '-fieldend') {
        const field = parts[2] || '';
        pushLog(`${field} terminó`); delay = 1000;
      } else if (action === '-sidestart') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        pushLog(`${effect} afecta al equipo ${side}`); delay = 1000;
      } else if (action === '-sideend') {
        const side = parts[2] || '';
        const effect = parts[3] || '';
        pushLog(`${effect} desapareció del equipo ${side}`); delay = 1000;
      } else if (action === '-boost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        pushLog(`¡Estadísticas de ${pokeName} subieron!`); delay = 800;
      } else if (action === '-unboost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        pushLog(`¡Estadísticas de ${pokeName} bajaron!`); delay = 800;
      } else if (action === '-status') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        const status = parts[3] || '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), status } }));
        }
        pushLog(`¡${pokeName} sufre un problema de estado!`); delay = 800;
      } else if (action === '-curestatus') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), status: '' } }));
        }
        pushLog(`¡${pokeName} se ha curado!`); delay = 800;
      } else if (action === 'turn') {
        pushLog(`--- Turno ${parts[2]} ---`); delay = 400;
      } else if (action === 'start') {
        pushLog('¡Comienza la batalla!'); delay = 600;
      }
    }

    setTimeout(() => { setLogQueue(prev => prev.slice(1)); setIsAnimating(false); }, delay);
  }, [logQueue, isAnimating]);

  const getMyPackedTeam = () => {
    try {
      const stored = localStorage.getItem('megalocker-team-save');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.team) return toPackedShowdownFormat(parsed.team, { normalizeLevel, normalizeStats });
      }
    } catch(e) { console.error(e); }
    return '';
  };

  useEffect(() => {
    if (status === 'connected' && !isHost) {
      const myTeam = getMyPackedTeam();
      sendMessage({ type: 'TEAM_DATA', payload: myTeam });
    }
  }, [status, isHost, sendMessage]);

  useEffect(() => {
    setOnMessage((msg) => {
      if (msg.type === 'BATTLE_LOG') {
        handleBattleLog(String(msg.payload ?? ''));
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        engineRef.current.sendP2Choice(String(msg.payload ?? ''));
      } else if (msg.type === 'TEAM_DATA' && isHost && !engineRef.current) {
        const clientTeam = String(msg.payload ?? '');
        const hostTeam = getMyPackedTeam();
        if (!hostTeam || !clientTeam) {
          console.error('Cannot start battle: empty team.', { hostTeam: !!hostTeam, clientTeam: !!clientTeam });
          sendMessage({ type: 'ERROR', payload: !clientTeam ? 'Tu oponente no tiene equipo armado.' : 'El host no tiene equipo armado.' });
          return;
        }
        engineRef.current = new LocalBattleEngine();
        engineRef.current.setCallbacks(
          (chunk) => { handleBattleLog(chunk); },
          (chunk) => { sendMessage({ type: 'BATTLE_LOG', payload: chunk }); }
        );
        engineRef.current.startBattle("Host", "Client", hostTeam, clientTeam);
      } else if (msg.type === 'ERROR') {
        const errorMsg = String(msg.payload || 'Error en la conexión de combate');
        pushLog(errorMsg);
        toast.error(errorMsg, { duration: 4000 });
        disconnect();
      }
    });
  }, [setOnMessage, isHost, sendMessage]);

  const handleSend = (cmd: string) => {
    if (!cmd.trim()) return;
    if (isHost && engineRef.current) engineRef.current.sendP1Choice(cmd);
    else sendMessage({ type: 'CHOICE', payload: cmd });
  };

  const getSpriteAnimClass = (side: string, isBack: boolean) => {
    const anim = spriteAnim[side as 'p1' | 'p2'];
    // In our rendering, isBack=false is the Player (bottom-left), isBack=true is the Opponent (top-right)
    const suffix = isBack ? 'p2' : 'p1';
    if (anim === 'physical') return `anim-physical-${suffix}`;
    if (anim === 'special') return `anim-special-${suffix}`;
    if (anim === 'status') return `anim-status-${suffix}`;
    if (anim === 'hit') return `anim-hit-${suffix}`;
    if (anim === 'faint') return `anim-faint-${suffix}`;
    if (anim === 'enter') return `anim-enter-${suffix}`;
    return '';
  };

  const handleAction = (action: string) => {
    if (selectedAction === action) { handleSend('cancel'); setSelectedAction(null); setMenuLevel('none'); return; }
    if (selectedAction) handleSend('cancel');
    setSelectedAction(action);
    handleSend(action);
  };

  const HpBar = ({ hp, name, rawDetails, isOpponent }: { hp: string, name: string, rawDetails: string, isOpponent: boolean }) => {
    const safeHp = hp || '';
    const hpMatch = safeHp.match(/^(\d+)\/(\d+)/);
    const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (safeHp.includes('fnt') ? 0 : 100);
    const hpColor = hpPct > 50 ? 'bg-[#55ff55]' : hpPct > 20 ? 'bg-yellow-400' : 'bg-red-500';
    const hpText = hpMatch ? `${hpMatch[1]}/${hpMatch[2]}` : safeHp.includes('fnt') ? '0/0' : '???';
    const matchLvl = rawDetails?.match(/L(\d+)/);
    const level = matchLvl ? matchLvl[1] : '50';

    return (
      <div className={`relative ${isOpponent ? 'w-56 sm:w-64' : 'w-64 sm:w-72'} transform -skew-x-12 z-20`}>
        <div className="absolute inset-0 bg-red-600 shadow-[4px_4px_0_0_rgba(0,0,0,1)] z-0" 
             style={{ clipPath: 'polygon(0 15%, 100% 0, 95% 85%, 5% 100%)' }} />
        <div className="relative z-10 p-2 sm:p-3">
          <div className="flex justify-between items-baseline mb-1 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
            <span className="text-white font-black italic uppercase text-lg sm:text-xl tracking-wider leading-none truncate pr-2">{name}</span>
            <span className="text-yellow-400 font-black italic text-sm sm:text-base leading-none">L{level}</span>
          </div>
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="text-[#55ff55] font-black italic text-sm sm:text-base drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">HP</span>
            <div className="flex-1 h-3 sm:h-4 bg-gray-900 border-2 border-black rounded-r-md overflow-hidden relative">
              <div className={`${hpColor} h-full transition-all duration-1000 ease-out`} style={{ width: `${hpPct}%` }} />
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/30" />
            </div>
          </div>
          <div className="text-right mt-1">
            <span className="text-white font-black italic text-xl sm:text-2xl drop-shadow-[2px_2px_0_rgba(0,0,0,1)] tracking-widest">{hpText}</span>
          </div>
        </div>
      </div>
    );
  };

  const isBusy = isAnimating || logQueue.length > 0;
  const isWait = battleRequest?.wait;
  const forceSwitch = battleRequest?.forceSwitch;

  useEffect(() => {
    if (forceSwitch && menuLevel !== 'pokemon') {
      setMenuLevel('pokemon');
      if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [forceSwitch, menuLevel]);

  return (
    <div className="h-[100svh] flex flex-col bg-gray-900 text-white font-sans overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-4 border-b border-white/10 bg-black z-50 shadow-lg">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold italic tracking-wider">COMBATE P2P</h1>
        </div>
        {(status === 'connected' || status === 'hosting') && (
          <div className="flex gap-4 items-center">
            <span className="text-xs text-gray-400 font-mono">Sala: {roomId} ({isHost ? 'Host' : 'Client'})</span>
            <Button variant="destructive" size="sm" onClick={disconnect}>Salir</Button>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col w-full relative">
        {/* LOBBY - Create/Join Room */}
        {(status === 'idle' || status === 'error') ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6 bg-black/40 p-8 rounded-2xl border border-white/10 shadow-2xl">
              <div className="text-center">
                <h2 className="text-3xl font-black italic uppercase text-red-500 mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">SALA DE COMBATE</h2>
                <p className="text-white/70">Conéctate vía WebRTC para luchar.</p>
              </div>
              {!getMyPackedTeam() && (
                <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-3 text-center">
                  <p className="text-yellow-400 font-bold text-sm">⚠️ No tenés equipo armado</p>
                  <p className="text-yellow-400/70 text-xs mt-1">Andá a la pestaña "Equipo" y armá tu equipo antes de combatir.</p>
                </div>
              )}
              <Input 
                placeholder="ID de la Sala (ej: mi-sala-123)"
                value={inputRoom}
                onChange={(e) => setInputRoom(e.target.value)}
                className="text-center text-lg h-14 bg-black/60 border-red-500/30 text-white placeholder:text-white/30 font-mono tracking-widest uppercase"
              />
              <div className="flex flex-col gap-3">
                <Button className="w-full h-14 text-lg font-black italic uppercase bg-red-600 hover:bg-red-500 text-white border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none disabled:opacity-40 disabled:cursor-not-allowed" 
                  onClick={() => hostGame(inputRoom || 'SALA-' + Math.floor(Math.random()*10000))}
                  disabled={!getMyPackedTeam()}>
                  Crear Sala
                </Button>
                <Button className="w-full h-14 text-lg font-black italic uppercase bg-white text-black border-2 border-black shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-transform active:translate-y-1 active:shadow-none hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed" 
                  onClick={() => joinGame(inputRoom)} disabled={!inputRoom || !getMyPackedTeam()}>
                  Unirse
                </Button>
              </div>
              {error && <p className="text-red-500 text-sm text-center bg-red-500/10 p-3 rounded font-bold border border-red-500/20">{error}</p>}
            </div>
          </div>

        /* HOSTING - Waiting for opponent */
        ) : status === 'hosting' ? (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6 bg-black/40 p-8 rounded-2xl border border-white/10 shadow-2xl text-center">
              <div className="w-16 h-16 mx-auto border-4 border-red-500 border-t-transparent rounded-full animate-spin" />
              <h2 className="text-2xl font-black italic uppercase text-red-500 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">Esperando rival...</h2>
              <p className="text-white/70 text-sm">Compartí este código con tu oponente:</p>
              <div className="bg-black/60 border-2 border-red-500/50 rounded-xl p-4">
                <span className="text-3xl font-mono font-black text-white tracking-[0.3em]">{roomId}</span>
              </div>
              <p className="text-white/40 text-xs">Tu rival debe poner este código y tocar "Unirse"</p>
              <Button variant="destructive" className="w-full h-12 font-bold" onClick={disconnect}>
                Cancelar
              </Button>
            </div>
          </div>

        ) : status === 'connecting' ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-red-500 font-black italic uppercase text-2xl animate-pulse">Conectando...</div>
          </div>

        /* TEAM PREVIEW */
        ) : battleRequest?.teamPreview ? (
          <div className="flex-1 flex flex-col p-4 bg-gradient-to-br from-red-900 to-black relative">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-black italic uppercase text-red-500 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">¡Elige tu líder!</h2>
              <p className="text-sm text-white/70">Selecciona el Pokémon con el que vas a empezar.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto w-full flex-1 content-start">
              {battleRequest.side?.pokemon?.map((poke: any, idx: number) => {
                const species = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '');
                const actionName = `team ${idx + 1}`;
                const isSelected = selectedAction === actionName;
                return (
                  <button key={idx}
                    className={`relative flex flex-col items-center justify-center p-4 rounded-xl border-4 transition-all transform -skew-x-6 ${isSelected ? 'bg-red-600 border-black shadow-[6px_6px_0_0_rgba(0,0,0,1)] scale-105' : 'bg-black border-red-600 shadow-[4px_4px_0_0_rgba(220,38,38,0.5)] hover:bg-gray-900 hover:scale-105'}`}
                    onClick={() => handleAction(actionName)}>
                    <div className="h-20 w-20 flex items-center justify-center mb-2 drop-shadow-[2px_2px_2px_rgba(0,0,0,0.8)]">
                      <img src={`https://play.pokemonshowdown.com/sprites/ani/${species}.gif`} onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${species}.png`; }} alt={species} className="max-h-full max-w-full" />
                    </div>
                    <span className="text-sm font-black italic uppercase tracking-wider">{poke.ident?.substring(4) || '???'}</span>
                  </button>
                );
              })}
            </div>
          </div>

                /* BATTLE ARENA */
        ) : (battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch) ? (
          <ArenaErrorBoundary>
            <BattleArenaView 
              actionLog={actionLog}
              logRef={logRef}
              battleRequest={battleRequest}
              battleState={battleState}
              isWait={isWait}
              isBusy={isBusy}
              selectedAction={selectedAction}
              menuLevel={menuLevel}
              forceSwitch={forceSwitch}
              setMenuLevel={setMenuLevel}
              handleAction={handleAction}
              getSpriteAnimClass={getSpriteAnimClass}
              getTypeIcon={getTypeIcon}
            />
          </ArenaErrorBoundary>
        ) : (          <div className="flex-1 flex items-center justify-center bg-gray-900">
            <span className="text-white/50 italic animate-pulse">Iniciando el encuentro...</span>
          </div>
        )}
      </div>
    </div>
  );
}
