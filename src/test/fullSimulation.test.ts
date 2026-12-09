import { describe, it, expect } from 'vitest';
import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { computeSmartBotChoice } from '@/lib/showdown/smartBot';

describe('Simulador de Combate Integral (Full Battle Simulation)', () => {
  it('ejecuta un combate completo de 6v6 hasta el final sin bloqueos ni errores', async () => {
    const p1Team = [
      'Garchomp||choiceband|roughskin|earthquake,outrage,stoneedge,firefang|jolly|85,85,85,85,85,85||||50|,,,Dragon',
      'Lucario||lucarionite|steadfast|closecombat,meteormash,bulletpunch,swordsdance|adamant|85,85,85,85,85,85||||50|,,,Fighting',
      'Togekiss||serenegrace|airslash,dazzlinggleam,roost,thunderwave|modest|85,85,85,85,85,85||||50|,,,Fairy',
      'Tyranitar||smoothrock|sandstream|stoneedge,crunch,earthquake,stealthrock|adamant|85,85,85,85,85,85||||50|,,,Rock',
      'Excadrill||lifeorb|sandrush|earthquake,ironhead,rockslide,swordsdance|jolly|85,85,85,85,85,85||||50|,,,Ground',
      'Rotom-Wash||leftovers|levitate|hydropump,voltswitch,willowisp,painsplit|bold|85,85,85,85,85,85||||50|,,,Electric'
    ].join(']');

    const p2Team = [
      'Charizard||charizarditey|blaze|flamethrower,solarbeam,airslash,roost|modest|85,85,85,85,85,85||||50|,,,Fire',
      'Blastoise||blastoisinite|torrent|hydropump,icebeam,aurasphere,darkpulse|modest|85,85,85,85,85,85||||50|,,,Water',
      'Venusaur||venusaurite|overgrow|gigadrain,sludgebomb,leechseed,sleeppowder|calm|85,85,85,85,85,85||||50|,,,Grass',
      'Gengar||blacksludge|cursedbody|shadowball,sludgebomb,focusblast,destinybond|timid|85,85,85,85,85,85||||50|,,,Ghost',
      'Snorlax||leftovers|thickfat|bodyslam,earthquake,curse,rest|careful|85,85,85,85,85,85||||50|,,,Normal',
      'Dragonite||lumberry|multiscale|outrage,earthquake,extremespeed,dragondance|adamant|85,85,85,85,85,85||||50|,,,Dragon'
    ].join(']');

    const engine = new LocalBattleEngine();
    let hasWinner = false;
    let winnerName = '';
    let turnsCount = 0;
    const errors: string[] = [];

    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => {
        engine.destroy();
        if (!hasWinner) {
          reject(new Error(`Timeout: El combate no finalizó tras 15 segundos (Turno ${turnsCount})`));
        } else {
          resolve();
        }
      }, 25000);

      engine.setCallbacks(
        (chunk) => {
          if (chunk.includes('|win|')) {
            hasWinner = true;
            winnerName = chunk.substring(chunk.indexOf('|win|') + 5).split('\n')[0].trim();
            clearTimeout(timeout);
            engine.destroy();
            resolve();
          }
          if (chunk.includes('|turn|')) {
            turnsCount++;
          }
          if (chunk.includes('|error|')) {
            errors.push(chunk);
          }
          if (chunk.includes('|request|')) {
            try {
              const req = JSON.parse(chunk.substring(chunk.indexOf('|request|') + 9).split('\n')[0]);
              const choice = computeSmartBotChoice(req);
              if (choice) {
                setTimeout(() => engine.sendP1Choice(choice), 10);
              }
            } catch (e) {
              errors.push(`P1 parse error: ${e}`);
            }
          }
        },
        (chunk) => {
          if (chunk.includes('|error|')) {
            errors.push(chunk);
          }
          if (chunk.includes('|request|')) {
            try {
              const req = JSON.parse(chunk.substring(chunk.indexOf('|request|') + 9).split('\n')[0]);
              const choice = computeSmartBotChoice(req);
              if (choice) {
                setTimeout(() => engine.sendP2Choice(choice), 10);
              }
            } catch (e) {
              errors.push(`P2 parse error: ${e}`);
            }
          }
        }
      );

      engine.startBattle('Jugador P1', 'Jugador P2', p1Team, p2Team);
    });

    expect(hasWinner).toBe(true);
    expect(winnerName).toBeTruthy();
    expect(turnsCount).toBeGreaterThan(0);
    expect(errors.length).toBe(0);
  }, 30000);
});
