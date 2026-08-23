const fs = require('fs');

let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf-8');

// 1. Remove the overlay for waiting
content = content.replace(/\{\(isWait \|\| isBusy\) && \([\s\S]*?\}\)/, '');

// 2. Add the new styles
const newStyles = `
  @keyframes attackForward {
    0% { transform: translateX(0) scale(1) rotate(0deg); }
    40% { transform: translateX(-20px) scale(0.9) rotate(-5deg); }
    100% { transform: translateX(100px) scale(1.1) rotate(10deg); opacity: 0; }
  }
  @keyframes attackBack {
    0% { transform: translateX(0) scale(1) rotate(0deg); }
    40% { transform: translateX(20px) scale(0.9) rotate(5deg); }
    100% { transform: translateX(-100px) scale(1.1) rotate(-10deg); opacity: 0; }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); filter: brightness(1); }
    20% { transform: translateX(-15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    40% { transform: translateX(15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    60% { transform: translateX(-15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
    80% { transform: translateX(15px); filter: brightness(2) sepia(1) hue-rotate(300deg); }
  }
  @keyframes faintDrop {
    0% { transform: translateY(0) scale(1); opacity: 1; filter: grayscale(0); }
    100% { transform: translateY(100px) scale(0.5); opacity: 0; filter: grayscale(1); }
  }
  @keyframes slideIn {
    0% { transform: translateX(200px) skewX(20deg); opacity: 0; }
    100% { transform: translateX(0) skewX(0deg); opacity: 1; }
  }
  @keyframes p5Pulse {
    0%, 100% { transform: scale(1); box-shadow: 0 0 0px rgba(0,0,0,0); }
    50% { transform: scale(1.02); box-shadow: 0 0 15px rgba(220,38,38,0.5); }
  }
  @keyframes p5RayOut {
    0% { transform: translateX(-50px) scale(0.5); opacity: 0; }
    100% { transform: translateX(0) scale(1); opacity: 1; }
  }
  .p5-move-btn {
    clip-path: polygon(0 0, 100% 10%, 95% 100%, 5% 90%);
    transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  .p5-move-btn:hover:not(:disabled) {
    transform: scale(1.1) translateX(10px) !important;
    filter: brightness(1.2);
  }
  .p5-command-hub {
    clip-path: polygon(0 0, 100% 10%, 90% 100%, 10% 90%);
  }
  @keyframes floatAction {
    0% { transform: translate(-50%, -50%) scale(0.8) skewX(-12deg); opacity: 0; }
    20% { transform: translate(-50%, -50%) scale(1.2) skewX(-12deg); opacity: 1; }
    80% { transform: translate(-50%, -50%) scale(1) skewX(-12deg); opacity: 1; }
    100% { transform: translate(-50%, -60%) scale(0.9) skewX(-12deg); opacity: 0; }
  }
`;
content = content.replace(/const p5Styles = `[\s\S]*?`;/, 'const p5Styles = `' + newStyles + '`;');

// 3. Update the Action Log animation in the center
const newActionLog = `
                    {/* Action Log */}
                    {actionLog && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none w-11/12 max-w-lg animate-[floatAction_1s_ease-in-out_forwards]">
                        <div className="bg-black/90 border-[4px] border-red-600 p-3 sm:p-5 text-center shadow-[6px_6px_0_0_rgba(220,38,38,1)] transform -skew-x-12">
                          <span className="text-white font-black italic uppercase text-2xl sm:text-4xl tracking-widest" style={{textShadow: '2px 2px 0 #000, -1px -1px 0 #000'}}>{actionLog}</span>
                        </div>
                      </div>
                    )}
`;
content = content.replace(/\{\/\* Action Log \*\/\}[\s\S]*?\{\/\* PLAYER \*\/\}/, newActionLog.trim() + '\n\n                    {/* PLAYER */}');

