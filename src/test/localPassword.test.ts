import { describe, it, expect } from 'vitest';
import { hashLocalPassword, verifyLocalPassword, legacyFnvHash } from '@/lib/localPassword';

describe('Contraseñas de cuentas locales (PBKDF2)', () => {
  it('guarda con sal: dos hashes de la misma contraseña son distintos', async () => {
    const a = await hashLocalPassword('pikachu123');
    const b = await hashLocalPassword('pikachu123');
    expect(a.startsWith('pbkdf2$')).toBe(true);
    expect(a).not.toBe(b);
    expect(a).not.toContain('pikachu123');
  });

  it('acepta la contraseña correcta y rechaza una incorrecta', async () => {
    const stored = await hashLocalPassword('pikachu123');
    expect(await verifyLocalPassword('pikachu123', stored)).toEqual({ ok: true, needsRehash: false });
    expect((await verifyLocalPassword('raichu123', stored)).ok).toBe(false);
  });

  it('acepta cuentas antiguas (hash FNV) y pide migrarlas', async () => {
    const legacy = legacyFnvHash('pikachu123');
    expect(await verifyLocalPassword('pikachu123', legacy)).toEqual({ ok: true, needsRehash: true });
    expect(await verifyLocalPassword('otra', legacy)).toEqual({ ok: false, needsRehash: false });
  });

  it('rechaza valores guardados vacíos o corruptos', async () => {
    expect((await verifyLocalPassword('x', '')).ok).toBe(false);
    expect((await verifyLocalPassword('x', 'pbkdf2$abc$$')).ok).toBe(false);
  });
});
