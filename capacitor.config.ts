import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.farmai.app',
  appName: 'FarmAI',
  webDir: 'dist',
  server: {
    url: 'https://f20b8cb7-1999-4571-8aa8-9ec363399f88.lovableproject.com?forceHideBadge=true',
    cleartext: true,
  },
};

export default config;
