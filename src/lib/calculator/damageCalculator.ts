import { getDefensiveMultiplier } from './typeMatrix';
import { CALC_ITEMS } from './itemData';

export interface PokemonStatsInput {
  baseHp: number;
  baseAtk: number;
  baseDef: number;
  baseSpa: number;
  baseSpd: number;
  baseSpe: number;
  level: number;
  ivs?: { hp?: number; atk?: number; def?: number; spa?: number; spd?: number; spe?: number };
  evs?: { hp?: number; atk?: number; def?: number; spa?: number; spd?: number; spe?: number };
  nature?: string; // Ej: Adamant, Modest, etc.
}

export interface StatModifiers {
  atkStage: number; // -6 a +6
  defStage: number;
  spaStage: number;
  spdStage: number;
  speStage: number;
}

export interface DamageCalcParams {
  // Atacante
  attacker: {
    name: string;
    level: number;
    types: string[];
    baseStats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
    ivs?: { atk?: number; spa?: number };
    evs?: { atk?: number; spa?: number };
    nature?: string;
    stage?: number; // -6 a +6 para la estadística ofensiva
    item?: string;
    isTerastallized?: boolean;
    teraType?: string;
    isCritical?: boolean;
  };
  // Defensor
  defender: {
    name: string;
    level: number;
    types: string[];
    baseStats: { hp: number; atk: number; def: number; spa: number; spd: number; spe: number };
    ivs?: { hp?: number; def?: number; spd?: number };
    evs?: { hp?: number; def?: number; spd?: number };
    nature?: string;
    stage?: number; // -6 a +6 para la estadística defensiva
    item?: string;
    isTerastallized?: boolean;
    teraType?: string;
    hasReflect?: boolean;
    hasLightScreen?: boolean;
  };
  // Movimiento
  move: {
    name: string;
    power: number;
    type: string;
    category: 'physical' | 'special' | 'status';
  };
  // Entorno
  environment?: {
    weather?: 'none' | 'sun' | 'rain' | 'sandstorm' | 'snow';
    terrain?: 'none' | 'electric' | 'grassy' | 'psychic' | 'misty';
  };
}

export interface DamageResult {
  minDamage: number;
  maxDamage: number;
  rolls: number[];
  minPercent: number;
  maxPercent: number;
  defenderMaxHp: number;
  effectiveness: number;
  isStab: boolean;
  description: string;
  koChance: string;
}

/**
 * Multiplicador por etapa de estadística (-6 a +6)
 */
export function getStageMultiplier(stage: number): number {
  const s = Math.max(-6, Math.min(6, stage));
  if (s >= 0) {
    return (2 + s) / 2;
  } else {
    return 2 / (2 - s);
  }
}

/**
 * Calcula los PS máximos
 */
export function calculateMaxHp(baseHp: number = 50, level: number = 50, iv: number = 31, ev: number = 0): number {
  const hp = baseHp || 50;
  const lvl = level || 50;
  if (hp === 1) return 1; // Shedinja
  return Math.floor(((2 * hp + (iv ?? 31) + Math.floor((ev ?? 0) / 4)) * lvl) / 100) + lvl + 10;
}

/**
 * Calcula una estadística que no sea PS
 */
export function calculateStat(
  base: number = 50,
  level: number = 50,
  iv: number = 31,
  ev: number = 0,
  natureMod: number = 1.0
): number {
  const b = base || 50;
  const lvl = level || 50;
  const raw = Math.floor(((2 * b + (iv ?? 31) + Math.floor((ev ?? 0) / 4)) * lvl) / 100) + 5;
  return Math.max(1, Math.floor(raw * (natureMod || 1.0)));
}

/**
 * Ejecuta la fórmula canónica de daño de Showdown / Gen 9
 */
