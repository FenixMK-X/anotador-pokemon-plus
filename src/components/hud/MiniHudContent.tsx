import { useState, useEffect, useMemo, useRef, lazy, Suspense } from 'react';
import { 
  Heart, 
  Flame, 
  Calculator, 
  Upload, 
  CheckCircle2, 
  Skull, 
  Copy, 
  Eye, 
  RefreshCw,
  Sparkles,
  Ticket,
  Dices,
  Gift,
  ChevronRight,
  X
} from 'lucide-react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { parseSaveFile, type ParsedSave, type ParsedMon } from '@/lib/saveParser';
import { getEffectiveBossAce } from '@/lib/randomizerParser';
import { toShowdownFormat } from '@/lib/showdown/serializer';
import { pokedex } from '@/data/pokedex';
import { ITEMS } from '@/data/items';
import { TicketType, PrizeResult } from '@/types/megalocker';
import { toast } from 'sonner';

const DamageCalculatorModal = lazy(() => 
  import('@/components/tools/DamageCalculatorModal').then(m => ({ default: m.DamageCalculatorModal }))
);

const RouletteWheel = lazy(() => 
  import('@/components/RouletteWheel').then(m => ({ default: m.RouletteWheel }))
);

const WildcardFlipModal = lazy(() => 
  import('@/components/region/WildcardFlipModal').then(m => ({ default: m.WildcardFlipModal }))
);

const TEAM_STORAGE_KEY = 'megalocker-team-save';

function loadStoredTeam(): ParsedSave | null {
  try {
    const raw = localStorage.getItem(TEAM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.team || !Array.isArray(parsed.team)) return null;
    return parsed as ParsedSave;
  } catch {
    return null;
  }
}

interface MiniHudContentProps {
  onClose?: () => void;
  isStandalone?: boolean;
}

