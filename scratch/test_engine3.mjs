// Test: ¿El engine acepta items/abilities con join('') vs join(' ')?
const { BattleStreams, Teams } = require('@pkmn/sim');
const { TeamGenerators } = require('@pkmn/randoms');
Teams.setGeneratorFactory(TeamGenerators);

// Test con un equipo que tiene items/moves con guiones (multi-word)
// Formato packed: name|species|item|ability|moves|nature|evs|gender|ivs|shiny|level|happiness
// El packed format de Showdown usa: espacios para multi-word items

// Caso A: Con join('') - como lo hace el código actual
const teamBad = 'Charizard||ChoiceSpecs|Blaze|FireBlast,AirSlash,FocusBlast,DragonPulse|Timid|,,,252,4,252|M|||';

// Caso B: Con join(' ') - como debería ser en packed format
const teamGood = 'Charizard||Choice Specs|Blaze|Fire Blast,Air Slash,Focus Blast,Dragon Pulse|Timid|,,,252,4,252|M|||';

// Caso C: Con lowercase (como realmente se usa en packed format de showdown) 
const teamLower = 'Charizard||choicespecs|blaze|fireblast,airslash,focusblast,dragonpulse|Timid|,,,252,4,252|M|||';

for (const [label, team] of [['BAD (join empty)', teamBad], ['GOOD (join space)', teamGood], ['LOWER (all lower)', teamLower]]) {
  console.log(`\n=== ${label} ===`);
  console.log('Team string:', team);
  
  const stream = new BattleStreams.BattleStream();
  const streams = BattleStreams.getPlayerStreams(stream);
  let lines = [];
  
  (async () => {
    for await (const chunk of streams.p1) {
      lines.push(...chunk.split('\n'));
    }
  })();
  
  try {
    stream.write('>start {"formatid":"gen8customgame"}');
    stream.write(`>player p1 {"name":"Host", "team":${JSON.stringify(team)}}`);
    stream.write(`>player p2 {"name":"Client", "team":${JSON.stringify(team)}}`);
    console.log('✅ No crash');
  } catch(e) {
    console.log('❌ CRASH:', e.message);
  }
  
  // Wait a bit for async
  await new Promise(r => setTimeout(r, 200));
  
  const hasRequest = lines.some(l => l.startsWith('|request|'));
  console.log(`  ¿Recibió |request|? ${hasRequest}`);
  if (hasRequest) {
    const req = lines.find(l => l.startsWith('|request|'));
    const parsed = JSON.parse(req.substring(9));
    const pokemon = parsed?.side?.pokemon?.[0];
    console.log(`  Pokemon: ${pokemon?.details}, Item: ${pokemon?.item || 'NONE'}`);
  }
}
