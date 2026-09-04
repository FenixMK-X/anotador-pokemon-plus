// Catálogo Completo de Movimientos con Potencia Base (BP), Tipo y Categoría
export interface DetailedMove {
  id: number;
  name: string;
  nameEn: string;
  power: number;
  type: string;
  category: 'physical' | 'special';
  isStatus?: boolean;
}

export const DETAILED_MOVES: DetailedMove[] = [
  {
    "id": 1,
    "name": "Destructor",
    "nameEn": "Pound",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 2,
    "name": "Golpe Kárate",
    "nameEn": "Karate Chop",
    "power": 50,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 3,
    "name": "Doble Bofetón",
    "nameEn": "Double Slap",
    "power": 15,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 4,
    "name": "Puño Cometa",
    "nameEn": "Comet Punch",
    "power": 18,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 5,
    "name": "Megapuño",
    "nameEn": "Mega Punch",
    "power": 80,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 6,
    "name": "Día de Pago",
    "nameEn": "Pay Day",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 7,
    "name": "Puño Fuego",
    "nameEn": "Fire Punch",
    "power": 75,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 8,
    "name": "Puño Hielo",
    "nameEn": "Ice Punch",
    "power": 75,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 9,
    "name": "Puño Trueno",
    "nameEn": "Thunder Punch",
    "power": 75,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 10,
    "name": "Arañazo",
    "nameEn": "Scratch",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 11,
    "name": "Agarre",
    "nameEn": "Vise Grip",
    "power": 55,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 12,
    "name": "Guillotina",
    "nameEn": "Guillotine",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 13,
    "name": "Viento Cortante",
    "nameEn": "Razor Wind",
    "power": 80,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 14,
    "name": "Danza Espada",
    "nameEn": "Swords Dance",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 15,
    "name": "Corte",
    "nameEn": "Cut",
    "power": 50,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 16,
    "name": "Tornado",
    "nameEn": "Gust",
    "power": 40,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 17,
    "name": "Ataque Ala",
    "nameEn": "Wing Attack",
    "power": 60,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 18,
    "name": "Remolino",
    "nameEn": "Whirlwind",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 19,
    "name": "Vuelo",
    "nameEn": "Fly",
    "power": 90,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 20,
    "name": "Atadura",
    "nameEn": "Bind",
    "power": 15,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 21,
    "name": "Atizar",
    "nameEn": "Slam",
    "power": 80,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 22,
    "name": "Látigo Cepa",
    "nameEn": "Vine Whip",
    "power": 45,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 23,
    "name": "Pisotón",
    "nameEn": "Stomp",
    "power": 65,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 24,
    "name": "Doble Patada",
    "nameEn": "Double Kick",
    "power": 30,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 25,
    "name": "Megapatada",
    "nameEn": "Mega Kick",
    "power": 120,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 26,
    "name": "Patada Salto",
    "nameEn": "Jump Kick",
    "power": 100,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 27,
    "name": "Patada Giro",
    "nameEn": "Rolling Kick",
    "power": 60,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 28,
    "name": "Ataque Arena",
    "nameEn": "Sand Attack",
    "power": 0,
    "type": "ground",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 29,
    "name": "Golpe Cabeza",
    "nameEn": "Headbutt",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 30,
    "name": "Cornada",
    "nameEn": "Horn Attack",
    "power": 65,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 31,
    "name": "Ataque Furia",
    "nameEn": "Fury Attack",
    "power": 15,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 32,
    "name": "Perforador",
    "nameEn": "Horn Drill",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 33,
    "name": "Placaje",
    "nameEn": "Tackle",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 34,
    "name": "Golpe Cuerpo",
    "nameEn": "Body Slam",
    "power": 85,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 35,
    "name": "Constricción",
    "nameEn": "Wrap",
    "power": 15,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 36,
    "name": "Derribo",
    "nameEn": "Take Down",
    "power": 90,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 37,
    "name": "Saña",
    "nameEn": "Thrash",
    "power": 120,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 38,
    "name": "Doble Filo",
    "nameEn": "Double-Edge",
    "power": 120,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 39,
    "name": "Agitacola",
    "nameEn": "Tail Whip",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 40,
    "name": "Picotazo Veneno",
    "nameEn": "Poison Sting",
    "power": 15,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 41,
    "name": "Doble Ataque",
    "nameEn": "Twineedle",
    "power": 25,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 42,
    "name": "Pin Misil",
    "nameEn": "Pin Missile",
    "power": 25,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 43,
    "name": "Malicioso",
    "nameEn": "Leer",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 44,
    "name": "Mordisco",
    "nameEn": "Bite",
    "power": 60,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 45,
    "name": "Gruñido",
    "nameEn": "Growl",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 46,
    "name": "Rugido",
    "nameEn": "Roar",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 47,
    "name": "Canto",
    "nameEn": "Sing",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 48,
    "name": "Supersónico",
    "nameEn": "Supersonic",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 49,
    "name": "Bomba Sónica",
    "nameEn": "Sonic Boom",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 50,
    "name": "Anulación",
    "nameEn": "Disable",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 51,
    "name": "Ácido",
    "nameEn": "Acid",
    "power": 40,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 52,
    "name": "Ascuas",
    "nameEn": "Ember",
    "power": 40,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 53,
    "name": "Lanzallamas",
    "nameEn": "Flamethrower",
    "power": 90,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 54,
    "name": "Neblina",
    "nameEn": "Mist",
    "power": 0,
    "type": "ice",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 55,
    "name": "Pistola Agua",
    "nameEn": "Water Gun",
    "power": 40,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 56,
    "name": "Hidrobomba",
    "nameEn": "Hydro Pump",
    "power": 110,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 57,
    "name": "Surf",
    "nameEn": "Surf",
    "power": 90,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 58,
    "name": "Rayo Hielo",
    "nameEn": "Ice Beam",
    "power": 90,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 59,
    "name": "Ventisca",
    "nameEn": "Blizzard",
    "power": 110,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 60,
    "name": "Psicorrayo",
    "nameEn": "Psybeam",
    "power": 65,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 61,
    "name": "Rayo Burbuja",
    "nameEn": "Bubble Beam",
    "power": 65,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 62,
    "name": "Rayo Aurora",
    "nameEn": "Aurora Beam",
    "power": 65,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 63,
    "name": "Hiperrayo",
    "nameEn": "Hyper Beam",
    "power": 150,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 64,
    "name": "Picotazo",
    "nameEn": "Peck",
    "power": 35,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 65,
    "name": "Pico Taladro",
    "nameEn": "Drill Peck",
    "power": 80,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 66,
    "name": "Sumisión",
    "nameEn": "Submission",
    "power": 80,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 67,
    "name": "Patada Baja",
    "nameEn": "Low Kick",
    "power": 0,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 68,
    "name": "Contraataque",
    "nameEn": "Counter",
    "power": 0,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 69,
    "name": "Sísmico",
    "nameEn": "Seismic Toss",
    "power": 0,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 70,
    "name": "Fuerza",
    "nameEn": "Strength",
    "power": 80,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 71,
    "name": "Absorber",
    "nameEn": "Absorb",
    "power": 20,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 72,
    "name": "Megaagotar",
    "nameEn": "Mega Drain",
    "power": 40,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 73,
    "name": "Drenadoras",
    "nameEn": "Leech Seed",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 74,
    "name": "Desarrollo",
    "nameEn": "Growth",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 75,
    "name": "Hoja Afilada",
    "nameEn": "Razor Leaf",
    "power": 55,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 76,
    "name": "Rayo Solar",
    "nameEn": "Solar Beam",
    "power": 120,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 77,
    "name": "Polvo Veneno",
    "nameEn": "Poison Powder",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 78,
    "name": "Paralizador",
    "nameEn": "Stun Spore",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 79,
    "name": "Somnífero",
    "nameEn": "Sleep Powder",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 80,
    "name": "Danza Pétalo",
    "nameEn": "Petal Dance",
    "power": 120,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 81,
    "name": "Disparo Demora",
    "nameEn": "String Shot",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 82,
    "name": "Furia Dragón",
    "nameEn": "Dragon Rage",
    "power": 0,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 83,
    "name": "Giro Fuego",
    "nameEn": "Fire Spin",
    "power": 35,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 84,
    "name": "Impactrueno",
    "nameEn": "Thunder Shock",
    "power": 40,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 85,
    "name": "Rayo",
    "nameEn": "Thunderbolt",
    "power": 90,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 86,
    "name": "Onda Trueno",
    "nameEn": "Thunder Wave",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 87,
    "name": "Trueno",
    "nameEn": "Thunder",
    "power": 110,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 88,
    "name": "Lanzarrocas",
    "nameEn": "Rock Throw",
    "power": 50,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 89,
    "name": "Terremoto",
    "nameEn": "Earthquake",
    "power": 100,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 90,
    "name": "Fisura",
    "nameEn": "Fissure",
    "power": 0,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 91,
    "name": "Excavar",
    "nameEn": "Dig",
    "power": 80,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 92,
    "name": "Tóxico",
    "nameEn": "Toxic",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 93,
    "name": "Confusión",
    "nameEn": "Confusion",
    "power": 50,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 94,
    "name": "Psíquico",
    "nameEn": "Psychic",
    "power": 90,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 95,
    "name": "Hipnosis",
    "nameEn": "Hypnosis",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 96,
    "name": "Meditación",
    "nameEn": "Meditate",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 97,
    "name": "Agilidad",
    "nameEn": "Agility",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 98,
    "name": "Ataque Rápido",
    "nameEn": "Quick Attack",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 99,
    "name": "Furia",
    "nameEn": "Rage",
    "power": 20,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 100,
    "name": "Teletransporte",
    "nameEn": "Teleport",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 101,
    "name": "Tinieblas",
    "nameEn": "Night Shade",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 102,
    "name": "Mimético",
    "nameEn": "Mimic",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 103,
    "name": "Chirrido",
    "nameEn": "Screech",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 104,
    "name": "Doble Equipo",
    "nameEn": "Double Team",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 105,
    "name": "Recuperación",
    "nameEn": "Recover",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 106,
    "name": "Fortaleza",
    "nameEn": "Harden",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 107,
    "name": "Reducción",
    "nameEn": "Minimize",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 108,
    "name": "Pantalla de Humo",
    "nameEn": "Smokescreen",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 109,
    "name": "Rayo Confuso",
    "nameEn": "Confuse Ray",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 110,
    "name": "Refugio",
    "nameEn": "Withdraw",
    "power": 0,
    "type": "water",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 111,
    "name": "Rizo Defensa",
    "nameEn": "Defense Curl",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 112,
    "name": "Barrera",
    "nameEn": "Barrier",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 113,
    "name": "Pantalla de Luz",
    "nameEn": "Light Screen",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 114,
    "name": "Niebla",
    "nameEn": "Haze",
    "power": 0,
    "type": "ice",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 115,
    "name": "Reflejo",
    "nameEn": "Reflect",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 116,
    "name": "Foco Energía",
    "nameEn": "Focus Energy",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 117,
    "name": "Venganza",
    "nameEn": "Bide",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 118,
    "name": "Metrónomo",
    "nameEn": "Metronome",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 119,
    "name": "Espejo",
    "nameEn": "Mirror Move",
    "power": 0,
    "type": "flying",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 120,
    "name": "Autodestrucción",
    "nameEn": "Self-Destruct",
    "power": 200,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 121,
    "name": "Bomba Huevo",
    "nameEn": "Egg Bomb",
    "power": 100,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 122,
    "name": "Lengüetazo",
    "nameEn": "Lick",
    "power": 30,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 123,
    "name": "Polución",
    "nameEn": "Smog",
    "power": 30,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 124,
    "name": "Residuos",
    "nameEn": "Sludge",
    "power": 65,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 125,
    "name": "Hueso Palo",
    "nameEn": "Bone Club",
    "power": 65,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 126,
    "name": "Llamarada",
    "nameEn": "Fire Blast",
    "power": 110,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 127,
    "name": "Cascada",
    "nameEn": "Waterfall",
    "power": 80,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 128,
    "name": "Tenaza",
    "nameEn": "Clamp",
    "power": 35,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 129,
    "name": "Meteoros",
    "nameEn": "Swift",
    "power": 60,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 130,
    "name": "Cabezazo",
    "nameEn": "Skull Bash",
    "power": 130,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 131,
    "name": "Clavo Cañón",
    "nameEn": "Spike Cannon",
    "power": 20,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 132,
    "name": "Restricción",
    "nameEn": "Constrict",
    "power": 10,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 133,
    "name": "Amnesia",
    "nameEn": "Amnesia",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 134,
    "name": "Kinético",
    "nameEn": "Kinesis",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 135,
    "name": "Ovocuración",
    "nameEn": "Soft-Boiled",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 136,
    "name": "Pat. Salto Alta",
    "nameEn": "High Jump Kick",
    "power": 130,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 137,
    "name": "Deslumbrar",
    "nameEn": "Glare",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 138,
    "name": "Comesueños",
    "nameEn": "Dream Eater",
    "power": 100,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 139,
    "name": "Gas Venenoso",
    "nameEn": "Poison Gas",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 140,
    "name": "Bombardeo",
    "nameEn": "Barrage",
    "power": 15,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 141,
    "name": "Chupavidas",
    "nameEn": "Leech Life",
    "power": 80,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 142,
    "name": "Beso Amoroso",
    "nameEn": "Lovely Kiss",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 143,
    "name": "Ataque Aéreo",
    "nameEn": "Sky Attack",
    "power": 140,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 144,
    "name": "Transformación",
    "nameEn": "Transform",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 145,
    "name": "Burbuja",
    "nameEn": "Bubble",
    "power": 40,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 146,
    "name": "Puño Mareo",
    "nameEn": "Dizzy Punch",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 147,
    "name": "Espora",
    "nameEn": "Spore",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 148,
    "name": "Destello",
    "nameEn": "Flash",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 149,
    "name": "Psicoonda",
    "nameEn": "Psywave",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 150,
    "name": "Salpicadura",
    "nameEn": "Splash",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 151,
    "name": "Armadura Ácida",
    "nameEn": "Acid Armor",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 152,
    "name": "Martillazo",
    "nameEn": "Crabhammer",
    "power": 100,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 153,
    "name": "Explosión",
    "nameEn": "Explosion",
    "power": 250,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 154,
    "name": "Golpes Furia",
    "nameEn": "Fury Swipes",
    "power": 18,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 155,
    "name": "Huesomerang",
    "nameEn": "Bonemerang",
    "power": 50,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 156,
    "name": "Descanso",
    "nameEn": "Rest",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 157,
    "name": "Avalancha",
    "nameEn": "Rock Slide",
    "power": 75,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 158,
    "name": "Hipercolmillo",
    "nameEn": "Hyper Fang",
    "power": 80,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 159,
    "name": "Afilar",
    "nameEn": "Sharpen",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 160,
    "name": "Conversión",
    "nameEn": "Conversion",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 161,
    "name": "Triataque",
    "nameEn": "Tri Attack",
    "power": 80,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 162,
    "name": "Superdiente",
    "nameEn": "Super Fang",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 163,
    "name": "Cuchillada",
    "nameEn": "Slash",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 164,
    "name": "Sustituto",
    "nameEn": "Substitute",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 165,
    "name": "Forcejeo",
    "nameEn": "Struggle",
    "power": 50,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 166,
    "name": "Esquema",
    "nameEn": "Sketch",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 167,
    "name": "Triple Patada",
    "nameEn": "Triple Kick",
    "power": 10,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 168,
    "name": "Ladrón",
    "nameEn": "Thief",
    "power": 60,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 169,
    "name": "Telaraña",
    "nameEn": "Spider Web",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 170,
    "name": "Telépata",
    "nameEn": "Mind Reader",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 171,
    "name": "Pesadilla",
    "nameEn": "Nightmare",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 172,
    "name": "Rueda Fuego",
    "nameEn": "Flame Wheel",
    "power": 60,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 173,
    "name": "Ronquido",
    "nameEn": "Snore",
    "power": 50,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 174,
    "name": "Maldición",
    "nameEn": "Curse",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 175,
    "name": "Azote",
    "nameEn": "Flail",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 176,
    "name": "Conversión 2",
    "nameEn": "Conversion 2",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 177,
    "name": "Aerochorro",
    "nameEn": "Aeroblast",
    "power": 100,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 178,
    "name": "Esporagodón",
    "nameEn": "Cotton Spore",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 179,
    "name": "Inversión",
    "nameEn": "Reversal",
    "power": 0,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 180,
    "name": "Rencor",
    "nameEn": "Spite",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 181,
    "name": "Nieve Polvo",
    "nameEn": "Powder Snow",
    "power": 40,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 182,
    "name": "Protección",
    "nameEn": "Protect",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 183,
    "name": "Ultrapuño",
    "nameEn": "Mach Punch",
    "power": 40,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 184,
    "name": "Cara Susto",
    "nameEn": "Scary Face",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 185,
    "name": "Finta",
    "nameEn": "Feint Attack",
    "power": 60,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 186,
    "name": "Beso Dulce",
    "nameEn": "Sweet Kiss",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 187,
    "name": "Tambor",
    "nameEn": "Belly Drum",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 188,
    "name": "Bomba Lodo",
    "nameEn": "Sludge Bomb",
    "power": 90,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 189,
    "name": "Bofetón Lodo",
    "nameEn": "Mud-Slap",
    "power": 20,
    "type": "ground",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 190,
    "name": "Pulpocañón",
    "nameEn": "Octazooka",
    "power": 65,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 191,
    "name": "Púas",
    "nameEn": "Spikes",
    "power": 0,
    "type": "ground",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 192,
    "name": "Electrocañón",
    "nameEn": "Zap Cannon",
    "power": 120,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 193,
    "name": "Profecía",
    "nameEn": "Foresight",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 194,
    "name": "Mismo Destino",
    "nameEn": "Destiny Bond",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 195,
    "name": "Canto Mortal",
    "nameEn": "Perish Song",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 196,
    "name": "Viento Hielo",
    "nameEn": "Icy Wind",
    "power": 55,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 197,
    "name": "Detección",
    "nameEn": "Detect",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 198,
    "name": "Ataque Óseo",
    "nameEn": "Bone Rush",
    "power": 25,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 199,
    "name": "Fijar Blanco",
    "nameEn": "Lock-On",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 200,
    "name": "Enfado",
    "nameEn": "Outrage",
    "power": 120,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 201,
    "name": "Tormenta Arena",
    "nameEn": "Sandstorm",
    "power": 0,
    "type": "rock",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 202,
    "name": "Gigadrenado",
    "nameEn": "Giga Drain",
    "power": 75,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 203,
    "name": "Aguante",
    "nameEn": "Endure",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 204,
    "name": "Encanto",
    "nameEn": "Charm",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 205,
    "name": "Rodar",
    "nameEn": "Rollout",
    "power": 30,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 206,
    "name": "Falso Tortazo",
    "nameEn": "False Swipe",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 207,
    "name": "Contoneo",
    "nameEn": "Swagger",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 208,
    "name": "Batido",
    "nameEn": "Milk Drink",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 209,
    "name": "Chispa",
    "nameEn": "Spark",
    "power": 65,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 210,
    "name": "Corte Furia",
    "nameEn": "Fury Cutter",
    "power": 40,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 211,
    "name": "Ala de Acero",
    "nameEn": "Steel Wing",
    "power": 70,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 212,
    "name": "Mal de Ojo",
    "nameEn": "Mean Look",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 213,
    "name": "Atracción",
    "nameEn": "Attract",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 214,
    "name": "Sonámbulo",
    "nameEn": "Sleep Talk",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 215,
    "name": "Cascabel Cura",
    "nameEn": "Heal Bell",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 216,
    "name": "Retribución",
    "nameEn": "Return",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 217,
    "name": "Presente",
    "nameEn": "Present",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 218,
    "name": "Frustración",
    "nameEn": "Frustration",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 219,
    "name": "Velo Sagrado",
    "nameEn": "Safeguard",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 220,
    "name": "Divide Dolor",
    "nameEn": "Pain Split",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 221,
    "name": "Fuego Sagrado",
    "nameEn": "Sacred Fire",
    "power": 100,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 222,
    "name": "Magnitud",
    "nameEn": "Magnitude",
    "power": 0,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 223,
    "name": "Puño Dinámico",
    "nameEn": "Dynamic Punch",
    "power": 100,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 224,
    "name": "Megacuerno",
    "nameEn": "Megahorn",
    "power": 120,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 225,
    "name": "Dragoaliento",
    "nameEn": "Dragon Breath",
    "power": 60,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 226,
    "name": "Relevo",
    "nameEn": "Baton Pass",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 227,
    "name": "Otra Vez",
    "nameEn": "Encore",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 228,
    "name": "Persecución",
    "nameEn": "Pursuit",
    "power": 40,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 229,
    "name": "Giro Rápido",
    "nameEn": "Rapid Spin",
    "power": 50,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 230,
    "name": "Dulce Aroma",
    "nameEn": "Sweet Scent",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 231,
    "name": "Cola Férrea",
    "nameEn": "Iron Tail",
    "power": 100,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 232,
    "name": "Garra Metal",
    "nameEn": "Metal Claw",
    "power": 50,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 233,
    "name": "Llave Vital",
    "nameEn": "Vital Throw",
    "power": 70,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 234,
    "name": "Sol Matinal",
    "nameEn": "Morning Sun",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 235,
    "name": "Fotosíntesis",
    "nameEn": "Synthesis",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 236,
    "name": "Luz Lunar",
    "nameEn": "Moonlight",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 237,
    "name": "Poder Oculto",
    "nameEn": "Hidden Power Water",
    "power": 60,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 238,
    "name": "Tajo Cruzado",
    "nameEn": "Cross Chop",
    "power": 100,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 239,
    "name": "Ciclón",
    "nameEn": "Twister",
    "power": 40,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 240,
    "name": "Danza Lluvia",
    "nameEn": "Rain Dance",
    "power": 0,
    "type": "water",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 241,
    "name": "Día Soleado",
    "nameEn": "Sunny Day",
    "power": 0,
    "type": "fire",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 242,
    "name": "Triturar",
    "nameEn": "Crunch",
    "power": 80,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 243,
    "name": "Manto Espejo",
    "nameEn": "Mirror Coat",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 244,
    "name": "Autosugestión",
    "nameEn": "Psych Up",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 245,
    "name": "Veloc. Extrema",
    "nameEn": "Extreme Speed",
    "power": 80,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 246,
    "name": "Poder Pasado",
    "nameEn": "Ancient Power",
    "power": 60,
    "type": "rock",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 247,
    "name": "Bola Sombra",
    "nameEn": "Shadow Ball",
    "power": 80,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 248,
    "name": "Premonición",
    "nameEn": "Future Sight",
    "power": 120,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 249,
    "name": "Golpe Roca",
    "nameEn": "Rock Smash",
    "power": 40,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 250,
    "name": "Torbellino",
    "nameEn": "Whirlpool",
    "power": 35,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 251,
    "name": "Paliza",
    "nameEn": "Beat Up",
    "power": 0,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 252,
    "name": "Sorpresa",
    "nameEn": "Fake Out",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 253,
    "name": "Alboroto",
    "nameEn": "Uproar",
    "power": 90,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 254,
    "name": "Reserva",
    "nameEn": "Stockpile",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 255,
    "name": "Escupir",
    "nameEn": "Spit Up",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 256,
    "name": "Tragar",
    "nameEn": "Swallow",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 257,
    "name": "Onda Ígnea",
    "nameEn": "Heat Wave",
    "power": 95,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 258,
    "name": "Granizo",
    "nameEn": "Hail",
    "power": 0,
    "type": "ice",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 259,
    "name": "Tormento",
    "nameEn": "Torment",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 260,
    "name": "Camelo",
    "nameEn": "Flatter",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 261,
    "name": "Fuego Fatuo",
    "nameEn": "Will-O-Wisp",
    "power": 0,
    "type": "fire",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 262,
    "name": "Legado",
    "nameEn": "Memento",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 263,
    "name": "Imagen",
    "nameEn": "Facade",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 264,
    "name": "Puño Certero",
    "nameEn": "Focus Punch",
    "power": 150,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 265,
    "name": "Estímulo",
    "nameEn": "Smelling Salts",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 266,
    "name": "Señuelo",
    "nameEn": "Follow Me",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 267,
    "name": "Adaptación",
    "nameEn": "Nature Power",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 268,
    "name": "Carga",
    "nameEn": "Charge",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 269,
    "name": "Mofa",
    "nameEn": "Taunt",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 270,
    "name": "Refuerzo",
    "nameEn": "Helping Hand",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 271,
    "name": "Truco",
    "nameEn": "Trick",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 272,
    "name": "Imitación",
    "nameEn": "Role Play",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 273,
    "name": "Deseo",
    "nameEn": "Wish",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 274,
    "name": "Ayuda",
    "nameEn": "Assist",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 275,
    "name": "Arraigo",
    "nameEn": "Ingrain",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 276,
    "name": "Fuerza Bruta",
    "nameEn": "Superpower",
    "power": 120,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 277,
    "name": "Capa Mágica",
    "nameEn": "Magic Coat",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 278,
    "name": "Reciclaje",
    "nameEn": "Recycle",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 279,
    "name": "Desquite",
    "nameEn": "Revenge",
    "power": 60,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 280,
    "name": "Demolición",
    "nameEn": "Brick Break",
    "power": 75,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 281,
    "name": "Bostezo",
    "nameEn": "Yawn",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 282,
    "name": "Desarme",
    "nameEn": "Knock Off",
    "power": 65,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 283,
    "name": "Esfuerzo",
    "nameEn": "Endeavor",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 284,
    "name": "Estallido",
    "nameEn": "Eruption",
    "power": 150,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 285,
    "name": "Intercambio",
    "nameEn": "Skill Swap",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 286,
    "name": "Sellar",
    "nameEn": "Imprison",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 287,
    "name": "Alivio",
    "nameEn": "Refresh",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 288,
    "name": "Rabia",
    "nameEn": "Grudge",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 289,
    "name": "Robo",
    "nameEn": "Snatch",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 290,
    "name": "Daño Secreto",
    "nameEn": "Secret Power",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 291,
    "name": "Buceo",
    "nameEn": "Dive",
    "power": 80,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 292,
    "name": "Empujón",
    "nameEn": "Arm Thrust",
    "power": 15,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 293,
    "name": "Camuflaje",
    "nameEn": "Camouflage",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 294,
    "name": "Luminicola",
    "nameEn": "Tail Glow",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 295,
    "name": "Resplandor",
    "nameEn": "Luster Purge",
    "power": 95,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 296,
    "name": "Bola Neblina",
    "nameEn": "Mist Ball",
    "power": 95,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 297,
    "name": "Danza Pluma",
    "nameEn": "Feather Dance",
    "power": 0,
    "type": "flying",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 298,
    "name": "Danza Caos",
    "nameEn": "Teeter Dance",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 299,
    "name": "Patada Ígnea",
    "nameEn": "Blaze Kick",
    "power": 85,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 300,
    "name": "Chapoteo Lodo",
    "nameEn": "Mud Sport",
    "power": 0,
    "type": "ground",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 301,
    "name": "Bola Hielo",
    "nameEn": "Ice Ball",
    "power": 30,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 302,
    "name": "Brazo Pincho",
    "nameEn": "Needle Arm",
    "power": 60,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 303,
    "name": "Relajo",
    "nameEn": "Slack Off",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 304,
    "name": "Vozarrón",
    "nameEn": "Hyper Voice",
    "power": 90,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 305,
    "name": "Colmillo Veneno",
    "nameEn": "Poison Fang",
    "power": 50,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 306,
    "name": "Garra Brutal",
    "nameEn": "Crush Claw",
    "power": 75,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 307,
    "name": "Anillo Ígneo",
    "nameEn": "Blast Burn",
    "power": 150,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 308,
    "name": "Hidrocañón",
    "nameEn": "Hydro Cannon",
    "power": 150,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 309,
    "name": "Puño Meteoro",
    "nameEn": "Meteor Mash",
    "power": 90,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 310,
    "name": "Impresionar",
    "nameEn": "Astonish",
    "power": 30,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 311,
    "name": "Meteorobola",
    "nameEn": "Weather Ball",
    "power": 50,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 312,
    "name": "Aromaterapia",
    "nameEn": "Aromatherapy",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 313,
    "name": "Llanto Falso",
    "nameEn": "Fake Tears",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 314,
    "name": "Aire Afilado",
    "nameEn": "Air Cutter",
    "power": 60,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 315,
    "name": "Sofoco",
    "nameEn": "Overheat",
    "power": 130,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 316,
    "name": "Rastreo",
    "nameEn": "Odor Sleuth",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 317,
    "name": "Tumba Rocas",
    "nameEn": "Rock Tomb",
    "power": 60,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 318,
    "name": "Viento Plata",
    "nameEn": "Silver Wind",
    "power": 60,
    "type": "bug",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 319,
    "name": "Eco Metálico",
    "nameEn": "Metal Sound",
    "power": 0,
    "type": "steel",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 320,
    "name": "Silbato",
    "nameEn": "Grass Whistle",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 321,
    "name": "Cosquillas",
    "nameEn": "Tickle",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 322,
    "name": "Masa Cósmica",
    "nameEn": "Cosmic Power",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 323,
    "name": "Salpicar",
    "nameEn": "Water Spout",
    "power": 150,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 324,
    "name": "Rayo Señal",
    "nameEn": "Signal Beam",
    "power": 75,
    "type": "bug",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 325,
    "name": "Puño Sombra",
    "nameEn": "Shadow Punch",
    "power": 60,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 326,
    "name": "Paranormal",
    "nameEn": "Extrasensory",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 327,
    "name": "Gancho Alto",
    "nameEn": "Sky Uppercut",
    "power": 85,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 328,
    "name": "Bucle Arena",
    "nameEn": "Sand Tomb",
    "power": 35,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 329,
    "name": "Frío Polar",
    "nameEn": "Sheer Cold",
    "power": 0,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 330,
    "name": "Agua Lodosa",
    "nameEn": "Muddy Water",
    "power": 90,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 331,
    "name": "Semilladora",
    "nameEn": "Bullet Seed",
    "power": 25,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 332,
    "name": "Golpe Aéreo",
    "nameEn": "Aerial Ace",
    "power": 60,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 333,
    "name": "Carámbano",
    "nameEn": "Icicle Spear",
    "power": 25,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 334,
    "name": "Defensa Férrea",
    "nameEn": "Iron Defense",
    "power": 0,
    "type": "steel",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 335,
    "name": "Bloqueo",
    "nameEn": "Block",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 336,
    "name": "Aullido",
    "nameEn": "Howl",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 337,
    "name": "Garra Dragón",
    "nameEn": "Dragon Claw",
    "power": 80,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 338,
    "name": "Planta Feroz",
    "nameEn": "Frenzy Plant",
    "power": 150,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 339,
    "name": "Corpulencia",
    "nameEn": "Bulk Up",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 340,
    "name": "Bote",
    "nameEn": "Bounce",
    "power": 85,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 341,
    "name": "Disparo Lodo",
    "nameEn": "Mud Shot",
    "power": 55,
    "type": "ground",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 342,
    "name": "Cola Veneno",
    "nameEn": "Poison Tail",
    "power": 50,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 343,
    "name": "Antojo",
    "nameEn": "Covet",
    "power": 60,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 344,
    "name": "Placaje Eléc",
    "nameEn": "Volt Tackle",
    "power": 120,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 345,
    "name": "Hoja Mágica",
    "nameEn": "Magical Leaf",
    "power": 60,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 346,
    "name": "Hidrochorro",
    "nameEn": "Water Sport",
    "power": 0,
    "type": "water",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 347,
    "name": "Paz Mental",
    "nameEn": "Calm Mind",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 348,
    "name": "Hoja Aguda",
    "nameEn": "Leaf Blade",
    "power": 90,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 349,
    "name": "Danza Dragón",
    "nameEn": "Dragon Dance",
    "power": 0,
    "type": "dragon",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 350,
    "name": "Pedrada",
    "nameEn": "Rock Blast",
    "power": 25,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 351,
    "name": "Onda Voltio",
    "nameEn": "Shock Wave",
    "power": 60,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 352,
    "name": "Hidropulso",
    "nameEn": "Water Pulse",
    "power": 60,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 353,
    "name": "Deseo Oculto",
    "nameEn": "Doom Desire",
    "power": 140,
    "type": "steel",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 354,
    "name": "Psicoataque",
    "nameEn": "Psycho Boost",
    "power": 140,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 355,
    "name": "Respiro",
    "nameEn": "Roost",
    "power": 0,
    "type": "flying",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 356,
    "name": "Gravedad",
    "nameEn": "Gravity",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 357,
    "name": "Gran Ojo",
    "nameEn": "Miracle Eye",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 358,
    "name": "Espabila",
    "nameEn": "Wake-Up Slap",
    "power": 70,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 359,
    "name": "Machada",
    "nameEn": "Hammer Arm",
    "power": 100,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 360,
    "name": "Giro Bola",
    "nameEn": "Gyro Ball",
    "power": 0,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 361,
    "name": "Deseo Cura",
    "nameEn": "Healing Wish",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 362,
    "name": "Salmuera",
    "nameEn": "Brine",
    "power": 65,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 363,
    "name": "Don Natural",
    "nameEn": "Natural Gift",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 364,
    "name": "Amago",
    "nameEn": "Feint",
    "power": 30,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 365,
    "name": "Picoteo",
    "nameEn": "Pluck",
    "power": 60,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 366,
    "name": "Viento Afín",
    "nameEn": "Tailwind",
    "power": 0,
    "type": "flying",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 367,
    "name": "Acupresión",
    "nameEn": "Acupressure",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 368,
    "name": "Represión Metal",
    "nameEn": "Metal Burst",
    "power": 0,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 369,
    "name": "Ida y Vuelta",
    "nameEn": "U-turn",
    "power": 70,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 370,
    "name": "A Bocajarro",
    "nameEn": "Close Combat",
    "power": 120,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 371,
    "name": "Vendetta",
    "nameEn": "Payback",
    "power": 50,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 372,
    "name": "Buena Baza",
    "nameEn": "Assurance",
    "power": 60,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 373,
    "name": "Embargo",
    "nameEn": "Embargo",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 374,
    "name": "Lanzamiento",
    "nameEn": "Fling",
    "power": 0,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 375,
    "name": "Psicocambio",
    "nameEn": "Psycho Shift",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 376,
    "name": "As Oculto",
    "nameEn": "Trump Card",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 377,
    "name": "Anticura",
    "nameEn": "Heal Block",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 378,
    "name": "Estrujón",
    "nameEn": "Wring Out",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 379,
    "name": "Truco Fuerza",
    "nameEn": "Power Trick",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 380,
    "name": "Bilis",
    "nameEn": "Gastro Acid",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 381,
    "name": "Conjuro",
    "nameEn": "Lucky Chant",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 382,
    "name": "Yo Primero",
    "nameEn": "Me First",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 383,
    "name": "Copión",
    "nameEn": "Copycat",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 384,
    "name": "Cambiafuerza",
    "nameEn": "Power Swap",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 385,
    "name": "Cambiadefensa",
    "nameEn": "Guard Swap",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 386,
    "name": "Castigo",
    "nameEn": "Punishment",
    "power": 0,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 387,
    "name": "Última Baza",
    "nameEn": "Last Resort",
    "power": 140,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 388,
    "name": "Abatidoras",
    "nameEn": "Worry Seed",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 389,
    "name": "Golpe Bajo",
    "nameEn": "Sucker Punch",
    "power": 70,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 390,
    "name": "Púas Tóxicas",
    "nameEn": "Toxic Spikes",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 391,
    "name": "Cambiaalmas",
    "nameEn": "Heart Swap",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 392,
    "name": "Acua Aro",
    "nameEn": "Aqua Ring",
    "power": 0,
    "type": "water",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 393,
    "name": "Levitón",
    "nameEn": "Magnet Rise",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 394,
    "name": "Envite Ígneo",
    "nameEn": "Flare Blitz",
    "power": 120,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 395,
    "name": "Palmeo",
    "nameEn": "Force Palm",
    "power": 60,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 396,
    "name": "Esfera Aural",
    "nameEn": "Aura Sphere",
    "power": 80,
    "type": "fighting",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 397,
    "name": "Pulimento",
    "nameEn": "Rock Polish",
    "power": 0,
    "type": "rock",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 398,
    "name": "Puya Nociva",
    "nameEn": "Poison Jab",
    "power": 80,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 399,
    "name": "Pulso Umbrío",
    "nameEn": "Dark Pulse",
    "power": 80,
    "type": "dark",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 400,
    "name": "Tajo Umbrío",
    "nameEn": "Night Slash",
    "power": 70,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 401,
    "name": "Acua Cola",
    "nameEn": "Aqua Tail",
    "power": 90,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 402,
    "name": "Bomba Germen",
    "nameEn": "Seed Bomb",
    "power": 80,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 403,
    "name": "Tajo Aéreo",
    "nameEn": "Air Slash",
    "power": 75,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 404,
    "name": "Tijera X",
    "nameEn": "X-Scissor",
    "power": 80,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 405,
    "name": "Zumbido",
    "nameEn": "Bug Buzz",
    "power": 90,
    "type": "bug",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 406,
    "name": "Pulso Dragón",
    "nameEn": "Dragon Pulse",
    "power": 85,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 407,
    "name": "Carga Dragón",
    "nameEn": "Dragon Rush",
    "power": 100,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 408,
    "name": "Joya de Luz",
    "nameEn": "Power Gem",
    "power": 80,
    "type": "rock",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 409,
    "name": "Puño Drenaje",
    "nameEn": "Drain Punch",
    "power": 75,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 410,
    "name": "Onda Vacío",
    "nameEn": "Vacuum Wave",
    "power": 40,
    "type": "fighting",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 411,
    "name": "Onda Certera",
    "nameEn": "Focus Blast",
    "power": 120,
    "type": "fighting",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 412,
    "name": "Energibola",
    "nameEn": "Energy Ball",
    "power": 90,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 413,
    "name": "Pájaro Osado",
    "nameEn": "Brave Bird",
    "power": 120,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 414,
    "name": "Tierra Viva",
    "nameEn": "Earth Power",
    "power": 90,
    "type": "ground",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 415,
    "name": "Trapicheo",
    "nameEn": "Switcheroo",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 416,
    "name": "Gigaimpacto",
    "nameEn": "Giga Impact",
    "power": 150,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 417,
    "name": "Maquinación",
    "nameEn": "Nasty Plot",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 418,
    "name": "Puño Bala",
    "nameEn": "Bullet Punch",
    "power": 40,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 419,
    "name": "Alud",
    "nameEn": "Avalanche",
    "power": 60,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 420,
    "name": "Esquirla Helada",
    "nameEn": "Ice Shard",
    "power": 40,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 421,
    "name": "Garra Umbría",
    "nameEn": "Shadow Claw",
    "power": 70,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 422,
    "name": "Colmillo Rayo",
    "nameEn": "Thunder Fang",
    "power": 65,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 423,
    "name": "Colmillo Hielo",
    "nameEn": "Ice Fang",
    "power": 65,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 424,
    "name": "Colmillo Ígneo",
    "nameEn": "Fire Fang",
    "power": 65,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 425,
    "name": "Sombra Vil",
    "nameEn": "Shadow Sneak",
    "power": 40,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 426,
    "name": "Bomba Fango",
    "nameEn": "Mud Bomb",
    "power": 65,
    "type": "ground",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 427,
    "name": "Psicocorte",
    "nameEn": "Psycho Cut",
    "power": 70,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 428,
    "name": "Cabezazo Zen",
    "nameEn": "Zen Headbutt",
    "power": 80,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 429,
    "name": "Disparo Espejo",
    "nameEn": "Mirror Shot",
    "power": 65,
    "type": "steel",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 430,
    "name": "Cañón Resplandor",
    "nameEn": "Flash Cannon",
    "power": 80,
    "type": "steel",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 431,
    "name": "Treparrocas",
    "nameEn": "Rock Climb",
    "power": 90,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 432,
    "name": "Despejar",
    "nameEn": "Defog",
    "power": 0,
    "type": "flying",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 433,
    "name": "Espacio Raro",
    "nameEn": "Trick Room",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 434,
    "name": "Cometa Draco",
    "nameEn": "Draco Meteor",
    "power": 130,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 435,
    "name": "Chispazo",
    "nameEn": "Discharge",
    "power": 80,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 436,
    "name": "Humareda",
    "nameEn": "Lava Plume",
    "power": 80,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 437,
    "name": "Lluevehojas",
    "nameEn": "Leaf Storm",
    "power": 130,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 438,
    "name": "Latigazo",
    "nameEn": "Power Whip",
    "power": 120,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 439,
    "name": "Romperrocas",
    "nameEn": "Rock Wrecker",
    "power": 150,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 440,
    "name": "Veneno X",
    "nameEn": "Cross Poison",
    "power": 70,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 441,
    "name": "Lanzamugre",
    "nameEn": "Gunk Shot",
    "power": 120,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 442,
    "name": "Cabeza de Hierro",
    "nameEn": "Iron Head",
    "power": 80,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 443,
    "name": "Bomba Imán",
    "nameEn": "Magnet Bomb",
    "power": 60,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 444,
    "name": "Roca Afilada",
    "nameEn": "Stone Edge",
    "power": 100,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 445,
    "name": "Seducción",
    "nameEn": "Captivate",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 446,
    "name": "Trampa Rocas",
    "nameEn": "Stealth Rock",
    "power": 0,
    "type": "rock",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 447,
    "name": "Hierba Lazo",
    "nameEn": "Grass Knot",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 448,
    "name": "Cháchara",
    "nameEn": "Chatter",
    "power": 65,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 449,
    "name": "Sentencia",
    "nameEn": "Judgment",
    "power": 100,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 450,
    "name": "Picadura",
    "nameEn": "Bug Bite",
    "power": 60,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 451,
    "name": "Rayo Carga",
    "nameEn": "Charge Beam",
    "power": 50,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 452,
    "name": "Mazazo",
    "nameEn": "Wood Hammer",
    "power": 120,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 453,
    "name": "Acua Jet",
    "nameEn": "Aqua Jet",
    "power": 40,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 454,
    "name": "Al Ataque",
    "nameEn": "Attack Order",
    "power": 90,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 455,
    "name": "A Defender",
    "nameEn": "Defend Order",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 456,
    "name": "Auxilio",
    "nameEn": "Heal Order",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 457,
    "name": "Testarazo",
    "nameEn": "Head Smash",
    "power": 150,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 458,
    "name": "Doble Golpe",
    "nameEn": "Double Hit",
    "power": 35,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 459,
    "name": "Distorsión",
    "nameEn": "Roar of Time",
    "power": 150,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 460,
    "name": "Corte Vacío",
    "nameEn": "Spacial Rend",
    "power": 100,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 461,
    "name": "Danza Lunar",
    "nameEn": "Lunar Dance",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 462,
    "name": "Agarrón",
    "nameEn": "Crush Grip",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 463,
    "name": "Lluvia Ígnea",
    "nameEn": "Magma Storm",
    "power": 100,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 464,
    "name": "Brecha Negra",
    "nameEn": "Dark Void",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 465,
    "name": "Fulgor Semilla",
    "nameEn": "Seed Flare",
    "power": 120,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 466,
    "name": "Viento Aciago",
    "nameEn": "Ominous Wind",
    "power": 60,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 467,
    "name": "Golpe Umbrío",
    "nameEn": "Shadow Force",
    "power": 120,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 468,
    "name": "Afilagarras",
    "nameEn": "Hone Claws",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 469,
    "name": "Vasta Guardia",
    "nameEn": "Wide Guard",
    "power": 0,
    "type": "rock",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 470,
    "name": "Isoguardia",
    "nameEn": "Guard Split",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 471,
    "name": "Isofuerza",
    "nameEn": "Power Split",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 472,
    "name": "Zona Extraña",
    "nameEn": "Wonder Room",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 473,
    "name": "Psicocarga",
    "nameEn": "Psyshock",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 474,
    "name": "Carga Tóxica",
    "nameEn": "Venoshock",
    "power": 65,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 475,
    "name": "Aligerar",
    "nameEn": "Autotomize",
    "power": 0,
    "type": "steel",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 476,
    "name": "Polvo Ira",
    "nameEn": "Rage Powder",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 477,
    "name": "Telequinesis",
    "nameEn": "Telekinesis",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 478,
    "name": "Zona Mágica",
    "nameEn": "Magic Room",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 479,
    "name": "Antiaéreo",
    "nameEn": "Smack Down",
    "power": 50,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 480,
    "name": "Llave Corsé",
    "nameEn": "Storm Throw",
    "power": 60,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 481,
    "name": "Pirotecnia",
    "nameEn": "Flame Burst",
    "power": 70,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 482,
    "name": "Onda Tóxica",
    "nameEn": "Sludge Wave",
    "power": 95,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 483,
    "name": "Danza Aleteo",
    "nameEn": "Quiver Dance",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 484,
    "name": "Cuerpo Pesado",
    "nameEn": "Heavy Slam",
    "power": 0,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 485,
    "name": "Sincrorruido",
    "nameEn": "Synchronoise",
    "power": 120,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 486,
    "name": "Bola Voltio",
    "nameEn": "Electro Ball",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 487,
    "name": "Empapar",
    "nameEn": "Soak",
    "power": 0,
    "type": "water",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 488,
    "name": "Nitrocarga",
    "nameEn": "Flame Charge",
    "power": 50,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 489,
    "name": "Enrosque",
    "nameEn": "Coil",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 490,
    "name": "Puntapié",
    "nameEn": "Low Sweep",
    "power": 65,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 491,
    "name": "Bomba Ácida",
    "nameEn": "Acid Spray",
    "power": 40,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 492,
    "name": "Juego Sucio",
    "nameEn": "Foul Play",
    "power": 95,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 493,
    "name": "Onda Simple",
    "nameEn": "Simple Beam",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 494,
    "name": "Danza Amiga",
    "nameEn": "Entrainment",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 495,
    "name": "Cede Paso",
    "nameEn": "After You",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 496,
    "name": "Canon",
    "nameEn": "Round",
    "power": 60,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 497,
    "name": "Eco Voz",
    "nameEn": "Echoed Voice",
    "power": 40,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 498,
    "name": "Guardia Baja",
    "nameEn": "Chip Away",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 499,
    "name": "Niebla Clara",
    "nameEn": "Clear Smog",
    "power": 50,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 500,
    "name": "Poder Reserva",
    "nameEn": "Stored Power",
    "power": 20,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 501,
    "name": "Anticipo",
    "nameEn": "Quick Guard",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 502,
    "name": "Cambio de Banda",
    "nameEn": "Ally Switch",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 503,
    "name": "Escaldar",
    "nameEn": "Scald",
    "power": 80,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 504,
    "name": "Rompecoraza",
    "nameEn": "Shell Smash",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 505,
    "name": "Pulso Cura",
    "nameEn": "Heal Pulse",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 506,
    "name": "Infortunio",
    "nameEn": "Hex",
    "power": 65,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 507,
    "name": "Caída Libre",
    "nameEn": "Sky Drop",
    "power": 60,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 508,
    "name": "Cambio de Marcha",
    "nameEn": "Shift Gear",
    "power": 0,
    "type": "steel",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 509,
    "name": "Llave Giro",
    "nameEn": "Circle Throw",
    "power": 60,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 510,
    "name": "Calcinación",
    "nameEn": "Incinerate",
    "power": 60,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 511,
    "name": "Último Lugar",
    "nameEn": "Quash",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 512,
    "name": "Acróbata",
    "nameEn": "Acrobatics",
    "power": 55,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 513,
    "name": "Clonatipo",
    "nameEn": "Reflect Type",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 514,
    "name": "Represalia",
    "nameEn": "Retaliate",
    "power": 70,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 515,
    "name": "Sacrificio",
    "nameEn": "Final Gambit",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 516,
    "name": "Ofrenda",
    "nameEn": "Bestow",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 517,
    "name": "Infierno",
    "nameEn": "Inferno",
    "power": 100,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 518,
    "name": "Voto Agua",
    "nameEn": "Water Pledge",
    "power": 80,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 519,
    "name": "Voto Fuego",
    "nameEn": "Fire Pledge",
    "power": 80,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 520,
    "name": "Voto Planta",
    "nameEn": "Grass Pledge",
    "power": 80,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 521,
    "name": "Voltiocambio",
    "nameEn": "Volt Switch",
    "power": 70,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 522,
    "name": "Estoicismo",
    "nameEn": "Struggle Bug",
    "power": 50,
    "type": "bug",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 523,
    "name": "Terratemblor",
    "nameEn": "Bulldoze",
    "power": 60,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 524,
    "name": "Vaho Gélido",
    "nameEn": "Frost Breath",
    "power": 60,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 525,
    "name": "Cola Dragón",
    "nameEn": "Dragon Tail",
    "power": 60,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 526,
    "name": "Avivar",
    "nameEn": "Work Up",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 527,
    "name": "Electrotela",
    "nameEn": "Electroweb",
    "power": 55,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 528,
    "name": "Voltio Cruel",
    "nameEn": "Wild Charge",
    "power": 90,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 529,
    "name": "Taladradora",
    "nameEn": "Drill Run",
    "power": 80,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 530,
    "name": "Golpe Bis",
    "nameEn": "Dual Chop",
    "power": 40,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 531,
    "name": "Arrumaco",
    "nameEn": "Heart Stamp",
    "power": 60,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 532,
    "name": "Asta Drenaje",
    "nameEn": "Horn Leech",
    "power": 75,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 533,
    "name": "Espada Santa",
    "nameEn": "Sacred Sword",
    "power": 90,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 534,
    "name": "Concha Filo",
    "nameEn": "Razor Shell",
    "power": 75,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 535,
    "name": "Golpe Calor",
    "nameEn": "Heat Crash",
    "power": 0,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 536,
    "name": "Ciclón de Hojas",
    "nameEn": "Leaf Tornado",
    "power": 65,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 537,
    "name": "Rodillo de Púas",
    "nameEn": "Steamroller",
    "power": 65,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 538,
    "name": "Rizo Algodón",
    "nameEn": "Cotton Guard",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 539,
    "name": "Pulso Noche",
    "nameEn": "Night Daze",
    "power": 85,
    "type": "dark",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 540,
    "name": "Onda Mental",
    "nameEn": "Psystrike",
    "power": 100,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 541,
    "name": "Plumerazo",
    "nameEn": "Tail Slap",
    "power": 25,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 542,
    "name": "Vendaval",
    "nameEn": "Hurricane",
    "power": 110,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 543,
    "name": "Ariete",
    "nameEn": "Head Charge",
    "power": 120,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 544,
    "name": "Rueda Doble",
    "nameEn": "Gear Grind",
    "power": 50,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 545,
    "name": "Bomba Ígnea",
    "nameEn": "Searing Shot",
    "power": 100,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 546,
    "name": "Tecno Shock",
    "nameEn": "Techno Blast",
    "power": 120,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 547,
    "name": "Canto Arcaico",
    "nameEn": "Relic Song",
    "power": 75,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 548,
    "name": "Sable Místico",
    "nameEn": "Secret Sword",
    "power": 85,
    "type": "fighting",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 549,
    "name": "Mundo Gélido",
    "nameEn": "Glaciate",
    "power": 65,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 550,
    "name": "Ataque Fulgor",
    "nameEn": "Bolt Strike",
    "power": 130,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 551,
    "name": "Llama Azul",
    "nameEn": "Blue Flare",
    "power": 130,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 552,
    "name": "Danza Llama",
    "nameEn": "Fiery Dance",
    "power": 80,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 553,
    "name": "Rayo Gélido",
    "nameEn": "Freeze Shock",
    "power": 140,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 554,
    "name": "Llama Gélida",
    "nameEn": "Ice Burn",
    "power": 140,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 555,
    "name": "Alarido",
    "nameEn": "Snarl",
    "power": 55,
    "type": "dark",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 556,
    "name": "Chuzos",
    "nameEn": "Icicle Crash",
    "power": 85,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 557,
    "name": "V de Fuego",
    "nameEn": "V-create",
    "power": 180,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 558,
    "name": "Llama Fusión",
    "nameEn": "Fusion Flare",
    "power": 100,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 559,
    "name": "Rayo Fusión",
    "nameEn": "Fusion Bolt",
    "power": 100,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 560,
    "name": "Plancha Voladora",
    "nameEn": "Flying Press",
    "power": 100,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 561,
    "name": "Escudo Tatami",
    "nameEn": "Mat Block",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 562,
    "name": "Eructo",
    "nameEn": "Belch",
    "power": 120,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 563,
    "name": "Fertilizante",
    "nameEn": "Rototiller",
    "power": 0,
    "type": "ground",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 564,
    "name": "Red Viscosa",
    "nameEn": "Sticky Web",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 565,
    "name": "Aguijón Letal",
    "nameEn": "Fell Stinger",
    "power": 50,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 566,
    "name": "Golpe Fantasma",
    "nameEn": "Phantom Force",
    "power": 90,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 567,
    "name": "Halloween",
    "nameEn": "Trick-or-Treat",
    "power": 0,
    "type": "ghost",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 568,
    "name": "Rugido de Guerra",
    "nameEn": "Noble Roar",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 569,
    "name": "Cortina Plasma",
    "nameEn": "Ion Deluge",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 570,
    "name": "Carga Parábola",
    "nameEn": "Parabolic Charge",
    "power": 65,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 571,
    "name": "Condena Silvana",
    "nameEn": "Forest's Curse",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 572,
    "name": "Tormenta Floral",
    "nameEn": "Petal Blizzard",
    "power": 90,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 573,
    "name": "Liofilización",
    "nameEn": "Freeze-Dry",
    "power": 70,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 574,
    "name": "Voz Cautivadora",
    "nameEn": "Disarming Voice",
    "power": 40,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 575,
    "name": "Última Palabra",
    "nameEn": "Parting Shot",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 576,
    "name": "Reversión",
    "nameEn": "Topsy-Turvy",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 577,
    "name": "Beso Drenaje",
    "nameEn": "Draining Kiss",
    "power": 50,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 578,
    "name": "Truco Defensa",
    "nameEn": "Crafty Shield",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 579,
    "name": "Defensa Floral",
    "nameEn": "Flower Shield",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 580,
    "name": "Campo de Hierba",
    "nameEn": "Grassy Terrain",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 581,
    "name": "Campo de Niebla",
    "nameEn": "Misty Terrain",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 582,
    "name": "Electrificación",
    "nameEn": "Electrify",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 583,
    "name": "Carantoña",
    "nameEn": "Play Rough",
    "power": 90,
    "type": "fairy",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 584,
    "name": "Viento Feérico",
    "nameEn": "Fairy Wind",
    "power": 40,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 585,
    "name": "Fuerza Lunar",
    "nameEn": "Moonblast",
    "power": 95,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 586,
    "name": "Estruendo",
    "nameEn": "Boomburst",
    "power": 140,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 587,
    "name": "Cerrojo Feérico",
    "nameEn": "Fairy Lock",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 588,
    "name": "Escudo Real",
    "nameEn": "King's Shield",
    "power": 0,
    "type": "steel",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 589,
    "name": "Camaradería",
    "nameEn": "Play Nice",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 590,
    "name": "Confidencia",
    "nameEn": "Confide",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 591,
    "name": "Torm. Diamantes",
    "nameEn": "Diamond Storm",
    "power": 100,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 592,
    "name": "Chorro de Vapor",
    "nameEn": "Steam Eruption",
    "power": 110,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 593,
    "name": "Paso Dimensional",
    "nameEn": "Hyperspace Hole",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 594,
    "name": "Shuriken de Agua",
    "nameEn": "Water Shuriken",
    "power": 15,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 595,
    "name": "Llama Embrujada",
    "nameEn": "Mystical Fire",
    "power": 75,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 596,
    "name": "Barrera Espinosa",
    "nameEn": "Spiky Shield",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 597,
    "name": "Niebla Aromática",
    "nameEn": "Aromatic Mist",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 598,
    "name": "Onda Anómala",
    "nameEn": "Eerie Impulse",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 599,
    "name": "Trampa Venenosa",
    "nameEn": "Venom Drench",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 600,
    "name": "Polvo Explosivo",
    "nameEn": "Powder",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 601,
    "name": "Geocontrol",
    "nameEn": "Geomancy",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 602,
    "name": "Aura Magnética",
    "nameEn": "Magnetic Flux",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 603,
    "name": "Paga Extra",
    "nameEn": "Happy Hour",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 604,
    "name": "Campo Eléctrico",
    "nameEn": "Electric Terrain",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 605,
    "name": "Brillo Mágico",
    "nameEn": "Dazzling Gleam",
    "power": 80,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 606,
    "name": "Celebración",
    "nameEn": "Celebrate",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 607,
    "name": "Manos Juntas",
    "nameEn": "Hold Hands",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 608,
    "name": "Ojitos Tiernos",
    "nameEn": "Baby-Doll Eyes",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 609,
    "name": "Moflete Estático",
    "nameEn": "Nuzzle",
    "power": 20,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 610,
    "name": "Clemencia",
    "nameEn": "Hold Back",
    "power": 40,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 611,
    "name": "Acoso",
    "nameEn": "Infestation",
    "power": 20,
    "type": "bug",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 612,
    "name": "Puño Incremento",
    "nameEn": "Power-Up Punch",
    "power": 40,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 613,
    "name": "Ala Mortífera",
    "nameEn": "Oblivion Wing",
    "power": 80,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 614,
    "name": "Mil Flechas",
    "nameEn": "Thousand Arrows",
    "power": 90,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 615,
    "name": "Mil Temblores",
    "nameEn": "Thousand Waves",
    "power": 90,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 616,
    "name": "Fuerza Telúrica",
    "nameEn": "Land's Wrath",
    "power": 90,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 617,
    "name": "Luz Aniquiladora",
    "nameEn": "Light of Ruin",
    "power": 140,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 618,
    "name": "Pulso Primigenio",
    "nameEn": "Origin Pulse",
    "power": 110,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 619,
    "name": "Filo del Abismo",
    "nameEn": "Precipice Blades",
    "power": 120,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 620,
    "name": "Ascenso Draco",
    "nameEn": "Dragon Ascent",
    "power": 120,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 621,
    "name": "Cerco Dimensión",
    "nameEn": "Hyperspace Fury",
    "power": 100,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 622,
    "name": "Carrera Arrolladora",
    "nameEn": "Breakneck Blitz",
    "power": 1,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 623,
    "name": "Carrera Arrolladora",
    "nameEn": "carreraarrolladora",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 624,
    "name": "Ráfaga Demoledora",
    "nameEn": "All-Out Pummeling",
    "power": 1,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 625,
    "name": "Ráfaga Demoledora",
    "nameEn": "rfagademoledora",
    "power": 0,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 626,
    "name": "Picado Supersónico",
    "nameEn": "Supersonic Skystrike",
    "power": 1,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 627,
    "name": "Picado Supersónico",
    "nameEn": "picadosupersnico",
    "power": 0,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 628,
    "name": "Diluvio Corrosivo",
    "nameEn": "Acid Downpour",
    "power": 1,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 629,
    "name": "Diluvio Corrosivo",
    "nameEn": "diluviocorrosivo",
    "power": 0,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 630,
    "name": "Barrena Telúrica",
    "nameEn": "Tectonic Rage",
    "power": 1,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 631,
    "name": "Barrena Telúrica",
    "nameEn": "barrenatelrica",
    "power": 0,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 632,
    "name": "Aplastamiento Gigalítico",
    "nameEn": "Continental Crush",
    "power": 1,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 633,
    "name": "Aplastamiento Gigalítico",
    "nameEn": "aplastamientogigaltico",
    "power": 0,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 634,
    "name": "Guadaña Sedosa",
    "nameEn": "Savage Spin-Out",
    "power": 1,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 635,
    "name": "Guadaña Sedosa",
    "nameEn": "guadaasedosa",
    "power": 0,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 636,
    "name": "Presa Espectral",
    "nameEn": "Never-Ending Nightmare",
    "power": 1,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 637,
    "name": "Presa Espectral",
    "nameEn": "presaespectral",
    "power": 0,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 638,
    "name": "Hélice Trepanadora",
    "nameEn": "Corkscrew Crash",
    "power": 1,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 639,
    "name": "Hélice Trepanadora",
    "nameEn": "hlicetrepanadora",
    "power": 0,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 640,
    "name": "Hecatombe Pírica",
    "nameEn": "Inferno Overdrive",
    "power": 1,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 641,
    "name": "Hecatombe Pírica",
    "nameEn": "hecatombeprica",
    "power": 0,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 642,
    "name": "Hidrovórtice Abisal",
    "nameEn": "Hydro Vortex",
    "power": 1,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 643,
    "name": "Hidrovórtice Abisal",
    "nameEn": "hidrovrticeabisal",
    "power": 0,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 644,
    "name": "Megatón Floral",
    "nameEn": "Bloom Doom",
    "power": 1,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 645,
    "name": "Megatón Floral",
    "nameEn": "megatnfloral",
    "power": 0,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 646,
    "name": "Gigavoltio Destructor",
    "nameEn": "Gigavolt Havoc",
    "power": 1,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 647,
    "name": "Gigavoltio Destructor",
    "nameEn": "gigavoltiodestructor",
    "power": 0,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 648,
    "name": "Disruptor Psíquico",
    "nameEn": "Shattered Psyche",
    "power": 1,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 649,
    "name": "Disruptor Psíquico",
    "nameEn": "disruptorpsquico",
    "power": 0,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 650,
    "name": "Crioaliento Despiadado",
    "nameEn": "Subzero Slammer",
    "power": 1,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 651,
    "name": "Crioaliento Despiadado",
    "nameEn": "crioalientodespiadado",
    "power": 0,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 652,
    "name": "Dracoaliento Devastador",
    "nameEn": "Devastating Drake",
    "power": 1,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 653,
    "name": "Dracoaliento Devastador",
    "nameEn": "dracoalientodevastador",
    "power": 0,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 654,
    "name": "Agujero Negro Aniquilador",
    "nameEn": "Black Hole Eclipse",
    "power": 1,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 655,
    "name": "Agujero Negro Aniquilador",
    "nameEn": "agujeronegroaniquilador",
    "power": 0,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 656,
    "name": "Arrumaco Sideral",
    "nameEn": "Twinkle Tackle",
    "power": 1,
    "type": "fairy",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 657,
    "name": "Arrumaco Sideral",
    "nameEn": "arrumacosideral",
    "power": 0,
    "type": "fairy",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 658,
    "name": "Pikavoltio Letal",
    "nameEn": "Catastropika",
    "power": 210,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 659,
    "name": "Recogearena",
    "nameEn": "Shore Up",
    "power": 0,
    "type": "ground",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 660,
    "name": "Escaramuza",
    "nameEn": "First Impression",
    "power": 90,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 661,
    "name": "Búnker",
    "nameEn": "Baneful Bunker",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 662,
    "name": "Puntada Sombría",
    "nameEn": "Spirit Shackle",
    "power": 80,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 663,
    "name": "Lariat Oscuro",
    "nameEn": "Darkest Lariat",
    "power": 85,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 664,
    "name": "Aria Burbuja",
    "nameEn": "Sparkling Aria",
    "power": 90,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 665,
    "name": "Martillo Hielo",
    "nameEn": "Ice Hammer",
    "power": 100,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 666,
    "name": "Cura Floral",
    "nameEn": "Floral Healing",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 667,
    "name": "Fuerza Equina",
    "nameEn": "High Horsepower",
    "power": 95,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 668,
    "name": "Absorbefuerza",
    "nameEn": "Strength Sap",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 669,
    "name": "Cuchilla Solar",
    "nameEn": "Solar Blade",
    "power": 125,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 670,
    "name": "Follaje",
    "nameEn": "Leafage",
    "power": 40,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 671,
    "name": "Foco",
    "nameEn": "Spotlight",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 672,
    "name": "Hilo Venenoso",
    "nameEn": "Toxic Thread",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 673,
    "name": "Aguzar",
    "nameEn": "Laser Focus",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 674,
    "name": "Piñón Auxiliar",
    "nameEn": "Gear Up",
    "power": 0,
    "type": "steel",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 675,
    "name": "Golpe Mordaza",
    "nameEn": "Throat Chop",
    "power": 80,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 676,
    "name": "Bola de Polen",
    "nameEn": "Pollen Puff",
    "power": 90,
    "type": "bug",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 677,
    "name": "Anclaje",
    "nameEn": "Anchor Shot",
    "power": 80,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 678,
    "name": "Campo Psíquico",
    "nameEn": "Psychic Terrain",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 679,
    "name": "Plancha",
    "nameEn": "Lunge",
    "power": 80,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 680,
    "name": "Látigo Ígneo",
    "nameEn": "Fire Lash",
    "power": 80,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 681,
    "name": "Chulería",
    "nameEn": "Power Trip",
    "power": 20,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 682,
    "name": "Llama Final",
    "nameEn": "Burn Up",
    "power": 130,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 683,
    "name": "Cambiavelocidad",
    "nameEn": "Speed Swap",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 684,
    "name": "Cuerno Certero",
    "nameEn": "Smart Strike",
    "power": 70,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 685,
    "name": "Purificación",
    "nameEn": "Purify",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 686,
    "name": "Danza Despertar",
    "nameEn": "Revelation Dance",
    "power": 90,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 687,
    "name": "Núcleo Castigo",
    "nameEn": "Core Enforcer",
    "power": 100,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 688,
    "name": "Patada Tropical",
    "nameEn": "Trop Kick",
    "power": 70,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 689,
    "name": "Mandato",
    "nameEn": "Instruct",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 690,
    "name": "Pico Cañón",
    "nameEn": "Beak Blast",
    "power": 100,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 691,
    "name": "Fragor Escamas",
    "nameEn": "Clanging Scales",
    "power": 110,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 692,
    "name": "Martillo Dragón",
    "nameEn": "Dragon Hammer",
    "power": 90,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 693,
    "name": "Giro Vil",
    "nameEn": "Brutal Swing",
    "power": 60,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 694,
    "name": "Velo Aurora",
    "nameEn": "Aurora Veil",
    "power": 0,
    "type": "ice",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 695,
    "name": "Aluvión de Flechas Sombrías",
    "nameEn": "Sinister Arrow Raid",
    "power": 180,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 696,
    "name": "Hiperplancha Oscura",
    "nameEn": "Malicious Moonsault",
    "power": 180,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 697,
    "name": "Sinfonía de la Diva Marina",
    "nameEn": "Oceanic Operetta",
    "power": 195,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 698,
    "name": "Cólera del Guardián",
    "nameEn": "Guardian of Alola",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 699,
    "name": "Constelación Robaalmas",
    "nameEn": "Soul-Stealing 7-Star Strike",
    "power": 195,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 700,
    "name": "Surfeo Galvánico",
    "nameEn": "Stoked Sparksurfer",
    "power": 175,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 701,
    "name": "Arrojo Intempestivo",
    "nameEn": "Pulverizing Pancake",
    "power": 210,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 702,
    "name": "Novena Potencia",
    "nameEn": "Extreme Evoboost",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 703,
    "name": "Supernova Original",
    "nameEn": "Genesis Supernova",
    "power": 185,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 704,
    "name": "Coraza Trampa",
    "nameEn": "Shell Trap",
    "power": 150,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 705,
    "name": "Cañón Floral",
    "nameEn": "Fleur Cannon",
    "power": 130,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 706,
    "name": "Psicocolmillo",
    "nameEn": "Psychic Fangs",
    "power": 85,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 707,
    "name": "Pataleta",
    "nameEn": "Stomping Tantrum",
    "power": 75,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 708,
    "name": "Hueso Sombrío",
    "nameEn": "Shadow Bone",
    "power": 85,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 709,
    "name": "Roca Veloz",
    "nameEn": "Accelerock",
    "power": 40,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 710,
    "name": "Hidroariete",
    "nameEn": "Liquidation",
    "power": 85,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 711,
    "name": "Láser Prisma",
    "nameEn": "Prismatic Laser",
    "power": 160,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 712,
    "name": "Robasombra",
    "nameEn": "Spectral Thief",
    "power": 90,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 713,
    "name": "Meteoimpacto",
    "nameEn": "Sunsteel Strike",
    "power": 100,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 714,
    "name": "Rayo Umbrío",
    "nameEn": "Moongeist Beam",
    "power": 100,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 715,
    "name": "Ojos Llorosos",
    "nameEn": "Tearful Look",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 716,
    "name": "Electropunzada",
    "nameEn": "Zing Zap",
    "power": 80,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 717,
    "name": "Furia Natural",
    "nameEn": "Nature's Madness",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 718,
    "name": "Multiataque",
    "nameEn": "Multi-Attack",
    "power": 120,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 719,
    "name": "Gigarrayo Fulminante",
    "nameEn": "10,000,000 Volt Thunderbolt",
    "power": 195,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 720,
    "name": "Cabeza Sorpresa",
    "nameEn": "Mind Blown",
    "power": 150,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 721,
    "name": "Puños Plasma",
    "nameEn": "Plasma Fists",
    "power": 100,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 722,
    "name": "Géiser Fotónico",
    "nameEn": "Photon Geyser",
    "power": 100,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 723,
    "name": "Fotodestrucción Apocalíptica",
    "nameEn": "Light That Burns the Sky",
    "power": 200,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 724,
    "name": "Embestida Solar",
    "nameEn": "Searing Sunraze Smash",
    "power": 200,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 725,
    "name": "Deflagración Lunar",
    "nameEn": "Menacing Moonraze Maelstrom",
    "power": 200,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 726,
    "name": "Somanta Amistosa",
    "nameEn": "Let's Snuggle Forever",
    "power": 190,
    "type": "fairy",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 727,
    "name": "Tempestad Rocosa",
    "nameEn": "Splintered Stormshards",
    "power": 190,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 728,
    "name": "Estruendo Implacable",
    "nameEn": "Clangorous Soulblaze",
    "power": 185,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 729,
    "name": "Pikaturbo",
    "nameEn": "Zippy Zap",
    "power": 80,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 730,
    "name": "Salpikasurf",
    "nameEn": "Splishy Splash",
    "power": 90,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 731,
    "name": "Pikapicado",
    "nameEn": "Floaty Fall",
    "power": 90,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 732,
    "name": "Pikatormenta",
    "nameEn": "Pika Papow",
    "power": 0,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 733,
    "name": "Vapodrenaje",
    "nameEn": "Bouncy Bubble",
    "power": 60,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 734,
    "name": "Joltioparálisis",
    "nameEn": "Buzzy Buzz",
    "power": 60,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 735,
    "name": "Flarembestida",
    "nameEn": "Sizzly Slide",
    "power": 60,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 736,
    "name": "Espeaura",
    "nameEn": "Glitzy Glow",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 737,
    "name": "Umbreozona",
    "nameEn": "Baddy Bad",
    "power": 80,
    "type": "dark",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 738,
    "name": "Leafitobombas",
    "nameEn": "Sappy Seed",
    "power": 100,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 739,
    "name": "Glaceoprisma",
    "nameEn": "Freezy Frost",
    "power": 100,
    "type": "ice",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 740,
    "name": "Sylveotornado",
    "nameEn": "Sparkly Swirl",
    "power": 120,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 741,
    "name": "Eevimpacto",
    "nameEn": "Veevee Volley",
    "power": 0,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 742,
    "name": "Ferropuño Doble",
    "nameEn": "Double Iron Bash",
    "power": 60,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 743,
    "name": "Maxibarrera",
    "nameEn": "Max Guard",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 744,
    "name": "Cañón Dinamax",
    "nameEn": "Dynamax Cannon",
    "power": 100,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 745,
    "name": "Disparo Certero",
    "nameEn": "Snipe Shot",
    "power": 80,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 746,
    "name": "Presa Maxilar",
    "nameEn": "Jaw Lock",
    "power": 80,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 747,
    "name": "Atiborramiento",
    "nameEn": "Stuff Cheeks",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 748,
    "name": "Bastión Final",
    "nameEn": "No Retreat",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 749,
    "name": "Alquitranazo",
    "nameEn": "Tar Shot",
    "power": 0,
    "type": "rock",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 750,
    "name": "Polvo Mágico",
    "nameEn": "Magic Powder",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 751,
    "name": "Dracoflechas",
    "nameEn": "Dragon Darts",
    "power": 50,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 752,
    "name": "Hora del Té",
    "nameEn": "Teatime",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 753,
    "name": "Octopresa",
    "nameEn": "Octolock",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 754,
    "name": "Electropico",
    "nameEn": "Bolt Beak",
    "power": 85,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 755,
    "name": "Branquibocado",
    "nameEn": "Fishious Rend",
    "power": 85,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 756,
    "name": "Cambio de Cancha",
    "nameEn": "Court Change",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 757,
    "name": "Maxignición",
    "nameEn": "Max Flare",
    "power": 100,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 758,
    "name": "Maxinsecto",
    "nameEn": "Max Flutterby",
    "power": 10,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 759,
    "name": "Maxitormenta",
    "nameEn": "Max Lightning",
    "power": 10,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 760,
    "name": "Maxiataque",
    "nameEn": "Max Strike",
    "power": 10,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 761,
    "name": "Maxipuño",
    "nameEn": "Max Knuckle",
    "power": 10,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 762,
    "name": "Maxiespectro",
    "nameEn": "Max Phantasm",
    "power": 10,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 763,
    "name": "Maxihelada",
    "nameEn": "Max Hailstorm",
    "power": 10,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 764,
    "name": "Maxiácido",
    "nameEn": "Max Ooze",
    "power": 10,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 765,
    "name": "Maxichorro",
    "nameEn": "Max Geyser",
    "power": 10,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 766,
    "name": "Maxiciclón",
    "nameEn": "Max Airstream",
    "power": 10,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 767,
    "name": "Maxiestela",
    "nameEn": "Max Starfall",
    "power": 10,
    "type": "fairy",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 768,
    "name": "Maxidraco",
    "nameEn": "Max Wyrmwind",
    "power": 10,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 769,
    "name": "Maxionda",
    "nameEn": "Max Mindstorm",
    "power": 10,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 770,
    "name": "Maxilito",
    "nameEn": "Max Rockfall",
    "power": 10,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 771,
    "name": "Maxitemblor",
    "nameEn": "Max Quake",
    "power": 10,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 772,
    "name": "Maxisombra",
    "nameEn": "Max Darkness",
    "power": 10,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 773,
    "name": "Maxiflora",
    "nameEn": "Max Overgrowth",
    "power": 10,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 774,
    "name": "Maximetal",
    "nameEn": "Max Steelspike",
    "power": 10,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 775,
    "name": "Estruendo Escama",
    "nameEn": "Clangorous Soul",
    "power": 0,
    "type": "dragon",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 776,
    "name": "Plancha Corporal",
    "nameEn": "Body Press",
    "power": 80,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 777,
    "name": "Decoración",
    "nameEn": "Decorate",
    "power": 0,
    "type": "fairy",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 778,
    "name": "Batería Asalto",
    "nameEn": "Drum Beating",
    "power": 80,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 779,
    "name": "Cepo",
    "nameEn": "Snap Trap",
    "power": 35,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 780,
    "name": "Balón Ígneo",
    "nameEn": "Pyro Ball",
    "power": 120,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 781,
    "name": "Tajo Supremo",
    "nameEn": "Behemoth Blade",
    "power": 100,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 782,
    "name": "Embate Supremo",
    "nameEn": "Behemoth Bash",
    "power": 100,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 783,
    "name": "Rueda Aural",
    "nameEn": "Aura Wheel",
    "power": 110,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 784,
    "name": "Vasto Impacto",
    "nameEn": "Breaking Swipe",
    "power": 60,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 785,
    "name": "Punzada Rama",
    "nameEn": "Branch Poke",
    "power": 40,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 786,
    "name": "Amplificador",
    "nameEn": "Overdrive",
    "power": 80,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 787,
    "name": "Ácido Málico",
    "nameEn": "Apple Acid",
    "power": 80,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 788,
    "name": "Fuerza G",
    "nameEn": "Grav Apple",
    "power": 80,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 789,
    "name": "Choque Anímico",
    "nameEn": "Spirit Break",
    "power": 75,
    "type": "fairy",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 790,
    "name": "Cautivapor",
    "nameEn": "Strange Steam",
    "power": 90,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 791,
    "name": "Gota Vital",
    "nameEn": "Life Dew",
    "power": 0,
    "type": "water",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 792,
    "name": "Obstrucción",
    "nameEn": "Obstruct",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 793,
    "name": "Irreverencia",
    "nameEn": "False Surrender",
    "power": 80,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 794,
    "name": "Asalto Estelar",
    "nameEn": "Meteor Assault",
    "power": 150,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 795,
    "name": "Rayo Infinito",
    "nameEn": "Eternabeam",
    "power": 160,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 796,
    "name": "Metaláser",
    "nameEn": "Steel Beam",
    "power": 140,
    "type": "steel",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 797,
    "name": "Vasta Fuerza",
    "nameEn": "Expanding Force",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 798,
    "name": "Allanador Férreo",
    "nameEn": "Steel Roller",
    "power": 130,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 799,
    "name": "Ráfaga Escamas",
    "nameEn": "Scale Shot",
    "power": 25,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 800,
    "name": "Rayo Meteórico",
    "nameEn": "Meteor Beam",
    "power": 120,
    "type": "rock",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 801,
    "name": "Moluscañón",
    "nameEn": "Shell Side Arm",
    "power": 90,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 802,
    "name": "Bruma Explosiva",
    "nameEn": "Misty Explosion",
    "power": 100,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 803,
    "name": "Fitoimpulso",
    "nameEn": "Grassy Glide",
    "power": 55,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 804,
    "name": "Alto Voltaje",
    "nameEn": "Rising Voltage",
    "power": 70,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 805,
    "name": "Pulso de Campo",
    "nameEn": "Terrain Pulse",
    "power": 50,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 806,
    "name": "Golpe Rastrero",
    "nameEn": "Skitter Smack",
    "power": 70,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 807,
    "name": "Envidia Ardiente",
    "nameEn": "Burning Jealousy",
    "power": 70,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 808,
    "name": "Desahogo",
    "nameEn": "Lash Out",
    "power": 75,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 809,
    "name": "Poltergeist",
    "nameEn": "Poltergeist",
    "power": 110,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 810,
    "name": "Gas Corrosivo",
    "nameEn": "Corrosive Gas",
    "power": 0,
    "type": "poison",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 811,
    "name": "Motivación",
    "nameEn": "Coaching",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 812,
    "name": "Viraje",
    "nameEn": "Flip Turn",
    "power": 60,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 813,
    "name": "Triple Axel",
    "nameEn": "Triple Axel",
    "power": 20,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 814,
    "name": "Ala Bis",
    "nameEn": "Dual Wingbeat",
    "power": 40,
    "type": "flying",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 815,
    "name": "Arenas Ardientes",
    "nameEn": "Scorching Sands",
    "power": 70,
    "type": "ground",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 816,
    "name": "Cura Selvática",
    "nameEn": "Jungle Healing",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 817,
    "name": "Golpe Oscuro",
    "nameEn": "Wicked Blow",
    "power": 75,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 818,
    "name": "Azote Torrencial",
    "nameEn": "Surging Strikes",
    "power": 25,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 819,
    "name": "Electrojaula",
    "nameEn": "Thunder Cage",
    "power": 80,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 820,
    "name": "Dracoenergía",
    "nameEn": "Dragon Energy",
    "power": 150,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 821,
    "name": "Mirada Heladora",
    "nameEn": "Freezing Glare",
    "power": 90,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 822,
    "name": "Furia Candente",
    "nameEn": "Fiery Wrath",
    "power": 90,
    "type": "dark",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 823,
    "name": "Patada Relámpago",
    "nameEn": "Thunderous Kick",
    "power": 90,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 824,
    "name": "Lanza Glacial",
    "nameEn": "Glacial Lance",
    "power": 120,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 825,
    "name": "Orbes Espectro",
    "nameEn": "Astral Barrage",
    "power": 120,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 826,
    "name": "Conjuro Funesto",
    "nameEn": "Eerie Spell",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 827,
    "name": "Garra Nociva",
    "nameEn": "Dire Claw",
    "power": 80,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 828,
    "name": "Asalto Barrera",
    "nameEn": "Psyshield Bash",
    "power": 70,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 829,
    "name": "Cambiapoder",
    "nameEn": "Power Shift",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 830,
    "name": "Hachazo Pétreo",
    "nameEn": "Stone Axe",
    "power": 65,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 831,
    "name": "Ciclón Primavera",
    "nameEn": "Springtide Storm",
    "power": 100,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 832,
    "name": "Poder Místico",
    "nameEn": "Mystical Power",
    "power": 70,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 833,
    "name": "Erupción de Ira",
    "nameEn": "Raging Fury",
    "power": 120,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 834,
    "name": "Envite Acuático",
    "nameEn": "Wave Crash",
    "power": 120,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 835,
    "name": "Clorofiláser",
    "nameEn": "Chloroblast",
    "power": 150,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 836,
    "name": "Viento Carámbano",
    "nameEn": "Mountain Gale",
    "power": 100,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 837,
    "name": "Danza Triunfal",
    "nameEn": "Victory Dance",
    "power": 0,
    "type": "fighting",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 838,
    "name": "Arremetida",
    "nameEn": "Headlong Rush",
    "power": 120,
    "type": "ground",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 839,
    "name": "Mil Púas Tóxicas",
    "nameEn": "Barb Barrage",
    "power": 60,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 840,
    "name": "Ala Aural",
    "nameEn": "Esper Wing",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 841,
    "name": "Rencor Reprimido",
    "nameEn": "Bitter Malice",
    "power": 75,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 842,
    "name": "Retracción",
    "nameEn": "Shelter",
    "power": 0,
    "type": "steel",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 843,
    "name": "Triple Flecha",
    "nameEn": "Triple Arrows",
    "power": 90,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 844,
    "name": "Marcha Espectral",
    "nameEn": "Infernal Parade",
    "power": 60,
    "type": "ghost",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 845,
    "name": "Tajo Metralla",
    "nameEn": "Ceaseless Edge",
    "power": 65,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 846,
    "name": "Vendaval Gélido",
    "nameEn": "Bleakwind Storm",
    "power": 100,
    "type": "flying",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 847,
    "name": "Electormenta",
    "nameEn": "Wildbolt Storm",
    "power": 100,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 848,
    "name": "Simún de Arena",
    "nameEn": "Sandsear Storm",
    "power": 100,
    "type": "ground",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 849,
    "name": "Plegaria Lunar",
    "nameEn": "Lunar Blessing",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 850,
    "name": "Bálsamo Osado",
    "nameEn": "Take Heart",
    "power": 0,
    "type": "psychic",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 851,
    "name": "Teraexplosión",
    "nameEn": "Tera Blast",
    "power": 80,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 852,
    "name": "Telatrampa",
    "nameEn": "Silk Trap",
    "power": 0,
    "type": "bug",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 853,
    "name": "Patada Hacha",
    "nameEn": "Axe Kick",
    "power": 120,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 854,
    "name": "Homenaje Póstumo",
    "nameEn": "Last Respects",
    "power": 50,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 855,
    "name": "Fotocolisión",
    "nameEn": "Lumina Crash",
    "power": 80,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 856,
    "name": "Oído Cocina",
    "nameEn": "Order Up",
    "power": 80,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 857,
    "name": "Puño Jet",
    "nameEn": "Jet Punch",
    "power": 60,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 858,
    "name": "Extracto Picante",
    "nameEn": "Spicy Extract",
    "power": 0,
    "type": "grass",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 859,
    "name": "Quemarrueda",
    "nameEn": "Spin Out",
    "power": 100,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 860,
    "name": "Proliferación",
    "nameEn": "Population Bomb",
    "power": 20,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 861,
    "name": "Pirueta Helada",
    "nameEn": "Ice Spinner",
    "power": 80,
    "type": "ice",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 862,
    "name": "Asalto Espadón",
    "nameEn": "Glaive Rush",
    "power": 120,
    "type": "dragon",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 863,
    "name": "Plegaria Vital",
    "nameEn": "Revival Blessing",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 864,
    "name": "Salazón",
    "nameEn": "Salt Cure",
    "power": 40,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 865,
    "name": "Triple Inmersión",
    "nameEn": "Triple Dive",
    "power": 30,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 866,
    "name": "Giro Mortífero",
    "nameEn": "Mortal Spin",
    "power": 30,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 867,
    "name": "Decalcomanía",
    "nameEn": "Doodle",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 868,
    "name": "Deslome",
    "nameEn": "Fillet Away",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 869,
    "name": "Genufendiente",
    "nameEn": "Kowtow Cleave",
    "power": 85,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 870,
    "name": "Truco Floral",
    "nameEn": "Flower Trick",
    "power": 70,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 871,
    "name": "Canto Ardiente",
    "nameEn": "Torch Song",
    "power": 80,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 872,
    "name": "Danza Acuática",
    "nameEn": "Aqua Step",
    "power": 80,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 873,
    "name": "Furia Taurina",
    "nameEn": "Raging Bull",
    "power": 90,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 874,
    "name": "Fiebre Dorada",
    "nameEn": "Make It Rain",
    "power": 120,
    "type": "steel",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 875,
    "name": "Psicohojas",
    "nameEn": "Psyblade",
    "power": 80,
    "type": "psychic",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 876,
    "name": "Hidrovapor",
    "nameEn": "Hydro Steam",
    "power": 80,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 877,
    "name": "Calamidad",
    "nameEn": "Ruination",
    "power": 0,
    "type": "dark",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 878,
    "name": "Nitrochoque",
    "nameEn": "Collision Course",
    "power": 100,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 879,
    "name": "Electroderrape",
    "nameEn": "Electro Drift",
    "power": 100,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 880,
    "name": "Autotomía",
    "nameEn": "Shed Tail",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 881,
    "name": "Fría Acogida",
    "nameEn": "Chilly Reception",
    "power": 0,
    "type": "ice",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 882,
    "name": "Limpieza General",
    "nameEn": "Tidy Up",
    "power": 0,
    "type": "normal",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 883,
    "name": "Paisaje Nevado",
    "nameEn": "Snowscape",
    "power": 0,
    "type": "ice",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 884,
    "name": "Brinco",
    "nameEn": "Pounce",
    "power": 50,
    "type": "bug",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 885,
    "name": "Abrecaminos",
    "nameEn": "Trailblaze",
    "power": 50,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 886,
    "name": "Agua Fría",
    "nameEn": "Chilling Water",
    "power": 50,
    "type": "water",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 887,
    "name": "Hipertaladro",
    "nameEn": "Hyper Drill",
    "power": 100,
    "type": "normal",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 888,
    "name": "Láser Doble",
    "nameEn": "Twin Beam",
    "power": 40,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 889,
    "name": "Puño Furia",
    "nameEn": "Rage Fist",
    "power": 50,
    "type": "ghost",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 890,
    "name": "Cañón Armadura",
    "nameEn": "Armor Cannon",
    "power": 120,
    "type": "fire",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 891,
    "name": "Espada Lamento",
    "nameEn": "Bitter Blade",
    "power": 90,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 892,
    "name": "Electropalmas",
    "nameEn": "Double Shock",
    "power": 120,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 893,
    "name": "Martillo Colosal",
    "nameEn": "Gigaton Hammer",
    "power": 160,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 894,
    "name": "Resarcimiento",
    "nameEn": "Comeuppance",
    "power": 0,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 895,
    "name": "Tajo Acuático",
    "nameEn": "Aqua Cutter",
    "power": 70,
    "type": "water",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 896,
    "name": "Pirochoque",
    "nameEn": "Blazing Torque",
    "power": 80,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 897,
    "name": "Ominochoque",
    "nameEn": "Wicked Torque",
    "power": 80,
    "type": "dark",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 898,
    "name": "Ponzochoque",
    "nameEn": "Noxious Torque",
    "power": 100,
    "type": "poison",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 899,
    "name": "Pugnachoque",
    "nameEn": "Combat Torque",
    "power": 100,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 900,
    "name": "Feerichoque",
    "nameEn": "Magical Torque",
    "power": 100,
    "type": "fairy",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 901,
    "name": "Luna Roja",
    "nameEn": "Blood Moon",
    "power": 140,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 902,
    "name": "Cañón Batidor",
    "nameEn": "Matcha Gotcha",
    "power": 80,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 903,
    "name": "Bomba Caramelo",
    "nameEn": "Syrup Bomb",
    "power": 60,
    "type": "grass",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 904,
    "name": "Garrote Liana",
    "nameEn": "Ivy Cudgel",
    "power": 100,
    "type": "grass",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 905,
    "name": "Electrorrayo",
    "nameEn": "Electro Shot",
    "power": 130,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 906,
    "name": "Teraclúster",
    "nameEn": "Tera Starstorm",
    "power": 120,
    "type": "normal",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 907,
    "name": "Láser Veleidoso",
    "nameEn": "Fickle Beam",
    "power": 80,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 908,
    "name": "Llama Protectora",
    "nameEn": "Burning Bulwark",
    "power": 0,
    "type": "fire",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 909,
    "name": "Relámpago Súbito",
    "nameEn": "Thunderclap",
    "power": 70,
    "type": "electric",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 910,
    "name": "Filo Potente",
    "nameEn": "Mighty Cleave",
    "power": 95,
    "type": "rock",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 911,
    "name": "Tajo Taquión",
    "nameEn": "Tachyon Cutter",
    "power": 50,
    "type": "steel",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 912,
    "name": "Prensa Metálica",
    "nameEn": "Hard Press",
    "power": 0,
    "type": "steel",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 913,
    "name": "Bramido Dragón",
    "nameEn": "Dragon Cheer",
    "power": 0,
    "type": "dragon",
    "category": "special",
    "isStatus": true
  },
  {
    "id": 914,
    "name": "Canto Encantador",
    "nameEn": "Alluring Voice",
    "power": 80,
    "type": "fairy",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 915,
    "name": "Cólera Ardiente",
    "nameEn": "Temper Flare",
    "power": 75,
    "type": "fire",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 916,
    "name": "Plancha Voltaica",
    "nameEn": "Supercell Slam",
    "power": 100,
    "type": "electric",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 917,
    "name": "Psicorruido",
    "nameEn": "Psychic Noise",
    "power": 75,
    "type": "psychic",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 918,
    "name": "Palma Rauda",
    "nameEn": "Upper Hand",
    "power": 65,
    "type": "fighting",
    "category": "physical",
    "isStatus": false
  },
  {
    "id": 919,
    "name": "Cadena Virulenta",
    "nameEn": "Malignant Chain",
    "power": 100,
    "type": "poison",
    "category": "special",
    "isStatus": false
  },
  {
    "id": 920,
    "name": "Luz Devastadora",
    "nameEn": "Nihil Light",
    "power": 100,
    "type": "dragon",
    "category": "special",
    "isStatus": false
  }
];

export const MOVE_MAP_BY_NAME = new Map<string, DetailedMove>();
DETAILED_MOVES.forEach(m => {
  MOVE_MAP_BY_NAME.set(m.name.toLowerCase(), m);
  MOVE_MAP_BY_NAME.set(m.nameEn.toLowerCase(), m);
});

export function findMoveByName(name: string): DetailedMove | undefined {
  if (!name) return undefined;
  const clean = name.trim().toLowerCase();
  return MOVE_MAP_BY_NAME.get(clean);
}
