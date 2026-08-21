
const fs = require('fs');
async function run() {
  const query = \
    query {
      pokemon_v2_ability {
        id
        pokemon_v2_abilitynames(where: {language_id: {_eq: 9}}) {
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
  const abs = {};
  data.data.pokemon_v2_ability.forEach(m => {
    if (m.pokemon_v2_abilitynames.length) abs[m.id] = m.pokemon_v2_abilitynames[0].name;
  });
  fs.writeFileSync('src/data/englishAbilities.ts', 'export const EN_ABILITIES: Record<number, string> = ' + JSON.stringify(abs, null, 2) + ';\n');
  console.log('Done');
}
run();

