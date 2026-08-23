const { BattleStreams } = require('@pkmn/sim');
const stream = new BattleStreams.BattleStream();
const streams = BattleStreams.getPlayerStreams(stream);

(async () => {
  for await (const chunk of streams.p1) {
    console.log("P1:", chunk);
    if (chunk.includes('|turn|2')) {
      process.exit(0);
    }
  }
})();

stream.write('>start {"formatid":"gen8customgame"}');
stream.write('>player p1 {"name":"p1", "team":"Charmander|||blaze|flamethrower|||||||"}');
stream.write('>player p2 {"name":"p2", "team":"Squirtle|||torrent|watergun|||||||"}');
setTimeout(() => {
  streams.p1.write('>p1 move 1');
  streams.p2.write('>p2 move 1');
}, 500);
