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

              return (
                <div className="flex-1 flex items-center justify-center bg-neutral-950 p-2 sm:p-4 font-sans select-none overflow-hidden h-full">
                  {/* Aspect Ratio Container 16:9 */}
                  <div className="relative w-full max-w-7xl aspect-[16/9] bg-black border-4 border-neutral-900 shadow-2xl rounded-lg overflow-hidden flex flex-row">
                    
                    {/* Action Log Central Overlay */}
                    <AnimatePresence>
                      {actionLog && (
                        <motion.div 
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: [1.15, 1], opacity: 1 }}
                          exit={{ scale: 0.8, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none w-[80%] max-w-2xl"
                        >
                          <div className="bg-black/95 border-[4px] border-[#E60012] p-4 sm:p-6 text-center shadow-[8px_8px_0_0_rgba(230,0,18,1)] transform -skew-x-12" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                            <span className="text-white font-black italic uppercase text-xl sm:text-3xl lg:text-4xl tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{actionLog}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* ============================================================ */}
                    {/* LEFT PANEL (60%): BATTLE AREA                                */}
                    {/* ============================================================ */}
                    <div className="relative w-[60%] h-full overflow-hidden bg-gradient-to-t from-red-950/80 via-neutral-900 to-black z-10 border-r-4 border-black">
                      {/* Stylized volcanic background */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-orange-600/40 via-red-900/20 to-transparent pointer-events-none" />
                      
                      {/* HUD: Player (Top Left) */}
                      <div className="absolute top-4 left-4 z-30">
                        {myState && (
                          <div 
                            className="bg-black border-2 border-red-600 p-2 sm:p-3 pr-4 sm:pr-8 shadow-[4px_4px_0px_rgba(230,0,18,1)] sm:shadow-[6px_6px_0px_rgba(230,0,18,1)] text-white transform -rotate-1 origin-top-left"
                            style={{ clipPath: 'polygon(0% 0%, 96% 0%, 100% 100%, 4% 100%)' }}
                          >
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="bg-red-600 px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-black italic tracking-widest text-black">
                                LVL {myState.rawDetails?.match(/L(\\d+)/)?.[1] || '50'}
                              </div>
                              <h3 className="text-sm sm:text-xl font-extrabold italic tracking-wider truncate max-w-[150px]">{myName.toUpperCase()}</h3>
                            </div>
                            <div className="mt-1 sm:mt-2 flex items-center gap-2">
                              <span className="text-[10px] sm:text-xs font-black italic text-emerald-400">HP</span>
                              <div className="w-24 sm:w-44 h-2 sm:h-3.5 bg-neutral-900 border border-neutral-700 overflow-hidden">
                                <motion.div 
                                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-300"
                                  initial={{ width: '100%' }}
                                  animate={{ width: \`\${(() => {
                                    const m = (myState.hp||'').match(/^(\\d+)\\/(\\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (myState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%\` }}
                                  transition={{ duration: 0.3 }}
                                />
                              </div>
                              <span className="text-[10px] sm:text-xs font-black italic tracking-tight">
                                {(myState.hp||'').match(/^(\\d+)\\/(\\d+)/)?.[0] || (myState.hp?.includes('fnt') ? '0' : '???')}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* HUD: Enemy (Bottom Left) */}
                      <div className="absolute bottom-4 left-4 z-30">
                        {oppState ? (
                          <div 
                            className="bg-black/90 border-2 border-white/80 p-1.5 sm:p-2 pr-4 sm:pr-6 text-white transform rotate-1 origin-bottom-left"
                            style={{ clipPath: 'polygon(4% 0%, 100% 0%, 96% 100%, 0% 100%)' }}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] sm:text-xs font-bold tracking-widest text-red-500">ENEMIGO</span>
                              <span className="text-xs sm:text-sm font-extrabold italic truncate max-w-[150px]">{oppName.toUpperCase()} LVL {oppState.rawDetails?.match(/L(\\d+)/)?.[1] || '50'}</span>
                            </div>
                            <div className="mt-1 sm:mt-1.5 flex items-center gap-2">
                              <div className="w-24 sm:w-36 h-1.5 sm:h-2.5 bg-neutral-900 border border-neutral-700 overflow-hidden">
                                <motion.div 
                                  className="h-full bg-emerald-500"
                                  initial={{ width: '100%' }}
                                  animate={{ width: \`\${(() => {
                                    const m = (oppState.hp||'').match(/^(\\d+)\\/(\\d+)/);
                                    return m ? (parseInt(m[1])/parseInt(m[2]))*100 : (oppState.hp?.includes('fnt') ? 0 : 100);
                                  })()}%\` }}
                                />
                              </div>
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs font-black italic text-white/50 uppercase tracking-widest bg-black/50 p-2 rounded">Esperando...</span>
                        )}
                      </div>

                      {/* SPRITES */}
                      {/* Player Sprite (Left, Bottom, Back) */}
                      {myState && (
                        <motion.div 
                          className={\`absolute bottom-8 sm:bottom-12 left-8 sm:left-12 z-20 w-32 h-32 sm:w-64 sm:h-64 md:w-80 md:h-80 flex items-center justify-center \${myState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(myId, false)}\`}
                        >
                          <img 
                            src={\`https://play.pokemonshowdown.com/sprites/ani-back/\${myState.species}.gif\`}
                            onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5back/\${myState.species}.png\`; }}
                            alt="Active"
                            className="w-full h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)]"
                          />
                        </motion.div>
                      )}

                      {/* Enemy Sprite (Right, Top, Front) */}
                      {oppState && (
                        <motion.div 
                          className={\`absolute top-12 sm:top-16 right-8 sm:right-12 z-10 w-28 h-28 sm:w-48 sm:h-48 md:w-64 md:h-64 flex items-center justify-center opacity-90 \${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(oppId, true)}\`}
                        >
                          <img 
                            src={\`https://play.pokemonshowdown.com/sprites/ani/\${oppState.species}.gif\`}
                            onError={(e) => { e.currentTarget.src = \`https://play.pokemonshowdown.com/sprites/gen5/\${oppState.species}.png\`; }}
                            alt="Opponent"
                            className="w-full h-full object-contain filter drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)]"
                          />
                        </motion.div>
                      )}
                    </div>

                    {/* ============================================================ */}
                    {/* RIGHT PANEL (40%): COMMAND MENU                              */}
                    {/* ============================================================ */}
                    <div className="relative w-[40%] h-full bg-neutral-950 border-l-4 border-red-600 overflow-hidden flex flex-col justify-between p-2 sm:p-6 z-20">
                      
                      {/* Decorative graphic */}
                      <div 
                        className="absolute -right-8 -top-8 sm:-right-16 sm:-top-16 w-40 sm:w-80 h-[120%] bg-[#E60012] opacity-15 transform -rotate-12 pointer-events-none"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 70% 100%, 0% 100%)' }}
                      />

                      <AnimatePresence mode="wait">
                        {/* VIEW 1: ATTACKS */}
                        {menuLevel === 'root' && (!isWait && !isBusy) && !forceSwitch && (
                          <motion.div 
                            key="attacks-view"
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -40 }}
                            className="relative h-full flex flex-col justify-center"
                          >
                            {/* CENTRAL HUB */}
                            <div className="absolute -left-10 sm:-left-12 top-1/2 -translate-y-1/2 z-30">
                              <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-black border-[3px] sm:border-4 border-white shadow-[0_0_15px_rgba(230,0,18,0.8)] sm:shadow-[0_0_20px_rgba(230,0,18,0.8)] flex items-center justify-center transform -rotate-6">
                                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-[#E60012] flex flex-col items-center justify-center text-center p-1">
                                  <span className="text-white font-black italic text-[10px] sm:text-sm leading-tight tracking-wider">ATAQUE</span>
                                  <span className="text-[6px] sm:text-[10px] bg-black text-white px-1 font-bold rounded mt-0.5">ACTIVO</span>
                                </div>
                              </div>
                            </div>

                            {/* MOVES */}
                            <div className="pl-12 sm:pl-16 space-y-2 sm:space-y-3 z-20">
                              {battleRequest?.active?.[0]?.moves.map((move: any, idx: number) => {
                                const actionName = \`move \${idx + 1}\`;
                                const isSelected = selectedAction === actionName;
                                const isDisabled = move.disabled;
                                // Base is dark gray, selected is Red
                                const bgColor = isDisabled ? 'bg-neutral-800' : isSelected ? 'bg-[#E60012]' : 'bg-[#1A1A1A] hover:bg-neutral-800';
                                const textColor = isDisabled ? 'text-gray-500' : 'text-white';
                                const iconColor = isSelected ? 'text-white' : 'text-red-500';

                                return (
                                  <motion.button
                                    key={idx}
                                    onClick={() => { if(!isDisabled) { handleAction(actionName); } }}
                                    animate={isSelected ? { scale: 1.05, x: 10 } : { scale: 1, x: 0 }}
                                    whileHover={!isDisabled && !isSelected ? { scale: 1.02, x: 5 } : {}}
                                    disabled={isDisabled}
                                    className={\`w-full py-1.5 sm:py-2.5 px-2 sm:px-4 flex flex-col sm:flex-row sm:items-center justify-between border-2 border-black shadow-[2px_2px_0px_#000] sm:shadow-[4px_4px_0px_#000] cursor-pointer transition-colors \${bgColor}\`}
                                    style={{ 
                                      clipPath: 'polygon(0% 0%, 96% 0%, 100% 100%, 4% 100%)',
                                      transform: \`skewX(-8deg)\`
                                    }}
                                  >
                                    <div className="flex items-center gap-2 sm:gap-3 w-full">
                                      <div className={\`p-1 bg-black/40 rounded shrink-0 \${iconColor}\`}>
                                        {getTypeIcon(move.move) || <Flame className="w-3 h-3 sm:w-5 sm:h-5" />}
                                      </div>
                                      <span className={\`font-black italic text-xs sm:text-base tracking-wider truncate flex-1 text-left \${textColor}\`}>
                                        {isSelected ? "ESPERANDO RIVAL..." : move.move.toUpperCase()}
                                      </span>
                                      {!isDisabled && (
                                        <span className="text-[10px] sm:text-xs font-mono font-bold bg-black text-white px-1 sm:px-2 py-0.5 rounded shrink-0 ml-1">
                                          {move.pp}/{move.maxpp}
                                        </span>
                                      )}
                                    </div>
                                  </motion.button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}

                        {/* VIEW 2: PARTY */}
                        {(menuLevel === 'pokemon' || forceSwitch) && (!isWait && !isBusy) && (
                          <motion.div 
                            key="party-view"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="h-full flex flex-col justify-between py-2 z-20"
                          >
                            <div className="flex items-center justify-between border-b-2 border-red-600 pb-2">
                              <h4 className="text-white font-black italic text-sm sm:text-lg tracking-widest flex items-center gap-1 sm:gap-2">
                                <RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" /> EQUIPO
                              </h4>
                              {!forceSwitch && (
                                <button 
                                  onClick={() => setMenuLevel('root')}
                                  className="text-[10px] sm:text-xs bg-white text-black font-bold px-1.5 sm:px-2 py-1 flex items-center gap-1 hover:bg-red-500 hover:text-white transition-colors"
                                >
                                  <ArrowLeft className="w-3 h-3" /> VOLVER
                                </button>
                              )}
                            </div>

                            <div className="space-y-1 sm:space-y-2 overflow-y-auto pr-1 mt-2">
                              {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                const pSpecies = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                const isFainted = poke.condition === '0 fnt';
                                const isCurrentActive = poke.active && !isFainted;
                                const actionName = \`switch \${idx + 1}\`;
                                const isSelected = selectedAction === actionName;
                                const hpMatch = poke.condition.match(/^(\\d+)\\/(\\d+)/);
                                
                                return (
                                  <div 
                                    key={idx}
                                    onClick={() => { if(!isCurrentActive && !isFainted) { handleAction(actionName); } }}
                                    className={\`border border-neutral-700 p-1 sm:p-2 flex items-center justify-between transition-colors \${isCurrentActive ? 'bg-blue-900/50' : isFainted ? 'bg-neutral-900 opacity-50' : isSelected ? 'bg-[#E60012] border-white' : 'bg-neutral-900 hover:border-red-500 cursor-pointer'}\`}
                                    style={{ clipPath: 'polygon(2% 0%, 100% 0%, 98% 100%, 0% 100%)' }}
                                  >
                                    <div className="flex items-center gap-1 sm:gap-3 w-full">
                                      <img src={\`https://play.pokemonshowdown.com/sprites/dex/\${pSpecies}.png\`} alt={pSpecies} className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0" />
                                      <div className="min-w-0 flex-1">
                                        <p className="text-white font-black italic text-xs sm:text-sm leading-tight truncate">{isSelected ? 'ESPERANDO...' : poke.ident?.substring(4)}</p>
                                        <span className="text-[8px] sm:text-[10px] text-neutral-400 font-bold">LVL {poke.details?.match(/L(\\d+)/)?.[1] || '50'}</span>
                                      </div>
                                      <div className="text-right shrink-0">
                                        <span className="text-[10px] sm:text-xs font-bold text-emerald-400">{hpMatch ? \`\${hpMatch[1]}/\${hpMatch[2]}\` : isFainted ? 'KO' : '100%'}</span>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                        
                        {(isWait || isBusy) && (
                          <div className="h-full flex items-center justify-center z-20">
                             <div className="text-[#E60012] font-black italic uppercase text-lg sm:text-2xl animate-pulse tracking-widest text-center px-4 py-2 border-4 border-[#E60012] transform -skew-x-12">Esperando al rival...</div>
                          </div>
                        )}
                      </AnimatePresence>

                      {/* BOTTOM ACTION BUTTONS */}
                      <div className="pt-2 sm:pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-end gap-1 sm:gap-2 z-20">
                        <button className="bg-black hover:bg-neutral-800 border border-white text-white px-2 sm:px-3 py-1.5 sm:py-2 flex items-center gap-1 sm:gap-1.5 transform -skew-x-12 transition-transform active:scale-95 text-[10px] sm:text-xs">
                          <Backpack className="w-3 h-3 sm:w-4 sm:h-4 text-red-500" />
                          <span className="font-black italic">OBJETO</span>
                        </button>
                        <button onClick={() => setMenuLevel('pokemon')} className="bg-black hover:bg-neutral-800 border border-white text-white px-2 sm:px-3 py-1.5 sm:py-2 flex items-center gap-1 sm:gap-1.5 transform -skew-x-12 transition-transform active:scale-95 text-[10px] sm:text-xs">
                          <RefreshCcw className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                          <span className="font-black italic">CAMBIAR</span>
                        </button>
                        <button className="bg-[#E60012] hover:bg-red-700 border border-white text-white px-2 sm:px-3 py-1.5 sm:py-2 flex items-center gap-1 sm:gap-1.5 transform -skew-x-12 transition-transform active:scale-95 shadow-[2px_2px_0px_#fff] text-[10px] sm:text-xs">
                          <Settings className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                          <span className="font-black italic">MECÁNICA</span>
                        </button>
                      </div>

                    </div>
                  </div>
                </div>
              );
            })()}
          </>
        ) : (`;

const result = content.substring(0, startIdx) + newArena + content.substring(endIdx);
fs.writeFileSync('src/pages/CombatPage.tsx', result);
console.log('SUCCESS: Rewritten with EXACT user code!');
