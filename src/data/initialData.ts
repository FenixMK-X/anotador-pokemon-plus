import { Region, Battle, Nature, INITIAL_REGION_LIVES } from '@/types/megalocker';

export const INITIAL_REGIONS: Region[] = [
  { id: 'kanto', name: 'Kanto', game: 'Rojo Fuego/Verde Hoja', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 1, icon: '🔴' },
  { id: 'hoenn', name: 'Hoenn', game: 'Rubí/Zafiro/Esmeralda', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 2, icon: '💎' },
  { id: 'johto', name: 'Johto', game: 'HeartGold/Soulsilver', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 3, icon: '🥇' },
  { id: 'sinnoh', name: 'Sinnoh', game: 'Diamante/Perla/Platino', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 4, icon: '💠' },
  { id: 'unova', name: 'Teselia', game: 'Negro/Blanco', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 5, icon: '⚫' },
  { id: 'kalos', name: 'Kalos', game: 'X/Y', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 6, icon: '✨' },
  { id: 'alola', name: 'Alola', game: 'Ultra Sol/Ultra Luna', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 7, icon: '🌺' },
  { id: 'galar', name: 'Galar', game: 'Espada/Escudo', startingLives: INITIAL_REGION_LIVES, remainingLives: INITIAL_REGION_LIVES, orderIndex: 8, icon: '⚔️' },
  
];

