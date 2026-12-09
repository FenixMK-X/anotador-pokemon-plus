/**
 * Tipos mínimos del protocolo de Pokémon Showdown que usa el módulo de combate.
 * Describen solo los campos que la app lee de los `|request|` del simulador
 * (@pkmn/sim) y el estado visible de cada lado de la arena.
 */

export interface BattleRequestMove {
  move: string;
  id: string;
  pp?: number;
  maxpp?: number;
  target?: string;
  disabled?: boolean | string;
}

export interface BattleRequestZMove {
  move: string;
  target: string;
}

export interface BattleRequestActive {
  moves: BattleRequestMove[];
  canMegaEvo?: boolean;
  canZMove?: (BattleRequestZMove | null)[];
  canDynamax?: boolean;
  canTerastallize?: string;
  trapped?: boolean;
}

export interface BattleRequestPokemon {
  ident: string;
  details: string;
  condition: string;
  active: boolean;
  stats?: Record<string, number>;
  moves?: string[];
  baseAbility?: string;
  ability?: string;
  item?: string;
  pokeball?: string;
  teraType?: string;
  terastallized?: string;
}

export interface BattleRequest {
  rqid?: number;
  wait?: boolean;
  teamPreview?: boolean;
  forceSwitch?: boolean[];
  active?: BattleRequestActive[];
  side?: {
    name: string;
    id: string;
    pokemon: BattleRequestPokemon[];
  };
}

/** Estado visible del Pokémon activo de un lado, reconstruido desde el log del combate. */
export interface BattleSideState {
  name?: string;
  species?: string;
  hp?: string;
  status?: string;
  rawDetails?: string;
  level?: number;
  teraType?: string;
}

export interface BattleState {
  p1: BattleSideState | null;
  p2: BattleSideState | null;
}
