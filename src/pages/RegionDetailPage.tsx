import { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Ticket } from 'lucide-react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { Layout } from '@/components/Layout';
import { cn } from '@/lib/utils';
import { BattleItem } from '@/components/BattleItem';
import { getEffectiveBossTeam } from '@/lib/randomizerParser';
import { LoadingScreen } from '@/components/LoadingScreen';
import { 
  BattleCategory, 
  BATTLE_CATEGORY_LABELS, 
  ActiveBuffs
} from '@/types/megalocker';

// New Subcomponents
import { RegionHeader } from '@/components/region/RegionHeader';
import { ActiveBuffsSection } from '@/components/region/ActiveBuffsSection';
import { WildcardFlipModal } from '@/components/region/WildcardFlipModal';
import { RegionRoutesTracker } from '@/components/region/RegionRoutesTracker';
import confetti from 'canvas-confetti';

export default function RegionDetailPage() {
  const { regionId } = useParams<{ regionId: string }>();
  const navigate = useNavigate();
  const { 
    globalState, 
    getRegion, 
    getBattlesForRegion, 
    toggleBattleComplete, 
    loseLife, 
    recoverLives,
    tickets,
    buffs,
    useBuff: triggerBuff,
    isLoading,
    randomizerData
  } = useMegalocker();
  const [showWildcardModal, setShowWildcardModal] = useState(false);
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'gym' | 'league'>('all');
  const [activeSection, setActiveSection] = useState<'battles' | 'routes'>('battles');
  const { isDesktop, isWeb, isMobile } = useViewMode();

  const region = getRegion(regionId || '');
  const battles = getBattlesForRegion(regionId || '');

  // Sincronizar región activa en localStorage y eventos de ventana para el Mini-HUD
  useEffect(() => {
    if (regionId) {
      localStorage.setItem('megalocker-active-region', regionId);
      window.dispatchEvent(new CustomEvent('megalocker-active-region-changed', { detail: regionId }));
    }
  }, [regionId]);

  // Filter battles according to selected chip
  const filteredBattles = useMemo(() => {
    switch (filterMode) {
      case 'pending':
        return battles.filter(b => !b.completed);
      case 'gym':
        return battles.filter(b => b.category === 'gym' || b.category === 'dominant' || b.category === 'kahuna');
      case 'league':
        return battles.filter(b => b.category === 'elite' || b.category === 'champion');
      case 'all':
      default:
        return battles;
    }
  }, [battles, filterMode]);

  // Group battles by category (memoized — avoids re-grouping on every render)
  const battlesByCategory = useMemo(() => filteredBattles.reduce((acc, battle) => {
    if (!acc[battle.category]) {
      acc[battle.category] = [];
    }
    acc[battle.category].push(battle);
    return acc;
  }, {} as Record<BattleCategory, typeof battles>), [filteredBattles]);

  const sortedCategories = useMemo(() => {
    const categoryOrder: BattleCategory[] = ['gym', 'dominant', 'kahuna', 'elite', 'champion'];
    return categoryOrder.filter(cat => battlesByCategory[cat]?.length > 0);
  }, [battlesByCategory]);

  const isRegionComplete = battles.length > 0 && battles.every(b => b.completed);
  const completedCount = battles.filter(b => b.completed).length;
  const progress = battles.length > 0 ? Math.round((completedCount / battles.length) * 100) : 0;

  const hasLeagueBattles = battles.some(b => b.category === 'elite' || b.category === 'champion');
  const isUnilocker = globalState.gameMode === 'unilocker';

  const BUFF_DISPLAY: { key: keyof ActiveBuffs; emoji: string; label: string; leagueOnly?: boolean }[] = [
    { key: 'extraCaptures', emoji: '🎯', label: 'Capturas extra' },
    { key: 'revives', emoji: '✨', label: 'Revivir Pokémon' },
    { key: 'leagueRevives', emoji: '⚔️', label: 'Revivir (Liga/Campeón)', leagueOnly: true },
    { key: 'extraCaptureRoutes', emoji: '🗺️', label: 'Captura extra (rutas)' },
    { key: 'randomEggs', emoji: '🥚', label: 'Huevos Random' },
    { key: 'shinyCharms', emoji: '✨', label: 'Pokémon Shiny' },
    { key: 'wildcards', emoji: '🃏', label: 'Comodines' },
    { key: 'wipeouts', emoji: '🔄', label: 'Wipeos' },
  ];

  const activeBuffs = BUFF_DISPLAY.filter(b => buffs[b.key] > 0 && (!b.leagueOnly || hasLeagueBattles));

  const handleUseBuff = async (key: keyof ActiveBuffs, label: string) => {
    if (key === 'revives' || key === 'leagueRevives') {
      navigate('/graveyard', { state: { reviveMode: key } });
      return;
    }
    if (key === 'wildcards') {
      setShowWildcardModal(true);
      return;
    }
    const success = await triggerBuff(key);
    if (success) {
      toast.success(`${label} usado`, { icon: '✅' });
    }
  };

  const nextBattle = battles.find(b => !b.completed);
  const firstUncompletedId = nextBattle?.id;
  const location = useLocation();
  const hasAutoScrolledRef = useRef(false);

  useEffect(() => {
    // Solo auto-scrollear una única vez al montar si se especificó explícitamente en la navegación inicial
    if (!hasAutoScrolledRef.current && firstUncompletedId && (location.hash === '#next-battle' || (location.state as { scrollToNext?: boolean } | null)?.scrollToNext)) {
      hasAutoScrolledRef.current = true;
      const timer = setTimeout(() => {
        const el = document.getElementById('next-battle');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        // Limpiar hash para que los clicks posteriores en combates mantengan la cámara 100% estática
        if (window.location.hash === '#next-battle') {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [firstUncompletedId, location.hash, location.state]);

  const handleLoseLife = async () => {
    if (!region) return;
    await loseLife(region.id);
    
    if (isUnilocker && region.remainingLives <= 1) {
      toast.error(`¡Has perdido el ${globalState.lockVariant === 'nuzlocke' ? 'Nuzlocke' : 'Randomlocke' }!`, {
        description: 'Has agotado todas tus vidas. Ve a Ajustes para reiniciar.',
        duration: 5000,
      });
    } else if (!isUnilocker && region.remainingLives <= 0 && globalState.totalLives <= 1) {
      toast.error('¡Has perdido el Megalocker!', {
        description: 'Has agotado todas tus vidas globales. Ve a Ajustes para reiniciar.',
        duration: 5000,
      });
    } else {
      toast.error('Vida descontada', {
        description: `Se restó 1 vida en ${region.name}.`,
        action: {
          label: 'Deshacer',
          onClick: async () => {
            await recoverLives(1, region.id);
            toast.info('Vida restaurada');
          },
        },
        duration: 5000,
      });
    }
  };

  // Stable handler so memoized BattleItem doesn't re-render needlessly
  const handleToggleBattle = useCallback(async (battleId: string) => {
    const targetBattle = battles.find(b => b.id === battleId);
    const wasCompleted = targetBattle?.completed;
    const result = await toggleBattleComplete(battleId);
    if (wasCompleted) {
      const revokedInfo: string[] = [];
      if (result.revoked?.ticket) {
        const labels = { normal: '🎟️ Ticket Normal', premium: '🌟 Ticket Premium', god: '👑 Ticket God' };
        revokedInfo.push(`${labels[result.revoked.ticket]} retirado`);
      }
      if (result.revoked?.unilockerWildcard) {
        revokedInfo.push('🃏 1 Comodín retirado');
      }
      if (result.revoked?.lives && result.revoked.lives > 0) {
        revokedInfo.push(`❤️ ${result.revoked.lives} vidas revertidas`);
      }
      if (result.revoked?.wildcards && result.revoked.wildcards > 0 && !result.revoked.unilockerWildcard) {
        revokedInfo.push(`🃏 ${result.revoked.wildcards} comodines retirados`);
      }
      toast.info(`Combate "${targetBattle?.name || 'Combate'}" desmarcado`, {
        description: revokedInfo.length > 0 ? revokedInfo.join(' • ') : undefined,
      });
      return;
    }
    // Consolidate rewards into a single premium toast
    const rewards: string[] = [];
    if (result.livesRecovered > 0) {
      rewards.push(`❤️ +${result.livesRecovered} vidas`);
    }
    if (result.ticket) {
      const labels = { normal: '🎟️ Ticket Normal', premium: '🌟 Ticket Premium', god: '👑 Ticket God' };
      rewards.push(labels[result.ticket]);
    }
    if (result.unilockerWildcard) {
      rewards.push('🃏 Comodín añadido al inventario');
    }
    if (result.championReward) {
      rewards.push('👑 +5 vidas globales y 1 comodín');
    }
    if (result.wildcardsAwarded > 0 && !result.championReward) {
      rewards.push(`🃏 +${result.wildcardsAwarded} comodines por vidas máximas`);
    }

    // Celebración triunfal con confeti al vencer al Campeón de la región
    if (targetBattle?.category === 'champion' || result.championReward) {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        colors: ['#f59e0b', '#fbbf24', '#38bdf8', '#10b981', '#ec4899', '#8b5cf6'],
      });
    }

    const description = rewards.length > 0
      ? `Recompensas: ${rewards.join(' • ')}`
      : 'Progreso del reto actualizado';

    toast.success(`¡Combate "${targetBattle?.name || 'Combate'}" completado!`, {
      description,
      action: {
        label: 'Deshacer',
        onClick: async () => {
          const undoResult = await toggleBattleComplete(battleId);
          const revokedInfo: string[] = [];
          if (undoResult.revoked?.ticket) {
            const labels = { normal: '🎟️ Ticket Normal', premium: '🌟 Ticket Premium', god: '👑 Ticket God' };
            revokedInfo.push(`${labels[undoResult.revoked.ticket]} retirado`);
          }
          if (undoResult.revoked?.unilockerWildcard) {
            revokedInfo.push('🃏 1 Comodín retirado');
          }
          if (undoResult.revoked?.lives && undoResult.revoked.lives > 0) {
            revokedInfo.push(`❤️ ${undoResult.revoked.lives} vidas revertidas`);
          }
          if (undoResult.revoked?.wildcards && undoResult.revoked.wildcards > 0 && !undoResult.revoked.unilockerWildcard) {
            revokedInfo.push(`🃏 ${undoResult.revoked.wildcards} comodines retirados`);
          }
          toast.info(`Combate "${targetBattle?.name || 'Combate'}" desmarcado`, {
            description: revokedInfo.length > 0 ? revokedInfo.join(' • ') : undefined,
          });
        },
      },
      duration: 5000,
    });
  }, [toggleBattleComplete, battles]);

  // Atajo de teclado PC: Barra espaciadora para tildar el próximo combate pendiente
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        const nextPending = battles.find(b => !b.completed);
        if (nextPending) {
          handleToggleBattle(nextPending.id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [battles, handleToggleBattle]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (!region) {
    return (
      <Layout>
        <div className="p-4 text-center">
          <p className="text-muted-foreground">Región no encontrada</p>
          <button onClick={() => navigate('/regions')} className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg">
            Volver a Regiones
          </button>
        </div>
      </Layout>
    );
  }

  const headerAndControlsPanel = (
    <div className="space-y-4">
      <RegionHeader
        region={region}
        progress={progress}
        isRegionComplete={isRegionComplete}
        isUnilocker={isUnilocker}
        globalState={globalState}
        onBack={() => navigate(-1)}
        onLoseLife={handleLoseLife}
        disabled={globalState.isMegalockerLost}
      />

      {isUnilocker && buffs.wildcards > 0 && (
        <div className="glass-card p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
              <span className="text-xl">🃏</span>
            </div>
            <div className="min-w-0">
              <h3 className="font-display font-bold text-sm text-white">Comodines</h3>
              <p className="text-muted-foreground text-xs truncate">Revivir, captura extra o huevo</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="font-display text-2xl font-bold text-primary tabular-nums">{buffs.wildcards}</span>
            <button
              type="button"
              onClick={() => handleUseBuff('wildcards', 'Comodín')}
              className="px-3 py-1.5 rounded-xl font-display font-bold text-xs bg-primary hover:bg-primary/90 text-white active:scale-95 transition-all cursor-pointer"
            >
              Usar
            </button>
          </div>
        </div>
      )}

      {!isUnilocker && (
        <div
          onClick={() => navigate('/tickets')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') navigate('/tickets');
          }}
          className="glass-card p-4 cursor-pointer hover:border-primary/40 active:scale-[0.99] transition-all group"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center group-hover:bg-primary/25 transition-colors shrink-0">
                <Ticket className="text-primary" size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-sm text-white">Premios y Tickets</h3>
                <p className="text-muted-foreground text-xs">Gira la ruleta</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="text-xs font-mono text-white/90 bg-[#09090d] border border-white/[0.08] px-2 py-1 rounded-lg">🎟️{tickets.normal}</span>
              <span className="text-xs font-mono text-warning bg-warning/10 border border-warning/25 px-2 py-1 rounded-lg">🌟{tickets.premium}</span>
              <span className="text-xs font-mono text-primary bg-primary/10 border border-primary/25 px-2 py-1 rounded-lg">👑{tickets.god}</span>
            </div>
          </div>
        </div>
      )}

      <ActiveBuffsSection
        isUnilocker={isUnilocker}
        activeBuffs={activeBuffs}
        buffs={buffs}
        onUseBuff={handleUseBuff}
      />
    </div>
  );

  const sectionTabs = (
    <div
      className={cn(
        'inline-flex items-center p-1 rounded-xl bg-[#111116] border border-white/[0.08] gap-1',
        isMobile && 'w-full grid grid-cols-2'
      )}
    >
      <button
        type="button"
        onClick={() => setActiveSection('battles')}
        className={cn(
          'flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-xs transition-all cursor-pointer',
          activeSection === 'battles'
            ? 'bg-primary text-white shadow-[0_4px_14px_hsl(351_86%_56%/0.45)]'
            : 'text-muted-foreground hover:text-white'
        )}
      >
        <span>⚔️ Combates</span>
        <span
          className={cn(
            'text-[11px] px-1.5 py-0.5 rounded-md font-mono tabular-nums',
            activeSection === 'battles' ? 'bg-black/25 text-white' : 'bg-white/[0.06]'
          )}
        >
          {battles.filter((b) => b.completed).length}/{battles.length}
        </span>
      </button>

      <button
        type="button"
        onClick={() => setActiveSection('routes')}
        className={cn(
          'flex items-center justify-center gap-2 px-3.5 py-2 rounded-lg font-semibold text-xs transition-all cursor-pointer',
          activeSection === 'routes'
            ? 'bg-primary text-white shadow-[0_4px_14px_hsl(351_86%_56%/0.45)]'
            : 'text-muted-foreground hover:text-white'
        )}
      >
        <span>🗺️ Rutas Nuzlocke</span>
      </button>
    </div>
  );

  const filterChips = (
    <div className="flex items-center gap-1.5 overflow-x-auto hide-scrollbar py-0.5">
      {(
        [
          { id: 'all', label: `Todos (${battles.length})` },
          { id: 'pending', label: `Pendientes (${battles.filter((b) => !b.completed).length})` },
          { id: 'gym', label: 'Líderes' },
          { id: 'league', label: 'Liga Pokémon' },
        ] as const
      ).map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={() => setFilterMode(chip.id)}
          className={cn(
            'px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
            filterMode === chip.id
              ? 'bg-primary text-white'
              : 'bg-[#111116] hover:bg-white/[0.08] text-muted-foreground hover:text-white border border-white/[0.08]'
          )}
        >
          {chip.label}
        </button>
      ))}
    </div>
  );

  const battlesOrRoutesBody =
    activeSection === 'routes' ? (
      <RegionRoutesTracker regionId={region.id} regionName={region.name} />
    ) : (
      <div className="space-y-5">
        {sortedCategories.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 text-center glass-card-elevated border-primary/25 space-y-2 my-4"
          >
            <div className="text-3xl mb-1">🎉</div>
            <h3 className="font-display font-bold text-base text-primary">
              {filterMode === 'pending'
                ? '¡Todos los combates superados!'
                : 'No hay combates en este filtro'}
            </h3>
            <p className="text-muted-foreground text-xs max-w-xs mx-auto">
              {filterMode === 'pending'
                ? 'Has vencido a todos los entrenadores de esta región. ¡Excelente trabajo!'
                : 'Cambia a otro filtro para ver los demás enfrentamientos.'}
            </p>
          </motion.div>
        )}

        {sortedCategories.map((category, catIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(catIndex, 4) * 0.05 }}
          >
            <div className="category-divider">
              <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest whitespace-nowrap">
                {BATTLE_CATEGORY_LABELS[category]}
              </h2>
            </div>
            <div className={cn('grid gap-2.5', isMobile ? 'grid-cols-1' : 'grid-cols-2')}>
              {battlesByCategory[category].map((battle) => {
                const bossTeam = getEffectiveBossTeam(battle, randomizerData);
                return (
                  <div
                    key={battle.id}
                    id={battle.id === firstUncompletedId ? 'next-battle' : undefined}
                    className="cv-auto"
                  >
                    <BattleItem
                      battle={battle}
                      difficulty={globalState.difficulty}
                      onToggle={handleToggleBattle}
                      isNext={battle.id === firstUncompletedId}
                      trainerTeam={bossTeam}
                    />
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    );

  return (
    <Layout title={region.name}>
      {isDesktop ? (
        /* ── PC ESCRITORIO: Split-Screen Sticky (4 cols Estado + 8 cols Combates/Rutas) ── */
        <div className="grid grid-cols-12 gap-6 items-start">
          <div className="col-span-4 sticky top-20">{headerAndControlsPanel}</div>
          <div className="col-span-8 space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap p-3 rounded-2xl bg-[#0e0e13] border border-white/[0.08]">
              {sectionTabs}
              {activeSection === 'battles' && filterChips}
            </div>
            {battlesOrRoutesBody}
          </div>
        </div>
      ) : isWeb ? (
        /* ── NAVEGADOR WEB: Banner Horizontal + Franja Unificada Tabs/Filtros + Grilla 2 Cols ── */
        <div className="space-y-5">
          {headerAndControlsPanel}
          <div className="sticky top-16 z-20 p-3 rounded-2xl bg-[#0c0c11]/95 backdrop-blur-xl border border-white/[0.08] flex items-center justify-between gap-3 flex-wrap">
            {sectionTabs}
            {activeSection === 'battles' && filterChips}
          </div>
          {battlesOrRoutesBody}
        </div>
      ) : (
        /* ── CELULAR: 1 Columna Táctil Thumb-First ── */
        <div className="space-y-4">
          {headerAndControlsPanel}
          {sectionTabs}
          {activeSection === 'battles' && (
            <div className="sticky top-[52px] z-20 py-2 bg-background/95 backdrop-blur-md border-b border-white/[0.06]">
              {filterChips}
            </div>
          )}
          {battlesOrRoutesBody}
        </div>
      )}

      <WildcardFlipModal isOpen={showWildcardModal} onClose={() => setShowWildcardModal(false)} />
    </Layout>
  );
}
