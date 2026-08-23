const fs = require('fs');

let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf-8');

// 1. Add imports for MOVES and EN_MOVES
if (!content.includes('EN_MOVES')) {
  content = content.replace(
    /import \{ LocalBattleEngine \} from '@\/lib\/showdown\/LocalBattleEngine';/,
    `import { LocalBattleEngine } from '@/lib/showdown/LocalBattleEngine';\nimport { EN_MOVES } from '@/data/englishNames';\nimport { MOVES } from '@/data/moves';`
  );
}

// 2. Add MOVE_TYPES mapping just inside CombatPage
const mappingCode = `
  const moveTypes = useRef<Record<string, string>>({});
  useEffect(() => {
    if (Object.keys(moveTypes.current).length === 0) {
      const map: Record<string, string> = {};
      for (const [id, enName] of Object.entries(EN_MOVES)) {
        const type = MOVES[Number(id)]?.type;
        if (type) map[enName.toLowerCase().replace(/[^a-z0-9]/g, '')] = type;
      }
      moveTypes.current = map;
    }
  }, []);
`;
content = content.replace(/const engineRef = useRef<LocalBattleEngine \| null>\(null\);/, 'const engineRef = useRef<LocalBattleEngine | null>(null);' + mappingCode);

// 3. Fix actionLog for -damage (don't overwrite text with "¡Golpe directo!")
content = content.replace(/setActionLog\(action === '-damage' \? '¡Golpe directo!' : 'Se recuperó HP\.'\);/, 'if (action === \'-heal\') setActionLog(\'Se recuperó HP.\');');

// 4. Update the move buttons to include type icons
const getTypeIconCode = `
  const getTypeIcon = (moveNameRaw: string) => {
    const moveId = moveNameRaw.toLowerCase().replace(/[^a-z0-9]/g, '');
    const type = moveTypes.current[moveId] || 'normal';
    
    // Iconos simples basados en emojis para simular el diseo de Persona 5
    const icons: Record<string, string> = {
      fire: '🔥', water: '💧', grass: '🌿', electric: '⚡', 
      ice: '❄️', fighting: '👊', poison: '☠️', ground: '🌍', 
      flying: '🌪️', psychic: '👁️', bug: '🐛', rock: '🪨', 
      ghost: '👻', dragon: '🐉', dark: '🌙', steel: '⚙️', fairy: '✨', normal: '⭐'
    };
    
    const colors: Record<string, string> = {
      fire: '#f08030', water: '#6890f0', grass: '#78c850', electric: '#f8d030',
      ice: '#98d8d8', fighting: '#c03028', poison: '#a040a0', ground: '#e0c068',
      flying: '#a890f0', psychic: '#f85888', bug: '#a8b820', rock: '#b8a038',
      ghost: '#705898', dragon: '#7038f8', dark: '#705848', steel: '#b8b8d0', fairy: '#ee99ac', normal: '#a8a878'
    };

    return <span className="inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-black mr-2 bg-white text-[12px] sm:text-[14px]" style={{backgroundColor: colors[type] || colors.normal}}>{icons[type] || icons.normal}</span>;
  };
`;

if (!content.includes('getTypeIcon')) {
  content = content.replace(/const HpBar = /, getTypeIconCode + '\n  const HpBar = ');
}

// 5. Update the Moves menu rendering
content = content.replace(
  /<div className="font-black italic uppercase text-sm sm:text-lg truncate drop-shadow-\[1px_1px_0_rgba\(0,0,0,0\.8\)\] pr-10">\{move\.move\}<\/div>/g,
  `<div className="flex items-center"><div className="font-black italic uppercase text-sm sm:text-lg truncate drop-shadow-[1px_1px_0_rgba(0,0,0,0.8)] pr-10 flex items-center">{getTypeIcon(move.move)}{move.move}</div></div>`
);

fs.writeFileSync('src/pages/CombatPage.tsx', content);
