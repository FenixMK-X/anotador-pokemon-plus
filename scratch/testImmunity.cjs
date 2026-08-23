const { BattleStreams } = require('@pkmn/sim');
const stream = new BattleStreams.BattleStream();
const streams = BattleStreams.getPlayerStreams(stream);

(async () => {
  for await (const chunk of streams.p1) {
    console.log(chunk);
    if (chunk.includes('|turn|2')) {
      process.exit(0);
    }
  }
})();

stream.write('>start {"formatid":"gen8customgame"}');
stream.write('>player p1 {"name":"p1", "team":"Pikachu|||static|discharge|||||||"}');
stream.write('>player p2 {"name":"p2", "team":"Garchomp|||sandveil|tackle|||||||"}');
setTimeout(() => {
  streams.p1.write('>p1 default');
  streams.p2.write('>p2 default');
}, 500);
