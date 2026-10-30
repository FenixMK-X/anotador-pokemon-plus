import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { fileAccess } from './fileAccess';

// El usuario pidió explícitamente "Megalocker/Guardados" en la raíz (ExternalStorage)
const SAVE_FOLDER = 'Megalocker/Guardados';

export function isNativePlatform(): boolean {
  return Capacitor.isNativePlatform();
}

// ─── Control de Permisos en Android 11+ ────────────────────────────

export async function ensureFilePermission(): Promise<boolean> {
  if (!isNativePlatform()) return true;
  const { hasPermission } = await fileAccess.checkPermission();
  if (!hasPermission) {
    await fileAccess.requestPermission();
    // Rechequeamos en caso de que el usuario haya vuelto de los ajustes
    const { hasPermission: grantedNow } = await fileAccess.checkPermission();
    return grantedNow;
  }
  return true;
}

// ─── Carpeta de guardado ───────────────────────────────────────────

async function ensureSaveFolder(): Promise<void> {
  const granted = await ensureFilePermission();
  if (!granted) throw new Error("PERMISO_DENEGADO");
  
  try {
    await Filesystem.mkdir({
      path: SAVE_FOLDER,
      directory: Directory.ExternalStorage,
      recursive: true,
    });
  } catch (e: unknown) {
    const err = e as { message?: string };
    if (!err.message?.includes('exist')) {
      console.error('Error creando carpeta de guardado:', e);
    }
  }
}

// ─── Generación de nombre de archivo ───────────────────────────────

export function generateSaveFilename(
  gameMode: 'megalocker' | 'unilocker' | null,
  regionName?: string
): string {
  if (gameMode === 'unilocker' && regionName) {
    return `Unilocker_${regionName}.json`;
  }
  return `Megalocker.json`;
}

// ─── Guardar / Leer / Listar / Borrar ──────────────────────────────

export async function saveToFile(filename: string, data: string): Promise<void> {
  const granted = await ensureFilePermission();
  if (!granted) throw new Error("PERMISO_DENEGADO");
  await fileAccess.writeFile(`${SAVE_FOLDER}/${filename}`, data);
}

export interface SaveFileInfo {
  name: string;
  modifiedDate: number;
  gameMode?: string;
  regionName?: string;
  totalLives?: number;
  regionCount?: number;
}

export async function listSaves(): Promise<SaveFileInfo[]> {
  const granted = await ensureFilePermission();
  if (!granted) throw new Error("PERMISO_DENEGADO");
  try {
    const result = await fileAccess.listFiles(SAVE_FOLDER);
    const saves: SaveFileInfo[] = [];
    for (const file of result.files) {
      if (file.name.endsWith('.json')) {
        const info: SaveFileInfo = {
          name: file.name,
          modifiedDate: file.mtime || 0,
        };
        try {
          const content = await fileAccess.readFile(`${SAVE_FOLDER}/${file.name}`);
          const parsed = JSON.parse(content.data as string);
          if (parsed.globalState) {
            info.gameMode = parsed.globalState.gameMode;
            info.totalLives = parsed.globalState.totalLives;

            if (parsed.globalState.gameMode === 'unilocker' && parsed.regions) {
              const selectedRegion = parsed.regions.find(
                (r) => r.id === parsed.globalState.selectedRegionId
              );
              if (selectedRegion) {
                info.regionName = selectedRegion.name;
                info.totalLives = selectedRegion.remainingLives;
              }
            }
          }
          if (parsed.regions) {
            const completedRegions = parsed.regions.filter((r) => {
              const regionBattles = (parsed.battles || []).filter(
                (b) => b.regionId === r.id
              );
              return regionBattles.length > 0 && regionBattles.every((b) => b.isCompleted);
            });
            info.regionCount = completedRegions.length;
          }
        } catch (e) {
          console.warn(`No se pudo leer la metadata de ${file.name}`, e);
        }

        saves.push(info);
      }
    }
    return saves.sort((a, b) => b.modifiedDate - a.modifiedDate);
  } catch (e: unknown) {
    console.error('Error listando guardados:', e);
    return [];
  }
}

export async function deleteSaveFile(filename: string): Promise<boolean> {
  const granted = await ensureFilePermission();
  if (!granted) throw new Error("PERMISO_DENEGADO");
  try {
    await fileAccess.deleteFile(`${SAVE_FOLDER}/${filename}`);
    return true;
  } catch (e) {
    console.error(`Error borrando ${filename}:`, e);
    return false;
  }
}

export async function loadFromFile(filename: string): Promise<string | null> {
  const granted = await ensureFilePermission();
  if (!granted) throw new Error("PERMISO_DENEGADO");
  try {
    const result = await fileAccess.readFile(`${SAVE_FOLDER}/${filename}`);
    return result.data as string;
  } catch (e) {
    console.error(`Error cargando guardado ${filename}:`, e);
    return null;
  }
}

// ─── Nombre del guardado actual (persistido en localStorage) ───────

const CURRENT_SAVE_KEY = 'megalocker-current-save-filename';

export function getCurrentSaveFilename(): string | null {
  return localStorage.getItem(CURRENT_SAVE_KEY);
}

export function setCurrentSaveFilename(filename: string): void {
  localStorage.setItem(CURRENT_SAVE_KEY, filename);
}

export function clearCurrentSaveFilename(): void {
  localStorage.removeItem(CURRENT_SAVE_KEY);
}
