import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, User, Calendar } from 'lucide-react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { ALL_TROPHIES } from '@/data/trophies';
import { cn } from '@/lib/utils';

interface FriendProfile {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  friend_code: string | null;
  created_at: string;
}

export default function FriendProfilePage() {
  const { friendId } = useParams<{ friendId: string }>();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<FriendProfile | null>(null);
  const [trophies, setTrophies] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!friendId) return;
    (async () => {
      setLoading(true);
      const [{ data: prof }, { data: troph }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', friendId).maybeSingle(),
        supabase.from('user_trophies').select('trophy_id').eq('user_id', friendId),
      ]);
      setProfile(prof as FriendProfile | null);
      setTrophies(new Set((troph ?? []).map(t => t.trophy_id)));
      setLoading(false);
    })();
  }, [friendId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-muted-foreground">Cargando perfil...</div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-4">
        <p className="text-muted-foreground">Entrenador no encontrado</p>
        <Button onClick={() => navigate(-1)}>Volver</Button>
      </div>
    );
  }

  const totalUnlocked = trophies.size;
  const totalAvailable = ALL_TROPHIES.length;
  const milestoneCount = ALL_TROPHIES.filter(t => t.category === 'milestone' && trophies.has(t.id)).length;
  const megaCount = ALL_TROPHIES.filter(t => t.category === 'megalocker_complete' && trophies.has(t.id)).length;
  const uniCount = ALL_TROPHIES.filter(t => t.category === 'region_unilocker' && trophies.has(t.id)).length;

  const displayName = profile.display_name ?? 'Entrenador';
  const joined = new Date(profile.created_at).toLocaleDateString('es', { year: 'numeric', month: 'short' });

  return (
    <div className="min-h-screen p-4 pb-24 max-w-2xl mx-auto space-y-5">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 pt-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}><ArrowLeft size={18} /></Button>
        <h1 className="font-display text-2xl font-bold flex-1">Perfil público</h1>
      </motion.div>

      {/* Header card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
        <div className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-4xl font-bold flex-shrink-0">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-display text-2xl font-bold truncate">{displayName}</h2>
            {profile.bio && <p className="text-sm text-muted-foreground mt-1">{profile.bio}</p>}
            <div className="flex flex-wrap gap-2 mt-2">
              {profile.friend_code && <Badge variant="outline" className="font-mono text-[10px]">{profile.friend_code}</Badge>}
              <Badge variant="secondary" className="gap-1 text-[10px]"><Calendar size={10} /> Desde {joined}</Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-4 gap-2">
        <StatBox label="Total" value={`${totalUnlocked}/${totalAvailable}`} color="text-primary" />
        <StatBox label="Hitos" value={milestoneCount} color="text-warning" />
        <StatBox label="Mega" value={megaCount} color="text-accent" />
        <StatBox label="Uni" value={uniCount} color="text-success" />
      </motion.div>

      {/* Trophy grid */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-4 space-y-3">
        <div className="flex items-center gap-2">
          <Trophy size={18} className="text-warning" />
          <h2 className="font-display font-semibold">Trofeos desbloqueados</h2>
        </div>
        {totalUnlocked === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-6">Aún no ha desbloqueado ningún trofeo</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {ALL_TROPHIES.filter(t => trophies.has(t.id)).map(t => (
              <div key={t.id} className="p-3 rounded-lg border border-warning/40 bg-warning/10">
                <div className="text-2xl mb-1">{t.icon}</div>
                <div className="text-xs font-semibold leading-tight">{t.name}</div>
                <div className="text-[10px] text-muted-foreground mt-1 leading-snug line-clamp-2">{t.description}</div>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

function StatBox({ label, value, color }: { label: string; value: number | string; color: string }) {
  return (
    <div className="rounded-xl border border-border/40 p-3 text-center bg-muted/20">
      <div className={cn('font-display font-bold text-lg', color)}>{value}</div>
      <div className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">{label}</div>
    </div>
  );
}
