import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import { parseRandomizerLog, getSpeciesEvolutionsFromLog } from '@/lib/randomizerParser';

const SAMPLE_ZX_EXPANSION_LOG = `Randomizer Version: 1.1.0-Expansion
Random Seed: 205555583406288

--Pokemon Base Stats & Types--
NUM |NAME             |TYPE              |  HP| ATK| DEF|SATK|SDEF| SPD|ABILITY1         |ABILITY2         |ABILITY3         |ITEM
   1|Bulbasaur        |GRASS/POISON      |  45|  49|  49|  65|  65|  45|Strong Jaw       |Tera Shell       |Aerilate         |
   5|Charmeleon       |FIRE              |  58|  64|  58|  80|  65|  80|Eelevate         |Galvanize        |Sand Stream      |

--Removing Impossible Evolutions--
Primeape        -> Annihilape      at level 35
Poliwhirl       -> Politoed        by leveling up holding King’s Rock
Slowpoke        -> Slowking        using a Water Stone
Piloswine       -> Mamoswine       at level 45 (Overwritten by "Make Evolutions Easier", see below)

--Making Evolutions Easier--
Friendship evolutions now take 160 happiness (was 220).
Piloswine       now evolves into Mamoswine            at minimum level 40
Rhyhorn         now evolves into Rhydon               at minimum level 30

--Removing Timed-Based Evolutions--
Eevee           -> Espeon          using a Sun Stone
Eevee           -> Umbreon         using a Moon Stone
Rockruff        -> Lycanroc-D      using a Dusk Stone

--Random 2-Evolution Starters--
Set starter 1 to Fuecoco
Set starter 2 to Goomy
Set starter 3 to Solosis

--Trainers Pokemon--
#1 (Lass Madison)
Nickit@Assault Vest Lv9, Ability: Leaf Guard - Brutal Swing, Skitter Smack, Bubble, Bite

--Wild Pokemon--
Set #1 - Route 1, Table 1 (rate=1)
Spearow Lvs 3-5                HP 40  ATK 60
  SOS: Rattata-A Lvs 3-5       HP 30  ATK 56
  SOS: Tadbulb Lvs 3-5         HP 61  ATK 31
`;

const SAMPLE_FVX_USUM_LOG = `Base game: Pokemon Ultra Sun (Ver. 1.2)
Randomizer version: FVX 1.6.2
Random seed: 114290107861314

( Pokemon Base Statistics / Types / Abilities {PKST} )

NUM|NAME                      |TYPE             | BST|  HP| ATK| DEF|SATK|SDEF| SPD|ABILITY 1       |ABILITY 2       |H. ABILITY      |HELD ITEM
  1|Bulbasaur                 |GRASS/POISON     | 318|  45|  49|  49|  65|  65|  45|Steelworker     |Levitate        |Bulletproof     |

( Pokemon Evolution Improvements {PKEI} )

FROM           |TO               |OLD METHOD |NEW METHOD
Ivysaur        |Venusaur         |Level-up, lvl. 32+ |Level-up, lvl. 30+

( Starter Pokemon {SRPK} )

Set starter 1 to Cyndaquil, holding Red Card
Set starter 2 to Mudkip, holding TM64
Set starter 3 to Oddish, holding Poké Toy
`;

