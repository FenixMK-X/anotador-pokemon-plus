import { decodeNDS } from './gen4';

/**
 * Decodificador Gen 5: Black / White / Black 2 / White 2.
 * Misma estructura PKM que Gen 4, pero species máximo: 649 (Genesect).
 * Incluye Dream Ball (ID 25) como ball adicional.
 */
export function decodeGen5(raw: Uint8Array) {
  return decodeNDS(raw, 649);
}
