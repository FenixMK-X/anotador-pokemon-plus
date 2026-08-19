import { registerPlugin } from '@capacitor/core';
import { isNativePlatform } from './nativeSaveManager';

export interface FloatingBubblePlugin {
  checkPermission(): Promise<{ hasPermission: boolean }>;
  requestPermission(): Promise<void>;
  showBubble(options: { lives: number }): Promise<void>;
  hideBubble(): Promise<void>;
  updateLives(options: { lives: number }): Promise<void>;
}

const FloatingBubble = registerPlugin<FloatingBubblePlugin>('FloatingBubble');

export const bubble = {
  async checkPermission() {
    if (!isNativePlatform()) return { hasPermission: true };
    try {
      return await FloatingBubble.checkPermission();
    } catch {
      return { hasPermission: false };
    }
  },
  async requestPermission() {
    if (!isNativePlatform()) return;
    try {
      await FloatingBubble.requestPermission();
    } catch (e) {
      console.warn("Could not request bubble permission", e);
    }
  },
  async show(lives: number) {
    if (!isNativePlatform()) return;
    try {
      await FloatingBubble.showBubble({ lives });
    } catch (e) {
      console.warn("Could not show bubble", e);
    }
  },
  async hide() {
    if (!isNativePlatform()) return;
    try {
      await FloatingBubble.hideBubble();
    } catch (e) {
      console.warn("Could not hide bubble", e);
    }
  },
  async update(lives: number) {
    if (!isNativePlatform()) return;
    try {
      await FloatingBubble.updateLives({ lives });
    } catch (e) {
      console.warn("Could not update bubble lives", e);
    }
  }
};
