import { ReactNode, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Settings, ArrowLeft, Zap } from 'lucide-react';
import { BottomNav } from './BottomNav';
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
  maxWidth = 'max-w-xl md:max-w-3xl lg:max-w-5xl', 
  className = '',
  title,
  showBack
}: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { globalState } = useMegalocker();

  const isSubRoute = showBack ?? (
    location.pathname.startsWith('/region/') || 
    location.pathname === '/settings' || 
    location.pathname === '/tickets' || 
    location.pathname === '/install' ||
    location.pathname === '/natures' ||
    location.pathname === '/abilities'
  );

  const modeBadge = globalState.gameMode === 'unilocker' ? 'Unilocker' : 'Megalocker';
  // Atajos de Teclado Globales (PC) para Speedrunners (Maxi)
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
        navigate(globalState.gameMode === 'unilocker' && globalState.selectedRegionId ? `/region/${globalState.selectedRegionId}` : '/regions');
      } else if (e.key === '3') {
        e.preventDefault();
        navigate('/pokedex');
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
      {/* Barra Superior Unificada (AppHeader) */}
      <header className="fixed top-0 left-0 right-0 z-40 h-14 backdrop-blur-xl bg-background/80 border-b border-white/5 pt-[env(safe-area-inset-top,0px)] transition-all">
        <div className="h-full max-w-5xl mx-auto px-3 sm:px-4 flex items-center justify-between gap-3">
          
          {/* Lado Izquierdo: Volver en subrutas o Logotipo en raíz */}
          <div className="flex items-center gap-2">
            {isSubRoute ? (
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/5 bg-white/5 text-muted-foreground hover:text-foreground hover:border-white/20 transition-all text-xs font-semibold active:scale-95 cursor-pointer"
                aria-label="Volver"
              >
                <ArrowLeft size={15} />
                <span>Volver</span>
              </button>
            ) : (
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-xl gradient-gold flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform shrink-0">
                  <Zap size={15} className="text-primary-foreground" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-black text-sm tracking-tight bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
                      Megalocker
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-primary/10 text-primary font-mono font-bold">
                      v{APP_VERSION}
                    </span>
                  </div>
                </div>
              </Link>
            )}
          </div>

          {/* Centro: Título contextual o Chip del Modo */}
          <div className="hidden sm:flex items-center gap-2">
            {title ? (
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                {title}
              </span>
            ) : (
              <span className="text-[11px] font-semibold text-muted-foreground/75 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/5">
                Modo: <strong className="text-primary">{modeBadge}</strong>
              </span>
            )}
          </div>

          {/* Lado Derecho: Estado Online + Mini-HUD + Ajustes */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <OnlineStatusIndicator className="relative" />
            <HudLauncherButton />

            <Link 
              to="/settings" 
              aria-label="Ajustes"
              title="Ajustes"
              className={cn(
                "p-2 rounded-xl border border-white/5 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all duration-300 glass-panel active:scale-95",
                location.pathname === '/settings' && "text-primary border-primary/40 bg-primary/10"
              )}
            >
              <Settings size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Contenido Principal con separación superior y relleno responsivo */}
      <main className={cn(
        "relative pt-16 pb-28 mx-auto min-h-screen flex flex-col",
        maxWidth,
        className
      )}>
        {children}
      </main>

      {/* Barra de Navegación Inferior */}
      <div className="relative z-50">
        <BottomNav />
      </div>
    </div>
  );
}
