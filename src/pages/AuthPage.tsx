import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, LogIn, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export default function AuthPage() {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const [loading, setLoading] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [displayName, setDisplayName] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signIn(loginEmail, loginPassword);
    setLoading(false);
    if (error) toast.error('Error', { description: error.message });
    else {
      toast.success('¡Sesión iniciada!');
      navigate('/profile');
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await signUp(signupEmail, signupPassword, displayName);
    setLoading(false);
    if (error) toast.error('Error', { description: error.message });
    else {
      toast.success('¡Cuenta creada!', { description: 'Revisa tu correo si necesitas confirmar.' });
      navigate('/profile');
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 flex flex-col">
      <Link to="/profile" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft size={18} /> Volver
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full mx-auto flex-1 flex flex-col justify-center"
      >
        <div className="text-center mb-6">
          <h1 className="font-display text-3xl font-bold mb-2">Cuenta Megalocker</h1>
          <p className="text-sm text-muted-foreground">
            Sincroniza tu perfil y trofeos entre dispositivos.
          </p>
        </div>

        <Tabs defaultValue="login" className="glass-card p-4">
          <TabsList className="grid grid-cols-2 mb-4">
            <TabsTrigger value="login">Iniciar sesión</TabsTrigger>
            <TabsTrigger value="signup">Crear cuenta</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <Label htmlFor="li-email">Email</Label>
                <Input id="li-email" type="email" required value={loginEmail} onChange={e => setLoginEmail(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="li-pass">Contraseña</Label>
                <Input id="li-pass" type="password" required value={loginPassword} onChange={e => setLoginPassword(e.target.value)} />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                <LogIn size={16} className="mr-2" />
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-3">
              <div>
                <Label htmlFor="su-name">Nombre</Label>
                <Input id="su-name" required value={displayName} onChange={e => setDisplayName(e.target.value)} placeholder="Entrenador Marco" />
              </div>
              <div>
                <Label htmlFor="su-email">Email</Label>
                <Input id="su-email" type="email" required value={signupEmail} onChange={e => setSignupEmail(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="su-pass">Contraseña</Label>
                <Input id="su-pass" type="password" required minLength={6} value={signupPassword} onChange={e => setSignupPassword(e.target.value)} />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                <UserPlus size={16} className="mr-2" />
                {loading ? 'Creando...' : 'Crear cuenta'}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Tu progreso del reto siempre se guarda localmente. La cuenta solo sincroniza perfil y trofeos.
        </p>
      </motion.div>
    </div>
  );
}
