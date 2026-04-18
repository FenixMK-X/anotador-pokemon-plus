import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Copy, UserPlus, Check, X, Trash2, ArrowLeft, Mail } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useFriends } from '@/hooks/useFriends';
import { toast } from 'sonner';

export default function FriendsPage() {
  const navigate = useNavigate();
  const { user, profile, loading: authLoading } = useAuth();
  const { accepted, incomingPending, outgoingPending, sendRequest, acceptRequest, removeFriend, loading } = useFriends();
  const [code, setCode] = useState('');
  const [sending, setSending] = useState(false);

  const handleCopy = () => {
    if (!profile?.friend_code) return;
    navigator.clipboard.writeText(profile.friend_code);
    toast.success('Código copiado');
  };

  const handleSend = async () => {
    setSending(true);
    const { error } = await sendRequest(code);
    if (error) toast.error(error.message);
    else {
      toast.success('Solicitud enviada');
      setCode('');
    }
    setSending(false);
  };

  const handleAccept = async (id: string) => {
    const { error } = await acceptRequest(id);
    if (error) toast.error(error.message);
    else toast.success('¡Nuevo amigo!');
  };

  const handleRemove = async (id: string, name: string) => {
    const { error } = await removeFriend(id);
    if (error) toast.error(error.message);
    else toast.info(`Eliminado: ${name}`);
  };

  if (authLoading) return null;

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 max-w-sm text-center space-y-4">
          <Users className="text-primary mx-auto" size={40} />
          <div>
            <h2 className="font-display text-xl font-bold">Inicia sesión</h2>
            <p className="text-muted-foreground text-sm mt-1">Necesitas una cuenta para tener amigos y jugar en modo dual.</p>
          </div>
          <div className="flex flex-col gap-2">
            <Link to="/auth"><Button className="w-full">Iniciar sesión</Button></Link>
            <Button variant="ghost" onClick={() => navigate(-1)}>Volver</Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pb-24 max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 pt-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}><ArrowLeft size={18} /></Button>
        <div className="flex-1">
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Users className="text-primary" size={24} />
            Amigos
          </h1>
          <p className="text-muted-foreground text-xs">Conéctate con otros entrenadores</p>
        </div>
      </motion.div>

      {/* My friend code */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Tu código de amigo</div>
            <div className="font-mono font-bold text-2xl tracking-widest text-primary">{profile?.friend_code ?? '...'}</div>
          </div>
          <Button size="sm" variant="outline" onClick={handleCopy} className="gap-2">
            <Copy size={14} /> Copiar
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground">Comparte este código para que otros te añadan.</p>
      </motion.div>

      {/* Add friend */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="glass-card p-4 space-y-3">
        <h2 className="font-display font-semibold flex items-center gap-2"><UserPlus size={16} /> Añadir amigo</h2>
        <div className="flex gap-2">
          <Input
            placeholder="Código (8 caracteres)"
            value={code}
            onChange={e => setCode(e.target.value.toUpperCase())}
            maxLength={8}
            className="font-mono uppercase tracking-widest"
          />
          <Button onClick={handleSend} disabled={sending || code.length !== 8}>Enviar</Button>
        </div>
      </motion.div>

      {/* Incoming requests */}
      {incomingPending.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 space-y-3">
          <h2 className="font-display font-semibold flex items-center gap-2">
            <Mail size={16} /> Solicitudes recibidas
            <Badge variant="secondary">{incomingPending.length}</Badge>
          </h2>
          <div className="space-y-2">
            {incomingPending.map(f => (
              <div key={f.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/30 border border-border/40">
                <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center font-bold">
                  {(f.profile.display_name ?? '?').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{f.profile.display_name ?? 'Sin nombre'}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">{f.profile.friend_code}</div>
                </div>
                <Button size="icon" variant="default" onClick={() => handleAccept(f.id)}><Check size={14} /></Button>
                <Button size="icon" variant="ghost" onClick={() => handleRemove(f.id, f.profile.display_name ?? '')}><X size={14} /></Button>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Friends list */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-4 space-y-3">
        <h2 className="font-display font-semibold flex items-center gap-2">
          <Users size={16} /> Mis amigos
          <Badge variant="secondary">{accepted.length}</Badge>
        </h2>
        {loading ? (
          <p className="text-muted-foreground text-sm">Cargando...</p>
        ) : accepted.length === 0 ? (
          <p className="text-muted-foreground text-sm text-center py-6">Aún no tienes amigos. Comparte tu código.</p>
        ) : (
          <div className="space-y-2">
            {accepted.map(f => (
              <div key={f.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/30 border border-border/40">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center font-bold">
                  {(f.profile.display_name ?? '?').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold truncate">{f.profile.display_name ?? 'Sin nombre'}</div>
                  <div className="text-[10px] text-muted-foreground font-mono">{f.profile.friend_code}</div>
                </div>
                <Button size="icon" variant="ghost" onClick={() => handleRemove(f.id, f.profile.display_name ?? '')}>
                  <Trash2 size={14} className="text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Outgoing pending */}
      {outgoingPending.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-4 space-y-3">
          <h2 className="font-display font-semibold text-sm text-muted-foreground">Pendientes de aceptar</h2>
          <div className="space-y-2">
            {outgoingPending.map(f => (
              <div key={f.id} className="flex items-center gap-3 p-2 rounded-lg bg-muted/20 border border-border/40 opacity-70">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-bold">
                  {(f.profile.display_name ?? '?').charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{f.profile.display_name ?? 'Sin nombre'}</div>
                  <div className="text-[10px] text-muted-foreground">Esperando respuesta...</div>
                </div>
                <Button size="icon" variant="ghost" onClick={() => handleRemove(f.id, f.profile.display_name ?? '')}>
                  <X size={14} />
                </Button>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
