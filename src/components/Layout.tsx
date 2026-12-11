import { ReactNode, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Settings, ArrowLeft, Zap, Heart } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { DesktopSidebar } from './DesktopSidebar';
import { WebTopNav } from './WebTopNav';
import { ViewModeSwitcher } from './ViewModeSwitcher';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import { HudLauncherButton } from './hud/HudLauncherButton';
import { APP_VERSION } from '@/lib/version';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useViewMode } from '@/contexts/ViewModeContext';
import { cn } from '@/lib/utils';

interface LayoutProps {
  children: ReactNode;
  maxWidth?: string;
  className?: string;
  title?: string;
  showBack?: boolean;
}

export function Layout({
  children,
  maxWidth,
  className = '',
  title,
  showBack,
}: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { globalState, regions, battles } = useMegalocker();
  const { isDesktop, isWeb, isMobile, isSimulatedMobile } = useViewMode();

  const isSubRoute =
    showBack ??
    (location.pathname.startsWith('/region/') ||
      location.pathname === '/settings' ||
      location.pathname === '/tickets' ||
      location.pathname === '/install' ||
      location.pathname === '/natures' ||
      location.pathname === '/abilities');

  const mobileLives = useMemo(() => {
    if (globalState.gameMode === 'unilocker' && globalState.selectedRegionId) {
      const r = regions.find((reg) => reg.id === globalState.selectedRegionId);
      if (r) return r.remainingLives;
    }
    return globalState.totalLives;
  }, [globalState.gameMode, globalState.selectedRegionId, globalState.totalLives, regions]);

  const activeRegionName = useMemo(() => {
    if (globalState.selectedRegionId) {
      return regions.find((r) => r.id === globalState.selectedRegionId)?.name || '';
    }
    const current = regions.find((r) => {
      const list = battles.filter((b) => b.regionId === r.id);
      return list.length > 0 && list.some((b) => !b.completed);
    });
    return current?.name || '';
  }, [globalState.selectedRegionId, regions, battles]);

  // Atajos de teclado globales (PC / Web) — exactamente los mismos de main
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

      if (e.key === '1') {
        e.preventDefault();
        navigate('/');
      } else if (e.key === '2') {
        e.preventDefault();
        navigate(
          globalState.gameMode === 'unilocker' && globalState.selectedRegionId
            ? `/region/${globalState.selectedRegionId}`
            : '/regions'
        );
      } else if (e.key === '3') {
        e.preventDefault();
        navigate('/referencia');
      } else if (e.key === '4') {
        e.preventDefault();
        navigate('/team');
      } else if (e.key === '5') {
        e.preventDefault();
        navigate('/graveyard');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, globalState.gameMode, globalState.selectedRegionId]);

  const resolvedMaxWidth =
    maxWidth ||
    (isDesktop ? 'max-w-7xl' : isWeb ? 'max-w-5xl' : 'max-w-md');

  // ── SHELL 1: PC ESCRITORIO (Sidebar fija 260px + lienzo workstation amplio) ──
  if (isDesktop) {
    return (
      <div className="min-h-screen bg-background relative overflow-x-hidden selection:bg-primary/30">
        <DesktopSidebar />

        <div className="pl-[260px] min-h-screen flex flex-col">
          {(isSubRoute || title) && (
            <header className="sticky top-0 z-30 h-14 px-6 border-b border-white/[0.07] bg-[#08080c]/90 backdrop-blur-xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                {isSubRoute && (
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/[0.1] bg-[#121218] text-muted-foreground hover:text-white hover:border-primary/40 transition-colors text-xs font-semibold cursor-pointer"
                    aria-label="Volver"
                  >
                    <ArrowLeft size={14} />
                    <span>Volver</span>
                  </button>
                )}
                {title && (
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest truncate">
                    {title}
                  </span>
                )}
              </div>
              <OnlineStatusIndicator className="relative" />
            </header>
          )}

          <main className={cn('relative mx-auto w-full flex-1 px-6 py-6', resolvedMaxWidth, className)}>
            {children}
          </main>
        </div>
      </div>
    );
  }

  // ── SHELL 2: NAVEGADOR WEB (Top Navbar Horizontal sin sidebar ni dock) ──
  if (isWeb) {
    return (
      <div className="min-h-screen bg-background relative overflow-x-hidden flex flex-col selection:bg-primary/30">
        <WebTopNav />

        {(isSubRoute || title) && (
          <div className="w-full border-b border-white/[0.06] bg-[#0c0c11]/70">
            <div className={cn('mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-3', resolvedMaxWidth)}>
              <div className="flex items-center gap-2.5 min-w-0">
                {isSubRoute && (
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#14141b] border border-white/[0.08] text-muted-foreground hover:text-white hover:border-primary/40 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={13} />
                    <span>Volver</span>
                  </button>
                )}
                {title && (
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider truncate">
                    {title}
                  </span>
                )}
              </div>
              <OnlineStatusIndicator className="relative" />
            </div>
          </div>
        )}

        <main className={cn('relative mx-auto w-full flex-1 px-4 sm:px-6 py-5', resolvedMaxWidth, className)}>
          {children}
        </main>
      </div>
    );
  }

  // ── SHELL 3: CELULAR / MÓVIL (Micro-header táctil + Dock flotante inferior) ──
  return (
    <div
      className={cn(
        'min-h-screen bg-[#040406] relative overflow-x-hidden selection:bg-primary/30',
        isSimulatedMobile && 'py-0 sm:py-4 px-0 sm:px-4 flex flex-col items-center'
      )}
    >
      {/* Barra de retorno rápido solo cuando se previsualiza Móvil desde PC */}
      {isSimulatedMobile && (
        <div className="mb-3 flex items-center justify-between gap-3 w-full max-w-[430px] px-3 py-2 rounded-2xl bg-[#111116] border border-white/[0.1]">
          <span className="text-[11px] font-semibold text-muted-foreground">
            Vista Celular <strong className="text-primary">(430px)</strong>
          </span>
          <ViewModeSwitcher compact />
        </div>
      )}

      <div
        className={cn(
          'w-full min-h-screen bg-background flex flex-col relative',
          isSimulatedMobile &&
            'max-w-[430px] rounded-[32px] border-2 border-white/[0.12] shadow-[0_24px_80px_rgba(0,0,0,0.9)] overflow-x-clip'
        )}
      >
        {/* Micro-header táctil de Celular (52px) */}
        <header
          className={cn(
            'sticky top-0 z-40 h-[52px] px-3 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/[0.08] flex items-center justify-between gap-2 pt-[env(safe-area-inset-top,0px)]',
            isSimulatedMobile && 'rounded-t-[30px]'
          )}
        >
          <div className="flex items-center gap-2 min-w-0">
            {isSubRoute ? (
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#14141b] border border-white/[0.1] text-white/90 text-xs font-semibold active:scale-95 cursor-pointer"
                aria-label="Volver"
              >
                <ArrowLeft size={14} />
                <span>Volver</span>
              </button>
            ) : (
              <Link to="/" className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg gradient-crimson flex items-center justify-center shrink-0">
                  <Zap size={14} className="text-white" />
                </div>
                <span className="font-display font-extrabold text-sm text-white truncate">
                  Megalocker
                </span>
                <span className="text-[10px] font-mono text-primary/90 font-bold">
                  v{APP_VERSION}
                </span>
              </Link>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#14141b] border border-white/[0.08] text-xs font-bold font-mono text-white tabular-nums">
              <Heart size={12} className="text-primary fill-primary" />
              {mobileLives}
            </span>
            {activeRegionName && !isSubRoute && (
              <span className="hidden xs:inline-block px-2 py-1 rounded-lg bg-[#14141b] border border-white/[0.07] text-[11px] font-medium text-muted-foreground max-w-[82px] truncate">
                {activeRegionName}
              </span>
            )}
            <HudLauncherButton />
            <Link
              to="/settings"
              aria-label="Ajustes"
              className={cn(
                'p-1.5 rounded-xl border transition-colors',
                location.pathname === '/settings'
                  ? 'bg-primary/15 text-primary border-primary/40'
                  : 'bg-[#14141b] text-muted-foreground border-white/[0.08] hover:text-white'
              )}
            >
              <Settings size={16} />
            </Link>
          </div>
        </header>

        {/* Contenido móvil 1 columna con espacio seguro para el Dock */}
        <main className={cn('relative mx-auto w-full flex-1 px-3 pt-3 pb-24', resolvedMaxWidth, className)}>
          {children}
        </main>

        {/* Dock Flotante Inferior Exclusivo de Celular */}
        <BottomNav />
      </div>
    </div>
  );
}
