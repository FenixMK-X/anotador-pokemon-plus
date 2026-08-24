const fs = require('fs');
let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// Remove showSpotify state
content = content.replace("  const [showSpotify, setShowSpotify] = useState(true);\r\n", '');
content = content.replace("  const [showSpotify, setShowSpotify] = useState(true);\n", '');

// Remove Music from imports (if still there)
content = content.replace("import { ArrowLeft, Music, Backpack, RefreshCcw, Settings } from 'lucide-react';", "import { ArrowLeft, Backpack, RefreshCcw, Settings } from 'lucide-react';");

// Find the BATTLE ARENA section and replace everything from there to the loading screen
const startMarker = "        /* BATTLE ARENA */";
const endMarker = `          <div className="flex-1 flex items-center justify-center bg-gray-900">`;

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1) {
  console.error('Markers not found!', { startIdx, endIdx });
  process.exit(1);
}

const newArena = `        /* BATTLE ARENA */
        ) : (battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch) ? (
          <>
            {(() => {
              const myId = battleRequest.side?.id || 'p1';
              const oppId = myId === 'p1' ? 'p2' : 'p1';
              const myState = battleState[myId as 'p1'|'p2'];
              const oppState = battleState[oppId as 'p1'|'p2'];
              const myName = myState?.name || '???';
              const oppName = oppState?.name || 'ENEMIGO';
              
              // Header instruction text
              const headerText = menuLevel === 'pokemon' 
                ? \`¡ELIGE UN POKÉMON PARA INTERCAMBIAR! (SELECCIÓN DE EQUIPO)\`
                : \`¡ELIGE TU ATAQUE USANDO EL CÍRCULO CENTRAL DE \${myName.toUpperCase()}! (CÍRCULO DE ATAQUE)\`;

              return (
                <div className="flex-1 flex flex-col w-full relative bg-black overflow-hidden">
                  
                  {/* TOP INSTRUCTION BAR */}
                  <div className="w-full bg-zinc-900 border-b-4 border-red-600 py-2 px-4 z-40" style={{ clipPath: 'polygon(0 0, 100% 0, 98% 100%, 2% 100%)' }}>
                    <p className="text-white font-black italic uppercase text-xs sm:text-sm md:text-base text-center tracking-wider drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{headerText}</p>
                  </div>

                  {/* MAIN CONTENT AREA */}
                  <div className="flex-1 flex w-full relative overflow-hidden">

                    {/* Action Log Central Overlay */}
                    <AnimatePresence>
                      {actionLog && (
                        <motion.div 
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: [1.15, 1], opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="absolute top-1/2 left-[30%] -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none w-[55%] max-w-md"
                        >
                          <div className="bg-black/90 border-[4px] border-red-600 p-3 sm:p-5 text-center shadow-[6px_6px_0_0_rgba(220,38,38,1)] transform -skew-x-12" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                            <span className="text-white font-black italic uppercase text-xl sm:text-3xl tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{actionLog}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* LEFT PANEL: ~60% BATTLE FIELD */}
                    <div className="w-[58%] h-full relative bg-[url('https://play.pokemonshowdown.com/sprites/bg-default.png')] bg-cover bg-center flex flex-col justify-between border-r-4 border-black" style={{ clipPath: 'polygon(0 0, 100% 0, 92% 100%, 0 100%)' }}>
                      <div className="absolute inset-0 bg-red-950/50 mix-blend-multiply" />
                      
                      {/* PLAYER HUD (Top Left) - Like the mockup */}
                      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 z-20">
                        {myState && (
                          <HpBar hp={myState.hp} name={myState.name} rawDetails={myState.rawDetails || ''} isOpponent={false} />
                        )}
                      </div>

                      {/* ENEMY HUD (Bottom Left) - Like the mockup */}
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 z-20">
                        {oppState ? (
                          <HpBar hp={oppState.hp} name={oppState.name} rawDetails={oppState.rawDetails || ''} isOpponent={true} />
                        ) : <span className="text-xs font-black italic text-white/50 uppercase tracking-widest">Esperando...</span>}
                      </div>

                      {/* BATTLE SPRITES */}
                      <div className="absolute inset-0 pointer-events-none">
                        {/* Enemy (Left, Front) */}
                        {oppState && (
                          <div className="absolute left-[8%] sm:left-[12%] bottom-[20%] sm:bottom-[25%]">
                            <img src={\`https://play.pokemonshowdown.com/sprites/ani/\${oppState.species}.gif\`}
                                 onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5/\${oppState.species}.png\`; }}
                                 className={\`h-24 sm:h-36 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] \${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(oppId, false)}\`}
                                 alt="Opponent" />
                          </div>
                        )}
                        
                        {/* Player (Right-Center, Back) - Big and prominent */}
                        {myState && (
                          <div className="absolute right-[5%] sm:right-[8%] bottom-[10%] sm:bottom-[12%]">
                            <img src={\`https://play.pokemonshowdown.com/sprites/ani-back/\${myState.species}.gif\`}
                                 onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5back/\${myState.species}.png\`; }}
                                 className={\`h-36 sm:h-52 md:h-64 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)] \${myState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(myId, true)}\`}
                                 alt="Active" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* RIGHT PANEL: ~42% COMMAND MENU */}
                    <div className="w-[42%] h-full bg-zinc-900 relative flex flex-col z-20" style={{ marginLeft: '-4%' }}>
                      {(!isWait && !isBusy) ? (
                        <motion.div 
                          initial={{ x: 200, opacity: 0 }} 
                          animate={{ x: 0, opacity: 1 }} 
                          transition={{ type: "spring", stiffness: 350, damping: 28 }}
                          className="w-full h-full relative flex flex-col"
                        >
                          {/* THE COMMAND CIRCLE (Overlapping left panel) */}
                          <div className="absolute left-[-60px] sm:left-[-90px] top-1/2 -translate-y-1/2 w-32 h-32 sm:w-44 sm:h-44 cursor-pointer select-none z-30"
                               onClick={() => menuLevel !== 'root' && !forceSwitch ? setMenuLevel('root') : null}>
                            <div className="absolute inset-0 bg-red-600 rounded-full border-[6px] sm:border-[8px] border-black shadow-[0_0_25px_rgba(255,0,0,0.4)]" />
                            <div className="absolute inset-[6px] sm:inset-2 bg-black rounded-full border-[4px] sm:border-[6px] border-white flex flex-col items-center justify-center">
                              <span className="text-white font-black italic text-xl sm:text-3xl md:text-4xl tracking-tighter leading-none" style={{textShadow: '2px 2px 0 #000'}}>
                                {menuLevel === 'pokemon' ? 'SELECCIÓN' : 'ATAQUE'}
                              </span>
                              <span className="text-white font-black text-[8px] sm:text-xs tracking-widest mt-0.5 bg-red-600 px-2 py-0.5 border border-black">
                                {menuLevel === 'pokemon' ? 'DE EQUIPO' : forceSwitch ? '⚠ CAMBIO' : '⊗ ACTIVO'}
                              </span>
                            </div>
                          </div>

                          {/* MOVES LIST (Fan out to the right from circle) */}
                          {menuLevel === 'root' && !forceSwitch && (
                            <div className="flex-1 flex flex-col justify-center pl-[60px] sm:pl-[70px] pr-2 gap-2 sm:gap-3">
                              {battleRequest?.active?.[0]?.moves.map((move: any, idx: number) => {
                                const actionName = \`move \${idx + 1}\`;
                                const isSelected = selectedAction === actionName;
                                const isDisabled = move.disabled;
                                const isRed = idx < 2;
                                const bgColor = isDisabled ? 'bg-gray-800' : isSelected ? 'bg-white' : isRed ? 'bg-red-600' : 'bg-zinc-950';
                                const textColor = isDisabled ? 'text-gray-500' : isSelected ? 'text-black' : 'text-white';
                                
                                return (
                                  <motion.button key={idx}
                                    initial={{ x: -80, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 500, damping: 22, delay: idx * 0.08 }}
                                    whileHover={!isDisabled ? { scale: 1.06, x: 15 } : {}}
                                    onClick={() => { if(!isDisabled) { handleAction(actionName); setMenuLevel('root'); } }}
                                    disabled={isDisabled}
                                    className={\`relative py-2 sm:py-3 px-3 sm:px-5 text-left border-[3px] sm:border-[4px] border-black \${bgColor} \${textColor} shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-colors cursor-pointer\`}
                                    style={{ clipPath: 'polygon(0 0, 100% 8%, 97% 100%, 3% 92%)', transform: \`rotate(\${(idx - 1.5) * 4}deg)\` }}>
                                    <div className="flex items-center">
                                      {getTypeIcon(move.move)}
                                      <span className="font-black italic uppercase text-sm sm:text-lg md:text-xl ml-1 tracking-wider drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)] truncate">{move.move}</span>
                                    </div>
                                    {!isDisabled && <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-3 text-[9px] sm:text-xs font-black bg-white/90 text-black px-1.5 py-0.5 border-2 border-black transform skew-x-6">{move.pp}/{move.maxpp}</div>}
                                  </motion.button>
                                );
                              })}
                            </div>
                          )}

                          {/* POKEMON MENU (Inside Right Panel) */}
                          <AnimatePresence>
                            {menuLevel === 'pokemon' && (
                              <motion.div 
                                initial={{ opacity: 0, x: 50 }} 
                                animate={{ opacity: 1, x: 0 }} 
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                className="flex-1 flex flex-col justify-center pl-[60px] sm:pl-[70px] pr-2 gap-2 overflow-y-auto py-2"
                              >
                                {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                  const pSpecies = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                  const isFainted = poke.condition === '0 fnt';
                                  const isCurrentActive = poke.active && !isFainted;
                                  const actionName = \`switch \${idx + 1}\`;
                                  const pokeHp = poke.condition || '???';
                                  const hpMatch = pokeHp.match(/^(\\d+)\\/(\\d+)/);
                                  const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (pokeHp.includes('fnt') ? 0 : 100);
                                  const hpColor = hpPct > 50 ? 'bg-[#55ff55]' : hpPct > 20 ? 'bg-yellow-400' : 'bg-red-500';
                                  
                                  return (
                                    <motion.button key={idx}
                                      initial={{ x: -50, opacity: 0 }}
                                      animate={{ x: 0, opacity: 1 }}
                                      transition={{ delay: idx * 0.06 }}
                                      whileHover={!isCurrentActive && !isFainted ? { scale: 1.04, x: 8 } : {}}
                                      onClick={() => { if(!isCurrentActive && !isFainted) { handleAction(actionName); setMenuLevel('root'); } }}
                                      disabled={isCurrentActive || isFainted}
                                      className={\`relative flex items-center p-1.5 sm:p-2 border-[3px] border-black \${isCurrentActive ? 'bg-blue-900/80 text-white' : isFainted ? 'bg-gray-800 text-red-500 opacity-50 grayscale' : 'bg-red-600 text-white hover:bg-white hover:text-black'} shadow-[3px_3px_0_rgba(0,0,0,1)] transition-colors\`}
                                      style={{ clipPath: 'polygon(0 0, 100% 5%, 98% 100%, 2% 95%)' }}>
                                      <img src={\`https://play.pokemonshowdown.com/sprites/dex/\${pSpecies}.png\`} alt={pSpecies} className={\`h-10 sm:h-14 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)] \${isFainted ? 'grayscale' : ''}\`} />
                                      <div className="ml-2 flex-1 min-w-0">
                                        <div className="font-black italic uppercase text-xs sm:text-base leading-tight truncate">{poke.ident?.substring(4) || '???'}</div>
                                        <div className="flex items-center gap-1 mt-0.5">
                                          <span className="text-[9px] sm:text-[10px] font-bold opacity-80">HP</span>
                                          <div className="flex-1 h-1.5 sm:h-2 bg-gray-900 border border-black rounded-sm overflow-hidden">
                                            <div className={\`\${hpColor} h-full transition-all duration-700\`} style={{ width: \`\${hpPct}%\` }} />
                                          </div>
                                        </div>
                                        <div className="text-[10px] sm:text-xs font-black mt-0.5">{hpMatch ? \`\${hpMatch[1]}/\${hpMatch[2]}\` : isFainted ? 'KO' : '???'}</div>
                                      </div>
                                    </motion.button>
                                  );
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* BOTTOM ACTION BAR (OBJETO, CAMBIAR POKÉMON, MECÁNICA/VOLVER) */}
                          <div className="w-full bg-black border-t-4 border-red-600 py-2 px-2 sm:px-4 flex items-center justify-end gap-2 sm:gap-3 z-40">
                            <motion.button whileHover={{ scale: 1.08 }} className="flex items-center gap-1 bg-zinc-800 text-white border-[3px] border-black px-2 sm:px-3 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-xs font-black italic uppercase" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                              <Backpack className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                              <span className="hidden sm:inline">OBJETO</span>
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.08 }} onClick={() => setMenuLevel('pokemon')} className={\`flex items-center gap-1 \${menuLevel === 'pokemon' ? 'bg-red-600' : 'bg-zinc-800'} text-white border-[3px] border-black px-2 sm:px-3 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-xs font-black italic uppercase\`} style={{ clipPath: 'polygon(0 5%, 95% 0, 100% 95%, 5% 100%)' }}>
                              <RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                              <span className="hidden sm:inline">CAMBIAR POKÉMON</span>
                            </motion.button>
                            {menuLevel === 'pokemon' ? (
                              <motion.button whileHover={{ scale: 1.08 }} onClick={() => !forceSwitch && setMenuLevel('root')} className="flex items-center gap-1 bg-white text-black border-[3px] border-black px-2 sm:px-3 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-xs font-black italic uppercase" style={{ clipPath: 'polygon(5% 5%, 95% 0, 100% 95%, 0 100%)' }}>
                                <span>VOLVER</span>
                              </motion.button>
                            ) : (
                              <motion.button whileHover={{ scale: 1.08 }} className="flex items-center gap-1 bg-zinc-700 text-white border-[3px] border-black px-2 sm:px-3 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-xs font-black italic uppercase" style={{ clipPath: 'polygon(5% 5%, 95% 0, 100% 95%, 0 100%)' }}>
                                <Settings className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                                <span className="hidden sm:inline">MECÁNICA</span>
                              </motion.button>
                            )}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="flex-1 flex items-center justify-center">
                          <div className="text-white/30 font-black italic uppercase text-lg animate-pulse">Esperando...</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
          </>
        ) : (
`;

const result = content.substring(0, startIdx) + newArena + content.substring(endIdx);
fs.writeFileSync('src/pages/CombatPage.tsx', result);
console.log('SUCCESS: Battle Arena UI completely rewritten!');
