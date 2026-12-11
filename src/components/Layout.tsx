import { ReactNode, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Settings, ArrowLeft, Zap } from 'lucide-react';
import { BottomNav } from './BottomNav';
import { DesktopSidebar } from './DesktopSidebar';
import { OnlineStatusIndicator } from './OnlineStatusIndicator';
import { HudLauncherButton } from './hud/HudLauncherButton';
import { APP_VERSION } from '@/lib/version';
import { useMegalocker } from '@/contexts/MegalockerContext';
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
  maxWidth = 'max-w-xl md:max-w-3xl lg:max-w-6xl',
  className = '',
  title,
  showBack,
}: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { globalState } = useMegalocker();

  const isSubRoute =
    showBack ??
    (location.pathname.startsWith('/region/') ||
      location.pathname === '/settings' ||
      location.pathname === '/tickets' ||
      location.pathname === '/install' ||
      location.pathname === '/natures' ||
      location.pathname === '/abilities');

  const modeBadge = globalState.gameMode === 'unilocker' ? 'Unilocker' : 'Megalocker';

  // Atajos de teclado globales (PC) — exactamente los mismos de main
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

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden selection:bg-primary/25">
      {/* Barra lateral fija en PC (>= 1024px) */}
      <DesktopSidebar />

      {/* Barra superior compacta (en PC solo visible si hay botón Volver o título; en móvil siempre visible) */}
      <header
        className={cn(
          'fixed top-0 left-0 lg:left-[236px] right-0 z-40 h-14 backdrop-blur-xl bg-background/85 border-b border-white/[0.06] pt-[env(safe-area-inset-top,0px)] transition-all',
          !isSubRoute && !title && 'lg:hidden'
        )}
      >
        <div className="h-full max-w-6xl mx-auto px-3 sm:px-5 flex items-center justify-between gap-3">
          {/* Izquierda: Volver en subrutas o Marca en móvil */}
          <div className="flex items-center gap-2.5 min-w-0">
            {isSubRoute ? (
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] text-muted-foreground hover:text-foreground hover:border-white/20 transition-colors text-xs font-semibold active:scale-95 cursor-pointer"
                aria-label="Volver"
              >
                <ArrowLeft size={15} />
                <span>Volver</span>
              </button>
            ) : (
              <Link to="/" className="flex lg:hidden items-center gap-2 group">
                <div className="w-8 h-8 rounded-xl gradient-gold flex items-center justify-center shrink-0">
                  <Zap size={15} className="text-primary-foreground" />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-extrabold text-sm tracking-tight text-foreground">
                    Megalocker
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary font-mono font-bold">
                    v{APP_VERSION}
                  </span>
                </div>
              </Link>
            )}
            {title && (
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider truncate">
                {title}
              </span>
            )}
          </div>

          {/* Centro móvil/tablet: Modo */}
          {!title && (
            <div className="hidden sm:flex lg:hidden items-center">
              <span className="text-xs font-medium text-muted-foreground px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
                Modo: <strong className="text-primary">{modeBadge}</strong>
              </span>
            </div>
          )}

          {/* Derecha: Estado Online + Mini-HUD (móvil) + Ajustes (móvil) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <OnlineStatusIndicator className="relative" />
            <div className="lg:hidden">
              <HudLauncherButton />
            </div>
            <Link
              to="/settings"
              aria-label="Ajustes"
              title="Ajustes"
              className={cn(
                'lg:hidden p-2 rounded-xl border border-white/[0.08] text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors bg-white/[0.04]',
                location.pathname === '/settings' && 'text-primary border-primary/40 bg-primary/10'
              )}
            >
              <Settings size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <div className="lg:pl-[236px]">
        <main
          className={cn(
            'relative mx-auto min-h-screen flex flex-col pb-24 lg:pb-10 px-2 sm:px-4',
            isSubRoute || title ? 'pt-16' : 'pt-16 lg:pt-6',
            maxWidth,
            className
          )}
        >
          {children}
        </main>
      </div>

      {/* Barra Inferior Exclusiva Móvil */}
      <BottomNav />
    </div>
  );
}
