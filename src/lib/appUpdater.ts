/**
 * Actualización automática del APK de Android.
 *
 * El APK carga la web desde sus propios archivos, así que el Service Worker (PWA)
 * no lo actualiza. Este módulo consulta el release `latest` de GitHub (que publica
 * `.github/workflows/build-apk.yml` en cada push a `main`), busca el APK con la versión
 * más alta entre sus archivos (`Megalocker-Tracker-vX.Y.Z.apk`) y, si es más nueva que la
 * instalada, ofrece descargarlo. La versión se lee de los nombres de archivo y no del título
 * del release, porque el workflow del EXE de Windows también edita ese título. Android pide confirmar la instalación y, como el
 * APK viene firmado con la misma llave, se instala encima conservando los datos.
 *
 * Si el repositorio de releases es privado o no hay internet, la consulta falla en
 * silencio y la app sigue funcionando igual (modo offline primero).
 */
import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { APP_VERSION } from '@/lib/version';

/** Repositorio cuyos releases se consultan. Debe ser público para que la app pueda leerlos sin sesión. */
export const UPDATE_REPO = 'FenixMK-X/anotador-pokemon-plus';
const RELEASE_TAG = 'latest';
const APK_ASSET_NAME = 'Megalocker-Tracker.apk';

const LAST_CHECK_KEY = 'megalocker-update-last-check';
const SNOOZE_KEY = 'megalocker-update-snooze';
const CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000; // como mucho cada 6 h al abrir la app
const SNOOZE_MS = 24 * 60 * 60 * 1000; // "Más tarde" calla esa versión por 24 h

export type SemVer = [number, number, number];

