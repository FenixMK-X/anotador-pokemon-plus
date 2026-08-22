const { BattleStreams } = require('@pkmn/sim');
const s = BattleStreams.getPlayerStreams(new BattleStreams.BattleStream());
(async () => { for await (const chunk of s.omniscient) { console.log(chunk); } })();
s.omniscient.write('>start {"formatid":"gen8customgame@@@Team Preview"}');
s.omniscient.write('>player p1 {"name":"Host", "team":"Bulbasaur||||||||"}');
s.omniscient.write('>player p2 {"name":"Client", "team":"Charmander||||||||"}');
