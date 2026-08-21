
const fs = require('fs');
async function run() {
  const query = \
    query {
      pokemon_v2_move {
        id
        pokemon_v2_movenames(where: {language_id: {_eq: 9}}) {
          name
        }
      }
      pokemon_v2_item {
        id
        pokemon_v2_itemnames(where: {language_id: {_eq: 9}}) {
          name
        }
      }
    }
  \;
  const res = await fetch('https://beta.pokeapi.co/graphql/v1beta', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query })
  });
  const data = await res.json();
  const moves = {};
  data.data.pokemon_v2_move.forEach(m => {
    if (m.pokemon_v2_movenames.length) moves[m.id] = m.pokemon_v2_movenames[0].name;
  });
  const items = {};
  data.data.pokemon_v2_item.forEach(i => {
    if (i.pokemon_v2_itemnames.length) items[i.id] = i.pokemon_v2_itemnames[0].name;
  });
  fs.writeFileSync('src/data/englishNames.ts', 'export const EN_MOVES: Record<number, string> = ' + JSON.stringify(moves, null, 2) + ';\nexport const EN_ITEMS: Record<number, string> = ' + JSON.stringify(items, null, 2) + ';\n');
  console.log('Done');
}
run();

