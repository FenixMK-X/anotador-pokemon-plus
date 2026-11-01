import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Swords, Zap, Upload, Crown, Users, RefreshCw } from 'lucide-react';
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
        <div style={{ position: 'absolute', inset: 0, zIndex: 9999, backgroundColor: 'black', color: 'red', padding: '2rem', overflow: 'auto', fontFamily: 'monospace' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>CRASH EN BATTLE ARENA</h2>
          <p style={{ marginBottom: '1rem' }}>{(this.state as any).error?.toString()}</p>
        </div>
      );
    }
    return (this.props as any).children;
  }
}

import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { EN_MOVES } from '@/data/englishNames';
import { MOVES } from '@/data/moves';
import { pokedex } from '@/data/pokedex';
import { useCombatP2P } from '@/hooks/useCombatP2P';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';
import { parseSaveFile, ParsedMon } from '@/lib/saveParser';
import { toast } from 'sonner';
import { ClassicArenaView } from '@/components/combat/classic/ClassicArenaView';
import { P5ArenaView } from '@/components/combat/persona5/P5ArenaView';
import { GenerationalArenaView } from '@/components/combat/themes/arenas/GenerationalArenaView';
import { CombatTeamPreviewView } from '@/components/combat/CombatTeamPreviewView';
import { CombatThemeModal, type CombatThemeConfig } from '@/components/combat/CombatThemeModal';
import { BattleEndModal } from '@/components/combat/BattleEndModal';
import { TeamMechanicsModal } from '@/components/combat/TeamMechanicsModal';
import { CombatMechanicType } from '@/components/combat/persona5/P5RadialMenu';
import { normalizeShowdownSpriteSpecies, isMoveCompatibleWithZCrystal, loadTeamMechanicsConfig } from '@/lib/showdown/mechanicsHelper';

const DEFAULT_THEME_CONFIG: CombatThemeConfig = {
  arenaTheme: 'persona5',
  playerATheme: 'persona5',
  playerBTheme: 'persona5',
};

