import { Capacitor, registerPlugin } from '@capacitor/core';

const isNative = () => Capacitor.isNativePlatform();

// Coincide con lo que devuelve FileAccessPlugin.java (name + mtime en ms).
export interface FileInfo {
  name: string;
  mtime?: number;
}

export interface FileAccessPlugin {
  checkPermission(): Promise<{ hasPermission: boolean }>;
  requestPermission(): Promise<void>;
  writeFile(options: { path: string, data: string }): Promise<void>;
  readFile(options: { path: string }): Promise<{ data: string }>;
  deleteFile(options: { path: string }): Promise<void>;
  listFiles(options: { path: string }): Promise<{ files: FileInfo[] }>;
}

const FileAccess = registerPlugin<FileAccessPlugin>('FileAccess');

export const fileAccess = {
  async checkPermission() {
    if (!isNative()) return { hasPermission: true };
    try {
      return await FileAccess.checkPermission();
    } catch {
      return { hasPermission: true };
    }
  },
  async requestPermission() {
    if (!isNative()) return;
    try {
      await FileAccess.requestPermission();
    } catch (e) {
      console.warn("Could not request file access permission", e);
    }
  },
  async writeFile(path: string, data: string) {
    if (!isNative()) return;
    await FileAccess.writeFile({ path, data });
  },
  async readFile(path: string) {
    if (!isNative()) return { data: null };
    return await FileAccess.readFile({ path });
  },
  async deleteFile(path: string) {
    if (!isNative()) return;
    await FileAccess.deleteFile({ path });
  },
  async listFiles(path: string) {
    if (!isNative()) return { files: [] };
    return await FileAccess.listFiles({ path });
  }
};
