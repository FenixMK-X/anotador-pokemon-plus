import { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';

export type DeviceKind = 'phone' | 'tablet' | 'desktop';

export interface DeviceProfile {
  kind: DeviceKind;
  /** App instalada (APK de Android con Capacitor). */
  isNative: boolean;
  /** Pantalla táctil como puntero principal. */
  isTouch: boolean;
  isLandscape: boolean;
}

const PHONE_MAX = 767;
const TABLET_MAX = 1023;

function isNativePlatform(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

/**
 * Clasifica el dispositivo combinando tres señales:
 * - si corre como APK (Capacitor),
 * - el tipo de puntero (táctil o mouse),
 * - el ancho y la orientación de la pantalla.
 * Una tablet en horizontal con mouse se trata como PC; un celular siempre como celular.
 */
export function computeDeviceProfile(
  width: number,
  height: number,
  coarsePointer: boolean,
  isNative: boolean,
): DeviceProfile {
  const isLandscape = width > height;
  const shortSide = Math.min(width, height);

  let kind: DeviceKind;
  if (width <= PHONE_MAX || (isNative && shortSide <= PHONE_MAX)) {
    kind = 'phone';
  } else if (width <= TABLET_MAX || (coarsePointer && !isLandscape)) {
    kind = 'tablet';
  } else {
    kind = 'desktop';
  }

  return { kind, isNative, isTouch: coarsePointer, isLandscape };
}

function readProfile(): DeviceProfile {
  if (typeof window === 'undefined') {
    return { kind: 'desktop', isNative: false, isTouch: false, isLandscape: true };
  }
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? false;
  return computeDeviceProfile(window.innerWidth, window.innerHeight, coarse, isNativePlatform());
}

export function useDeviceProfile(): DeviceProfile {
  const [profile, setProfile] = useState<DeviceProfile>(readProfile);

  useEffect(() => {
    const update = () => setProfile(readProfile());
    window.addEventListener('resize', update);
    window.addEventListener('orientationchange', update);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('orientationchange', update);
    };
  }, []);

  return profile;
}
