import { describe, it, expect } from 'vitest';
import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';
import { toPackedShowdownFormat } from '@/lib/showdown/serializer';
import type { ParsedMon } from '@/lib/saveParser';

function wait(ms: number) { return new Promise(r => setTimeout(r, ms)); }

const RAICHU = {
  species: 26,
  nickname: '',
  gender: '',
  heldItemId: undefined,
  ability: '',
  level: 100,
  shiny: false,
  nature: '',
  evs: { hp: 0, atk: 0, def: 0, spa: 0, spd: 0, spe: 0 },
  ivs: { hp: 31, atk: 31, def: 31, spa: 31, spd: 31, spe: 31 },
  moves: [89],
};

describe('LocalBattleEngine', () => {
  it('arranca una batalla y produce el log con request y team preview', async () => {
    const packed = toPackedShowdownFormat([RAICHU] as unknown as ParsedMon[]);
    expect(packed).toContain('Raichu');

    const engine = new LocalBattleEngine();
    const p1: string[] = [];
    const p2: string[] = [];
    engine.setCallbacks(c => p1.push(c), c => p2.push(c));
    engine.startBattle('Host', 'Client', packed, packed);
    await wait(1000);

    const log1 = p1.join('\n');
    const log2 = p2.join('\n');

    // El log se genera para ambos lados con su side.id relativo
    expect(log1).toContain('|request|');
    expect(log2).toContain('|request|');
    expect(log1).toContain('"id":"p1"');
    expect(log2).toContain('"id":"p2"');
  });

  it('serializa y reconoce correctamente formas regionales (Hisui)', async () => {
    const hisui = {
      ...RAICHU,
      species: 58, // Growlithe
      form: 1,     // Growlithe-Hisui
      moves: [85],
    };
    const packed = toPackedShowdownFormat([hisui] as unknown as ParsedMon[]);
    expect(packed).toContain('Growlithe-Hisui');

    const engine = new LocalBattleEngine();
    const p1: string[] = [];
    engine.setCallbacks(c => p1.push(c), () => {});
    engine.startBattle('Host', 'Client', packed, packed);
    await wait(1100);
    engine.sendP1Choice('team 1');
    engine.sendP2Choice('team 1');
    await wait(600);

    const log = p1.join('\n');
    const switches = log.split('\n').filter(l => l.startsWith('|switch|'));
    expect(switches.some(s => /hisui/i.test(s))).toBe(true);
  });
});
