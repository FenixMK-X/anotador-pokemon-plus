// Test 2: Con equipos válidos
const { BattleStreams, Teams } = require('@pkmn/sim');
const { TeamGenerators } = require('@pkmn/randoms');
Teams.setGeneratorFactory(TeamGenerators);

const stream = new BattleStreams.BattleStream();
const streams = BattleStreams.getPlayerStreams(stream);
let p1Lines = [];

(async () => {
  for await (const chunk of streams.p1) {
    p1Lines.push(...chunk.split('\n'));
  }
})();

const fakeTeam = 'Pikachu||lightball|static|thunderbolt,voltswitch,grassknot,irontail|Jolly|,252,,,4,252|M|||]Charizard||choicespecs|blaze|fireblast,airslash,focusblast,dragonpulse|Timid|,,,252,4,252|M|||';

try {
  stream.write('>start {"formatid":"gen8customgame"}');
  stream.write(`>player p1 {"name":"Host", "team":${JSON.stringify(fakeTeam)}}`);
  stream.write(`>player p2 {"name":"Client", "team":${JSON.stringify(fakeTeam)}}`);
  console.log('No crash con equipos válidos ✅');
} catch(e) {
  console.log('ERROR:', e.message);
}

setTimeout(() => {
  console.log('P1 recibió', p1Lines.length, 'líneas:');
  p1Lines.forEach((l, i) => console.log(`  p1[${i}]: ${l.substring(0, 200)}`));
  
  const hasRequest = p1Lines.some(l => l.startsWith('|request|'));
  console.log('\n¿P1 recibió |request|?', hasRequest);
  process.exit(0);
}, 500);