export const INITIAL_BATTLES: Battle[] = [
  // ══════════════════════════════════════════════
  // Kanto — Rojo Fuego/Verde Hoja (niveles verificados, +50%)
  // ══════════════════════════════════════════════
  { id: 'kanto-gym-1', name: 'Brock', category: 'gym', maxLevel: 21, completed: false, regionId: 'kanto' },         // Onix 14 → 21
  { id: 'kanto-gym-2', name: 'Misty', category: 'gym', maxLevel: 32, completed: false, regionId: 'kanto' },         // Starmie 21 → 32
  { id: 'kanto-gym-3', name: 'Lt. Surge', category: 'gym', maxLevel: 36, completed: false, regionId: 'kanto' },     // Raichu 24 → 36
  { id: 'kanto-gym-4', name: 'Erika', category: 'gym', maxLevel: 44, completed: false, regionId: 'kanto' },         // Vileplume 29 → 44
  { id: 'kanto-gym-5', name: 'Koga', category: 'gym', maxLevel: 65, completed: false, regionId: 'kanto' },          // Weezing 43 → 65
  { id: 'kanto-gym-6', name: 'Sabrina', category: 'gym', maxLevel: 65, completed: false, regionId: 'kanto' },       // Alakazam 43 → 65
  { id: 'kanto-gym-7', name: 'Blaine', category: 'gym', maxLevel: 71, completed: false, regionId: 'kanto' },        // Arcanine 47 → 71
  { id: 'kanto-gym-8', name: 'Giovanni', category: 'gym', maxLevel: 75, completed: false, regionId: 'kanto' },      // Rhydon 50 → 75
  { id: 'kanto-elite-1', name: 'Lorelei', category: 'elite', maxLevel: 81, completed: false, regionId: 'kanto' },   // Lapras 54 → 81
  { id: 'kanto-elite-2', name: 'Bruno', category: 'elite', maxLevel: 84, completed: false, regionId: 'kanto' },     // Machamp 56 → 84
  { id: 'kanto-elite-3', name: 'Agatha', category: 'elite', maxLevel: 87, completed: false, regionId: 'kanto' },    // Gengar 58 → 87
  { id: 'kanto-elite-4', name: 'Lance', category: 'elite', maxLevel: 90, completed: false, regionId: 'kanto' },     // Dragonite 60 → 90
  { id: 'kanto-champion', name: 'Blue', category: 'champion', maxLevel: 95, completed: false, regionId: 'kanto' },  // Starter 63 → 95

  // ══════════════════════════════════════════════
  // Johto — HeartGold/Soulsilver (niveles verificados, +50%)
  // ══════════════════════════════════════════════
  { id: 'johto-gym-1', name: 'Pegaso', category: 'gym', maxLevel: 20, completed: false, regionId: 'johto' },       // Pidgeotto 13 → 20
  { id: 'johto-gym-2', name: 'Antón', category: 'gym', maxLevel: 26, completed: false, regionId: 'johto' },         // Scyther 17 → 26
  { id: 'johto-gym-3', name: 'Blanca', category: 'gym', maxLevel: 29, completed: false, regionId: 'johto' },       // Miltank 19 → 29
  { id: 'johto-gym-4', name: 'Morty', category: 'gym', maxLevel: 38, completed: false, regionId: 'johto' },         // Gengar 25 → 38
  { id: 'johto-gym-5', name: 'Aníbal', category: 'gym', maxLevel: 47, completed: false, regionId: 'johto' },         // Poliwrath 31 → 47
  { id: 'johto-gym-6', name: 'Jasmine', category: 'gym', maxLevel: 53, completed: false, regionId: 'johto' },       // Steelix 35 → 53
  { id: 'johto-gym-7', name: 'Fredo', category: 'gym', maxLevel: 51, completed: false, regionId: 'johto' },         // Piloswine 34 → 51
  { id: 'johto-gym-8', name: 'Devora', category: 'gym', maxLevel: 62, completed: false, regionId: 'johto' },         // Kingdra 41 → 62
  { id: 'johto-elite-1', name: 'Mento', category: 'elite', maxLevel: 63, completed: false, regionId: 'johto' },      // Xatu 42 → 63
  { id: 'johto-elite-2', name: 'Koga', category: 'elite', maxLevel: 66, completed: false, regionId: 'johto' },      // Crobat 44 → 66
  { id: 'johto-elite-3', name: 'Bruno', category: 'elite', maxLevel: 69, completed: false, regionId: 'johto' },     // Machamp 46 → 69
  { id: 'johto-elite-4', name: 'Karen', category: 'elite', maxLevel: 71, completed: false, regionId: 'johto' },     // Houndoom 47 → 71
  { id: 'johto-champion', name: 'Lance', category: 'champion', maxLevel: 75, completed: false, regionId: 'johto' }, // Dragonite 50 → 75

  // ══════════════════════════════════════════════
  // Hoenn — Esmeralda (niveles verificados, +50%)
  // ══════════════════════════════════════════════
  { id: 'hoenn-gym-1', name: 'Petra', category: 'gym', maxLevel: 23, completed: false, regionId: 'hoenn' },       // Nosepass 15 → 23
  { id: 'hoenn-gym-2', name: 'Marcial', category: 'gym', maxLevel: 29, completed: false, regionId: 'hoenn' },        // Makuhita 19 → 29
  { id: 'hoenn-gym-3', name: 'Erico', category: 'gym', maxLevel: 36, completed: false, regionId: 'hoenn' },       // Manectric 24 → 36
  { id: 'hoenn-gym-4', name: 'Candela', category: 'gym', maxLevel: 44, completed: false, regionId: 'hoenn' },      // Torkoal 29 → 44
  { id: 'hoenn-gym-5', name: 'Norman', category: 'gym', maxLevel: 47, completed: false, regionId: 'hoenn' },        // Slaking 31 → 47
  { id: 'hoenn-gym-6', name: 'Alana', category: 'gym', maxLevel: 50, completed: false, regionId: 'hoenn' },        // Altaria 33 → 50
  { id: 'hoenn-gym-7', name: 'Vito & Leti', category: 'gym', maxLevel: 63, completed: false, regionId: 'hoenn' },   // Solrock/Lunatone 42 → 63
  { id: 'hoenn-gym-8', name: 'Galano', category: 'gym', maxLevel: 69, completed: false, regionId: 'hoenn' },  // Kingdra 46 → 69
  { id: 'hoenn-elite-1', name: 'Sixto', category: 'elite', maxLevel: 74, completed: false, regionId: 'hoenn' },    // Absol 49 → 74
  { id: 'hoenn-elite-2', name: 'Fátima', category: 'elite', maxLevel: 77, completed: false, regionId: 'hoenn' },    // Dusclops 51 → 77
  { id: 'hoenn-elite-3', name: 'Níeva', category: 'elite', maxLevel: 80, completed: false, regionId: 'hoenn' },    // Walrein 53 → 80
  { id: 'hoenn-elite-4', name: 'Dracón', category: 'elite', maxLevel: 83, completed: false, regionId: 'hoenn' },     // Salamence 55 → 83
  { id: 'hoenn-champion', name: 'Plubio', category: 'champion', maxLevel: 87, completed: false, regionId: 'hoenn' }, // Milotic 58 → 87

  // ══════════════════════════════════════════════
  // Sinnoh — Diamante/Perla (niveles verificados, +50%)
  // ══════════════════════════════════════════════
  { id: 'sinnoh-gym-1', name: 'Roco', category: 'gym', maxLevel: 21, completed: false, regionId: 'sinnoh' },       // Cranidos 14 → 21
  { id: 'sinnoh-gym-2', name: 'Gardenia', category: 'gym', maxLevel: 33, completed: false, regionId: 'sinnoh' },    // Roserade 22 → 33
  { id: 'sinnoh-gym-3', name: 'Fantina', category: 'gym', maxLevel: 39, completed: false, regionId: 'sinnoh' },     // Mismagius 26 → 39
  { id: 'sinnoh-gym-4', name: 'Brega', category: 'gym', maxLevel: 48, completed: false, regionId: 'sinnoh' },       // Lucario 32 → 48
  { id: 'sinnoh-gym-5', name: 'Mananti', category: 'gym', maxLevel: 56, completed: false, regionId: 'sinnoh' },     // Floatzel 37 → 56
  { id: 'sinnoh-gym-6', name: 'Acerón', category: 'gym', maxLevel: 62, completed: false, regionId: 'sinnoh' },       // Bastiodon 41 → 62
  { id: 'sinnoh-gym-7', name: 'Inverna', category: 'gym', maxLevel: 66, completed: false, regionId: 'sinnoh' },     // Abomasnow 44 → 66
  { id: 'sinnoh-gym-8', name: 'Lectro', category: 'gym', maxLevel: 75, completed: false, regionId: 'sinnoh' },     // Electivire 50 → 75
  { id: 'sinnoh-elite-1', name: 'Alecrán', category: 'elite', maxLevel: 80, completed: false, regionId: 'sinnoh' },   // Drapion 53 → 80
  { id: 'sinnoh-elite-2', name: 'Gaia', category: 'elite', maxLevel: 83, completed: false, regionId: 'sinnoh' },  // Hippowdon 55 → 83
  { id: 'sinnoh-elite-3', name: 'Fausto', category: 'elite', maxLevel: 86, completed: false, regionId: 'sinnoh' },   // Infernape 57 → 86
  { id: 'sinnoh-elite-4', name: 'Delos', category: 'elite', maxLevel: 89, completed: false, regionId: 'sinnoh' },  // Bronzong 59 → 89
  { id: 'sinnoh-champion', name: 'Cynthia', category: 'champion', maxLevel: 93, completed: false, regionId: 'sinnoh' }, // Garchomp 62 → 93

  // ══════════════════════════════════════════════
  // Teselia — Negro/Blanco (niveles verificados, +50%)
  // ══════════════════════════════════════════════
  { id: 'unova-gym-1', name: 'Maíz/Zeo/Bento', category: 'gym', maxLevel: 21, completed: false, regionId: 'unova' }, // Pansage/etc 14 → 21
  { id: 'unova-gym-2', name: 'Aloe', category: 'gym', maxLevel: 30, completed: false, regionId: 'unova' },        // Watchog 20 → 30
  { id: 'unova-gym-3', name: 'Camus', category: 'gym', maxLevel: 35, completed: false, regionId: 'unova' },         // Leavanny 23 → 35
  { id: 'unova-gym-4', name: 'Camila', category: 'gym', maxLevel: 41, completed: false, regionId: 'unova' },         // Zebstrika 27 → 41
  { id: 'unova-gym-5', name: 'Yakón', category: 'gym', maxLevel: 47, completed: false, regionId: 'unova' },          // Excadrill 31 → 47
  { id: 'unova-gym-6', name: 'Gerania', category: 'gym', maxLevel: 53, completed: false, regionId: 'unova' },         // Swanna 35 → 53
  { id: 'unova-gym-7', name: 'Junco', category: 'gym', maxLevel: 59, completed: false, regionId: 'unova' },        // Beartic 39 → 59
  { id: 'unova-gym-8', name: 'Drayden/Iris', category: 'gym', maxLevel: 65, completed: false, regionId: 'unova' },  // Haxorus 43 → 65
  { id: 'unova-elite-1', name: 'Anís', category: 'elite', maxLevel: 75, completed: false, regionId: 'unova' },  // Chandelure 50 → 75
  { id: 'unova-elite-2', name: 'Aza', category: 'elite', maxLevel: 75, completed: false, regionId: 'unova' },  // Bisharp 50 → 75
  { id: 'unova-elite-3', name: 'Catleya', category: 'elite', maxLevel: 75, completed: false, regionId: 'unova' },   // Gothitelle 50 → 75
  { id: 'unova-elite-4', name: 'Lotto', category: 'elite', maxLevel: 75, completed: false, regionId: 'unova' },   // Mienshao 50 → 75
  { id: 'unova-champion', name: 'N', category: 'champion', maxLevel: 78, completed: false, regionId: 'unova' }, // Reshiram 52 → 78
  { id: 'unova-champion-2', name: 'Ghetsis', category: 'champion', maxLevel: 79, completed: false, regionId: 'unova' }, // Hydreigon 52 → 78


  // ══════════════════════════════════════════════
  // Kalos — X/Y (niveles verificados, +50%)
  // ══════════════════════════════════════════════
  { id: 'kalos-gym-1', name: 'Viola', category: 'gym', maxLevel: 18, completed: false, regionId: 'kalos' },         // Vivillon 12 → 18
  { id: 'kalos-gym-2', name: 'Lino', category: 'gym', maxLevel: 38, completed: false, regionId: 'kalos' },         // Tyrunt 25 → 38
  { id: 'kalos-gym-3', name: 'Corelia', category: 'gym', maxLevel: 48, completed: false, regionId: 'kalos' },       // Hawlucha 32 → 48
  { id: 'kalos-gym-4', name: 'Amaro', category: 'gym', maxLevel: 51, completed: false, regionId: 'kalos' },         // Gogoat 34 → 51
  { id: 'kalos-gym-5', name: 'Lem', category: 'gym', maxLevel: 56, completed: false, regionId: 'kalos' },       // Heliolisk 37 → 56
  { id: 'kalos-gym-6', name: 'Valeria', category: 'gym', maxLevel: 63, completed: false, regionId: 'kalos' },       // Sylveon 42 → 63
  { id: 'kalos-gym-7', name: 'Ástrid', category: 'gym', maxLevel: 72, completed: false, regionId: 'kalos' },       // Meowstic 48 → 72
  { id: 'kalos-gym-8', name: 'Édel', category: 'gym', maxLevel: 89, completed: false, regionId: 'kalos' },       // Avalugg 59 → 89
  { id: 'kalos-elite-1', name: 'Malva', category: 'elite', maxLevel: 98, completed: false, regionId: 'kalos' },     // Talonflame 65 → 98
  { id: 'kalos-elite-2', name: 'Narciso', category: 'elite', maxLevel: 98, completed: false, regionId: 'kalos' },   // Barbaracle 65 → 98
  { id: 'kalos-elite-3', name: 'Tileo', category: 'elite', maxLevel: 98, completed: false, regionId: 'kalos' },  // Aegislash 65 → 98
  { id: 'kalos-elite-4', name: 'Drácena', category: 'elite', maxLevel: 98, completed: false, regionId: 'kalos' },    // Noivern 65 → 98
  { id: 'kalos-champion', name: 'Diantha', category: 'champion', maxLevel: 100, completed: false, regionId: 'kalos' }, // Gardevoir 68 → 102 (cap 100)

  // ══════════════════════════════════════════════════════
  // Alola — Ultra Sol/Ultra Luna (niveles verificados, +50%)
  // ══════════════════════════════════════════════════════
  { id: 'alola-dominant-1', name: 'Gumshoos/Raticate', category: 'dominant', maxLevel: 18, completed: false, regionId: 'alola' },  // Lv 12 → 18
  { id: 'alola-kahuna-1', name: 'Kaudan', category: 'kahuna', maxLevel: 24, completed: false, regionId: 'alola' },                   // Crabrawler 16 → 24
  { id: 'alola-dominant-2', name: 'Araquanid', category: 'dominant', maxLevel: 30, completed: false, regionId: 'alola' },           // Lv 20 → 30
  { id: 'alola-dominant-3', name: 'Marowak', category: 'dominant', maxLevel: 33, completed: false, regionId: 'alola' },             // Lv 22 → 33
  { id: 'alola-dominant-4', name: 'Lurantis', category: 'dominant', maxLevel: 36, completed: false, regionId: 'alola' },            // Lv 24 → 36
  { id: 'alola-kahuna-2', name: 'Mayla', category: 'kahuna', maxLevel: 42, completed: false, regionId: 'alola' },                  // Lycanroc 28 → 42
  { id: 'alola-dominant-5', name: 'Togedemaru', category: 'dominant', maxLevel: 50, completed: false, regionId: 'alola' },          // Lv 33 → 50
  { id: 'alola-dominant-6', name: 'Mimikyu', category: 'dominant', maxLevel: 53, completed: false, regionId: 'alola' },             // Lv 35 → 53
  { id: 'alola-kahuna-3', name: 'Denio', category: 'kahuna', maxLevel: 66, completed: false, regionId: 'alola' },                    // Persian 44 → 66
  { id: 'alola-dominant-7', name: 'Kommo-o', category: 'dominant', maxLevel: 74, completed: false, regionId: 'alola' },             // Lv 49 → 74
  { id: 'alola-dominant-8', name: 'Ribombee', category: 'dominant', maxLevel: 83, completed: false, regionId: 'alola' },            // Lv 55 → 83
  { id: 'alola-kahuna-4', name: 'Hela', category: 'kahuna', maxLevel: 81, completed: false, regionId: 'alola' },                    // Mudsdale 54 → 81
  { id: 'alola-elite-1', name: 'Molayne', category: 'elite', maxLevel: 86, completed: false, regionId: 'alola' },                   // Dugtrio 57 → 86
  { id: 'alola-elite-2', name: 'Mayla', category: 'elite', maxLevel: 86, completed: false, regionId: 'alola' },                    // Lycanroc 57 → 86
  { id: 'alola-elite-3', name: 'Acerola', category: 'elite', maxLevel: 86, completed: false, regionId: 'alola' },                   // Palossand 57 → 86
  { id: 'alola-elite-4', name: 'Kahili', category: 'elite', maxLevel: 86, completed: false, regionId: 'alola' },                    // Toucannon 57 → 86
  { id: 'alola-champion', name: 'Tilo', category: 'champion', maxLevel: 90, completed: false, regionId: 'alola' },                   // Starter 60 → 90

  // ══════════════════════════════════════════════
  // Galar — Espada/Escudo (niveles verificados, +50%)
  // ══════════════════════════════════════════════
  { id: 'galar-gym-1', name: 'Percy', category: 'gym', maxLevel: 30, completed: false, regionId: 'galar' },          // Eldegoss 20 → 30
  { id: 'galar-gym-2', name: 'Cathy', category: 'gym', maxLevel: 36, completed: false, regionId: 'galar' },         // Drednaw 24 → 36
  { id: 'galar-gym-3', name: 'Kabu', category: 'gym', maxLevel: 41, completed: false, regionId: 'galar' },          // Centiskorch 27 → 41
  { id: 'galar-gym-4', name: 'Alister', category: 'gym', maxLevel: 54, completed: false, regionId: 'galar' },  // Machamp/Gengar 36 → 54
  { id: 'galar-gym-5', name: 'Sally', category: 'gym', maxLevel: 57, completed: false, regionId: 'galar' },          // Alcremie 38 → 57
  { id: 'galar-gym-6', name: 'Mel', category: 'gym', maxLevel: 63, completed: false, regionId: 'galar' }, // Coalossal/Lapras 42 → 63
  { id: 'galar-gym-7', name: 'Alistair', category: 'gym', maxLevel: 69, completed: false, regionId: 'galar' },         // Obstagoon 46 → 69
  { id: 'galar-gym-8', name: 'Roy', category: 'gym', maxLevel: 72, completed: false, regionId: 'galar' },        // Duraludon 48 → 72
  { id: 'galar-elite-1', name: 'Marnie', category: 'elite', maxLevel: 74, completed: false, regionId: 'galar' },    // Grimmsnarl 49 → 74
  { id: 'galar-elite-2', name: 'Hop', category: 'elite', maxLevel: 75, completed: false, regionId: 'galar' },       // Dubwool 50 → 75
  { id: 'galar-elite-3', name: 'Bede', category: 'elite', maxLevel: 77, completed: false, regionId: 'galar' },      // Hatterene 51 → 77
  { id: 'galar-champion', name: 'Leon', category: 'champion', maxLevel: 98, completed: false, regionId: 'galar' },  // Charizard 65 → 98
];

