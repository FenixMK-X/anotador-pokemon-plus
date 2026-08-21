import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.megalocker.tracker',
  appName: 'Megalocker Tracker',
  webDir: 'dist',
  // Sin bloque "server": la app carga desde los archivos locales dentro del APK (100% offline)
  android: {
    backgroundColor: '#0F172A',
  },
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
  }
};

export default config;
