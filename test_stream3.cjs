const { BattleStreams, Teams } = require('@pkmn/sim');
const { TeamGenerators } = require('@pkmn/randoms');

Teams.setGeneratorFactory(TeamGenerators);

const stream = new BattleStreams.BattleStream();
const streams = BattleStreams.getPlayerStreams(stream);

(async () => {
  for await (const chunk of streams.p1) {
    console.log('P1:', chunk);
  }
})();

(async () => {
  for await (const chunk of streams.omniscient) {
    // console.log('OMNI:', chunk);
  }
})();

stream.write('>start {"formatid":"gen8randombattle"}');
stream.write('>player p1 {"name":"Host"}');
stream.write('>player p2 {"name":"Client"}');

setTimeout(() => {
    streams.p1.write('move 1');
    streams.p2.write('move 1');
}, 1000);
