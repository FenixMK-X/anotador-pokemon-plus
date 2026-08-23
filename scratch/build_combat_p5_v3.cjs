const fs = require('fs');
let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const startMarker = "        /* BATTLE ARENA */";
const endMarker = `          <div className="flex-1 flex items-center justify-center bg-gray-900">`;

const startIdx = content.indexOf(startMarker);
const endIdx = content.indexOf(endMarker);

if (startIdx === -1 || endIdx === -1) {
  console.error('Markers not found!');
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
              
              const headerText = menuLevel === 'pokemon' 
                ? \`¡ELIGE UN POKÉMON PARA INTERCAMBIAR! (SELECCIÓN DE EQUIPO)\`
                : \`¡ELIGE TU ATAQUE USANDO EL CÍRCULO CENTRAL DE \${myName.toUpperCase()}! (CÍRCULO DE ATAQUE)\`;

              return (
                <div className="flex-1 flex flex-col w-full relative bg-black overflow-hidden select-none">
                  
                  {/* TOP INSTRUCTION BAR */}
                  <div className="w-full bg-[#111] border-b-[3px] border-gray-700 py-1.5 px-4 z-50 flex items-center justify-center">
                    <p className="text-white font-black italic uppercase text-xs sm:text-sm md:text-base tracking-wider drop-shadow-[1px_1px_0_rgba(0,0,0,1)]">{headerText}</p>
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
                          className="absolute top-1/2 left-[30%] -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none w-[60%] max-w-lg"
                        >
                          <div className="bg-black/90 border-[4px] border-[#E60012] p-4 sm:p-6 text-center shadow-[8px_8px_0_0_rgba(230,0,18,1)] transform -skew-x-12" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                            <span className="text-white font-black italic uppercase text-xl sm:text-3xl lg:text-4xl tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{actionLog}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* LEFT PANEL: 60% BATTLE FIELD */}
                    <div className="w-[60%] h-full relative border-r-[6px] border-black z-10 shadow-[10px_0_20px_rgba(0,0,0,0.8)] flex flex-col">
                      {/* Dynamic Background */}
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-[#3a0a0a] to-black z-0">
                         {/* Grid Pattern */}
                         <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#E60012 1px, transparent 1px), linear-gradient(90deg, #E60012 1px, transparent 1px)', backgroundSize: '40px 40px', transform: 'perspective(500px) rotateX(60deg) scale(2)', transformOrigin: 'bottom' }} />
                      </div>
                      
                      {/* PLAYER HUD (Top Left as per mockup) */}
                      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-40 w-64 sm:w-80">
                        {myState && (
                          <div className="relative transform origin-top-left hover:scale-105 transition-transform duration-300">
                            <div className="absolute inset-0 bg-black translate-x-2 translate-y-2" style={{ clipPath: 'polygon(0 0, 100% 10%, 95% 100%, 5% 90%)' }} />
                            <div className="relative bg-[#E60012] p-2 sm:p-3 text-white border-2 border-black" style={{ clipPath: 'polygon(0 0, 100% 10%, 95% 100%, 5% 90%)' }}>
                              <div className="flex justify-between items-baseline drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                                <span className="font-black italic text-xl sm:text-2xl tracking-widest truncate">{myName.toUpperCase()}</span>
                                <span className="font-black italic text-yellow-400 text-sm sm:text-base">L{myState.rawDetails?.match(/L(\\d+)/)?.[1] || '50'}</span>
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <span className="text-[#55ff55] font-black italic drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">HP</span>
                                <div className="flex-1 h-3 sm:h-4 bg-gray-900 border-2 border-black transform -skew-x-12 relative overflow-hidden">
                                  <div className="h-full bg-yellow-400 transition-all duration-500" style={{ width: \`\${(() => {
                                    const m = (myState.hp||'').match(/^(\\d+)\\/(\\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (myState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%\` }} />
                                </div>
                              </div>
                              <div className="text-right font-black italic text-xl sm:text-2xl mt-1 tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                                {(myState.hp||'').match(/^(\\d+)\\/(\\d+)/)?.[0] || (myState.hp?.includes('fnt') ? '0' : '???')}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* ENEMY HUD (Bottom Left as per mockup) */}
                      <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 w-56 sm:w-72">
                        {oppState ? (
                          <div className="relative transform origin-bottom-left hover:scale-105 transition-transform duration-300">
                            <div className="absolute inset-0 bg-black translate-x-2 translate-y-2" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }} />
                            <div className="relative bg-teal-700 p-2 sm:p-3 text-white border-2 border-black" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                              <div className="font-black italic text-lg sm:text-xl tracking-widest mb-1 drop-shadow-[2px_2px_0_rgba(0,0,0,1)] truncate">{oppName.toUpperCase()}</div>
                              <div className="flex items-center gap-2">
                                <span className="text-[#55ff55] font-black italic drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">HP</span>
                                <div className="flex-1 h-3 sm:h-4 bg-gray-900 border-2 border-black transform -skew-x-12 relative overflow-hidden">
                                  <div className="h-full bg-green-500 transition-all duration-500" style={{ width: \`\${(() => {
                                    const m = (oppState.hp||'').match(/^(\\d+)\\/(\\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (oppState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%\` }} />
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : <span className="text-xs font-black italic text-white/50 uppercase tracking-widest bg-black/50 p-2 rounded z-40 relative">Esperando...</span>}
                      </div>

                      {/* BATTLE SPRITES - STANDARD POKEMON LAYOUT (Player=Left/Back, Enemy=Right/Front) */}
                      <div className="absolute inset-0 pointer-events-none overflow-visible z-20">
                        {/* Player (Left Foreground, Back Sprite) */}
                        {myState && (
                          <div className="absolute left-[5%] bottom-[5%] sm:bottom-[10%] z-30">
                            <img src={\`https://play.pokemonshowdown.com/sprites/ani-back/\${myState.species}.gif\`}
                                 onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5back/\${myState.species}.png\`; }}
                                 className={\`h-40 sm:h-56 md:h-72 lg:h-[22rem] drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] \${myState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(myId, false)}\`}
                                 alt="Active" />
                          </div>
                        )}

                        {/* Enemy (Right Background, Front Sprite) */}
                        {oppState && (
                          <div className="absolute right-[5%] top-[20%] sm:top-[25%] z-20">
                            <img src={\`https://play.pokemonshowdown.com/sprites/ani/\${oppState.species}.gif\`}
                                 onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5/\${oppState.species}.png\`; }}
                                 className={\`h-32 sm:h-48 md:h-64 lg:h-[18rem] drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] \${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(oppId, true)}\`}
                                 alt="Opponent" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* RIGHT PANEL: 40% COMMAND MENU */}
                    <div className="w-[40%] h-full bg-[#111] relative flex flex-col z-30 overflow-visible">
                      {/* Background Jagged Patterns for Right Panel */}
                      <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <div className="absolute inset-0 bg-[#E60012] opacity-90" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 80% 100%, 60% 60%, 20% 40%)' }} />
                        <div className="absolute inset-0 bg-black opacity-95" style={{ clipPath: 'polygon(100% 50%, 100% 100%, 0 100%, 0 70%, 40% 50%)' }} />
                      </div>

                      {(!isWait && !isBusy) ? (
                        <motion.div 
                          initial={{ x: 200, opacity: 0 }} 
                          animate={{ x: 0, opacity: 1 }} 
                          transition={{ type: "spring", stiffness: 350, damping: 28 }}
                          className="w-full h-full relative flex flex-col justify-between"
                        >
                          {/* THE COMMAND CIRCLE (Overlapping the exact border between 60/40 panels) */}
                          <div className="absolute left-[-70px] sm:left-[-100px] top-1/2 -translate-y-1/2 w-[140px] h-[140px] sm:w-[200px] sm:h-[200px] cursor-pointer select-none z-50 group"
                               onClick={() => menuLevel !== 'root' && !forceSwitch ? setMenuLevel('root') : null}>
                            <div className="absolute inset-0 bg-black rounded-full border-[6px] sm:border-[10px] border-white shadow-[0_0_30px_rgba(255,255,255,0.3)] group-hover:scale-105 transition-transform duration-300" />
                            <div className="absolute inset-[8px] sm:inset-[12px] bg-red-600 rounded-full border-[2px] sm:border-[4px] border-black flex flex-col items-center justify-center">
                              <span className="text-white font-black italic text-2xl sm:text-4xl md:text-5xl tracking-tighter leading-none text-center drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">
                                {menuLevel === 'pokemon' ? 'SELECCIÓN' : 'ATAQUE'}
                              </span>
                              <span className="text-white font-black text-[7px] sm:text-[10px] md:text-xs tracking-widest mt-1 bg-black px-2 py-0.5 border border-white rounded-sm drop-shadow-[1px_1px_0_rgba(0,0,0,1)]">
                                {menuLevel === 'pokemon' ? 'DE EQUIPO' : forceSwitch ? '⚠ CAMBIO' : '⊗ ACTIVO'}
                              </span>
                            </div>
                          </div>

                          {/* MOVES LIST (Fan out to the right from circle) */}
                          <div className="flex-1 relative z-40 flex items-center">
                            {menuLevel === 'root' && !forceSwitch && (
                              <div className="w-full pl-[60px] sm:pl-[100px] pr-2 sm:pr-8 flex flex-col justify-center gap-2 sm:gap-4">
                                {battleRequest?.active?.[0]?.moves.map((move: any, idx: number) => {
                                  const actionName = \`move \${idx + 1}\`;
                                  const isSelected = selectedAction === actionName;
                                  const isDisabled = move.disabled;
                                  const isTop = idx < 2; // Top 2 are Red, Bottom 2 are Black in mockup
                                  const bgColor = isDisabled ? 'bg-gray-800' : isSelected ? 'bg-white' : isTop ? 'bg-[#E60012]' : 'bg-black';
                                  const textColor = isDisabled ? 'text-gray-500' : isSelected ? 'text-black' : 'text-white';
                                  
                                  const clipPaths = [
                                    'polygon(8% 0, 100% 0, 92% 100%, 0 100%)',
                                    'polygon(0 0, 100% 8%, 98% 100%, 2% 92%)',
                                    'polygon(2% 8%, 98% 0, 100% 92%, 0 100%)',
                                    'polygon(0 0, 100% 0, 92% 100%, 8% 100%)'
                                  ];
                                  const clipPath = clipPaths[idx % 4];
                                  const rotate = \`rotate(\${(idx - 1.5) * 4}deg)\`;

                                  return (
                                    <motion.button key={idx}
                                      initial={{ x: -100, opacity: 0 }}
                                      animate={{ x: 0, opacity: 1 }}
                                      transition={{ type: "spring", stiffness: 400, damping: 20, delay: idx * 0.1 }}
                                      whileHover={!isDisabled ? { scale: 1.05, x: 10, filter: 'brightness(1.2)' } : {}}
                                      onClick={() => { if(!isDisabled) { handleAction(actionName); setMenuLevel('root'); } }}
                                      disabled={isDisabled}
                                      className={\`relative w-full py-3 sm:py-5 px-4 sm:px-6 text-left border-[3px] sm:border-[5px] border-black \${bgColor} \${textColor} shadow-[4px_4px_0_0_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center justify-between\`}
                                      style={{ clipPath, transform: rotate, transformOrigin: 'left center' }}>
                                      <div className="flex items-center flex-1 min-w-0">
                                        {getTypeIcon(move.move)}
                                        <span className="font-black italic uppercase text-lg sm:text-2xl md:text-3xl ml-2 tracking-wider drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)] truncate block">{move.move}</span>
                                      </div>
                                      {!isDisabled && (
                                        <div className="text-xs sm:text-sm md:text-base font-black bg-white text-black px-2 py-0.5 border-[3px] border-black transform skew-x-6 shrink-0 ml-2 shadow-[2px_2px_0_rgba(0,0,0,1)]">
                                          {move.pp}/{move.maxpp}
                                        </div>
                                      )}
                                    </motion.button>
                                  );
                                })}
                              </div>
                            )}

                            {/* POKEMON MENU */}
                            <AnimatePresence>
                              {menuLevel === 'pokemon' && (
                                <motion.div 
                                  initial={{ opacity: 0, x: 100 }} 
                                  animate={{ opacity: 1, x: 0 }} 
                                  exit={{ opacity: 0, x: 100 }}
                                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                  className="w-full pl-[60px] sm:pl-[100px] pr-2 sm:pr-6 flex flex-col justify-start gap-2 overflow-y-auto max-h-[80vh] py-4"
                                >
                                  {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                    const pSpecies = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                    const isFainted = poke.condition === '0 fnt';
                                    const isCurrentActive = poke.active && !isFainted;
                                    const actionName = \`switch \${idx + 1}\`;
                                    const pokeHp = poke.condition || '???';
                                    const hpMatch = pokeHp.match(/^(\\d+)\\/(\\d+)/);
                                    const hpPct = hpMatch ? (parseInt(hpMatch[1]) / parseInt(hpMatch[2])) * 100 : (pokeHp.includes('fnt') ? 0 : 100);
                                    
                                    return (
                                      <motion.button key={idx}
                                        initial={{ x: -50, opacity: 0 }}
                                        animate={{ x: 0, opacity: 1 }}
                                        transition={{ delay: idx * 0.08 }}
                                        whileHover={!isCurrentActive && !isFainted ? { scale: 1.05, x: 10 } : {}}
                                        onClick={() => { if(!isCurrentActive && !isFainted) { handleAction(actionName); setMenuLevel('root'); } }}
                                        disabled={isCurrentActive || isFainted}
                                        className={\`relative flex items-center p-2 sm:p-3 border-[3px] sm:border-[4px] border-black \${isCurrentActive ? 'bg-blue-900/80 text-white' : isFainted ? 'bg-gray-800 text-red-500 opacity-60 grayscale' : 'bg-[#E60012] text-white hover:bg-white hover:text-black'} shadow-[4px_4px_0_rgba(0,0,0,1)] transition-colors w-full\`}
                                        style={{ clipPath: idx % 2 === 0 ? 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' : 'polygon(0 5%, 95% 0, 100% 95%, 5% 100%)' }}>
                                        <img src={\`https://play.pokemonshowdown.com/sprites/dex/\${pSpecies}.png\`} alt={pSpecies} className={\`h-12 sm:h-16 drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)] \${isFainted ? 'grayscale' : ''}\`} />
                                        <div className="ml-2 flex-1 min-w-0 text-left">
                                          <div className="font-black italic uppercase text-sm sm:text-xl md:text-2xl leading-tight truncate drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)]">{poke.ident?.substring(4) || '???'}</div>
                                          <div className="flex items-center gap-1 mt-1">
                                            <span className="text-[10px] sm:text-xs font-black italic text-[#55ff55] drop-shadow-[1px_1px_0_rgba(0,0,0,1)]">HP</span>
                                            <div className="flex-1 h-2 sm:h-3 bg-gray-900 border-2 border-black transform -skew-x-12 overflow-hidden">
                                              <div className="bg-green-500 h-full" style={{ width: \`\${hpPct}%\` }} />
                                            </div>
                                          </div>
                                          <div className="text-[10px] sm:text-sm font-black text-right mt-0.5 tracking-widest">{hpMatch ? \`\${hpMatch[1]}/\${hpMatch[2]}\` : isFainted ? 'KO' : '???'}</div>
                                        </div>
                                      </motion.button>
                                    );
                                  })}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* BOTTOM ACTION BAR */}
                          <div className="w-full bg-[#0a0a0a] border-t-[4px] border-[#E60012] py-2 sm:py-3 px-2 flex justify-end gap-2 sm:gap-4 z-50 shadow-[0_-5px_15px_rgba(230,0,18,0.3)]">
                            <motion.button whileHover={{ scale: 1.1, rotate: -3 }} className="flex items-center gap-1 sm:gap-2 bg-white text-black border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-gray-200" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                              <Backpack className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                              <span>OBJETO</span>
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.1, rotate: 3 }} onClick={() => setMenuLevel('pokemon')} className={\`flex items-center gap-1 sm:gap-2 \${menuLevel === 'pokemon' ? 'bg-[#E60012]' : 'bg-black'} text-white border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-[#cc0000]\`} style={{ clipPath: 'polygon(0 5%, 95% 0, 100% 95%, 5% 100%)' }}>
                              <RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                              <span>CAMBIAR</span>
                            </motion.button>
                            {menuLevel === 'pokemon' ? (
                              <motion.button whileHover={{ scale: 1.1, rotate: -3 }} onClick={() => !forceSwitch && setMenuLevel('root')} className="flex items-center gap-1 sm:gap-2 bg-white text-black border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-gray-200" style={{ clipPath: 'polygon(5% 5%, 95% 0, 100% 95%, 0 100%)' }}>
                                <span>VOLVER</span>
                              </motion.button>
                            ) : (
                              <motion.button whileHover={{ scale: 1.1, rotate: -3 }} className="flex items-center gap-1 sm:gap-2 bg-[#E60012] text-white border-[3px] border-black px-2 sm:px-4 py-1.5 sm:py-2 shadow-[3px_3px_0_rgba(0,0,0,1)] text-[10px] sm:text-sm md:text-base font-black italic uppercase transition-colors hover:bg-[#cc0000]" style={{ clipPath: 'polygon(5% 5%, 95% 0, 100% 95%, 0 100%)' }}>
                                <Settings className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
                                <span>MECÁNICA</span>
                              </motion.button>
                            )}
                          </div>
                        </motion.div>
                      ) : (
                        <div className="flex-1 flex items-center justify-center">
                          <div className="text-[#E60012] font-black italic uppercase text-2xl animate-pulse tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">Esperando...</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
          </>
        ) : (`;

const result = content.substring(0, startIdx) + newArena + content.substring(endIdx);
fs.writeFileSync('src/pages/CombatPage.tsx', result);
console.log('SUCCESS: Battle Arena UI rewritten to fix sprites and background!');