/** Versión web `XY.Z` → versión APK `X.Y.Z` (misma regla que `set-apk-version.cjs`). */
export function apkVersionFromAppVersion(appVersion: string): SemVer | null {
  const m = appVersion.trim().match(/^(\d)(\d)\.(\d{1,2})$/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

/** Extrae `X.Y.Z` del nombre del release, p. ej. "Megalocker Tracker v5.1.6". */
export function parseReleaseVersion(text: string | null | undefined): SemVer | null {
  const m = (text || '').match(/v?(\d+)\.(\d+)\.(\d+)/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

export function compareVersions(a: SemVer, b: SemVer): number {
  for (let i = 0; i < 3; i++) {
    if (a[i] !== b[i]) return a[i] > b[i] ? 1 : -1;
  }
  return 0;
}

export const formatVersion = (v: SemVer) => v.join('.');

export interface ReleaseAsset {
  name: string;
  browser_download_url: string;
}

export interface GithubRelease {
  name?: string | null;
  tag_name?: string;
  body?: string | null;
  html_url?: string;
  assets?: ReleaseAsset[];
}

export interface UpdateInfo {
  current: string;
  latest: string;
  downloadUrl: string;
  releaseUrl?: string;
  notes?: string;
}

export type UpdateCheckResult =
  | { status: 'update-available'; info: UpdateInfo }
  | { status: 'up-to-date'; current: string }
  | { status: 'unavailable'; reason: string };

const VERSIONED_APK = /^Megalocker-Tracker-v(\d+)\.(\d+)\.(\d+)\.apk$/;

/** APK con la versión más alta entre los archivos del release (`Megalocker-Tracker-vX.Y.Z.apk`). */
export function findNewestApk(assets: ReleaseAsset[] = []): { version: SemVer; asset: ReleaseAsset } | null {
  let best: { version: SemVer; asset: ReleaseAsset } | null = null;
  for (const asset of assets) {
    const m = asset.name.match(VERSIONED_APK);
    if (!m) continue;
    const version: SemVer = [Number(m[1]), Number(m[2]), Number(m[3])];
    if (!best || compareVersions(version, best.version) > 0) best = { version, asset };
  }
  return best;
}

/** Decide, a partir del release, si hay una versión más nueva que la instalada. */
export function evaluateRelease(release: GithubRelease, appVersion: string): UpdateCheckResult {
  const current = apkVersionFromAppVersion(appVersion);
  if (!current) return { status: 'unavailable', reason: `Versión local inválida: ${appVersion}` };

  // 1) Lo más confiable: el APK con versión en el nombre. 2) Respaldo: título del release + APK genérico.
  const newest = findNewestApk(release.assets);
  const latest = newest?.version ?? parseReleaseVersion(release.name);
  if (!latest) return { status: 'unavailable', reason: 'El release no indica su versión.' };

  if (compareVersions(latest, current) <= 0) {
    return { status: 'up-to-date', current: formatVersion(current) };
  }

  const asset = newest?.asset ?? release.assets?.find((a) => a.name === APK_ASSET_NAME);
  if (!asset) return { status: 'unavailable', reason: 'El release no tiene un APK adjunto.' };

  return {
    status: 'update-available',
    info: {
      current: formatVersion(current),
      latest: formatVersion(latest),
      downloadUrl: asset.browser_download_url,
      releaseUrl: release.html_url,
      notes: release.body || undefined,
    },
  };
}

export function isUpdaterSupported(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

async function fetchLatestRelease(): Promise<GithubRelease> {
  const url = `https://api.github.com/repos/${UPDATE_REPO}/releases/tags/${RELEASE_TAG}`;
  // CapacitorHttp usa la red nativa de Android: no le afectan las restricciones CORS del WebView.
  const res = await CapacitorHttp.get({
    url,
    headers: { Accept: 'application/vnd.github+json' },
    connectTimeout: 10000,
    readTimeout: 10000,
  });
  if (res.status === 404) {
    throw new Error('No se encontró el release (¿el repositorio es privado?).');
  }
  if (res.status < 200 || res.status >= 300) {
    throw new Error(`GitHub respondió ${res.status}.`);
  }
  const data = typeof res.data === 'string' ? JSON.parse(res.data) : res.data;
  return data as GithubRelease;
}

/** Consulta GitHub y compara con la versión instalada. Nunca lanza errores. */
export async function checkForUpdate(): Promise<UpdateCheckResult> {
  if (!isUpdaterSupported()) return { status: 'unavailable', reason: 'Solo disponible en el APK de Android.' };
  if (typeof navigator !== 'undefined' && !navigator.onLine) return { status: 'unavailable', reason: 'Sin conexión.' };
  try {
    const release = await fetchLatestRelease();
    return evaluateRelease(release, APP_VERSION);
  } catch (e) {
    return { status: 'unavailable', reason: e instanceof Error ? e.message : 'No se pudo consultar.' };
  }
}

function readNumber(key: string): number {
  try {
    return Number(localStorage.getItem(key)) || 0;
  } catch {
    return 0;
  }
}

/** true si corresponde revisar al abrir la app (respeta el intervalo de 6 h). */
export function shouldAutoCheck(now = Date.now()): boolean {
  return now - readNumber(LAST_CHECK_KEY) >= CHECK_INTERVAL_MS;
}

export function markChecked(now = Date.now()): void {
  try {
    localStorage.setItem(LAST_CHECK_KEY, String(now));
  } catch {
    // ignore
  }
}

export function isSnoozed(version: string, now = Date.now()): boolean {
  try {
    const raw = localStorage.getItem(SNOOZE_KEY);
    if (!raw) return false;
    const { v, until } = JSON.parse(raw) as { v: string; until: number };
    return v === version && now < until;
  } catch {
    return false;
  }
}

export function snooze(version: string, now = Date.now()): void {
  try {
    localStorage.setItem(SNOOZE_KEY, JSON.stringify({ v: version, until: now + SNOOZE_MS }));
  } catch {
    // ignore
  }
}

/** Abre la descarga del APK en el navegador del sistema (Capacitor deriva los enlaces externos). */
export function openApkDownload(url: string): void {
  window.location.href = url;
}
