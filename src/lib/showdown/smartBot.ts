/**
 * Smart Bot AI para Combates de Práctica Offline en Showdown
 * Diseñado para garantizar que el bot NUNCA se cuelgue por PP agotado,
 * movimientos deshabilitados o bloqueos de switch.
 */

import type { BattleRequest, BattleRequestMove, BattleRequestPokemon } from './battleTypes';

export function computeSmartBotChoice(req: BattleRequest | null): string {
  if (!req || req.wait) return '';

  // 0. Team Preview (LocalBattleEngine ya lo responde automáticamente como 'team 1')
  if (req.teamPreview) {
    return '';
  }

  // 1. Force Switch (cuando un Pokémon se debilita o es forzado a salir)
  if (req.forceSwitch) {
    const list = req.side?.pokemon || [];
    const validSwitches: number[] = [];

    list.forEach((p: BattleRequestPokemon, idx: number) => {
      // Condición de vida: no debilitado (fnt) y no activo actualmente
      if (!p.condition?.includes('fnt') && !p.active) {
        validSwitches.push(idx + 1);
      }
    });

    if (validSwitches.length > 0) {
      // Priorizar el Pokémon con mayor porcentaje de salud restante
      const best = validSwitches.reduce((chosen, curr) => {
        const mon = list[curr - 1];
        const chosenMon = list[chosen - 1];
        const currHp = parseHpFraction(mon.condition);
        const chosenHp = parseHpFraction(chosenMon.condition);
        return currHp > chosenHp ? curr : chosen;
      }, validSwitches[0]);

      return `switch ${best}`;
    }
    return '';
  }

  // 2. Turno Normal: Selección de Movimiento / Mecánica Especial
  if (req.active && req.active[0]) {
    const active = req.active[0];
    const moves = active.moves || [];

    // Filtrar solo movimientos que tengan PP disponible y no estén deshabilitados
    const validMoves = moves
      .map((m: BattleRequestMove, idx: number) => ({ ...m, idx: idx + 1 }))
      .filter((m) => !m.disabled && (m.pp === undefined || m.pp > 0));

    if (validMoves.length === 0) {
      // Si todos los movimientos están bloqueados/sin PP, Showdown resuelve con Struggle automáticamente
      return 'move 1';
    }

    // Elegir aleatoriamente con peso en variedad
    const selected = validMoves[Math.floor(Math.random() * validMoves.length)];
    let choiceStr = `move ${selected.idx}`;

    // Activar mecánicas especiales si están disponibles
    if (active.canMegaEvo) {
      choiceStr += ' mega';
    } else if (active.canTerastallize) {
      choiceStr += ' terastallize';
    } else if (active.canDynamax) {
      choiceStr += ' dynamax';
    } else if (active.canZMove && Array.isArray(active.canZMove) && active.canZMove[selected.idx - 1]) {
      choiceStr += ' zmove';
    }

    return choiceStr;
  }

  return 'move 1';
}

function parseHpFraction(condition?: string): number {
  if (!condition || condition.includes('fnt')) return 0;
  const parts = condition.split(' ')[0].split('/');
  if (parts.length === 2) {
    const num = parseFloat(parts[0]);
    const den = parseFloat(parts[1]);
    if (den > 0) return num / den;
  }
  return 1;
}
