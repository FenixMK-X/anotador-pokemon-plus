import { describe, it, expect } from 'vitest';
import { resolveCloudSyncDecision } from '@/lib/cloudSync';
import { getDbNameForAccount, getTeamStorageKey } from '@/hooks/megalockerDb';

describe('CloudSync & aislamiento multi-cuenta Offline-First', () => {
  it('decide push cuando la nube está vacía y hay progreso local', () => {
    expect(
      resolveCloudSyncDecision({
        localRevision: 0,
        localDirty: true,
        localHasProgress: true,
        cloudRevision: null,
      })
    ).toBe('push');
  });

  it('decide pull cuando la nube tiene una revisión mayor y el dispositivo local está limpio', () => {
    expect(
      resolveCloudSyncDecision({
        localRevision: 2,
        localDirty: false,
        localHasProgress: true,
        cloudRevision: 5,
      })
    ).toBe('pull');
  });

  it('detecta conflict cuando ambos dispositivos tienen cambios divergentes', () => {
    expect(
      resolveCloudSyncDecision({
        localRevision: 2,
        localDirty: true,
        localHasProgress: true,
        cloudRevision: 4,
      })
    ).toBe('conflict');
  });

  it('decide up-to-date cuando coinciden revisiones y no hay cambios locales pendientes', () => {
    expect(
      resolveCloudSyncDecision({
        localRevision: 3,
        localDirty: false,
        localHasProgress: true,
        cloudRevision: 3,
      })
    ).toBe('up-to-date');
  });

  it('aísla las bases IndexedDB y claves de equipo entre invitado, cuentas distintas y múltiples slots', () => {
    expect(getDbNameForAccount(null)).toBe('megalocker-db');
    expect(getDbNameForAccount(null, 'default')).toBe('megalocker-db');
    expect(getDbNameForAccount(null, 'slot-2')).toBe('megalocker-db-slot-2');
    expect(getDbNameForAccount('user-a')).toBe('megalocker-db-user-a');
    expect(getDbNameForAccount('user-a', 'slot-2')).toBe('megalocker-db-user-a-slot-2');
    expect(getDbNameForAccount('user-b')).toBe('megalocker-db-user-b');
    expect(getTeamStorageKey(null)).toBe('megalocker-team-save');
    expect(getTeamStorageKey('user-a', 'slot-2')).toBe('megalocker-team-save-user-a-slot-2');
    expect(getTeamStorageKey('user-b')).toBe('megalocker-team-save-user-b');
  });
});
