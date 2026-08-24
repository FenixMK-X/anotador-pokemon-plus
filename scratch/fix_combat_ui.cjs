const fs = require('fs');
let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// 1. Remove Spotify state and JSX
content = content.replace(/const \[showSpotify, setShowSpotify\] = useState\(false\);\n/, '');
content = content.replace(
`            {/* Spotify Widget */}
            {showSpotify && (
              <div className="absolute top-2 left-2 z-50 opacity-50 hover:opacity-100 transition-opacity flex items-center gap-2">
                <iframe style={{borderRadius: '12px'}} src="https://open.spotify.com/embed/track/3znIACSXPLn3HFCf7moZ28?utm_source=generator&theme=0" width="250" height="80" frameBorder="0" allowFullScreen={false} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                <button onClick={() => setShowSpotify(false)} className="bg-black text-white p-2 rounded-full border border-gray-700">X</button>
              </div>
            )}
            {!showSpotify && (
              <button onClick={() => setShowSpotify(true)} className="absolute top-2 left-2 z-50 bg-black p-2 rounded-full border border-gray-700 opacity-50"><Music size={16}/></button>
            )}`, '');

// 2. Remove Music import
content = content.replace("import { ArrowLeft, Music, Backpack, RefreshCcw, Settings } from 'lucide-react';", "import { ArrowLeft, Backpack, RefreshCcw, Settings } from 'lucide-react';");

// 3. Swap sprite positions
content = content.replace(
`                      {/* Enemy (Left, Front) */}
                      {oppState && (
                        <div className="absolute left-[15%] top-[35%]">
                          <img src={\`https://play.pokemonshowdown.com/sprites/ani/\${oppState.species}.gif\`}
                               onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5/\${oppState.species}.png\`; }}
                               className={\`h-28 sm:h-40 drop-shadow-[0_0_15px_rgba(255,50,50,0.6)] \${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(oppId, false)}\`}
                               alt="Opponent" />
                        </div>
                      )}
                      
                      {/* Player (Right, Back) */}
                      {myState && (
                        <div className="absolute right-[10%] bottom-[15%]">
                          <img src={\`https://play.pokemonshowdown.com/sprites/ani-back/\${myState.species}.gif\`}
                               onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5back/\${myState.species}.png\`; }}
                               className={\`h-36 sm:h-56 drop-shadow-[0_0_15px_rgba(50,100,255,0.6)] \${myState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(myId, true)}\`}
                               alt="Active" />
                        </div>
                      )}`,
`                      {/* Enemy (Right, Front) */}
                      {oppState && (
                        <div className="absolute right-[10%] sm:right-[15%] top-[30%] sm:top-[35%]">
                          <img src={\`https://play.pokemonshowdown.com/sprites/ani/\${oppState.species}.gif\`}
                               onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5/\${oppState.species}.png\`; }}
                               className={\`h-28 sm:h-40 drop-shadow-[0_0_15px_rgba(255,50,50,0.6)] \${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(oppId, false)}\`}
                               alt="Opponent" />
                        </div>
                      )}
                      
                      {/* Player (Left, Back) */}
                      {myState && (
                        <div className="absolute left-[15%] sm:left-[20%] bottom-[15%] sm:bottom-[20%]">
                          <img src={\`https://play.pokemonshowdown.com/sprites/ani-back/\${myState.species}.gif\`}
                               onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5back/\${myState.species}.png\`; }}
                               className={\`h-36 sm:h-56 drop-shadow-[0_0_15px_rgba(50,100,255,0.6)] \${myState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(myId, true)}\`}
                               alt="Active" />
                        </div>
                      )}`
);

// 4. Add missing action logs
const oldLogs = `      } else if (action === '-fail') {
        setActionLog('¡Pero falló!'); delay = 800;
      } else if (action === '-block') {
        setActionLog('¡El ataque fue bloqueado!'); delay = 800;
      } else if (action === 'turn') {`;

const newLogs = `      } else if (action === '-fail') {
        setActionLog('¡Pero falló!'); delay = 800;
      } else if (action === '-block') {
        setActionLog('¡El ataque fue bloqueado!'); delay = 800;
      } else if (action === '-boost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(\`¡Estadística de \${pokeName} subió!\`); delay = 800;
      } else if (action === '-unboost') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(\`¡Estadística de \${pokeName} bajó!\`); delay = 800;
      } else if (action === '-status') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(\`¡\${pokeName} sufre un problema de estado!\`); delay = 800;
      } else if (action === '-curestatus') {
        const pokeName = parts[2] ? parts[2].substring(5) : '';
        setActionLog(\`¡\${pokeName} se curó!\`); delay = 800;
      } else if (action === 'turn') {`;

content = content.replace(oldLogs, newLogs);

fs.writeFileSync('src/pages/CombatPage.tsx', content);
