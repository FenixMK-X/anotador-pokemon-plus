import { Battle, Teams, PRNG } from '@pkmn/sim';
import { Dex } from '@pkmn/dex';
import { RandomPlayerAI } from '@pkmn/sim/tools';

export function testSim() {
  console.log(Dex.species.get('pikachu').name);
}
