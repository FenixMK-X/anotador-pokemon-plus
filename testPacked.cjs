const { Teams } = require('@pkmn/sim');

const mockTeam = [{
  slot: 1,
  species: 1, // Bulbasaur
  heldItemId: 274, // Leftovers
  ability: 65, // Overgrow
  nature: 2, // Brave
  level: 5,
  gender: 'M',
  shiny: false,
  moves: [33, 45], // Tackle, Growl
  evs: { hp: 252, atk: 252, def: 0, spa: 0, spd: 0, spe: 0 },
  ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
  pokeballId: 4
}];

const { pokedex } = require('./src/data/pokedex');
const { EN_ITEMS, EN_ABILITIES, EN_MOVES } = require('./src/data/englishNames');
const { NATURES } = require('./src/lib/saveParser/natures');

function toPacked(team) {
  const sets = team.map(mon => {
    const species = pokedex.find(p => p.id === mon.species)?.name || 'Unknown';
    const item = EN_ITEMS[mon.heldItemId] || '';
    const ability = EN_ABILITIES[mon.ability] || '';
    const moves = mon.moves.map(m => EN_MOVES[m] || '');
    const nature = NATURES.find(n => n.id === mon.nature)?.nameEn || '';
    
    return {
      name: mon.nickname || '',
      species: species,
      item: item,
      ability: ability,
      moves: moves,
      nature: nature,
      evs: mon.evs || {hp:0,atk:0,def:0,spa:0,spd:0,spe:0},
      ivs: mon.ivs || {hp:31,atk:31,def:31,spa:31,spd:31,spe:31},
      level: mon.level || 100,
      shiny: !!mon.shiny,
      gender: mon.gender || ''
    };
  });
  return Teams.pack(sets);
}

console.log(toPacked(mockTeam));