export function MiniHudContent({ onClose, isStandalone = false }: MiniHudContentProps) {
  const { 
    globalState, 
    regions, 
    battles: allBattles, 
    toggleBattleComplete, 
    graveyard, 
    tickets, 
    randomizerData,
    useTicket: triggerTicket,
    recordPrize,
    recoverLives,
    addBuff,
    buffs,
    clearGraveyard
  } = useMegalocker();

  const [save, setSave] = useState<ParsedSave | null>(() => loadStoredTeam());
  const [opacityLevel, setOpacityLevel] = useState<'100' | '85' | '65'>('100');
  const [calcOpen, setCalcOpen] = useState(false);
  const [isMarkingVictory, setIsMarkingVictory] = useState(false);
  const [showTicketSelector, setShowTicketSelector] = useState(false);
  const [activeRoulette, setActiveRoulette] = useState<TicketType | null>(null);
  const [showWildcardModal, setShowWildcardModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sincronizar cambios de equipo guardados desde otras pestañas/ventanas
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === TEAM_STORAGE_KEY) {
        setSave(loadStoredTeam());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Índice de especies de la Pokédex
  const speciesIndex = useMemo(() => {
    const map = new Map<number, typeof pokedex[0]>();
    for (const p of pokedex) map.set(p.id, p);
    return map;
  }, []);

  // Determinar región activa inicial: localStorage > globalState.selectedRegionId > primera con combates incompletos > kanto
  const [currentRegionId, setCurrentRegionId] = useState<string>(() => {
    return localStorage.getItem('megalocker-active-region')
      || globalState.selectedRegionId
      || regions.find(r => allBattles.some(b => b.regionId === r.id && !b.completed))?.id
      || regions[0]?.id
      || 'kanto';
  });

  // Sincronizar región si cambia desde otra pestaña o desde la navegación principal
  useEffect(() => {
    const handleRegionChanged = (e: Event) => {
      const customEvt = e as CustomEvent<string>;
      if (customEvt.detail) {
        setCurrentRegionId(customEvt.detail);
      } else {
        const stored = localStorage.getItem('megalocker-active-region');
        if (stored) setCurrentRegionId(stored);
      }
    };
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'megalocker-active-region' && e.newValue) {
        setCurrentRegionId(e.newValue);
      }
    };

    window.addEventListener('megalocker-active-region-changed', handleRegionChanged);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('megalocker-active-region-changed', handleRegionChanged);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  // Si cambia el modo de juego en Unilocke
  useEffect(() => {
    if (globalState.selectedRegionId) {
      setCurrentRegionId(globalState.selectedRegionId);
    }
  }, [globalState.selectedRegionId]);

  const handleRegionSelect = (newRegionId: string) => {
    setCurrentRegionId(newRegionId);
    localStorage.setItem('megalocker-active-region', newRegionId);
    window.dispatchEvent(new CustomEvent('megalocker-active-region-changed', { detail: newRegionId }));
  };

  // Región actual y combates correspondientes
  const currentRegion = useMemo(() => {
    return regions.find(r => r.id === currentRegionId) || null;
  }, [regions, currentRegionId]);

  const regionBattles = useMemo(() => {
    return allBattles.filter(b => b.regionId === currentRegionId);
  }, [allBattles, currentRegionId]);

  // Vidas y comodines reales: UniLocke usa las vidas de la región; MegaLocke, las globales.
  // Los comodines viven en buffs.wildcards (no en globalState).
  const hudLives = globalState.gameMode === 'unilocker' && currentRegion
    ? currentRegion.remainingLives
    : globalState.totalLives;
  const wildcardCount = buffs?.wildcards ?? 0;

  // Próximo combate pendiente
  const nextBattle = useMemo(() => {
    return regionBattles.find(b => !b.completed) || null;
  }, [regionBattles]);

  // Pokémon Ace del jefe próximo
  const bossAce = useMemo(() => {
    return getEffectiveBossAce(nextBattle, randomizerData);
  }, [nextBattle, randomizerData]);

  // Total de tickets acumulados
  const totalTickets = (tickets.normal || 0) + (tickets.premium || 0) + (tickets.god || 0);

  // Manejador para usar un ticket y activar la Ruleta
  const handleUseTicket = async (type: TicketType) => {
    if (tickets[type] <= 0) {
      toast.error(`No tienes tickets ${type.toUpperCase()}`);
      return;
    }
    const success = await triggerTicket(type);
    if (success) {
      setShowTicketSelector(false);
      setActiveRoulette(type);
    }
  };

  // Manejador de resultado de premio de ruleta
  const handlePrizeResult = async (prize: PrizeResult) => {
    await recordPrize(prize);

    if (prize.effectType === 'random_eggs') {
      await addBuff('randomEggs', prize.value);
      toast.success(`¡${prize.value} Huevo(s) Random conseguidos!`, { icon: '🥚' });
      return;
    }

    if (prize.effectType === 'recover_lives') {
      const wc = await recoverLives(prize.value, currentRegion?.id);
      toast.success(`¡${prize.value} vidas recuperadas!`, { icon: '❤️' });
      if (wc > 0) {
        toast('¡Vidas al máximo! Reset a 50 y comodín', {
          icon: '🃏',
          description: `Has recibido ${wc} comodín(es) por superar las 100 vidas`,
          duration: 5000,
        });
      }
    } else if (prize.effectType === 'extra_capture') {
      await addBuff('extraCaptures', prize.value);
      toast.success(`¡${prize.value} captura(s) extra!`, { icon: '🎯' });
    } else if (prize.effectType === 'revive_pokemon') {
      await addBuff('revives', prize.value);
      toast.success(`¡Puedes revivir ${prize.value} Pokémon!`, { icon: '✨' });
    } else if (prize.effectType === 'revive_pokemon_league') {
      const capped = Math.min(prize.value, 6 - (buffs?.leagueRevives || 0));
      if (capped > 0) {
        await addBuff('leagueRevives', capped);
        toast.success(`¡Revivir ${capped} Pokémon en Liga/Campeón!`, { icon: '⚔️' });
      }
    } else if (prize.effectType === 'extra_capture_routes') {
      await addBuff('extraCaptureRoutes', prize.value);
      toast.success(`¡Captura extra por ${prize.value} rutas!`, { icon: '🗺️' });
    } else if (prize.effectType === 'wipeout') {
      await addBuff('wipeouts', prize.value);
      toast.success(`¡Wipeo! Puedes reintentar un combate`, { icon: '🔄' });
    } else if (prize.effectType === 'shiny_charm') {
      await addBuff('shinyCharms', prize.value);
      toast.success(`¡Convierte un Pokémon en Shiny!`, { icon: '✨' });
    } else if (prize.effectType === 'nuzlocke_miracle') {
      const activeRegionName = currentRegion?.name;
      await clearGraveyard(activeRegionName);
      toast.success(`¡¡MILAGRO DEL NUZLOCKE!! Todos tus Pokémon vuelven a la vida`, { icon: '🌈', duration: 8000 });
    }
  };

  // Manejador para cargar/actualizar archivo de guardado .sav
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const buffer = await file.arrayBuffer();
      const parsed = parseSaveFile(
        buffer,
        globalState.alolaVariant === 'expanded' ? { alolaVariant: 'expanded' } : undefined
      );
      if (parsed) {
        localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(parsed));
        setSave(parsed);
        toast.success(`Equipo cargado: ${parsed.team.length} Pokémon detectados`, { icon: '🎮' });
      } else {
        toast.error('No se pudo leer el archivo .sav');
      }
    } catch (err) {
      console.error(err);
      toast.error('Error al procesar el archivo de guardado');
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  // Marcar victoria rápida desde el HUD
  const handleQuickVictory = async () => {
    if (!nextBattle || isMarkingVictory) return;
    setIsMarkingVictory(true);
    try {
      const result = await toggleBattleComplete(nextBattle.id);
      let msg = `¡Victoria contra ${nextBattle.name}!`;
      if (result.ticket) msg += ` Ganaste un ticket ${result.ticket.toUpperCase()}`;
      if (result.wildcardsAwarded > 0) msg += ` +${result.wildcardsAwarded} comodín`;
      toast.success(msg, { icon: '🏆' });
    } catch {
      toast.error('Error al registrar victoria');
    } finally {
      setIsMarkingVictory(false);
    }
  };

  // Copiar equipo en formato Pokémon Showdown
  const handleCopyShowdown = () => {
    if (!save?.team || save.team.length === 0) {
      toast.info('No hay equipo cargado para exportar');
      return;
    }
    const text = toShowdownFormat(save.team, randomizerData);
    navigator.clipboard.writeText(text);
    toast.success('Equipo copiado en formato Showdown', { icon: '📋' });
  };

  // Clases de opacidad
  const opacityClasses = {
    '100': 'bg-[#090d16] border-white/15',
    '85': 'bg-[#090d16]/85 backdrop-blur-md border-white/20',
    '65': 'bg-[#090d16]/65 backdrop-blur-lg border-white/25',
  }[opacityLevel];

  // Primer Pokémon vivo del equipo para la calculadora
  const leadMon = save?.team?.find(m => m && !graveyard.some(g => (g.nickname || '') === (m.nickname || '') && g.level === m.level));
  const leadMonName = leadMon?.species ? (speciesIndex.get(leadMon.species)?.name ?? `#${leadMon.species}`) : undefined;

  return (
    <div className={`relative w-full max-w-sm sm:max-w-md mx-auto h-full flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl border text-slate-100 shadow-2xl transition-all duration-300 font-sans select-none ${opacityClasses}`}>
      
      {/* 1. BARRA SUPERIOR: Estado de Run + Controles de Opacidad */}
      <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono font-black uppercase tracking-wider px-2 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
            {globalState.gameMode === 'unilocker' ? 'UniLocke' : 'MegaLocke'}
          </span>
          
          {/* Vidas / Recursos */}
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/10 text-xs font-bold">
            <Heart size={12} className="text-red-500 fill-red-500 animate-pulse" />
            <span>{hudLives}</span>
          </div>

          {/* Chip Interactivo de Tickets o Comodines */}
          {globalState.gameMode === 'unilocker' ? (
            <button
              onClick={() => {
                if ((wildcardCount) > 0) {
                  setShowWildcardModal(true);
                } else {
                  toast.info('No tienes comodines disponibles actualmente');
                }
              }}
              className={`text-[11px] font-bold px-2 py-0.5 rounded border flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                (wildcardCount) > 0
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.25)] hover:bg-amber-500/30'
                  : 'bg-white/5 text-white/40 border-white/10'
              }`}
              title="Comodines disponibles. Toca para voltear carta"
            >
              <span>🃏</span>
              <span>{wildcardCount}</span>
              {(wildcardCount) > 0 && (
                <span className="text-[9px] uppercase font-mono text-amber-400 font-black animate-pulse">Usar</span>
              )}
            </button>
          ) : (
            <button
              onClick={() => setShowTicketSelector(prev => !prev)}
              className={`text-[11px] font-bold px-2 py-0.5 rounded border flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                totalTickets > 0
                  ? 'bg-sky-500/20 text-sky-300 border-sky-500/40 shadow-[0_0_10px_rgba(14,165,233,0.25)] hover:bg-sky-500/30'
                  : 'bg-white/5 text-white/40 border-white/10'
              }`}
              title="Tickets de Ruleta disponibles. Toca para abrir selector y girar"
            >
              <span>🎟️</span>
              <span>{totalTickets}</span>
              {totalTickets > 0 && (
                <span className="text-[9px] uppercase font-mono text-sky-400 font-black animate-pulse">Girar</span>
              )}
            </button>
          )}
        </div>

        {/* Selector de Transparencia y Recarga */}
        <div className="flex items-center gap-1">
          <button
            onClick={() => setOpacityLevel(prev => prev === '100' ? '85' : prev === '85' ? '65' : '100')}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors text-[10px] flex items-center gap-1 border border-white/10 cursor-pointer"
            title="Ajustar transparencia del overlay"
          >
            <Eye size={12} />
            <span className="font-mono">{opacityLevel}%</span>
          </button>

          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/70 hover:text-white transition-colors border border-white/10 cursor-pointer"
            title="Cargar o actualizar partida (.sav)"
          >
            <Upload size={12} />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".sav,.dsv,.main"
            className="hidden"
          />

          {onClose && !isStandalone && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 hover:text-red-400 text-white/60 transition-colors border border-white/10 cursor-pointer"
              title="Cerrar overlay"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Selector e Indicador de Región Activa */}
      <div className="flex items-center justify-between mb-2.5 px-0.5 shrink-0">
        <div className="flex items-center gap-1.5 text-xs">
          <span className="text-[10px] text-white/50 uppercase font-mono font-bold">Región:</span>
          {globalState.gameMode === 'unilocker' ? (
            <span className="font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 text-xs">
              📍 {currentRegion?.name || currentRegionId}
            </span>
          ) : (
            <select
              value={currentRegionId}
              onChange={(e) => handleRegionSelect(e.target.value)}
              className="bg-slate-900 border border-white/20 text-amber-300 text-xs font-bold rounded-lg px-2 py-0.5 outline-none focus:ring-1 focus:ring-amber-400 cursor-pointer hover:border-amber-400/50 transition-colors shadow-sm"
              title="Seleccionar Región del combate (Johto, Kanto, etc.)"
            >
              {regions.map(r => (
                <option key={r.id} value={r.id} className="bg-slate-900 text-white">
                  📍 {r.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {currentRegion && (
          <span className="text-[10px] font-mono text-white/40">
            {regionBattles.filter(b => b.completed).length}/{regionBattles.length} combates
          </span>
        )}
      </div>

      {/* 2. TARJETA DE PRÓXIMO COMBATE & LEVEL CAP */}
      {nextBattle ? (
        <div className="mb-2.5 p-2.5 rounded-xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-transparent border border-amber-500/30 flex items-center justify-between shrink-0 shadow-sm">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-1.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 shrink-0">
              <Flame size={16} className="fill-amber-400 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-[9px] uppercase tracking-wider font-bold text-amber-400/90 font-mono">Siguiente Rival</span>
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-red-500/20 text-red-300 border border-red-500/30">
                  Cap Nv.{nextBattle.maxLevel}
                </span>
              </div>
              <p className="text-xs font-black text-white truncate drop-shadow-sm">
                {nextBattle.name} {bossAce ? `(${bossAce.species})` : ''}
              </p>
            </div>
          </div>

          <button
            onClick={handleQuickVictory}
            disabled={isMarkingVictory}
            className="px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 text-[11px] font-black flex items-center gap-1 transition-all active:scale-95 shrink-0 shadow-[0_0_10px_rgba(16,185,129,0.2)] cursor-pointer"
            title="Marcar combate ganado y reclamar recompensa"
          >
            <CheckCircle2 size={13} className="text-emerald-400" />
            <span>Gané</span>
          </button>
        </div>
      ) : (
        <div className="mb-2.5 p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center shrink-0">
          <p className="text-xs font-bold text-emerald-400">🏆 ¡Región Completada!</p>
        </div>
      )}

      {/* 3. PARRILLA TÁCTICA DEL EQUIPO (6 Slots) */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-0.5 custom-scrollbar min-h-0">
        {save?.team && save.team.length > 0 ? (
          save.team.slice(0, 6).map((mon: ParsedMon, idx: number) => {
            const data = mon.species ? speciesIndex.get(mon.species) : undefined;
            const monName = mon.nickname || data?.name || `#${mon.species}`;
            const isDead = graveyard.some(g =>
              g.species === (data?.name ?? '') &&
              (g.nickname || '') === (mon.nickname || '') &&
              g.level === mon.level
            );

            const isOverCapped = nextBattle && mon.level > nextBattle.maxLevel;
            const hpRatio = (mon.maxHp && mon.currentHp != null) ? Math.max(0, Math.min(1, mon.currentHp / mon.maxHp)) : 1;
            const hpColor = hpRatio > 0.5 ? 'bg-emerald-500' : hpRatio > 0.2 ? 'bg-amber-400' : 'bg-red-500';
            const heldItemName = (mon.heldItemId && ITEMS[mon.heldItemId]?.name) || null;

            return (
              <div
                key={`hud-slot-${idx}`}
                className={`p-2 rounded-xl border transition-all duration-200 flex items-center gap-2.5 ${
                  isDead 
                    ? 'bg-black/40 border-red-500/20 opacity-50 grayscale' 
                    : isOverCapped
                      ? 'bg-red-500/[0.08] border-red-500/30'
                      : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                }`}
              >
                {/* Mini Sprite del Pokémon */}
                <div className="relative w-8 h-8 shrink-0 flex items-center justify-center">
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${mon.species}.png`}
                    alt={monName}
                    className="w-full h-full object-contain drop-shadow"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png';
                    }}
                  />
                  {mon.shiny && (
                    <Sparkles size={8} className="text-yellow-400 absolute -top-1 -right-1" />
                  )}
                  {isDead && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Skull size={16} className="text-red-500 drop-shadow" />
                    </div>
                  )}
                </div>

                {/* Info: Nombre, Nivel y Cap */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[11px] font-bold text-white truncate">
                      {monName}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {isOverCapped && (
                        <span className="text-[8px] font-black text-red-400 bg-red-500/20 px-1 py-0.2 rounded border border-red-500/30 animate-pulse">
                          ⚠️ Cap
                        </span>
                      )}
                      <span className={`text-[10px] font-mono font-bold ${isOverCapped ? 'text-red-400' : 'text-slate-300'}`}>
                        Nv.{mon.level}
                      </span>
                    </div>
                  </div>

                  {/* Barra de Vida */}
                  <div className="w-full h-1.5 rounded-full bg-black/60 overflow-hidden mb-0.5">
                    <div 
                      className={`h-full transition-all duration-500 rounded-full ${hpColor}`}
                      style={{ width: `${hpRatio * 100}%` }}
                    />
                  </div>

                  {/* Subtexto: HP exacto y Objeto */}
                  <div className="flex items-center justify-between text-[9px] text-white/50 font-mono">
                    <span>
                      {mon.currentHp != null && mon.maxHp != null ? `${mon.currentHp}/${mon.maxHp} HP` : 'Full HP'}
                    </span>
                    {heldItemName && (
                      <span className="text-amber-300/80 truncate max-w-[100px]" title={heldItemName}>
                        {heldItemName}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-4 rounded-xl border border-dashed border-white/10 text-center text-white/40 space-y-2">
            <p className="text-xs">Sin partida cargada aún</p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-lg bg-primary/20 text-primary border border-primary/30 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-primary/30 cursor-pointer"
            >
              <Upload size={12} /> Cargar .sav de emulador
            </button>
          </div>
        )}
      </div>

      {/* 4. BOTONERA INFERIOR: Usar Ticket / Comodín + Calc Daño + Copiar Set */}
      <div className="pt-2.5 mt-2 border-t border-white/10 flex items-center gap-1.5 shrink-0">
        {/* Botón de Usar Ticket o Comodín */}
        {globalState.gameMode === 'unilocker' ? (
          <button
            onClick={() => {
              if ((wildcardCount) > 0) setShowWildcardModal(true);
              else toast.info('No tienes comodines disponibles actualmente');
            }}
            disabled={(wildcardCount) <= 0}
            className={`py-1.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
              (wildcardCount) > 0
                ? 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                : 'bg-white/5 opacity-50 text-white/40 border-white/10'
            }`}
            title="Usar Comodín Misterioso"
          >
            <span>🃏</span>
            <span>Comodín ({(wildcardCount)})</span>
          </button>
        ) : (
          <button
            onClick={() => setShowTicketSelector(prev => !prev)}
            className={`py-1.5 px-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
              totalTickets > 0
                ? 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border-sky-500/40 shadow-[0_0_10px_rgba(14,165,233,0.2)]'
                : 'bg-white/5 hover:bg-white/10 text-white/50 border-white/10'
            }`}
            title="Abrir selector de tickets y girar ruleta"
          >
            <Ticket size={13} className={totalTickets > 0 ? "text-sky-400" : "opacity-50"} />
            <span>Tickets ({totalTickets})</span>
          </button>
        )}

        <button
          onClick={() => setCalcOpen(true)}
          className="flex-1 py-1.5 px-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          title="Abrir Calculadora de Daño rápida"
        >
          <Calculator size={13} />
          <span>Calc Daño</span>
        </button>

        <button
          onClick={handleCopyShowdown}
          className="py-1.5 px-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 text-xs font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
          title="Copiar equipo al portapapeles en formato Showdown"
        >
          <Copy size={13} />
          <span>Set</span>
        </button>
      </div>

      {/* PANEL MODAL FLOTANTE DE SELECTOR DE TICKETS (MegaLocke) */}
      {showTicketSelector && (
        <div className="absolute inset-0 z-40 bg-[#070b12]/95 backdrop-blur-md p-4 flex flex-col justify-between rounded-2xl border border-sky-500/30 animate-in fade-in duration-200">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-white/10 mb-3">
              <div className="flex items-center gap-2">
                <Ticket className="text-sky-400" size={16} />
                <h3 className="text-sm font-black text-white">Girar Ruleta de Tickets</h3>
              </div>
              <button
                onClick={() => setShowTicketSelector(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-white/60 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-[11px] text-white/60 mb-3">
              Selecciona qué ticket deseas canjear para girar la ruleta de premios:
            </p>

            <div className="space-y-2">
              {/* Ticket Normal */}
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">🎟️ Ticket Normal</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/10 text-white/80">
                      x{tickets.normal || 0}
                    </span>
                  </div>
                  <p className="text-[10px] text-white/50">Premios estándar: Vidas, capturas extra y revivir.</p>
                </div>
                <button
                  onClick={() => handleUseTicket('normal')}
                  disabled={(tickets.normal || 0) <= 0}
                  className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 disabled:opacity-30 disabled:hover:bg-sky-500 text-white text-xs font-black shadow-md transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
                >
                  Girar
                </button>
              </div>

              {/* Ticket Premium */}
              <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/30 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-amber-300">🌟 Ticket Premium</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300 font-bold">
                      x{tickets.premium || 0}
                    </span>
                  </div>
                  <p className="text-[10px] text-amber-200/60">Mayores probabilidades de huevos y revivir Liga.</p>
                </div>
                <button
                  onClick={() => handleUseTicket('premium')}
                  disabled={(tickets.premium || 0) <= 0}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 disabled:opacity-30 text-slate-950 text-xs font-black shadow-md transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
                >
                  Girar
                </button>
              </div>

              {/* Ticket God */}
              <div className="p-2.5 rounded-xl bg-purple-950/30 border border-purple-500/30 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-purple-300">👑 Ticket God</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-bold">
                      x{tickets.god || 0}
                    </span>
                  </div>
                  <p className="text-[10px] text-purple-200/60">Premios legendarios: Milagro Nuzlocke y Shiny Charm.</p>
                </div>
                <button
                  onClick={() => handleUseTicket('god')}
                  disabled={(tickets.god || 0) <= 0}
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-30 text-white text-xs font-black shadow-md transition-all active:scale-95 cursor-pointer disabled:cursor-not-allowed"
                >
                  Girar
                </button>
              </div>
            </div>
          </div>

          <button
            onClick={() => setShowTicketSelector(false)}
            className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 text-xs font-bold transition-colors cursor-pointer"
          >
            Volver al HUD
          </button>
        </div>
      )}

      {/* Modal de Ruleta de Tickets */}
      {activeRoulette && (
        <Suspense fallback={null}>
          <RouletteWheel
            ticketType={activeRoulette}
            currentLeagueRevives={buffs?.leagueRevives || 0}
            onResult={handlePrizeResult}
            onClose={() => setActiveRoulette(null)}
          />
        </Suspense>
      )}

      {/* Modal de Comodín Misterioso (UniLocke) */}
      {showWildcardModal && (
        <Suspense fallback={null}>
          <WildcardFlipModal
            isOpen={showWildcardModal}
            onClose={() => setShowWildcardModal(false)}
          />
        </Suspense>
      )}

      {/* Modal de Calculadora de Daño integrado */}
      {calcOpen && (
        <Suspense fallback={null}>
          <DamageCalculatorModal
            isOpen={calcOpen}
            onClose={() => setCalcOpen(false)}
            initialAttackerSpecies={leadMonName}
            initialAttackerLevel={leadMon?.level}
            initialAttackerMoves={leadMon?.moves?.filter(m => typeof m === 'number' && m > 0) as number[]}
            pendingBossName={nextBattle?.name}
            pendingBossPokemon={bossAce?.species}
            pendingBossLevel={bossAce?.level}
          />
        </Suspense>
      )}
    </div>
  );
}
