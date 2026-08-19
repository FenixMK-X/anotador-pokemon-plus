import { registerPlugin } from '@capacitor/core';
import { isNativePlatform } from './nativeSaveManager';

export interface FileAccessPlugin {
  checkPermission(): Promise<{ hasPermission: boolean }>;
  requestPermission(): Promise<void>;
}

const FileAccess = registerPlugin<FileAccessPlugin>('FileAccess');

export const fileAccess = {
  async checkPermission() {
    if (!isNativePlatform()) return { hasPermission: true };
    try {
      return await FileAccess.checkPermission();
    } catch {
      return { hasPermission: true };
    }
  },
  async requestPermission() {
    if (!isNativePlatform()) return;
    try {
      await FileAccess.requestPermission();
    } catch (e) {
      console.warn("Could not request file access permission", e);
    }
  }
};
