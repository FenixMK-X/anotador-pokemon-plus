import { useState, useEffect, useCallback } from 'react';
import { Layout } from '@/components/Layout';
import { useAuth } from '@/contexts/AuthContext';
import { AccountModal } from '@/components/account/AccountModal';
import {
  listFriends,
  sendFriendRequest,
  respondFriendRequest,
  removeFriend,
  type FriendEntry,
} from '@/lib/friendsService';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import {
  Users,
  UserPlus,
  Copy,
  Check,
  Heart,
  MapPin,
  Trash2,
  CheckCircle2,
  XCircle,
  Cloud,
  RefreshCw,
} from 'lucide-react';

export default function FriendsPage() {
  const { user, isSupabaseReady } = useAuth();
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [friends, setFriends] = useState<FriendEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'accepted' | 'pending'>('accepted');

  const refreshFriends = useCallback(async () => {
    if (!user) {
      setFriends([]);
      return;
    }
    setLoading(true);
    try {
      const list = await listFriends(user.id);
      setFriends(list);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void refreshFriends();
  }, [refreshFriends]);

  const acceptedFriends = friends.filter((f) => f.status === 'accepted');
  const pendingFriends = friends.filter((f) => f.status === 'pending');

  const handleAddFriend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setAccountModalOpen(true);
      return;
    }
    setSending(true);
    try {
      const res = await sendFriendRequest(user.id, searchQuery);
      if (res.ok) {
        toast.success(res.message);
        setSearchQuery('');
        await refreshFriends();
      } else {
        toast.error(res.message);
      }
    } finally {
      setSending(false);
    }
  };

  const handleRespond = async (id: string, accept: boolean) => {
    if (!user) return;
    const ok = await respondFriendRequest(user.id, id, accept);
    if (ok) {
      toast.success(accept ? 'Solicitud aceptada' : 'Solicitud rechazada');
      await refreshFriends();
    }
  };

  const handleRemove = async (id: string) => {
    if (!user) return;
    const ok = await removeFriend(user.id, id);
    if (ok) {
      toast.success('Amigo eliminado de tu lista');
      await refreshFriends();
    }
  };

  const handleCopyCode = () => {
    if (!user) return;
    navigator.clipboard.writeText(user.friendCode);
    setCopied(true);
    toast.success(`Código ${user.friendCode} copiado`);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Layout maxWidth="max-w-xl md:max-w-4xl lg:max-w-6xl" title="Amigos">
      <div className="space-y-6 pb-8">
        {/* Cabecera */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold flex items-center gap-2.5">
              <Users className="text-primary" size={26} />
              Amigos y Progreso
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Agregá entrenadores por @usuario o código y seguí sus runs en tiempo real.
            </p>
          </div>
          {user && (
            <Button
              variant="outline"
              size="sm"
              onClick={refreshFriends}
              disabled={loading}
              className="rounded-xl border-white/10 bg-white/5 hover:bg-white/10 gap-2 w-fit cursor-pointer"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
              Actualizar
            </Button>
          )}
        </div>

        {/* Layout Dual: 1 columna en móvil, 12 columnas (4 + 8) en PC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Columna izquierda: Tu tarjeta + Agregar amigo */}
          <div className="lg:col-span-4 space-y-4">
            {user ? (
              <div className="glass-card-elevated rounded-3xl p-5 border border-white/10 space-y-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${user.avatarDexId}.png`}
                    alt={user.username}
                    className="w-14 h-14 rounded-2xl bg-black/40 border border-white/10 object-contain p-1"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-extrabold text-lg truncate">@{user.username}</p>
                    <p className="text-xs text-muted-foreground">Tu código de amigo</p>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-primary/15 border border-primary/30 text-xs font-mono font-bold text-primary hover:bg-primary/25 transition-colors cursor-pointer"
                    >
                      <span>{user.friendCode}</span>
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                    </button>
                  </div>
                </div>

                {!isSupabaseReady && (
                  <p className="text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-xl p-2.5">
                    Vista previa local activa. Al configurar Supabase en <code>.env.local</code>, tus amigos se sincronizan online entre dispositivos.
                  </p>
                )}
              </div>
            ) : (
              <div className="glass-card-elevated rounded-3xl p-6 border border-primary/25 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary mx-auto">
                  <Cloud size={22} />
                </div>
                <h2 className="font-display font-bold text-lg">Iniciá sesión para usar Amigos</h2>
                <p className="text-xs text-muted-foreground">
                  Tu partida sigue siendo 100% offline. Al vincular una cuenta obtenés tu código de amigo y sincronización PC ↔ Celular.
                </p>
                <Button
                  onClick={() => setAccountModalOpen(true)}
                  className="w-full rounded-2xl gradient-gold text-primary-foreground font-bold cursor-pointer"
                >
                  Iniciar sesión / Crear cuenta
                </Button>
              </div>
            )}

            {/* Formulario agregar amigo */}
            <form onSubmit={handleAddFriend} className="glass-card rounded-3xl p-5 border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                <UserPlus size={16} className="text-accent" />
                Agregar amigo
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="@usuario o código ML-XXXX"
                className="w-full rounded-xl bg-black/40 border border-white/10 px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-accent"
              />
              <Button
                type="submit"
                disabled={sending || !searchQuery.trim()}
                className="w-full rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground font-bold cursor-pointer"
              >
                {sending ? 'Enviando...' : 'Enviar solicitud'}
              </Button>
            </form>
          </div>

          {/* Columna derecha: Lista de amigos y solicitudes */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex rounded-2xl bg-white/[0.04] p-1 border border-white/10">
              <button
                type="button"
                onClick={() => setTab('accepted')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  tab === 'accepted' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Mis Amigos ({acceptedFriends.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('pending')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  tab === 'pending' ? 'bg-accent text-accent-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Solicitudes ({pendingFriends.length})
              </button>
            </div>

            {tab === 'accepted' ? (
              acceptedFriends.length === 0 ? (
                <div className="glass-card rounded-3xl p-10 border border-dashed border-white/10 text-center space-y-2">
                  <Users size={30} className="mx-auto text-muted-foreground/50" />
                  <p className="font-semibold text-sm text-foreground">Todavía no tenés amigos agregados</p>
                  <p className="text-xs text-muted-foreground">
                    Compartí tu código o buscá el @usuario de tus amigos en el panel de al lado.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {acceptedFriends.map((entry) => (
                    <div
                      key={entry.friendshipId}
                      className="glass-card-elevated rounded-3xl p-4 border border-white/10 space-y-3 hover:border-white/20 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${entry.profile.avatarDexId}.png`}
                            alt={entry.profile.username}
                            className="w-11 h-11 rounded-2xl bg-black/40 border border-white/10 object-contain p-1 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-display font-bold text-sm truncate">@{entry.profile.username}</p>
                            <p className="text-[11px] font-mono text-muted-foreground">{entry.profile.friendCode}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemove(entry.friendshipId)}
                          title="Eliminar amigo"
                          className="p-2 rounded-xl text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {entry.snapshot ? (
                        <div className="space-y-2.5 pt-2 border-t border-white/5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-1 text-muted-foreground">
                              <MapPin size={13} className="text-primary" />
                              {entry.snapshot.activeRegionName || 'En aventura'}
                            </span>
                            <span className="inline-flex items-center gap-1 font-bold text-rose-400">
                              <Heart size={13} />
                              {entry.snapshot.remainingLives} vidas
                            </span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                            <div
                              className="h-full rounded-full bg-primary transition-all"
                              style={{ width: `${Math.min(100, entry.snapshot.progressPct)}%` }}
                            />
                          </div>
                          {entry.snapshot.teamPreview.length > 0 && (
                            <div className="flex items-center gap-1 pt-1">
                              {entry.snapshot.teamPreview.slice(0, 6).map((mon, idx) => (
                                <div
                                  key={`${mon.species}-${idx}`}
                                  className="w-9 h-9 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center"
                                  title={`Nv. ${mon.level}`}
                                >
                                  <img
                                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${mon.species}.png`}
                                    alt={`#${mon.species}`}
                                    className="w-8 h-8 object-contain"
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-[11px] text-muted-foreground italic pt-2 border-t border-white/5">
                          Progreso privado o sin sincronizar aún.
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )
            ) : pendingFriends.length === 0 ? (
              <div className="glass-card rounded-3xl p-8 border border-dashed border-white/10 text-center text-xs text-muted-foreground">
                No tenés solicitudes pendientes.
              </div>
            ) : (
              <div className="space-y-3">
                {pendingFriends.map((entry) => (
                  <div
                    key={entry.friendshipId}
                    className="glass-card rounded-2xl p-4 border border-white/10 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${entry.profile.avatarDexId}.png`}
                        alt={entry.profile.username}
                        className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 object-contain"
                      />
                      <div>
                        <p className="font-bold text-sm">@{entry.profile.username}</p>
                        <p className="text-[11px] text-muted-foreground">
                          {entry.direction === 'incoming' ? 'Quiere ser tu amigo' : 'Solicitud enviada'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {entry.direction === 'incoming' && (
                        <Button
                          size="sm"
                          onClick={() => handleRespond(entry.friendshipId, true)}
                          className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white gap-1 cursor-pointer"
                        >
                          <CheckCircle2 size={14} /> Aceptar
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRespond(entry.friendshipId, false)}
                        className="rounded-xl text-red-400 hover:bg-red-500/15 gap-1 cursor-pointer"
                      >
                        <XCircle size={14} /> {entry.direction === 'incoming' ? 'Rechazar' : 'Cancelar'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AccountModal open={accountModalOpen} onClose={() => setAccountModalOpen(false)} />
    </Layout>
  );
}
