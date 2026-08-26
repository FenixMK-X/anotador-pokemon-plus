// Diagnóstico: ¿Qué produce el engine cuando arranca una batalla?
const { BattleStreams, Teams } = require('@pkmn/sim');
const { TeamGenerators } = require('@pkmn/randoms');

Teams.setGeneratorFactory(TeamGenerators);

const stream = new BattleStreams.BattleStream();
const streams = BattleStreams.getPlayerStreams(stream);

// Capturamos todo lo que produce p1
let p1Lines = [];
let p2Lines = [];

(async () => {
  for await (const chunk of streams.p1) {
    p1Lines.push(...chunk.split('\n'));
  }
})();

(async () => {
  for await (const chunk of streams.p2) {
    p2Lines.push(...chunk.split('\n'));
  }
})();

// Caso 1: equipos vacíos
console.log('=== TEST 1: Equipos vacíos ===');
try {
  stream.write('>start {"formatid":"gen8customgame"}');
  stream.write('>player p1 {"name":"Host"}');
  stream.write('>player p2 {"name":"Client"}');
} catch(e) {
  console.log('ERROR:', e.message);
}

setTimeout(() => {
  console.log('P1 recibió', p1Lines.length, 'líneas:');
  p1Lines.forEach((l, i) => console.log(`  p1[${i}]: ${l.substring(0, 120)}`));
  console.log('P2 recibió', p2Lines.length, 'líneas:');
  p2Lines.forEach((l, i) => console.log(`  p2[${i}]: ${l.substring(0, 120)}`));
  
  const hasRequest = p1Lines.some(l => l.startsWith('|request|'));
  console.log('\n¿P1 recibió |request|?', hasRequest);
  
  if (!hasRequest) {
    console.log('\n❌ SIN |request| → la batalla NUNCA va a arrancar en la UI');
    console.log('   battleRequest sigue null → la UI muestra "Iniciando el encuentro..." forever');
  }
  
  // Caso 2: con un equipo fake pero válido
  console.log('\n=== TEST 2: Con equipo fake ===');
  const stream2 = new BattleStreams.BattleStream();
  const streams2 = BattleStreams.getPlayerStreams(stream2);
  let p1Lines2 = [];
  
  (async () => {
    for await (const chunk of streams2.p1) {
      p1Lines2.push(...chunk.split('\n'));
    }
  })();
  
  const fakeTeam = 'Pikachu||lightball|static|thunderbolt,voltswitch,grassknot,irontail|Jolly|,252,,,4,252|M|||]Charizard||choicespecs|blaze|fireblast,airslash,focusblast,dragonpulse|Timid|,,,252,4,252|M|||';
  
  try {
    stream2.write('>start {"formatid":"gen8customgame"}');
    stream2.write(`>player p1 {"name":"Host", "team":${JSON.stringify(fakeTeam)}}`);
    stream2.write(`>player p2 {"name":"Client", "team":${JSON.stringify(fakeTeam)}}`);
  } catch(e) {
    console.log('ERROR:', e.message);
  }
  
  setTimeout(() => {
    console.log('P1 recibió', p1Lines2.length, 'líneas:');
    p1Lines2.forEach((l, i) => console.log(`  p1[${i}]: ${l.substring(0, 150)}`));
    
    const hasRequest2 = p1Lines2.some(l => l.startsWith('|request|'));
    console.log('\n¿P1 recibió |request|?', hasRequest2);
    
    if (hasRequest2) {
      console.log('✅ Con equipo válido la batalla SÍ arranca');
    }
    
    process.exit(0);
  }, 500);
}, 500);
