import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.30ff756db4c548e99f1cc809b44c3f84',
  appName: 'Megalocker Tracker',
  webDir: 'dist',
  server: {
    // Hot-reload desde el sandbox de Lovable (para desarrollo)
    // Comenta estas líneas para producción/APK final
    url: 'https://30ff756d-b4c5-48e9-9f1c-c809b44c3f84.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  android: {
    backgroundColor: '#0F172A',
    allowMixedContent: true
  }
};

export default config;
