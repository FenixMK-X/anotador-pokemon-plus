import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { User, Trophy, LogIn, LogOut, Cloud, CloudOff, Edit3, Save, X, Users, Copy, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useTrophies } from '@/hooks/useTrophies';
import { useFriends } from '@/hooks/useFriends';
import { ALL_TROPHIES, Trophy as TrophyDef } from '@/data/trophies';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const LOCAL_NAME_KEY = 'megalocker-local-name';

export default function ProfilePage() {
  const { user, profile, signOut, updateProfile, loading } = useAuth();
  const { unlocked, getCount } = useTrophies();
  const { accepted, incomingPending } = useFriends();

  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.display_name ?? localStorage.getItem(LOCAL_NAME_KEY) ?? 'Entrenador');
  const [bio, setBio] = useState(profile?.bio ?? '');
  const [saving, setSaving] = useState(false);

  // Sync state when profile loads
  useState(() => {
    if (profile) {
      setDisplayName(profile.display_name ?? '');
      setBio(profile.bio ?? '');
    }
  });

  const handleSave = async () => {
    setSaving(true);
    if (user) {
      const { error } = await updateProfile({ display_name: displayName, bio });
      if (error) toast.error('Error al guardar', { description: error.message });
      else toast.success('Perfil actualizado');
    } else {
      localStorage.setItem(LOCAL_NAME_KEY, displayName);
      toast.success('Perfil local guardado');
    }
    setSaving(false);
    setEditing(false);
  };

  const handleSignOut = async () => {
    await signOut();
    toast.success('Sesión cerrada');
  };

  // Group trophies
  const grouped = useMemo(() => {
    return {
      milestones: ALL_TROPHIES.filter(t => t.category === 'milestone'),
      megalocker: ALL_TROPHIES.filter(t => t.category === 'megalocker_complete'),
      unilocker: ALL_TROPHIES.filter(t => t.category === 'region_unilocker'),
    };
  }, []);

  const totalUnlocked = unlocked.size;
  const totalAvailable = ALL_TROPHIES.length;

  const currentName = user
    ? (profile?.display_name ?? user.email?.split('@')[0] ?? 'Entrenador')
    : (localStorage.getItem(LOCAL_NAME_KEY) ?? 'Entrenador');

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="pt-4">
          <div className="flex items-center gap-3 mb-2">
            <User className="text-primary" size={28} />
            <h1 className="font-display text-2xl font-bold">Perfil</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Tu identidad de entrenador y vitrina de trofeos
          </p>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-5 space-y-4"
        >
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-3xl flex-shrink-0">
              {currentName.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              {editing ? (
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="name">Nombre</Label>
                    <Input id="name" value={displayName} onChange={e => setDisplayName(e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea id="bio" value={bio} onChange={e => setBio(e.target.value)} rows={2} placeholder="Una frase sobre ti..." />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleSave} disabled={saving}>
                      <Save size={14} className="mr-1" /> Guardar
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => setEditing(false)}>
                      <X size={14} className="mr-1" /> Cancelar
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-display text-xl font-bold truncate">{currentName}</h2>
                    {user ? (
                      <Badge variant="secondary" className="gap-1"><Cloud size={12} /> Sincronizado</Badge>
                    ) : (
                      <Badge variant="outline" className="gap-1"><CloudOff size={12} /> Local</Badge>
                    )}
                  </div>
                  {(profile?.bio || bio) && (
                    <p className="text-sm text-muted-foreground mt-1">{profile?.bio ?? bio}</p>
                  )}
                  {user && <p className="text-xs text-muted-foreground mt-1">{user.email}</p>}
                </>
              )}
            </div>
            {!editing && (
              <Button size="icon" variant="ghost" onClick={() => setEditing(true)}>
                <Edit3 size={16} />
              </Button>
            )}
          </div>

          {/* Auth actions */}
          <div className="pt-3 border-t border-border/40">
            {user ? (
              <div className="space-y-2">
                {profile?.friend_code && (
                  <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30 border border-border/40">
                    <div>
                      <div className="text-[10px] text-muted-foreground uppercase tracking-wider">Código de amigo</div>
                      <div className="font-mono font-bold text-primary tracking-widest">{profile.friend_code}</div>
                    </div>
                    <Button size="icon" variant="ghost" onClick={() => { navigator.clipboard.writeText(profile.friend_code!); toast.success('Copiado'); }}>
                      <Copy size={14} />
                    </Button>
                  </div>
                )}
                <Button variant="outline" size="sm" onClick={handleSignOut} className="w-full">
                  <LogOut size={14} className="mr-2" /> Cerrar sesión
                </Button>
              </div>
            ) : (
              <Link to="/auth">
                <Button variant="default" size="sm" className="w-full">
                  <LogIn size={14} className="mr-2" /> Iniciar sesión para sincronizar
                </Button>
              </Link>
            )}
          </div>
        </motion.div>

        {/* Friends section */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-lg flex items-center gap-2">
                <Users size={18} className="text-success" />
                Amigos
                <Badge variant="secondary">{accepted.length}</Badge>
                {incomingPending.length > 0 && (
                  <Badge variant="destructive" className="ml-1">{incomingPending.length} nueva{incomingPending.length > 1 ? 's' : ''}</Badge>
                )}
              </h2>
              <Link to="/friends">
                <Button size="sm" variant="ghost" className="gap-1">
                  Gestionar <ChevronRight size={14} />
                </Button>
              </Link>
            </div>

            {accepted.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                Aún no tienes amigos. <Link to="/friends" className="text-primary underline">Añadir uno</Link>
              </p>
            ) : (
              <div className="space-y-2">
                {accepted.map(f => (
                  <div key={f.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/30 border border-border/40">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold flex-shrink-0">
                      {(f.profile.display_name ?? '?').charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm truncate">{f.profile.display_name ?? 'Sin nombre'}</div>
                      {f.profile.bio && <div className="text-[11px] text-muted-foreground truncate">{f.profile.bio}</div>}
                    </div>
                    <Badge variant="outline" className="text-[9px] font-mono">{f.profile.friend_code}</Badge>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}

        {/* Trophies summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-4"
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold text-lg flex items-center gap-2">
              <Trophy size={18} className="text-warning" />
              Trofeos
            </h2>
            <Badge variant="secondary" className="font-mono">
              {totalUnlocked} / {totalAvailable}
            </Badge>
          </div>

          <div className="w-full h-2 bg-muted rounded-full overflow-hidden mb-4">
            <div
              className="h-full bg-gradient-to-r from-warning to-primary transition-all"
              style={{ width: `${(totalUnlocked / totalAvailable) * 100}%` }}
            />
          </div>

          <Tabs defaultValue="milestones">
            <TabsList className="grid grid-cols-3 mb-3">
              <TabsTrigger value="milestones" className="text-xs">Hitos</TabsTrigger>
              <TabsTrigger value="megalocker" className="text-xs">Mega</TabsTrigger>
              <TabsTrigger value="unilocker" className="text-xs">Uni</TabsTrigger>
            </TabsList>

            <TabsContent value="milestones">
              <TrophyGrid trophies={grouped.milestones} unlocked={unlocked} getCount={getCount} />
            </TabsContent>
            <TabsContent value="megalocker">
              <TrophyGrid trophies={grouped.megalocker} unlocked={unlocked} getCount={getCount} />
            </TabsContent>
            <TabsContent value="unilocker">
              <TrophyGrid trophies={grouped.unilocker} unlocked={unlocked} getCount={getCount} />
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </Layout>
  );
}

function TrophyGrid({ trophies, unlocked, getCount }: { trophies: TrophyDef[]; unlocked: Set<string>; getCount: (id: string) => number }) {
  return (
    <div className="grid grid-cols-2 gap-2 max-h-[400px] overflow-y-auto pr-1">
      {trophies.map(t => {
        const got = unlocked.has(t.id);
        const count = getCount(t.id);
        return (
          <div
            key={t.id}
            className={cn(
              'relative p-3 rounded-lg border transition-all',
              got
                ? 'bg-warning/10 border-warning/40 shadow-sm'
                : 'bg-muted/30 border-border/40 opacity-60 grayscale'
            )}
          >
            {got && count > 1 && (
              <span className="absolute top-1.5 right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-warning text-warning-foreground text-[10px] font-bold flex items-center justify-center border border-background">
                ×{count}
              </span>
            )}
            <div className="text-2xl mb-1">{got ? t.icon : '🔒'}</div>
            <div className="text-xs font-semibold leading-tight">{t.name}</div>
            <div className="text-[10px] text-muted-foreground mt-1 leading-snug">{t.description}</div>
            {t.difficulty && (
              <Badge variant="outline" className="mt-1 text-[9px] h-4 px-1">
                {t.difficulty === 'marco' ? 'Marco' : 'Normal'}
              </Badge>
            )}
          </div>
        );
      })}
    </div>
  );
}
