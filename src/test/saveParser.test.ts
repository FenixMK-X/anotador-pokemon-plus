import { describe, it, expect } from 'vitest';
import { parseSaveFile } from '@/lib/saveParser';

function buildGen3(species: number, level: number, pid: number, otid: number) {
  const b = new Uint8Array(100); const dv = new DataView(b.buffer);
  dv.setUint32(0, pid, true); dv.setUint32(4, otid, true);
  b.set([0xbb, 0xd5, 0xd5, 0xff], 8); // "Aaa"
  const body = new Uint8Array(48); const bd = new DataView(body.buffer);
  const perm = (() => { const out:number[][]=[]; const build=(r:number[],a:number[])=>{ if(!r.length){out.push(a);return;} r.forEach((v,i)=>build([...r.slice(0,i),...r.slice(i+1)],[...a,v])); }; build([0,1,2,3],[]); return out; })()[pid % 24];
  const growthPos = perm.indexOf(0);
  bd.setUint16(growthPos * 12, species, true);
  let sum = 0; for (let i = 0; i < 48; i += 2) sum = (sum + bd.getUint16(i, true)) & 0xffff;
  dv.setUint16(28, sum, true);
  const key = (otid ^ pid) >>> 0;
  for (let i = 0; i < 48; i += 4) bd.setUint32(i, (bd.getUint32(i, true) ^ key) >>> 0, true);
  b.set(body, 32); b[84] = level;
  return b;
}

describe('saveParser', () => {
  it('lee un equipo Gen 3', () => {
    const file = new Uint8Array(0x20000);
    for (let i = 0; i < 3; i++) file.set(buildGen3(277 + i * 3, 20 + i, 0x12345678 + i * 7, 0xabcd1234), 0x1000 + i * 100);
    const res = parseSaveFile(file.buffer);
    expect(res).not.toBeNull();
    expect(res!.format).toBe('gen3');
    expect(res!.team.map(m => m.species)).toEqual([252, 255, 258]);
    expect(res!.team[0].level).toBe(20);
    expect(res!.team[0].nickname).toBe('Aaa');
  });
});
