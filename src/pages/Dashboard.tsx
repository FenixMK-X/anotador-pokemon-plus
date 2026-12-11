import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Skull,
  Trophy,
  Zap,
  Swords,
  Map as MapIcon,
  TrendingUp,
  Sparkles,
  Egg,
  HelpCircle,
  BookOpen,
  ShieldCheck,
  ChevronRight,
  Users,
  AlertTriangle,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { Layout } from '@/components/Layout';
import { LivesDisplay } from '@/components/LivesDisplay';
import { RegionCard } from '@/components/RegionCard';
import { LoadingScreen } from '@/components/LoadingScreen';
import {
  INITIAL_GLOBAL_LIVES,
  UNILOCKER_REGION_LIVES,
  BATTLE_CATEGORY_LABELS,
} from '@/types/megalocker';
import type { ParsedMon } from '@/lib/saveParser';
import { cn } from '@/lib/utils';

const TEAM_STORAGE_KEY = 'megalocker-team-save';

function loadStoredTeamPreview(): ParsedMon[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(TEAM_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { team?: ParsedMon[] };
    return Array.isArray(parsed?.team) ? parsed.team.slice(0, 6) : [];
  } catch {
    return [];
  }
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { globalState, regions, battles, buffs, graveyard, isLoading } = useMegalocker();
  const { isDesktop, isWeb, isMobile } = useViewMode();

  const isUnilocker = globalState.gameMode === 'unilocker';
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [teamPreview] = useState<ParsedMon[]>(() => loadStoredTeamPreview());
  const [speciesNames, setSpeciesNames] = useState<Record<number, string>>({});

  useEffect(() => {
    if (teamPreview.length === 0) return;
    let active = true;
    import('@/data/pokedex').then((mod) => {
      if (!active) return;
      const map: Record<number, string> = {};
      for (const mon of teamPreview) {
        const found = mod.pokedex.find((p) => p.id === mon.species);
        if (found) map[mon.species] = found.name;
      }
      setSpeciesNames(map);
    });
    return () => {
      active = false;
    };
  }, [teamPreview]);

  const stats = useMemo(() => {
    const byRegion = new Map<string, { list: typeof battles; completed: number }>();
    for (const b of battles) {
      let entry = byRegion.get(b.regionId);
      if (!entry) {
        entry = { list: [], completed: 0 };
        byRegion.set(b.regionId, entry);
      }
      entry.list.push(b);
      if (b.completed) entry.completed++;
    }

    const activeRegions =
      isUnilocker && globalState.selectedRegionId
        ? regions.filter((r) => r.id === globalState.selectedRegionId)
        : regions;

    let totalBattles = 0;
    let totalCompletedBattles = 0;
    let completedRegions = 0;
    let currentRegion: (typeof regions)[number] | undefined;
    const completedRegionsList: typeof regions = [];

    for (const r of activeRegions) {
      const entry = byRegion.get(r.id);
      const count = entry?.list.length ?? 0;
      const done = entry?.completed ?? 0;
      totalBattles += count;
      totalCompletedBattles += done;
      if (count > 0 && done === count) {
        completedRegions++;
        completedRegionsList.push(r);
      } else if (!currentRegion && count > 0 && done < count) {
        currentRegion = r;
      }
    }

    const overallProgress =
      totalBattles > 0 ? Math.round((totalCompletedBattles / totalBattles) * 100) : 0;

    return {
      byRegion,
      activeRegions,
      totalBattles,
      totalCompletedBattles,
      completedRegions,
      completedRegionsList,
      currentRegion,
      overallProgress,
    };
  }, [battles, regions, isUnilocker, globalState.selectedRegionId]);

  const {
    byRegion,
    activeRegions,
    totalBattles,
    totalCompletedBattles,
    completedRegions,
    completedRegionsList,
    currentRegion,
    overallProgress,
  } = stats;

  const nextBattle = useMemo(() => {
    if (!currentRegion) return null;
    const list = byRegion.get(currentRegion.id)?.list || [];
    return list.find((b) => !b.completed) || null;
  }, [currentRegion, byRegion]);

  const overCapCount = useMemo(() => {
    if (!nextBattle || teamPreview.length === 0) return 0;
    return teamPreview.filter((m) => m.level > nextBattle.maxLevel).length;
  }, [nextBattle, teamPreview]);

  const topFallenSpecies = useMemo(() => {
    const counts: Record<string, number> = {};
    graveyard.forEach((p) => {
      const name = p.species.toUpperCase();
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
  }, [graveyard]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  const variantLabel = globalState.lockVariant === 'nuzlocke' ? 'Nuzlocke' : 'Randomlocke';
  const ringSize = isMobile ? 76 : 92;
  const strokeWidth = 7;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallProgress / 100) * circumference;

  const statItems = isUnilocker
    ? [
        { icon: TrendingUp, value: `${overallProgress}%`, label: 'Progreso', color: 'text-primary' },
        { icon: Swords, value: totalCompletedBattles, suffix: `/${totalBattles}`, label: 'Combates', color: 'text-white' },
        { icon: Egg, value: buffs.randomEggs || 0, label: 'Huevos', color: 'text-warning' },
      ]
    : [
        { icon: TrendingUp, value: `${overallProgress}%`, label: 'Progreso', color: 'text-primary' },
        { icon: Swords, value: totalCompletedBattles, suffix: `/${totalBattles}`, label: 'Combates', color: 'text-white' },
        { icon: MapIcon, value: completedRegions, suffix: `/${activeRegions.length}`, label: 'Regiones', color: 'text-success' },
        { icon: Egg, value: buffs.randomEggs || 0, label: 'Huevos', color: 'text-warning' },
      ];

  // ── Bloques reutilizables 100% reales de main ──
  const nextBattleHero = nextBattle && currentRegion && (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden p-5 rounded-2xl glass-card-elevated border border-primary/40"
    >
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary via-accent to-transparent" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-primary">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Siguiente Desafío
            </span>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#09090d] border border-white/[0.08] text-muted-foreground">
              {currentRegion.name}
            </span>
          </div>
          <h2 className={cn('font-display font-extrabold text-white truncate', isMobile ? 'text-xl' : 'text-2xl')}>
            {nextBattle.name}
          </h2>
          <p className="text-xs text-muted-foreground capitalize">
            {BATTLE_CATEGORY_LABELS[nextBattle.category] || nextBattle.category}
          </p>
        </div>

        <div className="px-3.5 py-2 rounded-xl bg-[#09090d] border border-primary/35 text-right shrink-0">
          <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Límite
          </span>
          <span className="font-display text-2xl font-extrabold text-primary leading-none tabular-nums">
            Nv.{nextBattle.maxLevel}
          </span>
        </div>
      </div>

      {overCapCount > 0 && (
        <div className="mt-3.5 px-3 py-2 rounded-xl bg-warning/10 border border-warning/30 text-xs text-warning font-medium flex items-center gap-2">
          <AlertTriangle size={14} className="shrink-0" />
          <span>
            {overCapCount} {overCapCount === 1 ? 'Pokémon de tu equipo supera' : 'Pokémon de tu equipo superan'} el límite Nv.{nextBattle.maxLevel}.
          </span>
        </div>
      )}

      <div className={cn('mt-4 flex gap-2.5', isMobile ? 'flex-col' : 'flex-wrap items-center')}>
        <button
          type="button"
          onClick={() =>
            navigate(`/region/${currentRegion.id}#next-battle`, { state: { scrollToNext: true } })
          }
          className={cn(
            'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-display font-bold text-sm transition-all active:scale-95 cursor-pointer shadow-[0_8px_24px_-6px_hsl(351_86%_56%/0.65)]',
            isMobile ? 'w-full' : 'min-w-[190px]'
          )}
        >
          <Swords size={16} />
          <span>Ir a Batalla</span>
          <ChevronRight size={16} />
        </button>

        {!isMobile && (
          <button
            type="button"
            onClick={() => navigate(`/region/${currentRegion.id}`)}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[#0b0b10] border border-white/[0.1] hover:border-primary/40 text-xs font-semibold text-white/90 transition-colors cursor-pointer"
          >
            <span>Ver lista completa</span>
          </button>
        )}
      </div>
    </motion.div>
  );

  const progressAndLivesCard = (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="p-5 glass-card-elevated space-y-4"
    >
      <div className="flex items-center gap-4 sm:gap-5">
        <div
          className="relative flex-shrink-0"
          role="progressbar"
          aria-valuenow={overallProgress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <svg width={ringSize} height={ringSize} aria-hidden="true">
            <defs>
              <linearGradient id="crimsonRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(351 86% 58%)" />
                <stop offset="100%" stopColor="hsl(0 80% 42%)" />
              </linearGradient>
            </defs>
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="hsl(var(--secondary))"
              strokeWidth={strokeWidth}
            />
            <motion.circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="url(#crimsonRingGradient)"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              transform={`rotate(-90 ${ringSize / 2} ${ringSize / 2})`}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display font-extrabold text-lg text-white tabular-nums">
              {overallProgress}%
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {isUnilocker && currentRegion ? (
            <LivesDisplay
              current={currentRegion.remainingLives}
              max={UNILOCKER_REGION_LIVES}
              size={isMobile ? 'md' : 'lg'}
              label="Vidas"
            />
          ) : (
            <LivesDisplay
              current={globalState.totalLives}
              max={INITIAL_GLOBAL_LIVES}
              size={isMobile ? 'md' : 'lg'}
              label="Vidas Globales"
            />
          )}
        </div>
      </div>

      <div className={cn('grid gap-2', isUnilocker ? 'grid-cols-3' : isMobile ? 'grid-cols-2' : 'grid-cols-4')}>
        {statItems.map((stat) => (
          <div key={stat.label} className="stat-card text-center !p-3">
            <stat.icon size={15} className={cn(stat.color, 'mx-auto mb-1.5')} />
            <div className="text-base font-display font-bold leading-none tabular-nums">
              <span className={stat.color}>{stat.value}</span>
              {stat.suffix && <span className="text-muted-foreground font-normal text-xs">{stat.suffix}</span>}
            </div>
            <div className="text-[10px] text-muted-foreground uppercase tracking-wider mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-1.5 pt-3 border-t border-white/[0.06] text-[11px] text-muted-foreground">
        <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
        <span>100% Offline • Guardado local (IndexedDB)</span>
      </div>
    </motion.div>
  );

  const activeTeamGlance = (
    <div className="glass-card p-4 sm:p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Users size={15} className="text-primary" />
          <h3 className="font-display font-bold text-sm text-white">Equipo Activo</h3>
        </div>
        <button
          type="button"
          onClick={() => navigate('/team')}
          className="text-xs font-semibold text-primary hover:underline cursor-pointer"
        >
          {teamPreview.length > 0 ? 'Abrir ficha completa →' : 'Importar .sav →'}
        </button>
      </div>

      {teamPreview.length > 0 ? (
        <div className={cn('grid gap-2', isDesktop ? 'grid-cols-6' : 'grid-cols-3')}>
          {teamPreview.map((mon, idx) => {
            const label = mon.nickname || speciesNames[mon.species] || `#${mon.species}`;
            const isOver = nextBattle ? mon.level > nextBattle.maxLevel : false;
            return (
              <button
                key={`${mon.species}-${idx}`}
                type="button"
                onClick={() => navigate('/team')}
                className={cn(
                  'p-2.5 rounded-xl bg-[#0a0a0e] border transition-all flex flex-col items-center gap-1 cursor-pointer hover:border-primary/60',
                  isOver ? 'border-warning/60' : 'border-white/[0.07]'
                )}
              >
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.shiny ? 'shiny/' : ''}${mon.species}.png`}
                  alt={label}
                  className="w-11 h-11 object-contain"
                  loading="lazy"
                />
                <span className="text-[11px] font-bold text-white truncate w-full text-center">
                  {label}
                </span>
                <span
                  className={cn(
                    'text-[10px] font-mono font-bold tabular-nums',
                    isOver ? 'text-warning' : 'text-muted-foreground'
                  )}
                >
                  Nv.{mon.level}
                  {isOver ? ' ⚠' : ''}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#0a0a0e] border border-dashed border-white/[0.1] text-xs text-muted-foreground">
          <span>Aún no cargaste un archivo de guardado (.sav / .dsv / .main).</span>
          <button
            type="button"
            onClick={() => navigate('/team')}
            className="px-3 py-1.5 rounded-lg bg-primary/15 text-primary border border-primary/30 font-semibold shrink-0 hover:bg-primary hover:text-white transition-colors cursor-pointer"
          >
            Ir a Equipo
          </button>
        </div>
      )}
    </div>
  );

  const lethalStatsCard = (
    <div>
      <div className="category-divider">
        <div className="flex items-center gap-2">
          <Skull size={14} className="text-primary" />
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Estadísticas Letales
          </h2>
        </div>
      </div>
      <div className="glass-card p-4">
        <h3 className="font-display font-bold mb-3 text-xs uppercase tracking-wider text-muted-foreground">
          Pokémon con más bajas
        </h3>
        {topFallenSpecies.length > 0 ? (
          <div className="space-y-2.5">
            {topFallenSpecies.map(([species, count], idx) => (
              <div key={species} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      'w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold',
                      idx === 0 ? 'bg-primary text-white' : 'bg-secondary text-secondary-foreground'
                    )}
                  >
                    #{idx + 1}
                  </div>
                  <span className="font-medium text-sm text-white">{species}</span>
                </div>
                <span className="text-primary font-bold text-xs font-mono">
                  {count} {count === 1 ? 'baja' : 'bajas'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-xs italic">
            Tu cementerio está vacío. ¡Excelente trabajo!
          </p>
        )}
      </div>
    </div>
  );

  const currentRegionBlock = currentRegion && (
    <div>
      <div className="category-divider">
        <div className="flex items-center gap-2">
          <Sparkles size={14} className="text-primary" />
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Región Actual
          </h2>
        </div>
      </div>
      <RegionCard region={currentRegion} battles={byRegion.get(currentRegion.id)?.list ?? []} isActive />
    </div>
  );

  const completedBanner = !currentRegion &&
    totalCompletedBattles === totalBattles &&
    totalBattles > 0 && (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden p-8 text-center glass-card-elevated border-primary/40"
      >
        <Trophy size={48} className="mx-auto mb-3 text-warning" />
        <h2 className="font-display text-2xl font-bold text-white mb-2">
          {isUnilocker ? `¡${variantLabel} Completado!` : '¡Megalocker Completado!'}
        </h2>
        <p className="text-muted-foreground text-sm">
          Has completado el reto con <span className="text-primary font-bold">{globalState.totalLives}</span> vidas restantes.
        </p>
      </motion.div>
    );

  const completedRegionsBlock = completedRegionsList.length > 0 && (
    <div>
      <div className="category-divider">
        <div className="flex items-center gap-2">
          <Trophy size={14} className="text-warning" />
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Regiones Completadas ({completedRegionsList.length})
          </h2>
        </div>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 snap-x hide-scrollbar">
        {completedRegionsList.map((region) => (
          <button
            key={region.id}
            type="button"
            onClick={() => navigate(`/region/${region.id}`)}
            className="flex-shrink-0 w-[130px] snap-center cursor-pointer glass-card-elevated p-3.5 text-center border-emerald-500/30 hover:border-emerald-400/60 transition-colors flex flex-col items-center justify-center"
          >
            <div className="text-3xl mb-1.5">{region.icon}</div>
            <h3 className="font-display font-bold text-xs text-white truncate w-full">{region.name}</h3>
            <span className="text-[10px] text-emerald-400 font-semibold mt-1">Superada ✓</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="space-y-5">
        {/* Cabecera limpia de Inicio */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {!isDesktop && (
              <div className="w-10 h-10 rounded-xl gradient-crimson flex items-center justify-center shrink-0 shadow-[0_0_18px_hsl(351_86%_56%/0.4)]">
                <Zap className="text-white" size={19} />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className={cn('font-display font-extrabold tracking-tight text-white truncate', isMobile ? 'text-xl' : 'text-2xl sm:text-3xl')}>
                  {isUnilocker ? variantLabel : 'Megalocker'}
                </h1>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                  {isDesktop ? 'Estación PC' : isWeb ? 'Portal Web' : 'Bolsillo'}
                </span>
              </div>
              <p className="text-muted-foreground text-xs truncate mt-0.5">
                {isUnilocker ? `${currentRegion?.name || 'Región activa'}` : 'Centro de control de tu reto Pokémon'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowHelpModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#121218] border border-white/[0.1] hover:border-primary/45 text-xs font-semibold text-muted-foreground hover:text-white transition-colors active:scale-95 cursor-pointer shrink-0"
            aria-label="¿Cómo funciona el reto?"
          >
            <HelpCircle size={14} className="text-primary" />
            <span>{isMobile ? 'Guía' : '¿Cómo funciona?'}</span>
          </button>
        </div>

        {/* Estado Perdido */}
        {globalState.isMegalockerLost ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 text-center gradient-danger relative overflow-hidden"
          >
            <Skull size={48} className="mx-auto mb-4 text-white" />
            <h2 className="font-display text-2xl font-bold text-white mb-2">
              {isUnilocker ? `¡${variantLabel} Perdido!` : '¡Megalocker Perdido!'}
            </h2>
            <p className="text-white/85 text-sm">
              Has agotado todas tus vidas. Ve a Ajustes para reiniciar el reto.
            </p>
          </motion.div>
        ) : isDesktop ? (
          /* ── LAYOUT PC ESCRITORIO: Cockpit 12 Columnas ── */
          <div className="grid grid-cols-12 gap-5 items-start">
            <div className="col-span-7 space-y-5">
              {nextBattleHero}
              {completedBanner}
              {currentRegionBlock}
              {activeTeamGlance}
            </div>
            <div className="col-span-5 space-y-5">
              {progressAndLivesCard}
              {lethalStatsCard}
              {completedRegionsBlock}
            </div>
          </div>
        ) : isWeb ? (
          /* ── LAYOUT NAVEGADOR WEB: Franja Horizontal KPI + Doble Columna Portal ── */
          <div className="space-y-5">
            {/* Franja horizontal KPI exclusiva de Web */}
            <div className="glass-card-elevated p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="relative flex-shrink-0">
                  <svg width={64} height={64} aria-hidden="true">
                    <circle cx={32} cy={32} r={26} fill="none" stroke="hsl(var(--secondary))" strokeWidth={6} />
                    <circle
                      cx={32}
                      cy={32}
                      r={26}
                      fill="none"
                      stroke="hsl(var(--primary))"
                      strokeWidth={6}
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 26}
                      strokeDashoffset={2 * Math.PI * 26 - (overallProgress / 100) * (2 * Math.PI * 26)}
                      transform="rotate(-90 32 32)"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-white font-mono">
                    {overallProgress}%
                  </div>
                </div>
                {isUnilocker && currentRegion ? (
                  <LivesDisplay current={currentRegion.remainingLives} max={UNILOCKER_REGION_LIVES} size="md" label="Vidas" />
                ) : (
                  <LivesDisplay current={globalState.totalLives} max={INITIAL_GLOBAL_LIVES} size="md" label="Vidas Globales" />
                )}
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {statItems.map((s) => (
                  <div key={s.label} className="px-3.5 py-2 rounded-xl bg-[#0a0a0e] border border-white/[0.08] flex items-center gap-2">
                    <s.icon size={15} className={s.color} />
                    <div>
                      <div className="text-sm font-display font-bold text-white leading-none tabular-nums">
                        {s.value}
                        {s.suffix && <span className="text-muted-foreground text-xs font-normal">{s.suffix}</span>}
                      </div>
                      <div className="text-[10px] text-muted-foreground uppercase">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-12 gap-5 items-start">
              <div className="col-span-7 space-y-5">
                {nextBattleHero}
                {completedBanner}
                {currentRegionBlock}
              </div>
              <div className="col-span-5 space-y-5">
                {activeTeamGlance}
                {lethalStatsCard}
                {completedRegionsBlock}
              </div>
            </div>
          </div>
        ) : (
          /* ── LAYOUT CELULAR: Feed Vertical Thumb-First ── */
          <div className="space-y-4">
            {nextBattleHero}
            {completedBanner}
            {progressAndLivesCard}
            {currentRegionBlock}
            {activeTeamGlance}
            {lethalStatsCard}
            {completedRegionsBlock}
          </div>
        )}
      </div>

      {/* Modal Guía Rápida del Reto */}
      <Dialog open={showHelpModal} onOpenChange={setShowHelpModal}>
        <DialogContent className="glass-card-elevated border-white/10 max-w-md max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl font-bold font-display text-primary">
              <BookOpen size={20} /> Guía rápida del Reto
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              Todo lo que necesitas saber para avanzar en tu aventura.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-xs text-muted-foreground mt-2 leading-relaxed">
            <div className="p-3 rounded-xl bg-[#0a0a0e] border border-white/[0.07] space-y-1">
              <p className="font-bold text-white">📍 Regiones y Combates</p>
              <p>Avanza derrotando los líderes de gimnasio y combates clave. Cada victoria suma progreso a tu porcentaje global.</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0a0e] border border-white/[0.07] space-y-1">
              <p className="font-bold text-white">❤️ Vidas y Muerte Permanente</p>
              <p>Tus vidas son limitadas. Si caes derrotado o decides pagar el costo de reintento, pierdes 1 vida. ¡Si las vidas llegan a 0, el reto termina!</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0a0e] border border-white/[0.07] space-y-1">
              <p className="font-bold text-white">👥 Lector de Partida (.sav)</p>
              <p>En la pestaña <strong>Equipo</strong> puedes importar tu archivo <code className="text-primary font-mono">.sav</code> o <code className="text-primary font-mono">.dsv</code>. La app lee tu equipo directamente sin conexión y calcula coberturas y daño.</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0a0e] border border-white/[0.07] space-y-1">
              <p className="font-bold text-white">🎟️ Tickets y Premios (Megalocker)</p>
              <p>Al vencer líderes ganas tickets para la ruleta donde puedes obtener vidas extras, revivir compañeros caídos o comodines.</p>
            </div>
            <div className="p-3 rounded-xl bg-[#0a0a0e] border border-white/[0.07] space-y-1">
              <p className="font-bold text-white">🪦 Cementerio</p>
              <p>Rinde homenaje a los Pokémon que no sobrevivieron. Podrás dejarles un epitafio para recordar sus hazañas.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Layout>
  );
}
