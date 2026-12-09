import { describe, it, expect } from 'vitest';
import {
  isMegaStoneItem,
  isZCrystalItem,
  CombatMechanicType,
} from '@/lib/showdown/mechanicsHelper';

describe('Mechanics Detection & Exclusive Activation Suite (v50.9)', () => {
  describe('isMegaStoneItem', () => {
    it('detecta mega piedras canónicas por nombre e itemShowdown', () => {
      expect(isMegaStoneItem('Lucarionite', 448)).toBe(true);
      expect(isMegaStoneItem('lucarionite')).toBe(true);
      expect(isMegaStoneItem('Charizardite Y', 6)).toBe(true);
      expect(isMegaStoneItem('charizarditey')).toBe(true);
      expect(isMegaStoneItem('Blastoisinite', 9)).toBe(true);
      expect(isMegaStoneItem('Gengarite', 94)).toBe(true);
    });

    it('rechaza objetos que no son mega piedras', () => {
      expect(isMegaStoneItem('leftovers')).toBe(false);
      expect(isMegaStoneItem('choiceband')).toBe(false);
      expect(isMegaStoneItem('focussash')).toBe(false);
      expect(isMegaStoneItem('fightiniumz')).toBe(false);
      expect(isMegaStoneItem('')).toBe(false);
      expect(isMegaStoneItem(undefined)).toBe(false);
    });

    it('Rayquaza: un objeto normal no cuenta como Mega Piedra (auditoría v50.9)', () => {
      expect(isMegaStoneItem('Leftovers', 384)).toBe(false);
      expect(isMegaStoneItem('Life Orb', 384)).toBe(false);
      expect(isMegaStoneItem('Dragon Ascent', 384)).toBe(false);
    });
  });

  describe('isZCrystalItem', () => {
    it('detecta cristales Z elementales correctamente', () => {
      expect(isZCrystalItem('Fightinium Z')).toBe(true);
      expect(isZCrystalItem('fightiniumz')).toBe(true);
      expect(isZCrystalItem('Firium Z')).toBe(true);
      expect(isZCrystalItem('wateriumz')).toBe(true);
      expect(isZCrystalItem('Electrium Z')).toBe(true);
    });

    it('rechaza objetos que no son cristales Z', () => {
      expect(isZCrystalItem('lucarionite')).toBe(false);
      expect(isZCrystalItem('leftovers')).toBe(false);
      expect(isZCrystalItem('')).toBe(false);
      expect(isZCrystalItem(undefined)).toBe(false);
    });
  });

  describe('Selección Exclusiva de Mecánicas Tácticas', () => {
    // Simula la función pura de selección de mecánicas que corre en ClassicArenaView
    function selectAvailableMechanics(params: {
      hasMega: boolean;
      hasZ: boolean;
      hasDyna: boolean;
      isTeraConfigured?: boolean;
      usedMega?: boolean;
      usedZ?: boolean;
      usedDyna?: boolean;
      usedTera?: boolean;
      activeMonHasMechanic?: boolean;
    }): CombatMechanicType[] {
      const canMega = params.hasMega && !params.usedMega && !params.activeMonHasMechanic;
      const canZ = params.hasZ && !params.usedZ;
      const canDyna = params.hasDyna && !params.usedDyna && !params.activeMonHasMechanic;
      const hasAnyOtherSpecial = canMega || canZ || canDyna;
      const canTera = (!hasAnyOtherSpecial || params.isTeraConfigured) && !params.usedTera && !params.activeMonHasMechanic;

      if (canMega) return ['mega'];
      if (canZ) return ['zmove'];
      if (canDyna) return ['dynamax'];
      if (canTera) return ['terastallize'];
      return [];
    }

    it('REGLA DE ORO: Si no tiene ninguna mecánica especial ni objeto, ÚNICAMENTE Teracristalización se activa', () => {
      const mechanics = selectAvailableMechanics({
        hasMega: false,
        hasZ: false,
        hasDyna: false,
      });
      expect(mechanics).toEqual(['terastallize']);
    });

    it('Si tiene Mega Piedra equipada o asignada, ÚNICAMENTE Mega Evolución se activa', () => {
      const mechanics = selectAvailableMechanics({
        hasMega: true,
        hasZ: false,
        hasDyna: false,
      });
      expect(mechanics).toEqual(['mega']);
    });

    it('Si tiene Cristal Z equipado o asignado, ÚNICAMENTE Movimiento Z se activa', () => {
      const mechanics = selectAvailableMechanics({
        hasMega: false,
        hasZ: true,
        hasDyna: false,
      });
      expect(mechanics).toEqual(['zmove']);
    });

    it('Si tiene Dinamax configurado en Equipo, ÚNICAMENTE Dinamax se activa', () => {
      const mechanics = selectAvailableMechanics({
        hasMega: false,
        hasZ: false,
        hasDyna: true,
      });
      expect(mechanics).toEqual(['dynamax']);
    });

    it('Si la mecánica ya fue usada en la batalla, no vuelve a ofrecerse', () => {
      const mechanicsMegaUsed = selectAvailableMechanics({
        hasMega: true,
        hasZ: false,
        hasDyna: false,
        usedMega: true,
        usedTera: true,
      });
      expect(mechanicsMegaUsed).toEqual([]);
    });
  });
});
