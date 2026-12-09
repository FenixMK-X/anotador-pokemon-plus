import { describe, it, expect } from 'vitest';
import { decodeGen7Expanded } from '@/lib/saveParser/parsers/gen7_expanded';
import { decodeGen7 } from '@/lib/saveParser/parsers/gen7';
import { parseSaveFile } from '@/lib/saveParser';
import { PERMS, cryptBlocks, sum16 } from '@/lib/saveParser/utils';
import { pokedex } from '@/data/pokedex';
import { resolveItemName, resolveUsumExpansionFormName } from '@/data/usumExpansionData';

interface SyntheticPk7Opts {
  ec: number;
  species: number;
  heldItemId?: number;
  abilityId: number;
  moves?: number[];
  level: number;
  hpCurrent?: number;
  hpMax?: number;
  nickname?: string;
  form?: number;
}

/**
 * Construye un bloque PK7 de equipo (260 bytes) encriptado con el formato real de 3DS / USUM Expansion 1.42.
 */
function buildSyntheticPk7(opts: SyntheticPk7Opts): Uint8Array {
  const blockSize = 56;
  const bodyLen = blockSize * 4; // 224
  const body = new Uint8Array(bodyLen);
  const bdv = new DataView(body.buffer);

  // Bloque A
  bdv.setUint16(0x00, opts.species, true);
  bdv.setUint16(0x02, opts.heldItemId ?? 0, true);
  bdv.setUint16(0x04, 12345, true); // TID
  bdv.setUint16(0x06, 54321, true); // SID
  bdv.setUint32(0x10, 0x11223344, true); // PID

  // Habilidad de 9 bits: byte bajo en 0x0C, bit 8 (0x100) en bit 0x10 de 0x0D
  bdv.setUint8(0x0C, opts.abilityId & 0xFF);
  const highBit = (opts.abilityId & 0x100) ? 0x10 : 0x00;
  bdv.setUint8(0x0D, 0x01 | highBit);

  // Naturaleza y Forma/Género
  bdv.setUint8(0x14, 3); // Firme (Adamant)
  bdv.setUint8(0x15, ((opts.form ?? 0) & 0x1F) << 3);

  // Nickname UTF-16LE en 0x38 (Bloque B)
  const nick = opts.nickname ?? '';
  for (let i = 0; i < Math.min(nick.length, 12); i++) {
    bdv.setUint16(0x38 + i * 2, nick.charCodeAt(i), true);
  }

  // Movimientos en 0x52..0x58
  const moves = opts.moves ?? [1];
  for (let i = 0; i < Math.min(moves.length, 4); i++) {
    bdv.setUint16(0x52 + i * 2, moves[i], true);
  }

  // Pokéball en 0xD4 (Bloque D)
  bdv.setUint8(0xD4, 4);

  // Permutar (inversa de unshuffle)
  const order = PERMS[((opts.ec & 0x3E000) >>> 0xD) % 24];
  const shuffled = new Uint8Array(bodyLen);
  for (let slot = 0; slot < 4; slot++) {
    const srcBlock = order[slot];
    shuffled.set(
      body.subarray(srcBlock * blockSize, (srcBlock + 1) * blockSize),
      slot * blockSize
    );
  }

  const checksum = sum16(shuffled, 0, bodyLen);

  // Encriptar bloques
  cryptBlocks(shuffled, opts.ec, 0, bodyLen);

  // Battle stats (28 bytes)
  const battleStats = new Uint8Array(28);
  const bsDv = new DataView(battleStats.buffer);
  bsDv.setUint8(0x04, opts.level);
  const hpMax = opts.hpMax ?? 150;
  const hpCur = opts.hpCurrent ?? hpMax;
  bsDv.setUint16(0x08, hpCur, true);
  bsDv.setUint16(0x0A, hpMax, true);
  bsDv.setUint16(0x0C, 120, true);
  bsDv.setUint16(0x0E, 100, true);
  bsDv.setUint16(0x10, 110, true);
  bsDv.setUint16(0x12, 95, true);
  bsDv.setUint16(0x14, 90, true);
  cryptBlocks(battleStats, opts.ec, 0, 28);

  const raw = new Uint8Array(260);
  const rdv = new DataView(raw.buffer);
  rdv.setUint32(0, opts.ec, true);
  rdv.setUint16(4, 0, true);
  rdv.setUint16(6, checksum, true);
  raw.set(shuffled, 8);
  raw.set(battleStats, 232);

  return raw;
}