export default function CombatPage() {
  const navigate = useNavigate();
  const { status, error, roomId, isHost, hostGame, joinGame, sendMessage, setOnMessage, disconnect } = useCombatP2P();

  const [inputRoom, setInputRoom] = useState('');
  const [battleRequest, setBattleRequest] = useState<any>(null);
  const [battleState, setBattleState] = useState<{ p1: any; p2: any }>({ p1: null, p2: null });
  const [selectedAction, setSelectedAction] = useState<string | null>(null);
  const [actionLog, setActionLog] = useState<string>('');
  const [isLocalPractice, setIsLocalPractice] = useState(false);

  // Mechanics tracking (1 per battle per trainer, 1 per active mon)
  const [armedMechanic, setArmedMechanic] = useState<CombatMechanicType | null>(null);
  const [usedMechanics, setUsedMechanics] = useState<{
    p1: Record<CombatMechanicType, boolean>;
    p2: Record<CombatMechanicType, boolean>;
  }>({
    p1: { mega: false, terastallize: false, zmove: false, dynamax: false },
    p2: { mega: false, terastallize: false, zmove: false, dynamax: false },
  });
  const [activeMonMechanic, setActiveMonMechanic] = useState<{ p1: string | null; p2: string | null }>({
    p1: null,
    p2: null,
  });

  // End of Battle State
  const [battleResult, setBattleResult] = useState<{ open: boolean; winner: string | null; isWinner: boolean }>({
    open: false,
    winner: null,
    isWinner: false,
  });

  const [themeConfig, setThemeConfig] = useState<CombatThemeConfig>(() => {
    try {
      const saved = localStorage.getItem('megalocker-combat-theme');
      return saved ? JSON.parse(saved) : DEFAULT_THEME_CONFIG;
    } catch {
      return DEFAULT_THEME_CONFIG;
    }
  });
  const [themeModalOpen, setThemeModalOpen] = useState(false);
  const [teamMechanicsModalOpen, setTeamMechanicsModalOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const getRawTeam = (): ParsedMon[] => {
    try {
      const stored = localStorage.getItem('megalocker-team-save');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.team && parsed.team.length > 0) return parsed.team;
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  };

  const [teamData, setTeamData] = useState<ParsedMon[]>(() => getRawTeam());

  const handleSaveFileUpload = async (file: File) => {
    try {
      const buffer = await file.arrayBuffer();
      const parsed = parseSaveFile(buffer);
      if (!parsed || !parsed.team || parsed.team.length === 0) {
        toast.error('No se pudo leer el equipo de ese archivo de guardado', {
          description: 'Formatos soportados: .sav / .dsv (Gen 3-5) y .main (Gen 6-8).',
        });
        return;
      }
      localStorage.setItem('megalocker-team-save', JSON.stringify(parsed));
      setTeamData(parsed.team);
      toast.success(`¡Equipo cargado con éxito (${parsed.formatLabel})!`, { icon: '⚔️' });
    } catch (e) {
      toast.error('Error al leer el archivo de guardado');
    }
  };

  const handleLoadDefaultTeam = () => {
    const defaultTeam: ParsedMon[] = [
      { species: 448, nickname: 'Lucario', level: 50, ability: 'Fuerza Mental', moves: [237, 370, 430, 98], nature: 'Alegre', evs: { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }, gender: 'M' },
      { species: 6, nickname: 'Charizard', level: 50, ability: 'Mar Llamas', moves: [126, 337, 89, 349], nature: 'Firme', evs: { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }, gender: 'M' },
      { species: 713, nickname: 'Avalugg', level: 50, ability: 'Cuerpo Puro', moves: [157, 423, 362, 105], nature: 'Cauta', evs: { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }, gender: 'M' },
      { species: 94, nickname: 'Gengar', level: 50, ability: 'Cuerpo Maldito', moves: [247, 188, 585, 109], nature: 'Miedosa', evs: { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }, gender: 'M' },
      { species: 248, nickname: 'Tyranitar', level: 50, ability: 'Chorro Arena', moves: [444, 242, 89, 334], nature: 'Firme', evs: { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }, gender: 'M' },
      { species: 9, nickname: 'Blastoise', level: 50, ability: 'Torrente', moves: [430, 57, 399, 240], nature: 'Modesta', evs: { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 }, ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }, gender: 'M' }
    ];
    localStorage.setItem('megalocker-team-save', JSON.stringify({ team: defaultTeam, formatLabel: 'Equipo Predeterminado' }));
    setTeamData(defaultTeam);
    toast.success('¡Equipo competitivo predeterminado cargado!');
  };

  const handleUpdateThemeConfig = (newConfig: CombatThemeConfig) => {
    setThemeConfig(newConfig);
    try {
      localStorage.setItem('megalocker-combat-theme', JSON.stringify(newConfig));
    } catch (e) {
      console.error(e);
    }
  };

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
  const [spriteAnim, setSpriteAnim] = useState<{ p1: string; p2: string }>({ p1: '', p2: '' });
  const [menuLevel, setMenuLevel] = useState<'none' | 'root' | 'moves' | 'pokemon' | 'mecanicas'>('none');
  const engineRef = useRef<LocalBattleEngine | null>(null);

  const moveTypes = useRef<Record<string, string>>({});
  useEffect(() => {
    if (Object.keys(moveTypes.current).length === 0) {
      const map: Record<string, string> = {};
      for (const [id, enName] of Object.entries(EN_MOVES)) {
        const moveData = MOVES[Number(id)];
        if (moveData) {
          map[enName.toLowerCase().replace(/[^a-z0-9]/g, '')] = moveData.type;
        }
      }
      moveTypes.current = map;
    }
  }, []);

  const getTypeIcon = (moveNameRaw: string) => {
    const key = moveNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '');
    const type = moveTypes.current[key] || 'Normal';
    const typeColors: Record<string, string> = {
      Normal: 'bg-gray-400 text-black',
      Fuego: 'bg-red-500 text-white',
      Agua: 'bg-blue-500 text-white',
      Planta: 'bg-green-500 text-white',
      Eléctrico: 'bg-yellow-400 text-black',
      Hielo: 'bg-blue-300 text-black',
      Lucha: 'bg-red-700 text-white',
      Veneno: 'bg-purple-500 text-white',
      Tierra: 'bg-amber-600 text-white',
      Volador: 'bg-indigo-300 text-black',
      Psíquico: 'bg-pink-500 text-white',
      Bicho: 'bg-lime-500 text-black',
      Roca: 'bg-yellow-700 text-white',
      Fantasma: 'bg-purple-800 text-white',
      Dragón: 'bg-indigo-700 text-white',
      Siniestro: 'bg-neutral-800 text-white',
      Acero: 'bg-slate-400 text-black',
      Hada: 'bg-pink-300 text-black',
    };
    return (
      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${typeColors[type] || 'bg-gray-500 text-white'}`}>
        {type}
      </span>
    );
  };

  const handleBattleLog = (chunk: string) => {
    const lines = chunk.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed) continue;
      if (trimmed.startsWith('|request|')) {
        try {
          const req = JSON.parse(trimmed.substring(9));
          setBattleRequest(req);
          setSelectedAction(null);
          setArmedMechanic(null);
        } catch (e) {
          console.error('Error parseando request:', e);
        }
      } else if (trimmed.startsWith('|error|')) {
        toast.error(trimmed.substring(7));
        setSelectedAction(null);
      } else {
        setLogQueue(prev => [...prev, trimmed]);
      }
    }
  };

  // Queue animations
  useEffect(() => {
    if (logQueue.length === 0 || isAnimating) return;
    const currentLine = logQueue[0];
    const parts = currentLine.split('|');
    const action = parts[1];
    let delay = 10;

    if (action) {
      setIsAnimating(true);
      if (action === 'move') {
        const attackerSide = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const moveName = parts[3] || '';
        const rawKey = moveName.toLowerCase().replace(/[^a-z0-9]/g, '');
        const dexMove = Dex.moves.get(rawKey);
        const category = dexMove?.category === 'Physical' ? 'physical' : dexMove?.category === 'Special' ? 'special' : 'status';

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
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp, ...(status !== undefined ? { status } : {}) } }));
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
          setActiveMonMechanic(prev => ({ ...prev, [player]: null }));
          setTimeout(() => setSpriteAnim(prev => ({ ...prev, [player]: '' })), 600);
        }
        pushLog(`¡${name} entró al campo!`);
        delay = 900;
      } else if (action === 'faint') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({ ...prev, [player]: { ...(prev[player] || {}), hp: '0 fnt' } }));
          setSpriteAnim(prev => ({ ...prev, [player]: 'faint' }));
          setActiveMonMechanic(prev => ({ ...prev, [player]: null }));
        }
        pushLog(`${parts[2]?.substring(5)} se debilitó...`);
        delay = 1200;
      } else if (action === 'detailschange' || action === '-detailschange' || action === '-formechange') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const rawDetails = parts[3] || '';
        const species = normalizeShowdownSpriteSpecies(rawDetails);
        if (player === 'p1' || player === 'p2') {
          setBattleState(prev => ({
            ...prev,
            [player]: { ...(prev[player] || {}), species, rawDetails }
          }));
        }
        delay = 800;
      } else if (action === '-mega') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const pokeName = parts[2]?.substring(5) || 'Pokémon';
        const rawSpecies = parts[3] || '';
        const itemOrStone = (parts[4] || '').toLowerCase();
        let megaSpecies = '';
        if (itemOrStone.includes(' x')) {
          megaSpecies = `${rawSpecies.toLowerCase().replace(/[^a-z0-9-]/g, '')}-megax`;
        } else if (itemOrStone.includes(' y')) {
          megaSpecies = `${rawSpecies.toLowerCase().replace(/[^a-z0-9-]/g, '')}-megay`;
        } else if (rawSpecies) {
          megaSpecies = `${rawSpecies.toLowerCase().replace(/[^a-z0-9-]/g, '')}-mega`;
        }
        if (player === 'p1' || player === 'p2') {
          setUsedMechanics(prev => ({ ...prev, [player]: { ...prev[player], mega: true } }));
          setActiveMonMechanic(prev => ({ ...prev, [player]: 'mega' }));
          if (megaSpecies) {
            setBattleState(prev => ({
              ...prev,
              [player]: { ...(prev[player] || {}), species: megaSpecies }
            }));
          }
        }
        pushLog(`¡${pokeName} ha mega-evolucionado!`);
        delay = 1000;
      } else if (action === '-terastallize') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const pokeName = parts[2]?.substring(5) || 'Pokémon';
        const type = parts[3] || 'Desconocido';
        if (player === 'p1' || player === 'p2') {
          setUsedMechanics(prev => ({ ...prev, [player]: { ...prev[player], terastallize: true } }));
          setActiveMonMechanic(prev => ({ ...prev, [player]: 'terastallize' }));
          setBattleState(prev => ({
            ...prev,
            [player]: { ...(prev[player] || {}), teraType: type }
          }));
        }
        pushLog(`¡${pokeName} se ha teracristalizado al tipo ${type}!`);
        delay = 1000;
      } else if (action === '-zpower' || action === '-zbroken') {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        if (player === 'p1' || player === 'p2') {
          setUsedMechanics(prev => ({ ...prev, [player]: { ...prev[player], zmove: true } }));
        }
        pushLog(`¡${parts[2]?.substring(5)} libera su poder Z!`);
        delay = 800;
      } else if (action === '-start' && (parts[3]?.includes('Dynamax') || parts[3] === 'Dynamax')) {
        const player = (parts[2]?.substring(0, 2) || '') as 'p1' | 'p2';
        const pokeName = parts[2]?.substring(5) || 'Pokémon';
        const isGmax = parts[3]?.includes('Gmax') || parts[4]?.includes('Gmax');
        if (player === 'p1' || player === 'p2') {
          setUsedMechanics(prev => ({ ...prev, [player]: { ...prev[player], dynamax: true } }));
          setActiveMonMechanic(prev => ({ ...prev, [player]: 'dynamax' }));
          if (isGmax) {
            setBattleState(prev => {
              const currentSpecies = prev[player]?.species || '';
              const gmaxSpecies = `${currentSpecies.replace(/-gmax$/, '')}-gmax`;
              return {
                ...prev,
                [player]: { ...(prev[player] || {}), species: gmaxSpecies }
              };
            });
          }
        }
        pushLog(`¡${pokeName} se ha dinamaxizado!`);
        delay = 1000;
      } else if (action === 'win') {
        const winnerName = parts[2] || 'Entrenador';
        const mySideId = battleRequest?.side?.id || 'p1';
        const isMe = mySideId === 'p1' ? winnerName === 'Host' || winnerName === 'Jugador 1' : winnerName === 'Client' || winnerName === 'Jugador 2';
        setBattleResult({ open: true, winner: winnerName, isWinner: isMe });
        pushLog(`¡${winnerName} ha ganado la batalla!`);
        delay = 1000;
      } else if (action === 'tie') {
        setBattleResult({ open: true, winner: 'Empate', isWinner: false });
        pushLog('¡La batalla terminó en empate!');
        delay = 1000;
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
  }, [logQueue, isAnimating, battleRequest]);

  const [phase, setPhase] = useState<'lobby' | 'waiting' | 'team_preview' | 'battle'>('lobby');
  const [isMyReady, setIsMyReady] = useState(false);
  const [isOpponentReady, setIsOpponentReady] = useState(false);
  const [opponentPreviewTeam, setOpponentPreviewTeam] = useState<Array<{ species: string; name?: string }>>([]);
  const clientPackedTeamRef = useRef<string | null>(null);
  const hostPackedTeamRef = useRef<string | null>(null);

  const getMyPackedTeam = () => {
    try {
      if (teamData && teamData.length > 0) {
        return toPackedShowdownFormat(teamData);
      }
      const stored = localStorage.getItem('megalocker-team-save');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.team && parsed.team.length > 0) {
          return toPackedShowdownFormat(parsed.team);
        }
      }
    } catch (e) { console.error(e); }
    return '';
  };

  useEffect(() => {
    if (status === 'connected') {
      setPhase('team_preview');
      setIsMyReady(false);
      setIsOpponentReady(false);
      const previewList = teamData.map(m => {
        const dex = pokedex.find(p => p.id === m.species);
        return { species: dex?.name || 'Pikachu', name: m.nickname || dex?.name };
      });
      sendMessage({ type: 'PREVIEW_TEAM', payload: previewList });
    } else if (status === 'hosting' || status === 'connecting') {
      setPhase('waiting');
    } else if (status === 'idle' || status === 'error') {
      if (!isLocalPractice) {
        setPhase('lobby');
        setIsMyReady(false);
        setIsOpponentReady(false);
      }
    }
  }, [status, isLocalPractice, teamData, sendMessage]);

  const startShowdownBattle = (hostTeam: string, clientTeam: string) => {
    if (!hostTeam || !clientTeam) {
      sendMessage({ type: 'ERROR', payload: !clientTeam ? 'Tu oponente no tiene equipo armado.' : 'El host no tiene equipo armado.' });
      return;
    }
    engineRef.current = new LocalBattleEngine();
    engineRef.current.setCallbacks(
      (chunk) => { handleBattleLog(chunk); },
      (chunk) => { sendMessage({ type: 'BATTLE_LOG', payload: chunk }); }
    );
    engineRef.current.startBattle("Host", "Client", hostTeam, clientTeam);
    setPhase('battle');
  };

  useEffect(() => {
    setOnMessage((msg) => {
      if (msg.type === 'BATTLE_LOG') {
        handleBattleLog(String(msg.payload ?? ''));
        setPhase('battle');
      } else if (msg.type === 'CHOICE' && isHost && engineRef.current) {
        engineRef.current.sendP2Choice(String(msg.payload ?? ''));
      } else if (msg.type === 'PREVIEW_TEAM') {
        if (Array.isArray(msg.payload)) {
          setOpponentPreviewTeam(msg.payload);
        }
      } else if (msg.type === 'READY_TEAM') {
        setIsOpponentReady(true);
        const clientTeam = String(msg.payload ?? '');
        clientPackedTeamRef.current = clientTeam;
        if (isHost && hostPackedTeamRef.current) {
          startShowdownBattle(hostPackedTeamRef.current, clientTeam);
        }
      } else if (msg.type === 'ERROR') {
        const errorMsg = String(msg.payload || 'Error en la conexión de combate');
        pushLog(errorMsg);
        toast.error(errorMsg, { duration: 4000 });
        disconnect();
        setPhase('lobby');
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
    const suffix = isBack ? 'p2' : 'p1';
    if (anim === 'physical') return `anim-physical-${suffix}`;
    if (anim === 'special') return `anim-special-${suffix}`;
    if (anim === 'status') return `anim-status-${suffix}`;
    if (anim === 'hit') return `anim-hit-${suffix}`;
    if (anim === 'faint') return `anim-faint-${suffix}`;
    if (anim === 'enter') return `anim-enter-${suffix}`;
    return '';
  };

  const handleToggleArmedMechanic = (mechanic: CombatMechanicType) => {
    setArmedMechanic(prev => (prev === mechanic ? null : mechanic));
  };

  const handleAction = (action: string) => {
    if (selectedAction === action) {
      handleSend('cancel');
      setSelectedAction(null);
      setMenuLevel('none');
      return;
    }
    if (selectedAction) handleSend('cancel');

    // If move action and armed mechanic, send composed command
    if (action.startsWith('move ') && armedMechanic) {
      const finalAction = `${action} ${armedMechanic}`;
      setSelectedAction(action);
      setArmedMechanic(null);
      handleSend(finalAction);
    } else {
      setSelectedAction(action);
      handleSend(action);
    }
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

  const myId = battleRequest?.side?.id || 'p1';
  const myUsedMechanics = usedMechanics[myId as 'p1' | 'p2'] || { mega: false, terastallize: false, zmove: false, dynamax: false };
  const currentMonHasMechanic = !!activeMonMechanic[myId as 'p1' | 'p2'];

  const handleOpenPracticePreview = () => {
    if (teamData.length === 0) {
      toast.error('Necesitás tener un equipo armado en el anotador para combatir.');
      return;
    }
    setIsLocalPractice(true);
    setOpponentPreviewTeam([
      { species: 'charizard', name: 'Charizard' },
      { species: 'blastoise', name: 'Blastoise' },
      { species: 'venusaur', name: 'Venusaur' }
    ]);
    setIsMyReady(false);
    setIsOpponentReady(true);
    setPhase('team_preview');
  };

  const startPracticeBattleWithTeam = (finalTeam: ParsedMon[], config: any) => {
    const hostTeam = toPackedShowdownFormat(finalTeam, { mechanicsConfig: config });
    const botTeam = 'Charizard||charizarditey|blaze|flamethrower,solarbeam,airslash,roost|modest|85,85,85,85,85,85||||50|,,,Fire]Blastoise||blastoisinite|torrent|hydropump,icebeam,aurasphere,darkpulse|modest|85,85,85,85,85,85||||50|,,,Water]Venusaur||venusaurite|overgrow|gigadrain,sludgebomb,leechseed,sleeppowder|calm|85,85,85,85,85,85||||50|,,,Grass';

    const engine = new LocalBattleEngine();
    engineRef.current = engine;

    engine.setCallbacks(
      (chunk) => {
        handleBattleLog(chunk);
        setPhase('battle');
      },
      (chunk) => {
        if (chunk.includes('|request|')) {
          setTimeout(() => {
            try {
              const req = JSON.parse(chunk.substring(chunk.indexOf('|request|') + 9).split('\n')[0]);
              if (req.forceSwitch) {
                const pokemonList = req.side?.pokemon || [];
                const nextIdx = pokemonList.findIndex((p: any) => !p.condition?.includes('fnt') && !p.active);
                if (nextIdx !== -1) {
                  engine.sendP2Choice(`switch ${nextIdx + 1}`);
                }
              } else if (!req.wait) {
                engine.sendP2Choice('move 1');
              }
            } catch (e) {
              engine.sendP2Choice('move 1');
            }
          }, 600);
        }
      }
    );

    engine.startBattle("Jugador 1", "Bot IA", hostTeam, botTeam);
    setPhase('battle');
  };

  const lastPracticeTeamRef = useRef<{ team: ParsedMon[]; config: any } | null>(null);

  const handleRestartPracticeBattle = () => {
    if (!lastPracticeTeamRef.current) return;
    if (engineRef.current) {
      engineRef.current.destroy();
      engineRef.current = null;
    }
    setActionLog('');
    setLogQueue([]);
    setSelectedAction(null);
    setArmedMechanic(null);
    setBattleRequest(null);
    setUsedMechanics({
      p1: { mega: false, terastallize: false, zmove: false, dynamax: false },
      p2: { mega: false, terastallize: false, zmove: false, dynamax: false },
    });
    setActiveMonMechanic({ p1: null, p2: null });
    startPracticeBattleWithTeam(lastPracticeTeamRef.current.team, lastPracticeTeamRef.current.config);
    toast.success('¡Combate reiniciado con bot rival!');
  };

  const handleForfeitBattle = () => {
    if (isLocalPractice) {
      if (engineRef.current) {
        engineRef.current.destroy();
        engineRef.current = null;
      }
      setIsLocalPractice(false);
      setBattleRequest(null);
      setActionLog('');
      setLogQueue([]);
      setSelectedAction(null);
      setPhase('lobby');
      toast.info('Te has rendido. Fin del combate.');
    } else {
      sendMessage({ type: 'BATTLE_ACTION', payload: 'forfeit' });
      disconnect();
      setBattleRequest(null);
      setPhase('lobby');
      toast.info('Te has rendido de la partida.');
    }
  };

  const handleConfirmReady = (finalTeam: ParsedMon[], config: any) => {
    setTeamData(finalTeam);
    setIsMyReady(true);

    if (isLocalPractice) {
      lastPracticeTeamRef.current = { team: finalTeam, config };
      startPracticeBattleWithTeam(finalTeam, config);
    } else {
      const myPacked = toPackedShowdownFormat(finalTeam, { mechanicsConfig: config });
      sendMessage({ type: 'READY_TEAM', payload: myPacked });

      if (isHost) {
        hostPackedTeamRef.current = myPacked;
        if (clientPackedTeamRef.current) {
          startShowdownBattle(myPacked, clientPackedTeamRef.current);
        }
      }
    }
  };

  return (
    <div className="h-[100svh] flex flex-col bg-gray-900 text-white font-sans overflow-hidden min-h-0">
      {/* Header */}
      <div className="flex justify-between items-center p-3 sm:p-4 border-b border-white/10 bg-black z-50 shadow-lg shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <div>
            <h1 className="text-lg sm:text-xl font-black italic tracking-wider leading-tight text-red-500">
              COMBATE {isLocalPractice ? 'PRÁCTICA (BOT)' : 'P2P'}
            </h1>
            <span className="text-[10px] text-gray-400 font-medium">
              Tema: {themeConfig.arenaTheme === 'persona5' ? 'Persona 5 Royal' : 'Clásica Showdown'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme customizer button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setThemeModalOpen(true)}
            className="h-8 px-2 text-xs border-red-500/40 text-red-400 hover:bg-red-500/20"
          >
            <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-400" />
            Interfaz
          </Button>

          {phase === 'battle' ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              {isLocalPractice && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRestartPracticeBattle}
                  className="h-8 px-2 sm:px-3 text-xs border-amber-500/50 text-amber-400 hover:bg-amber-500/20 font-bold flex items-center gap-1"
                  title="Reiniciar combate contra el bot"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Reiniciar</span>
                </Button>
              )}
              <Button
                variant="destructive"
                size="sm"
                className="h-8 px-2 sm:px-3 text-xs font-bold flex items-center gap-1"
                onClick={handleForfeitBattle}
                title="Rendirse y regresar al lobby"
              >
                <span>🏳️</span>
                <span className="hidden sm:inline">Rendirse</span>
              </Button>
            </div>
          ) : (
            (status === 'connected' || status === 'hosting' || isLocalPractice) && (
              <div className="flex gap-2 sm:gap-4 items-center">
                {!isLocalPractice && (
                  <span className="hidden sm:inline text-xs text-gray-400 font-mono">
                    Sala: {roomId} ({isHost ? 'Host' : 'Client'})
                  </span>
                )}
                <Button
                  variant="destructive"
                  size="sm"
                  className="h-8 px-3"
                  onClick={() => {
                    disconnect();
                    setIsLocalPractice(false);
                    setBattleRequest(null);
                    if (engineRef.current) engineRef.current.destroy();
                  }}
                >
                  Salir
                </Button>
              </div>
            )
          )}
        </div>
      </div>

      {/* Theme Modal */}
      <CombatThemeModal
        open={themeModalOpen}
        onClose={() => setThemeModalOpen(false)}
        config={themeConfig}
        onChangeConfig={handleUpdateThemeConfig}
      />

      {/* Battle End Modal */}
      <BattleEndModal
        open={battleResult.open}
        winner={battleResult.winner}
        isWinner={battleResult.isWinner}
        onClose={() => {
          setBattleResult({ open: false, winner: null, isWinner: false });
          disconnect();
          setIsLocalPractice(false);
          setBattleRequest(null);
        }}
      />

      {/* Team Special Mechanics & Leader Modal */}
      <TeamMechanicsModal
        open={teamMechanicsModalOpen}
        onClose={() => setTeamMechanicsModalOpen(false)}
        team={teamData}
        onSave={(_config, newTeam) => {
          setTeamData(newTeam);
          toast.success('Equipo y mecánicas guardados para el combate');
        }}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept=".sav,.dsv,.dat,.main,application/octet-stream"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleSaveFileUpload(file);
          e.target.value = '';
        }}
      />

      <div className="flex-1 flex flex-col w-full relative min-h-0 overflow-hidden">
        {/* 1. LOBBY */}
        {phase === 'lobby' && (
          <div className="flex-1 flex flex-col items-center justify-center p-4 overflow-y-auto min-h-0">
            <div className="w-full max-w-lg space-y-5 bg-black/50 p-5 sm:p-7 rounded-2xl border border-red-500/30 shadow-2xl backdrop-blur-md">
              <div className="text-center">
                <h2 className="text-3xl font-black italic uppercase text-red-500 mb-1 drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                  SALA DE COMBATE
                </h2>
                <p className="text-white/70 text-xs">Nivel 50 Competitivo Flat • Mega • Tera • Z • Dynamax</p>
              </div>

              {/* LOADED SAVE STATUS OR IMPORT BUTTON */}
              {teamData.length > 0 ? (
                <div className="p-3 bg-black/60 border border-gray-800 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-bold text-gray-200">
                      Equipo Cargado ({teamData.length} Pokémon)
                    </span>
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-xs text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-1 hover:underline"
                  >
                    <Upload className="w-3.5 h-3.5" /> Cambiar partida
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-gray-900/90 border border-amber-500/40 rounded-xl space-y-3 text-center">
                  <p className="text-xs text-gray-300">
                    No tenés ningún equipo cargado. Podés importar tu archivo de guardado o usar un equipo competitivo de prueba.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      onClick={() => fileInputRef.current?.click()}
                      className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs h-10 flex items-center justify-center gap-1.5"
                    >
                      <Upload className="w-4 h-4" /> Cargar Partida (.sav / .dsv / .main)
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleLoadDefaultTeam}
                      className="flex-1 border-gray-700 bg-gray-800 hover:bg-gray-700 text-gray-200 font-bold text-xs h-10 flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-4 h-4 text-amber-400" /> Usar Equipo Predeterminado
                    </Button>
                  </div>
                </div>
              )}

              {error && (
                <div className="p-3 bg-red-900/40 border border-red-500 rounded text-red-200 text-xs font-mono text-center">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                {/* HOST */}
                <div className="p-4 bg-gray-900/80 rounded-xl border border-gray-700">
                  <h3 className="font-bold text-sm text-gray-300 mb-2">Crear Partida (Host)</h3>
                  <Button
                    disabled={teamData.length === 0}
                    className="w-full h-11 bg-red-600 hover:bg-red-500 text-white font-bold disabled:opacity-50"
                    onClick={() => hostGame(`megalocker-${Math.floor(1000 + Math.random() * 9000)}`)}
                  >
                    Crear Nueva Sala
                  </Button>
                </div>

                {/* JOIN */}
                <div className="p-4 bg-gray-900/80 rounded-xl border border-gray-700 space-y-3">
                  <h3 className="font-bold text-sm text-gray-300">Unirse a Sala</h3>
                  <div className="flex gap-2">
                    <Input
                      placeholder="Código de Sala (ej: megalocker-1234)"
                      value={inputRoom}
                      onChange={(e) => setInputRoom(e.target.value)}
                      className="bg-black/60 border-gray-700 text-white text-sm"
                    />
                    <Button
                      disabled={teamData.length === 0}
                      variant="secondary"
                      className="shrink-0 font-bold disabled:opacity-50"
                      onClick={() => inputRoom.trim() && joinGame(inputRoom.trim())}
                    >
                      Unirse
                    </Button>
                  </div>
                </div>

                {/* SINGLE PLAYER PRACTICE */}
                <div className="pt-2">
                  <Button
                    disabled={teamData.length === 0}
                    variant="outline"
                    className="w-full h-12 border-2 border-amber-500/60 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20 font-black text-sm uppercase tracking-wider disabled:opacity-50"
                    onClick={handleOpenPracticePreview}
                  >
                    <Swords className="w-4 h-4 mr-2" />
                    Combate de Práctica (Vs Bot)
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. WAITING ROOM */}
        {phase === 'waiting' && (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-sm space-y-4 bg-black/60 p-6 rounded-2xl border border-red-500/30 text-center shadow-xl backdrop-blur-md">
              <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="text-xl font-black italic text-white">
                {status === 'hosting' ? 'ESPERANDO AL RIVAL' : 'CONECTANDO...'}
              </h3>
              {status === 'hosting' && (
                <div className="p-3 bg-red-950/40 rounded border border-red-500/30">
                  <span className="text-xs text-gray-400 block mb-1">Pasale este código a tu rival:</span>
                  <span className="text-lg font-mono font-bold text-amber-400 select-all">{roomId}</span>
                </div>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  disconnect();
                  setPhase('lobby');
                }}
                className="text-gray-400 hover:text-white"
              >
                Cancelar
              </Button>
            </div>
          </div>
        )}

        {/* 3. TEAM PREVIEW PRE-COMBATE */}
        {phase === 'team_preview' && (
          <CombatTeamPreviewView
            myTeam={teamData}
            opponentTeam={opponentPreviewTeam}
            isHost={isHost}
            isPractice={isLocalPractice}
            isReady={isMyReady}
            opponentReady={isOpponentReady}
            onConfirmReady={handleConfirmReady}
            onCancel={() => {
              disconnect();
              setIsLocalPractice(false);
              setPhase('lobby');
            }}
          />
        )}

        {/* 4. ACTIVE BATTLE ARENA */}
        {phase === 'battle' && (
          <div className="w-full h-full flex flex-col relative min-h-0 overflow-hidden">
            <ArenaErrorBoundary>
              {themeConfig.arenaTheme === 'persona5' ? (
                <P5ArenaView
                  actionLog={actionLog}
                  logRef={logRef}
                  battleRequest={battleRequest}
                  battleState={battleState}
                  isWait={isWait}
                  isBusy={isBusy}
                  selectedAction={selectedAction}
                  forceSwitch={forceSwitch}
                  handleAction={handleAction}
                  getSpriteAnimClass={getSpriteAnimClass}
                  armedMechanic={armedMechanic}
                  usedMechanics={myUsedMechanics}
                  activeMonHasMechanic={currentMonHasMechanic}
                  onToggleArmedMechanic={handleToggleArmedMechanic}
                />
              ) : themeConfig.arenaTheme === 'classic' ? (
                <ClassicArenaView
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
                  themePlayerA={themeConfig.playerATheme}
                  themePlayerB={themeConfig.playerBTheme}
                  armedMechanic={armedMechanic}
                  usedMechanics={myUsedMechanics}
                  activeMonHasMechanic={currentMonHasMechanic}
                  onToggleArmedMechanic={handleToggleArmedMechanic}
                />
              ) : (
                <GenerationalArenaView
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
                  themeArena={themeConfig.arenaTheme}
                  themePlayerA={themeConfig.playerATheme}
                  themePlayerB={themeConfig.playerBTheme}
                  armedMechanic={armedMechanic}
                  usedMechanics={myUsedMechanics}
                  activeMonHasMechanic={currentMonHasMechanic}
                  onToggleArmedMechanic={handleToggleArmedMechanic}
                />
              )}
            </ArenaErrorBoundary>
          </div>
        )}
      </div>
    </div>
  );
}
