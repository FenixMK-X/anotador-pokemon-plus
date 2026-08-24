const { BattleStreams, Teams } = require('@pkmn/sim');
const stream = new BattleStreams.BattleStream();
const streams = BattleStreams.getPlayerStreams(stream);

(async () => {
  try {
    for await (const chunk of streams.p1) {
      console.log("P1 Chunk:", chunk.substring(0, 50));
      if (chunk.includes('|request|')) {
        console.log("GOT REQUEST!");
        process.exit(0);
      }
    }
  } catch(e) { console.error("P1 Error", e); }
})();

stream.write('>start {"formatid":"gen8customgame"}');
stream.write(`>player p1 {"name":"Jugador 1", "team":"Pikachu|||Thunderbolt|||||||"}`);
stream.write(`>player p2 {"name":"Jugador 2", "team":"Squirtle|||Water Gun|||||||"}`);
