import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Smartphone, CheckCircle2, Share, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPage() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Check if iOS
    const isIOSDevice = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(isIOSDevice);

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  };

  if (isInstalled) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <CheckCircle2 className="w-20 h-20 text-success mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">¡App Instalada!</h1>
          <p className="text-muted-foreground">
            Ya puedes usar Megalocker Tracker desde tu pantalla de inicio
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 pb-24">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-md mx-auto space-y-6"
      >
        {/* Header */}
        <div className="text-center pt-8">
          <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-primary/20 flex items-center justify-center">
            <Smartphone className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Instalar Megalocker Tracker
          </h1>
          <p className="text-muted-foreground">
            Instala la app para acceso rápido y uso offline
          </p>
        </div>

        {/* Benefits */}
        <Card className="bg-card/50 border-border/50">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
              <span className="text-foreground">Funciona 100% offline</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
              <span className="text-foreground">Acceso rápido desde tu pantalla</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
              <span className="text-foreground">Sin anuncios ni suscripciones</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
              <span className="text-foreground">Tus datos se guardan localmente</span>
            </div>
          </CardContent>
        </Card>

        {/* Install Button or Instructions */}
        {deferredPrompt ? (
          <Button
            onClick={handleInstall}
            size="lg"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Download className="w-5 h-5 mr-2" />
            Instalar App
          </Button>
        ) : isIOS ? (
          <Card className="bg-accent/10 border-accent/30">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-3">
                Instrucciones para iOS:
              </h3>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">1</span>
                  <span>Toca el botón <Share className="w-4 h-4 inline text-primary" /> Compartir en Safari</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">2</span>
                  <span>Desliza hacia abajo y selecciona "Añadir a pantalla de inicio"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">3</span>
                  <span>Toca "Añadir" para confirmar</span>
                </li>
              </ol>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-accent/10 border-accent/30">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-3">
                Instrucciones para Android:
              </h3>
              <ol className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">1</span>
                  <span>Toca el menú <MoreVertical className="w-4 h-4 inline text-primary" /> en Chrome</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">2</span>
                  <span>Selecciona "Instalar app" o "Añadir a pantalla de inicio"</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">3</span>
                  <span>Confirma la instalación</span>
                </li>
              </ol>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
