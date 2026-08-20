import { registerPlugin } from '@capacitor/core';
import { isNativePlatform } from './nativeSaveManager';

export interface FileAccessPlugin {
  checkPermission(): Promise<{ hasPermission: boolean }>;
  requestPermission(): Promise<void>;
  writeFile(options: { path: string, data: string }): Promise<void>;
  readFile(options: { path: string }): Promise<{ data: string }>;
  deleteFile(options: { path: string }): Promise<void>;
  listFiles(options: { path: string }): Promise<{ files: any[] }>;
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
  },
  async writeFile(path: string, data: string) {
    if (!isNativePlatform()) return;
    await FileAccess.writeFile({ path, data });
  },
  async readFile(path: string) {
    if (!isNativePlatform()) return { data: null };
    return await FileAccess.readFile({ path });
  },
  async deleteFile(path: string) {
    if (!isNativePlatform()) return;
    await FileAccess.deleteFile({ path });
  },
  async listFiles(path: string) {
    if (!isNativePlatform()) return { files: [] };
    return await FileAccess.listFiles({ path });
  }
};
