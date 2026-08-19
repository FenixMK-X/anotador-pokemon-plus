import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';

const SAVE_FOLDER = 'MegalockerTracker';

export function isNativePlatform(): boolean {
  return Capacitor.isNativePlatform();
}

// ─── Carpeta de guardado ───────────────────────────────────────────

async function ensureSaveFolder(): Promise<void> {
  try {
    await Filesystem.mkdir({
      path: SAVE_FOLDER,
      directory: Directory.Documents,
      recursive: true,
    });
  } catch (e: any) {
    // La carpeta ya existe, está bien
    if (!e.message?.includes('exist')) {
      console.error('Error creando carpeta de guardado:', e);
    }
  }
}

// ─── Generación de nombre de archivo ───────────────────────────────

export function generateSaveFilename(
  gameMode: 'megalocker' | 'unilocker' | null,
  regionName?: string
): string {
  const date = new Date();
  const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const timeStr = `${String(date.getHours()).padStart(2, '0')}-${String(date.getMinutes()).padStart(2, '0')}`;

  if (gameMode === 'unilocker' && regionName) {
    return `Unilocker_${regionName}_${dateStr}_${timeStr}.json`;
  }
  return `Megalocker_${dateStr}_${timeStr}.json`;
}

// ─── Guardar / Leer / Listar / Borrar ──────────────────────────────

export async function saveToFile(filename: string, data: string): Promise<void> {
  await ensureSaveFolder();
  await Filesystem.writeFile({
    path: `${SAVE_FOLDER}/${filename}`,
    data,
    directory: Directory.Documents,
    encoding: Encoding.UTF8,
  });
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
  await ensureSaveFolder();
  try {
    const result = await Filesystem.readdir({
      path: SAVE_FOLDER,
      directory: Directory.Documents,
    });

    const saves: SaveFileInfo[] = [];
    for (const file of result.files) {
      if (file.name.endsWith('.json')) {
        const info: SaveFileInfo = {
          name: file.name,
          modifiedDate: file.mtime || 0,
        };

        // Leer el contenido para extraer metadata de vista previa
        try {
          const content = await Filesystem.readFile({
            path: `${SAVE_FOLDER}/${file.name}`,
            directory: Directory.Documents,
            encoding: Encoding.UTF8,
          });
          const parsed = JSON.parse(content.data as string);
          if (parsed.globalState) {
            info.gameMode = parsed.globalState.gameMode;
            info.totalLives = parsed.globalState.totalLives;

            if (parsed.globalState.gameMode === 'unilocker' && parsed.regions) {
              const selectedRegion = parsed.regions.find(
                (r: any) => r.id === parsed.globalState.selectedRegionId
              );
              if (selectedRegion) {
                info.regionName = selectedRegion.name;
                info.totalLives = selectedRegion.remainingLives;
              }
            }
          }
          if (parsed.regions) {
            const completedRegions = parsed.regions.filter((r: any) => {
              const regionBattles = (parsed.battles || []).filter(
                (b: any) => b.regionId === r.id
              );
              return regionBattles.some((b: any) => b.completed);
            });
            info.regionCount = completedRegions.length;
          }
        } catch {
          // No se pudo parsear, no pasa nada
        }

        saves.push(info);
      }
    }

    // Ordenar por fecha de modificación, más reciente primero
    saves.sort((a, b) => b.modifiedDate - a.modifiedDate);
    return saves;
  } catch {
    return [];
  }
}

export async function loadFromFile(filename: string): Promise<string | null> {
  try {
    const result = await Filesystem.readFile({
      path: `${SAVE_FOLDER}/${filename}`,
      directory: Directory.Documents,
      encoding: Encoding.UTF8,
    });
    return result.data as string;
  } catch (e) {
    console.error('Error cargando guardado:', e);
    return null;
  }
}

export async function deleteSaveFile(filename: string): Promise<boolean> {
  try {
    await Filesystem.deleteFile({
      path: `${SAVE_FOLDER}/${filename}`,
      directory: Directory.Documents,
    });
    return true;
  } catch (e) {
    console.error('Error eliminando guardado:', e);
    return false;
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
