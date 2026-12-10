/** Sala oficial de Pokémon Showdown (opción por defecto si no hay servidor propio encendido). */
export const OFFICIAL_SHOWDOWN_URL = 'https://play.pokemonshowdown.com';

/**
 * Normaliza el link del servidor propio: acepta "abc.trycloudflare.com" o una URL completa.
 * Devuelve null si no es una dirección válida.
 */
export function normalizeServerUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    if (!url.hostname.includes('.') && url.hostname !== 'localhost') return null;
    return url.toString().replace(/\/$/, '');
  } catch {
    return null;
  }
}
