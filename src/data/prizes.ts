import { PrizeResult, TicketType } from '@/types/megalocker';

// Prize pools per ticket tier
// Each tier includes all prizes from lower tiers

const NORMAL_PRIZES: PrizeResult[] = [
  { id: 'recover_1', name: 'Recuperar 1 vida', description: '+1 vida', tier: 'normal', effectType: 'recover_lives', value: 1 },
  { id: 'recover_2', name: 'Recuperar 2 vidas', description: '+2 vidas', tier: 'normal', effectType: 'recover_lives', value: 2 },
  { id: 'recover_3', name: 'Recuperar 3 vidas', description: '+3 vidas', tier: 'normal', effectType: 'recover_lives', value: 3 },
  { id: 'extra_capture_1', name: 'Captura extra', description: '+1 captura extra', tier: 'normal', effectType: 'extra_capture', value: 1 },
  { id: 'revive_1', name: 'Revivir Pokémon', description: 'Revive 1 Pokémon', tier: 'normal', effectType: 'revive_pokemon', value: 1 },
];

const PREMIUM_ONLY_PRIZES: PrizeResult[] = [
  { id: 'recover_4', name: 'Recuperar 4 vidas', description: '+4 vidas', tier: 'premium', effectType: 'recover_lives', value: 4 },
  { id: 'recover_5', name: 'Recuperar 5 vidas', description: '+5 vidas', tier: 'premium', effectType: 'recover_lives', value: 5 },
  { id: 'recover_6', name: 'Recuperar 6 vidas', description: '+6 vidas', tier: 'premium', effectType: 'recover_lives', value: 6 },
  { id: 'extra_capture_2', name: '2 Capturas extra', description: '+2 capturas extra', tier: 'premium', effectType: 'extra_capture', value: 2 },
  { id: 'revive_league_1', name: 'Revivir Pokémon (Liga)', description: 'Revive 1 Pokémon debilitado en la Liga', tier: 'premium', effectType: 'revive_pokemon', value: 1 },
];

const GOD_ONLY_PRIZES: PrizeResult[] = [
  { id: 'recover_7', name: 'Recuperar 7 vidas', description: '+7 vidas', tier: 'god', effectType: 'recover_lives', value: 7 },
  { id: 'recover_8', name: 'Recuperar 8 vidas', description: '+8 vidas', tier: 'god', effectType: 'recover_lives', value: 8 },
  { id: 'recover_9', name: 'Recuperar 9 vidas', description: '+9 vidas', tier: 'god', effectType: 'recover_lives', value: 9 },
  { id: 'recover_10', name: 'Recuperar 10 vidas', description: '+10 vidas', tier: 'god', effectType: 'recover_lives', value: 10 },
  { id: 'extra_capture_routes', name: 'Captura extra ×3 rutas', description: 'Captura extra por 3 rutas', tier: 'god', effectType: 'extra_capture_routes', value: 3 },
  { id: 'wildcard', name: 'Comodín de cambio', description: 'Cambia un Pokémon de tu equipo', tier: 'god', effectType: 'wildcard_change', value: 1 },
  { id: 'wipeout', name: 'Wipeo', description: 'Reintentar un combate perdido', tier: 'god', effectType: 'wipeout', value: 1 },
];

export function getPrizesForTicket(ticketType: TicketType): PrizeResult[] {
  switch (ticketType) {
    case 'normal':
      return [...NORMAL_PRIZES];
    case 'premium':
      return [...NORMAL_PRIZES, ...PREMIUM_ONLY_PRIZES];
    case 'god':
      return [...NORMAL_PRIZES, ...PREMIUM_ONLY_PRIZES, ...GOD_ONLY_PRIZES];
  }
}

export function spinRoulette(ticketType: TicketType): PrizeResult {
  const prizes = getPrizesForTicket(ticketType);
  const randomIndex = Math.floor(Math.random() * prizes.length);
  return prizes[randomIndex];
}
