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

import {
  loadTeamMechanicsConfig,
  TeamMechanicsConfig,
  TERA_TYPE_MAP,
} from './mechanicsHelper';

export interface FormatOptions {
  normalizeLevel?: boolean;
  normalizeStats?: boolean;
  mechanicsConfig?: TeamMechanicsConfig;
}

export function toPackedShowdownFormat(team: ParsedMon[], options?: FormatOptions): string {
  const shouldNormalizeLevel = options?.normalizeLevel !== false; // Default true: Level 50
  const shouldNormalizeStats = options?.normalizeStats !== false; // Default true: 31 IVs, 85 EVs
  const mechanics = options?.mechanicsConfig || loadTeamMechanicsConfig();

  const sets = team.map((mon, slotIdx) => {
    const dexEntry = pokedex.find(p => p.id === mon.species);
    let speciesName = dexEntry?.name || `Unknown (${mon.species})`;
    if (mon.form && FORMS[mon.species]?.[mon.form]) {
      const suffix = FORMS[mon.species][mon.form].suffix;
      speciesName += '-' + formatSuffix(suffix);
    }

    let item = mon.heldItemId ? EN_ITEMS[mon.heldItemId]?.split('-').map(capitalize).join('') : '';
    
    // Resolve Ability safely without illegal characters
    let ability = '';
    if (mon.ability) {
      ability = ABILITY_ES_TO_EN[mon.ability] || '';
      if (!ability) {
        const found = ABILITIES.find(
          a => a.nameEs.toLowerCase() === mon.ability?.toLowerCase() || a.name.toLowerCase() === mon.ability?.toLowerCase()
        );
        if (found) ability = found.id;
      }
      if (ability) ability = ability.split('-').map(capitalize).join('');
    }

    // Filter valid moves (remove 0, null, empty)
    const moves = (mon.moves || [])
      .map(m => (m && EN_MOVES[m]) ? EN_MOVES[m].split('-').map(capitalize).join('') : '')
      .filter(Boolean);
    if (moves.length === 0) moves.push('Tackle');

    const nature = mon.nature ? NATURES.find(n => n.name === mon.nature)?.nameEn || '' : '';
    const primaryType = dexEntry?.types?.[0] ? capitalize(dexEntry.types[0]) : 'Normal';

    // Inject assigned special mechanic
    const assignedMech = mechanics[slotIdx];
    let gigantamax = '';
    let teraType = primaryType;

    if (assignedMech) {
      if (assignedMech.mechanic === 'mega' && assignedMech.megaStone) {
        item = assignedMech.megaStone;
      } else if (assignedMech.mechanic === 'zmove' && assignedMech.zCrystal) {
        item = assignedMech.zCrystal;
      } else if (assignedMech.mechanic === 'terastallize' && assignedMech.teraType) {
        teraType = TERA_TYPE_MAP[assignedMech.teraType] || assignedMech.teraType;
      } else if (assignedMech.mechanic === 'dynamax') {
        gigantamax = 'G';
      }
    }

    return {
      name: mon.nickname || '',
      species: speciesName,
      item: item,
      ability: ability,
      moves: moves,
      nature: nature,
      evs: shouldNormalizeStats ? { hp: 85, atk: 85, def: 85, spa: 85, spd: 85, spe: 85 } : (mon.evs || { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 }),
      ivs: shouldNormalizeStats ? { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 } : (mon.ivs || { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 }),
      level: shouldNormalizeLevel ? 50 : (mon.level || 100),
      shiny: !!mon.shiny,
      gender: mon.gender || '',
      gigantamax: gigantamax,
      teraType: teraType,
    };
  });

  // Formato Showdown Packed:
  // name|species|item|ability|moves|nature|evs|gender|ivs|shiny|level|happiness,hpType,pokeball,gigantamax,teraType
  return sets.map(set => {
    let evs = '';
    if (set.evs) {
      evs = [set.evs.hp || '', set.evs.atk || '', set.evs.def || '', set.evs.spa || '', set.evs.spd || '', set.evs.spe || ''].join(',');
      if (evs === ',,,,,') evs = '';
    }
    let ivs = '';
    if (set.ivs) {
      ivs = [set.ivs.hp === 31 ? '' : set.ivs.hp, set.ivs.atk === 31 ? '' : set.ivs.atk, set.ivs.def === 31 ? '' : set.ivs.def, set.ivs.spa === 31 ? '' : set.ivs.spa, set.ivs.spd === 31 ? '' : set.ivs.spd, set.ivs.spe === 31 ? '' : set.ivs.spe].join(',');
      if (ivs === ',,,,,') ivs = '';
    }

    const speciesPacked = set.species.replace(/[^A-Za-z0-9]+/g, '');
    const namePacked = (set.name || set.species).replace(/[^A-Za-z0-9]+/g, '');

    const p = [
      set.name || set.species,
      namePacked === speciesPacked ? '' : speciesPacked,
      set.item || '',
      set.ability || '',
      set.moves.join(','),
      set.nature || '',
      evs,
      set.gender || '',
      ivs,
      set.shiny ? 'S' : '',
      set.level === 100 ? '' : set.level,
      `,,,${set.gigantamax || ''},${set.teraType || ''}` // happiness,hpType,pokeball,gigantamax,teraType
    ];
    return p.join('|');
  }).join(']');
}
