export interface Nature {
  name: string;
  increasedStat?: 'atk' | 'def' | 'spa' | 'spd' | 'spe';
  decreasedStat?: 'atk' | 'def' | 'spa' | 'spd' | 'spe';
}

export const NATURES: Nature[] = [
  { name: 'Fuerte' },
  { name: 'Huraña', increasedStat: 'atk', decreasedStat: 'def' },
  { name: 'Audaz', increasedStat: 'atk', decreasedStat: 'spe' },
  { name: 'Firme', increasedStat: 'atk', decreasedStat: 'spa' },
  { name: 'Pícara', increasedStat: 'atk', decreasedStat: 'spd' },
  { name: 'Osada', increasedStat: 'def', decreasedStat: 'atk' },
  { name: 'Dócil' },
  { name: 'Plácida', increasedStat: 'def', decreasedStat: 'spe' },
  { name: 'Agitada', increasedStat: 'def', decreasedStat: 'spa' },
  { name: 'Floja', increasedStat: 'def', decreasedStat: 'spd' },
  { name: 'Miedosa', increasedStat: 'spe', decreasedStat: 'atk' },
  { name: 'Activa', increasedStat: 'spe', decreasedStat: 'def' },
  { name: 'Seria' },
  { name: 'Alegre', increasedStat: 'spe', decreasedStat: 'spa' },
  { name: 'Ingenua', increasedStat: 'spe', decreasedStat: 'spd' },
  { name: 'Modesta', increasedStat: 'spa', decreasedStat: 'atk' },
  { name: 'Afable', increasedStat: 'spa', decreasedStat: 'def' },
  { name: 'Mansa', increasedStat: 'spa', decreasedStat: 'spe' },
  { name: 'Tímida' },
  { name: 'Alocada', increasedStat: 'spa', decreasedStat: 'spd' },
  { name: 'Serena', increasedStat: 'spd', decreasedStat: 'atk' },
  { name: 'Amable', increasedStat: 'spd', decreasedStat: 'def' },
  { name: 'Grosera', increasedStat: 'spd', decreasedStat: 'spe' },
  { name: 'Cauta', increasedStat: 'spd', decreasedStat: 'spa' },
  { name: 'Rara' },
];
