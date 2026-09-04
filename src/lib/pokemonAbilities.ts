import { pokedex } from '@/data/pokedex';
import { ABILITIES } from '@/data/abilities';
import { ABILITY_BY_NAME } from '@/lib/saveParser/abilities';
import type { ParsedMon } from '@/lib/saveParser';
import type { RandomizerData } from '@/types/randomizer';

export interface EffectiveAbilityResult {
  name: string;
  isRandomized: boolean;
}

/**
 * Traduce o formatea el nombre de una habilidad a español estándar de la app.
 */
export function formatOrTranslateAbility(rawName: string): string {
  if (!rawName) return rawName;
  const trimmed = rawName.trim();
  const slug = trimmed.toLowerCase().replace(/[\s_]+/g, '-');

  if (ABILITY_BY_NAME[slug]) {
    return ABILITY_BY_NAME[slug];
  }

  const found = ABILITIES.find(
    (a) =>
      a.id === slug ||
      a.name.toLowerCase() === trimmed.toLowerCase() ||
      a.nameEs.toLowerCase() === trimmed.toLowerCase()
  );
  if (found) {
    return found.nameEs;
  }

  // Si no se encuentra traducción, capitalizar palabras
  return trimmed
    .split(/[\s-]+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Resuelve la habilidad efectiva de un Pokémon.
 * Para 3ra Generación: si hay un log de randomizer activo con overrides para la especie,
 * deduce si el Pokémon tenía slot 0 o slot 1 y devuelve la habilidad randomizada del log.
 */
export function getEffectiveMonAbility(
  mon: ParsedMon | undefined | null,
  randomizerData: RandomizerData | null | undefined
): EffectiveAbilityResult {
  if (!mon) {
    return { name: 'Unknown', isRandomized: false };
  }

  const defaultName = mon.ability || 'Unknown';

  // Solo se aplica el parche para Gen 3 con un log de randomizer activo y overrides
  if (mon.format !== 'gen3' || !randomizerData?.active || !randomizerData.overrides) {
    return { name: defaultName, isRandomized: false };
  }

  const overrides = randomizerData.overrides[mon.species];
  if (!overrides?.abilities || overrides.abilities.length === 0) {
    return { name: defaultName, isRandomized: false };
  }

  // Detección de slot para Gen 3:
  // En gen3.ts, ability se asigna a partir de normalAbilities[abilityBit]
  const dexEntry = pokedex.find((p) => p.id === mon.species);
  let slotIndex = 0;

  if (dexEntry && Array.isArray(dexEntry.abilities)) {
    const normalAbilities = dexEntry.abilities.filter((a) => a && !a.isHidden);
    if (normalAbilities.length > 1) {
      const secondEng = normalAbilities[1].name;
      const secondSlug = secondEng.toLowerCase().replace(/[\s_]+/g, '-');
      const secondEs = ABILITY_BY_NAME[secondSlug] || secondEng;
      if (
        mon.ability &&
        (mon.ability.toLowerCase() === secondEs.toLowerCase() ||
          mon.ability.toLowerCase() === secondEng.toLowerCase())
      ) {
        slotIndex = 1;
      }
    }
  }

  const randomAbility = overrides.abilities[slotIndex] || overrides.abilities[0];
  if (randomAbility && randomAbility.name) {
    return {
      name: formatOrTranslateAbility(randomAbility.name),
      isRandomized: true,
    };
  }

  return { name: defaultName, isRandomized: false };
}