export const BATTLE_ORDER_MAP = new Map<string, number>(
  INITIAL_BATTLES.map((b, idx) => [b.id, idx])
);

export function sortBattlesCanonical(battles: Battle[]): Battle[] {
  return [...battles].sort((a, b) => {
    const idxA = BATTLE_ORDER_MAP.get(a.id);
    const idxB = BATTLE_ORDER_MAP.get(b.id);
    if (idxA !== undefined && idxB !== undefined) {
      return idxA - idxB;
    }
    if (idxA !== undefined) return -1;
    if (idxB !== undefined) return 1;
    return a.maxLevel - b.maxLevel;
  });
}

export const NATURES: Nature[] = [
  { id: 'hardy', name: 'Hardy', nameEs: 'Fuerte', statUp: null, statDown: null },
  { id: 'lonely', name: 'Lonely', nameEs: 'Huraña', statUp: 'Ataque', statDown: 'Defensa' },
  { id: 'brave', name: 'Brave', nameEs: 'Audaz', statUp: 'Ataque', statDown: 'Velocidad' },
  { id: 'adamant', name: 'Adamant', nameEs: 'Firme', statUp: 'Ataque', statDown: 'At. Esp.' },
  { id: 'naughty', name: 'Naughty', nameEs: 'Pícara', statUp: 'Ataque', statDown: 'Def. Esp.' },
  { id: 'bold', name: 'Bold', nameEs: 'Osada', statUp: 'Defensa', statDown: 'Ataque' },
  { id: 'docile', name: 'Docile', nameEs: 'Dócil', statUp: null, statDown: null },
  { id: 'relaxed', name: 'Relaxed', nameEs: 'Plácida', statUp: 'Defensa', statDown: 'Velocidad' },
  { id: 'impish', name: 'Impish', nameEs: 'Agitada', statUp: 'Defensa', statDown: 'At. Esp.' },
  { id: 'lax', name: 'Lax', nameEs: 'Floja', statUp: 'Defensa', statDown: 'Def. Esp.' },
  { id: 'timid', name: 'Timid', nameEs: 'Miedosa', statUp: 'Velocidad', statDown: 'Ataque' },
  { id: 'hasty', name: 'Hasty', nameEs: 'Activa', statUp: 'Velocidad', statDown: 'Defensa' },
  { id: 'serious', name: 'Serious', nameEs: 'Seria', statUp: null, statDown: null },
  { id: 'jolly', name: 'Jolly', nameEs: 'Alegre', statUp: 'Velocidad', statDown: 'At. Esp.' },
  { id: 'naive', name: 'Naive', nameEs: 'Ingenua', statUp: 'Velocidad', statDown: 'Def. Esp.' },
  { id: 'modest', name: 'Modest', nameEs: 'Modesta', statUp: 'At. Esp.', statDown: 'Ataque' },
  { id: 'mild', name: 'Mild', nameEs: 'Afable', statUp: 'At. Esp.', statDown: 'Defensa' },
  { id: 'quiet', name: 'Quiet', nameEs: 'Mansa', statUp: 'At. Esp.', statDown: 'Velocidad' },
  { id: 'bashful', name: 'Bashful', nameEs: 'Tímida', statUp: null, statDown: null },
  { id: 'rash', name: 'Rash', nameEs: 'Alocada', statUp: 'At. Esp.', statDown: 'Def. Esp.' },
  { id: 'calm', name: 'Calm', nameEs: 'Serena', statUp: 'Def. Esp.', statDown: 'Ataque' },
  { id: 'gentle', name: 'Gentle', nameEs: 'Amable', statUp: 'Def. Esp.', statDown: 'Defensa' },
  { id: 'sassy', name: 'Sassy', nameEs: 'Grosera', statUp: 'Def. Esp.', statDown: 'Velocidad' },
  { id: 'careful', name: 'Careful', nameEs: 'Cauta', statUp: 'Def. Esp.', statDown: 'At. Esp.' },
  { id: 'quirky', name: 'Quirky', nameEs: 'Rara', statUp: null, statDown: null },
];
