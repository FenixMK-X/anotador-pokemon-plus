# ⚡ Mecánicas Especiales y Tablas de Referencia

#mecanicas #combate #mega #z-move #teracristalizacion #dynamax #showdown

Este nodo contiene las tablas canónicas de resolución de mecánicas de combate integradas en `src/lib/showdown/mechanicsHelper.ts`.

---

## 💎 1. Tabla Oficial de Mega Piedras (`MEGA_STONE_MAP`)

Solo las especies con Mega Piedra asignada pueden megaevolucionar:

| Dex ID | Especie | Nombre Español | Item Showdown |
| :--- | :--- | :--- | :--- |
| **3** | Venusaur | Venusaurita | `Venusaurite` |
| **6** | Charizard | Charizardita X / Y | `Charizardite X` / `Charizardite Y` |
| **9** | Blastoise | Blastoisita | `Blastoisinite` |
| **15** | Beedrill | Beedrillita | `Beedrillite` |
| **18** | Pidgeot | Pidgeotita | `Pidgeotite` |
| **65** | Alakazam | Alakazamita | `Alakazite` |
| **80** | Slowbro | Slowbronita | `Slowbronite` |
| **94** | Gengar | Gengarita | `Gengarite` |
| **115** | Kangaskhan | Kangaskhanita | `Kangaskhanite` |
| **127** | Pinsir | Pinsirita | `Pinsirite` |
| **130** | Gyarados | Gyaradosita | `Gyaradosite` |
| **142** | Aerodactyl | Aerodactylita | `Aerodactylite` |
| **150** | Mewtwo | Mewtwonita X / Y | `Mewtwonite X` / `Mewtwonite Y` |
| **181** | Ampharos | Ampharosita | `Ampharosite` |
| **208** | Steelix | Steelixita | `Steelixite` |
| **212** | Scizor | Scizorita | `Scizorite` |
| **214** | Heracross | Heracrossita | `Heracronite` |
| **229** | Houndoom | Houndoomita | `Houndoominite` |
| **248** | Tyranitar | Tyranitarita | `Tyranitarite` |
| **254** | Sceptile | Sceptilita | `Sceptilite` |
| **257** | Blaziken | Blazikenita | `Blazikenite` |
| **260** | Swampert | Swampertita | `Swampertite` |
| **282** | Gardevoir | Gardevoirita | `Gardevoirite` |
| **302** | Sableye | Sablenita | `Sablenite` |
| **303** | Mawile | Mawilita | `Mawilite` |
| **306** | Aggron | Aggronita | `Aggronite` |
| **308** | Medicham | Medichamita | `Medichamite` |
| **310** | Manectric | Manectricita | `Manectite` |
| **319** | Sharpedo | Sharpedonita | `Sharpedonite` |
| **323** | Camerupt | Cameruptita | `Cameruptite` |
| **334** | Altaria | Altarianita | `Altarianite` |
| **354** | Banette | Banettita | `Banettite` |
| **359** | Absol | Absolita | `Absolite` |
| **362** | Glalie | Glalitita | `Glalitite` |
| **373** | Salamence | Salamencita | `Salamencite` |
| **376** | Metagross | Metagrossita | `Metagrossite` |
| **380** | Latias | Latiasita | `Latiasite` |
| **381** | Latios | Latiosita | `Latiosite` |
| **428** | Lopunny | Lopunnita | `Lopunnite` |
| **445** | Garchomp | Garchompita | `Garchompite` |
| **448** | Lucario | Lucarionita | `Lucarionite` |
| **460** | Abomasnow | Abomasnowita | `Abomasite` |
| **475** | Gallade | Galladita | `Galladite` |
| **531** | Audino | Audinita | `Audinite` |
| **719** | Diancie | Diancita | `Diancite` |

---

## ⚡ 2. Cristales Z y Movimientos Z (`Z_CRYSTAL_MAP`)

| Tipo Elemental | Cristal Z | Nombre del Movimiento Z |
| :--- | :--- | :--- |
| **Normal** | `Normalium Z` | Carrera Arrolladora |
| **Fuego** | `Firium Z` | Hecatombe Pírica |
| **Agua** | `Waterium Z` | Hidrovórtice Abisal |
| **Planta** | `Grassium Z` | Megatón Floral |
| **Eléctrico** | `Electrium Z` | Gigavoltio Destructor |
| **Hielo** | `Icium Z` | Ciclón Polar |
| **Lucha** | `Fightinium Z` | Ráfaga Demoledora |
| **Veneno** | `Poisonium Z` | Diluvio Corrosivo |
| **Tierra** | `Groundium Z` | Barrena Telúrica |
| **Volador** | `Flyinium Z` | Picado Supersónico |
| **Psíquico** | `Psychium Z` | Disrupción Psíquica |
| **Bicho** | `Buginium Z` | Guadaña Sedosa |
| **Roca** | `Rockium Z` | Aplastamiento Gigalítico |
| **Fantasma** | `Ghostium Z` | Presa Espectral |
| **Dragón** | `Dragonium Z` | Dracoaliento Devastador |
| **Siniestro** | `Darkinium Z` | Agujero Negro Desolador |
| **Acero** | `Steelium Z` | Disparo Metálico |
| **Hada** | `Fairium Z` | Arrumaco Sideral |

> **⚠️ Regla de Aprendizaje:** Los Cristales Z solo transforman ataques de su **mismo tipo elemental**. (Ver [[04 - Bitacora de Errores y Aprendizajes#Error 7]]).

---

## ✦ 3. Movimientos G-Max Exclusivos (`GMAX_SIGNATURE_MOVES`)

| Especie | Tipo Requerido | Movimiento Gigamax |
| :--- | :--- | :--- |
| **Charizard** | Fuego | Gigallamarada |
| **Blastoise** | Agua | Gigaespuma |
| **Venusaur** | Planta | Gigalianas |
| **Gengar** | Fantasma | Gigaaparición |
| **Pikachu** | Eléctrico | Gigatrueno |
| **Lapras** | Hielo | Gigamelodía |
| **Snorlax** | Normal | Gigarreciclaje |
| **Machamp** | Lucha | Gigapuñición |
| **Cinderace** | Fuego | Gigaesfera Ígnea |
| **Rillaboom** | Planta | Gigarritmo Percutor |
| **Inteleon** | Agua | Gigadisparo Incesante |
| **Corviknight** | Volador | Gigahuracán |
| **Toxtricity** | Eléctrico | Gigadescarga |
| **Grimmsnarl** | Siniestro | Gigacastigo |
| **Hatterene** | Hada | Gigacastigo Hada |
| **Alcremie** | Hada | Gigacolofón |
| **Duraludon** | Dragón | Gigadesgaste |
| **Coalossal** | Roca | Gigarroca Ígnea |

---

## 🔗 Vínculos Relacionados
- [[02 - Sistema de Combate y Showdown]]
- [[04 - Bitacora de Errores y Aprendizajes]]
