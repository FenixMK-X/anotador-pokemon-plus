const { BattleStreams, Teams } = require('@pkmn/sim');
const { TeamGenerators } = require('@pkmn/randoms');
Teams.setGeneratorFactory(TeamGenerators);
const stream = new BattleStreams.BattleStream();
const streams = BattleStreams.getPlayerStreams(stream);

(async () => {
  try {
    for await (const chunk of streams.p1) {
      console.log("P1 Chunk:", chunk);
    }
  } catch(e) { console.error("P1 Error", e); }
})();
(async () => {
  try {
    for await (const chunk of streams.p2) {
      console.log("P2 Chunk:", chunk);
    }
  } catch(e) { console.error("P2 Error", e); }
})();

stream.write('>start {"formatid":"gen8customgame"}');
stream.write(`>player p1 {"name":"Jugador 1", "team":""}`);
stream.write(`>player p2 {"name":"Jugador 2", "team":""}`);
