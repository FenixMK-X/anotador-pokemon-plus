import { describe, it, expect } from 'vitest';
import { normalizeServerUrl, OFFICIAL_SHOWDOWN_URL } from '@/lib/showdown/combatLinks';

describe('normalizeServerUrl', () => {
  it('agrega https:// si falta y quita la barra final', () => {
    expect(normalizeServerUrl('abc-def.trycloudflare.com')).toBe('https://abc-def.trycloudflare.com');
    expect(normalizeServerUrl('  https://abc.trycloudflare.com/  ')).toBe('https://abc.trycloudflare.com');
  });

  it('acepta un servidor local con puerto', () => {
    expect(normalizeServerUrl('http://localhost:8000')).toBe('http://localhost:8000');
  });

  it('rechaza textos que no son direcciones', () => {
    expect(normalizeServerUrl('')).toBeNull();
    expect(normalizeServerUrl('hola')).toBeNull();
    expect(normalizeServerUrl('https://')).toBeNull();
  });

  it('la sala oficial es una URL válida', () => {
    expect(normalizeServerUrl(OFFICIAL_SHOWDOWN_URL)).toBe(OFFICIAL_SHOWDOWN_URL);
  });
});
