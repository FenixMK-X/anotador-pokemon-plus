import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as path from 'path';
import { parseRandomizerLog, getEffectiveBossTeam, getEffectiveBossAce } from '@/lib/randomizerParser';

describe('Universal Randomizer FVX Parser', () => {
  // Log real de un Randomlocke de Rojo Fuego (FVX 1.6.2), guardado dentro del repo para que el test corra en GitHub.
  const logPath = path.resolve(__dirname, 'fixtures/rojo-fuego-fvx.log');

  it('parses the real Rojo.gba.log file without errors even without wild pokemon', () => {
    expect(fs.existsSync(logPath)).toBe(true);
    const logText = fs.readFileSync(logPath, 'utf8');

    const result = parseRandomizerLog(logText);
    expect(result).toBeDefined();
    expect(result.gameVersion).toBe('Pokemon Fire Red (S)');
    expect(result.randomizerVersion).toContain('FVX 1.6.2');
    expect(result.seed).toBe('75679992234222');
    expect(result.hasWildRandomized).toBe(false);
    expect(result.wildEncounters).toEqual([]);

    // Level Caps
    expect(result.levelCaps).toBeDefined();
    expect(result.levelCaps?.['brock']).toBe(21);
    expect(result.levelCaps?.['misty']).toBe(32);
    expect(result.levelCaps?.['sabrina']).toBe(65);

    // Starters
    expect(result.starters?.length).toBe(3);
    expect(result.starters?.[0].species).toBe('BULBASAUR');
    expect(result.starters?.[0].item).toBe('IMÁN');

    // Trainers
    expect(result.trainersById).toBeDefined();
    expect(Object.keys(result.trainersById || {}).length).toBeGreaterThan(700);

    // Evolutions
    expect(result.overrides?.[366]?.evolutions).toBeDefined(); // Clamperl
  });

  it('correctly extracts Brock and Champion boss teams via overlay', () => {
    const logText = fs.readFileSync(logPath, 'utf8');
    const parsed = parseRandomizerLog(logText);

    // Brock
    const brockBattle = { id: 'kanto-gym-1', name: 'Brock', category: 'gym', maxLevel: 21 };
    const brockTeam = getEffectiveBossTeam(brockBattle, parsed);
    expect(brockTeam).not.toBeNull();
    expect(brockTeam?.trainerName).toContain('BROCK');
    expect(brockTeam?.pokemon.length).toBe(6);
    expect(brockTeam?.pokemon[0].species).toBe('GEODUDE');
    expect(brockTeam?.pokemon[0].level).toBe(18);

    const brockAce = getEffectiveBossAce(brockBattle, parsed);
    expect(brockAce).not.toBeNull();
    expect(brockAce?.species).toBe('ONIX');
    expect(brockAce?.level).toBe(21);

    // Champion
    const champBattle = { id: 'kanto-champion', name: 'Blue', category: 'champion', maxLevel: 95 };
    const champTeam = getEffectiveBossTeam(champBattle, parsed);
    expect(champTeam).not.toBeNull();
    expect(champTeam?.trainerName).toContain('TEREN');
    expect(champTeam?.pokemon.length).toBe(6);

    const champAce = getEffectiveBossAce(champBattle, parsed);
    expect(champAce).not.toBeNull();
    expect(champAce?.level).toBe(95);
  });
});
