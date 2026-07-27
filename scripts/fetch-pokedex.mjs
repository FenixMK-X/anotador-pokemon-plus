import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MAX_POKEMON = 898;

function getGeneration(id) {
  if (id <= 151) return 1;
  if (id <= 251) return 2;
  if (id <= 386) return 3;
  if (id <= 493) return 4;
  if (id <= 649) return 5;
  if (id <= 721) return 6;
  if (id <= 809) return 7;
  if (id <= 898) return 8;
  return 9;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Custom name overrides for certain forms or names
function getProperName(id, rawName) {
  if (id === 29) return 'Nidoran♀';
  if (id === 32) return 'Nidoran♂';
  if (id === 122) return 'Mr. Mime';
  if (id === 439) return 'Mime Jr.';
  if (id === 772) return 'Type: Null';
  if (id === 785) return 'Tapu Koko';
  if (id === 786) return 'Tapu Lele';
  if (id === 787) return 'Tapu Bulu';
  if (id === 788) return 'Tapu Fini';
  if (id === 865) return "Sirfetch'd";
  if (id === 866) return 'Mr. Rime';
  if (rawName.includes('-')) {
    // Some are like 'ho-oh' or 'porygon-z'
    if (['ho-oh', 'porygon-z', 'jangmo-o', 'hakamo-o', 'kommo-o'].includes(rawName)) {
      return capitalize(rawName);
    }
    // Others are forms like 'deoxys-normal', 'giratina-altered'. We just take the base name for the pokedex for now.
    return capitalize(rawName.split('-')[0]);
  }
  return capitalize(rawName);
}

async function fetchPokemonData() {
  console.log(`Fetching data for ${MAX_POKEMON} Pokemon...`);
  const allPokemon = [];

  const BATCH_SIZE = 100;
  for (let i = 1; i <= MAX_POKEMON; i += BATCH_SIZE) {
    const batchPromises = [];
    for (let j = i; j < i + BATCH_SIZE && j <= MAX_POKEMON; j++) {
      batchPromises.push(
        fetch(`https://pokeapi.co/api/v2/pokemon/${j}`).then(res => res.json())
      );
    }
    console.log(`Fetching batch ${i} to ${Math.min(i + BATCH_SIZE - 1, MAX_POKEMON)}...`);
    
    try {
      const results = await Promise.all(batchPromises);
      for (const data of results) {
        const stats = {};
        data.stats.forEach(s => {
          let statName = s.stat.name;
          if (statName === 'special-attack') statName = 'spa';
          else if (statName === 'special-defense') statName = 'spd';
          else if (statName === 'speed') statName = 'spe';
          else if (statName === 'attack') statName = 'atk';
          else if (statName === 'defense') statName = 'def';
          stats[statName] = s.base_stat;
        });

        allPokemon.push({
          id: data.id,
          name: getProperName(data.id, data.name),
          generation: getGeneration(data.id),
          types: data.types.map(t => t.type.name),
          stats: stats,
          abilities: data.abilities.map(a => ({
            name: a.ability.name,
            isHidden: a.is_hidden
          }))
        });
      }
    } catch (e) {
      console.error(`Error in batch starting at ${i}:`, e);
    }
  }

  const fileContent = `export interface PokemonStats {
  hp: number;
  atk: number;
  def: number;
  spa: number;
  spd: number;
  spe: number;
}

export interface PokemonAbility {
  name: string;
  isHidden: boolean;
}

export interface PokemonFullData {
  id: number;
  name: string;
  generation: number;
  types: string[];
  stats: PokemonStats;
  abilities: PokemonAbility[];
}

export const pokedex: PokemonFullData[] = ${JSON.stringify(allPokemon, null, 2)};
`;

  const outPath = path.join(__dirname, '..', 'src', 'data', 'pokedex.ts');
  await fs.writeFile(outPath, fileContent, 'utf-8');
  console.log(`Saved ${allPokemon.length} Pokemon to src/data/pokedex.ts`);
}

fetchPokemonData();