describe('USUM Expansion 1.42 (Gen 8-9) save parser & catalogs', () => {
  it('decodifica Pecharunt (#1025), habilidad de 9 bits (#316 Fire Mane), objeto #995 y movimiento #920', () => {
    const pk7 = buildSyntheticPk7({
      ec: 0x2468ACE1,
      species: 1025,
      heldItemId: 995, // Raichunite X
      abilityId: 316, // Fire Mane (0x13C -> low 0x3C + bit 0x10 en 0x0D)
      moves: [920, 850],
      level: 75,
      hpCurrent: 210,
      hpMax: 240,
      nickname: 'Pecha',
    });

    // El lector clásico Gen 7 NO debe aceptar especies > 807 (Regla de Oro intacta)
    expect(decodeGen7(pk7)).toBeNull();

    // El lector expandido debe decodificar todo correctamente
    const decoded = decodeGen7Expanded(pk7);
    expect(decoded).not.toBeNull();
    expect(decoded!.species).toBe(1025);
    expect(decoded!.abilityId).toBe(316);
    expect(decoded!.ability).toBe('Fire Mane');
    expect(decoded!.heldItemId).toBe(995);
    expect(decoded!.moves).toEqual([920, 850]);
    expect(decoded!.level).toBe(75);
    expect(decoded!.currentHp).toBe(210);
    expect(decoded!.maxHp).toBe(240);
    expect(decoded!.nickname).toBe('Pecha');
  });

  it('autodetecta gen7_expanded cuando el equipo contiene especies Gen 8-9', () => {
    const saveBytes = new Uint8Array(4096);
    const mon1 = buildSyntheticPk7({ ec: 0x10000001, species: 722, abilityId: 65, moves: [33], level: 12, nickname: 'Rowlet' });
    const mon2 = buildSyntheticPk7({ ec: 0x10000002, species: 906, abilityId: 268, moves: [870], level: 14, nickname: 'Sprig' });
    const mon3 = buildSyntheticPk7({ ec: 0x10000003, species: 1025, abilityId: 307, moves: [920], level: 50, nickname: 'Pecha' });

    const baseOff = 512;
    saveBytes.set(mon1, baseOff);
    saveBytes.set(mon2, baseOff + 260);
    saveBytes.set(mon3, baseOff + 520);

    const parsed = parseSaveFile(saveBytes.buffer);
    expect(parsed).not.toBeNull();
    expect(parsed!.format).toBe('gen7_expanded');
    expect(parsed!.team).toHaveLength(3);
    expect(parsed!.team.map((m) => m.species)).toEqual([722, 906, 1025]);
    expect(parsed!.team[1].ability).toBe('Olor Persistente');
    expect(parsed!.team[2].ability).toBe('Títere Tóxico');
  });

  it('mantiene gen7 vanilla sin regresiones en modo normal y permite forzar gen7_expanded', () => {
    const saveBytes = new Uint8Array(4096);
    const mon1 = buildSyntheticPk7({ ec: 0x20000001, species: 722, abilityId: 65, moves: [33], level: 10, nickname: 'Rowlet' });
    const mon2 = buildSyntheticPk7({ ec: 0x20000002, species: 725, abilityId: 66, moves: [52], level: 10, nickname: 'Litten' });

    const baseOff = 512;
    saveBytes.set(mon1, baseOff);
    saveBytes.set(mon2, baseOff + 260);

    const parsedNormal = parseSaveFile(saveBytes.buffer, { alolaVariant: 'normal' });
    expect(parsedNormal).not.toBeNull();
    expect(parsedNormal!.format).toBe('gen7');
    expect(parsedNormal!.team).toHaveLength(2);

    const parsedAuto = parseSaveFile(saveBytes.buffer);
    expect(parsedAuto).not.toBeNull();
    expect(parsedAuto!.format).toBe('gen7');

    const parsedExpanded = parseSaveFile(saveBytes.buffer, { alolaVariant: 'expanded' });
    expect(parsedExpanded).not.toBeNull();
    expect(parsedExpanded!.format).toBe('gen7_expanded');
    expect(parsedExpanded!.team).toHaveLength(2);
  });

  it('incluye catálogo completo de Pokédex #899..#1025, objetos y formas de USUM Expansion', () => {
    expect(pokedex.find((p) => p.id === 899)?.name).toBe('Wyrdeer');
    expect(pokedex.find((p) => p.id === 1000)?.name).toBe('Gholdengo');
    expect(pokedex.find((p) => p.id === 1025)?.name).toBe('Pecharunt');
    expect(resolveItemName(995, 'gen7_expanded')).toBe('Raichunite X');
    expect(resolveItemName(508, 'gen7_expanded')).toBe('Zeraorite');
    expect(resolveUsumExpansionFormName(26, 2)).toBe('Mega Raichu X');
  });
});
