        /* BATTLE ARENA */
        ) : (battleRequest?.active || battleRequest?.wait || battleRequest?.forceSwitch) ? (
          <>
            {/* Spotify Widget */}
            {showSpotify && (
              <div className="absolute top-2 left-2 z-50 opacity-50 hover:opacity-100 transition-opacity flex items-center gap-2">
                <iframe style={{borderRadius: '12px'}} src="https://open.spotify.com/embed/track/3znIACSXPLn3HFCf7moZ28?utm_source=generator&theme=0" width="250" height="80" frameBorder="0" allowFullScreen={false} allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
                <button onClick={() => setShowSpotify(false)} className="bg-black text-white p-2 rounded-full border border-gray-700">X</button>
              </div>
            )}
            {!showSpotify && (
              <button onClick={() => setShowSpotify(true)} className="absolute top-2 left-2 z-50 bg-black p-2 rounded-full border border-gray-700 opacity-50"><Music size={16}/></button>
            )}

            {(() => {
              const myId = battleRequest.side?.id || 'p1';
              const oppId = myId === 'p1' ? 'p2' : 'p1';
              const myState = battleState[myId as 'p1'|'p2'];
              const oppState = battleState[oppId as 'p1'|'p2'];
              return (
                <div className="flex-1 flex w-full relative bg-black overflow-hidden">
                  
                  {/* Action Log Central Overlay (Higher Z-index) */}
                  <AnimatePresence>
                    {actionLog && (
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0, skewX: -15, y: '-50%', x: '-50%' }}
                        animate={{ scale: [1.2, 1], opacity: 1, skewX: -15, y: '-50%', x: '-50%' }}
                        exit={{ scale: 0.8, opacity: 0, skewX: -15, y: '-60%', x: '-50%' }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="absolute top-1/2 left-1/2 z-50 pointer-events-none w-11/12 max-w-lg"
                      >
                        <div className="bg-black/90 border-[4px] border-red-600 p-4 sm:p-6 text-center shadow-[8px_8px_0_0_rgba(220,38,38,1)]" style={{ clipPath: 'polygon(5% 0, 100% 5%, 95% 100%, 0 95%)' }}>
                          <span className="text-white font-black italic uppercase text-2xl sm:text-4xl tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{actionLog}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* LEFT PANEL: 60% BATTLE FIELD */}
                  <div className="w-[60%] h-full relative bg-[url('https://play.pokemonshowdown.com/sprites/bg-default.png')] bg-cover bg-center border-r-[12px] border-black flex flex-col justify-between" style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 0 100%)' }}>
                    <div className="absolute inset-0 bg-red-900/40 mix-blend-multiply" />
                    
                    {/* PLAYER HUD (Top Left) */}
                    <div className="absolute top-8 left-4 z-10">
                      {myState && (
                        <div className="relative transform skew-x-[-15deg] origin-left scale-90 sm:scale-100">
                          <HpBar hp={myState.hp} name={myState.name} rawDetails={myState.rawDetails || ''} isOpponent={false} />
                        </div>
                      )}
                    </div>

                    {/* ENEMY HUD (Bottom Left) */}
                    <div className="absolute bottom-8 left-4 z-10">
                      {oppState ? (
                        <div className="relative transform skew-x-[-15deg] origin-left scale-90 sm:scale-100">
                          <HpBar hp={oppState.hp} name={oppState.name} rawDetails={oppState.rawDetails || ''} isOpponent={true} />
                        </div>
                      ) : <span className="text-xs font-black italic text-white/50 uppercase tracking-widest">Esperando...</span>}
                    </div>

                    {/* BATTLE SPRITES */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {/* Enemy (Left, Front) */}
                      {oppState && (
                        <div className="absolute left-[15%] top-[35%]">
                          <img src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
                               onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`; }}
                               className={`h-28 sm:h-40 drop-shadow-[0_0_15px_rgba(255,50,50,0.6)] ${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(oppId, false)}`}
                               alt="Opponent" />
                        </div>
                      )}
                      
                      {/* Player (Right, Back) */}
                      {myState && (
                        <div className="absolute right-[10%] bottom-[15%]">
                          <img src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
                               onError={(e) => { e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5back/${myState.species}.png`; }}
                               className={`h-36 sm:h-56 drop-shadow-[0_0_15px_rgba(50,100,255,0.6)] ${myState.hp?.includes('fnt') ? 'opacity-0' : ''} ${getSpriteAnimClass(myId, true)}`}
                               alt="Active" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* RIGHT PANEL: 40% COMMAND MENU */}
                  <div className="w-[40%] h-full bg-zinc-900 relative flex flex-col justify-center border-l-[8px] border-red-600 z-20" style={{ marginLeft: '-5%' }}>
                    {(!isWait && !isBusy) && (
                      <motion.div 
                        initial={{ x: 300, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }} 
                        transition={{ type: "spring", stiffness: 300, damping: 25 }}
                        className="w-full h-full relative flex items-center"
                      >
                        {/* THE COMMAND CIRCLE (Overlapping left panel) */}
                        <div className="absolute left-[-100px] sm:left-[-140px] top-1/2 -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 cursor-pointer select-none z-30"
                             onClick={() => menuLevel !== 'root' && !forceSwitch ? setMenuLevel('root') : null}>
                          <motion.div 
                            animate={{ rotate: 360 }} 
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 bg-red-600 rounded-full border-[8px] border-black shadow-[0_0_30px_rgba(255,0,0,0.5)] border-dashed" 
                          />
                          <div className="absolute inset-2 bg-black rounded-full border-[6px] border-white flex flex-col items-center justify-center transform -rotate-12">
                            <span className="text-white font-black italic text-3xl sm:text-5xl tracking-tighter leading-none" style={{textShadow: '3px 3px 0 #000'}}>
                              {forceSwitch ? 'CAMBIO' : 'ATAQUE'}
                            </span>
                            <span className="text-red-500 font-black text-xs sm:text-sm tracking-widest mt-1 bg-white px-2 rounded-sm transform rotate-6 border-2 border-black">
                              {forceSwitch ? 'REQUERIDO' : '(ACTIVO)'}
                            </span>
                          </div>
                        </div>

                        {/* MOVES LIST (Shooting out to the right) */}
                        {menuLevel === 'root' && !forceSwitch && (
                          <div className="absolute left-[80px] sm:left-[100px] top-1/2 -translate-y-1/2 flex flex-col gap-4 z-20 w-[120%]">
                            <AnimatePresence>
                              {battleRequest?.active?.[0]?.moves.map((move: any, idx: number) => {
                                const actionName = `move ${idx + 1}`;
                                const isSelected = selectedAction === actionName;
                                const isDisabled = move.disabled;
                                // 2 reds top, 2 blacks bottom
                                const isRed = idx < 2;
                                const bgClass = isRed ? 'bg-red-600' : 'bg-black';
                                const textClass = isRed ? 'text-white' : 'text-white';
                                const hoverBgClass = isRed ? 'hover:bg-black hover:text-red-500' : 'hover:bg-red-600 hover:text-black';
                                
                                return (
                                  <motion.button key={idx}
                                    initial={{ x: -100, opacity: 0, skewX: -15 }}
                                    animate={{ x: 0, opacity: 1, skewX: -15 }}
                                    exit={{ x: -100, opacity: 0 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 20, delay: idx * 0.1 }}
                                    whileHover={{ scale: isDisabled ? 1 : 1.05, x: isDisabled ? 0 : 30 }}
                                    onClick={() => { if(!isDisabled) { handleAction(actionName); setMenuLevel('root'); } }}
                                    disabled={isDisabled}
                                    className={`relative p-3 sm:p-5 text-left border-[4px] border-white ${bgClass} ${textClass} ${!isDisabled && hoverBgClass} ${isDisabled && 'opacity-50 grayscale cursor-not-allowed'} transition-colors shadow-[6px_6px_0_0_rgba(0,0,0,1)] w-full`}
                                    style={{ clipPath: 'polygon(0 0, 100% 10%, 95% 100%, 5% 90%)' }}>
                                    <div className="flex items-center">
                                      {getTypeIcon(move.move)}
                                      <span className="font-black italic uppercase text-lg sm:text-2xl ml-2 tracking-wide drop-shadow-[2px_2px_0_rgba(0,0,0,0.8)]">{move.move}</span>
                                    </div>
                                    {!isDisabled && <div className="absolute top-1/2 -translate-y-1/2 right-4 text-xs font-black bg-white/90 text-black px-2 py-1 transform skew-x-12 border-2 border-black shadow-[2px_2px_0_rgba(0,0,0,1)]">{move.pp}/{move.maxpp}</div>}
                                  </motion.button>
                                );
                              })}
                            </AnimatePresence>
                          </div>
                        )}

                        {/* BOTTOM BUTTONS (Item, Switch, Mechanic) */}
                        {menuLevel === 'root' && (
                          <div className="absolute bottom-6 right-6 flex gap-3 flex-wrap justify-end z-40 max-w-[200px]">
                            <motion.button whileHover={{ scale: 1.1, rotate: 5 }} onClick={() => null} className="bg-yellow-400 text-black border-[4px] border-black p-3 sm:p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)]" style={{ clipPath: 'polygon(15% 0, 100% 15%, 85% 100%, 0 85%)' }} title="OBJETO">
                              <Backpack className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={3} />
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.1, rotate: -5 }} onClick={() => setMenuLevel('pokemon')} className="bg-blue-500 text-white border-[4px] border-black p-3 sm:p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)]" style={{ clipPath: 'polygon(0 15%, 85% 0, 100% 85%, 15% 100%)' }} title="CAMBIAR POKÉMON">
                              <RefreshCcw className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={3} />
                            </motion.button>
                            <motion.button whileHover={{ scale: 1.1, rotate: 10 }} onClick={() => null} className="bg-gray-600 text-white border-[4px] border-black p-3 sm:p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)]" style={{ clipPath: 'polygon(10% 10%, 90% 0, 100% 90%, 0 100%)' }} title="MECÁNICA">
                              <Settings className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={3} />
                            </motion.button>
                          </div>
                        )}

                        {/* POKEMON MENU (Overlay inside Right Panel) */}
                        <AnimatePresence>
                          {menuLevel === 'pokemon' && (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.9, skewX: 10 }} 
                              animate={{ opacity: 1, scale: 1, skewX: 0 }} 
                              exit={{ opacity: 0, scale: 0.9, skewX: -10 }}
                              className="absolute inset-0 bg-blue-900/95 z-50 p-6 overflow-y-auto border-l-[8px] border-white backdrop-blur-sm"
                            >
                              <div className="flex justify-between items-center mb-6">
                                <h3 className="text-white font-black italic uppercase text-3xl sm:text-4xl transform -skew-x-12 drop-shadow-[3px_3px_0_rgba(0,0,0,1)]">POKÉMON</h3>
                                <button onClick={() => !forceSwitch && setMenuLevel('root')} className="text-black bg-white px-3 py-1 font-black transform skew-x-12 hover:bg-red-600 hover:text-white border-4 border-black shadow-[4px_4px_0_rgba(0,0,0,1)] transition-colors text-sm sm:text-base">X CERRAR</button>
                              </div>
                              <div className="grid grid-cols-1 gap-4 pr-2">
                                {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                                  const pSpecies = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9]/g, '');
                                  const isFainted = poke.condition === '0 fnt';
                                  const isCurrentActive = poke.active && !isFainted;
                                  const actionName = `switch ${idx + 1}`;
                                  
                                  return (
                                    <motion.button key={idx}
                                      whileHover={!isCurrentActive && !isFainted ? { scale: 1.05, x: 20 } : {}}
                                      onClick={() => { if(!isCurrentActive && !isFainted) { handleAction(actionName); setMenuLevel('root'); } }}
                                      disabled={isCurrentActive || isFainted}
                                      className={`relative flex items-center p-3 sm:p-4 border-[4px] border-black transform -skew-x-6 ${isCurrentActive ? 'bg-blue-300 text-black opacity-90' : isFainted ? 'bg-gray-800 text-red-500 opacity-60 grayscale cursor-not-allowed' : 'bg-white text-black hover:bg-red-600 hover:text-white hover:border-white shadow-[6px_6px_0_0_rgba(0,0,0,1)]'} transition-colors w-full`}
                                      style={{ clipPath: 'polygon(0 0, 100% 5%, 95% 100%, 5% 95%)' }}>
                                      <img src={`https://play.pokemonshowdown.com/sprites/dex/${pSpecies}.png`} alt={pSpecies} className="h-12 sm:h-16 drop-shadow-[2px_2px_0_rgba(0,0,0,0.5)]" />
                                      <div className="ml-4 text-left flex-1">
                                        <div className="font-black italic uppercase text-lg sm:text-xl leading-tight">{poke.ident?.substring(4) || '???'}</div>
                                        <div className="text-xs sm:text-sm font-bold mt-1 bg-black text-white px-2 inline-block transform skew-x-12">{isCurrentActive ? 'EN CAMPO' : poke.condition}</div>
                                      </div>
                                    </motion.button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })()}
          </>
        ) : (
