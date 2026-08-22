const { BattleStreams, Teams } = require('@pkmn/sim');
const { TeamGenerators } = require('@pkmn/randoms');
Teams.setGeneratorFactory(TeamGenerators);
const s = BattleStreams.getPlayerStreams(new BattleStreams.BattleStream());
(async () => { for await (const chunk of s.omniscient) { console.log(chunk); } })();
s.omniscient.write('>start {"formatid":"gen8customgame"}');
const teamText = `
Bulbasaur
Ability: Overgrow
Level: 5
- Tackle
`;
s.omniscient.write(`>player p1 {"name":"Host", "team":${JSON.stringify(teamText)}}`);
s.omniscient.write(`>player p2 {"name":"Client", "team":${JSON.stringify(teamText)}}`);
