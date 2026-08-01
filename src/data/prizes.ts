import { PrizeResult, TicketType } from '@/types/megalocker';

// Prize pools per ticket tier — each tier has its own exclusive prizes

export const NORMAL_PRIZES: PrizeResult[] = [
  { id: 'recover_1', name: 'Recuperar 1 vida', description: '1 vida', tier: 'normal', effectType: 'recover_lives', value: 1 },
  { id: 'recover_2', name: 'Recuperar 2 vidas', description: '2 vidas', tier: 'normal', effectType: 'recover_lives', value: 2 },
  { id: 'recover_3', name: 'Recuperar 3 vidas', description: '3 vidas', tier: 'normal', effectType: 'recover_lives', value: 3 },
  { id: 'extra_capture_1', name: 'Captura extra', description: '1 captura extra', tier: 'normal', effectType: 'extra_capture', value: 1 },
  { id: 'revive_1', name: 'Revivir Pokémon', description: 'Revive 1 Pokémon', tier: 'normal', effectType: 'revive_pokemon', value: 1 },
  { id: 'random_egg_1', name: '🥚 1 Huevo Random', description: 'Obtén 1 Huevo Random', tier: 'normal', effectType: 'random_eggs', value: 1 },
  { id: 'shiny_1', name: '✨ Pokémon Shiny', description: 'Convierte un Pokémon de tu equipo en Shiny', tier: 'normal', effectType: 'shiny_charm', value: 1 },
];

export const PREMIUM_PRIZES: PrizeResult[] = [
  { id: 'recover_4', name: 'Recuperar 4 vidas', description: '4 vidas', tier: 'premium', effectType: 'recover_lives', value: 4 },
  { id: 'recover_5', name: 'Recuperar 5 vidas', description: '5 vidas', tier: 'premium', effectType: 'recover_lives', value: 5 },
  { id: 'recover_6', name: 'Recuperar 6 vidas', description: '6 vidas', tier: 'premium', effectType: 'recover_lives', value: 6 },
  { id: 'extra_capture_2', name: '2 Capturas a decisión', description: 'Elige 2 capturas en cualquier ruta', tier: 'premium', effectType: 'extra_capture', value: 2 },
  { id: 'revive_league_1', name: 'Revivir Pokémon (Liga)', description: 'Revive 1 Pokémon en Alto Mando/Campeón (máx. 6)', tier: 'premium', effectType: 'revive_pokemon_league', value: 1 },
  { id: 'random_egg_2', name: '🥚 2 Huevos Random', description: 'Obtén 2 Huevos Random', tier: 'premium', effectType: 'random_eggs', value: 2 },
  { id: 'shiny_2', name: '✨ Pokémon Shiny', description: 'Convierte un Pokémon de tu equipo en Shiny', tier: 'premium', effectType: 'shiny_charm', value: 1 },
];

export const GOD_PRIZES: PrizeResult[] = [
  { id: 'wipeout', name: 'Wipeo', description: 'Reintentar un combate perdido', tier: 'god', effectType: 'wipeout', value: 1 },
  { id: 'revive_league_2', name: 'Revivir 2 Pokémon (Liga)', description: 'Revive 2 Pokémon en Alto Mando/Campeón (máx. 6)', tier: 'god', effectType: 'revive_pokemon_league', value: 2 },
  { id: 'random_egg_3', name: '🥚 3 Huevos Random', description: 'Obtén 3 Huevos Random', tier: 'god', effectType: 'random_eggs', value: 3 },
];

export const WILDCARD_PRIZES = [
  { name: 'Revivir Pokémon', effect: 'revive' },
  { name: 'Captura Extra', effect: 'extra_capture' },
  { name: '🥚 Huevo Random', effect: 'random_egg' },
  { name: '✨ Pokémon Shiny', effect: 'shiny_charm' },
];

// The miracle prize — added to every tier with different probabilities
export const MIRACLE_PRIZE: PrizeResult = {
  id: 'nuzlocke_miracle', name: '🌈 Milagro del Nuzlocke', description: 'Todos los Pokémon muertos durante toda la run vuelven a la vida', tier: 'god', effectType: 'nuzlocke_miracle', value: 1,
};

// Miracle chance per tier (percentage)
const MIRACLE_CHANCE: Record<TicketType, number> = {
  normal: 0.01,
  premium: 1,
  god: 5,
};

export const LEAGUE_REVIVES_CAP = 6;

export function getPrizesForTicket(ticketType: TicketType, currentLeagueRevives = 0): PrizeResult[] {
  let prizes: PrizeResult[];
  switch (ticketType) {
    case 'normal':
      prizes = [...NORMAL_PRIZES];
      break;
    case 'premium':
      prizes = [...PREMIUM_PRIZES];
      break;
    case 'god':
      prizes = [...GOD_PRIZES];
      break;
  }

  // Filter out league revive prizes if at cap
  if (currentLeagueRevives >= LEAGUE_REVIVES_CAP) {
    prizes = prizes.filter(p => p.effectType !== 'revive_pokemon_league');
  }

  return prizes;
}

/** Weighted spin: checks miracle → normal pool */
export function spinRoulette(ticketType: TicketType, currentLeagueRevives = 0): PrizeResult {
  // Check miracle first
  const miracleRoll = Math.random() * 100;
  if (miracleRoll < MIRACLE_CHANCE[ticketType]) {
    return { ...MIRACLE_PRIZE, tier: ticketType };
  }

  const prizes = getPrizesForTicket(ticketType, currentLeagueRevives);
  const randomIndex = Math.floor(Math.random() * prizes.length);
  return prizes[randomIndex];
}
