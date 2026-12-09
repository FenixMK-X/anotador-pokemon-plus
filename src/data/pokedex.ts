import type { PokemonStats, PokemonAbility, PokemonFullData } from './pokedex.types';
export type { PokemonStats, PokemonAbility, PokemonFullData };

export const pokedex: PokemonFullData[] = [
  {
    "id": 1,
    "name": "Bulbasaur",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 45,
      "atk": 49,
      "def": 49,
      "spa": 65,
      "spd": 65,
      "spe": 45
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": true
      }
    ]
  },
  {
    "id": 2,
    "name": "Ivysaur",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 62,
      "def": 63,
      "spa": 80,
      "spd": 80,
      "spe": 60
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": true
      }
    ]
  },
  {
    "id": 3,
    "name": "Venusaur",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 82,
      "def": 83,
      "spa": 100,
      "spd": 100,
      "spe": 80
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": true
      }
    ]
  },
  {
    "id": 4,
    "name": "Charmander",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 39,
      "atk": 52,
      "def": 43,
      "spa": 60,
      "spd": 50,
      "spe": 65
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": true
      }
    ]
  },
  {
    "id": 5,
    "name": "Charmeleon",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 58,
      "atk": 64,
      "def": 58,
      "spa": 80,
      "spd": 65,
      "spe": 80
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": true
      }
    ]
  },
  {
    "id": 6,
    "name": "Charizard",
    "generation": 1,
    "types": [
      "fire",
      "flying"
    ],
    "stats": {
      "hp": 78,
      "atk": 84,
      "def": 78,
      "spa": 109,
      "spd": 85,
      "spe": 100
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": true
      }
    ]
  },
  {
    "id": 7,
    "name": "Squirtle",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 44,
      "atk": 48,
      "def": 65,
      "spa": 50,
      "spd": 64,
      "spe": 43
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 8,
    "name": "Wartortle",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 59,
      "atk": 63,
      "def": 80,
      "spa": 65,
      "spd": 80,
      "spe": 58
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 9,
    "name": "Blastoise",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 79,
      "atk": 83,
      "def": 100,
      "spa": 85,
      "spd": 105,
      "spe": 78
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 10,
    "name": "Caterpie",
    "generation": 1,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 45,
      "atk": 30,
      "def": 35,
      "spa": 20,
      "spd": 20,
      "spe": 45
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 11,
    "name": "Metapod",
    "generation": 1,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 50,
      "atk": 20,
      "def": 55,
      "spa": 25,
      "spd": 25,
      "spe": 30
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 12,
    "name": "Butterfree",
    "generation": 1,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 45,
      "def": 50,
      "spa": 90,
      "spd": 80,
      "spe": 70
    },
    "abilities": [
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": true
      }
    ]
  },
  {
    "id": 13,
    "name": "Weedle",
    "generation": 1,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 40,
      "atk": 35,
      "def": 30,
      "spa": 20,
      "spd": 20,
      "spe": 50
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 14,
    "name": "Kakuna",
    "generation": 1,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 45,
      "atk": 25,
      "def": 50,
      "spa": 25,
      "spd": 25,
      "spe": 35
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 15,
    "name": "Beedrill",
    "generation": 1,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 40,
      "spa": 45,
      "spd": 80,
      "spe": 75
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 16,
    "name": "Pidgey",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 40,
      "spa": 35,
      "spd": 35,
      "spe": 56
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": true
      }
    ]
  },
  {
    "id": 17,
    "name": "Pidgeotto",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 63,
      "atk": 60,
      "def": 55,
      "spa": 50,
      "spd": 50,
      "spe": 71
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": true
      }
    ]
  },
  {
    "id": 18,
    "name": "Pidgeot",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 83,
      "atk": 80,
      "def": 75,
      "spa": 70,
      "spd": 70,
      "spe": 101
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": true
      }
    ]
  },
  {
    "id": 19,
    "name": "Rattata",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 30,
      "atk": 56,
      "def": 35,
      "spa": 25,
      "spd": 35,
      "spe": 72
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 20,
    "name": "Raticate",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 55,
      "atk": 81,
      "def": 60,
      "spa": 50,
      "spd": 70,
      "spe": 97
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 21,
    "name": "Spearow",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 60,
      "def": 30,
      "spa": 31,
      "spd": 31,
      "spe": 70
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 22,
    "name": "Fearow",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 65,
      "spa": 61,
      "spd": 61,
      "spe": 100
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 23,
    "name": "Ekans",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 35,
      "atk": 60,
      "def": 44,
      "spa": 40,
      "spd": 54,
      "spe": 55
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 24,
    "name": "Arbok",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 95,
      "def": 69,
      "spa": 65,
      "spd": 79,
      "spe": 80
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 25,
    "name": "Pikachu",
    "generation": 1,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 35,
      "atk": 55,
      "def": 40,
      "spa": 50,
      "spd": 50,
      "spe": 90
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": true
      }
    ]
  },
  {
    "id": 26,
    "name": "Raichu",
    "generation": 1,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 60,
      "atk": 90,
      "def": 55,
      "spa": 90,
      "spd": 80,
      "spe": 110
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": true
      }
    ]
  },
  {
    "id": 27,
    "name": "Sandshrew",
    "generation": 1,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 50,
      "atk": 75,
      "def": 85,
      "spa": 20,
      "spd": 30,
      "spe": 40
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "sand-rush",
        "isHidden": true
      }
    ]
  },
  {
    "id": 28,
    "name": "Sandslash",
    "generation": 1,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 75,
      "atk": 100,
      "def": 110,
      "spa": 45,
      "spd": 55,
      "spe": 65
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "sand-rush",
        "isHidden": true
      }
    ]
  },
  {
    "id": 29,
    "name": "Nidoran♀",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 55,
      "atk": 47,
      "def": 52,
      "spa": 40,
      "spd": 40,
      "spe": 41
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 30,
    "name": "Nidorina",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 70,
      "atk": 62,
      "def": 67,
      "spa": 55,
      "spd": 55,
      "spe": 56
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 31,
    "name": "Nidoqueen",
    "generation": 1,
    "types": [
      "poison",
      "ground"
    ],
    "stats": {
      "hp": 90,
      "atk": 92,
      "def": 87,
      "spa": 75,
      "spd": 85,
      "spe": 76
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 32,
    "name": "Nidoran♂",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 46,
      "atk": 57,
      "def": 40,
      "spa": 40,
      "spd": 40,
      "spe": 50
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 33,
    "name": "Nidorino",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 61,
      "atk": 72,
      "def": 57,
      "spa": 55,
      "spd": 55,
      "spe": 65
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 34,
    "name": "Nidoking",
    "generation": 1,
    "types": [
      "poison",
      "ground"
    ],
    "stats": {
      "hp": 81,
      "atk": 102,
      "def": 77,
      "spa": 85,
      "spd": 75,
      "spe": 85
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 35,
    "name": "Clefairy",
    "generation": 1,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 70,
      "atk": 45,
      "def": 48,
      "spa": 60,
      "spd": 65,
      "spe": 35
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 36,
    "name": "Clefable",
    "generation": 1,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 95,
      "atk": 70,
      "def": 73,
      "spa": 95,
      "spd": 90,
      "spe": 60
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 37,
    "name": "Vulpix",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 38,
      "atk": 41,
      "def": 40,
      "spa": 50,
      "spd": 65,
      "spe": 65
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "drought",
        "isHidden": true
      }
    ]
  },
  {
    "id": 38,
    "name": "Ninetales",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 73,
      "atk": 76,
      "def": 75,
      "spa": 81,
      "spd": 100,
      "spe": 100
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "drought",
        "isHidden": true
      }
    ]
  },
  {
    "id": 39,
    "name": "Jigglypuff",
    "generation": 1,
    "types": [
      "normal",
      "fairy"
    ],
    "stats": {
      "hp": 115,
      "atk": 45,
      "def": 20,
      "spa": 45,
      "spd": 25,
      "spe": 20
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 40,
    "name": "Wigglytuff",
    "generation": 1,
    "types": [
      "normal",
      "fairy"
    ],
    "stats": {
      "hp": 140,
      "atk": 70,
      "def": 45,
      "spa": 85,
      "spd": 50,
      "spe": 45
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 41,
    "name": "Zubat",
    "generation": 1,
    "types": [
      "poison",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 35,
      "spa": 30,
      "spd": 40,
      "spe": 55
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 42,
    "name": "Golbat",
    "generation": 1,
    "types": [
      "poison",
      "flying"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 70,
      "spa": 65,
      "spd": 75,
      "spe": 90
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 43,
    "name": "Oddish",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 55,
      "spa": 75,
      "spd": 65,
      "spe": 30
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 44,
    "name": "Gloom",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 65,
      "def": 70,
      "spa": 85,
      "spd": 75,
      "spe": 40
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "stench",
        "isHidden": true
      }
    ]
  },
  {
    "id": 45,
    "name": "Vileplume",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 85,
      "spa": 110,
      "spd": 90,
      "spe": 50
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "effect-spore",
        "isHidden": true
      }
    ]
  },
  {
    "id": 46,
    "name": "Paras",
    "generation": 1,
    "types": [
      "bug",
      "grass"
    ],
    "stats": {
      "hp": 35,
      "atk": 70,
      "def": 55,
      "spa": 45,
      "spd": 55,
      "spe": 25
    },
    "abilities": [
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "dry-skin",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 47,
    "name": "Parasect",
    "generation": 1,
    "types": [
      "bug",
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 95,
      "def": 80,
      "spa": 60,
      "spd": 80,
      "spe": 30
    },
    "abilities": [
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "dry-skin",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 48,
    "name": "Venonat",
    "generation": 1,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 55,
      "def": 50,
      "spa": 40,
      "spd": 55,
      "spe": 45
    },
    "abilities": [
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 49,
    "name": "Venomoth",
    "generation": 1,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 70,
      "atk": 65,
      "def": 60,
      "spa": 90,
      "spd": 75,
      "spe": 90
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": false
      },
      {
        "name": "wonder-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 50,
    "name": "Diglett",
    "generation": 1,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 10,
      "atk": 55,
      "def": 25,
      "spa": 35,
      "spd": 45,
      "spe": 95
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "arena-trap",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 51,
    "name": "Dugtrio",
    "generation": 1,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 35,
      "atk": 100,
      "def": 50,
      "spa": 50,
      "spd": 70,
      "spe": 120
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "arena-trap",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 52,
    "name": "Meowth",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 35,
      "spa": 40,
      "spd": 40,
      "spe": 90
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 53,
    "name": "Persian",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 65,
      "atk": 70,
      "def": 60,
      "spa": 65,
      "spd": 65,
      "spe": 115
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 54,
    "name": "Psyduck",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 52,
      "def": 48,
      "spa": 65,
      "spd": 50,
      "spe": 55
    },
    "abilities": [
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "cloud-nine",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 55,
    "name": "Golduck",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 80,
      "atk": 82,
      "def": 78,
      "spa": 95,
      "spd": 80,
      "spe": 85
    },
    "abilities": [
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "cloud-nine",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 56,
    "name": "Mankey",
    "generation": 1,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 40,
      "atk": 80,
      "def": 35,
      "spa": 35,
      "spd": 45,
      "spe": 70
    },
    "abilities": [
      {
        "name": "vital-spirit",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 57,
    "name": "Primeape",
    "generation": 1,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 65,
      "atk": 105,
      "def": 60,
      "spa": 60,
      "spd": 70,
      "spe": 95
    },
    "abilities": [
      {
        "name": "vital-spirit",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 58,
    "name": "Growlithe",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 55,
      "atk": 70,
      "def": 45,
      "spa": 70,
      "spd": 50,
      "spe": 60
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "justified",
        "isHidden": true
      }
    ]
  },
  {
    "id": 59,
    "name": "Arcanine",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 90,
      "atk": 110,
      "def": 80,
      "spa": 100,
      "spd": 80,
      "spe": 95
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "justified",
        "isHidden": true
      }
    ]
  },
  {
    "id": 60,
    "name": "Poliwag",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 40,
      "atk": 50,
      "def": 40,
      "spa": 40,
      "spd": 40,
      "spe": 90
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 61,
    "name": "Poliwhirl",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 65,
      "atk": 65,
      "def": 65,
      "spa": 50,
      "spd": 50,
      "spe": 90
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 62,
    "name": "Poliwrath",
    "generation": 1,
    "types": [
      "water",
      "fighting"
    ],
    "stats": {
      "hp": 90,
      "atk": 95,
      "def": 95,
      "spa": 70,
      "spd": 90,
      "spe": 70
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 63,
    "name": "Abra",
    "generation": 1,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 25,
      "atk": 20,
      "def": 15,
      "spa": 105,
      "spd": 55,
      "spe": 90
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 64,
    "name": "Kadabra",
    "generation": 1,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 40,
      "atk": 35,
      "def": 30,
      "spa": 120,
      "spd": 70,
      "spe": 105
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 65,
    "name": "Alakazam",
    "generation": 1,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 55,
      "atk": 50,
      "def": 45,
      "spa": 135,
      "spd": 95,
      "spe": 120
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 66,
    "name": "Machop",
    "generation": 1,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 70,
      "atk": 80,
      "def": 50,
      "spa": 35,
      "spd": 35,
      "spe": 35
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "no-guard",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": true
      }
    ]
  },
  {
    "id": 67,
    "name": "Machoke",
    "generation": 1,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 70,
      "spa": 50,
      "spd": 60,
      "spe": 45
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "no-guard",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": true
      }
    ]
  },
  {
    "id": 68,
    "name": "Machamp",
    "generation": 1,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 90,
      "atk": 130,
      "def": 80,
      "spa": 65,
      "spd": 85,
      "spe": 55
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "no-guard",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": true
      }
    ]
  },
  {
    "id": 69,
    "name": "Bellsprout",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 50,
      "atk": 75,
      "def": 35,
      "spa": 70,
      "spd": 30,
      "spe": 40
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 70,
    "name": "Weepinbell",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 50,
      "spa": 85,
      "spd": 45,
      "spe": 55
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 71,
    "name": "Victreebel",
    "generation": 1,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 105,
      "def": 65,
      "spa": 100,
      "spd": 70,
      "spe": 70
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 72,
    "name": "Tentacool",
    "generation": 1,
    "types": [
      "water",
      "poison"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 35,
      "spa": 50,
      "spd": 100,
      "spe": 70
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "liquid-ooze",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 73,
    "name": "Tentacruel",
    "generation": 1,
    "types": [
      "water",
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 70,
      "def": 65,
      "spa": 80,
      "spd": 120,
      "spe": 100
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "liquid-ooze",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 74,
    "name": "Geodude",
    "generation": 1,
    "types": [
      "rock",
      "ground"
    ],
    "stats": {
      "hp": 40,
      "atk": 80,
      "def": 100,
      "spa": 30,
      "spd": 30,
      "spe": 20
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 75,
    "name": "Graveler",
    "generation": 1,
    "types": [
      "rock",
      "ground"
    ],
    "stats": {
      "hp": 55,
      "atk": 95,
      "def": 115,
      "spa": 45,
      "spd": 45,
      "spe": 35
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 76,
    "name": "Golem",
    "generation": 1,
    "types": [
      "rock",
      "ground"
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 130,
      "spa": 55,
      "spd": 65,
      "spe": 45
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 77,
    "name": "Ponyta",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 50,
      "atk": 85,
      "def": 55,
      "spa": 65,
      "spd": 65,
      "spe": 90
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 78,
    "name": "Rapidash",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 65,
      "atk": 100,
      "def": 70,
      "spa": 80,
      "spd": 80,
      "spe": 105
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 79,
    "name": "Slowpoke",
    "generation": 1,
    "types": [
      "water",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 65,
      "def": 65,
      "spa": 40,
      "spd": 40,
      "spe": 15
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 80,
    "name": "Slowbro",
    "generation": 1,
    "types": [
      "water",
      "psychic"
    ],
    "stats": {
      "hp": 95,
      "atk": 75,
      "def": 110,
      "spa": 100,
      "spd": 80,
      "spe": 30
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 81,
    "name": "Magnemite",
    "generation": 1,
    "types": [
      "electric",
      "steel"
    ],
    "stats": {
      "hp": 25,
      "atk": 35,
      "def": 70,
      "spa": 95,
      "spd": 55,
      "spe": 45
    },
    "abilities": [
      {
        "name": "magnet-pull",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 82,
    "name": "Magneton",
    "generation": 1,
    "types": [
      "electric",
      "steel"
    ],
    "stats": {
      "hp": 50,
      "atk": 60,
      "def": 95,
      "spa": 120,
      "spd": 70,
      "spe": 70
    },
    "abilities": [
      {
        "name": "magnet-pull",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 83,
    "name": "Farfetchd",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 52,
      "atk": 90,
      "def": 55,
      "spa": 58,
      "spd": 62,
      "spe": 60
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 84,
    "name": "Doduo",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 35,
      "atk": 85,
      "def": 45,
      "spa": 35,
      "spd": 35,
      "spe": 75
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": true
      }
    ]
  },
  {
    "id": 85,
    "name": "Dodrio",
    "generation": 1,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 110,
      "def": 70,
      "spa": 60,
      "spd": 60,
      "spe": 110
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": true
      }
    ]
  },
  {
    "id": 86,
    "name": "Seel",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 65,
      "atk": 45,
      "def": 55,
      "spa": 45,
      "spd": 70,
      "spe": 45
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 87,
    "name": "Dewgong",
    "generation": 1,
    "types": [
      "water",
      "ice"
    ],
    "stats": {
      "hp": 90,
      "atk": 70,
      "def": 80,
      "spa": 70,
      "spd": 95,
      "spe": 70
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 88,
    "name": "Grimer",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 50,
      "spa": 40,
      "spd": 50,
      "spe": 25
    },
    "abilities": [
      {
        "name": "stench",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": true
      }
    ]
  },
  {
    "id": 89,
    "name": "Muk",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 105,
      "atk": 105,
      "def": 75,
      "spa": 65,
      "spd": 100,
      "spe": 50
    },
    "abilities": [
      {
        "name": "stench",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": true
      }
    ]
  },
  {
    "id": 90,
    "name": "Shellder",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 30,
      "atk": 65,
      "def": 100,
      "spa": 45,
      "spd": 25,
      "spe": 40
    },
    "abilities": [
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 91,
    "name": "Cloyster",
    "generation": 1,
    "types": [
      "water",
      "ice"
    ],
    "stats": {
      "hp": 50,
      "atk": 95,
      "def": 180,
      "spa": 85,
      "spd": 45,
      "spe": 70
    },
    "abilities": [
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 92,
    "name": "Gastly",
    "generation": 1,
    "types": [
      "ghost",
      "poison"
    ],
    "stats": {
      "hp": 30,
      "atk": 35,
      "def": 30,
      "spa": 100,
      "spd": 35,
      "spe": 80
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 93,
    "name": "Haunter",
    "generation": 1,
    "types": [
      "ghost",
      "poison"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 45,
      "spa": 115,
      "spd": 55,
      "spe": 95
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 94,
    "name": "Gengar",
    "generation": 1,
    "types": [
      "ghost",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 65,
      "def": 60,
      "spa": 130,
      "spd": 75,
      "spe": 110
    },
    "abilities": [
      {
        "name": "cursed-body",
        "isHidden": false
      }
    ]
  },
  {
    "id": 95,
    "name": "Onix",
    "generation": 1,
    "types": [
      "rock",
      "ground"
    ],
    "stats": {
      "hp": 35,
      "atk": 45,
      "def": 160,
      "spa": 30,
      "spd": 45,
      "spe": 70
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 96,
    "name": "Drowzee",
    "generation": 1,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 48,
      "def": 45,
      "spa": 43,
      "spd": 90,
      "spe": 42
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "forewarn",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 97,
    "name": "Hypno",
    "generation": 1,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 85,
      "atk": 73,
      "def": 70,
      "spa": 73,
      "spd": 115,
      "spe": 67
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "forewarn",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 98,
    "name": "Krabby",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 30,
      "atk": 105,
      "def": 90,
      "spa": 25,
      "spd": 25,
      "spe": 50
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 99,
    "name": "Kingler",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 130,
      "def": 115,
      "spa": 50,
      "spd": 50,
      "spe": 75
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 100,
    "name": "Voltorb",
    "generation": 1,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 40,
      "atk": 30,
      "def": 50,
      "spa": 55,
      "spd": 55,
      "spe": 100
    },
    "abilities": [
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "aftermath",
        "isHidden": true
      }
    ]
  },
  {
    "id": 101,
    "name": "Electrode",
    "generation": 1,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 70,
      "spa": 80,
      "spd": 80,
      "spe": 150
    },
    "abilities": [
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "aftermath",
        "isHidden": true
      }
    ]
  },
  {
    "id": 102,
    "name": "Exeggcute",
    "generation": 1,
    "types": [
      "grass",
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 40,
      "def": 80,
      "spa": 60,
      "spd": 45,
      "spe": 40
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 103,
    "name": "Exeggutor",
    "generation": 1,
    "types": [
      "grass",
      "psychic"
    ],
    "stats": {
      "hp": 95,
      "atk": 95,
      "def": 85,
      "spa": 125,
      "spd": 75,
      "spe": 55
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 104,
    "name": "Cubone",
    "generation": 1,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 95,
      "spa": 40,
      "spd": 50,
      "spe": 35
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "battle-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 105,
    "name": "Marowak",
    "generation": 1,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 60,
      "atk": 80,
      "def": 110,
      "spa": 50,
      "spd": 80,
      "spe": 45
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "battle-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 106,
    "name": "Hitmonlee",
    "generation": 1,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 50,
      "atk": 120,
      "def": 53,
      "spa": 35,
      "spd": 110,
      "spe": 87
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": true
      }
    ]
  },
  {
    "id": 107,
    "name": "Hitmonchan",
    "generation": 1,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 50,
      "atk": 105,
      "def": 79,
      "spa": 35,
      "spd": 110,
      "spe": 76
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 108,
    "name": "Lickitung",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 90,
      "atk": 55,
      "def": 75,
      "spa": 60,
      "spd": 75,
      "spe": 30
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "cloud-nine",
        "isHidden": true
      }
    ]
  },
  {
    "id": 109,
    "name": "Koffing",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 40,
      "atk": 65,
      "def": 95,
      "spa": 60,
      "spd": 45,
      "spe": 35
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      },
      {
        "name": "neutralizing-gas",
        "isHidden": false
      },
      {
        "name": "stench",
        "isHidden": true
      }
    ]
  },
  {
    "id": 110,
    "name": "Weezing",
    "generation": 1,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 120,
      "spa": 85,
      "spd": 70,
      "spe": 60
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      },
      {
        "name": "neutralizing-gas",
        "isHidden": false
      },
      {
        "name": "stench",
        "isHidden": true
      }
    ]
  },
  {
    "id": 111,
    "name": "Rhyhorn",
    "generation": 1,
    "types": [
      "ground",
      "rock"
    ],
    "stats": {
      "hp": 80,
      "atk": 85,
      "def": 95,
      "spa": 30,
      "spd": 30,
      "spe": 25
    },
    "abilities": [
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 112,
    "name": "Rhydon",
    "generation": 1,
    "types": [
      "ground",
      "rock"
    ],
    "stats": {
      "hp": 105,
      "atk": 130,
      "def": 120,
      "spa": 45,
      "spd": 45,
      "spe": 40
    },
    "abilities": [
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 113,
    "name": "Chansey",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 250,
      "atk": 5,
      "def": 5,
      "spa": 35,
      "spd": 105,
      "spe": 50
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "healer",
        "isHidden": true
      }
    ]
  },
  {
    "id": 114,
    "name": "Tangela",
    "generation": 1,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 65,
      "atk": 55,
      "def": 115,
      "spa": 100,
      "spd": 40,
      "spe": 60
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 115,
    "name": "Kangaskhan",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 105,
      "atk": 95,
      "def": 80,
      "spa": 40,
      "spd": 80,
      "spe": 90
    },
    "abilities": [
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 116,
    "name": "Horsea",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 30,
      "atk": 40,
      "def": 70,
      "spa": 70,
      "spd": 25,
      "spe": 60
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 117,
    "name": "Seadra",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 65,
      "def": 95,
      "spa": 95,
      "spd": 45,
      "spe": 85
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 118,
    "name": "Goldeen",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 45,
      "atk": 67,
      "def": 60,
      "spa": 35,
      "spd": 50,
      "spe": 63
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": true
      }
    ]
  },
  {
    "id": 119,
    "name": "Seaking",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 80,
      "atk": 92,
      "def": 65,
      "spa": 65,
      "spd": 80,
      "spe": 68
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": true
      }
    ]
  },
  {
    "id": 120,
    "name": "Staryu",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 30,
      "atk": 45,
      "def": 55,
      "spa": 70,
      "spd": 55,
      "spe": 85
    },
    "abilities": [
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 121,
    "name": "Starmie",
    "generation": 1,
    "types": [
      "water",
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 75,
      "def": 85,
      "spa": 100,
      "spd": 85,
      "spe": 115
    },
    "abilities": [
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 122,
    "name": "Mr. Mime",
    "generation": 1,
    "types": [
      "psychic",
      "fairy"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 65,
      "spa": 100,
      "spd": 120,
      "spe": 90
    },
    "abilities": [
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "filter",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 123,
    "name": "Scyther",
    "generation": 1,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 70,
      "atk": 110,
      "def": 80,
      "spa": 55,
      "spd": 80,
      "spe": 105
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": true
      }
    ]
  },
  {
    "id": 124,
    "name": "Jynx",
    "generation": 1,
    "types": [
      "ice",
      "psychic"
    ],
    "stats": {
      "hp": 65,
      "atk": 50,
      "def": 35,
      "spa": 115,
      "spd": 95,
      "spe": 95
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "forewarn",
        "isHidden": false
      },
      {
        "name": "dry-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 125,
    "name": "Electabuzz",
    "generation": 1,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 65,
      "atk": 83,
      "def": 57,
      "spa": 95,
      "spd": 85,
      "spe": 105
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 126,
    "name": "Magmar",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 65,
      "atk": 95,
      "def": 57,
      "spa": 100,
      "spd": 85,
      "spe": 93
    },
    "abilities": [
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 127,
    "name": "Pinsir",
    "generation": 1,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 65,
      "atk": 125,
      "def": 100,
      "spa": 55,
      "spd": 70,
      "spe": 85
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 128,
    "name": "Tauros",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 75,
      "atk": 100,
      "def": 95,
      "spa": 40,
      "spd": 70,
      "spe": 110
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 129,
    "name": "Magikarp",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 20,
      "atk": 10,
      "def": 55,
      "spa": 15,
      "spd": 20,
      "spe": 80
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 130,
    "name": "Gyarados",
    "generation": 1,
    "types": [
      "water",
      "flying"
    ],
    "stats": {
      "hp": 95,
      "atk": 125,
      "def": 79,
      "spa": 60,
      "spd": 100,
      "spe": 81
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 131,
    "name": "Lapras",
    "generation": 1,
    "types": [
      "water",
      "ice"
    ],
    "stats": {
      "hp": 130,
      "atk": 85,
      "def": 80,
      "spa": 85,
      "spd": 95,
      "spe": 60
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 132,
    "name": "Ditto",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 48,
      "atk": 48,
      "def": 48,
      "spa": 48,
      "spd": 48,
      "spe": 48
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "imposter",
        "isHidden": true
      }
    ]
  },
  {
    "id": 133,
    "name": "Eevee",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 55,
      "atk": 55,
      "def": 50,
      "spa": 45,
      "spd": 65,
      "spe": 55
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": false
      },
      {
        "name": "anticipation",
        "isHidden": true
      }
    ]
  },
  {
    "id": 134,
    "name": "Vaporeon",
    "generation": 1,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 130,
      "atk": 65,
      "def": 60,
      "spa": 110,
      "spd": 95,
      "spe": 65
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 135,
    "name": "Jolteon",
    "generation": 1,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 65,
      "atk": 65,
      "def": 60,
      "spa": 110,
      "spd": 95,
      "spe": 130
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": true
      }
    ]
  },
  {
    "id": 136,
    "name": "Flareon",
    "generation": 1,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 65,
      "atk": 130,
      "def": 60,
      "spa": 95,
      "spd": 110,
      "spe": 65
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": true
      }
    ]
  },
  {
    "id": 137,
    "name": "Porygon",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 70,
      "spa": 85,
      "spd": 75,
      "spe": 40
    },
    "abilities": [
      {
        "name": "trace",
        "isHidden": false
      },
      {
        "name": "download",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 138,
    "name": "Omanyte",
    "generation": 1,
    "types": [
      "rock",
      "water"
    ],
    "stats": {
      "hp": 35,
      "atk": 40,
      "def": 100,
      "spa": 90,
      "spd": 55,
      "spe": 35
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 139,
    "name": "Omastar",
    "generation": 1,
    "types": [
      "rock",
      "water"
    ],
    "stats": {
      "hp": 70,
      "atk": 60,
      "def": 125,
      "spa": 115,
      "spd": 70,
      "spe": 55
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 140,
    "name": "Kabuto",
    "generation": 1,
    "types": [
      "rock",
      "water"
    ],
    "stats": {
      "hp": 30,
      "atk": 80,
      "def": 90,
      "spa": 55,
      "spd": 45,
      "spe": 55
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 141,
    "name": "Kabutops",
    "generation": 1,
    "types": [
      "rock",
      "water"
    ],
    "stats": {
      "hp": 60,
      "atk": 115,
      "def": 105,
      "spa": 65,
      "spd": 70,
      "spe": 80
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 142,
    "name": "Aerodactyl",
    "generation": 1,
    "types": [
      "rock",
      "flying"
    ],
    "stats": {
      "hp": 80,
      "atk": 105,
      "def": 65,
      "spa": 60,
      "spd": 75,
      "spe": 130
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 143,
    "name": "Snorlax",
    "generation": 1,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 160,
      "atk": 110,
      "def": 65,
      "spa": 65,
      "spd": 110,
      "spe": 30
    },
    "abilities": [
      {
        "name": "immunity",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 144,
    "name": "Articuno",
    "generation": 1,
    "types": [
      "ice",
      "flying"
    ],
    "stats": {
      "hp": 90,
      "atk": 85,
      "def": 100,
      "spa": 95,
      "spd": 125,
      "spe": 85
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "snow-cloak",
        "isHidden": true
      }
    ]
  },
  {
    "id": 145,
    "name": "Zapdos",
    "generation": 1,
    "types": [
      "electric",
      "flying"
    ],
    "stats": {
      "hp": 90,
      "atk": 90,
      "def": 85,
      "spa": 125,
      "spd": 90,
      "spe": 100
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "static",
        "isHidden": true
      }
    ]
  },
  {
    "id": 146,
    "name": "Moltres",
    "generation": 1,
    "types": [
      "fire",
      "flying"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 90,
      "spa": 125,
      "spd": 85,
      "spe": 90
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 147,
    "name": "Dratini",
    "generation": 1,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 41,
      "atk": 64,
      "def": 45,
      "spa": 50,
      "spd": 50,
      "spe": 50
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "marvel-scale",
        "isHidden": true
      }
    ]
  },
  {
    "id": 148,
    "name": "Dragonair",
    "generation": 1,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 61,
      "atk": 84,
      "def": 65,
      "spa": 70,
      "spd": 70,
      "spe": 70
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "marvel-scale",
        "isHidden": true
      }
    ]
  },
  {
    "id": 149,
    "name": "Dragonite",
    "generation": 1,
    "types": [
      "dragon",
      "flying"
    ],
    "stats": {
      "hp": 91,
      "atk": 134,
      "def": 95,
      "spa": 100,
      "spd": 100,
      "spe": 80
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "multiscale",
        "isHidden": true
      }
    ]
  },
  {
    "id": 150,
    "name": "Mewtwo",
    "generation": 1,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 106,
      "atk": 110,
      "def": 90,
      "spa": 154,
      "spd": 90,
      "spe": 130
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 151,
    "name": "Mew",
    "generation": 1,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      }
    ]
  },
  {
    "id": 152,
    "name": "Chikorita",
    "generation": 2,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 45,
      "atk": 49,
      "def": 65,
      "spa": 49,
      "spd": 65,
      "spe": 45
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 153,
    "name": "Bayleef",
    "generation": 2,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 62,
      "def": 80,
      "spa": 63,
      "spd": 80,
      "spe": 60
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 154,
    "name": "Meganium",
    "generation": 2,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 80,
      "atk": 82,
      "def": 100,
      "spa": 83,
      "spd": 100,
      "spe": 80
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 155,
    "name": "Cyndaquil",
    "generation": 2,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 39,
      "atk": 52,
      "def": 43,
      "spa": 60,
      "spd": 50,
      "spe": 65
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": true
      }
    ]
  },
  {
    "id": 156,
    "name": "Quilava",
    "generation": 2,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 58,
      "atk": 64,
      "def": 58,
      "spa": 80,
      "spd": 65,
      "spe": 80
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": true
      }
    ]
  },
  {
    "id": 157,
    "name": "Typhlosion",
    "generation": 2,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 78,
      "atk": 84,
      "def": 78,
      "spa": 109,
      "spd": 85,
      "spe": 100
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": true
      }
    ]
  },
  {
    "id": 158,
    "name": "Totodile",
    "generation": 2,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 64,
      "spa": 44,
      "spd": 48,
      "spe": 43
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 159,
    "name": "Croconaw",
    "generation": 2,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 65,
      "atk": 80,
      "def": 80,
      "spa": 59,
      "spd": 63,
      "spe": 58
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 160,
    "name": "Feraligatr",
    "generation": 2,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 85,
      "atk": 105,
      "def": 100,
      "spa": 79,
      "spd": 83,
      "spe": 78
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 161,
    "name": "Sentret",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 35,
      "atk": 46,
      "def": 34,
      "spa": 35,
      "spd": 45,
      "spe": 20
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 162,
    "name": "Furret",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 85,
      "atk": 76,
      "def": 64,
      "spa": 45,
      "spd": 55,
      "spe": 90
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 163,
    "name": "Hoothoot",
    "generation": 2,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 30,
      "def": 30,
      "spa": 36,
      "spd": 56,
      "spe": 50
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": true
      }
    ]
  },
  {
    "id": 164,
    "name": "Noctowl",
    "generation": 2,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 100,
      "atk": 50,
      "def": 50,
      "spa": 86,
      "spd": 96,
      "spe": 70
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": true
      }
    ]
  },
  {
    "id": 165,
    "name": "Ledyba",
    "generation": 2,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 20,
      "def": 30,
      "spa": 40,
      "spd": 80,
      "spe": 55
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 166,
    "name": "Ledian",
    "generation": 2,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 55,
      "atk": 35,
      "def": 50,
      "spa": 55,
      "spd": 110,
      "spe": 85
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 167,
    "name": "Spinarak",
    "generation": 2,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 40,
      "atk": 60,
      "def": 40,
      "spa": 40,
      "spd": 40,
      "spe": 30
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 168,
    "name": "Ariados",
    "generation": 2,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 70,
      "atk": 90,
      "def": 70,
      "spa": 60,
      "spd": 70,
      "spe": 40
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 169,
    "name": "Crobat",
    "generation": 2,
    "types": [
      "poison",
      "flying"
    ],
    "stats": {
      "hp": 85,
      "atk": 90,
      "def": 80,
      "spa": 70,
      "spd": 80,
      "spe": 130
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 170,
    "name": "Chinchou",
    "generation": 2,
    "types": [
      "water",
      "electric"
    ],
    "stats": {
      "hp": 75,
      "atk": 38,
      "def": 38,
      "spa": 56,
      "spd": 56,
      "spe": 67
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 171,
    "name": "Lanturn",
    "generation": 2,
    "types": [
      "water",
      "electric"
    ],
    "stats": {
      "hp": 125,
      "atk": 58,
      "def": 58,
      "spa": 76,
      "spd": 76,
      "spe": 67
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 172,
    "name": "Pichu",
    "generation": 2,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 20,
      "atk": 40,
      "def": 15,
      "spa": 35,
      "spd": 35,
      "spe": 60
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": true
      }
    ]
  },
  {
    "id": 173,
    "name": "Cleffa",
    "generation": 2,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 50,
      "atk": 25,
      "def": 28,
      "spa": 45,
      "spd": 55,
      "spe": 15
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 174,
    "name": "Igglybuff",
    "generation": 2,
    "types": [
      "normal",
      "fairy"
    ],
    "stats": {
      "hp": 90,
      "atk": 30,
      "def": 15,
      "spa": 40,
      "spd": 20,
      "spe": 15
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 175,
    "name": "Togepi",
    "generation": 2,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 35,
      "atk": 20,
      "def": 65,
      "spa": 40,
      "spd": 65,
      "spe": 20
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": true
      }
    ]
  },
  {
    "id": 176,
    "name": "Togetic",
    "generation": 2,
    "types": [
      "fairy",
      "flying"
    ],
    "stats": {
      "hp": 55,
      "atk": 40,
      "def": 85,
      "spa": 80,
      "spd": 105,
      "spe": 40
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": true
      }
    ]
  },
  {
    "id": 177,
    "name": "Natu",
    "generation": 2,
    "types": [
      "psychic",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 50,
      "def": 45,
      "spa": 70,
      "spd": 45,
      "spe": 70
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "magic-bounce",
        "isHidden": true
      }
    ]
  },
  {
    "id": 178,
    "name": "Xatu",
    "generation": 2,
    "types": [
      "psychic",
      "flying"
    ],
    "stats": {
      "hp": 65,
      "atk": 75,
      "def": 70,
      "spa": 95,
      "spd": 70,
      "spe": 95
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "magic-bounce",
        "isHidden": true
      }
    ]
  },
  {
    "id": 179,
    "name": "Mareep",
    "generation": 2,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 55,
      "atk": 40,
      "def": 40,
      "spa": 65,
      "spd": 45,
      "spe": 35
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "plus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 180,
    "name": "Flaaffy",
    "generation": 2,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 70,
      "atk": 55,
      "def": 55,
      "spa": 80,
      "spd": 60,
      "spe": 45
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "plus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 181,
    "name": "Ampharos",
    "generation": 2,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 90,
      "atk": 75,
      "def": 85,
      "spa": 115,
      "spd": 90,
      "spe": 55
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "plus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 182,
    "name": "Bellossom",
    "generation": 2,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 95,
      "spa": 90,
      "spd": 100,
      "spe": 50
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "healer",
        "isHidden": true
      }
    ]
  },
  {
    "id": 183,
    "name": "Marill",
    "generation": 2,
    "types": [
      "water",
      "fairy"
    ],
    "stats": {
      "hp": 70,
      "atk": 20,
      "def": 50,
      "spa": 20,
      "spd": 50,
      "spe": 40
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "huge-power",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 184,
    "name": "Azumarill",
    "generation": 2,
    "types": [
      "water",
      "fairy"
    ],
    "stats": {
      "hp": 100,
      "atk": 50,
      "def": 80,
      "spa": 60,
      "spd": 80,
      "spe": 50
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "huge-power",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 185,
    "name": "Sudowoodo",
    "generation": 2,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 70,
      "atk": 100,
      "def": 115,
      "spa": 30,
      "spd": 65,
      "spe": 30
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 186,
    "name": "Politoed",
    "generation": 2,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 90,
      "atk": 75,
      "def": 75,
      "spa": 90,
      "spd": 100,
      "spe": 70
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "drizzle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 187,
    "name": "Hoppip",
    "generation": 2,
    "types": [
      "grass",
      "flying"
    ],
    "stats": {
      "hp": 35,
      "atk": 35,
      "def": 40,
      "spa": 35,
      "spd": 55,
      "spe": 50
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 188,
    "name": "Skiploom",
    "generation": 2,
    "types": [
      "grass",
      "flying"
    ],
    "stats": {
      "hp": 55,
      "atk": 45,
      "def": 50,
      "spa": 45,
      "spd": 65,
      "spe": 80
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 189,
    "name": "Jumpluff",
    "generation": 2,
    "types": [
      "grass",
      "flying"
    ],
    "stats": {
      "hp": 75,
      "atk": 55,
      "def": 70,
      "spa": 55,
      "spd": 95,
      "spe": 110
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 190,
    "name": "Aipom",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 55,
      "atk": 70,
      "def": 55,
      "spa": 40,
      "spd": 55,
      "spe": 85
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": true
      }
    ]
  },
  {
    "id": 191,
    "name": "Sunkern",
    "generation": 2,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 30,
      "atk": 30,
      "def": 30,
      "spa": 30,
      "spd": 30,
      "spe": 30
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": true
      }
    ]
  },
  {
    "id": 192,
    "name": "Sunflora",
    "generation": 2,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 75,
      "atk": 75,
      "def": 55,
      "spa": 105,
      "spd": 85,
      "spe": 30
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": true
      }
    ]
  },
  {
    "id": 193,
    "name": "Yanma",
    "generation": 2,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 65,
      "atk": 65,
      "def": 45,
      "spa": 75,
      "spd": 45,
      "spe": 95
    },
    "abilities": [
      {
        "name": "speed-boost",
        "isHidden": false
      },
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 194,
    "name": "Wooper",
    "generation": 2,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 55,
      "atk": 45,
      "def": 45,
      "spa": 25,
      "spd": 25,
      "spe": 15
    },
    "abilities": [
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 195,
    "name": "Quagsire",
    "generation": 2,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 95,
      "atk": 85,
      "def": 85,
      "spa": 65,
      "spd": 65,
      "spe": 35
    },
    "abilities": [
      {
        "name": "damp",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 196,
    "name": "Espeon",
    "generation": 2,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 65,
      "atk": 65,
      "def": 60,
      "spa": 130,
      "spd": 95,
      "spe": 110
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "magic-bounce",
        "isHidden": true
      }
    ]
  },
  {
    "id": 197,
    "name": "Umbreon",
    "generation": 2,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 95,
      "atk": 65,
      "def": 110,
      "spa": 60,
      "spd": 130,
      "spe": 65
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 198,
    "name": "Murkrow",
    "generation": 2,
    "types": [
      "dark",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 85,
      "def": 42,
      "spa": 85,
      "spd": 42,
      "spe": 91
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 199,
    "name": "Slowking",
    "generation": 2,
    "types": [
      "water",
      "psychic"
    ],
    "stats": {
      "hp": 95,
      "atk": 75,
      "def": 80,
      "spa": 100,
      "spd": 110,
      "spe": 30
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 200,
    "name": "Misdreavus",
    "generation": 2,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 60,
      "spa": 85,
      "spd": 85,
      "spe": 85
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 201,
    "name": "Unown",
    "generation": 2,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 48,
      "atk": 72,
      "def": 48,
      "spa": 72,
      "spd": 48,
      "spe": 48
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 202,
    "name": "Wobbuffet",
    "generation": 2,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 190,
      "atk": 33,
      "def": 58,
      "spa": 33,
      "spd": 58,
      "spe": 33
    },
    "abilities": [
      {
        "name": "shadow-tag",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 203,
    "name": "Girafarig",
    "generation": 2,
    "types": [
      "normal",
      "psychic"
    ],
    "stats": {
      "hp": 70,
      "atk": 80,
      "def": 65,
      "spa": 90,
      "spd": 65,
      "spe": 85
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 204,
    "name": "Pineco",
    "generation": 2,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 90,
      "spa": 35,
      "spd": 35,
      "spe": 15
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 205,
    "name": "Forretress",
    "generation": 2,
    "types": [
      "bug",
      "steel"
    ],
    "stats": {
      "hp": 75,
      "atk": 90,
      "def": 140,
      "spa": 60,
      "spd": 60,
      "spe": 40
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 206,
    "name": "Dunsparce",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 100,
      "atk": 70,
      "def": 70,
      "spa": 65,
      "spd": 65,
      "spe": 45
    },
    "abilities": [
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 207,
    "name": "Gligar",
    "generation": 2,
    "types": [
      "ground",
      "flying"
    ],
    "stats": {
      "hp": 65,
      "atk": 75,
      "def": 105,
      "spa": 35,
      "spd": 65,
      "spe": 85
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "immunity",
        "isHidden": true
      }
    ]
  },
  {
    "id": 208,
    "name": "Steelix",
    "generation": 2,
    "types": [
      "steel",
      "ground"
    ],
    "stats": {
      "hp": 75,
      "atk": 85,
      "def": 200,
      "spa": 55,
      "spd": 65,
      "spe": 30
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 209,
    "name": "Snubbull",
    "generation": 2,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 60,
      "atk": 80,
      "def": 50,
      "spa": 40,
      "spd": 40,
      "spe": 30
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 210,
    "name": "Granbull",
    "generation": 2,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 90,
      "atk": 120,
      "def": 75,
      "spa": 60,
      "spd": 60,
      "spe": 45
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 211,
    "name": "Qwilfish",
    "generation": 2,
    "types": [
      "water",
      "poison"
    ],
    "stats": {
      "hp": 65,
      "atk": 95,
      "def": 85,
      "spa": 55,
      "spd": 55,
      "spe": 85
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 212,
    "name": "Scizor",
    "generation": 2,
    "types": [
      "bug",
      "steel"
    ],
    "stats": {
      "hp": 70,
      "atk": 130,
      "def": 100,
      "spa": 55,
      "spd": 80,
      "spe": 65
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "light-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 213,
    "name": "Shuckle",
    "generation": 2,
    "types": [
      "bug",
      "rock"
    ],
    "stats": {
      "hp": 20,
      "atk": 10,
      "def": 230,
      "spa": 10,
      "spd": 230,
      "spe": 5
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 214,
    "name": "Heracross",
    "generation": 2,
    "types": [
      "bug",
      "fighting"
    ],
    "stats": {
      "hp": 80,
      "atk": 125,
      "def": 75,
      "spa": 40,
      "spd": 95,
      "spe": 85
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 215,
    "name": "Sneasel",
    "generation": 2,
    "types": [
      "dark",
      "ice"
    ],
    "stats": {
      "hp": 55,
      "atk": 95,
      "def": 55,
      "spa": 35,
      "spd": 75,
      "spe": 115
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 216,
    "name": "Teddiursa",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 60,
      "atk": 80,
      "def": 50,
      "spa": 50,
      "spd": 50,
      "spe": 40
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": false
      },
      {
        "name": "honey-gather",
        "isHidden": true
      }
    ]
  },
  {
    "id": 217,
    "name": "Ursaring",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 90,
      "atk": 130,
      "def": 75,
      "spa": 75,
      "spd": 75,
      "spe": 55
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 218,
    "name": "Slugma",
    "generation": 2,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 40,
      "spa": 70,
      "spd": 40,
      "spe": 20
    },
    "abilities": [
      {
        "name": "magma-armor",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 219,
    "name": "Magcargo",
    "generation": 2,
    "types": [
      "fire",
      "rock"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 120,
      "spa": 90,
      "spd": 80,
      "spe": 30
    },
    "abilities": [
      {
        "name": "magma-armor",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 220,
    "name": "Swinub",
    "generation": 2,
    "types": [
      "ice",
      "ground"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 40,
      "spa": 30,
      "spd": 30,
      "spe": 50
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 221,
    "name": "Piloswine",
    "generation": 2,
    "types": [
      "ice",
      "ground"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 80,
      "spa": 60,
      "spd": 60,
      "spe": 50
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 222,
    "name": "Corsola",
    "generation": 2,
    "types": [
      "water",
      "rock"
    ],
    "stats": {
      "hp": 65,
      "atk": 55,
      "def": 95,
      "spa": 65,
      "spd": 95,
      "spe": 35
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 223,
    "name": "Remoraid",
    "generation": 2,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 35,
      "atk": 65,
      "def": 35,
      "spa": 65,
      "spd": 35,
      "spe": 65
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 224,
    "name": "Octillery",
    "generation": 2,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 75,
      "atk": 105,
      "def": 75,
      "spa": 105,
      "spd": 75,
      "spe": 45
    },
    "abilities": [
      {
        "name": "suction-cups",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 225,
    "name": "Delibird",
    "generation": 2,
    "types": [
      "ice",
      "flying"
    ],
    "stats": {
      "hp": 45,
      "atk": 55,
      "def": 45,
      "spa": 65,
      "spd": 45,
      "spe": 75
    },
    "abilities": [
      {
        "name": "vital-spirit",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "insomnia",
        "isHidden": true
      }
    ]
  },
  {
    "id": 226,
    "name": "Mantine",
    "generation": 2,
    "types": [
      "water",
      "flying"
    ],
    "stats": {
      "hp": 85,
      "atk": 40,
      "def": 70,
      "spa": 80,
      "spd": 140,
      "spe": 70
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 227,
    "name": "Skarmory",
    "generation": 2,
    "types": [
      "steel",
      "flying"
    ],
    "stats": {
      "hp": 65,
      "atk": 80,
      "def": 140,
      "spa": 40,
      "spd": 70,
      "spe": 70
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 228,
    "name": "Houndour",
    "generation": 2,
    "types": [
      "dark",
      "fire"
    ],
    "stats": {
      "hp": 45,
      "atk": 60,
      "def": 30,
      "spa": 80,
      "spd": 50,
      "spe": 65
    },
    "abilities": [
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 229,
    "name": "Houndoom",
    "generation": 2,
    "types": [
      "dark",
      "fire"
    ],
    "stats": {
      "hp": 75,
      "atk": 90,
      "def": 50,
      "spa": 110,
      "spd": 80,
      "spe": 95
    },
    "abilities": [
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 230,
    "name": "Kingdra",
    "generation": 2,
    "types": [
      "water",
      "dragon"
    ],
    "stats": {
      "hp": 75,
      "atk": 95,
      "def": 95,
      "spa": 95,
      "spd": 95,
      "spe": 85
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 231,
    "name": "Phanpy",
    "generation": 2,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 90,
      "atk": 60,
      "def": 60,
      "spa": 40,
      "spd": 40,
      "spe": 40
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 232,
    "name": "Donphan",
    "generation": 2,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 90,
      "atk": 120,
      "def": 120,
      "spa": 60,
      "spd": 60,
      "spe": 50
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 233,
    "name": "Porygon2",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 85,
      "atk": 80,
      "def": 90,
      "spa": 105,
      "spd": 95,
      "spe": 60
    },
    "abilities": [
      {
        "name": "trace",
        "isHidden": false
      },
      {
        "name": "download",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 234,
    "name": "Stantler",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 73,
      "atk": 95,
      "def": 62,
      "spa": 85,
      "spd": 65,
      "spe": 85
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 235,
    "name": "Smeargle",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 55,
      "atk": 20,
      "def": 35,
      "spa": 20,
      "spd": 45,
      "spe": 75
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 236,
    "name": "Tyrogue",
    "generation": 2,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 35,
      "atk": 35,
      "def": 35,
      "spa": 35,
      "spd": 35,
      "spe": 35
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 237,
    "name": "Hitmontop",
    "generation": 2,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 50,
      "atk": 95,
      "def": 95,
      "spa": 35,
      "spd": 110,
      "spe": 70
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": true
      }
    ]
  },
  {
    "id": 238,
    "name": "Smoochum",
    "generation": 2,
    "types": [
      "ice",
      "psychic"
    ],
    "stats": {
      "hp": 45,
      "atk": 30,
      "def": 15,
      "spa": 85,
      "spd": 65,
      "spe": 65
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "forewarn",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 239,
    "name": "Elekid",
    "generation": 2,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 45,
      "atk": 63,
      "def": 37,
      "spa": 65,
      "spd": 55,
      "spe": 95
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 240,
    "name": "Magby",
    "generation": 2,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 45,
      "atk": 75,
      "def": 37,
      "spa": 70,
      "spd": 55,
      "spe": 83
    },
    "abilities": [
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 241,
    "name": "Miltank",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 95,
      "atk": 80,
      "def": 105,
      "spa": 40,
      "spd": 70,
      "spe": 100
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 242,
    "name": "Blissey",
    "generation": 2,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 255,
      "atk": 10,
      "def": 10,
      "spa": 75,
      "spd": 135,
      "spe": 55
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "healer",
        "isHidden": true
      }
    ]
  },
  {
    "id": 243,
    "name": "Raikou",
    "generation": 2,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 90,
      "atk": 85,
      "def": 75,
      "spa": 115,
      "spd": 100,
      "spe": 115
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 244,
    "name": "Entei",
    "generation": 2,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 115,
      "atk": 115,
      "def": 85,
      "spa": 90,
      "spd": 75,
      "spe": 100
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 245,
    "name": "Suicune",
    "generation": 2,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 100,
      "atk": 75,
      "def": 115,
      "spa": 90,
      "spd": 115,
      "spe": 85
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 246,
    "name": "Larvitar",
    "generation": 2,
    "types": [
      "rock",
      "ground"
    ],
    "stats": {
      "hp": 50,
      "atk": 64,
      "def": 50,
      "spa": 45,
      "spd": 50,
      "spe": 41
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 247,
    "name": "Pupitar",
    "generation": 2,
    "types": [
      "rock",
      "ground"
    ],
    "stats": {
      "hp": 70,
      "atk": 84,
      "def": 70,
      "spa": 65,
      "spd": 70,
      "spe": 51
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 248,
    "name": "Tyranitar",
    "generation": 2,
    "types": [
      "rock",
      "dark"
    ],
    "stats": {
      "hp": 100,
      "atk": 134,
      "def": 110,
      "spa": 95,
      "spd": 100,
      "spe": 61
    },
    "abilities": [
      {
        "name": "sand-stream",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 249,
    "name": "Lugia",
    "generation": 2,
    "types": [
      "psychic",
      "flying"
    ],
    "stats": {
      "hp": 106,
      "atk": 90,
      "def": 130,
      "spa": 90,
      "spd": 154,
      "spe": 110
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "multiscale",
        "isHidden": true
      }
    ]
  },
  {
    "id": 250,
    "name": "Ho-oh",
    "generation": 2,
    "types": [
      "fire",
      "flying"
    ],
    "stats": {
      "hp": 106,
      "atk": 130,
      "def": 90,
      "spa": 110,
      "spd": 154,
      "spe": 90
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 251,
    "name": "Celebi",
    "generation": 2,
    "types": [
      "psychic",
      "grass"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      }
    ]
  },
  {
    "id": 252,
    "name": "Treecko",
    "generation": 3,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 35,
      "spa": 65,
      "spd": 55,
      "spe": 70
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": true
      }
    ]
  },
  {
    "id": 253,
    "name": "Grovyle",
    "generation": 3,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 45,
      "spa": 85,
      "spd": 65,
      "spe": 95
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": true
      }
    ]
  },
  {
    "id": 254,
    "name": "Sceptile",
    "generation": 3,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 65,
      "spa": 105,
      "spd": 85,
      "spe": 120
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": true
      }
    ]
  },
  {
    "id": 255,
    "name": "Torchic",
    "generation": 3,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 45,
      "atk": 60,
      "def": 40,
      "spa": 70,
      "spd": 50,
      "spe": 45
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 256,
    "name": "Combusken",
    "generation": 3,
    "types": [
      "fire",
      "fighting"
    ],
    "stats": {
      "hp": 60,
      "atk": 85,
      "def": 60,
      "spa": 85,
      "spd": 60,
      "spe": 55
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 257,
    "name": "Blaziken",
    "generation": 3,
    "types": [
      "fire",
      "fighting"
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 70,
      "spa": 110,
      "spd": 70,
      "spe": 80
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 258,
    "name": "Mudkip",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 70,
      "def": 50,
      "spa": 50,
      "spd": 50,
      "spe": 40
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 259,
    "name": "Marshtomp",
    "generation": 3,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 70,
      "spa": 60,
      "spd": 70,
      "spe": 50
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 260,
    "name": "Swampert",
    "generation": 3,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 100,
      "atk": 110,
      "def": 90,
      "spa": 85,
      "spd": 90,
      "spe": 60
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 261,
    "name": "Poochyena",
    "generation": 3,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 35,
      "atk": 55,
      "def": 35,
      "spa": 30,
      "spd": 30,
      "spe": 35
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 262,
    "name": "Mightyena",
    "generation": 3,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 90,
      "def": 70,
      "spa": 60,
      "spd": 60,
      "spe": 70
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 263,
    "name": "Zigzagoon",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 38,
      "atk": 30,
      "def": 41,
      "spa": 30,
      "spd": 41,
      "spe": 60
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": true
      }
    ]
  },
  {
    "id": 264,
    "name": "Linoone",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 78,
      "atk": 70,
      "def": 61,
      "spa": 50,
      "spd": 61,
      "spe": 100
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": true
      }
    ]
  },
  {
    "id": 265,
    "name": "Wurmple",
    "generation": 3,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 45,
      "atk": 45,
      "def": 35,
      "spa": 20,
      "spd": 30,
      "spe": 20
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 266,
    "name": "Silcoon",
    "generation": 3,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 50,
      "atk": 35,
      "def": 55,
      "spa": 25,
      "spd": 25,
      "spe": 15
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 267,
    "name": "Beautifly",
    "generation": 3,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 70,
      "def": 50,
      "spa": 100,
      "spd": 50,
      "spe": 65
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": true
      }
    ]
  },
  {
    "id": 268,
    "name": "Cascoon",
    "generation": 3,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 50,
      "atk": 35,
      "def": 55,
      "spa": 25,
      "spd": 25,
      "spe": 15
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 269,
    "name": "Dustox",
    "generation": 3,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 70,
      "spa": 50,
      "spd": 90,
      "spe": 65
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "compound-eyes",
        "isHidden": true
      }
    ]
  },
  {
    "id": 270,
    "name": "Lotad",
    "generation": 3,
    "types": [
      "water",
      "grass"
    ],
    "stats": {
      "hp": 40,
      "atk": 30,
      "def": 30,
      "spa": 40,
      "spd": 50,
      "spe": 30
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": true
      }
    ]
  },
  {
    "id": 271,
    "name": "Lombre",
    "generation": 3,
    "types": [
      "water",
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 50,
      "spa": 60,
      "spd": 70,
      "spe": 50
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": true
      }
    ]
  },
  {
    "id": 272,
    "name": "Ludicolo",
    "generation": 3,
    "types": [
      "water",
      "grass"
    ],
    "stats": {
      "hp": 80,
      "atk": 70,
      "def": 70,
      "spa": 90,
      "spd": 100,
      "spe": 70
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": true
      }
    ]
  },
  {
    "id": 273,
    "name": "Seedot",
    "generation": 3,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 50,
      "spa": 30,
      "spd": 30,
      "spe": 30
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 274,
    "name": "Nuzleaf",
    "generation": 3,
    "types": [
      "grass",
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 70,
      "def": 40,
      "spa": 60,
      "spd": 40,
      "spe": 60
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 275,
    "name": "Shiftry",
    "generation": 3,
    "types": [
      "grass",
      "dark"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 60,
      "spa": 90,
      "spd": 60,
      "spe": 80
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "wind-rider",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 276,
    "name": "Taillow",
    "generation": 3,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 55,
      "def": 30,
      "spa": 30,
      "spd": 30,
      "spe": 85
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 277,
    "name": "Swellow",
    "generation": 3,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 85,
      "def": 60,
      "spa": 75,
      "spd": 50,
      "spe": 125
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 278,
    "name": "Wingull",
    "generation": 3,
    "types": [
      "water",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 30,
      "def": 30,
      "spa": 55,
      "spd": 30,
      "spe": 85
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 279,
    "name": "Pelipper",
    "generation": 3,
    "types": [
      "water",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 100,
      "spa": 95,
      "spd": 70,
      "spe": 65
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "drizzle",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 280,
    "name": "Ralts",
    "generation": 3,
    "types": [
      "psychic",
      "fairy"
    ],
    "stats": {
      "hp": 28,
      "atk": 25,
      "def": 25,
      "spa": 45,
      "spd": 35,
      "spe": 40
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "trace",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 281,
    "name": "Kirlia",
    "generation": 3,
    "types": [
      "psychic",
      "fairy"
    ],
    "stats": {
      "hp": 38,
      "atk": 35,
      "def": 35,
      "spa": 65,
      "spd": 55,
      "spe": 50
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "trace",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 282,
    "name": "Gardevoir",
    "generation": 3,
    "types": [
      "psychic",
      "fairy"
    ],
    "stats": {
      "hp": 68,
      "atk": 65,
      "def": 65,
      "spa": 125,
      "spd": 115,
      "spe": 80
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "trace",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 283,
    "name": "Surskit",
    "generation": 3,
    "types": [
      "bug",
      "water"
    ],
    "stats": {
      "hp": 40,
      "atk": 30,
      "def": 32,
      "spa": 50,
      "spd": 52,
      "spe": 65
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 284,
    "name": "Masquerain",
    "generation": 3,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 70,
      "atk": 60,
      "def": 62,
      "spa": 100,
      "spd": 82,
      "spe": 80
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 285,
    "name": "Shroomish",
    "generation": 3,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 40,
      "def": 60,
      "spa": 40,
      "spd": 60,
      "spe": 35
    },
    "abilities": [
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "poison-heal",
        "isHidden": false
      },
      {
        "name": "quick-feet",
        "isHidden": true
      }
    ]
  },
  {
    "id": 286,
    "name": "Breloom",
    "generation": 3,
    "types": [
      "grass",
      "fighting"
    ],
    "stats": {
      "hp": 60,
      "atk": 130,
      "def": 80,
      "spa": 60,
      "spd": 60,
      "spe": 70
    },
    "abilities": [
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "poison-heal",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 287,
    "name": "Slakoth",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 60,
      "spa": 35,
      "spd": 35,
      "spe": 30
    },
    "abilities": [
      {
        "name": "truant",
        "isHidden": false
      }
    ]
  },
  {
    "id": 288,
    "name": "Vigoroth",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 80,
      "spa": 55,
      "spd": 55,
      "spe": 90
    },
    "abilities": [
      {
        "name": "vital-spirit",
        "isHidden": false
      }
    ]
  },
  {
    "id": 289,
    "name": "Slaking",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 150,
      "atk": 160,
      "def": 100,
      "spa": 95,
      "spd": 65,
      "spe": 100
    },
    "abilities": [
      {
        "name": "truant",
        "isHidden": false
      }
    ]
  },
  {
    "id": 290,
    "name": "Nincada",
    "generation": 3,
    "types": [
      "bug",
      "ground"
    ],
    "stats": {
      "hp": 31,
      "atk": 45,
      "def": 90,
      "spa": 30,
      "spd": 30,
      "spe": 40
    },
    "abilities": [
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 291,
    "name": "Ninjask",
    "generation": 3,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 61,
      "atk": 90,
      "def": 45,
      "spa": 50,
      "spd": 50,
      "spe": 160
    },
    "abilities": [
      {
        "name": "speed-boost",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 292,
    "name": "Shedinja",
    "generation": 3,
    "types": [
      "bug",
      "ghost"
    ],
    "stats": {
      "hp": 1,
      "atk": 90,
      "def": 45,
      "spa": 30,
      "spd": 30,
      "spe": 40
    },
    "abilities": [
      {
        "name": "wonder-guard",
        "isHidden": false
      }
    ]
  },
  {
    "id": 293,
    "name": "Whismur",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 64,
      "atk": 51,
      "def": 23,
      "spa": 51,
      "spd": 23,
      "spe": 28
    },
    "abilities": [
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 294,
    "name": "Loudred",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 84,
      "atk": 71,
      "def": 43,
      "spa": 71,
      "spd": 43,
      "spe": 48
    },
    "abilities": [
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 295,
    "name": "Exploud",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 104,
      "atk": 91,
      "def": 63,
      "spa": 91,
      "spd": 73,
      "spe": 68
    },
    "abilities": [
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 296,
    "name": "Makuhita",
    "generation": 3,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 72,
      "atk": 60,
      "def": 30,
      "spa": 20,
      "spd": 30,
      "spe": 25
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 297,
    "name": "Hariyama",
    "generation": 3,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 144,
      "atk": 120,
      "def": 60,
      "spa": 40,
      "spd": 60,
      "spe": 50
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 298,
    "name": "Azurill",
    "generation": 3,
    "types": [
      "normal",
      "fairy"
    ],
    "stats": {
      "hp": 50,
      "atk": 20,
      "def": 40,
      "spa": 20,
      "spd": 40,
      "spe": 20
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "huge-power",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 299,
    "name": "Nosepass",
    "generation": 3,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 30,
      "atk": 45,
      "def": 135,
      "spa": 45,
      "spd": 90,
      "spe": 30
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "magnet-pull",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 300,
    "name": "Skitty",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 45,
      "spa": 35,
      "spd": 35,
      "spe": 50
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "normalize",
        "isHidden": false
      },
      {
        "name": "wonder-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 301,
    "name": "Delcatty",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 70,
      "atk": 65,
      "def": 65,
      "spa": 55,
      "spd": 55,
      "spe": 90
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "normalize",
        "isHidden": false
      },
      {
        "name": "wonder-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 302,
    "name": "Sableye",
    "generation": 3,
    "types": [
      "dark",
      "ghost"
    ],
    "stats": {
      "hp": 50,
      "atk": 75,
      "def": 75,
      "spa": 65,
      "spd": 65,
      "spe": 50
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "stall",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 303,
    "name": "Mawile",
    "generation": 3,
    "types": [
      "steel",
      "fairy"
    ],
    "stats": {
      "hp": 50,
      "atk": 85,
      "def": 85,
      "spa": 55,
      "spd": 55,
      "spe": 50
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 304,
    "name": "Aron",
    "generation": 3,
    "types": [
      "steel",
      "rock"
    ],
    "stats": {
      "hp": 50,
      "atk": 70,
      "def": 100,
      "spa": 40,
      "spd": 40,
      "spe": 30
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 305,
    "name": "Lairon",
    "generation": 3,
    "types": [
      "steel",
      "rock"
    ],
    "stats": {
      "hp": 60,
      "atk": 90,
      "def": 140,
      "spa": 50,
      "spd": 50,
      "spe": 40
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 306,
    "name": "Aggron",
    "generation": 3,
    "types": [
      "steel",
      "rock"
    ],
    "stats": {
      "hp": 70,
      "atk": 110,
      "def": 180,
      "spa": 60,
      "spd": 60,
      "spe": 50
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 307,
    "name": "Meditite",
    "generation": 3,
    "types": [
      "fighting",
      "psychic"
    ],
    "stats": {
      "hp": 30,
      "atk": 40,
      "def": 55,
      "spa": 40,
      "spd": 55,
      "spe": 60
    },
    "abilities": [
      {
        "name": "pure-power",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 308,
    "name": "Medicham",
    "generation": 3,
    "types": [
      "fighting",
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 75,
      "spa": 60,
      "spd": 75,
      "spe": 80
    },
    "abilities": [
      {
        "name": "pure-power",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 309,
    "name": "Electrike",
    "generation": 3,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 40,
      "spa": 65,
      "spd": 40,
      "spe": 65
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "minus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 310,
    "name": "Manectric",
    "generation": 3,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 70,
      "atk": 75,
      "def": 60,
      "spa": 105,
      "spd": 60,
      "spe": 105
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "minus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 311,
    "name": "Plusle",
    "generation": 3,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 40,
      "spa": 85,
      "spd": 75,
      "spe": 95
    },
    "abilities": [
      {
        "name": "plus",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": true
      }
    ]
  },
  {
    "id": 312,
    "name": "Minun",
    "generation": 3,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 60,
      "atk": 40,
      "def": 50,
      "spa": 75,
      "spd": 85,
      "spe": 95
    },
    "abilities": [
      {
        "name": "minus",
        "isHidden": false
      },
      {
        "name": "volt-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 313,
    "name": "Volbeat",
    "generation": 3,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 65,
      "atk": 73,
      "def": 75,
      "spa": 47,
      "spd": 85,
      "spe": 85
    },
    "abilities": [
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 314,
    "name": "Illumise",
    "generation": 3,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 65,
      "atk": 47,
      "def": 75,
      "spa": 73,
      "spd": 85,
      "spe": 85
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 315,
    "name": "Roselia",
    "generation": 3,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 50,
      "atk": 60,
      "def": 45,
      "spa": 100,
      "spd": 80,
      "spe": 65
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 316,
    "name": "Gulpin",
    "generation": 3,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 70,
      "atk": 43,
      "def": 53,
      "spa": 43,
      "spd": 53,
      "spe": 40
    },
    "abilities": [
      {
        "name": "liquid-ooze",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 317,
    "name": "Swalot",
    "generation": 3,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 100,
      "atk": 73,
      "def": 83,
      "spa": 73,
      "spd": 83,
      "spe": 55
    },
    "abilities": [
      {
        "name": "liquid-ooze",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 318,
    "name": "Carvanha",
    "generation": 3,
    "types": [
      "water",
      "dark"
    ],
    "stats": {
      "hp": 45,
      "atk": 90,
      "def": 20,
      "spa": 65,
      "spd": 20,
      "spe": 65
    },
    "abilities": [
      {
        "name": "rough-skin",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 319,
    "name": "Sharpedo",
    "generation": 3,
    "types": [
      "water",
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 120,
      "def": 40,
      "spa": 95,
      "spd": 40,
      "spe": 95
    },
    "abilities": [
      {
        "name": "rough-skin",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 320,
    "name": "Wailmer",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 130,
      "atk": 70,
      "def": 35,
      "spa": 70,
      "spd": 35,
      "spe": 60
    },
    "abilities": [
      {
        "name": "water-veil",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "pressure",
        "isHidden": true
      }
    ]
  },
  {
    "id": 321,
    "name": "Wailord",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 170,
      "atk": 90,
      "def": 45,
      "spa": 90,
      "spd": 45,
      "spe": 60
    },
    "abilities": [
      {
        "name": "water-veil",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "pressure",
        "isHidden": true
      }
    ]
  },
  {
    "id": 322,
    "name": "Numel",
    "generation": 3,
    "types": [
      "fire",
      "ground"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 40,
      "spa": 65,
      "spd": 45,
      "spe": 35
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "simple",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": true
      }
    ]
  },
  {
    "id": 323,
    "name": "Camerupt",
    "generation": 3,
    "types": [
      "fire",
      "ground"
    ],
    "stats": {
      "hp": 70,
      "atk": 100,
      "def": 70,
      "spa": 105,
      "spd": 75,
      "spe": 40
    },
    "abilities": [
      {
        "name": "magma-armor",
        "isHidden": false
      },
      {
        "name": "solid-rock",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": true
      }
    ]
  },
  {
    "id": 324,
    "name": "Torkoal",
    "generation": 3,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 140,
      "spa": 85,
      "spd": 70,
      "spe": 20
    },
    "abilities": [
      {
        "name": "white-smoke",
        "isHidden": false
      },
      {
        "name": "drought",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 325,
    "name": "Spoink",
    "generation": 3,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 25,
      "def": 35,
      "spa": 70,
      "spd": 80,
      "spe": 60
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 326,
    "name": "Grumpig",
    "generation": 3,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 80,
      "atk": 45,
      "def": 65,
      "spa": 90,
      "spd": 110,
      "spe": 80
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 327,
    "name": "Spinda",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 60,
      "spa": 60,
      "spd": 60,
      "spe": 60
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 328,
    "name": "Trapinch",
    "generation": 3,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 45,
      "atk": 100,
      "def": 45,
      "spa": 45,
      "spd": 45,
      "spe": 10
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "arena-trap",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 329,
    "name": "Vibrava",
    "generation": 3,
    "types": [
      "ground",
      "dragon"
    ],
    "stats": {
      "hp": 50,
      "atk": 70,
      "def": 50,
      "spa": 50,
      "spd": 50,
      "spe": 70
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 330,
    "name": "Flygon",
    "generation": 3,
    "types": [
      "ground",
      "dragon"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 80,
      "spa": 80,
      "spd": 80,
      "spe": 100
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 331,
    "name": "Cacnea",
    "generation": 3,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 50,
      "atk": 85,
      "def": 40,
      "spa": 85,
      "spd": 40,
      "spe": 35
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 332,
    "name": "Cacturne",
    "generation": 3,
    "types": [
      "grass",
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 115,
      "def": 60,
      "spa": 115,
      "spd": 60,
      "spe": 55
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 333,
    "name": "Swablu",
    "generation": 3,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 45,
      "atk": 40,
      "def": 60,
      "spa": 40,
      "spd": 75,
      "spe": 50
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "cloud-nine",
        "isHidden": true
      }
    ]
  },
  {
    "id": 334,
    "name": "Altaria",
    "generation": 3,
    "types": [
      "dragon",
      "flying"
    ],
    "stats": {
      "hp": 75,
      "atk": 70,
      "def": 90,
      "spa": 70,
      "spd": 105,
      "spe": 80
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "cloud-nine",
        "isHidden": true
      }
    ]
  },
  {
    "id": 335,
    "name": "Zangoose",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 73,
      "atk": 115,
      "def": 60,
      "spa": 60,
      "spd": 60,
      "spe": 90
    },
    "abilities": [
      {
        "name": "immunity",
        "isHidden": false
      },
      {
        "name": "toxic-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 336,
    "name": "Seviper",
    "generation": 3,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 73,
      "atk": 100,
      "def": 60,
      "spa": 100,
      "spd": 60,
      "spe": 65
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 337,
    "name": "Lunatone",
    "generation": 3,
    "types": [
      "rock",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 55,
      "def": 65,
      "spa": 95,
      "spd": 85,
      "spe": 70
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 338,
    "name": "Solrock",
    "generation": 3,
    "types": [
      "rock",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 95,
      "def": 85,
      "spa": 55,
      "spd": 65,
      "spe": 70
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 339,
    "name": "Barboach",
    "generation": 3,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 50,
      "atk": 48,
      "def": 43,
      "spa": 46,
      "spd": 41,
      "spe": 60
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 340,
    "name": "Whiscash",
    "generation": 3,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 110,
      "atk": 78,
      "def": 73,
      "spa": 76,
      "spd": 71,
      "spe": 60
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 341,
    "name": "Corphish",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 43,
      "atk": 80,
      "def": 65,
      "spa": 50,
      "spd": 35,
      "spe": 35
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": true
      }
    ]
  },
  {
    "id": 342,
    "name": "Crawdaunt",
    "generation": 3,
    "types": [
      "water",
      "dark"
    ],
    "stats": {
      "hp": 63,
      "atk": 120,
      "def": 85,
      "spa": 90,
      "spd": 55,
      "spe": 55
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": true
      }
    ]
  },
  {
    "id": 343,
    "name": "Baltoy",
    "generation": 3,
    "types": [
      "ground",
      "psychic"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 55,
      "spa": 40,
      "spd": 70,
      "spe": 55
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 344,
    "name": "Claydol",
    "generation": 3,
    "types": [
      "ground",
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 70,
      "def": 105,
      "spa": 70,
      "spd": 120,
      "spe": 75
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 345,
    "name": "Lileep",
    "generation": 3,
    "types": [
      "rock",
      "grass"
    ],
    "stats": {
      "hp": 66,
      "atk": 41,
      "def": 77,
      "spa": 61,
      "spd": 87,
      "spe": 23
    },
    "abilities": [
      {
        "name": "suction-cups",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": true
      }
    ]
  },
  {
    "id": 346,
    "name": "Cradily",
    "generation": 3,
    "types": [
      "rock",
      "grass"
    ],
    "stats": {
      "hp": 86,
      "atk": 81,
      "def": 97,
      "spa": 81,
      "spd": 107,
      "spe": 43
    },
    "abilities": [
      {
        "name": "suction-cups",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": true
      }
    ]
  },
  {
    "id": 347,
    "name": "Anorith",
    "generation": 3,
    "types": [
      "rock",
      "bug"
    ],
    "stats": {
      "hp": 45,
      "atk": 95,
      "def": 50,
      "spa": 40,
      "spd": 50,
      "spe": 75
    },
    "abilities": [
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 348,
    "name": "Armaldo",
    "generation": 3,
    "types": [
      "rock",
      "bug"
    ],
    "stats": {
      "hp": 75,
      "atk": 125,
      "def": 100,
      "spa": 70,
      "spd": 80,
      "spe": 45
    },
    "abilities": [
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 349,
    "name": "Feebas",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 20,
      "atk": 15,
      "def": 20,
      "spa": 10,
      "spd": 55,
      "spe": 80
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": true
      }
    ]
  },
  {
    "id": 350,
    "name": "Milotic",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 95,
      "atk": 60,
      "def": 79,
      "spa": 100,
      "spd": 125,
      "spe": 81
    },
    "abilities": [
      {
        "name": "marvel-scale",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": false
      },
      {
        "name": "cute-charm",
        "isHidden": true
      }
    ]
  },
  {
    "id": 351,
    "name": "Castform",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 70,
      "atk": 70,
      "def": 70,
      "spa": 70,
      "spd": 70,
      "spe": 70
    },
    "abilities": [
      {
        "name": "forecast",
        "isHidden": false
      }
    ]
  },
  {
    "id": 352,
    "name": "Kecleon",
    "generation": 3,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 60,
      "atk": 90,
      "def": 70,
      "spa": 60,
      "spd": 120,
      "spe": 40
    },
    "abilities": [
      {
        "name": "color-change",
        "isHidden": false
      },
      {
        "name": "protean",
        "isHidden": true
      }
    ]
  },
  {
    "id": 353,
    "name": "Shuppet",
    "generation": 3,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 44,
      "atk": 75,
      "def": 35,
      "spa": 63,
      "spd": 33,
      "spe": 45
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 354,
    "name": "Banette",
    "generation": 3,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 64,
      "atk": 115,
      "def": 65,
      "spa": 83,
      "spd": 63,
      "spe": 65
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 355,
    "name": "Duskull",
    "generation": 3,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 20,
      "atk": 40,
      "def": 90,
      "spa": 30,
      "spd": 90,
      "spe": 25
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 356,
    "name": "Dusclops",
    "generation": 3,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 40,
      "atk": 70,
      "def": 130,
      "spa": 60,
      "spd": 130,
      "spe": 25
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 357,
    "name": "Tropius",
    "generation": 3,
    "types": [
      "grass",
      "flying"
    ],
    "stats": {
      "hp": 99,
      "atk": 68,
      "def": 83,
      "spa": 72,
      "spd": 87,
      "spe": 51
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 358,
    "name": "Chimecho",
    "generation": 3,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 75,
      "atk": 50,
      "def": 80,
      "spa": 95,
      "spd": 90,
      "spe": 65
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 359,
    "name": "Absol",
    "generation": 3,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 65,
      "atk": 130,
      "def": 60,
      "spa": 75,
      "spd": 60,
      "spe": 75
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": false
      },
      {
        "name": "justified",
        "isHidden": true
      }
    ]
  },
  {
    "id": 360,
    "name": "Wynaut",
    "generation": 3,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 95,
      "atk": 23,
      "def": 48,
      "spa": 23,
      "spd": 48,
      "spe": 23
    },
    "abilities": [
      {
        "name": "shadow-tag",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 361,
    "name": "Snorunt",
    "generation": 3,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 50,
      "spa": 50,
      "spd": 50,
      "spe": 50
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 362,
    "name": "Glalie",
    "generation": 3,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 80,
      "spa": 80,
      "spd": 80,
      "spe": 80
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 363,
    "name": "Spheal",
    "generation": 3,
    "types": [
      "ice",
      "water"
    ],
    "stats": {
      "hp": 70,
      "atk": 40,
      "def": 50,
      "spa": 55,
      "spd": 50,
      "spe": 25
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": true
      }
    ]
  },
  {
    "id": 364,
    "name": "Sealeo",
    "generation": 3,
    "types": [
      "ice",
      "water"
    ],
    "stats": {
      "hp": 90,
      "atk": 60,
      "def": 70,
      "spa": 75,
      "spd": 70,
      "spe": 45
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": true
      }
    ]
  },
  {
    "id": 365,
    "name": "Walrein",
    "generation": 3,
    "types": [
      "ice",
      "water"
    ],
    "stats": {
      "hp": 110,
      "atk": 80,
      "def": 90,
      "spa": 95,
      "spd": 90,
      "spe": 65
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": true
      }
    ]
  },
  {
    "id": 366,
    "name": "Clamperl",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 35,
      "atk": 64,
      "def": 85,
      "spa": 74,
      "spd": 55,
      "spe": 32
    },
    "abilities": [
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 367,
    "name": "Huntail",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 104,
      "def": 105,
      "spa": 94,
      "spd": 75,
      "spe": 52
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 368,
    "name": "Gorebyss",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 84,
      "def": 105,
      "spa": 114,
      "spd": 75,
      "spe": 52
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 369,
    "name": "Relicanth",
    "generation": 3,
    "types": [
      "water",
      "rock"
    ],
    "stats": {
      "hp": 100,
      "atk": 90,
      "def": 130,
      "spa": 45,
      "spd": 65,
      "spe": 55
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 370,
    "name": "Luvdisc",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 43,
      "atk": 30,
      "def": 55,
      "spa": 40,
      "spd": 65,
      "spe": 97
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 371,
    "name": "Bagon",
    "generation": 3,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 45,
      "atk": 75,
      "def": 60,
      "spa": 40,
      "spd": 30,
      "spe": 50
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 372,
    "name": "Shelgon",
    "generation": 3,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 65,
      "atk": 95,
      "def": 100,
      "spa": 60,
      "spd": 50,
      "spe": 50
    },
    "abilities": [
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 373,
    "name": "Salamence",
    "generation": 3,
    "types": [
      "dragon",
      "flying"
    ],
    "stats": {
      "hp": 95,
      "atk": 135,
      "def": 80,
      "spa": 110,
      "spd": 80,
      "spe": 100
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 374,
    "name": "Beldum",
    "generation": 3,
    "types": [
      "steel",
      "psychic"
    ],
    "stats": {
      "hp": 40,
      "atk": 55,
      "def": 80,
      "spa": 35,
      "spd": 60,
      "spe": 30
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "light-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 375,
    "name": "Metang",
    "generation": 3,
    "types": [
      "steel",
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 75,
      "def": 100,
      "spa": 55,
      "spd": 80,
      "spe": 50
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "light-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 376,
    "name": "Metagross",
    "generation": 3,
    "types": [
      "steel",
      "psychic"
    ],
    "stats": {
      "hp": 80,
      "atk": 135,
      "def": 130,
      "spa": 95,
      "spd": 90,
      "spe": 70
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "light-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 377,
    "name": "Regirock",
    "generation": 3,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 200,
      "spa": 50,
      "spd": 100,
      "spe": 50
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 378,
    "name": "Regice",
    "generation": 3,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 80,
      "atk": 50,
      "def": 100,
      "spa": 100,
      "spd": 200,
      "spe": 50
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 379,
    "name": "Registeel",
    "generation": 3,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 80,
      "atk": 75,
      "def": 150,
      "spa": 75,
      "spd": 150,
      "spe": 50
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "light-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 380,
    "name": "Latias",
    "generation": 3,
    "types": [
      "dragon",
      "psychic"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 90,
      "spa": 110,
      "spd": 130,
      "spe": 110
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 381,
    "name": "Latios",
    "generation": 3,
    "types": [
      "dragon",
      "psychic"
    ],
    "stats": {
      "hp": 80,
      "atk": 90,
      "def": 80,
      "spa": 130,
      "spd": 110,
      "spe": 110
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 382,
    "name": "Kyogre",
    "generation": 3,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 90,
      "spa": 150,
      "spd": 140,
      "spe": 90
    },
    "abilities": [
      {
        "name": "drizzle",
        "isHidden": false
      }
    ]
  },
  {
    "id": 383,
    "name": "Groudon",
    "generation": 3,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 100,
      "atk": 150,
      "def": 140,
      "spa": 100,
      "spd": 90,
      "spe": 90
    },
    "abilities": [
      {
        "name": "drought",
        "isHidden": false
      }
    ]
  },
  {
    "id": 384,
    "name": "Rayquaza",
    "generation": 3,
    "types": [
      "dragon",
      "flying"
    ],
    "stats": {
      "hp": 105,
      "atk": 150,
      "def": 90,
      "spa": 150,
      "spd": 90,
      "spe": 95
    },
    "abilities": [
      {
        "name": "air-lock",
        "isHidden": false
      }
    ]
  },
  {
    "id": 385,
    "name": "Jirachi",
    "generation": 3,
    "types": [
      "steel",
      "psychic"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "abilities": [
      {
        "name": "serene-grace",
        "isHidden": false
      }
    ]
  },
  {
    "id": 386,
    "name": "Deoxys",
    "generation": 3,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 50,
      "atk": 150,
      "def": 50,
      "spa": 150,
      "spd": 50,
      "spe": 150
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      }
    ]
  },
  {
    "id": 387,
    "name": "Turtwig",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 55,
      "atk": 68,
      "def": 64,
      "spa": 45,
      "spd": 55,
      "spe": 31
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 388,
    "name": "Grotle",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 75,
      "atk": 89,
      "def": 85,
      "spa": 55,
      "spd": 65,
      "spe": 36
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 389,
    "name": "Torterra",
    "generation": 4,
    "types": [
      "grass",
      "ground"
    ],
    "stats": {
      "hp": 95,
      "atk": 109,
      "def": 105,
      "spa": 75,
      "spd": 85,
      "spe": 56
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 390,
    "name": "Chimchar",
    "generation": 4,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 44,
      "atk": 58,
      "def": 44,
      "spa": 58,
      "spd": 44,
      "spe": 61
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 391,
    "name": "Monferno",
    "generation": 4,
    "types": [
      "fire",
      "fighting"
    ],
    "stats": {
      "hp": 64,
      "atk": 78,
      "def": 52,
      "spa": 78,
      "spd": 52,
      "spe": 81
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 392,
    "name": "Infernape",
    "generation": 4,
    "types": [
      "fire",
      "fighting"
    ],
    "stats": {
      "hp": 76,
      "atk": 104,
      "def": 71,
      "spa": 104,
      "spd": 71,
      "spe": 108
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 393,
    "name": "Piplup",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 53,
      "atk": 51,
      "def": 53,
      "spa": 61,
      "spd": 56,
      "spe": 40
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": true
      }
    ]
  },
  {
    "id": 394,
    "name": "Prinplup",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 64,
      "atk": 66,
      "def": 68,
      "spa": 81,
      "spd": 76,
      "spe": 50
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": true
      }
    ]
  },
  {
    "id": 395,
    "name": "Empoleon",
    "generation": 4,
    "types": [
      "water",
      "steel"
    ],
    "stats": {
      "hp": 84,
      "atk": 86,
      "def": 88,
      "spa": 111,
      "spd": 101,
      "spe": 60
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": true
      }
    ]
  },
  {
    "id": 396,
    "name": "Starly",
    "generation": 4,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 55,
      "def": 30,
      "spa": 30,
      "spd": 30,
      "spe": 60
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 397,
    "name": "Staravia",
    "generation": 4,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 55,
      "atk": 75,
      "def": 50,
      "spa": 40,
      "spd": 40,
      "spe": 80
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 398,
    "name": "Staraptor",
    "generation": 4,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 85,
      "atk": 120,
      "def": 70,
      "spa": 50,
      "spd": 60,
      "spe": 100
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 399,
    "name": "Bidoof",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 59,
      "atk": 45,
      "def": 40,
      "spa": 35,
      "spd": 40,
      "spe": 31
    },
    "abilities": [
      {
        "name": "simple",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 400,
    "name": "Bibarel",
    "generation": 4,
    "types": [
      "normal",
      "water"
    ],
    "stats": {
      "hp": 79,
      "atk": 85,
      "def": 60,
      "spa": 55,
      "spd": 60,
      "spe": 71
    },
    "abilities": [
      {
        "name": "simple",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 401,
    "name": "Kricketot",
    "generation": 4,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 37,
      "atk": 25,
      "def": 41,
      "spa": 25,
      "spd": 41,
      "spe": 25
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 402,
    "name": "Kricketune",
    "generation": 4,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 77,
      "atk": 85,
      "def": 51,
      "spa": 55,
      "spd": 51,
      "spe": 65
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 403,
    "name": "Shinx",
    "generation": 4,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 45,
      "atk": 65,
      "def": 34,
      "spa": 40,
      "spd": 34,
      "spe": 45
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": true
      }
    ]
  },
  {
    "id": 404,
    "name": "Luxio",
    "generation": 4,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 60,
      "atk": 85,
      "def": 49,
      "spa": 60,
      "spd": 49,
      "spe": 60
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": true
      }
    ]
  },
  {
    "id": 405,
    "name": "Luxray",
    "generation": 4,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 79,
      "spa": 95,
      "spd": 79,
      "spe": 70
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": true
      }
    ]
  },
  {
    "id": 406,
    "name": "Budew",
    "generation": 4,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 40,
      "atk": 30,
      "def": 35,
      "spa": 50,
      "spd": 70,
      "spe": 55
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 407,
    "name": "Roserade",
    "generation": 4,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 70,
      "def": 65,
      "spa": 125,
      "spd": 105,
      "spe": 90
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 408,
    "name": "Cranidos",
    "generation": 4,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 67,
      "atk": 125,
      "def": 40,
      "spa": 30,
      "spd": 30,
      "spe": 58
    },
    "abilities": [
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 409,
    "name": "Rampardos",
    "generation": 4,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 97,
      "atk": 165,
      "def": 60,
      "spa": 65,
      "spd": 50,
      "spe": 58
    },
    "abilities": [
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 410,
    "name": "Shieldon",
    "generation": 4,
    "types": [
      "rock",
      "steel"
    ],
    "stats": {
      "hp": 30,
      "atk": 42,
      "def": 118,
      "spa": 42,
      "spd": 88,
      "spe": 30
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 411,
    "name": "Bastiodon",
    "generation": 4,
    "types": [
      "rock",
      "steel"
    ],
    "stats": {
      "hp": 60,
      "atk": 52,
      "def": 168,
      "spa": 47,
      "spd": 138,
      "spe": 30
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 412,
    "name": "Burmy",
    "generation": 4,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 40,
      "atk": 29,
      "def": 45,
      "spa": 29,
      "spd": 45,
      "spe": 36
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 413,
    "name": "Wormadam",
    "generation": 4,
    "types": [
      "bug",
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 59,
      "def": 85,
      "spa": 79,
      "spd": 105,
      "spe": 36
    },
    "abilities": [
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 414,
    "name": "Mothim",
    "generation": 4,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 70,
      "atk": 94,
      "def": 50,
      "spa": 94,
      "spd": 50,
      "spe": 66
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": true
      }
    ]
  },
  {
    "id": 415,
    "name": "Combee",
    "generation": 4,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 30,
      "atk": 30,
      "def": 42,
      "spa": 30,
      "spd": 42,
      "spe": 70
    },
    "abilities": [
      {
        "name": "honey-gather",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 416,
    "name": "Vespiquen",
    "generation": 4,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 70,
      "atk": 80,
      "def": 102,
      "spa": 80,
      "spd": 102,
      "spe": 40
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 417,
    "name": "Pachirisu",
    "generation": 4,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 60,
      "atk": 45,
      "def": 70,
      "spa": 45,
      "spd": 90,
      "spe": 95
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "volt-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 418,
    "name": "Buizel",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 65,
      "def": 35,
      "spa": 60,
      "spd": 30,
      "spe": 85
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 419,
    "name": "Floatzel",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 85,
      "atk": 105,
      "def": 55,
      "spa": 85,
      "spd": 50,
      "spe": 115
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 420,
    "name": "Cherubi",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 45,
      "atk": 35,
      "def": 45,
      "spa": 62,
      "spd": 53,
      "spe": 35
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      }
    ]
  },
  {
    "id": 421,
    "name": "Cherrim",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 70,
      "atk": 60,
      "def": 70,
      "spa": 87,
      "spd": 78,
      "spe": 85
    },
    "abilities": [
      {
        "name": "flower-gift",
        "isHidden": false
      }
    ]
  },
  {
    "id": 422,
    "name": "Shellos",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 76,
      "atk": 48,
      "def": 48,
      "spa": 57,
      "spd": 62,
      "spe": 34
    },
    "abilities": [
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 423,
    "name": "Gastrodon",
    "generation": 4,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 111,
      "atk": 83,
      "def": 68,
      "spa": 92,
      "spd": 82,
      "spe": 39
    },
    "abilities": [
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 424,
    "name": "Ambipom",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 75,
      "atk": 100,
      "def": 66,
      "spa": 60,
      "spd": 66,
      "spe": 115
    },
    "abilities": [
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": true
      }
    ]
  },
  {
    "id": 425,
    "name": "Drifloon",
    "generation": 4,
    "types": [
      "ghost",
      "flying"
    ],
    "stats": {
      "hp": 90,
      "atk": 50,
      "def": 34,
      "spa": 60,
      "spd": 44,
      "spe": 70
    },
    "abilities": [
      {
        "name": "aftermath",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "flare-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 426,
    "name": "Drifblim",
    "generation": 4,
    "types": [
      "ghost",
      "flying"
    ],
    "stats": {
      "hp": 150,
      "atk": 80,
      "def": 44,
      "spa": 90,
      "spd": 54,
      "spe": 80
    },
    "abilities": [
      {
        "name": "aftermath",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "flare-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 427,
    "name": "Buneary",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 55,
      "atk": 66,
      "def": 44,
      "spa": 44,
      "spd": 56,
      "spe": 85
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "limber",
        "isHidden": true
      }
    ]
  },
  {
    "id": 428,
    "name": "Lopunny",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 65,
      "atk": 76,
      "def": 84,
      "spa": 54,
      "spd": 96,
      "spe": 105
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "limber",
        "isHidden": true
      }
    ]
  },
  {
    "id": 429,
    "name": "Mismagius",
    "generation": 4,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 60,
      "spa": 105,
      "spd": 105,
      "spe": 105
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 430,
    "name": "Honchkrow",
    "generation": 4,
    "types": [
      "dark",
      "flying"
    ],
    "stats": {
      "hp": 100,
      "atk": 125,
      "def": 52,
      "spa": 105,
      "spd": 52,
      "spe": 71
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 431,
    "name": "Glameow",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 49,
      "atk": 55,
      "def": 42,
      "spa": 42,
      "spd": 37,
      "spe": 85
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": true
      }
    ]
  },
  {
    "id": 432,
    "name": "Purugly",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 71,
      "atk": 82,
      "def": 64,
      "spa": 64,
      "spd": 59,
      "spe": 112
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 433,
    "name": "Chingling",
    "generation": 4,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 45,
      "atk": 30,
      "def": 50,
      "spa": 65,
      "spd": 50,
      "spe": 45
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 434,
    "name": "Stunky",
    "generation": 4,
    "types": [
      "poison",
      "dark"
    ],
    "stats": {
      "hp": 63,
      "atk": 63,
      "def": 47,
      "spa": 41,
      "spd": 41,
      "spe": 74
    },
    "abilities": [
      {
        "name": "stench",
        "isHidden": false
      },
      {
        "name": "aftermath",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": true
      }
    ]
  },
  {
    "id": 435,
    "name": "Skuntank",
    "generation": 4,
    "types": [
      "poison",
      "dark"
    ],
    "stats": {
      "hp": 103,
      "atk": 93,
      "def": 67,
      "spa": 71,
      "spd": 61,
      "spe": 84
    },
    "abilities": [
      {
        "name": "stench",
        "isHidden": false
      },
      {
        "name": "aftermath",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": true
      }
    ]
  },
  {
    "id": 436,
    "name": "Bronzor",
    "generation": 4,
    "types": [
      "steel",
      "psychic"
    ],
    "stats": {
      "hp": 57,
      "atk": 24,
      "def": 86,
      "spa": 24,
      "spd": 86,
      "spe": 23
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      },
      {
        "name": "heatproof",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 437,
    "name": "Bronzong",
    "generation": 4,
    "types": [
      "steel",
      "psychic"
    ],
    "stats": {
      "hp": 67,
      "atk": 89,
      "def": 116,
      "spa": 79,
      "spd": 116,
      "spe": 33
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      },
      {
        "name": "heatproof",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 438,
    "name": "Bonsly",
    "generation": 4,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 50,
      "atk": 80,
      "def": 95,
      "spa": 10,
      "spd": 45,
      "spe": 10
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 439,
    "name": "Mime Jr.",
    "generation": 4,
    "types": [
      "psychic",
      "fairy"
    ],
    "stats": {
      "hp": 20,
      "atk": 25,
      "def": 45,
      "spa": 70,
      "spd": 90,
      "spe": 60
    },
    "abilities": [
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "filter",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 440,
    "name": "Happiny",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 100,
      "atk": 5,
      "def": 5,
      "spa": 15,
      "spd": 65,
      "spe": 30
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 441,
    "name": "Chatot",
    "generation": 4,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 76,
      "atk": 65,
      "def": 45,
      "spa": 92,
      "spd": 42,
      "spe": 91
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": true
      }
    ]
  },
  {
    "id": 442,
    "name": "Spiritomb",
    "generation": 4,
    "types": [
      "ghost",
      "dark"
    ],
    "stats": {
      "hp": 50,
      "atk": 92,
      "def": 108,
      "spa": 92,
      "spd": 108,
      "spe": 35
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 443,
    "name": "Gible",
    "generation": 4,
    "types": [
      "dragon",
      "ground"
    ],
    "stats": {
      "hp": 58,
      "atk": 70,
      "def": 45,
      "spa": 40,
      "spd": 45,
      "spe": 42
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "rough-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 444,
    "name": "Gabite",
    "generation": 4,
    "types": [
      "dragon",
      "ground"
    ],
    "stats": {
      "hp": 68,
      "atk": 90,
      "def": 65,
      "spa": 50,
      "spd": 55,
      "spe": 82
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "rough-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 445,
    "name": "Garchomp",
    "generation": 4,
    "types": [
      "dragon",
      "ground"
    ],
    "stats": {
      "hp": 108,
      "atk": 130,
      "def": 95,
      "spa": 80,
      "spd": 85,
      "spe": 102
    },
    "abilities": [
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "rough-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 446,
    "name": "Munchlax",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 135,
      "atk": 85,
      "def": 40,
      "spa": 40,
      "spd": 85,
      "spe": 5
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 447,
    "name": "Riolu",
    "generation": 4,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 40,
      "atk": 70,
      "def": 40,
      "spa": 35,
      "spd": 40,
      "spe": 60
    },
    "abilities": [
      {
        "name": "steadfast",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 448,
    "name": "Lucario",
    "generation": 4,
    "types": [
      "fighting",
      "steel"
    ],
    "stats": {
      "hp": 70,
      "atk": 110,
      "def": 70,
      "spa": 115,
      "spd": 70,
      "spe": 90
    },
    "abilities": [
      {
        "name": "steadfast",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "justified",
        "isHidden": true
      }
    ]
  },
  {
    "id": 449,
    "name": "Hippopotas",
    "generation": 4,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 68,
      "atk": 72,
      "def": 78,
      "spa": 38,
      "spd": 42,
      "spe": 32
    },
    "abilities": [
      {
        "name": "sand-stream",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 450,
    "name": "Hippowdon",
    "generation": 4,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 108,
      "atk": 112,
      "def": 118,
      "spa": 68,
      "spd": 72,
      "spe": 47
    },
    "abilities": [
      {
        "name": "sand-stream",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 451,
    "name": "Skorupi",
    "generation": 4,
    "types": [
      "poison",
      "bug"
    ],
    "stats": {
      "hp": 40,
      "atk": 50,
      "def": 90,
      "spa": 30,
      "spd": 55,
      "spe": 65
    },
    "abilities": [
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": true
      }
    ]
  },
  {
    "id": 452,
    "name": "Drapion",
    "generation": 4,
    "types": [
      "poison",
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 90,
      "def": 110,
      "spa": 60,
      "spd": 75,
      "spe": 95
    },
    "abilities": [
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": true
      }
    ]
  },
  {
    "id": 453,
    "name": "Croagunk",
    "generation": 4,
    "types": [
      "poison",
      "fighting"
    ],
    "stats": {
      "hp": 48,
      "atk": 61,
      "def": 40,
      "spa": 61,
      "spd": 40,
      "spe": 50
    },
    "abilities": [
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "dry-skin",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": true
      }
    ]
  },
  {
    "id": 454,
    "name": "Toxicroak",
    "generation": 4,
    "types": [
      "poison",
      "fighting"
    ],
    "stats": {
      "hp": 83,
      "atk": 106,
      "def": 65,
      "spa": 86,
      "spd": 65,
      "spe": 85
    },
    "abilities": [
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "dry-skin",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": true
      }
    ]
  },
  {
    "id": 455,
    "name": "Carnivine",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 74,
      "atk": 100,
      "def": 72,
      "spa": 90,
      "spd": 72,
      "spe": 46
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 456,
    "name": "Finneon",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 49,
      "atk": 49,
      "def": 56,
      "spa": 49,
      "spd": 61,
      "spe": 66
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 457,
    "name": "Lumineon",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 69,
      "atk": 69,
      "def": 76,
      "spa": 69,
      "spd": 86,
      "spe": 91
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 458,
    "name": "Mantyke",
    "generation": 4,
    "types": [
      "water",
      "flying"
    ],
    "stats": {
      "hp": 45,
      "atk": 20,
      "def": 50,
      "spa": 60,
      "spd": 120,
      "spe": 50
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 459,
    "name": "Snover",
    "generation": 4,
    "types": [
      "grass",
      "ice"
    ],
    "stats": {
      "hp": 60,
      "atk": 62,
      "def": 50,
      "spa": 62,
      "spd": 60,
      "spe": 40
    },
    "abilities": [
      {
        "name": "snow-warning",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 460,
    "name": "Abomasnow",
    "generation": 4,
    "types": [
      "grass",
      "ice"
    ],
    "stats": {
      "hp": 90,
      "atk": 92,
      "def": 75,
      "spa": 92,
      "spd": 85,
      "spe": 60
    },
    "abilities": [
      {
        "name": "snow-warning",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 461,
    "name": "Weavile",
    "generation": 4,
    "types": [
      "dark",
      "ice"
    ],
    "stats": {
      "hp": 70,
      "atk": 120,
      "def": 65,
      "spa": 45,
      "spd": 85,
      "spe": 125
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 462,
    "name": "Magnezone",
    "generation": 4,
    "types": [
      "electric",
      "steel"
    ],
    "stats": {
      "hp": 70,
      "atk": 70,
      "def": 115,
      "spa": 130,
      "spd": 90,
      "spe": 60
    },
    "abilities": [
      {
        "name": "magnet-pull",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 463,
    "name": "Lickilicky",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 110,
      "atk": 85,
      "def": 95,
      "spa": 80,
      "spd": 95,
      "spe": 50
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "cloud-nine",
        "isHidden": true
      }
    ]
  },
  {
    "id": 464,
    "name": "Rhyperior",
    "generation": 4,
    "types": [
      "ground",
      "rock"
    ],
    "stats": {
      "hp": 115,
      "atk": 140,
      "def": 130,
      "spa": 55,
      "spd": 55,
      "spe": 40
    },
    "abilities": [
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "solid-rock",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 465,
    "name": "Tangrowth",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 125,
      "spa": 110,
      "spd": 50,
      "spe": 50
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 466,
    "name": "Electivire",
    "generation": 4,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 75,
      "atk": 123,
      "def": 67,
      "spa": 95,
      "spd": 85,
      "spe": 95
    },
    "abilities": [
      {
        "name": "motor-drive",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 467,
    "name": "Magmortar",
    "generation": 4,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 75,
      "atk": 95,
      "def": 67,
      "spa": 125,
      "spd": 95,
      "spe": 83
    },
    "abilities": [
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 468,
    "name": "Togekiss",
    "generation": 4,
    "types": [
      "fairy",
      "flying"
    ],
    "stats": {
      "hp": 85,
      "atk": 50,
      "def": 95,
      "spa": 120,
      "spd": 115,
      "spe": 80
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": true
      }
    ]
  },
  {
    "id": 469,
    "name": "Yanmega",
    "generation": 4,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 86,
      "atk": 76,
      "def": 86,
      "spa": 116,
      "spd": 56,
      "spe": 95
    },
    "abilities": [
      {
        "name": "speed-boost",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 470,
    "name": "Leafeon",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 65,
      "atk": 110,
      "def": 130,
      "spa": 60,
      "spd": 65,
      "spe": 95
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": true
      }
    ]
  },
  {
    "id": 471,
    "name": "Glaceon",
    "generation": 4,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 110,
      "spa": 130,
      "spd": 95,
      "spe": 65
    },
    "abilities": [
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 472,
    "name": "Gliscor",
    "generation": 4,
    "types": [
      "ground",
      "flying"
    ],
    "stats": {
      "hp": 75,
      "atk": 95,
      "def": 125,
      "spa": 45,
      "spd": 75,
      "spe": 95
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "poison-heal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 473,
    "name": "Mamoswine",
    "generation": 4,
    "types": [
      "ice",
      "ground"
    ],
    "stats": {
      "hp": 110,
      "atk": 130,
      "def": 80,
      "spa": 70,
      "spd": 60,
      "spe": 80
    },
    "abilities": [
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 474,
    "name": "Porygon-z",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 85,
      "atk": 80,
      "def": 70,
      "spa": 135,
      "spd": 75,
      "spe": 90
    },
    "abilities": [
      {
        "name": "adaptability",
        "isHidden": false
      },
      {
        "name": "download",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 475,
    "name": "Gallade",
    "generation": 4,
    "types": [
      "psychic",
      "fighting"
    ],
    "stats": {
      "hp": 68,
      "atk": 125,
      "def": 65,
      "spa": 65,
      "spd": 115,
      "spe": 80
    },
    "abilities": [
      {
        "name": "steadfast",
        "isHidden": false
      },
      {
        "name": "sharpness",
        "isHidden": false
      },
      {
        "name": "justified",
        "isHidden": true
      }
    ]
  },
  {
    "id": 476,
    "name": "Probopass",
    "generation": 4,
    "types": [
      "rock",
      "steel"
    ],
    "stats": {
      "hp": 60,
      "atk": 55,
      "def": 145,
      "spa": 75,
      "spd": 150,
      "spe": 40
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "magnet-pull",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 477,
    "name": "Dusknoir",
    "generation": 4,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 45,
      "atk": 100,
      "def": 135,
      "spa": 65,
      "spd": 135,
      "spe": 45
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 478,
    "name": "Froslass",
    "generation": 4,
    "types": [
      "ice",
      "ghost"
    ],
    "stats": {
      "hp": 70,
      "atk": 80,
      "def": 70,
      "spa": 80,
      "spd": 70,
      "spe": 110
    },
    "abilities": [
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 479,
    "name": "Rotom",
    "generation": 4,
    "types": [
      "electric",
      "ghost"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 77,
      "spa": 95,
      "spd": 77,
      "spe": 91
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 480,
    "name": "Uxie",
    "generation": 4,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 75,
      "atk": 75,
      "def": 130,
      "spa": 75,
      "spd": 130,
      "spe": 95
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 481,
    "name": "Mesprit",
    "generation": 4,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 80,
      "atk": 105,
      "def": 105,
      "spa": 105,
      "spd": 105,
      "spe": 80
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 482,
    "name": "Azelf",
    "generation": 4,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 75,
      "atk": 125,
      "def": 70,
      "spa": 125,
      "spd": 70,
      "spe": 115
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 483,
    "name": "Dialga",
    "generation": 4,
    "types": [
      "steel",
      "dragon"
    ],
    "stats": {
      "hp": 100,
      "atk": 120,
      "def": 120,
      "spa": 150,
      "spd": 100,
      "spe": 90
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 484,
    "name": "Palkia",
    "generation": 4,
    "types": [
      "water",
      "dragon"
    ],
    "stats": {
      "hp": 90,
      "atk": 120,
      "def": 100,
      "spa": 150,
      "spd": 120,
      "spe": 100
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 485,
    "name": "Heatran",
    "generation": 4,
    "types": [
      "fire",
      "steel"
    ],
    "stats": {
      "hp": 91,
      "atk": 90,
      "def": 106,
      "spa": 130,
      "spd": 106,
      "spe": 77
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 486,
    "name": "Regigigas",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 110,
      "atk": 160,
      "def": 110,
      "spa": 80,
      "spd": 110,
      "spe": 100
    },
    "abilities": [
      {
        "name": "slow-start",
        "isHidden": false
      }
    ]
  },
  {
    "id": 487,
    "name": "Giratina",
    "generation": 4,
    "types": [
      "ghost",
      "dragon"
    ],
    "stats": {
      "hp": 150,
      "atk": 100,
      "def": 120,
      "spa": 100,
      "spd": 120,
      "spe": 90
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 488,
    "name": "Cresselia",
    "generation": 4,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 120,
      "atk": 70,
      "def": 110,
      "spa": 75,
      "spd": 120,
      "spe": 85
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 489,
    "name": "Phione",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 80,
      "spa": 80,
      "spd": 80,
      "spe": 80
    },
    "abilities": [
      {
        "name": "hydration",
        "isHidden": false
      }
    ]
  },
  {
    "id": 490,
    "name": "Manaphy",
    "generation": 4,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "abilities": [
      {
        "name": "hydration",
        "isHidden": false
      }
    ]
  },
  {
    "id": 491,
    "name": "Darkrai",
    "generation": 4,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 90,
      "def": 90,
      "spa": 135,
      "spd": 90,
      "spe": 125
    },
    "abilities": [
      {
        "name": "bad-dreams",
        "isHidden": false
      }
    ]
  },
  {
    "id": 492,
    "name": "Shaymin",
    "generation": 4,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      }
    ]
  },
  {
    "id": 493,
    "name": "Arceus",
    "generation": 4,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 120,
      "atk": 120,
      "def": 120,
      "spa": 120,
      "spd": 120,
      "spe": 120
    },
    "abilities": [
      {
        "name": "multitype",
        "isHidden": false
      }
    ]
  },
  {
    "id": 494,
    "name": "Victini",
    "generation": 5,
    "types": [
      "psychic",
      "fire"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 100,
      "spa": 100,
      "spd": 100,
      "spe": 100
    },
    "abilities": [
      {
        "name": "victory-star",
        "isHidden": false
      }
    ]
  },
  {
    "id": 495,
    "name": "Snivy",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 45,
      "atk": 45,
      "def": 55,
      "spa": 45,
      "spd": 55,
      "spe": 63
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 496,
    "name": "Servine",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 75,
      "spa": 60,
      "spd": 75,
      "spe": 83
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 497,
    "name": "Serperior",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 75,
      "atk": 75,
      "def": 95,
      "spa": 75,
      "spd": 95,
      "spe": 113
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 498,
    "name": "Tepig",
    "generation": 5,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 65,
      "atk": 63,
      "def": 45,
      "spa": 45,
      "spd": 45,
      "spe": 45
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 499,
    "name": "Pignite",
    "generation": 5,
    "types": [
      "fire",
      "fighting"
    ],
    "stats": {
      "hp": 90,
      "atk": 93,
      "def": 55,
      "spa": 70,
      "spd": 55,
      "spe": 55
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 500,
    "name": "Emboar",
    "generation": 5,
    "types": [
      "fire",
      "fighting"
    ],
    "stats": {
      "hp": 110,
      "atk": 123,
      "def": 65,
      "spa": 100,
      "spd": 65,
      "spe": 65
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 501,
    "name": "Oshawott",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 55,
      "def": 45,
      "spa": 63,
      "spd": 45,
      "spe": 45
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 502,
    "name": "Dewott",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 75,
      "atk": 75,
      "def": 60,
      "spa": 83,
      "spd": 60,
      "spe": 60
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 503,
    "name": "Samurott",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 95,
      "atk": 100,
      "def": 85,
      "spa": 108,
      "spd": 70,
      "spe": 70
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 504,
    "name": "Patrat",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 45,
      "atk": 55,
      "def": 39,
      "spa": 35,
      "spd": 39,
      "spe": 42
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 505,
    "name": "Watchog",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 60,
      "atk": 85,
      "def": 69,
      "spa": 60,
      "spd": 69,
      "spe": 77
    },
    "abilities": [
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 506,
    "name": "Lillipup",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 45,
      "atk": 60,
      "def": 45,
      "spa": 25,
      "spd": 45,
      "spe": 55
    },
    "abilities": [
      {
        "name": "vital-spirit",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": true
      }
    ]
  },
  {
    "id": 507,
    "name": "Herdier",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 65,
      "atk": 80,
      "def": 65,
      "spa": 35,
      "spd": 65,
      "spe": 60
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "sand-rush",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 508,
    "name": "Stoutland",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 85,
      "atk": 110,
      "def": 90,
      "spa": 45,
      "spd": 90,
      "spe": 80
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "sand-rush",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 509,
    "name": "Purrloin",
    "generation": 5,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 41,
      "atk": 50,
      "def": 37,
      "spa": 50,
      "spd": 37,
      "spe": 66
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 510,
    "name": "Liepard",
    "generation": 5,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 64,
      "atk": 88,
      "def": 50,
      "spa": 88,
      "spd": 50,
      "spe": 106
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 511,
    "name": "Pansage",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 50,
      "atk": 53,
      "def": 48,
      "spa": 53,
      "spd": 48,
      "spe": 64
    },
    "abilities": [
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "overgrow",
        "isHidden": true
      }
    ]
  },
  {
    "id": 512,
    "name": "Simisage",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 75,
      "atk": 98,
      "def": 63,
      "spa": 98,
      "spd": 63,
      "spe": 101
    },
    "abilities": [
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "overgrow",
        "isHidden": true
      }
    ]
  },
  {
    "id": 513,
    "name": "Pansear",
    "generation": 5,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 50,
      "atk": 53,
      "def": 48,
      "spa": 53,
      "spd": 48,
      "spe": 64
    },
    "abilities": [
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "blaze",
        "isHidden": true
      }
    ]
  },
  {
    "id": 514,
    "name": "Simisear",
    "generation": 5,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 75,
      "atk": 98,
      "def": 63,
      "spa": 98,
      "spd": 63,
      "spe": 101
    },
    "abilities": [
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "blaze",
        "isHidden": true
      }
    ]
  },
  {
    "id": 515,
    "name": "Panpour",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 53,
      "def": 48,
      "spa": 53,
      "spd": 48,
      "spe": 64
    },
    "abilities": [
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "torrent",
        "isHidden": true
      }
    ]
  },
  {
    "id": 516,
    "name": "Simipour",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 75,
      "atk": 98,
      "def": 63,
      "spa": 98,
      "spd": 63,
      "spe": 101
    },
    "abilities": [
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "torrent",
        "isHidden": true
      }
    ]
  },
  {
    "id": 517,
    "name": "Munna",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 76,
      "atk": 25,
      "def": 45,
      "spa": 67,
      "spd": 55,
      "spe": 24
    },
    "abilities": [
      {
        "name": "forewarn",
        "isHidden": false
      },
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 518,
    "name": "Musharna",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 116,
      "atk": 55,
      "def": 85,
      "spa": 107,
      "spd": 95,
      "spe": 29
    },
    "abilities": [
      {
        "name": "forewarn",
        "isHidden": false
      },
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 519,
    "name": "Pidove",
    "generation": 5,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 50,
      "atk": 55,
      "def": 50,
      "spa": 36,
      "spd": 30,
      "spe": 43
    },
    "abilities": [
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": true
      }
    ]
  },
  {
    "id": 520,
    "name": "Tranquill",
    "generation": 5,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 62,
      "atk": 77,
      "def": 62,
      "spa": 50,
      "spd": 42,
      "spe": 65
    },
    "abilities": [
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": true
      }
    ]
  },
  {
    "id": 521,
    "name": "Unfezant",
    "generation": 5,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 80,
      "atk": 115,
      "def": 80,
      "spa": 65,
      "spd": 55,
      "spe": 93
    },
    "abilities": [
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "super-luck",
        "isHidden": false
      },
      {
        "name": "rivalry",
        "isHidden": true
      }
    ]
  },
  {
    "id": 522,
    "name": "Blitzle",
    "generation": 5,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 45,
      "atk": 60,
      "def": 32,
      "spa": 50,
      "spd": 32,
      "spe": 76
    },
    "abilities": [
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "motor-drive",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 523,
    "name": "Zebstrika",
    "generation": 5,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 75,
      "atk": 100,
      "def": 63,
      "spa": 80,
      "spd": 63,
      "spe": 116
    },
    "abilities": [
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "motor-drive",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 524,
    "name": "Roggenrola",
    "generation": 5,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 55,
      "atk": 75,
      "def": 85,
      "spa": 25,
      "spd": 25,
      "spe": 15
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 525,
    "name": "Boldore",
    "generation": 5,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 70,
      "atk": 105,
      "def": 105,
      "spa": 50,
      "spd": 40,
      "spe": 20
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 526,
    "name": "Gigalith",
    "generation": 5,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 85,
      "atk": 135,
      "def": 130,
      "spa": 60,
      "spd": 80,
      "spe": 25
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "sand-stream",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 527,
    "name": "Woobat",
    "generation": 5,
    "types": [
      "psychic",
      "flying"
    ],
    "stats": {
      "hp": 65,
      "atk": 45,
      "def": 43,
      "spa": 55,
      "spd": 43,
      "spe": 72
    },
    "abilities": [
      {
        "name": "unaware",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "simple",
        "isHidden": true
      }
    ]
  },
  {
    "id": 528,
    "name": "Swoobat",
    "generation": 5,
    "types": [
      "psychic",
      "flying"
    ],
    "stats": {
      "hp": 67,
      "atk": 57,
      "def": 55,
      "spa": 77,
      "spd": 55,
      "spe": 114
    },
    "abilities": [
      {
        "name": "unaware",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "simple",
        "isHidden": true
      }
    ]
  },
  {
    "id": 529,
    "name": "Drilbur",
    "generation": 5,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 60,
      "atk": 85,
      "def": 40,
      "spa": 30,
      "spd": 45,
      "spe": 68
    },
    "abilities": [
      {
        "name": "sand-rush",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 530,
    "name": "Excadrill",
    "generation": 5,
    "types": [
      "ground",
      "steel"
    ],
    "stats": {
      "hp": 110,
      "atk": 135,
      "def": 60,
      "spa": 50,
      "spd": 65,
      "spe": 88
    },
    "abilities": [
      {
        "name": "sand-rush",
        "isHidden": false
      },
      {
        "name": "sand-force",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 531,
    "name": "Audino",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 103,
      "atk": 60,
      "def": 86,
      "spa": 60,
      "spd": 86,
      "spe": 50
    },
    "abilities": [
      {
        "name": "healer",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": true
      }
    ]
  },
  {
    "id": 532,
    "name": "Timburr",
    "generation": 5,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 55,
      "spa": 25,
      "spd": 35,
      "spe": 35
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 533,
    "name": "Gurdurr",
    "generation": 5,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 85,
      "atk": 105,
      "def": 85,
      "spa": 40,
      "spd": 50,
      "spe": 40
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 534,
    "name": "Conkeldurr",
    "generation": 5,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 105,
      "atk": 140,
      "def": 95,
      "spa": 55,
      "spd": 65,
      "spe": 45
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 535,
    "name": "Tympole",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 40,
      "spa": 50,
      "spd": 40,
      "spe": 64
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 536,
    "name": "Palpitoad",
    "generation": 5,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 75,
      "atk": 65,
      "def": 55,
      "spa": 65,
      "spd": 55,
      "spe": 69
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 537,
    "name": "Seismitoad",
    "generation": 5,
    "types": [
      "water",
      "ground"
    ],
    "stats": {
      "hp": 105,
      "atk": 95,
      "def": 75,
      "spa": 85,
      "spd": 75,
      "spe": 74
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 538,
    "name": "Throh",
    "generation": 5,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 120,
      "atk": 100,
      "def": 85,
      "spa": 30,
      "spd": 85,
      "spe": 45
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 539,
    "name": "Sawk",
    "generation": 5,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 75,
      "atk": 125,
      "def": 75,
      "spa": 30,
      "spd": 75,
      "spe": 85
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 540,
    "name": "Sewaddle",
    "generation": 5,
    "types": [
      "bug",
      "grass"
    ],
    "stats": {
      "hp": 45,
      "atk": 53,
      "def": 70,
      "spa": 40,
      "spd": 60,
      "spe": 42
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 541,
    "name": "Swadloon",
    "generation": 5,
    "types": [
      "bug",
      "grass"
    ],
    "stats": {
      "hp": 55,
      "atk": 63,
      "def": 90,
      "spa": 50,
      "spd": 80,
      "spe": 42
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 542,
    "name": "Leavanny",
    "generation": 5,
    "types": [
      "bug",
      "grass"
    ],
    "stats": {
      "hp": 75,
      "atk": 103,
      "def": 80,
      "spa": 70,
      "spd": 80,
      "spe": 92
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 543,
    "name": "Venipede",
    "generation": 5,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 30,
      "atk": 45,
      "def": 59,
      "spa": 30,
      "spd": 39,
      "spe": 57
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 544,
    "name": "Whirlipede",
    "generation": 5,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 40,
      "atk": 55,
      "def": 99,
      "spa": 40,
      "spd": 79,
      "spe": 47
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 545,
    "name": "Scolipede",
    "generation": 5,
    "types": [
      "bug",
      "poison"
    ],
    "stats": {
      "hp": 60,
      "atk": 100,
      "def": 89,
      "spa": 55,
      "spd": 69,
      "spe": 112
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 546,
    "name": "Cottonee",
    "generation": 5,
    "types": [
      "grass",
      "fairy"
    ],
    "stats": {
      "hp": 40,
      "atk": 27,
      "def": 60,
      "spa": 37,
      "spd": 50,
      "spe": 66
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": true
      }
    ]
  },
  {
    "id": 547,
    "name": "Whimsicott",
    "generation": 5,
    "types": [
      "grass",
      "fairy"
    ],
    "stats": {
      "hp": 60,
      "atk": 67,
      "def": 85,
      "spa": 77,
      "spd": 75,
      "spe": 116
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": true
      }
    ]
  },
  {
    "id": 548,
    "name": "Petilil",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 45,
      "atk": 35,
      "def": 50,
      "spa": 70,
      "spd": 50,
      "spe": 30
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 549,
    "name": "Lilligant",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 70,
      "atk": 60,
      "def": 75,
      "spa": 110,
      "spd": 75,
      "spe": 90
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "leaf-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 550,
    "name": "Basculin",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 70,
      "atk": 92,
      "def": 65,
      "spa": 80,
      "spd": 55,
      "spe": 98
    },
    "abilities": [
      {
        "name": "reckless",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 551,
    "name": "Sandile",
    "generation": 5,
    "types": [
      "ground",
      "dark"
    ],
    "stats": {
      "hp": 50,
      "atk": 72,
      "def": 35,
      "spa": 35,
      "spd": 35,
      "spe": 65
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": true
      }
    ]
  },
  {
    "id": 552,
    "name": "Krokorok",
    "generation": 5,
    "types": [
      "ground",
      "dark"
    ],
    "stats": {
      "hp": 60,
      "atk": 82,
      "def": 45,
      "spa": 45,
      "spd": 45,
      "spe": 74
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": true
      }
    ]
  },
  {
    "id": 553,
    "name": "Krookodile",
    "generation": 5,
    "types": [
      "ground",
      "dark"
    ],
    "stats": {
      "hp": 95,
      "atk": 117,
      "def": 80,
      "spa": 65,
      "spd": 70,
      "spe": 92
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": true
      }
    ]
  },
  {
    "id": 554,
    "name": "Darumaka",
    "generation": 5,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 70,
      "atk": 90,
      "def": 45,
      "spa": 15,
      "spd": 45,
      "spe": 50
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 555,
    "name": "Darmanitan",
    "generation": 5,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 105,
      "atk": 140,
      "def": 55,
      "spa": 30,
      "spd": 55,
      "spe": 95
    },
    "abilities": [
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "zen-mode",
        "isHidden": true
      }
    ]
  },
  {
    "id": 556,
    "name": "Maractus",
    "generation": 5,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 75,
      "atk": 86,
      "def": 67,
      "spa": 106,
      "spd": 67,
      "spe": 60
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": true
      }
    ]
  },
  {
    "id": 557,
    "name": "Dwebble",
    "generation": 5,
    "types": [
      "bug",
      "rock"
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 85,
      "spa": 35,
      "spd": 35,
      "spe": 55
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 558,
    "name": "Crustle",
    "generation": 5,
    "types": [
      "bug",
      "rock"
    ],
    "stats": {
      "hp": 70,
      "atk": 105,
      "def": 125,
      "spa": 65,
      "spd": 75,
      "spe": 45
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 559,
    "name": "Scraggy",
    "generation": 5,
    "types": [
      "dark",
      "fighting"
    ],
    "stats": {
      "hp": 50,
      "atk": 75,
      "def": 70,
      "spa": 35,
      "spd": 70,
      "spe": 48
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 560,
    "name": "Scrafty",
    "generation": 5,
    "types": [
      "dark",
      "fighting"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 115,
      "spa": 45,
      "spd": 115,
      "spe": 58
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 561,
    "name": "Sigilyph",
    "generation": 5,
    "types": [
      "psychic",
      "flying"
    ],
    "stats": {
      "hp": 72,
      "atk": 58,
      "def": 80,
      "spa": 103,
      "spd": 80,
      "spe": 97
    },
    "abilities": [
      {
        "name": "wonder-skin",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": true
      }
    ]
  },
  {
    "id": 562,
    "name": "Yamask",
    "generation": 5,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 38,
      "atk": 30,
      "def": 85,
      "spa": 55,
      "spd": 65,
      "spe": 30
    },
    "abilities": [
      {
        "name": "mummy",
        "isHidden": false
      }
    ]
  },
  {
    "id": 563,
    "name": "Cofagrigus",
    "generation": 5,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 58,
      "atk": 50,
      "def": 145,
      "spa": 95,
      "spd": 105,
      "spe": 30
    },
    "abilities": [
      {
        "name": "mummy",
        "isHidden": false
      }
    ]
  },
  {
    "id": 564,
    "name": "Tirtouga",
    "generation": 5,
    "types": [
      "water",
      "rock"
    ],
    "stats": {
      "hp": 54,
      "atk": 78,
      "def": 103,
      "spa": 53,
      "spd": 45,
      "spe": 22
    },
    "abilities": [
      {
        "name": "solid-rock",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 565,
    "name": "Carracosta",
    "generation": 5,
    "types": [
      "water",
      "rock"
    ],
    "stats": {
      "hp": 74,
      "atk": 108,
      "def": 133,
      "spa": 83,
      "spd": 65,
      "spe": 32
    },
    "abilities": [
      {
        "name": "solid-rock",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 566,
    "name": "Archen",
    "generation": 5,
    "types": [
      "rock",
      "flying"
    ],
    "stats": {
      "hp": 55,
      "atk": 112,
      "def": 45,
      "spa": 74,
      "spd": 45,
      "spe": 70
    },
    "abilities": [
      {
        "name": "defeatist",
        "isHidden": false
      }
    ]
  },
  {
    "id": 567,
    "name": "Archeops",
    "generation": 5,
    "types": [
      "rock",
      "flying"
    ],
    "stats": {
      "hp": 75,
      "atk": 140,
      "def": 65,
      "spa": 112,
      "spd": 65,
      "spe": 110
    },
    "abilities": [
      {
        "name": "defeatist",
        "isHidden": false
      }
    ]
  },
  {
    "id": 568,
    "name": "Trubbish",
    "generation": 5,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 62,
      "spa": 40,
      "spd": 62,
      "spe": 65
    },
    "abilities": [
      {
        "name": "stench",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "aftermath",
        "isHidden": true
      }
    ]
  },
  {
    "id": 569,
    "name": "Garbodor",
    "generation": 5,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 95,
      "def": 82,
      "spa": 60,
      "spd": 82,
      "spe": 75
    },
    "abilities": [
      {
        "name": "stench",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": false
      },
      {
        "name": "aftermath",
        "isHidden": true
      }
    ]
  },
  {
    "id": 570,
    "name": "Zorua",
    "generation": 5,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 40,
      "atk": 65,
      "def": 40,
      "spa": 80,
      "spd": 40,
      "spe": 65
    },
    "abilities": [
      {
        "name": "illusion",
        "isHidden": false
      }
    ]
  },
  {
    "id": 571,
    "name": "Zoroark",
    "generation": 5,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 60,
      "atk": 105,
      "def": 60,
      "spa": 120,
      "spd": 60,
      "spe": 105
    },
    "abilities": [
      {
        "name": "illusion",
        "isHidden": false
      }
    ]
  },
  {
    "id": 572,
    "name": "Minccino",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 55,
      "atk": 50,
      "def": 40,
      "spa": 40,
      "spd": 40,
      "spe": 75
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": true
      }
    ]
  },
  {
    "id": 573,
    "name": "Cinccino",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 75,
      "atk": 95,
      "def": 60,
      "spa": 65,
      "spd": 60,
      "spe": 115
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": true
      }
    ]
  },
  {
    "id": 574,
    "name": "Gothita",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 45,
      "atk": 30,
      "def": 50,
      "spa": 55,
      "spd": 65,
      "spe": 45
    },
    "abilities": [
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": false
      },
      {
        "name": "shadow-tag",
        "isHidden": true
      }
    ]
  },
  {
    "id": 575,
    "name": "Gothorita",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 45,
      "def": 70,
      "spa": 75,
      "spd": 85,
      "spe": 55
    },
    "abilities": [
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": false
      },
      {
        "name": "shadow-tag",
        "isHidden": true
      }
    ]
  },
  {
    "id": 576,
    "name": "Gothitelle",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 70,
      "atk": 55,
      "def": 95,
      "spa": 95,
      "spd": 110,
      "spe": 65
    },
    "abilities": [
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": false
      },
      {
        "name": "shadow-tag",
        "isHidden": true
      }
    ]
  },
  {
    "id": 577,
    "name": "Solosis",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 45,
      "atk": 30,
      "def": 40,
      "spa": 105,
      "spd": 50,
      "spe": 20
    },
    "abilities": [
      {
        "name": "overcoat",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 578,
    "name": "Duosion",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 65,
      "atk": 40,
      "def": 50,
      "spa": 125,
      "spd": 60,
      "spe": 30
    },
    "abilities": [
      {
        "name": "overcoat",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 579,
    "name": "Reuniclus",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 110,
      "atk": 65,
      "def": 75,
      "spa": 125,
      "spd": 85,
      "spe": 30
    },
    "abilities": [
      {
        "name": "overcoat",
        "isHidden": false
      },
      {
        "name": "magic-guard",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 580,
    "name": "Ducklett",
    "generation": 5,
    "types": [
      "water",
      "flying"
    ],
    "stats": {
      "hp": 62,
      "atk": 44,
      "def": 50,
      "spa": 44,
      "spd": 50,
      "spe": 55
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 581,
    "name": "Swanna",
    "generation": 5,
    "types": [
      "water",
      "flying"
    ],
    "stats": {
      "hp": 75,
      "atk": 87,
      "def": 63,
      "spa": 87,
      "spd": 63,
      "spe": 98
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": true
      }
    ]
  },
  {
    "id": 582,
    "name": "Vanillite",
    "generation": 5,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 36,
      "atk": 50,
      "def": 50,
      "spa": 65,
      "spd": 60,
      "spe": 44
    },
    "abilities": [
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 583,
    "name": "Vanillish",
    "generation": 5,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 51,
      "atk": 65,
      "def": 65,
      "spa": 80,
      "spd": 75,
      "spe": 59
    },
    "abilities": [
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 584,
    "name": "Vanilluxe",
    "generation": 5,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 71,
      "atk": 95,
      "def": 85,
      "spa": 110,
      "spd": 95,
      "spe": 79
    },
    "abilities": [
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "snow-warning",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 585,
    "name": "Deerling",
    "generation": 5,
    "types": [
      "normal",
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 50,
      "spa": 40,
      "spd": 50,
      "spe": 75
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": true
      }
    ]
  },
  {
    "id": 586,
    "name": "Sawsbuck",
    "generation": 5,
    "types": [
      "normal",
      "grass"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 70,
      "spa": 60,
      "spd": 70,
      "spe": 95
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "serene-grace",
        "isHidden": true
      }
    ]
  },
  {
    "id": 587,
    "name": "Emolga",
    "generation": 5,
    "types": [
      "electric",
      "flying"
    ],
    "stats": {
      "hp": 55,
      "atk": 75,
      "def": 60,
      "spa": 75,
      "spd": 60,
      "spe": 103
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "motor-drive",
        "isHidden": true
      }
    ]
  },
  {
    "id": 588,
    "name": "Karrablast",
    "generation": 5,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 50,
      "atk": 75,
      "def": 45,
      "spa": 40,
      "spd": 45,
      "spe": 60
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "no-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 589,
    "name": "Escavalier",
    "generation": 5,
    "types": [
      "bug",
      "steel"
    ],
    "stats": {
      "hp": 70,
      "atk": 135,
      "def": 105,
      "spa": 60,
      "spd": 105,
      "spe": 20
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 590,
    "name": "Foongus",
    "generation": 5,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 69,
      "atk": 55,
      "def": 45,
      "spa": 55,
      "spd": 55,
      "spe": 15
    },
    "abilities": [
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 591,
    "name": "Amoonguss",
    "generation": 5,
    "types": [
      "grass",
      "poison"
    ],
    "stats": {
      "hp": 114,
      "atk": 85,
      "def": 70,
      "spa": 85,
      "spd": 80,
      "spe": 30
    },
    "abilities": [
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 592,
    "name": "Frillish",
    "generation": 5,
    "types": [
      "water",
      "ghost"
    ],
    "stats": {
      "hp": 55,
      "atk": 40,
      "def": 50,
      "spa": 65,
      "spd": 85,
      "spe": 40
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 593,
    "name": "Jellicent",
    "generation": 5,
    "types": [
      "water",
      "ghost"
    ],
    "stats": {
      "hp": 100,
      "atk": 60,
      "def": 70,
      "spa": 85,
      "spd": 105,
      "spe": 60
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 594,
    "name": "Alomomola",
    "generation": 5,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 165,
      "atk": 75,
      "def": 80,
      "spa": 40,
      "spd": 45,
      "spe": 65
    },
    "abilities": [
      {
        "name": "healer",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 595,
    "name": "Joltik",
    "generation": 5,
    "types": [
      "bug",
      "electric"
    ],
    "stats": {
      "hp": 50,
      "atk": 47,
      "def": 50,
      "spa": 57,
      "spd": 50,
      "spe": 65
    },
    "abilities": [
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": true
      }
    ]
  },
  {
    "id": 596,
    "name": "Galvantula",
    "generation": 5,
    "types": [
      "bug",
      "electric"
    ],
    "stats": {
      "hp": 70,
      "atk": 77,
      "def": 60,
      "spa": 97,
      "spd": 60,
      "spe": 108
    },
    "abilities": [
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": true
      }
    ]
  },
  {
    "id": 597,
    "name": "Ferroseed",
    "generation": 5,
    "types": [
      "grass",
      "steel"
    ],
    "stats": {
      "hp": 44,
      "atk": 50,
      "def": 91,
      "spa": 24,
      "spd": 86,
      "spe": 10
    },
    "abilities": [
      {
        "name": "iron-barbs",
        "isHidden": false
      }
    ]
  },
  {
    "id": 598,
    "name": "Ferrothorn",
    "generation": 5,
    "types": [
      "grass",
      "steel"
    ],
    "stats": {
      "hp": 74,
      "atk": 94,
      "def": 131,
      "spa": 54,
      "spd": 116,
      "spe": 20
    },
    "abilities": [
      {
        "name": "iron-barbs",
        "isHidden": false
      },
      {
        "name": "anticipation",
        "isHidden": true
      }
    ]
  },
  {
    "id": 599,
    "name": "Klink",
    "generation": 5,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 40,
      "atk": 55,
      "def": 70,
      "spa": 45,
      "spd": 60,
      "spe": 30
    },
    "abilities": [
      {
        "name": "plus",
        "isHidden": false
      },
      {
        "name": "minus",
        "isHidden": false
      },
      {
        "name": "clear-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 600,
    "name": "Klang",
    "generation": 5,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 60,
      "atk": 80,
      "def": 95,
      "spa": 70,
      "spd": 85,
      "spe": 50
    },
    "abilities": [
      {
        "name": "plus",
        "isHidden": false
      },
      {
        "name": "minus",
        "isHidden": false
      },
      {
        "name": "clear-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 601,
    "name": "Klinklang",
    "generation": 5,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 60,
      "atk": 100,
      "def": 115,
      "spa": 70,
      "spd": 85,
      "spe": 90
    },
    "abilities": [
      {
        "name": "plus",
        "isHidden": false
      },
      {
        "name": "minus",
        "isHidden": false
      },
      {
        "name": "clear-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 602,
    "name": "Tynamo",
    "generation": 5,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 35,
      "atk": 55,
      "def": 40,
      "spa": 45,
      "spd": 40,
      "spe": 60
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 603,
    "name": "Eelektrik",
    "generation": 5,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 65,
      "atk": 85,
      "def": 70,
      "spa": 75,
      "spd": 70,
      "spe": 40
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 604,
    "name": "Eelektross",
    "generation": 5,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 85,
      "atk": 115,
      "def": 80,
      "spa": 105,
      "spd": 80,
      "spe": 50
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 605,
    "name": "Elgyem",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 55,
      "atk": 55,
      "def": 55,
      "spa": 85,
      "spd": 55,
      "spe": 30
    },
    "abilities": [
      {
        "name": "telepathy",
        "isHidden": false
      },
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 606,
    "name": "Beheeyem",
    "generation": 5,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 75,
      "atk": 75,
      "def": 75,
      "spa": 125,
      "spd": 95,
      "spe": 40
    },
    "abilities": [
      {
        "name": "telepathy",
        "isHidden": false
      },
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "analytic",
        "isHidden": true
      }
    ]
  },
  {
    "id": 607,
    "name": "Litwick",
    "generation": 5,
    "types": [
      "ghost",
      "fire"
    ],
    "stats": {
      "hp": 50,
      "atk": 30,
      "def": 55,
      "spa": 65,
      "spd": 55,
      "spe": 20
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 608,
    "name": "Lampent",
    "generation": 5,
    "types": [
      "ghost",
      "fire"
    ],
    "stats": {
      "hp": 60,
      "atk": 40,
      "def": 60,
      "spa": 95,
      "spd": 60,
      "spe": 55
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 609,
    "name": "Chandelure",
    "generation": 5,
    "types": [
      "ghost",
      "fire"
    ],
    "stats": {
      "hp": 60,
      "atk": 55,
      "def": 90,
      "spa": 145,
      "spd": 90,
      "spe": 80
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 610,
    "name": "Axew",
    "generation": 5,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 46,
      "atk": 87,
      "def": 60,
      "spa": 30,
      "spd": 40,
      "spe": 57
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 611,
    "name": "Fraxure",
    "generation": 5,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 66,
      "atk": 117,
      "def": 70,
      "spa": 40,
      "spd": 50,
      "spe": 67
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 612,
    "name": "Haxorus",
    "generation": 5,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 76,
      "atk": 147,
      "def": 90,
      "spa": 60,
      "spd": 70,
      "spe": 97
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 613,
    "name": "Cubchoo",
    "generation": 5,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 55,
      "atk": 70,
      "def": 40,
      "spa": 60,
      "spd": 40,
      "spe": 40
    },
    "abilities": [
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "slush-rush",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 614,
    "name": "Beartic",
    "generation": 5,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 95,
      "atk": 130,
      "def": 80,
      "spa": 70,
      "spd": 80,
      "spe": 50
    },
    "abilities": [
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "slush-rush",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 615,
    "name": "Cryogonal",
    "generation": 5,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 80,
      "atk": 50,
      "def": 50,
      "spa": 95,
      "spd": 135,
      "spe": 105
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 616,
    "name": "Shelmet",
    "generation": 5,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 50,
      "atk": 40,
      "def": 85,
      "spa": 40,
      "spd": 65,
      "spe": 25
    },
    "abilities": [
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 617,
    "name": "Accelgor",
    "generation": 5,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 80,
      "atk": 70,
      "def": 40,
      "spa": 100,
      "spd": 60,
      "spe": 145
    },
    "abilities": [
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": true
      }
    ]
  },
  {
    "id": 618,
    "name": "Stunfisk",
    "generation": 5,
    "types": [
      "ground",
      "electric"
    ],
    "stats": {
      "hp": 109,
      "atk": 66,
      "def": 84,
      "spa": 81,
      "spd": 99,
      "spe": 32
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 619,
    "name": "Mienfoo",
    "generation": 5,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 45,
      "atk": 85,
      "def": 50,
      "spa": 55,
      "spd": 50,
      "spe": 65
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 620,
    "name": "Mienshao",
    "generation": 5,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 65,
      "atk": 125,
      "def": 60,
      "spa": 95,
      "spd": 60,
      "spe": 105
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": false
      },
      {
        "name": "reckless",
        "isHidden": true
      }
    ]
  },
  {
    "id": 621,
    "name": "Druddigon",
    "generation": 5,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 77,
      "atk": 120,
      "def": 90,
      "spa": 60,
      "spd": 90,
      "spe": 48
    },
    "abilities": [
      {
        "name": "rough-skin",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 622,
    "name": "Golett",
    "generation": 5,
    "types": [
      "ground",
      "ghost"
    ],
    "stats": {
      "hp": 59,
      "atk": 74,
      "def": 50,
      "spa": 35,
      "spd": 50,
      "spe": 35
    },
    "abilities": [
      {
        "name": "iron-fist",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "no-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 623,
    "name": "Golurk",
    "generation": 5,
    "types": [
      "ground",
      "ghost"
    ],
    "stats": {
      "hp": 89,
      "atk": 124,
      "def": 80,
      "spa": 55,
      "spd": 80,
      "spe": 55
    },
    "abilities": [
      {
        "name": "iron-fist",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "no-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 624,
    "name": "Pawniard",
    "generation": 5,
    "types": [
      "dark",
      "steel"
    ],
    "stats": {
      "hp": 45,
      "atk": 85,
      "def": 70,
      "spa": 40,
      "spd": 40,
      "spe": 60
    },
    "abilities": [
      {
        "name": "defiant",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "pressure",
        "isHidden": true
      }
    ]
  },
  {
    "id": 625,
    "name": "Bisharp",
    "generation": 5,
    "types": [
      "dark",
      "steel"
    ],
    "stats": {
      "hp": 65,
      "atk": 125,
      "def": 100,
      "spa": 60,
      "spd": 70,
      "spe": 70
    },
    "abilities": [
      {
        "name": "defiant",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "pressure",
        "isHidden": true
      }
    ]
  },
  {
    "id": 626,
    "name": "Bouffalant",
    "generation": 5,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 95,
      "atk": 110,
      "def": 95,
      "spa": 40,
      "spd": 95,
      "spe": 55
    },
    "abilities": [
      {
        "name": "reckless",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 627,
    "name": "Rufflet",
    "generation": 5,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 70,
      "atk": 83,
      "def": 50,
      "spa": 37,
      "spd": 50,
      "spe": 60
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 628,
    "name": "Braviary",
    "generation": 5,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 100,
      "atk": 123,
      "def": 75,
      "spa": 57,
      "spd": 75,
      "spe": 80
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 629,
    "name": "Vullaby",
    "generation": 5,
    "types": [
      "dark",
      "flying"
    ],
    "stats": {
      "hp": 70,
      "atk": 55,
      "def": 75,
      "spa": 45,
      "spd": 65,
      "spe": 60
    },
    "abilities": [
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 630,
    "name": "Mandibuzz",
    "generation": 5,
    "types": [
      "dark",
      "flying"
    ],
    "stats": {
      "hp": 110,
      "atk": 65,
      "def": 105,
      "spa": 55,
      "spd": 95,
      "spe": 80
    },
    "abilities": [
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 631,
    "name": "Heatmor",
    "generation": 5,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 85,
      "atk": 97,
      "def": 66,
      "spa": 105,
      "spd": 66,
      "spe": 65
    },
    "abilities": [
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "white-smoke",
        "isHidden": true
      }
    ]
  },
  {
    "id": 632,
    "name": "Durant",
    "generation": 5,
    "types": [
      "bug",
      "steel"
    ],
    "stats": {
      "hp": 58,
      "atk": 109,
      "def": 112,
      "spa": 48,
      "spd": 48,
      "spe": 109
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "truant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 633,
    "name": "Deino",
    "generation": 5,
    "types": [
      "dark",
      "dragon"
    ],
    "stats": {
      "hp": 52,
      "atk": 65,
      "def": 50,
      "spa": 45,
      "spd": 50,
      "spe": 38
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      }
    ]
  },
  {
    "id": 634,
    "name": "Zweilous",
    "generation": 5,
    "types": [
      "dark",
      "dragon"
    ],
    "stats": {
      "hp": 72,
      "atk": 85,
      "def": 70,
      "spa": 65,
      "spd": 70,
      "spe": 58
    },
    "abilities": [
      {
        "name": "hustle",
        "isHidden": false
      }
    ]
  },
  {
    "id": 635,
    "name": "Hydreigon",
    "generation": 5,
    "types": [
      "dark",
      "dragon"
    ],
    "stats": {
      "hp": 92,
      "atk": 105,
      "def": 90,
      "spa": 125,
      "spd": 90,
      "spe": 98
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 636,
    "name": "Larvesta",
    "generation": 5,
    "types": [
      "bug",
      "fire"
    ],
    "stats": {
      "hp": 55,
      "atk": 85,
      "def": 55,
      "spa": 50,
      "spd": 55,
      "spe": 60
    },
    "abilities": [
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": true
      }
    ]
  },
  {
    "id": 637,
    "name": "Volcarona",
    "generation": 5,
    "types": [
      "bug",
      "fire"
    ],
    "stats": {
      "hp": 85,
      "atk": 60,
      "def": 65,
      "spa": 135,
      "spd": 105,
      "spe": 100
    },
    "abilities": [
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "swarm",
        "isHidden": true
      }
    ]
  },
  {
    "id": 638,
    "name": "Cobalion",
    "generation": 5,
    "types": [
      "steel",
      "fighting"
    ],
    "stats": {
      "hp": 91,
      "atk": 90,
      "def": 129,
      "spa": 90,
      "spd": 72,
      "spe": 108
    },
    "abilities": [
      {
        "name": "justified",
        "isHidden": false
      }
    ]
  },
  {
    "id": 639,
    "name": "Terrakion",
    "generation": 5,
    "types": [
      "rock",
      "fighting"
    ],
    "stats": {
      "hp": 91,
      "atk": 129,
      "def": 90,
      "spa": 72,
      "spd": 90,
      "spe": 108
    },
    "abilities": [
      {
        "name": "justified",
        "isHidden": false
      }
    ]
  },
  {
    "id": 640,
    "name": "Virizion",
    "generation": 5,
    "types": [
      "grass",
      "fighting"
    ],
    "stats": {
      "hp": 91,
      "atk": 90,
      "def": 72,
      "spa": 90,
      "spd": 129,
      "spe": 108
    },
    "abilities": [
      {
        "name": "justified",
        "isHidden": false
      }
    ]
  },
  {
    "id": 641,
    "name": "Tornadus",
    "generation": 5,
    "types": [
      "flying"
    ],
    "stats": {
      "hp": 79,
      "atk": 115,
      "def": 70,
      "spa": 125,
      "spd": 80,
      "spe": 111
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 642,
    "name": "Thundurus",
    "generation": 5,
    "types": [
      "electric",
      "flying"
    ],
    "stats": {
      "hp": 79,
      "atk": 115,
      "def": 70,
      "spa": 125,
      "spd": 80,
      "spe": 111
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 643,
    "name": "Reshiram",
    "generation": 5,
    "types": [
      "dragon",
      "fire"
    ],
    "stats": {
      "hp": 100,
      "atk": 120,
      "def": 100,
      "spa": 150,
      "spd": 120,
      "spe": 90
    },
    "abilities": [
      {
        "name": "turboblaze",
        "isHidden": false
      }
    ]
  },
  {
    "id": 644,
    "name": "Zekrom",
    "generation": 5,
    "types": [
      "dragon",
      "electric"
    ],
    "stats": {
      "hp": 100,
      "atk": 150,
      "def": 120,
      "spa": 120,
      "spd": 100,
      "spe": 90
    },
    "abilities": [
      {
        "name": "teravolt",
        "isHidden": false
      }
    ]
  },
  {
    "id": 645,
    "name": "Landorus",
    "generation": 5,
    "types": [
      "ground",
      "flying"
    ],
    "stats": {
      "hp": 89,
      "atk": 125,
      "def": 90,
      "spa": 115,
      "spd": 80,
      "spe": 101
    },
    "abilities": [
      {
        "name": "sand-force",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 646,
    "name": "Kyurem",
    "generation": 5,
    "types": [
      "dragon",
      "ice"
    ],
    "stats": {
      "hp": 125,
      "atk": 130,
      "def": 90,
      "spa": 130,
      "spd": 90,
      "spe": 95
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      }
    ]
  },
  {
    "id": 647,
    "name": "Keldeo",
    "generation": 5,
    "types": [
      "water",
      "fighting"
    ],
    "stats": {
      "hp": 91,
      "atk": 72,
      "def": 90,
      "spa": 129,
      "spd": 90,
      "spe": 108
    },
    "abilities": [
      {
        "name": "justified",
        "isHidden": false
      }
    ]
  },
  {
    "id": 648,
    "name": "Meloetta",
    "generation": 5,
    "types": [
      "normal",
      "psychic"
    ],
    "stats": {
      "hp": 100,
      "atk": 77,
      "def": 77,
      "spa": 128,
      "spd": 128,
      "spe": 90
    },
    "abilities": [
      {
        "name": "serene-grace",
        "isHidden": false
      }
    ]
  },
  {
    "id": 649,
    "name": "Genesect",
    "generation": 5,
    "types": [
      "bug",
      "steel"
    ],
    "stats": {
      "hp": 71,
      "atk": 120,
      "def": 95,
      "spa": 120,
      "spd": 95,
      "spe": 99
    },
    "abilities": [
      {
        "name": "download",
        "isHidden": false
      }
    ]
  },
  {
    "id": 650,
    "name": "Chespin",
    "generation": 6,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 56,
      "atk": 61,
      "def": 65,
      "spa": 48,
      "spd": 45,
      "spe": 38
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "bulletproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 651,
    "name": "Quilladin",
    "generation": 6,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 61,
      "atk": 78,
      "def": 95,
      "spa": 56,
      "spd": 58,
      "spe": 57
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "bulletproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 652,
    "name": "Chesnaught",
    "generation": 6,
    "types": [
      "grass",
      "fighting"
    ],
    "stats": {
      "hp": 88,
      "atk": 107,
      "def": 122,
      "spa": 74,
      "spd": 75,
      "spe": 64
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "bulletproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 653,
    "name": "Fennekin",
    "generation": 6,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 40,
      "spa": 62,
      "spd": 60,
      "spe": 60
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "magician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 654,
    "name": "Braixen",
    "generation": 6,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 59,
      "atk": 59,
      "def": 58,
      "spa": 90,
      "spd": 70,
      "spe": 73
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "magician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 655,
    "name": "Delphox",
    "generation": 6,
    "types": [
      "fire",
      "psychic"
    ],
    "stats": {
      "hp": 75,
      "atk": 69,
      "def": 72,
      "spa": 114,
      "spd": 100,
      "spe": 104
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "magician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 656,
    "name": "Froakie",
    "generation": 6,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 41,
      "atk": 56,
      "def": 40,
      "spa": 62,
      "spd": 44,
      "spe": 71
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "protean",
        "isHidden": true
      }
    ]
  },
  {
    "id": 657,
    "name": "Frogadier",
    "generation": 6,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 54,
      "atk": 63,
      "def": 52,
      "spa": 83,
      "spd": 56,
      "spe": 97
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "protean",
        "isHidden": true
      }
    ]
  },
  {
    "id": 658,
    "name": "Greninja",
    "generation": 6,
    "types": [
      "water",
      "dark"
    ],
    "stats": {
      "hp": 72,
      "atk": 95,
      "def": 67,
      "spa": 103,
      "spd": 71,
      "spe": 122
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "protean",
        "isHidden": true
      }
    ]
  },
  {
    "id": 659,
    "name": "Bunnelby",
    "generation": 6,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 38,
      "atk": 36,
      "def": 38,
      "spa": 32,
      "spd": 36,
      "spe": 57
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "cheek-pouch",
        "isHidden": false
      },
      {
        "name": "huge-power",
        "isHidden": true
      }
    ]
  },
  {
    "id": 660,
    "name": "Diggersby",
    "generation": 6,
    "types": [
      "normal",
      "ground"
    ],
    "stats": {
      "hp": 85,
      "atk": 56,
      "def": 77,
      "spa": 50,
      "spd": 77,
      "spe": 78
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "cheek-pouch",
        "isHidden": false
      },
      {
        "name": "huge-power",
        "isHidden": true
      }
    ]
  },
  {
    "id": 661,
    "name": "Fletchling",
    "generation": 6,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 43,
      "spa": 40,
      "spd": 38,
      "spe": 62
    },
    "abilities": [
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "gale-wings",
        "isHidden": true
      }
    ]
  },
  {
    "id": 662,
    "name": "Fletchinder",
    "generation": 6,
    "types": [
      "fire",
      "flying"
    ],
    "stats": {
      "hp": 62,
      "atk": 73,
      "def": 55,
      "spa": 56,
      "spd": 52,
      "spe": 84
    },
    "abilities": [
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "gale-wings",
        "isHidden": true
      }
    ]
  },
  {
    "id": 663,
    "name": "Talonflame",
    "generation": 6,
    "types": [
      "fire",
      "flying"
    ],
    "stats": {
      "hp": 78,
      "atk": 81,
      "def": 71,
      "spa": 74,
      "spd": 69,
      "spe": 126
    },
    "abilities": [
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "gale-wings",
        "isHidden": true
      }
    ]
  },
  {
    "id": 664,
    "name": "Scatterbug",
    "generation": 6,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 38,
      "atk": 35,
      "def": 40,
      "spa": 27,
      "spd": 25,
      "spe": 35
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 665,
    "name": "Spewpa",
    "generation": 6,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 45,
      "atk": 22,
      "def": 60,
      "spa": 27,
      "spd": 30,
      "spe": 29
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 666,
    "name": "Vivillon",
    "generation": 6,
    "types": [
      "bug",
      "flying"
    ],
    "stats": {
      "hp": 80,
      "atk": 52,
      "def": 50,
      "spa": 90,
      "spd": 50,
      "spe": 89
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "friend-guard",
        "isHidden": true
      }
    ]
  },
  {
    "id": 667,
    "name": "Litleo",
    "generation": 6,
    "types": [
      "fire",
      "normal"
    ],
    "stats": {
      "hp": 62,
      "atk": 50,
      "def": 58,
      "spa": 73,
      "spd": 54,
      "spe": 72
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 668,
    "name": "Pyroar",
    "generation": 6,
    "types": [
      "fire",
      "normal"
    ],
    "stats": {
      "hp": 86,
      "atk": 68,
      "def": 72,
      "spa": 109,
      "spd": 66,
      "spe": 106
    },
    "abilities": [
      {
        "name": "rivalry",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 669,
    "name": "Flabebe",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 44,
      "atk": 38,
      "def": 39,
      "spa": 61,
      "spd": 79,
      "spe": 42
    },
    "abilities": [
      {
        "name": "flower-veil",
        "isHidden": false
      },
      {
        "name": "symbiosis",
        "isHidden": true
      }
    ]
  },
  {
    "id": 670,
    "name": "Floette",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 54,
      "atk": 45,
      "def": 47,
      "spa": 75,
      "spd": 98,
      "spe": 52
    },
    "abilities": [
      {
        "name": "flower-veil",
        "isHidden": false
      },
      {
        "name": "symbiosis",
        "isHidden": true
      }
    ]
  },
  {
    "id": 671,
    "name": "Florges",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 78,
      "atk": 65,
      "def": 68,
      "spa": 112,
      "spd": 154,
      "spe": 75
    },
    "abilities": [
      {
        "name": "flower-veil",
        "isHidden": false
      },
      {
        "name": "symbiosis",
        "isHidden": true
      }
    ]
  },
  {
    "id": 672,
    "name": "Skiddo",
    "generation": 6,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 66,
      "atk": 65,
      "def": 48,
      "spa": 62,
      "spd": 57,
      "spe": 52
    },
    "abilities": [
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "grass-pelt",
        "isHidden": true
      }
    ]
  },
  {
    "id": 673,
    "name": "Gogoat",
    "generation": 6,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 123,
      "atk": 100,
      "def": 62,
      "spa": 97,
      "spd": 81,
      "spe": 68
    },
    "abilities": [
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "grass-pelt",
        "isHidden": true
      }
    ]
  },
  {
    "id": 674,
    "name": "Pancham",
    "generation": 6,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 67,
      "atk": 82,
      "def": 62,
      "spa": 46,
      "spd": 48,
      "spe": 43
    },
    "abilities": [
      {
        "name": "iron-fist",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 675,
    "name": "Pangoro",
    "generation": 6,
    "types": [
      "fighting",
      "dark"
    ],
    "stats": {
      "hp": 95,
      "atk": 124,
      "def": 78,
      "spa": 69,
      "spd": 71,
      "spe": 58
    },
    "abilities": [
      {
        "name": "iron-fist",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 676,
    "name": "Furfrou",
    "generation": 6,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 60,
      "spa": 65,
      "spd": 90,
      "spe": 102
    },
    "abilities": [
      {
        "name": "fur-coat",
        "isHidden": false
      }
    ]
  },
  {
    "id": 677,
    "name": "Espurr",
    "generation": 6,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 62,
      "atk": 48,
      "def": 54,
      "spa": 63,
      "spd": 60,
      "spe": 68
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": true
      }
    ]
  },
  {
    "id": 678,
    "name": "Meowstic",
    "generation": 6,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 74,
      "atk": 48,
      "def": 76,
      "spa": 83,
      "spd": 81,
      "spe": 104
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 679,
    "name": "Honedge",
    "generation": 6,
    "types": [
      "steel",
      "ghost"
    ],
    "stats": {
      "hp": 45,
      "atk": 80,
      "def": 100,
      "spa": 35,
      "spd": 37,
      "spe": 28
    },
    "abilities": [
      {
        "name": "no-guard",
        "isHidden": false
      }
    ]
  },
  {
    "id": 680,
    "name": "Doublade",
    "generation": 6,
    "types": [
      "steel",
      "ghost"
    ],
    "stats": {
      "hp": 59,
      "atk": 110,
      "def": 150,
      "spa": 45,
      "spd": 49,
      "spe": 35
    },
    "abilities": [
      {
        "name": "no-guard",
        "isHidden": false
      }
    ]
  },
  {
    "id": 681,
    "name": "Aegislash",
    "generation": 6,
    "types": [
      "steel",
      "ghost"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 140,
      "spa": 50,
      "spd": 140,
      "spe": 60
    },
    "abilities": [
      {
        "name": "stance-change",
        "isHidden": false
      }
    ]
  },
  {
    "id": 682,
    "name": "Spritzee",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 78,
      "atk": 52,
      "def": 60,
      "spa": 63,
      "spd": 65,
      "spe": 23
    },
    "abilities": [
      {
        "name": "healer",
        "isHidden": false
      },
      {
        "name": "aroma-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 683,
    "name": "Aromatisse",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 101,
      "atk": 72,
      "def": 72,
      "spa": 99,
      "spd": 89,
      "spe": 29
    },
    "abilities": [
      {
        "name": "healer",
        "isHidden": false
      },
      {
        "name": "aroma-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 684,
    "name": "Swirlix",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 62,
      "atk": 48,
      "def": 66,
      "spa": 59,
      "spd": 57,
      "spe": 49
    },
    "abilities": [
      {
        "name": "sweet-veil",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": true
      }
    ]
  },
  {
    "id": 685,
    "name": "Slurpuff",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 82,
      "atk": 80,
      "def": 86,
      "spa": 85,
      "spd": 75,
      "spe": 72
    },
    "abilities": [
      {
        "name": "sweet-veil",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": true
      }
    ]
  },
  {
    "id": 686,
    "name": "Inkay",
    "generation": 6,
    "types": [
      "dark",
      "psychic"
    ],
    "stats": {
      "hp": 53,
      "atk": 54,
      "def": 53,
      "spa": 37,
      "spd": 46,
      "spe": 45
    },
    "abilities": [
      {
        "name": "contrary",
        "isHidden": false
      },
      {
        "name": "suction-cups",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 687,
    "name": "Malamar",
    "generation": 6,
    "types": [
      "dark",
      "psychic"
    ],
    "stats": {
      "hp": 86,
      "atk": 92,
      "def": 88,
      "spa": 68,
      "spd": 75,
      "spe": 73
    },
    "abilities": [
      {
        "name": "contrary",
        "isHidden": false
      },
      {
        "name": "suction-cups",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 688,
    "name": "Binacle",
    "generation": 6,
    "types": [
      "rock",
      "water"
    ],
    "stats": {
      "hp": 42,
      "atk": 52,
      "def": 67,
      "spa": 39,
      "spd": 56,
      "spe": 50
    },
    "abilities": [
      {
        "name": "tough-claws",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 689,
    "name": "Barbaracle",
    "generation": 6,
    "types": [
      "rock",
      "water"
    ],
    "stats": {
      "hp": 72,
      "atk": 105,
      "def": 115,
      "spa": 54,
      "spd": 86,
      "spe": 68
    },
    "abilities": [
      {
        "name": "tough-claws",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 690,
    "name": "Skrelp",
    "generation": 6,
    "types": [
      "poison",
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 60,
      "def": 60,
      "spa": 60,
      "spd": 60,
      "spe": 30
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": true
      }
    ]
  },
  {
    "id": 691,
    "name": "Dragalge",
    "generation": 6,
    "types": [
      "poison",
      "dragon"
    ],
    "stats": {
      "hp": 65,
      "atk": 75,
      "def": 90,
      "spa": 97,
      "spd": 123,
      "spe": 44
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": true
      }
    ]
  },
  {
    "id": 692,
    "name": "Clauncher",
    "generation": 6,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 53,
      "def": 62,
      "spa": 58,
      "spd": 63,
      "spe": 44
    },
    "abilities": [
      {
        "name": "mega-launcher",
        "isHidden": false
      }
    ]
  },
  {
    "id": 693,
    "name": "Clawitzer",
    "generation": 6,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 71,
      "atk": 73,
      "def": 88,
      "spa": 120,
      "spd": 89,
      "spe": 59
    },
    "abilities": [
      {
        "name": "mega-launcher",
        "isHidden": false
      }
    ]
  },
  {
    "id": 694,
    "name": "Helioptile",
    "generation": 6,
    "types": [
      "electric",
      "normal"
    ],
    "stats": {
      "hp": 44,
      "atk": 38,
      "def": 33,
      "spa": 61,
      "spd": 43,
      "spe": 70
    },
    "abilities": [
      {
        "name": "dry-skin",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": true
      }
    ]
  },
  {
    "id": 695,
    "name": "Heliolisk",
    "generation": 6,
    "types": [
      "electric",
      "normal"
    ],
    "stats": {
      "hp": 62,
      "atk": 55,
      "def": 52,
      "spa": 109,
      "spd": 94,
      "spe": 109
    },
    "abilities": [
      {
        "name": "dry-skin",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": false
      },
      {
        "name": "solar-power",
        "isHidden": true
      }
    ]
  },
  {
    "id": 696,
    "name": "Tyrunt",
    "generation": 6,
    "types": [
      "rock",
      "dragon"
    ],
    "stats": {
      "hp": 58,
      "atk": 89,
      "def": 77,
      "spa": 45,
      "spd": 45,
      "spe": 48
    },
    "abilities": [
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 697,
    "name": "Tyrantrum",
    "generation": 6,
    "types": [
      "rock",
      "dragon"
    ],
    "stats": {
      "hp": 82,
      "atk": 121,
      "def": 119,
      "spa": 69,
      "spd": 59,
      "spe": 71
    },
    "abilities": [
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "rock-head",
        "isHidden": true
      }
    ]
  },
  {
    "id": 698,
    "name": "Amaura",
    "generation": 6,
    "types": [
      "rock",
      "ice"
    ],
    "stats": {
      "hp": 77,
      "atk": 59,
      "def": 50,
      "spa": 67,
      "spd": 63,
      "spe": 46
    },
    "abilities": [
      {
        "name": "refrigerate",
        "isHidden": false
      },
      {
        "name": "snow-warning",
        "isHidden": true
      }
    ]
  },
  {
    "id": 699,
    "name": "Aurorus",
    "generation": 6,
    "types": [
      "rock",
      "ice"
    ],
    "stats": {
      "hp": 123,
      "atk": 77,
      "def": 72,
      "spa": 99,
      "spd": 92,
      "spe": 58
    },
    "abilities": [
      {
        "name": "refrigerate",
        "isHidden": false
      },
      {
        "name": "snow-warning",
        "isHidden": true
      }
    ]
  },
  {
    "id": 700,
    "name": "Sylveon",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 95,
      "atk": 65,
      "def": 65,
      "spa": 110,
      "spd": 130,
      "spe": 60
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "pixilate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 701,
    "name": "Hawlucha",
    "generation": 6,
    "types": [
      "fighting",
      "flying"
    ],
    "stats": {
      "hp": 78,
      "atk": 92,
      "def": 75,
      "spa": 74,
      "spd": 63,
      "spe": 118
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 702,
    "name": "Dedenne",
    "generation": 6,
    "types": [
      "electric",
      "fairy"
    ],
    "stats": {
      "hp": 67,
      "atk": 58,
      "def": 57,
      "spa": 81,
      "spd": 67,
      "spe": 101
    },
    "abilities": [
      {
        "name": "cheek-pouch",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "plus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 703,
    "name": "Carbink",
    "generation": 6,
    "types": [
      "rock",
      "fairy"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 150,
      "spa": 50,
      "spd": 150,
      "spe": 50
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 704,
    "name": "Goomy",
    "generation": 6,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 35,
      "spa": 55,
      "spd": 75,
      "spe": 40
    },
    "abilities": [
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "gooey",
        "isHidden": true
      }
    ]
  },
  {
    "id": 705,
    "name": "Sliggoo",
    "generation": 6,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 68,
      "atk": 75,
      "def": 53,
      "spa": 83,
      "spd": 113,
      "spe": 60
    },
    "abilities": [
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "gooey",
        "isHidden": true
      }
    ]
  },
  {
    "id": 706,
    "name": "Goodra",
    "generation": 6,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 70,
      "spa": 110,
      "spd": 150,
      "spe": 80
    },
    "abilities": [
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "hydration",
        "isHidden": false
      },
      {
        "name": "gooey",
        "isHidden": true
      }
    ]
  },
  {
    "id": 707,
    "name": "Klefki",
    "generation": 6,
    "types": [
      "steel",
      "fairy"
    ],
    "stats": {
      "hp": 57,
      "atk": 80,
      "def": 91,
      "spa": 80,
      "spd": 87,
      "spe": 75
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "magician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 708,
    "name": "Phantump",
    "generation": 6,
    "types": [
      "ghost",
      "grass"
    ],
    "stats": {
      "hp": 43,
      "atk": 70,
      "def": 48,
      "spa": 50,
      "spd": 60,
      "spe": 38
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 709,
    "name": "Trevenant",
    "generation": 6,
    "types": [
      "ghost",
      "grass"
    ],
    "stats": {
      "hp": 85,
      "atk": 110,
      "def": 76,
      "spa": 65,
      "spd": 82,
      "spe": 56
    },
    "abilities": [
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 710,
    "name": "Pumpkaboo",
    "generation": 6,
    "types": [
      "ghost",
      "grass"
    ],
    "stats": {
      "hp": 49,
      "atk": 66,
      "def": 70,
      "spa": 44,
      "spd": 55,
      "spe": 51
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "insomnia",
        "isHidden": true
      }
    ]
  },
  {
    "id": 711,
    "name": "Gourgeist",
    "generation": 6,
    "types": [
      "ghost",
      "grass"
    ],
    "stats": {
      "hp": 65,
      "atk": 90,
      "def": 122,
      "spa": 58,
      "spd": 75,
      "spe": 84
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "insomnia",
        "isHidden": true
      }
    ]
  },
  {
    "id": 712,
    "name": "Bergmite",
    "generation": 6,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 55,
      "atk": 69,
      "def": 85,
      "spa": 32,
      "spd": 35,
      "spe": 28
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 713,
    "name": "Avalugg",
    "generation": 6,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 95,
      "atk": 117,
      "def": 184,
      "spa": 44,
      "spd": 46,
      "spe": 28
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 714,
    "name": "Noibat",
    "generation": 6,
    "types": [
      "flying",
      "dragon"
    ],
    "stats": {
      "hp": 40,
      "atk": 30,
      "def": 35,
      "spa": 45,
      "spd": 40,
      "spe": 55
    },
    "abilities": [
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 715,
    "name": "Noivern",
    "generation": 6,
    "types": [
      "flying",
      "dragon"
    ],
    "stats": {
      "hp": 85,
      "atk": 70,
      "def": 80,
      "spa": 97,
      "spd": 80,
      "spe": 123
    },
    "abilities": [
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 716,
    "name": "Xerneas",
    "generation": 6,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 126,
      "atk": 131,
      "def": 95,
      "spa": 131,
      "spd": 98,
      "spe": 99
    },
    "abilities": [
      {
        "name": "fairy-aura",
        "isHidden": false
      }
    ]
  },
  {
    "id": 717,
    "name": "Yveltal",
    "generation": 6,
    "types": [
      "dark",
      "flying"
    ],
    "stats": {
      "hp": 126,
      "atk": 131,
      "def": 95,
      "spa": 131,
      "spd": 98,
      "spe": 99
    },
    "abilities": [
      {
        "name": "dark-aura",
        "isHidden": false
      }
    ]
  },
  {
    "id": 718,
    "name": "Zygarde",
    "generation": 6,
    "types": [
      "dragon",
      "ground"
    ],
    "stats": {
      "hp": 108,
      "atk": 100,
      "def": 121,
      "spa": 81,
      "spd": 95,
      "spe": 95
    },
    "abilities": [
      {
        "name": "aura-break",
        "isHidden": false
      }
    ]
  },
  {
    "id": 719,
    "name": "Diancie",
    "generation": 6,
    "types": [
      "rock",
      "fairy"
    ],
    "stats": {
      "hp": 50,
      "atk": 100,
      "def": 150,
      "spa": 100,
      "spd": 150,
      "spe": 50
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      }
    ]
  },
  {
    "id": 720,
    "name": "Hoopa",
    "generation": 6,
    "types": [
      "psychic",
      "ghost"
    ],
    "stats": {
      "hp": 80,
      "atk": 110,
      "def": 60,
      "spa": 150,
      "spd": 130,
      "spe": 70
    },
    "abilities": [
      {
        "name": "magician",
        "isHidden": false
      }
    ]
  },
  {
    "id": 721,
    "name": "Volcanion",
    "generation": 6,
    "types": [
      "fire",
      "water"
    ],
    "stats": {
      "hp": 80,
      "atk": 110,
      "def": 120,
      "spa": 130,
      "spd": 90,
      "spe": 70
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      }
    ]
  },
  {
    "id": 722,
    "name": "Rowlet",
    "generation": 7,
    "types": [
      "grass",
      "flying"
    ],
    "stats": {
      "hp": 68,
      "atk": 55,
      "def": 55,
      "spa": 50,
      "spd": 50,
      "spe": 42
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "long-reach",
        "isHidden": true
      }
    ]
  },
  {
    "id": 723,
    "name": "Dartrix",
    "generation": 7,
    "types": [
      "grass",
      "flying"
    ],
    "stats": {
      "hp": 78,
      "atk": 75,
      "def": 75,
      "spa": 70,
      "spd": 70,
      "spe": 52
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "long-reach",
        "isHidden": true
      }
    ]
  },
  {
    "id": 724,
    "name": "Decidueye",
    "generation": 7,
    "types": [
      "grass",
      "ghost"
    ],
    "stats": {
      "hp": 78,
      "atk": 107,
      "def": 75,
      "spa": 100,
      "spd": 100,
      "spe": 70
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "long-reach",
        "isHidden": true
      }
    ]
  },
  {
    "id": 725,
    "name": "Litten",
    "generation": 7,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 45,
      "atk": 65,
      "def": 40,
      "spa": 60,
      "spd": 40,
      "spe": 70
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 726,
    "name": "Torracat",
    "generation": 7,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 65,
      "atk": 85,
      "def": 50,
      "spa": 80,
      "spd": 50,
      "spe": 90
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 727,
    "name": "Incineroar",
    "generation": 7,
    "types": [
      "fire",
      "dark"
    ],
    "stats": {
      "hp": 95,
      "atk": 115,
      "def": 90,
      "spa": 80,
      "spd": 90,
      "spe": 60
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 728,
    "name": "Popplio",
    "generation": 7,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 54,
      "def": 54,
      "spa": 66,
      "spd": 56,
      "spe": 40
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "liquid-voice",
        "isHidden": true
      }
    ]
  },
  {
    "id": 729,
    "name": "Brionne",
    "generation": 7,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 60,
      "atk": 69,
      "def": 69,
      "spa": 91,
      "spd": 81,
      "spe": 50
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "liquid-voice",
        "isHidden": true
      }
    ]
  },
  {
    "id": 730,
    "name": "Primarina",
    "generation": 7,
    "types": [
      "water",
      "fairy"
    ],
    "stats": {
      "hp": 80,
      "atk": 74,
      "def": 74,
      "spa": 126,
      "spd": 116,
      "spe": 60
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "liquid-voice",
        "isHidden": true
      }
    ]
  },
  {
    "id": 731,
    "name": "Pikipek",
    "generation": 7,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 35,
      "atk": 75,
      "def": 30,
      "spa": 30,
      "spd": 30,
      "spe": 65
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": true
      }
    ]
  },
  {
    "id": 732,
    "name": "Trumbeak",
    "generation": 7,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 55,
      "atk": 85,
      "def": 50,
      "spa": 40,
      "spd": 50,
      "spe": 75
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": true
      }
    ]
  },
  {
    "id": 733,
    "name": "Toucannon",
    "generation": 7,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 75,
      "spa": 75,
      "spd": 75,
      "spe": 60
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "skill-link",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 734,
    "name": "Yungoos",
    "generation": 7,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 48,
      "atk": 70,
      "def": 30,
      "spa": 30,
      "spd": 30,
      "spe": 45
    },
    "abilities": [
      {
        "name": "stakeout",
        "isHidden": false
      },
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": true
      }
    ]
  },
  {
    "id": 735,
    "name": "Gumshoos",
    "generation": 7,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 88,
      "atk": 110,
      "def": 60,
      "spa": 55,
      "spd": 60,
      "spe": 45
    },
    "abilities": [
      {
        "name": "stakeout",
        "isHidden": false
      },
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": true
      }
    ]
  },
  {
    "id": 736,
    "name": "Grubbin",
    "generation": 7,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 47,
      "atk": 62,
      "def": 45,
      "spa": 55,
      "spd": 45,
      "spe": 46
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      }
    ]
  },
  {
    "id": 737,
    "name": "Charjabug",
    "generation": 7,
    "types": [
      "bug",
      "electric"
    ],
    "stats": {
      "hp": 57,
      "atk": 82,
      "def": 95,
      "spa": 55,
      "spd": 75,
      "spe": 36
    },
    "abilities": [
      {
        "name": "battery",
        "isHidden": false
      }
    ]
  },
  {
    "id": 738,
    "name": "Vikavolt",
    "generation": 7,
    "types": [
      "bug",
      "electric"
    ],
    "stats": {
      "hp": 77,
      "atk": 70,
      "def": 90,
      "spa": 145,
      "spd": 75,
      "spe": 43
    },
    "abilities": [
      {
        "name": "levitate",
        "isHidden": false
      }
    ]
  },
  {
    "id": 739,
    "name": "Crabrawler",
    "generation": 7,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 47,
      "atk": 82,
      "def": 57,
      "spa": 42,
      "spd": 47,
      "spe": 63
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": true
      }
    ]
  },
  {
    "id": 740,
    "name": "Crabominable",
    "generation": 7,
    "types": [
      "fighting",
      "ice"
    ],
    "stats": {
      "hp": 97,
      "atk": 132,
      "def": 77,
      "spa": 62,
      "spd": 67,
      "spe": 43
    },
    "abilities": [
      {
        "name": "hyper-cutter",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": false
      },
      {
        "name": "anger-point",
        "isHidden": true
      }
    ]
  },
  {
    "id": 741,
    "name": "Oricorio",
    "generation": 7,
    "types": [
      "fire",
      "flying"
    ],
    "stats": {
      "hp": 75,
      "atk": 70,
      "def": 70,
      "spa": 98,
      "spd": 70,
      "spe": 93
    },
    "abilities": [
      {
        "name": "dancer",
        "isHidden": false
      }
    ]
  },
  {
    "id": 742,
    "name": "Cutiefly",
    "generation": 7,
    "types": [
      "bug",
      "fairy"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 40,
      "spa": 55,
      "spd": 40,
      "spe": 84
    },
    "abilities": [
      {
        "name": "honey-gather",
        "isHidden": false
      },
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "sweet-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 743,
    "name": "Ribombee",
    "generation": 7,
    "types": [
      "bug",
      "fairy"
    ],
    "stats": {
      "hp": 60,
      "atk": 55,
      "def": 60,
      "spa": 95,
      "spd": 70,
      "spe": 124
    },
    "abilities": [
      {
        "name": "honey-gather",
        "isHidden": false
      },
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "sweet-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 744,
    "name": "Rockruff",
    "generation": 7,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 45,
      "atk": 65,
      "def": 40,
      "spa": 30,
      "spd": 40,
      "spe": 60
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "vital-spirit",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": true
      }
    ]
  },
  {
    "id": 745,
    "name": "Lycanroc",
    "generation": 7,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 75,
      "atk": 115,
      "def": 65,
      "spa": 55,
      "spd": 65,
      "spe": 112
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "sand-rush",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": true
      }
    ]
  },
  {
    "id": 746,
    "name": "Wishiwashi",
    "generation": 7,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 45,
      "atk": 20,
      "def": 20,
      "spa": 25,
      "spd": 25,
      "spe": 40
    },
    "abilities": [
      {
        "name": "schooling",
        "isHidden": false
      }
    ]
  },
  {
    "id": 747,
    "name": "Mareanie",
    "generation": 7,
    "types": [
      "poison",
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 53,
      "def": 62,
      "spa": 43,
      "spd": 52,
      "spe": 45
    },
    "abilities": [
      {
        "name": "merciless",
        "isHidden": false
      },
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 748,
    "name": "Toxapex",
    "generation": 7,
    "types": [
      "poison",
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 63,
      "def": 152,
      "spa": 53,
      "spd": 142,
      "spe": 35
    },
    "abilities": [
      {
        "name": "merciless",
        "isHidden": false
      },
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 749,
    "name": "Mudbray",
    "generation": 7,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 70,
      "atk": 100,
      "def": 70,
      "spa": 45,
      "spd": 55,
      "spe": 45
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "stamina",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 750,
    "name": "Mudsdale",
    "generation": 7,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 100,
      "atk": 125,
      "def": 100,
      "spa": 55,
      "spd": 85,
      "spe": 35
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "stamina",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": true
      }
    ]
  },
  {
    "id": 751,
    "name": "Dewpider",
    "generation": 7,
    "types": [
      "water",
      "bug"
    ],
    "stats": {
      "hp": 38,
      "atk": 40,
      "def": 52,
      "spa": 40,
      "spd": 72,
      "spe": 27
    },
    "abilities": [
      {
        "name": "water-bubble",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 752,
    "name": "Araquanid",
    "generation": 7,
    "types": [
      "water",
      "bug"
    ],
    "stats": {
      "hp": 68,
      "atk": 70,
      "def": 92,
      "spa": 50,
      "spd": 132,
      "spe": 42
    },
    "abilities": [
      {
        "name": "water-bubble",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": true
      }
    ]
  },
  {
    "id": 753,
    "name": "Fomantis",
    "generation": 7,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 40,
      "atk": 55,
      "def": 35,
      "spa": 50,
      "spd": 35,
      "spe": 35
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 754,
    "name": "Lurantis",
    "generation": 7,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 70,
      "atk": 105,
      "def": 90,
      "spa": 80,
      "spd": 90,
      "spe": 45
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 755,
    "name": "Morelull",
    "generation": 7,
    "types": [
      "grass",
      "fairy"
    ],
    "stats": {
      "hp": 40,
      "atk": 35,
      "def": 55,
      "spa": 65,
      "spd": 75,
      "spe": 15
    },
    "abilities": [
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 756,
    "name": "Shiinotic",
    "generation": 7,
    "types": [
      "grass",
      "fairy"
    ],
    "stats": {
      "hp": 60,
      "atk": 45,
      "def": 80,
      "spa": 90,
      "spd": 100,
      "spe": 30
    },
    "abilities": [
      {
        "name": "illuminate",
        "isHidden": false
      },
      {
        "name": "effect-spore",
        "isHidden": false
      },
      {
        "name": "rain-dish",
        "isHidden": true
      }
    ]
  },
  {
    "id": 757,
    "name": "Salandit",
    "generation": 7,
    "types": [
      "poison",
      "fire"
    ],
    "stats": {
      "hp": 48,
      "atk": 44,
      "def": 40,
      "spa": 71,
      "spd": 40,
      "spe": 77
    },
    "abilities": [
      {
        "name": "corrosion",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": true
      }
    ]
  },
  {
    "id": 758,
    "name": "Salazzle",
    "generation": 7,
    "types": [
      "poison",
      "fire"
    ],
    "stats": {
      "hp": 68,
      "atk": 64,
      "def": 60,
      "spa": 111,
      "spd": 60,
      "spe": 117
    },
    "abilities": [
      {
        "name": "corrosion",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": true
      }
    ]
  },
  {
    "id": 759,
    "name": "Stufful",
    "generation": 7,
    "types": [
      "normal",
      "fighting"
    ],
    "stats": {
      "hp": 70,
      "atk": 75,
      "def": 50,
      "spa": 45,
      "spd": 50,
      "spe": 50
    },
    "abilities": [
      {
        "name": "fluffy",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "cute-charm",
        "isHidden": true
      }
    ]
  },
  {
    "id": 760,
    "name": "Bewear",
    "generation": 7,
    "types": [
      "normal",
      "fighting"
    ],
    "stats": {
      "hp": 120,
      "atk": 125,
      "def": 80,
      "spa": 55,
      "spd": 60,
      "spe": 60
    },
    "abilities": [
      {
        "name": "fluffy",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 761,
    "name": "Bounsweet",
    "generation": 7,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 42,
      "atk": 30,
      "def": 38,
      "spa": 30,
      "spd": 38,
      "spe": 32
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "sweet-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 762,
    "name": "Steenee",
    "generation": 7,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 52,
      "atk": 40,
      "def": 48,
      "spa": 40,
      "spd": 48,
      "spe": 62
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "sweet-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 763,
    "name": "Tsareena",
    "generation": 7,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 72,
      "atk": 120,
      "def": 98,
      "spa": 50,
      "spd": 98,
      "spe": 72
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      },
      {
        "name": "queenly-majesty",
        "isHidden": false
      },
      {
        "name": "sweet-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 764,
    "name": "Comfey",
    "generation": 7,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 51,
      "atk": 52,
      "def": 90,
      "spa": 82,
      "spd": 110,
      "spe": 100
    },
    "abilities": [
      {
        "name": "flower-veil",
        "isHidden": false
      },
      {
        "name": "triage",
        "isHidden": false
      },
      {
        "name": "natural-cure",
        "isHidden": true
      }
    ]
  },
  {
    "id": 765,
    "name": "Oranguru",
    "generation": 7,
    "types": [
      "normal",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 60,
      "def": 80,
      "spa": 90,
      "spd": 110,
      "spe": 60
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": false
      },
      {
        "name": "symbiosis",
        "isHidden": true
      }
    ]
  },
  {
    "id": 766,
    "name": "Passimian",
    "generation": 7,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 100,
      "atk": 120,
      "def": 90,
      "spa": 40,
      "spd": 60,
      "spe": 80
    },
    "abilities": [
      {
        "name": "receiver",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 767,
    "name": "Wimpod",
    "generation": 7,
    "types": [
      "bug",
      "water"
    ],
    "stats": {
      "hp": 25,
      "atk": 35,
      "def": 40,
      "spa": 20,
      "spd": 30,
      "spe": 80
    },
    "abilities": [
      {
        "name": "wimp-out",
        "isHidden": false
      }
    ]
  },
  {
    "id": 768,
    "name": "Golisopod",
    "generation": 7,
    "types": [
      "bug",
      "water"
    ],
    "stats": {
      "hp": 75,
      "atk": 125,
      "def": 140,
      "spa": 60,
      "spd": 90,
      "spe": 40
    },
    "abilities": [
      {
        "name": "emergency-exit",
        "isHidden": false
      }
    ]
  },
  {
    "id": 769,
    "name": "Sandygast",
    "generation": 7,
    "types": [
      "ghost",
      "ground"
    ],
    "stats": {
      "hp": 55,
      "atk": 55,
      "def": 80,
      "spa": 70,
      "spd": 45,
      "spe": 15
    },
    "abilities": [
      {
        "name": "water-compaction",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 770,
    "name": "Palossand",
    "generation": 7,
    "types": [
      "ghost",
      "ground"
    ],
    "stats": {
      "hp": 85,
      "atk": 75,
      "def": 110,
      "spa": 100,
      "spd": 75,
      "spe": 35
    },
    "abilities": [
      {
        "name": "water-compaction",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 771,
    "name": "Pyukumuku",
    "generation": 7,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 60,
      "def": 130,
      "spa": 30,
      "spd": 130,
      "spe": 5
    },
    "abilities": [
      {
        "name": "innards-out",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 772,
    "name": "Type: Null",
    "generation": 7,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 95,
      "atk": 95,
      "def": 95,
      "spa": 95,
      "spd": 95,
      "spe": 59
    },
    "abilities": [
      {
        "name": "battle-armor",
        "isHidden": false
      }
    ]
  },
  {
    "id": 773,
    "name": "Silvally",
    "generation": 7,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 95,
      "atk": 95,
      "def": 95,
      "spa": 95,
      "spd": 95,
      "spe": 95
    },
    "abilities": [
      {
        "name": "rks-system",
        "isHidden": false
      }
    ]
  },
  {
    "id": 774,
    "name": "Minior",
    "generation": 7,
    "types": [
      "rock",
      "flying"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 100,
      "spa": 60,
      "spd": 100,
      "spe": 60
    },
    "abilities": [
      {
        "name": "shields-down",
        "isHidden": false
      }
    ]
  },
  {
    "id": 775,
    "name": "Komala",
    "generation": 7,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 65,
      "atk": 115,
      "def": 65,
      "spa": 75,
      "spd": 95,
      "spe": 65
    },
    "abilities": [
      {
        "name": "comatose",
        "isHidden": false
      }
    ]
  },
  {
    "id": 776,
    "name": "Turtonator",
    "generation": 7,
    "types": [
      "fire",
      "dragon"
    ],
    "stats": {
      "hp": 60,
      "atk": 78,
      "def": 135,
      "spa": 91,
      "spd": 85,
      "spe": 36
    },
    "abilities": [
      {
        "name": "shell-armor",
        "isHidden": false
      }
    ]
  },
  {
    "id": 777,
    "name": "Togedemaru",
    "generation": 7,
    "types": [
      "electric",
      "steel"
    ],
    "stats": {
      "hp": 65,
      "atk": 98,
      "def": 63,
      "spa": 40,
      "spd": 73,
      "spe": 96
    },
    "abilities": [
      {
        "name": "iron-barbs",
        "isHidden": false
      },
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 778,
    "name": "Mimikyu",
    "generation": 7,
    "types": [
      "ghost",
      "fairy"
    ],
    "stats": {
      "hp": 55,
      "atk": 90,
      "def": 80,
      "spa": 50,
      "spd": 105,
      "spe": 96
    },
    "abilities": [
      {
        "name": "disguise",
        "isHidden": false
      }
    ]
  },
  {
    "id": 779,
    "name": "Bruxish",
    "generation": 7,
    "types": [
      "water",
      "psychic"
    ],
    "stats": {
      "hp": 68,
      "atk": 105,
      "def": 70,
      "spa": 70,
      "spd": 70,
      "spe": 92
    },
    "abilities": [
      {
        "name": "dazzling",
        "isHidden": false
      },
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "wonder-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 780,
    "name": "Drampa",
    "generation": 7,
    "types": [
      "normal",
      "dragon"
    ],
    "stats": {
      "hp": 78,
      "atk": 60,
      "def": 85,
      "spa": 135,
      "spd": 91,
      "spe": 36
    },
    "abilities": [
      {
        "name": "berserk",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": false
      },
      {
        "name": "cloud-nine",
        "isHidden": true
      }
    ]
  },
  {
    "id": 781,
    "name": "Dhelmise",
    "generation": 7,
    "types": [
      "ghost",
      "grass"
    ],
    "stats": {
      "hp": 70,
      "atk": 131,
      "def": 100,
      "spa": 86,
      "spd": 90,
      "spe": 40
    },
    "abilities": [
      {
        "name": "steelworker",
        "isHidden": false
      }
    ]
  },
  {
    "id": 782,
    "name": "Jangmo-o",
    "generation": 7,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 45,
      "atk": 55,
      "def": 65,
      "spa": 45,
      "spd": 45,
      "spe": 45
    },
    "abilities": [
      {
        "name": "bulletproof",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 783,
    "name": "Hakamo-o",
    "generation": 7,
    "types": [
      "dragon",
      "fighting"
    ],
    "stats": {
      "hp": 55,
      "atk": 75,
      "def": 90,
      "spa": 65,
      "spd": 70,
      "spe": 65
    },
    "abilities": [
      {
        "name": "bulletproof",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 784,
    "name": "Kommo-o",
    "generation": 7,
    "types": [
      "dragon",
      "fighting"
    ],
    "stats": {
      "hp": 75,
      "atk": 110,
      "def": 125,
      "spa": 100,
      "spd": 105,
      "spe": 85
    },
    "abilities": [
      {
        "name": "bulletproof",
        "isHidden": false
      },
      {
        "name": "soundproof",
        "isHidden": false
      },
      {
        "name": "overcoat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 785,
    "name": "Tapu Koko",
    "generation": 7,
    "types": [
      "electric",
      "fairy"
    ],
    "stats": {
      "hp": 70,
      "atk": 115,
      "def": 85,
      "spa": 95,
      "spd": 75,
      "spe": 130
    },
    "abilities": [
      {
        "name": "electric-surge",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 786,
    "name": "Tapu Lele",
    "generation": 7,
    "types": [
      "psychic",
      "fairy"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 75,
      "spa": 130,
      "spd": 115,
      "spe": 95
    },
    "abilities": [
      {
        "name": "psychic-surge",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 787,
    "name": "Tapu Bulu",
    "generation": 7,
    "types": [
      "grass",
      "fairy"
    ],
    "stats": {
      "hp": 70,
      "atk": 130,
      "def": 115,
      "spa": 85,
      "spd": 95,
      "spe": 75
    },
    "abilities": [
      {
        "name": "grassy-surge",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 788,
    "name": "Tapu Fini",
    "generation": 7,
    "types": [
      "water",
      "fairy"
    ],
    "stats": {
      "hp": 70,
      "atk": 75,
      "def": 115,
      "spa": 95,
      "spd": 130,
      "spe": 85
    },
    "abilities": [
      {
        "name": "misty-surge",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 789,
    "name": "Cosmog",
    "generation": 7,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 43,
      "atk": 29,
      "def": 31,
      "spa": 29,
      "spd": 31,
      "spe": 37
    },
    "abilities": [
      {
        "name": "unaware",
        "isHidden": false
      }
    ]
  },
  {
    "id": 790,
    "name": "Cosmoem",
    "generation": 7,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 43,
      "atk": 29,
      "def": 131,
      "spa": 29,
      "spd": 131,
      "spe": 37
    },
    "abilities": [
      {
        "name": "sturdy",
        "isHidden": false
      }
    ]
  },
  {
    "id": 791,
    "name": "Solgaleo",
    "generation": 7,
    "types": [
      "psychic",
      "steel"
    ],
    "stats": {
      "hp": 137,
      "atk": 137,
      "def": 107,
      "spa": 113,
      "spd": 89,
      "spe": 97
    },
    "abilities": [
      {
        "name": "full-metal-body",
        "isHidden": false
      }
    ]
  },
  {
    "id": 792,
    "name": "Lunala",
    "generation": 7,
    "types": [
      "psychic",
      "ghost"
    ],
    "stats": {
      "hp": 137,
      "atk": 113,
      "def": 89,
      "spa": 137,
      "spd": 107,
      "spe": 97
    },
    "abilities": [
      {
        "name": "shadow-shield",
        "isHidden": false
      }
    ]
  },
  {
    "id": 793,
    "name": "Nihilego",
    "generation": 7,
    "types": [
      "rock",
      "poison"
    ],
    "stats": {
      "hp": 109,
      "atk": 53,
      "def": 47,
      "spa": 127,
      "spd": 131,
      "spe": 103
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 794,
    "name": "Buzzwole",
    "generation": 7,
    "types": [
      "bug",
      "fighting"
    ],
    "stats": {
      "hp": 107,
      "atk": 139,
      "def": 139,
      "spa": 53,
      "spd": 53,
      "spe": 79
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 795,
    "name": "Pheromosa",
    "generation": 7,
    "types": [
      "bug",
      "fighting"
    ],
    "stats": {
      "hp": 71,
      "atk": 137,
      "def": 37,
      "spa": 137,
      "spd": 37,
      "spe": 151
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 796,
    "name": "Xurkitree",
    "generation": 7,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 83,
      "atk": 89,
      "def": 71,
      "spa": 173,
      "spd": 71,
      "spe": 83
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 797,
    "name": "Celesteela",
    "generation": 7,
    "types": [
      "steel",
      "flying"
    ],
    "stats": {
      "hp": 97,
      "atk": 101,
      "def": 103,
      "spa": 107,
      "spd": 101,
      "spe": 61
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 798,
    "name": "Kartana",
    "generation": 7,
    "types": [
      "grass",
      "steel"
    ],
    "stats": {
      "hp": 59,
      "atk": 181,
      "def": 131,
      "spa": 59,
      "spd": 31,
      "spe": 109
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 799,
    "name": "Guzzlord",
    "generation": 7,
    "types": [
      "dark",
      "dragon"
    ],
    "stats": {
      "hp": 223,
      "atk": 101,
      "def": 53,
      "spa": 97,
      "spd": 53,
      "spe": 43
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 800,
    "name": "Necrozma",
    "generation": 7,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 97,
      "atk": 107,
      "def": 101,
      "spa": 127,
      "spd": 89,
      "spe": 79
    },
    "abilities": [
      {
        "name": "prism-armor",
        "isHidden": false
      }
    ]
  },
  {
    "id": 801,
    "name": "Magearna",
    "generation": 7,
    "types": [
      "steel",
      "fairy"
    ],
    "stats": {
      "hp": 80,
      "atk": 95,
      "def": 115,
      "spa": 130,
      "spd": 115,
      "spe": 65
    },
    "abilities": [
      {
        "name": "soul-heart",
        "isHidden": false
      }
    ]
  },
  {
    "id": 802,
    "name": "Marshadow",
    "generation": 7,
    "types": [
      "fighting",
      "ghost"
    ],
    "stats": {
      "hp": 90,
      "atk": 125,
      "def": 80,
      "spa": 90,
      "spd": 90,
      "spe": 125
    },
    "abilities": [
      {
        "name": "technician",
        "isHidden": false
      }
    ]
  },
  {
    "id": 803,
    "name": "Poipole",
    "generation": 7,
    "types": [
      "poison"
    ],
    "stats": {
      "hp": 67,
      "atk": 73,
      "def": 67,
      "spa": 73,
      "spd": 67,
      "spe": 73
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 804,
    "name": "Naganadel",
    "generation": 7,
    "types": [
      "poison",
      "dragon"
    ],
    "stats": {
      "hp": 73,
      "atk": 73,
      "def": 73,
      "spa": 127,
      "spd": 73,
      "spe": 121
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 805,
    "name": "Stakataka",
    "generation": 7,
    "types": [
      "rock",
      "steel"
    ],
    "stats": {
      "hp": 61,
      "atk": 131,
      "def": 211,
      "spa": 53,
      "spd": 101,
      "spe": 13
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 806,
    "name": "Blacephalon",
    "generation": 7,
    "types": [
      "fire",
      "ghost"
    ],
    "stats": {
      "hp": 53,
      "atk": 127,
      "def": 53,
      "spa": 151,
      "spd": 79,
      "spe": 107
    },
    "abilities": [
      {
        "name": "beast-boost",
        "isHidden": false
      }
    ]
  },
  {
    "id": 807,
    "name": "Zeraora",
    "generation": 7,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 88,
      "atk": 112,
      "def": 75,
      "spa": 102,
      "spd": 80,
      "spe": 143
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      }
    ]
  },
  {
    "id": 808,
    "name": "Meltan",
    "generation": 7,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 46,
      "atk": 65,
      "def": 65,
      "spa": 55,
      "spd": 35,
      "spe": 34
    },
    "abilities": [
      {
        "name": "magnet-pull",
        "isHidden": false
      }
    ]
  },
  {
    "id": 809,
    "name": "Melmetal",
    "generation": 7,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 135,
      "atk": 143,
      "def": 143,
      "spa": 80,
      "spd": 65,
      "spe": 34
    },
    "abilities": [
      {
        "name": "iron-fist",
        "isHidden": false
      }
    ]
  },
  {
    "id": 810,
    "name": "Grookey",
    "generation": 8,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 50,
      "spa": 40,
      "spd": 40,
      "spe": 65
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "grassy-surge",
        "isHidden": true
      }
    ]
  },
  {
    "id": 811,
    "name": "Thwackey",
    "generation": 8,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 70,
      "spa": 55,
      "spd": 60,
      "spe": 80
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "grassy-surge",
        "isHidden": true
      }
    ]
  },
  {
    "id": 812,
    "name": "Rillaboom",
    "generation": 8,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 100,
      "atk": 125,
      "def": 90,
      "spa": 60,
      "spd": 70,
      "spe": 85
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "grassy-surge",
        "isHidden": true
      }
    ]
  },
  {
    "id": 813,
    "name": "Scorbunny",
    "generation": 8,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 50,
      "atk": 71,
      "def": 40,
      "spa": 40,
      "spd": 40,
      "spe": 69
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "libero",
        "isHidden": true
      }
    ]
  },
  {
    "id": 814,
    "name": "Raboot",
    "generation": 8,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 65,
      "atk": 86,
      "def": 60,
      "spa": 55,
      "spd": 60,
      "spe": 94
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "libero",
        "isHidden": true
      }
    ]
  },
  {
    "id": 815,
    "name": "Cinderace",
    "generation": 8,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 80,
      "atk": 116,
      "def": 75,
      "spa": 65,
      "spd": 75,
      "spe": 119
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "libero",
        "isHidden": true
      }
    ]
  },
  {
    "id": 816,
    "name": "Sobble",
    "generation": 8,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 40,
      "def": 40,
      "spa": 70,
      "spd": 40,
      "spe": 70
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 817,
    "name": "Drizzile",
    "generation": 8,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 55,
      "spa": 95,
      "spd": 55,
      "spe": 90
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 818,
    "name": "Inteleon",
    "generation": 8,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 65,
      "spa": 125,
      "spd": 65,
      "spe": 120
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "sniper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 819,
    "name": "Skwovet",
    "generation": 8,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 70,
      "atk": 55,
      "def": 55,
      "spa": 35,
      "spd": 35,
      "spe": 25
    },
    "abilities": [
      {
        "name": "cheek-pouch",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 820,
    "name": "Greedent",
    "generation": 8,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 120,
      "atk": 95,
      "def": 95,
      "spa": 55,
      "spd": 75,
      "spe": 20
    },
    "abilities": [
      {
        "name": "cheek-pouch",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": true
      }
    ]
  },
  {
    "id": 821,
    "name": "Rookidee",
    "generation": 8,
    "types": [
      "flying"
    ],
    "stats": {
      "hp": 38,
      "atk": 47,
      "def": 35,
      "spa": 33,
      "spd": 35,
      "spe": 57
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": true
      }
    ]
  },
  {
    "id": 822,
    "name": "Corvisquire",
    "generation": 8,
    "types": [
      "flying"
    ],
    "stats": {
      "hp": 68,
      "atk": 67,
      "def": 55,
      "spa": 43,
      "spd": 55,
      "spe": 77
    },
    "abilities": [
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": false
      },
      {
        "name": "big-pecks",
        "isHidden": true
      }
    ]
  },
  {
    "id": 823,
    "name": "Corviknight",
    "generation": 8,
    "types": [
      "flying",
      "steel"
    ],
    "stats": {
      "hp": 98,
      "atk": 87,
      "def": 105,
      "spa": 53,
      "spd": 85,
      "spe": 67
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": false
      },
      {
        "name": "mirror-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 824,
    "name": "Blipbug",
    "generation": 8,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 25,
      "atk": 20,
      "def": 20,
      "spa": 25,
      "spd": 45,
      "spe": 45
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 825,
    "name": "Dottler",
    "generation": 8,
    "types": [
      "bug",
      "psychic"
    ],
    "stats": {
      "hp": 50,
      "atk": 35,
      "def": 80,
      "spa": 50,
      "spd": 90,
      "spe": 30
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 826,
    "name": "Orbeetle",
    "generation": 8,
    "types": [
      "bug",
      "psychic"
    ],
    "stats": {
      "hp": 60,
      "atk": 45,
      "def": 110,
      "spa": 80,
      "spd": 120,
      "spe": 90
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 827,
    "name": "Nickit",
    "generation": 8,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 40,
      "atk": 28,
      "def": 28,
      "spa": 47,
      "spd": 52,
      "spe": 50
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "stakeout",
        "isHidden": true
      }
    ]
  },
  {
    "id": 828,
    "name": "Thievul",
    "generation": 8,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 58,
      "def": 58,
      "spa": 87,
      "spd": 92,
      "spe": 90
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "stakeout",
        "isHidden": true
      }
    ]
  },
  {
    "id": 829,
    "name": "Gossifleur",
    "generation": 8,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 60,
      "spa": 40,
      "spd": 60,
      "spe": 10
    },
    "abilities": [
      {
        "name": "cotton-down",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": false
      },
      {
        "name": "effect-spore",
        "isHidden": true
      }
    ]
  },
  {
    "id": 830,
    "name": "Eldegoss",
    "generation": 8,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 60,
      "atk": 50,
      "def": 90,
      "spa": 80,
      "spd": 120,
      "spe": 60
    },
    "abilities": [
      {
        "name": "cotton-down",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": false
      },
      {
        "name": "effect-spore",
        "isHidden": true
      }
    ]
  },
  {
    "id": 831,
    "name": "Wooloo",
    "generation": 8,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 42,
      "atk": 40,
      "def": 55,
      "spa": 40,
      "spd": 45,
      "spe": 48
    },
    "abilities": [
      {
        "name": "fluffy",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "bulletproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 832,
    "name": "Dubwool",
    "generation": 8,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 72,
      "atk": 80,
      "def": 100,
      "spa": 60,
      "spd": 90,
      "spe": 88
    },
    "abilities": [
      {
        "name": "fluffy",
        "isHidden": false
      },
      {
        "name": "steadfast",
        "isHidden": false
      },
      {
        "name": "bulletproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 833,
    "name": "Chewtle",
    "generation": 8,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 50,
      "atk": 64,
      "def": 50,
      "spa": 38,
      "spd": 38,
      "spe": 44
    },
    "abilities": [
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 834,
    "name": "Drednaw",
    "generation": 8,
    "types": [
      "water",
      "rock"
    ],
    "stats": {
      "hp": 90,
      "atk": 115,
      "def": 90,
      "spa": 48,
      "spd": 68,
      "spe": 74
    },
    "abilities": [
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": true
      }
    ]
  },
  {
    "id": 835,
    "name": "Yamper",
    "generation": 8,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 59,
      "atk": 45,
      "def": 50,
      "spa": 40,
      "spd": 50,
      "spe": 26
    },
    "abilities": [
      {
        "name": "ball-fetch",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 836,
    "name": "Boltund",
    "generation": 8,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 69,
      "atk": 90,
      "def": 60,
      "spa": 90,
      "spd": 60,
      "spe": 121
    },
    "abilities": [
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": true
      }
    ]
  },
  {
    "id": 837,
    "name": "Rolycoly",
    "generation": 8,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 30,
      "atk": 40,
      "def": 50,
      "spa": 40,
      "spd": 50,
      "spe": 30
    },
    "abilities": [
      {
        "name": "steam-engine",
        "isHidden": false
      },
      {
        "name": "heatproof",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": true
      }
    ]
  },
  {
    "id": 838,
    "name": "Carkol",
    "generation": 8,
    "types": [
      "rock",
      "fire"
    ],
    "stats": {
      "hp": 80,
      "atk": 60,
      "def": 90,
      "spa": 60,
      "spd": 70,
      "spe": 50
    },
    "abilities": [
      {
        "name": "steam-engine",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": true
      }
    ]
  },
  {
    "id": 839,
    "name": "Coalossal",
    "generation": 8,
    "types": [
      "rock",
      "fire"
    ],
    "stats": {
      "hp": 110,
      "atk": 80,
      "def": 120,
      "spa": 80,
      "spd": 90,
      "spe": 30
    },
    "abilities": [
      {
        "name": "steam-engine",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": false
      },
      {
        "name": "flash-fire",
        "isHidden": true
      }
    ]
  },
  {
    "id": 840,
    "name": "Applin",
    "generation": 8,
    "types": [
      "grass",
      "dragon"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 80,
      "spa": 40,
      "spd": 40,
      "spe": 20
    },
    "abilities": [
      {
        "name": "ripen",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "bulletproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 841,
    "name": "Flapple",
    "generation": 8,
    "types": [
      "grass",
      "dragon"
    ],
    "stats": {
      "hp": 70,
      "atk": 110,
      "def": 80,
      "spa": 95,
      "spd": 60,
      "spe": 70
    },
    "abilities": [
      {
        "name": "ripen",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": true
      }
    ]
  },
  {
    "id": 842,
    "name": "Appletun",
    "generation": 8,
    "types": [
      "grass",
      "dragon"
    ],
    "stats": {
      "hp": 110,
      "atk": 85,
      "def": 80,
      "spa": 100,
      "spd": 80,
      "spe": 30
    },
    "abilities": [
      {
        "name": "ripen",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 843,
    "name": "Silicobra",
    "generation": 8,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 52,
      "atk": 57,
      "def": 75,
      "spa": 35,
      "spd": 50,
      "spe": 46
    },
    "abilities": [
      {
        "name": "sand-spit",
        "isHidden": false
      },
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 844,
    "name": "Sandaconda",
    "generation": 8,
    "types": [
      "ground"
    ],
    "stats": {
      "hp": 72,
      "atk": 107,
      "def": 125,
      "spa": 65,
      "spd": 70,
      "spe": 71
    },
    "abilities": [
      {
        "name": "sand-spit",
        "isHidden": false
      },
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 845,
    "name": "Cramorant",
    "generation": 8,
    "types": [
      "flying",
      "water"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 55,
      "spa": 85,
      "spd": 95,
      "spe": 85
    },
    "abilities": [
      {
        "name": "gulp-missile",
        "isHidden": false
      }
    ]
  },
  {
    "id": 846,
    "name": "Arrokuda",
    "generation": 8,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 41,
      "atk": 63,
      "def": 40,
      "spa": 40,
      "spd": 30,
      "spe": 66
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "propeller-tail",
        "isHidden": true
      }
    ]
  },
  {
    "id": 847,
    "name": "Barraskewda",
    "generation": 8,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 61,
      "atk": 123,
      "def": 60,
      "spa": 60,
      "spd": 50,
      "spe": 136
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "propeller-tail",
        "isHidden": true
      }
    ]
  },
  {
    "id": 848,
    "name": "Toxel",
    "generation": 8,
    "types": [
      "electric",
      "poison"
    ],
    "stats": {
      "hp": 40,
      "atk": 38,
      "def": 35,
      "spa": 54,
      "spd": 35,
      "spe": 40
    },
    "abilities": [
      {
        "name": "rattled",
        "isHidden": false
      },
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": true
      }
    ]
  },
  {
    "id": 849,
    "name": "Toxtricity",
    "generation": 8,
    "types": [
      "electric",
      "poison"
    ],
    "stats": {
      "hp": 75,
      "atk": 98,
      "def": 70,
      "spa": 114,
      "spd": 70,
      "spe": 75
    },
    "abilities": [
      {
        "name": "punk-rock",
        "isHidden": false
      },
      {
        "name": "plus",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 850,
    "name": "Sizzlipede",
    "generation": 8,
    "types": [
      "fire",
      "bug"
    ],
    "stats": {
      "hp": 50,
      "atk": 65,
      "def": 45,
      "spa": 50,
      "spd": 50,
      "spe": 45
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "white-smoke",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 851,
    "name": "Centiskorch",
    "generation": 8,
    "types": [
      "fire",
      "bug"
    ],
    "stats": {
      "hp": 100,
      "atk": 115,
      "def": 65,
      "spa": 90,
      "spd": 90,
      "spe": 65
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "white-smoke",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 852,
    "name": "Clobbopus",
    "generation": 8,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 50,
      "atk": 68,
      "def": 60,
      "spa": 50,
      "spd": 50,
      "spe": 32
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 853,
    "name": "Grapploct",
    "generation": 8,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 80,
      "atk": 118,
      "def": 90,
      "spa": 70,
      "spd": 80,
      "spe": 42
    },
    "abilities": [
      {
        "name": "limber",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 854,
    "name": "Sinistea",
    "generation": 8,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 45,
      "spa": 74,
      "spd": 54,
      "spe": 50
    },
    "abilities": [
      {
        "name": "weak-armor",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 855,
    "name": "Polteageist",
    "generation": 8,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 60,
      "atk": 65,
      "def": 65,
      "spa": 134,
      "spd": 114,
      "spe": 70
    },
    "abilities": [
      {
        "name": "weak-armor",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 856,
    "name": "Hatenna",
    "generation": 8,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 42,
      "atk": 30,
      "def": 45,
      "spa": 56,
      "spd": 53,
      "spe": 39
    },
    "abilities": [
      {
        "name": "healer",
        "isHidden": false
      },
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "magic-bounce",
        "isHidden": true
      }
    ]
  },
  {
    "id": 857,
    "name": "Hattrem",
    "generation": 8,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 57,
      "atk": 40,
      "def": 65,
      "spa": 86,
      "spd": 73,
      "spe": 49
    },
    "abilities": [
      {
        "name": "healer",
        "isHidden": false
      },
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "magic-bounce",
        "isHidden": true
      }
    ]
  },
  {
    "id": 858,
    "name": "Hatterene",
    "generation": 8,
    "types": [
      "psychic",
      "fairy"
    ],
    "stats": {
      "hp": 57,
      "atk": 90,
      "def": 95,
      "spa": 136,
      "spd": 103,
      "spe": 29
    },
    "abilities": [
      {
        "name": "healer",
        "isHidden": false
      },
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "magic-bounce",
        "isHidden": true
      }
    ]
  },
  {
    "id": 859,
    "name": "Impidimp",
    "generation": 8,
    "types": [
      "dark",
      "fairy"
    ],
    "stats": {
      "hp": 45,
      "atk": 45,
      "def": 30,
      "spa": 55,
      "spd": 40,
      "spe": 50
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 860,
    "name": "Morgrem",
    "generation": 8,
    "types": [
      "dark",
      "fairy"
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 45,
      "spa": 75,
      "spd": 55,
      "spe": 70
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 861,
    "name": "Grimmsnarl",
    "generation": 8,
    "types": [
      "dark",
      "fairy"
    ],
    "stats": {
      "hp": 95,
      "atk": 120,
      "def": 65,
      "spa": 95,
      "spd": 75,
      "spe": 60
    },
    "abilities": [
      {
        "name": "prankster",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 862,
    "name": "Obstagoon",
    "generation": 8,
    "types": [
      "dark",
      "normal"
    ],
    "stats": {
      "hp": 93,
      "atk": 90,
      "def": 101,
      "spa": 60,
      "spd": 81,
      "spe": 95
    },
    "abilities": [
      {
        "name": "reckless",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 863,
    "name": "Perrserker",
    "generation": 8,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 70,
      "atk": 110,
      "def": 100,
      "spa": 50,
      "spd": 60,
      "spe": 50
    },
    "abilities": [
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "tough-claws",
        "isHidden": false
      },
      {
        "name": "steely-spirit",
        "isHidden": true
      }
    ]
  },
  {
    "id": 864,
    "name": "Cursola",
    "generation": 8,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 60,
      "atk": 95,
      "def": 50,
      "spa": 145,
      "spd": 130,
      "spe": 30
    },
    "abilities": [
      {
        "name": "weak-armor",
        "isHidden": false
      },
      {
        "name": "perish-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 865,
    "name": "Sirfetch'd",
    "generation": 8,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 62,
      "atk": 135,
      "def": 95,
      "spa": 68,
      "spd": 82,
      "spe": 65
    },
    "abilities": [
      {
        "name": "steadfast",
        "isHidden": false
      },
      {
        "name": "scrappy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 866,
    "name": "Mr. Rime",
    "generation": 8,
    "types": [
      "ice",
      "psychic"
    ],
    "stats": {
      "hp": 80,
      "atk": 85,
      "def": 75,
      "spa": 110,
      "spd": 100,
      "spe": 70
    },
    "abilities": [
      {
        "name": "tangled-feet",
        "isHidden": false
      },
      {
        "name": "screen-cleaner",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 867,
    "name": "Runerigus",
    "generation": 8,
    "types": [
      "ground",
      "ghost"
    ],
    "stats": {
      "hp": 58,
      "atk": 95,
      "def": 145,
      "spa": 50,
      "spd": 105,
      "spe": 30
    },
    "abilities": [
      {
        "name": "wandering-spirit",
        "isHidden": false
      }
    ]
  },
  {
    "id": 868,
    "name": "Milcery",
    "generation": 8,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 45,
      "atk": 40,
      "def": 40,
      "spa": 50,
      "spd": 61,
      "spe": 34
    },
    "abilities": [
      {
        "name": "sweet-veil",
        "isHidden": false
      },
      {
        "name": "aroma-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 869,
    "name": "Alcremie",
    "generation": 8,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 65,
      "atk": 60,
      "def": 75,
      "spa": 110,
      "spd": 121,
      "spe": 64
    },
    "abilities": [
      {
        "name": "sweet-veil",
        "isHidden": false
      },
      {
        "name": "aroma-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 870,
    "name": "Falinks",
    "generation": 8,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 65,
      "atk": 100,
      "def": 100,
      "spa": 70,
      "spd": 60,
      "spe": 75
    },
    "abilities": [
      {
        "name": "battle-armor",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 871,
    "name": "Pincurchin",
    "generation": 8,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 48,
      "atk": 101,
      "def": 95,
      "spa": 91,
      "spd": 85,
      "spe": 15
    },
    "abilities": [
      {
        "name": "lightning-rod",
        "isHidden": false
      },
      {
        "name": "electric-surge",
        "isHidden": true
      }
    ]
  },
  {
    "id": 872,
    "name": "Snom",
    "generation": 8,
    "types": [
      "ice",
      "bug"
    ],
    "stats": {
      "hp": 30,
      "atk": 25,
      "def": 35,
      "spa": 45,
      "spd": 30,
      "spe": 20
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "ice-scales",
        "isHidden": true
      }
    ]
  },
  {
    "id": 873,
    "name": "Frosmoth",
    "generation": 8,
    "types": [
      "ice",
      "bug"
    ],
    "stats": {
      "hp": 70,
      "atk": 65,
      "def": 60,
      "spa": 125,
      "spd": 90,
      "spe": 65
    },
    "abilities": [
      {
        "name": "shield-dust",
        "isHidden": false
      },
      {
        "name": "ice-scales",
        "isHidden": true
      }
    ]
  },
  {
    "id": 874,
    "name": "Stonjourner",
    "generation": 8,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 100,
      "atk": 125,
      "def": 135,
      "spa": 20,
      "spd": 20,
      "spe": 70
    },
    "abilities": [
      {
        "name": "power-spot",
        "isHidden": false
      }
    ]
  },
  {
    "id": 875,
    "name": "Eiscue",
    "generation": 8,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 75,
      "atk": 80,
      "def": 110,
      "spa": 65,
      "spd": 90,
      "spe": 50
    },
    "abilities": [
      {
        "name": "ice-face",
        "isHidden": false
      }
    ]
  },
  {
    "id": 876,
    "name": "Indeedee",
    "generation": 8,
    "types": [
      "psychic",
      "normal"
    ],
    "stats": {
      "hp": 60,
      "atk": 65,
      "def": 55,
      "spa": 105,
      "spd": 95,
      "spe": 95
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "psychic-surge",
        "isHidden": true
      }
    ]
  },
  {
    "id": 877,
    "name": "Morpeko",
    "generation": 8,
    "types": [
      "electric",
      "dark"
    ],
    "stats": {
      "hp": 58,
      "atk": 95,
      "def": 58,
      "spa": 70,
      "spd": 58,
      "spe": 97
    },
    "abilities": [
      {
        "name": "hunger-switch",
        "isHidden": false
      }
    ]
  },
  {
    "id": 878,
    "name": "Cufant",
    "generation": 8,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 72,
      "atk": 80,
      "def": 49,
      "spa": 40,
      "spd": 49,
      "spe": 40
    },
    "abilities": [
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 879,
    "name": "Copperajah",
    "generation": 8,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 122,
      "atk": 130,
      "def": 69,
      "spa": 80,
      "spd": 69,
      "spe": 30
    },
    "abilities": [
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": true
      }
    ]
  },
  {
    "id": 880,
    "name": "Dracozolt",
    "generation": 8,
    "types": [
      "electric",
      "dragon"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 90,
      "spa": 80,
      "spd": 70,
      "spe": 75
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "sand-rush",
        "isHidden": true
      }
    ]
  },
  {
    "id": 881,
    "name": "Arctozolt",
    "generation": 8,
    "types": [
      "electric",
      "ice"
    ],
    "stats": {
      "hp": 90,
      "atk": 100,
      "def": 90,
      "spa": 90,
      "spd": 80,
      "spe": 55
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "slush-rush",
        "isHidden": true
      }
    ]
  },
  {
    "id": 882,
    "name": "Dracovish",
    "generation": 8,
    "types": [
      "water",
      "dragon"
    ],
    "stats": {
      "hp": 90,
      "atk": 90,
      "def": 100,
      "spa": 70,
      "spd": 80,
      "spe": 75
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "strong-jaw",
        "isHidden": false
      },
      {
        "name": "sand-rush",
        "isHidden": true
      }
    ]
  },
  {
    "id": 883,
    "name": "Arctovish",
    "generation": 8,
    "types": [
      "water",
      "ice"
    ],
    "stats": {
      "hp": 90,
      "atk": 90,
      "def": 100,
      "spa": 80,
      "spd": 90,
      "spe": 55
    },
    "abilities": [
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": false
      },
      {
        "name": "slush-rush",
        "isHidden": true
      }
    ]
  },
  {
    "id": 884,
    "name": "Duraludon",
    "generation": 8,
    "types": [
      "steel",
      "dragon"
    ],
    "stats": {
      "hp": 70,
      "atk": 95,
      "def": 115,
      "spa": 120,
      "spd": 50,
      "spe": 85
    },
    "abilities": [
      {
        "name": "light-metal",
        "isHidden": false
      },
      {
        "name": "heavy-metal",
        "isHidden": false
      },
      {
        "name": "stalwart",
        "isHidden": true
      }
    ]
  },
  {
    "id": 885,
    "name": "Dreepy",
    "generation": 8,
    "types": [
      "dragon",
      "ghost"
    ],
    "stats": {
      "hp": 28,
      "atk": 60,
      "def": 30,
      "spa": 40,
      "spd": 30,
      "spe": 82
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 886,
    "name": "Drakloak",
    "generation": 8,
    "types": [
      "dragon",
      "ghost"
    ],
    "stats": {
      "hp": 68,
      "atk": 80,
      "def": 50,
      "spa": 60,
      "spd": 50,
      "spe": 102
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 887,
    "name": "Dragapult",
    "generation": 8,
    "types": [
      "dragon",
      "ghost"
    ],
    "stats": {
      "hp": 88,
      "atk": 120,
      "def": 75,
      "spa": 100,
      "spd": 75,
      "spe": 142
    },
    "abilities": [
      {
        "name": "clear-body",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": false
      },
      {
        "name": "cursed-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 888,
    "name": "Zacian",
    "generation": 8,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 92,
      "atk": 120,
      "def": 115,
      "spa": 80,
      "spd": 115,
      "spe": 138
    },
    "abilities": [
      {
        "name": "intrepid-sword",
        "isHidden": false
      }
    ]
  },
  {
    "id": 889,
    "name": "Zamazenta",
    "generation": 8,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 92,
      "atk": 120,
      "def": 115,
      "spa": 80,
      "spd": 115,
      "spe": 138
    },
    "abilities": [
      {
        "name": "dauntless-shield",
        "isHidden": false
      }
    ]
  },
  {
    "id": 890,
    "name": "Eternatus",
    "generation": 8,
    "types": [
      "poison",
      "dragon"
    ],
    "stats": {
      "hp": 140,
      "atk": 85,
      "def": 95,
      "spa": 145,
      "spd": 95,
      "spe": 130
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      }
    ]
  },
  {
    "id": 891,
    "name": "Kubfu",
    "generation": 8,
    "types": [
      "fighting"
    ],
    "stats": {
      "hp": 60,
      "atk": 90,
      "def": 60,
      "spa": 53,
      "spd": 50,
      "spe": 72
    },
    "abilities": [
      {
        "name": "inner-focus",
        "isHidden": false
      }
    ]
  },
  {
    "id": 892,
    "name": "Urshifu",
    "generation": 8,
    "types": [
      "fighting",
      "dark"
    ],
    "stats": {
      "hp": 100,
      "atk": 130,
      "def": 100,
      "spa": 63,
      "spd": 60,
      "spe": 97
    },
    "abilities": [
      {
        "name": "unseen-fist",
        "isHidden": false
      }
    ]
  },
  {
    "id": 893,
    "name": "Zarude",
    "generation": 8,
    "types": [
      "dark",
      "grass"
    ],
    "stats": {
      "hp": 105,
      "atk": 120,
      "def": 105,
      "spa": 70,
      "spd": 95,
      "spe": 105
    },
    "abilities": [
      {
        "name": "leaf-guard",
        "isHidden": false
      }
    ]
  },
  {
    "id": 894,
    "name": "Regieleki",
    "generation": 8,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 80,
      "atk": 100,
      "def": 50,
      "spa": 100,
      "spd": 50,
      "spe": 200
    },
    "abilities": [
      {
        "name": "transistor",
        "isHidden": false
      }
    ]
  },
  {
    "id": 895,
    "name": "Regidrago",
    "generation": 8,
    "types": [
      "dragon"
    ],
    "stats": {
      "hp": 200,
      "atk": 100,
      "def": 50,
      "spa": 100,
      "spd": 50,
      "spe": 80
    },
    "abilities": [
      {
        "name": "dragons-maw",
        "isHidden": false
      }
    ]
  },
  {
    "id": 896,
    "name": "Glastrier",
    "generation": 8,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 100,
      "atk": 145,
      "def": 130,
      "spa": 65,
      "spd": 110,
      "spe": 30
    },
    "abilities": [
      {
        "name": "chilling-neigh",
        "isHidden": false
      }
    ]
  },
  {
    "id": 897,
    "name": "Spectrier",
    "generation": 8,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 100,
      "atk": 65,
      "def": 60,
      "spa": 145,
      "spd": 80,
      "spe": 130
    },
    "abilities": [
      {
        "name": "grim-neigh",
        "isHidden": false
      }
    ]
  },
  {
    "id": 898,
    "name": "Calyrex",
    "generation": 8,
    "types": [
      "psychic",
      "grass"
    ],
    "stats": {
      "hp": 100,
      "atk": 80,
      "def": 80,
      "spa": 80,
      "spd": 80,
      "spe": 80
    },
    "abilities": [
      {
        "name": "unnerve",
        "isHidden": false
      }
    ]
  },
  {
    "id": 899,
    "name": "Wyrdeer",
    "generation": 8,
    "types": [
      "normal",
      "psychic"
    ],
    "stats": {
      "hp": 103,
      "atk": 105,
      "def": 72,
      "spa": 105,
      "spd": 75,
      "spe": 65
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 900,
    "name": "Kleavor",
    "generation": 8,
    "types": [
      "bug",
      "rock"
    ],
    "stats": {
      "hp": 70,
      "atk": 135,
      "def": 95,
      "spa": 45,
      "spd": 70,
      "spe": 85
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": false
      },
      {
        "name": "sharpness",
        "isHidden": true
      }
    ]
  },
  {
    "id": 901,
    "name": "Ursaluna",
    "generation": 8,
    "types": [
      "ground",
      "normal"
    ],
    "stats": {
      "hp": 130,
      "atk": 140,
      "def": 105,
      "spa": 45,
      "spd": 80,
      "spe": 50
    },
    "abilities": [
      {
        "name": "guts",
        "isHidden": false
      },
      {
        "name": "bulletproof",
        "isHidden": false
      },
      {
        "name": "unnerve",
        "isHidden": true
      }
    ]
  },
  {
    "id": 902,
    "name": "Basculegion",
    "generation": 8,
    "types": [
      "water",
      "ghost"
    ],
    "stats": {
      "hp": 120,
      "atk": 112,
      "def": 65,
      "spa": 80,
      "spd": 75,
      "spe": 78
    },
    "abilities": [
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "adaptability",
        "isHidden": false
      },
      {
        "name": "mold-breaker",
        "isHidden": true
      }
    ]
  },
  {
    "id": 903,
    "name": "Sneasler",
    "generation": 8,
    "types": [
      "fighting",
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 130,
      "def": 60,
      "spa": 40,
      "spd": 80,
      "spe": 120
    },
    "abilities": [
      {
        "name": "pressure",
        "isHidden": false
      },
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": true
      }
    ]
  },
  {
    "id": 904,
    "name": "Overqwil",
    "generation": 8,
    "types": [
      "dark",
      "poison"
    ],
    "stats": {
      "hp": 85,
      "atk": 115,
      "def": 95,
      "spa": 65,
      "spd": 65,
      "spe": 85
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "swift-swim",
        "isHidden": false
      },
      {
        "name": "intimidate",
        "isHidden": true
      }
    ]
  },
  {
    "id": 905,
    "name": "Enamorus",
    "generation": 8,
    "types": [
      "fairy",
      "flying"
    ],
    "stats": {
      "hp": 74,
      "atk": 115,
      "def": 70,
      "spa": 135,
      "spd": 80,
      "spe": 106
    },
    "abilities": [
      {
        "name": "cute-charm",
        "isHidden": false
      },
      {
        "name": "contrary",
        "isHidden": true
      }
    ]
  },
  {
    "id": 906,
    "name": "Sprigatito",
    "generation": 9,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 40,
      "atk": 61,
      "def": 54,
      "spa": 45,
      "spd": 45,
      "spe": 65
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "protean",
        "isHidden": true
      }
    ]
  },
  {
    "id": 907,
    "name": "Floragato",
    "generation": 9,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 61,
      "atk": 80,
      "def": 63,
      "spa": 60,
      "spd": 63,
      "spe": 83
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "protean",
        "isHidden": true
      }
    ]
  },
  {
    "id": 908,
    "name": "Meowscarada",
    "generation": 9,
    "types": [
      "grass",
      "dark"
    ],
    "stats": {
      "hp": 76,
      "atk": 110,
      "def": 70,
      "spa": 81,
      "spd": 70,
      "spe": 123
    },
    "abilities": [
      {
        "name": "overgrow",
        "isHidden": false
      },
      {
        "name": "protean",
        "isHidden": true
      }
    ]
  },
  {
    "id": 909,
    "name": "Fuecoco",
    "generation": 9,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 67,
      "atk": 45,
      "def": 59,
      "spa": 63,
      "spd": 40,
      "spe": 36
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 910,
    "name": "Crocalor",
    "generation": 9,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 81,
      "atk": 55,
      "def": 78,
      "spa": 90,
      "spd": 58,
      "spe": 49
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 911,
    "name": "Skeledirge",
    "generation": 9,
    "types": [
      "fire",
      "ghost"
    ],
    "stats": {
      "hp": 104,
      "atk": 75,
      "def": 100,
      "spa": 110,
      "spd": 75,
      "spe": 66
    },
    "abilities": [
      {
        "name": "blaze",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 912,
    "name": "Quaxly",
    "generation": 9,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 55,
      "atk": 65,
      "def": 45,
      "spa": 50,
      "spd": 45,
      "spe": 50
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 913,
    "name": "Quaxwell",
    "generation": 9,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 65,
      "spa": 65,
      "spd": 60,
      "spe": 65
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 914,
    "name": "Quaquaval",
    "generation": 9,
    "types": [
      "water",
      "fighting"
    ],
    "stats": {
      "hp": 85,
      "atk": 120,
      "def": 80,
      "spa": 85,
      "spd": 75,
      "spe": 85
    },
    "abilities": [
      {
        "name": "torrent",
        "isHidden": false
      },
      {
        "name": "moxie",
        "isHidden": true
      }
    ]
  },
  {
    "id": 915,
    "name": "Lechonk",
    "generation": 9,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 54,
      "atk": 45,
      "def": 40,
      "spa": 35,
      "spd": 45,
      "spe": 35
    },
    "abilities": [
      {
        "name": "aroma-veil",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 916,
    "name": "Oinkologne",
    "generation": 9,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 110,
      "atk": 100,
      "def": 75,
      "spa": 59,
      "spd": 80,
      "spe": 65
    },
    "abilities": [
      {
        "name": "lingering-aroma",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "thick-fat",
        "isHidden": true
      }
    ]
  },
  {
    "id": 917,
    "name": "Tarountula",
    "generation": 9,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 35,
      "atk": 41,
      "def": 45,
      "spa": 29,
      "spd": 40,
      "spe": 20
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "stakeout",
        "isHidden": true
      }
    ]
  },
  {
    "id": 918,
    "name": "Spidops",
    "generation": 9,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 60,
      "atk": 79,
      "def": 92,
      "spa": 52,
      "spd": 86,
      "spe": 35
    },
    "abilities": [
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "stakeout",
        "isHidden": true
      }
    ]
  },
  {
    "id": 919,
    "name": "Nymble",
    "generation": 9,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 33,
      "atk": 46,
      "def": 40,
      "spa": 21,
      "spd": 25,
      "spe": 45
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": true
      }
    ]
  },
  {
    "id": 920,
    "name": "Lokix",
    "generation": 9,
    "types": [
      "bug",
      "dark"
    ],
    "stats": {
      "hp": 71,
      "atk": 102,
      "def": 78,
      "spa": 52,
      "spd": 55,
      "spe": 92
    },
    "abilities": [
      {
        "name": "swarm",
        "isHidden": false
      },
      {
        "name": "tinted-lens",
        "isHidden": true
      }
    ]
  },
  {
    "id": 921,
    "name": "Pawmi",
    "generation": 9,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 45,
      "atk": 50,
      "def": 20,
      "spa": 40,
      "spd": 25,
      "spe": 60
    },
    "abilities": [
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 922,
    "name": "Pawmo",
    "generation": 9,
    "types": [
      "electric",
      "fighting"
    ],
    "stats": {
      "hp": 60,
      "atk": 75,
      "def": 40,
      "spa": 50,
      "spd": 40,
      "spe": 85
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 923,
    "name": "Pawmot",
    "generation": 9,
    "types": [
      "electric",
      "fighting"
    ],
    "stats": {
      "hp": 70,
      "atk": 115,
      "def": 70,
      "spa": 70,
      "spd": 60,
      "spe": 105
    },
    "abilities": [
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "natural-cure",
        "isHidden": false
      },
      {
        "name": "iron-fist",
        "isHidden": true
      }
    ]
  },
  {
    "id": 924,
    "name": "Tandemaus",
    "generation": 9,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 50,
      "atk": 50,
      "def": 45,
      "spa": 40,
      "spd": 45,
      "spe": 75
    },
    "abilities": [
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": true
      }
    ]
  },
  {
    "id": 925,
    "name": "Maushold",
    "generation": 9,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 74,
      "atk": 75,
      "def": 70,
      "spa": 65,
      "spd": 75,
      "spe": 111
    },
    "abilities": [
      {
        "name": "friend-guard",
        "isHidden": false
      },
      {
        "name": "cheek-pouch",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 926,
    "name": "Fidough",
    "generation": 9,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 37,
      "atk": 55,
      "def": 70,
      "spa": 30,
      "spd": 55,
      "spe": 65
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": true
      }
    ]
  },
  {
    "id": 927,
    "name": "Dachsbun",
    "generation": 9,
    "types": [
      "fairy"
    ],
    "stats": {
      "hp": 57,
      "atk": 80,
      "def": 115,
      "spa": 50,
      "spd": 80,
      "spe": 95
    },
    "abilities": [
      {
        "name": "well-baked-body",
        "isHidden": false
      },
      {
        "name": "aroma-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 928,
    "name": "Smoliv",
    "generation": 9,
    "types": [
      "grass",
      "normal"
    ],
    "stats": {
      "hp": 41,
      "atk": 35,
      "def": 45,
      "spa": 58,
      "spd": 51,
      "spe": 30
    },
    "abilities": [
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 929,
    "name": "Dolliv",
    "generation": 9,
    "types": [
      "grass",
      "normal"
    ],
    "stats": {
      "hp": 52,
      "atk": 53,
      "def": 60,
      "spa": 78,
      "spd": 78,
      "spe": 33
    },
    "abilities": [
      {
        "name": "early-bird",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 930,
    "name": "Arboliva",
    "generation": 9,
    "types": [
      "grass",
      "normal"
    ],
    "stats": {
      "hp": 78,
      "atk": 69,
      "def": 90,
      "spa": 125,
      "spd": 109,
      "spe": 39
    },
    "abilities": [
      {
        "name": "seed-sower",
        "isHidden": false
      },
      {
        "name": "harvest",
        "isHidden": true
      }
    ]
  },
  {
    "id": 931,
    "name": "Squawkabilly",
    "generation": 9,
    "types": [
      "normal",
      "flying"
    ],
    "stats": {
      "hp": 82,
      "atk": 96,
      "def": 51,
      "spa": 45,
      "spd": 51,
      "spe": 92
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "hustle",
        "isHidden": false
      },
      {
        "name": "guts",
        "isHidden": true
      }
    ]
  },
  {
    "id": 932,
    "name": "Nacli",
    "generation": 9,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 55,
      "atk": 55,
      "def": 75,
      "spa": 35,
      "spd": 35,
      "spe": 25
    },
    "abilities": [
      {
        "name": "purifying-salt",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "clear-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 933,
    "name": "Naclstack",
    "generation": 9,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 60,
      "atk": 60,
      "def": 100,
      "spa": 35,
      "spd": 65,
      "spe": 35
    },
    "abilities": [
      {
        "name": "purifying-salt",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "clear-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 934,
    "name": "Garganacl",
    "generation": 9,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 100,
      "atk": 100,
      "def": 130,
      "spa": 45,
      "spd": 90,
      "spe": 35
    },
    "abilities": [
      {
        "name": "purifying-salt",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "clear-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 935,
    "name": "Charcadet",
    "generation": 9,
    "types": [
      "fire"
    ],
    "stats": {
      "hp": 40,
      "atk": 50,
      "def": 40,
      "spa": 50,
      "spd": 40,
      "spe": 35
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "flame-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 936,
    "name": "Armarouge",
    "generation": 9,
    "types": [
      "fire",
      "psychic"
    ],
    "stats": {
      "hp": 85,
      "atk": 60,
      "def": 100,
      "spa": 125,
      "spd": 80,
      "spe": 75
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 937,
    "name": "Ceruledge",
    "generation": 9,
    "types": [
      "fire",
      "ghost"
    ],
    "stats": {
      "hp": 75,
      "atk": 125,
      "def": 80,
      "spa": 60,
      "spd": 100,
      "spe": 85
    },
    "abilities": [
      {
        "name": "flash-fire",
        "isHidden": false
      },
      {
        "name": "weak-armor",
        "isHidden": true
      }
    ]
  },
  {
    "id": 938,
    "name": "Tadbulb",
    "generation": 9,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 61,
      "atk": 31,
      "def": 41,
      "spa": 59,
      "spd": 35,
      "spe": 45
    },
    "abilities": [
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 939,
    "name": "Bellibolt",
    "generation": 9,
    "types": [
      "electric"
    ],
    "stats": {
      "hp": 109,
      "atk": 64,
      "def": 91,
      "spa": 103,
      "spd": 83,
      "spe": 45
    },
    "abilities": [
      {
        "name": "electromorphosis",
        "isHidden": false
      },
      {
        "name": "static",
        "isHidden": false
      },
      {
        "name": "damp",
        "isHidden": true
      }
    ]
  },
  {
    "id": 940,
    "name": "Wattrel",
    "generation": 9,
    "types": [
      "electric",
      "flying"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 35,
      "spa": 55,
      "spd": 40,
      "spe": 70
    },
    "abilities": [
      {
        "name": "wind-power",
        "isHidden": false
      },
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": true
      }
    ]
  },
  {
    "id": 941,
    "name": "Kilowattrel",
    "generation": 9,
    "types": [
      "electric",
      "flying"
    ],
    "stats": {
      "hp": 70,
      "atk": 70,
      "def": 60,
      "spa": 105,
      "spd": 60,
      "spe": 125
    },
    "abilities": [
      {
        "name": "wind-power",
        "isHidden": false
      },
      {
        "name": "volt-absorb",
        "isHidden": false
      },
      {
        "name": "competitive",
        "isHidden": true
      }
    ]
  },
  {
    "id": 942,
    "name": "Maschiff",
    "generation": 9,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 60,
      "atk": 78,
      "def": 60,
      "spa": 40,
      "spd": 51,
      "spe": 51
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "stakeout",
        "isHidden": true
      }
    ]
  },
  {
    "id": 943,
    "name": "Mabosstiff",
    "generation": 9,
    "types": [
      "dark"
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 90,
      "spa": 60,
      "spd": 70,
      "spe": 85
    },
    "abilities": [
      {
        "name": "intimidate",
        "isHidden": false
      },
      {
        "name": "guard-dog",
        "isHidden": false
      },
      {
        "name": "stakeout",
        "isHidden": true
      }
    ]
  },
  {
    "id": 944,
    "name": "Shroodle",
    "generation": 9,
    "types": [
      "poison",
      "normal"
    ],
    "stats": {
      "hp": 40,
      "atk": 65,
      "def": 35,
      "spa": 40,
      "spd": 35,
      "spe": 75
    },
    "abilities": [
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 945,
    "name": "Grafaiai",
    "generation": 9,
    "types": [
      "poison",
      "normal"
    ],
    "stats": {
      "hp": 63,
      "atk": 95,
      "def": 65,
      "spa": 80,
      "spd": 72,
      "spe": 110
    },
    "abilities": [
      {
        "name": "unburden",
        "isHidden": false
      },
      {
        "name": "poison-touch",
        "isHidden": false
      },
      {
        "name": "prankster",
        "isHidden": true
      }
    ]
  },
  {
    "id": 946,
    "name": "Bramblin",
    "generation": 9,
    "types": [
      "grass",
      "ghost"
    ],
    "stats": {
      "hp": 40,
      "atk": 65,
      "def": 30,
      "spa": 45,
      "spd": 35,
      "spe": 60
    },
    "abilities": [
      {
        "name": "wind-rider",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 947,
    "name": "Brambleghast",
    "generation": 9,
    "types": [
      "grass",
      "ghost"
    ],
    "stats": {
      "hp": 55,
      "atk": 115,
      "def": 70,
      "spa": 80,
      "spd": 70,
      "spe": 90
    },
    "abilities": [
      {
        "name": "wind-rider",
        "isHidden": false
      },
      {
        "name": "infiltrator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 948,
    "name": "Toedscool",
    "generation": 9,
    "types": [
      "ground",
      "grass"
    ],
    "stats": {
      "hp": 40,
      "atk": 40,
      "def": 35,
      "spa": 50,
      "spd": 100,
      "spe": 70
    },
    "abilities": [
      {
        "name": "mycelium-might",
        "isHidden": false
      }
    ]
  },
  {
    "id": 949,
    "name": "Toedscruel",
    "generation": 9,
    "types": [
      "ground",
      "grass"
    ],
    "stats": {
      "hp": 80,
      "atk": 70,
      "def": 65,
      "spa": 80,
      "spd": 120,
      "spe": 100
    },
    "abilities": [
      {
        "name": "mycelium-might",
        "isHidden": false
      }
    ]
  },
  {
    "id": 950,
    "name": "Klawf",
    "generation": 9,
    "types": [
      "rock"
    ],
    "stats": {
      "hp": 70,
      "atk": 100,
      "def": 115,
      "spa": 35,
      "spd": 55,
      "spe": 75
    },
    "abilities": [
      {
        "name": "anger-shell",
        "isHidden": false
      },
      {
        "name": "shell-armor",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 951,
    "name": "Capsakid",
    "generation": 9,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 50,
      "atk": 62,
      "def": 40,
      "spa": 62,
      "spd": 40,
      "spe": 50
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "klutz",
        "isHidden": true
      }
    ]
  },
  {
    "id": 952,
    "name": "Scovillain",
    "generation": 9,
    "types": [
      "grass",
      "fire"
    ],
    "stats": {
      "hp": 65,
      "atk": 108,
      "def": 65,
      "spa": 108,
      "spd": 65,
      "spe": 75
    },
    "abilities": [
      {
        "name": "chlorophyll",
        "isHidden": false
      },
      {
        "name": "insomnia",
        "isHidden": false
      },
      {
        "name": "moody",
        "isHidden": true
      }
    ]
  },
  {
    "id": 953,
    "name": "Rellor",
    "generation": 9,
    "types": [
      "bug"
    ],
    "stats": {
      "hp": 41,
      "atk": 50,
      "def": 60,
      "spa": 31,
      "spd": 58,
      "spe": 30
    },
    "abilities": [
      {
        "name": "compound-eyes",
        "isHidden": false
      },
      {
        "name": "shed-skin",
        "isHidden": true
      }
    ]
  },
  {
    "id": 954,
    "name": "Rabsca",
    "generation": 9,
    "types": [
      "bug",
      "psychic"
    ],
    "stats": {
      "hp": 75,
      "atk": 50,
      "def": 85,
      "spa": 115,
      "spd": 100,
      "spe": 45
    },
    "abilities": [
      {
        "name": "synchronize",
        "isHidden": false
      },
      {
        "name": "telepathy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 955,
    "name": "Flittle",
    "generation": 9,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 30,
      "atk": 35,
      "def": 30,
      "spa": 55,
      "spd": 30,
      "spe": 75
    },
    "abilities": [
      {
        "name": "anticipation",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 956,
    "name": "Espathra",
    "generation": 9,
    "types": [
      "psychic"
    ],
    "stats": {
      "hp": 95,
      "atk": 60,
      "def": 60,
      "spa": 101,
      "spd": 60,
      "spe": 105
    },
    "abilities": [
      {
        "name": "opportunist",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": false
      },
      {
        "name": "speed-boost",
        "isHidden": true
      }
    ]
  },
  {
    "id": 957,
    "name": "Tinkatink",
    "generation": 9,
    "types": [
      "fairy",
      "steel"
    ],
    "stats": {
      "hp": 50,
      "atk": 45,
      "def": 45,
      "spa": 35,
      "spd": 64,
      "spe": 58
    },
    "abilities": [
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 958,
    "name": "Tinkatuff",
    "generation": 9,
    "types": [
      "fairy",
      "steel"
    ],
    "stats": {
      "hp": 65,
      "atk": 55,
      "def": 55,
      "spa": 45,
      "spd": 82,
      "spe": 78
    },
    "abilities": [
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 959,
    "name": "Tinkaton",
    "generation": 9,
    "types": [
      "fairy",
      "steel"
    ],
    "stats": {
      "hp": 85,
      "atk": 75,
      "def": 77,
      "spa": 70,
      "spd": 105,
      "spe": 94
    },
    "abilities": [
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "own-tempo",
        "isHidden": false
      },
      {
        "name": "pickpocket",
        "isHidden": true
      }
    ]
  },
  {
    "id": 960,
    "name": "Wiglett",
    "generation": 9,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 10,
      "atk": 55,
      "def": 25,
      "spa": 35,
      "spd": 25,
      "spe": 95
    },
    "abilities": [
      {
        "name": "gooey",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 961,
    "name": "Wugtrio",
    "generation": 9,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 35,
      "atk": 100,
      "def": 50,
      "spa": 50,
      "spd": 70,
      "spe": 120
    },
    "abilities": [
      {
        "name": "gooey",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 962,
    "name": "Bombirdier",
    "generation": 9,
    "types": [
      "flying",
      "dark"
    ],
    "stats": {
      "hp": 70,
      "atk": 103,
      "def": 85,
      "spa": 60,
      "spd": 85,
      "spe": 82
    },
    "abilities": [
      {
        "name": "big-pecks",
        "isHidden": false
      },
      {
        "name": "keen-eye",
        "isHidden": false
      },
      {
        "name": "rocky-payload",
        "isHidden": true
      }
    ]
  },
  {
    "id": 963,
    "name": "Finizen",
    "generation": 9,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 70,
      "atk": 45,
      "def": 40,
      "spa": 45,
      "spd": 40,
      "spe": 75
    },
    "abilities": [
      {
        "name": "water-veil",
        "isHidden": false
      }
    ]
  },
  {
    "id": 964,
    "name": "Palafin",
    "generation": 9,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 100,
      "atk": 70,
      "def": 72,
      "spa": 53,
      "spd": 62,
      "spe": 100
    },
    "abilities": [
      {
        "name": "zero-to-hero",
        "isHidden": false
      }
    ]
  },
  {
    "id": 965,
    "name": "Varoom",
    "generation": 9,
    "types": [
      "steel",
      "poison"
    ],
    "stats": {
      "hp": 45,
      "atk": 70,
      "def": 63,
      "spa": 30,
      "spd": 45,
      "spe": 47
    },
    "abilities": [
      {
        "name": "overcoat",
        "isHidden": false
      },
      {
        "name": "slow-start",
        "isHidden": true
      }
    ]
  },
  {
    "id": 966,
    "name": "Revavroom",
    "generation": 9,
    "types": [
      "steel",
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 119,
      "def": 90,
      "spa": 54,
      "spd": 67,
      "spe": 90
    },
    "abilities": [
      {
        "name": "overcoat",
        "isHidden": false
      },
      {
        "name": "filter",
        "isHidden": true
      }
    ]
  },
  {
    "id": 967,
    "name": "Cyclizar",
    "generation": 9,
    "types": [
      "dragon",
      "normal"
    ],
    "stats": {
      "hp": 70,
      "atk": 95,
      "def": 65,
      "spa": 85,
      "spd": 65,
      "spe": 121
    },
    "abilities": [
      {
        "name": "shed-skin",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": true
      }
    ]
  },
  {
    "id": 968,
    "name": "Orthworm",
    "generation": 9,
    "types": [
      "steel"
    ],
    "stats": {
      "hp": 70,
      "atk": 85,
      "def": 145,
      "spa": 60,
      "spd": 55,
      "spe": 65
    },
    "abilities": [
      {
        "name": "earth-eater",
        "isHidden": false
      },
      {
        "name": "sand-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 969,
    "name": "Glimmet",
    "generation": 9,
    "types": [
      "rock",
      "poison"
    ],
    "stats": {
      "hp": 48,
      "atk": 35,
      "def": 42,
      "spa": 105,
      "spd": 60,
      "spe": 60
    },
    "abilities": [
      {
        "name": "toxic-debris",
        "isHidden": false
      },
      {
        "name": "corrosion",
        "isHidden": true
      }
    ]
  },
  {
    "id": 970,
    "name": "Glimmora",
    "generation": 9,
    "types": [
      "rock",
      "poison"
    ],
    "stats": {
      "hp": 83,
      "atk": 55,
      "def": 90,
      "spa": 130,
      "spd": 81,
      "spe": 86
    },
    "abilities": [
      {
        "name": "toxic-debris",
        "isHidden": false
      },
      {
        "name": "corrosion",
        "isHidden": true
      }
    ]
  },
  {
    "id": 971,
    "name": "Greavard",
    "generation": 9,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 50,
      "atk": 61,
      "def": 60,
      "spa": 30,
      "spd": 55,
      "spe": 34
    },
    "abilities": [
      {
        "name": "pickup",
        "isHidden": false
      },
      {
        "name": "fluffy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 972,
    "name": "Houndstone",
    "generation": 9,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 72,
      "atk": 101,
      "def": 100,
      "spa": 50,
      "spd": 97,
      "spe": 68
    },
    "abilities": [
      {
        "name": "sand-rush",
        "isHidden": false
      },
      {
        "name": "fluffy",
        "isHidden": true
      }
    ]
  },
  {
    "id": 973,
    "name": "Flamigo",
    "generation": 9,
    "types": [
      "flying",
      "fighting"
    ],
    "stats": {
      "hp": 82,
      "atk": 115,
      "def": 74,
      "spa": 75,
      "spd": 64,
      "spe": 90
    },
    "abilities": [
      {
        "name": "scrappy",
        "isHidden": false
      },
      {
        "name": "tangled-feet",
        "isHidden": false
      },
      {
        "name": "costar",
        "isHidden": true
      }
    ]
  },
  {
    "id": 974,
    "name": "Cetoddle",
    "generation": 9,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 108,
      "atk": 68,
      "def": 45,
      "spa": 30,
      "spd": 40,
      "spe": 43
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "snow-cloak",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 975,
    "name": "Cetitan",
    "generation": 9,
    "types": [
      "ice"
    ],
    "stats": {
      "hp": 170,
      "atk": 113,
      "def": 65,
      "spa": 45,
      "spd": 55,
      "spe": 73
    },
    "abilities": [
      {
        "name": "thick-fat",
        "isHidden": false
      },
      {
        "name": "slush-rush",
        "isHidden": false
      },
      {
        "name": "sheer-force",
        "isHidden": true
      }
    ]
  },
  {
    "id": 976,
    "name": "Veluza",
    "generation": 9,
    "types": [
      "water",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 102,
      "def": 73,
      "spa": 78,
      "spd": 65,
      "spe": 70
    },
    "abilities": [
      {
        "name": "mold-breaker",
        "isHidden": false
      },
      {
        "name": "sharpness",
        "isHidden": true
      }
    ]
  },
  {
    "id": 977,
    "name": "Dondozo",
    "generation": 9,
    "types": [
      "water"
    ],
    "stats": {
      "hp": 150,
      "atk": 100,
      "def": 115,
      "spa": 65,
      "spd": 65,
      "spe": 35
    },
    "abilities": [
      {
        "name": "unaware",
        "isHidden": false
      },
      {
        "name": "oblivious",
        "isHidden": false
      },
      {
        "name": "water-veil",
        "isHidden": true
      }
    ]
  },
  {
    "id": 978,
    "name": "Tatsugiri",
    "generation": 9,
    "types": [
      "dragon",
      "water"
    ],
    "stats": {
      "hp": 68,
      "atk": 50,
      "def": 60,
      "spa": 120,
      "spd": 95,
      "spe": 82
    },
    "abilities": [
      {
        "name": "commander",
        "isHidden": false
      },
      {
        "name": "storm-drain",
        "isHidden": true
      }
    ]
  },
  {
    "id": 979,
    "name": "Annihilape",
    "generation": 9,
    "types": [
      "fighting",
      "ghost"
    ],
    "stats": {
      "hp": 110,
      "atk": 115,
      "def": 80,
      "spa": 50,
      "spd": 90,
      "spe": 90
    },
    "abilities": [
      {
        "name": "vital-spirit",
        "isHidden": false
      },
      {
        "name": "inner-focus",
        "isHidden": false
      },
      {
        "name": "defiant",
        "isHidden": true
      }
    ]
  },
  {
    "id": 980,
    "name": "Clodsire",
    "generation": 9,
    "types": [
      "poison",
      "ground"
    ],
    "stats": {
      "hp": 130,
      "atk": 75,
      "def": 60,
      "spa": 45,
      "spd": 100,
      "spe": 20
    },
    "abilities": [
      {
        "name": "poison-point",
        "isHidden": false
      },
      {
        "name": "water-absorb",
        "isHidden": false
      },
      {
        "name": "unaware",
        "isHidden": true
      }
    ]
  },
  {
    "id": 981,
    "name": "Farigiraf",
    "generation": 9,
    "types": [
      "normal",
      "psychic"
    ],
    "stats": {
      "hp": 120,
      "atk": 90,
      "def": 70,
      "spa": 110,
      "spd": 70,
      "spe": 60
    },
    "abilities": [
      {
        "name": "cud-chew",
        "isHidden": false
      },
      {
        "name": "armor-tail",
        "isHidden": false
      },
      {
        "name": "sap-sipper",
        "isHidden": true
      }
    ]
  },
  {
    "id": 982,
    "name": "Dudunsparce",
    "generation": 9,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 125,
      "atk": 100,
      "def": 80,
      "spa": 85,
      "spd": 75,
      "spe": 55
    },
    "abilities": [
      {
        "name": "serene-grace",
        "isHidden": false
      },
      {
        "name": "run-away",
        "isHidden": false
      },
      {
        "name": "rattled",
        "isHidden": true
      }
    ]
  },
  {
    "id": 983,
    "name": "Kingambit",
    "generation": 9,
    "types": [
      "dark",
      "steel"
    ],
    "stats": {
      "hp": 100,
      "atk": 135,
      "def": 120,
      "spa": 60,
      "spd": 85,
      "spe": 50
    },
    "abilities": [
      {
        "name": "defiant",
        "isHidden": false
      },
      {
        "name": "supreme-overlord",
        "isHidden": false
      },
      {
        "name": "pressure",
        "isHidden": true
      }
    ]
  },
  {
    "id": 984,
    "name": "Great Tusk",
    "generation": 9,
    "types": [
      "ground",
      "fighting"
    ],
    "stats": {
      "hp": 115,
      "atk": 131,
      "def": 131,
      "spa": 53,
      "spd": 53,
      "spe": 87
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 985,
    "name": "Scream Tail",
    "generation": 9,
    "types": [
      "fairy",
      "psychic"
    ],
    "stats": {
      "hp": 115,
      "atk": 65,
      "def": 99,
      "spa": 65,
      "spd": 115,
      "spe": 111
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 986,
    "name": "Brute Bonnet",
    "generation": 9,
    "types": [
      "grass",
      "dark"
    ],
    "stats": {
      "hp": 111,
      "atk": 127,
      "def": 99,
      "spa": 79,
      "spd": 99,
      "spe": 55
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 987,
    "name": "Flutter Mane",
    "generation": 9,
    "types": [
      "ghost",
      "fairy"
    ],
    "stats": {
      "hp": 55,
      "atk": 55,
      "def": 55,
      "spa": 135,
      "spd": 135,
      "spe": 135
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 988,
    "name": "Slither Wing",
    "generation": 9,
    "types": [
      "bug",
      "fighting"
    ],
    "stats": {
      "hp": 85,
      "atk": 135,
      "def": 79,
      "spa": 85,
      "spd": 105,
      "spe": 81
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 989,
    "name": "Sandy Shocks",
    "generation": 9,
    "types": [
      "electric",
      "ground"
    ],
    "stats": {
      "hp": 85,
      "atk": 81,
      "def": 97,
      "spa": 121,
      "spd": 85,
      "spe": 101
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 990,
    "name": "Iron Treads",
    "generation": 9,
    "types": [
      "ground",
      "steel"
    ],
    "stats": {
      "hp": 90,
      "atk": 112,
      "def": 120,
      "spa": 72,
      "spd": 70,
      "spe": 106
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 991,
    "name": "Iron Bundle",
    "generation": 9,
    "types": [
      "ice",
      "water"
    ],
    "stats": {
      "hp": 56,
      "atk": 80,
      "def": 114,
      "spa": 124,
      "spd": 60,
      "spe": 136
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 992,
    "name": "Iron Hands",
    "generation": 9,
    "types": [
      "fighting",
      "electric"
    ],
    "stats": {
      "hp": 154,
      "atk": 140,
      "def": 108,
      "spa": 50,
      "spd": 68,
      "spe": 50
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 993,
    "name": "Iron Jugulis",
    "generation": 9,
    "types": [
      "dark",
      "flying"
    ],
    "stats": {
      "hp": 94,
      "atk": 80,
      "def": 86,
      "spa": 122,
      "spd": 80,
      "spe": 108
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 994,
    "name": "Iron Moth",
    "generation": 9,
    "types": [
      "fire",
      "poison"
    ],
    "stats": {
      "hp": 80,
      "atk": 70,
      "def": 60,
      "spa": 140,
      "spd": 110,
      "spe": 110
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 995,
    "name": "Iron Thorns",
    "generation": 9,
    "types": [
      "rock",
      "electric"
    ],
    "stats": {
      "hp": 100,
      "atk": 134,
      "def": 110,
      "spa": 70,
      "spd": 84,
      "spe": 72
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 996,
    "name": "Frigibax",
    "generation": 9,
    "types": [
      "dragon",
      "ice"
    ],
    "stats": {
      "hp": 65,
      "atk": 75,
      "def": 45,
      "spa": 35,
      "spd": 45,
      "spe": 55
    },
    "abilities": [
      {
        "name": "thermal-exchange",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 997,
    "name": "Arctibax",
    "generation": 9,
    "types": [
      "dragon",
      "ice"
    ],
    "stats": {
      "hp": 90,
      "atk": 95,
      "def": 66,
      "spa": 45,
      "spd": 65,
      "spe": 62
    },
    "abilities": [
      {
        "name": "thermal-exchange",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 998,
    "name": "Baxcalibur",
    "generation": 9,
    "types": [
      "dragon",
      "ice"
    ],
    "stats": {
      "hp": 115,
      "atk": 145,
      "def": 92,
      "spa": 75,
      "spd": 86,
      "spe": 87
    },
    "abilities": [
      {
        "name": "thermal-exchange",
        "isHidden": false
      },
      {
        "name": "ice-body",
        "isHidden": true
      }
    ]
  },
  {
    "id": 999,
    "name": "Gimmighoul",
    "generation": 9,
    "types": [
      "ghost"
    ],
    "stats": {
      "hp": 45,
      "atk": 30,
      "def": 70,
      "spa": 75,
      "spd": 70,
      "spe": 10
    },
    "abilities": [
      {
        "name": "rattled",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1000,
    "name": "Gholdengo",
    "generation": 9,
    "types": [
      "steel",
      "ghost"
    ],
    "stats": {
      "hp": 87,
      "atk": 60,
      "def": 95,
      "spa": 133,
      "spd": 91,
      "spe": 84
    },
    "abilities": [
      {
        "name": "good-as-gold",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1001,
    "name": "Wo-Chien",
    "generation": 9,
    "types": [
      "dark",
      "grass"
    ],
    "stats": {
      "hp": 85,
      "atk": 85,
      "def": 100,
      "spa": 95,
      "spd": 135,
      "spe": 70
    },
    "abilities": [
      {
        "name": "tablets-of-ruin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1002,
    "name": "Chien-Pao",
    "generation": 9,
    "types": [
      "dark",
      "ice"
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 80,
      "spa": 90,
      "spd": 65,
      "spe": 135
    },
    "abilities": [
      {
        "name": "sword-of-ruin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1003,
    "name": "Ting-Lu",
    "generation": 9,
    "types": [
      "dark",
      "ground"
    ],
    "stats": {
      "hp": 155,
      "atk": 110,
      "def": 125,
      "spa": 55,
      "spd": 80,
      "spe": 45
    },
    "abilities": [
      {
        "name": "vessel-of-ruin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1004,
    "name": "Chi-Yu",
    "generation": 9,
    "types": [
      "dark",
      "fire"
    ],
    "stats": {
      "hp": 55,
      "atk": 80,
      "def": 80,
      "spa": 135,
      "spd": 120,
      "spe": 100
    },
    "abilities": [
      {
        "name": "beads-of-ruin",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1005,
    "name": "Roaring Moon",
    "generation": 9,
    "types": [
      "dragon",
      "dark"
    ],
    "stats": {
      "hp": 105,
      "atk": 139,
      "def": 71,
      "spa": 55,
      "spd": 101,
      "spe": 119
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1006,
    "name": "Iron Valiant",
    "generation": 9,
    "types": [
      "fairy",
      "fighting"
    ],
    "stats": {
      "hp": 74,
      "atk": 130,
      "def": 90,
      "spa": 120,
      "spd": 60,
      "spe": 116
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1007,
    "name": "Koraidon",
    "generation": 9,
    "types": [
      "fighting",
      "dragon"
    ],
    "stats": {
      "hp": 100,
      "atk": 135,
      "def": 115,
      "spa": 85,
      "spd": 100,
      "spe": 135
    },
    "abilities": [
      {
        "name": "orichalcum-pulse",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1008,
    "name": "Miraidon",
    "generation": 9,
    "types": [
      "electric",
      "dragon"
    ],
    "stats": {
      "hp": 100,
      "atk": 85,
      "def": 100,
      "spa": 135,
      "spd": 115,
      "spe": 135
    },
    "abilities": [
      {
        "name": "hadron-engine",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1009,
    "name": "Walking Wake",
    "generation": 9,
    "types": [
      "water",
      "dragon"
    ],
    "stats": {
      "hp": 99,
      "atk": 83,
      "def": 91,
      "spa": 125,
      "spd": 83,
      "spe": 109
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1010,
    "name": "Iron Leaves",
    "generation": 9,
    "types": [
      "grass",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 130,
      "def": 88,
      "spa": 70,
      "spd": 108,
      "spe": 104
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1011,
    "name": "Dipplin",
    "generation": 9,
    "types": [
      "grass",
      "dragon"
    ],
    "stats": {
      "hp": 80,
      "atk": 80,
      "def": 110,
      "spa": 95,
      "spd": 80,
      "spe": 40
    },
    "abilities": [
      {
        "name": "supersweet-syrup",
        "isHidden": false
      },
      {
        "name": "gluttony",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1012,
    "name": "Poltchageist",
    "generation": 9,
    "types": [
      "grass",
      "ghost"
    ],
    "stats": {
      "hp": 40,
      "atk": 45,
      "def": 45,
      "spa": 74,
      "spd": 54,
      "spe": 50
    },
    "abilities": [
      {
        "name": "hospitality",
        "isHidden": false
      },
      {
        "name": "heatproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1013,
    "name": "Sinistcha",
    "generation": 9,
    "types": [
      "grass",
      "ghost"
    ],
    "stats": {
      "hp": 71,
      "atk": 60,
      "def": 106,
      "spa": 121,
      "spd": 80,
      "spe": 70
    },
    "abilities": [
      {
        "name": "hospitality",
        "isHidden": false
      },
      {
        "name": "heatproof",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1014,
    "name": "Okidogi",
    "generation": 9,
    "types": [
      "poison",
      "fighting"
    ],
    "stats": {
      "hp": 88,
      "atk": 128,
      "def": 115,
      "spa": 58,
      "spd": 86,
      "spe": 80
    },
    "abilities": [
      {
        "name": "toxic-chain",
        "isHidden": false
      },
      {
        "name": "guard-dog",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1015,
    "name": "Munkidori",
    "generation": 9,
    "types": [
      "poison",
      "psychic"
    ],
    "stats": {
      "hp": 88,
      "atk": 75,
      "def": 66,
      "spa": 130,
      "spd": 90,
      "spe": 106
    },
    "abilities": [
      {
        "name": "toxic-chain",
        "isHidden": false
      },
      {
        "name": "frisk",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1016,
    "name": "Fezandipiti",
    "generation": 9,
    "types": [
      "poison",
      "fairy"
    ],
    "stats": {
      "hp": 88,
      "atk": 91,
      "def": 82,
      "spa": 70,
      "spd": 125,
      "spe": 99
    },
    "abilities": [
      {
        "name": "toxic-chain",
        "isHidden": false
      },
      {
        "name": "technician",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1017,
    "name": "Ogerpon",
    "generation": 9,
    "types": [
      "grass"
    ],
    "stats": {
      "hp": 80,
      "atk": 120,
      "def": 84,
      "spa": 60,
      "spd": 96,
      "spe": 110
    },
    "abilities": [
      {
        "name": "defiant",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1018,
    "name": "Archaludon",
    "generation": 9,
    "types": [
      "steel",
      "dragon"
    ],
    "stats": {
      "hp": 90,
      "atk": 105,
      "def": 130,
      "spa": 125,
      "spd": 65,
      "spe": 85
    },
    "abilities": [
      {
        "name": "stamina",
        "isHidden": false
      },
      {
        "name": "sturdy",
        "isHidden": false
      },
      {
        "name": "stalwart",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1019,
    "name": "Hydrapple",
    "generation": 9,
    "types": [
      "grass",
      "dragon"
    ],
    "stats": {
      "hp": 106,
      "atk": 80,
      "def": 110,
      "spa": 120,
      "spd": 80,
      "spe": 44
    },
    "abilities": [
      {
        "name": "supersweet-syrup",
        "isHidden": false
      },
      {
        "name": "regenerator",
        "isHidden": false
      },
      {
        "name": "sticky-hold",
        "isHidden": true
      }
    ]
  },
  {
    "id": 1020,
    "name": "Gouging Fire",
    "generation": 9,
    "types": [
      "fire",
      "dragon"
    ],
    "stats": {
      "hp": 105,
      "atk": 115,
      "def": 121,
      "spa": 65,
      "spd": 93,
      "spe": 91
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1021,
    "name": "Raging Bolt",
    "generation": 9,
    "types": [
      "electric",
      "dragon"
    ],
    "stats": {
      "hp": 125,
      "atk": 73,
      "def": 91,
      "spa": 137,
      "spd": 89,
      "spe": 75
    },
    "abilities": [
      {
        "name": "protosynthesis",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1022,
    "name": "Iron Boulder",
    "generation": 9,
    "types": [
      "rock",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 120,
      "def": 80,
      "spa": 68,
      "spd": 108,
      "spe": 124
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1023,
    "name": "Iron Crown",
    "generation": 9,
    "types": [
      "steel",
      "psychic"
    ],
    "stats": {
      "hp": 90,
      "atk": 72,
      "def": 100,
      "spa": 122,
      "spd": 108,
      "spe": 98
    },
    "abilities": [
      {
        "name": "quark-drive",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1024,
    "name": "Terapagos",
    "generation": 9,
    "types": [
      "normal"
    ],
    "stats": {
      "hp": 90,
      "atk": 65,
      "def": 85,
      "spa": 65,
      "spd": 85,
      "spe": 60
    },
    "abilities": [
      {
        "name": "tera-shift",
        "isHidden": false
      }
    ]
  },
  {
    "id": 1025,
    "name": "Pecharunt",
    "generation": 9,
    "types": [
      "poison",
      "ghost"
    ],
    "stats": {
      "hp": 88,
      "atk": 88,
      "def": 160,
      "spa": 88,
      "spd": 88,
      "spe": 88
    },
    "abilities": [
      {
        "name": "poison-puppeteer",
        "isHidden": false
      }
    ]
  }
];
