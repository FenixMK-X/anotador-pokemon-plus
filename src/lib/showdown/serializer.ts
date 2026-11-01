import { ParsedMon, ParsedSave } from '../saveParser/index';
import { pokedex } from '../../data/pokedex';
import { FORMS } from '../../data/forms';
import { NATURES } from '../saveParser/natures';
import { EN_MOVES, EN_ITEMS, EN_ABILITIES } from '../../data/englishNames';
import { ABILITY_BY_ID } from '../saveParser/abilities';
import { getEffectiveMonAbility } from '../pokemonAbilities';
import { ABILITIES } from '../../data/abilities';
import type { RandomizerData } from '../../types/randomizer';

const ABILITY_ES_TO_EN = Object.fromEntries(
  Object.entries(ABILITY_BY_ID).map(([id, es]) => [es, EN_ABILITIES[Number(id)]])
);

function capitalize(str: string) {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

function formatSuffix(suffix: string): string {
  if (!suffix) return '';
  return suffix.split('-').map(capitalize).join('-');
}

export function toShowdownFormat(team: ParsedMon[], randomizerData?: RandomizerData | null): string {
  if (!team || !Array.isArray(team)) return '';
  return team.filter(Boolean).map(mon => {
    const lines: string[] = [];
    
    // 1. Title Line
    let speciesName = pokedex.find(p => p && p.id === mon.species)?.name || `Unknown (${mon.species || 0})`;
    if (mon.form && FORMS[mon.species]?.[mon.form]) {
      const suffix = FORMS[mon.species][mon.form].suffix;
      // Some showdown names don't use hyphen for Megas (e.g. Venusaur-Mega), they actually DO! 
      speciesName += '-' + formatSuffix(suffix);
    }
    
    let titleLine = '';
    if (mon.nickname && mon.nickname !== speciesName) {
      titleLine += `${mon.nickname} (${speciesName})`;
    } else {
      titleLine += speciesName;
    }
    
    if (mon.gender === 'M') titleLine += ' (M)';
    if (mon.gender === 'F') titleLine += ' (F)';
    
    if (mon.heldItemId && EN_ITEMS[mon.heldItemId]) {
      // capitalize item words
      const itemName = EN_ITEMS[mon.heldItemId].split('-').map(capitalize).join(' ');
      titleLine += ` @ ${itemName}`;
    }
    
    lines.push(titleLine);
    
    // 2. Ability
    const effectiveAbility = getEffectiveMonAbility(mon, randomizerData);
    const abilityNameToUse = effectiveAbility.name !== 'Unknown' ? effectiveAbility.name : mon.ability;
    if (abilityNameToUse) {
      let enAbility = ABILITY_ES_TO_EN[abilityNameToUse];
      if (!enAbility) {
        const found = ABILITIES.find(
          a => a.nameEs.toLowerCase() === abilityNameToUse.toLowerCase() || a.name.toLowerCase() === abilityNameToUse.toLowerCase()
        );
        if (found) enAbility = found.id;
      }
      if (enAbility) {
        lines.push(`Ability: ${enAbility.split('-').map(capitalize).join(' ')}`);
      } else {
        lines.push(`Ability: ${abilityNameToUse.split(/[\s-]+/).map(capitalize).join(' ')}`);
      }
    }
    
    // 3. Level
    if (mon.level !== undefined && mon.level !== 100 && mon.level > 0) {
      lines.push(`Level: ${mon.level}`);
    }
    
    // 4. Shiny
    if (mon.shiny) {
      lines.push('Shiny: Yes');
    }
    
    // 5. EVs
    if (mon.evs) {
      const evParts = [];
      const statsMap = [
        { key: 'hp', label: 'HP' },
        { key: 'atk', label: 'Atk' },
        { key: 'def', label: 'Def' },
        { key: 'spa', label: 'SpA' },
        { key: 'spd', label: 'SpD' },
        { key: 'spe', label: 'Spe' },
      ] as const;
      
      for (const stat of statsMap) {
        if (mon.evs[stat.key] > 0) {
          evParts.push(`${mon.evs[stat.key]} ${stat.label}`);
        }
      }
      if (evParts.length > 0) {
        lines.push(`EVs: ${evParts.join(' / ')}`);
      }
    }
    
    // 6. Nature
    if (mon.nature) {
      const natureEn = NATURES.find(n => n.name === mon.nature)?.nameEn;
      if (natureEn) {
        lines.push(`${natureEn} Nature`);
      }
    }
    
    // 7. IVs (only show if < 31)
    if (mon.ivs) {
      const ivParts = [];
      const statsMap = [
        { key: 'hp', label: 'HP' },
        { key: 'atk', label: 'Atk' },
        { key: 'def', label: 'Def' },
        { key: 'spa', label: 'SpA' },
        { key: 'spd', label: 'SpD' },
        { key: 'spe', label: 'Spe' },
      ] as const;
      
      let hasNon31 = false;
      for (const stat of statsMap) {
        if (mon.ivs[stat.key] < 31) {
          hasNon31 = true;
          break;
        }
      }
      
      if (hasNon31) {
        for (const stat of statsMap) {
          ivParts.push(`${mon.ivs[stat.key]} ${stat.label}`);
        }
        lines.push(`IVs: ${ivParts.join(' / ')}`);
      }
    }
    
    // 8. Moves
    if (mon.moves) {
      for (const moveId of mon.moves) {
        const moveName = EN_MOVES[moveId];
        if (moveName) {
          lines.push(`- ${moveName.split('-').map(capitalize).join(' ')}`);
        }
      }
    }
    
    return lines.join('\n');
  }).join('\n\n');
}