// 4. Update Radial Menu
const newRadialMenu = `
                    {/* P5 RADIAL MENU */}
                    {(!isWait && !isBusy) && (
                      <div className="absolute bottom-4 left-4 sm:bottom-8 sm:left-12 z-40">
                        <div className="relative w-40 h-40 sm:w-48 sm:h-48">
                          
                          {/* Main Hub */}
                          <div 
                            className={\`absolute inset-0 z-20 flex flex-col items-center justify-center cursor-pointer select-none transition-transform duration-300 \${menuLevel === 'root' ? 'animate-[p5Pulse_2s_infinite] scale-100' : 'scale-75'}\`}
                            onClick={() => menuLevel !== 'root' && !forceSwitch ? setMenuLevel('root') : null}
                          >
                            {/* Outer Black Ring */}
                            <div className="absolute inset-0 bg-black rounded-full shadow-[0_0_20px_rgba(0,0,0,0.8)] border-[6px] border-white"></div>
                            {/* Inner Red Core */}
                            <div className="absolute inset-2 bg-red-600 rounded-full border-4 border-black flex flex-col items-center justify-center transform -rotate-12">
                              <span className="text-white font-black italic text-3xl sm:text-4xl tracking-tighter leading-none" style={{textShadow: '3px 3px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 1px 1px 0 #000'}}>COMMAND</span>
                              <div className="flex items-center gap-1 mt-1 bg-white px-2 py-0.5 rounded-full border-2 border-black transform rotate-6">
                                <span className="text-black font-black text-[10px] sm:text-xs tracking-widest">{forceSwitch ? '⚠ CAMBIO' : '⊗ ACTIVE'}</span>
                              </div>
                            </div>
                          </div>

                          {/* Root options */}
                          {menuLevel === 'root' && !forceSwitch && (
                            <div className="absolute inset-0 z-10 pointer-events-none">
                              <button onClick={() => setMenuLevel('moves')}
                                className="absolute top-2 -right-24 sm:-right-32 w-36 sm:w-48 pointer-events-auto bg-red-600 text-white border-[4px] border-black p5-move-btn px-4 py-2 sm:py-3 animate-[p5RayOut_0.3s_ease-out_both] shadow-[4px_4px_0_rgba(0,0,0,1)]"
                                style={{ transformOrigin: 'left center', animationDelay: '0.1s', transform: 'rotate(-15deg)' }}>
                                <span className="font-black italic uppercase text-lg sm:text-2xl drop-shadow-[2px_2px_0_rgba(0,0,0,1)] tracking-widest">ATAQUES</span>
                              </button>
                              <button onClick={() => setMenuLevel('pokemon')}
                                className="absolute top-24 -right-20 sm:-right-28 w-36 sm:w-48 pointer-events-auto bg-blue-600 text-white border-[4px] border-black p5-move-btn px-4 py-2 sm:py-3 animate-[p5RayOut_0.3s_ease-out_both] shadow-[4px_4px_0_rgba(0,0,0,1)]"
                                style={{ transformOrigin: 'left center', animationDelay: '0.2s', transform: 'rotate(10deg)' }}>
                                <span className="font-black italic uppercase text-lg sm:text-2xl drop-shadow-[2px_2px_0_rgba(0,0,0,1)] tracking-widest">POKÉMON</span>
                              </button>
                            </div>
                          )}

                          {/* Moves menu */}
                          {menuLevel === 'moves' && (
                            <div className="absolute top-1/2 left-[90%] -translate-y-1/2 flex flex-col gap-1 w-56 sm:w-72 z-10">
                              {battleRequest?.active?.[0]?.moves.map((move: any, idx: number) => {
                                const actionName = \`move \${idx + 1}\`;
                                const isSelected = selectedAction === actionName;
                                const isDisabled = move.disabled;
                                
                                // Calculate angle for fanning out
                                const totalMoves = battleRequest.active[0].moves.length;
                                const middle = (totalMoves - 1) / 2;
                                const angle = (idx - middle) * 12; // degrees spread
                                
                                return (
                                  <button key={idx}
                                    onClick={() => { if(!isDisabled) { handleAction(actionName); setMenuLevel('root'); } }}
                                    disabled={isDisabled}
                                    className={\`relative p-2 pl-4 text-left border-[4px] border-black p5-move-btn origin-left animate-[p5RayOut_0.3s_ease-out_both] \${isDisabled ? 'bg-gray-800 text-gray-500' : isSelected ? 'bg-white text-black ring-4 ring-white' : 'bg-red-600 text-white'}\`}
                                    style={{ 
                                      animationDelay: \`\${idx * 0.05}s\`,
                                      transform: \`rotate(\${angle}deg) translateX(\${Math.abs(angle)}px)\`,
                                      boxShadow: '4px 4px 0 rgba(0,0,0,1)'
                                    }}>
                                    <div className="font-black italic uppercase text-sm sm:text-lg truncate drop-shadow-[1px_1px_0_rgba(0,0,0,0.8)] pr-10">{move.move}</div>
                                    {!isDisabled && <div className="absolute top-1/2 -translate-y-1/2 right-3 text-[10px] sm:text-xs font-black text-black bg-white/90 px-1.5 py-0.5 rounded border-2 border-black transform rotate-3">{move.pp}/{move.maxpp}</div>}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {/* Pokemon menu */}
                          {menuLevel === 'pokemon' && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 grid grid-cols-2 sm:grid-cols-3 gap-2 w-72 sm:w-96 z-10">
                              {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                const pSpecies = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                const isFainted = poke.condition === '0 fnt';
                                const isCurrentActive = poke.active && !isFainted;
                                const actionName = \`switch \${idx + 1}\`;
                                const isSelected = selectedAction === actionName;
                                return (
                                  <button key={idx}
                                    onClick={() => { if(!isCurrentActive && !isFainted) { handleAction(actionName); setMenuLevel('root'); } }}
                                    disabled={isCurrentActive || isFainted}
                                    className={\`relative p-1 border-[4px] border-black p5-move-btn origin-bottom animate-[p5RayOut_0.3s_ease-out_both] flex flex-col items-center justify-center \${isSelected ? 'bg-white text-black' : isCurrentActive ? 'bg-blue-600/50 text-white' : isFainted ? 'bg-gray-900 text-red-500 opacity-70' : 'bg-red-600 text-white hover:bg-red-500'}\`}
                                    style={{ 
                                      animationDelay: \`\${idx * 0.05}s\`,
                                      boxShadow: '3px 3px 0 rgba(0,0,0,1)'
                                    }}>
                                    <img src={\`https://play.pokemonshowdown.com/sprites/dex/\${pSpecies}.png\`} alt={pSpecies} className={\`h-12 -mb-2 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] \${isFainted ? 'grayscale' : ''}\`} />
                                    <span className="text-[10px] sm:text-xs font-black italic uppercase leading-tight truncate w-full text-center drop-shadow-[1px_1px_0_rgba(0,0,0,0.5)]">{poke.ident?.substring(4) || '???'}</span>
                                    <span className={\`text-[9px] font-black transform -rotate-3 \${isFainted ? 'text-red-400' : isCurrentActive ? 'text-blue-300' : 'text-green-300'}\`}>
                                      {isCurrentActive ? 'EN CAMPO' : poke.condition}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
`;

content = content.replace(/\{\/\* P5 RADIAL MENU \*\/\}[\s\S]*?(?=<\/>)/, newRadialMenu.trim() + '\n                  ');

fs.writeFileSync('src/pages/CombatPage.tsx', content);
