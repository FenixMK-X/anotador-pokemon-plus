import { NavLink, useLocation } from 'react-router-dom';
import {
  Home,
  Map,
  BookOpen,
  Ghost,
  Users,
  Swords,
  UserCheck,
  Settings,
  Zap,
  Cloud,
  CloudOff,
  RefreshCw,
  LogIn,
  Monitor,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { APP_VERSION } from '@/lib/version';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useAuth } from '@/contexts/AuthContext';
import { HudLauncherButton } from '@/components/hud/HudLauncherButton';

interface DesktopSidebarProps {
  onOpenAccount: () => void;
}

export function DesktopSidebar({ onOpenAccount }: DesktopSidebarProps) {
  const location = useLocation();
  const { globalState } = useMegalocker();
  const { user, isOnline, syncStatus, isSupabaseReady, returnToSlotHub } = useAuth();

  const isUnilocker = globalState.gameMode === 'unilocker';
  const regionPath = isUnilocker && globalState.selectedRegionId ? `/region/${globalState.selectedRegionId}` : '/regions';

  const navItems = [
    { path: '/', icon: Home, label: 'Inicio', shortcut: '1', visible: true },
    { path: regionPath, icon: Map, label: isUnilocker ? 'Mi Región' : 'Regiones', shortcut: '2', visible: true },
    { path: '/referencia', icon: BookOpen, label: 'Pokédex', shortcut: '3', visible: true },
    { path: '/team', icon: Users, label: 'Equipo', shortcut: '4', visible: true },
    { path: '/combat', icon: Swords, label: 'Combate', shortcut: '5', visible: globalState.enableCombat !== false },
    { path: '/graveyard', icon: Ghost, label: 'Cementerio', shortcut: '6', visible: true },
    { path: '/friends', icon: UserCheck, label: 'Amigos', shortcut: '7', visible: true },
    { path: '/settings', icon: Settings, label: 'Ajustes', shortcut: '', visible: true },
  ].filter((item) => item.visible);

  const syncLabel = !isOnline
    ? 'Offline (local)'
    : syncStatus === 'syncing'
      ? 'Sincronizando...'
      : syncStatus === 'synced'
        ? 'Nube al día'
        : isSupabaseReady
          ? 'Nube lista'
          : 'Local multi-cuenta';

  return (
    <aside
      aria-label="Navegación de Escritorio"
      className="hidden lg:flex fixed inset-y-0 left-0 z-40 w-[260px] flex-col border-r border-white/10 bg-[#080d18]/95 backdrop-blur-2xl"
    >
      {/* Cabecera de marca */}
      <div className="p-5 border-b border-white/5 space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl gradient-gold flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
            <Zap size={19} className="text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-display font-black text-base tracking-tight bg-gradient-to-r from-white to-primary bg-clip-text text-transparent">
                Megalocker
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/15 text-primary font-mono font-bold">
                v{APP_VERSION}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground mt-0.5">
              <Monitor size={11} className="text-accent" />
              <span>Vista Escritorio • {isUnilocker ? 'Unilocker' : 'Megalocker'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navegación principal */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (item.path === '/regions' && location.pathname.startsWith('/region/'));

          return (
            <NavLink
              key={item.path}
              to={item.path}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 group',
                isActive
                  ? 'bg-primary/15 text-primary border border-primary/25 shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.04] border border-transparent'
              )}
            >
              <span className="flex items-center gap-3 min-w-0">
                <item.icon
                  size={18}
                  className={cn(
                    'shrink-0 transition-transform duration-200',
                    isActive ? 'text-primary scale-105' : 'text-muted-foreground group-hover:text-foreground'
                  )}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.shortcut && (
                <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-white/5 text-muted-foreground/70 border border-white/5">
                  {item.shortcut}
                </kbd>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Pie del sidebar: Cambiar partida + Mini-HUD + Tarjeta de Cuenta y Nube */}
      <div className="p-3.5 border-t border-white/5 space-y-2.5">
        <button
          type="button"
          onClick={returnToSlotHub}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
        >
          <Layers size={15} className="text-primary" />
          <span>Mis Partidas (Cambiar / Nueva)</span>
        </button>

        <div className="flex items-center justify-between gap-2 px-1">
          <span className="text-[11px] font-semibold text-muted-foreground">Herramienta PC</span>
          <HudLauncherButton />
        </div>

        <button
          type="button"
          onClick={onOpenAccount}
          className="w-full text-left rounded-2xl p-3 bg-white/[0.03] hover:bg-white/[0.06] border border-white/10 hover:border-primary/30 transition-all cursor-pointer group"
        >
          {user ? (
            <div className="flex items-center gap-3">
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${user.avatarDexId}.png`}
                alt={user.username}
                className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 object-contain p-0.5 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-foreground truncate">@{user.username}</p>
                <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                  {!isOnline ? (
                    <CloudOff size={11} className="text-amber-400" />
                  ) : syncStatus === 'syncing' ? (
                    <RefreshCw size={11} className="animate-spin text-primary" />
                  ) : (
                    <Cloud size={11} className="text-emerald-400" />
                  )}
                  <span className="truncate">{syncLabel}</span>
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <LogIn size={16} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-foreground group-hover:text-primary transition-colors">
                  Iniciar sesión / Nube
                </p>
                <p className="text-[10px] text-muted-foreground truncate">
                  Modo Invitado (100% offline)
                </p>
              </div>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