describe('Lector Universal de Logs de Randomizer (UPR FVX + UPR ZX/Expansion)', () => {
  it('parsea correctamente UPR ZX-Expansion v1.1.0 (3 habilidades, evoluciones, starters, entrenadores y salvajes)', () => {
    const data = parseRandomizerLog(SAMPLE_ZX_EXPANSION_LOG);

    expect(data.randomizerVersion).toBe('1.1.0-Expansion');
    expect(data.starters?.map((s) => s.species)).toEqual(['Fuecoco', 'Goomy', 'Solosis']);
    expect(data.starters?.[0].speciesId).toBe(909);

    // 3 habilidades (incluyendo oculta) sin columna BST
    expect(data.overrides?.[1]?.abilities).toEqual([
      { name: 'strong jaw', isHidden: false },
      { name: 'tera shell', isHidden: false },
      { name: 'aerilate', isHidden: true },
    ]);
    expect(data.overrides?.[5]?.baseStats?.spe).toBe(80);

    // Evoluciones imposibles, más fáciles (sobrescribe 45 -> 40) y sin horario
    expect(getSpeciesEvolutionsFromLog(57, data)).toEqual([{ evolvesTo: 'Annihilape', method: 'Nivel 35' }]);
    expect(getSpeciesEvolutionsFromLog(61, data)).toEqual([{ evolvesTo: 'Politoed', method: 'Subir nivel con King’s Rock' }]);
    expect(getSpeciesEvolutionsFromLog(79, data)).toEqual([{ evolvesTo: 'Slowking', method: 'Piedra Agua' }]);
    expect(getSpeciesEvolutionsFromLog(221, data)).toEqual([{ evolvesTo: 'Mamoswine', method: 'Nivel 40' }]);
    expect(getSpeciesEvolutionsFromLog(133, data)).toEqual([
      { evolvesTo: 'Espeon', method: 'Piedra Solar' },
      { evolvesTo: 'Umbreon', method: 'Piedra Lunar' },
    ]);
    expect(getSpeciesEvolutionsFromLog(744, data)).toEqual([{ evolvesTo: 'Lycanroc-D', method: 'Piedra Noche' }]);

    // Entrenadores sin @offset
    expect(data.trainersById?.[1]?.trainerName).toBe('Lass Madison');
    expect(data.trainersById?.[1]?.pokemon[0]?.species).toBe('Nickit');

    // Salvajes con SOS y formas regionales
    expect(data.hasWildRandomized).toBe(true);
    expect(data.wildEncounters).toContain(21); // Spearow
    expect(data.wildEncounters).toContain(19); // Rattata-A
    expect(data.wildEncounters).toContain(938); // Tadbulb
  });

  it('parsea correctamente UPR FVX 1.6.2 con BST, H. ABILITY, PKEI y starters con objeto', () => {
    const data = parseRandomizerLog(SAMPLE_FVX_USUM_LOG);

    expect(data.gameVersion).toBe('Pokemon Ultra Sun (Ver. 1.2)');
    expect(data.starters?.map((s) => `${s.species}:${s.item}`)).toEqual([
      'Cyndaquil:Red Card',
      'Mudkip:TM64',
      'Oddish:Poké Toy',
    ]);
    expect(data.overrides?.[1]?.abilities).toEqual([
      { name: 'steelworker', isHidden: false },
      { name: 'levitate', isHidden: false },
      { name: 'bulletproof', isHidden: true },
    ]);
    expect(getSpeciesEvolutionsFromLog(2, data)).toEqual([{ evolvesTo: 'Venusaur', method: 'Nivel 30' }]);
  });

  it('valida los 4 archivos .log reales locales si están disponibles en disco', () => {
    const realLogs = [
      'd:\\Pokemon\\POkemon y megalokeys\\herramintas\\Rojo.gba.log',
      'd:\\Pokemon\\POkemon y megalokeys\\herramintas\\Randomizadores.log',
      'd:\\Pokemon\\POkemon y megalokeys\\herramintas.log',
      'd:\\Pokemon\\POkemon y megalokeys\\herramintas\\Rooms\\Roms Canonicas\\4.3ds\\7.PKM US (OROCHI IORI)\\us expandidso\\UPR-ZX-Expansion-v110.log',
    ];

    for (const filePath of realLogs) {
      if (!fs.existsSync(filePath)) continue;
      const text = fs.readFileSync(filePath, 'utf8');
      const parsed = parseRandomizerLog(text);
      const overrideCount = Object.keys(parsed.overrides || {}).length;
      const evoCount = Object.values(parsed.overrides || {}).reduce(
        (acc, o) => acc + (o.evolutions?.length || 0),
        0
      );
      const trainerCount = Object.keys(parsed.trainersById || {}).length;

      console.log(
        `[REAL LOG OK] ${filePath.split('\\').pop()} -> game=${parsed.gameVersion || '?'} | ver=${parsed.randomizerVersion || '?'} | starters=${parsed.starters?.map((s) => s.species).join(', ')} | overrides=${overrideCount} | evos=${evoCount} | trainers=${trainerCount} | wild=${parsed.wildEncounters.length}`
      );

      expect(overrideCount).toBeGreaterThan(100);
      expect(evoCount).toBeGreaterThan(10);
      expect(parsed.starters?.length ?? 0).toBeGreaterThanOrEqual(3);
      expect(trainerCount).toBeGreaterThan(50);
    }
  });
});