export function calculateDamage(params: DamageCalcParams): DamageResult {
  const { attacker, defender, move, environment } = params;

  if (move.category === 'status' || (move.power || 0) <= 0) {
    const defHp = calculateMaxHp(defender.baseStats?.hp, defender.level);
    return {
      minDamage: 0,
      maxDamage: 0,
      rolls: Array(16).fill(0),
      minPercent: 0,
      maxPercent: 0,
      defenderMaxHp: defHp,
      effectiveness: 1,
      isStab: false,
      description: `${attacker.name} usó ${move.name} (Movimiento de Estado).`,
      koChance: 'Sin daño directo',
    };
  }

  // 1. Estadísticas Base y PS del Defensor
  const defHp = Math.max(1, calculateMaxHp(defender.baseStats?.hp, defender.level, defender.ivs?.hp ?? 31, defender.evs?.hp ?? 0));

  // 2. Estadísticas Ofensivas y Defensivas
  const isPhysical = move.category === 'physical';
  let atkStat = isPhysical
    ? calculateStat(attacker.baseStats?.atk, attacker.level, attacker.ivs?.atk ?? 31, attacker.evs?.atk ?? 0)
    : calculateStat(attacker.baseStats?.spa, attacker.level, attacker.ivs?.spa ?? 31, attacker.evs?.spa ?? 0);

  let defStat = isPhysical
    ? calculateStat(defender.baseStats?.def, defender.level, defender.ivs?.def ?? 31, defender.evs?.def ?? 0)
    : calculateStat(defender.baseStats?.spd, defender.level, defender.ivs?.spd ?? 31, defender.evs?.spd ?? 0);

  // Mineral evolutivo / chaleco asalto
  if (defender.item === 'eviolite') {
    defStat = Math.floor(defStat * 1.5);
  } else if (!isPhysical && defender.item === 'assault-vest') {
    defStat = Math.floor(defStat * 1.5);
  }

  // Aplicar etapas (-6 a +6)
  if (attacker.stage) atkStat = Math.max(1, Math.floor(atkStat * getStageMultiplier(attacker.stage)));
  if (defender.stage) defStat = Math.max(1, Math.floor(defStat * getStageMultiplier(defender.stage)));

  // 3. Tipos efectivos para STAB y Efectividad
  const attackerTypes = attacker.isTerastallized && attacker.teraType ? [attacker.teraType] : attacker.types;
  const defenderTypes = defender.isTerastallized && defender.teraType ? [defender.teraType] : defender.types;

  const moveType = move.type.toLowerCase();
  const effectiveness = getDefensiveMultiplier(moveType, defenderTypes);

  if (effectiveness === 0) {
    return {
      minDamage: 0,
      maxDamage: 0,
      rolls: Array(16).fill(0),
      minPercent: 0,
      maxPercent: 0,
      defenderMaxHp: defHp,
      effectiveness: 0,
      isStab: attackerTypes.map(t => t.toLowerCase()).includes(moveType),
      description: `No afecta a ${defender.name} (Inmunidad).`,
      koChance: 'Inmune (0% daño)',
    };
  }

  // 4. STAB
  const isStab = attackerTypes.map(t => t.toLowerCase()).includes(moveType);
  let stabMod = isStab ? 1.5 : 1.0;
  if (attacker.isTerastallized && attacker.teraType?.toLowerCase() === moveType && attacker.types.map(t => t.toLowerCase()).includes(moveType)) {
    stabMod = 2.0; // Adaptabilidad / Doble STAB Tera
  }

  // 5. Clima
  let weatherMod = 1.0;
  if (environment?.weather === 'sun') {
    if (moveType === 'fire') weatherMod = 1.5;
    else if (moveType === 'water') weatherMod = 0.5;
  } else if (environment?.weather === 'rain') {
    if (moveType === 'water') weatherMod = 1.5;
    else if (moveType === 'fire') weatherMod = 0.5;
  }

  // 6. Pantallas
  let screenMod = 1.0;
  if (isPhysical && defender.hasReflect) screenMod = 0.5;
  if (!isPhysical && defender.hasLightScreen) screenMod = 0.5;

  // 7. Golpe Crítico
  const critMod = attacker.isCritical ? 1.5 : 1.0;

  // 8. Objeto atacante
  let itemMod = 1.0;
  const attItem = attacker.item || 'none';
  if (attItem === 'life-orb') itemMod = 1.3;
  else if (isPhysical && attItem === 'choice-band') itemMod = 1.5;
  else if (!isPhysical && attItem === 'choice-specs') itemMod = 1.5;
  else if (attItem === 'expert-belt' && effectiveness > 1) itemMod = 1.2;
  else if (isPhysical && attItem === 'muscle-band') itemMod = 1.1;
  else if (!isPhysical && attItem === 'wise-glasses') itemMod = 1.1;
  else if (attItem === 'light-ball' && attacker.name.toLowerCase().includes('pikachu')) itemMod = 2.0;
  else if (attItem === 'thick-club' && isPhysical && (attacker.name.toLowerCase().includes('cubone') || attacker.name.toLowerCase().includes('marowak'))) itemMod = 2.0;
  else if (attItem === 'soul-dew' && (moveType === 'dragon' || moveType === 'psychic') && (attacker.name.toLowerCase().includes('latios') || attacker.name.toLowerCase().includes('latias'))) itemMod = 1.2;
  else {
    const matchedItem = CALC_ITEMS.find(i => i.id === attItem);
    if (matchedItem?.category === 'type-boost' && matchedItem.typeBoost === moveType && matchedItem.multiplier) {
      itemMod = matchedItem.multiplier;
    }
  }

  // 9. Objeto defensor (Bayas reductoras, Banda Focus, etc.)
  let defItemMod = 1.0;
  const defItem = defender.item || 'none';
  const matchedDefItem = CALC_ITEMS.find(i => i.id === defItem);
  if (matchedDefItem?.category === 'berry') {
    if (matchedDefItem.id === 'berry-chilan' && moveType === 'normal') {
      defItemMod = 0.5;
    } else if (matchedDefItem.typeBoost === moveType && effectiveness > 1) {
      defItemMod = 0.5;
    }
  }

  // 10. Cálculo de Base Damage
  const baseStep1 = Math.floor((2 * attacker.level) / 5) + 2;
  const baseStep2 = Math.floor((baseStep1 * move.power * (atkStat / defStat)) / 50) + 2;

  // 11. Rolls de 0.85 a 1.00 (16 valores enteros)
  const rolls: number[] = [];
  for (let i = 85; i <= 100; i++) {
    let d = Math.floor((baseStep2 * i) / 100);
    d = Math.floor(d * weatherMod);
    d = Math.floor(d * critMod);
    d = Math.floor(d * stabMod);
    d = Math.floor(d * effectiveness);
    d = Math.floor(d * screenMod);
    d = Math.floor(d * itemMod);
    d = Math.floor(d * defItemMod);
    if (defItem === 'focus-sash' && d >= defHp) {
      d = defHp - 1; // Banda Focus: sobrevive con 1 PS
    }
    rolls.push(Math.max(1, d));
  }

  const minDamage = rolls[0];
  const maxDamage = rolls[rolls.length - 1];
  const minPercent = Number(((minDamage / defHp) * 100).toFixed(1));
  const maxPercent = Number(((maxDamage / defHp) * 100).toFixed(1));

  // Cálculo de KO Chance
  let koChance = '';
  if (minDamage >= defHp) {
    koChance = '💥 OHKO Garantizado (100%)';
  } else if (maxDamage >= defHp) {
    const ohkoRolls = rolls.filter(r => r >= defHp).length;
    const pct = ((ohkoRolls / 16) * 100).toFixed(1);
    koChance = `⚡ Probabilidad de OHKO: ${pct}%`;
  } else if (minDamage * 2 >= defHp) {
    koChance = '⚔️ 2HKO Garantizado';
  } else if (maxDamage * 2 >= defHp) {
    koChance = '⚔️ Posible 2HKO';
  } else if (minDamage * 3 >= defHp) {
    koChance = '🛡️ 3HKO Seguro';
  } else {
    koChance = '🛡️ Más de 3 golpes requeridos';
  }

  const description = `${attacker.name} (Nv. ${attacker.level}) ${move.name} vs ${defender.name} (Nv. ${defender.level}): ${minDamage} - ${maxDamage} (${minPercent}% - ${maxPercent}%)`;

  return {
    minDamage,
    maxDamage,
    rolls,
    minPercent,
    maxPercent,
    defenderMaxHp: defHp,
    effectiveness,
    isStab,
    description,
    koChance,
  };
}
