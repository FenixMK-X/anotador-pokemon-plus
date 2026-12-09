import { describe, it, expect } from 'vitest';
import { computeSmartBotChoice } from '@/lib/showdown/smartBot';
import type { BattleRequest } from '@/lib/showdown/battleTypes';

// Las peticiones de prueba solo traen los campos que el bot lee.
const asReq = (r: unknown) => r as BattleRequest;

describe('Smart Bot AI Engine', () => {
  it('no emite orden si req.wait es true', () => {
    const req = { wait: true };
    expect(computeSmartBotChoice(asReq(req))).toBe('');
  });

  it('cambia al Pokémon vivo con más vida cuando hay forceSwitch', () => {
    const req = {
      forceSwitch: [true],
      side: {
        pokemon: [
          { ident: 'p2: Charizard', condition: '0 fnt', active: true },
          { ident: 'p2: Blastoise', condition: '40/100', active: false },
          { ident: 'p2: Venusaur', condition: '90/100', active: false },
        ]
      }
    };
    // Venusaur (índice 3) tiene 90% vs Blastoise con 40%
    expect(computeSmartBotChoice(asReq(req))).toBe('switch 3');
  });

  it('evita movimientos con PP agotado o deshabilitados', () => {
    const req = {
      active: [{
        moves: [
          { id: 'fireblast', move: 'Fire Blast', pp: 0, disabled: false },
          { id: 'airslash', move: 'Air Slash', pp: 0, disabled: false },
          { id: 'flamethrower', move: 'Flamethrower', pp: 10, disabled: true },
          { id: 'roost', move: 'Roost', pp: 8, disabled: false },
        ]
      }],
      side: { pokemon: [{ ident: 'p2: Charizard', condition: '100/100', active: true }] }
    };
    // Solo Roost (índice 4) tiene PP > 0 y no está disabled
    expect(computeSmartBotChoice(asReq(req))).toBe('move 4');
  });

  it('agrega mega o terastallize si están disponibles en active', () => {
    const reqMega = {
      active: [{
        moves: [{ id: 'earthquake', move: 'Earthquake', pp: 10, disabled: false }],
        canMegaEvo: true,
      }],
      side: { pokemon: [{ ident: 'p2: Lucario', condition: '100/100', active: true }] }
    };
    expect(computeSmartBotChoice(asReq(reqMega))).toBe('move 1 mega');

    const reqTera = {
      active: [{
        moves: [{ id: 'hydropump', move: 'Hydro Pump', pp: 5, disabled: false }],
        canTerastallize: 'Water',
      }],
      side: { pokemon: [{ ident: 'p2: Blastoise', condition: '100/100', active: true }] }
    };
    expect(computeSmartBotChoice(asReq(reqTera))).toBe('move 1 terastallize');
  });
});
