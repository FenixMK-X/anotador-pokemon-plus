import { describe, it, expect, beforeEach } from 'vitest';
import {
  apkVersionFromAppVersion,
  parseReleaseVersion,
  compareVersions,
  evaluateRelease,
  isSnoozed,
  snooze,
  shouldAutoCheck,
  markChecked,
  type GithubRelease,
} from '@/lib/appUpdater';

const release = (name: string, assets = ['Megalocker-Tracker-v5.1.6.apk', 'Megalocker-Tracker.apk']): GithubRelease => ({
  name,
  tag_name: 'latest',
  html_url: 'https://github.com/x/y/releases/tag/latest',
  assets: assets.map((n) => ({ name: n, browser_download_url: `https://github.com/x/y/releases/download/latest/${n}` })),
});

describe('appUpdater: versiones', () => {
  it('convierte la versión web XY.Z a la del APK X.Y.Z', () => {
    expect(apkVersionFromAppVersion('51.5')).toEqual([5, 1, 5]);
    expect(apkVersionFromAppVersion('50.10')).toEqual([5, 0, 10]);
    expect(apkVersionFromAppVersion('abc')).toBeNull();
  });

  it('lee la versión del nombre del release', () => {
    expect(parseReleaseVersion('Megalocker Tracker v5.1.6')).toEqual([5, 1, 6]);
    expect(parseReleaseVersion('latest')).toBeNull();
  });

  it('compara versiones numéricamente (5.0.10 > 5.0.9)', () => {
    expect(compareVersions([5, 0, 10], [5, 0, 9])).toBe(1);
    expect(compareVersions([5, 1, 0], [5, 1, 0])).toBe(0);
    expect(compareVersions([4, 9, 9], [5, 0, 0])).toBe(-1);
  });
});

describe('appUpdater: evaluateRelease', () => {
  it('detecta una versión nueva y elige el APK de nombre fijo', () => {
    const r = evaluateRelease(release('Megalocker Tracker v5.1.6'), '51.5');
    expect(r.status).toBe('update-available');
    if (r.status === 'update-available') {
      expect(r.info.latest).toBe('5.1.6');
      expect(r.info.current).toBe('5.1.5');
      expect(r.info.downloadUrl.endsWith('/Megalocker-Tracker.apk')).toBe(true);
    }
  });

  it('no avisa si la instalada es igual o más nueva', () => {
    expect(evaluateRelease(release('Megalocker Tracker v5.1.5'), '51.5').status).toBe('up-to-date');
    expect(evaluateRelease(release('Megalocker Tracker v5.1.4'), '52.1').status).toBe('up-to-date');
  });

  it('no ofrece descarga si el release no trae APK', () => {
    expect(evaluateRelease(release('Megalocker Tracker v5.1.9', ['notas.txt']), '51.5').status).toBe('unavailable');
  });
});

describe('appUpdater: frecuencia y "más tarde"', () => {
  beforeEach(() => localStorage.clear());

  it('revisa como mucho cada 6 horas', () => {
    const now = 1_000_000_000_000;
    expect(shouldAutoCheck(now)).toBe(true);
    markChecked(now);
    expect(shouldAutoCheck(now + 60 * 60 * 1000)).toBe(false);
    expect(shouldAutoCheck(now + 7 * 60 * 60 * 1000)).toBe(true);
  });

  it('"Más tarde" calla esa versión por 24 h, no las siguientes', () => {
    const now = 1_000_000_000_000;
    snooze('5.1.6', now);
    expect(isSnoozed('5.1.6', now + 1000)).toBe(true);
    expect(isSnoozed('5.1.7', now + 1000)).toBe(false);
    expect(isSnoozed('5.1.6', now + 25 * 60 * 60 * 1000)).toBe(false);
  });
});
