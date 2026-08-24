const fs = require('fs');
let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

// 1. Fix the Action Log to not be a massive center block
const oldLog = `                    {/* Action Log Central Overlay */}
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
                    </AnimatePresence>`;

const newLog = `                    {/* Action Log Overlay (Sleek Top Bar) */}
                    <AnimatePresence>
                      {actionLog && (
                        <motion.div 
                          initial={{ y: -50, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          exit={{ y: -50, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute top-4 left-1/2 -translate-x-1/2 z-[100] pointer-events-none w-auto min-w-[300px]"
                        >
                          <div className="bg-[#E60012] border-2 border-black p-2 sm:p-3 text-center shadow-[4px_4px_0_0_rgba(0,0,0,1)] transform -skew-x-12">
                            <span className="text-white font-black italic uppercase text-sm sm:text-xl md:text-2xl tracking-widest drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">{actionLog}</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>`;

// 2. Remove overflow-hidden from the right panel so the circle doesn't clip
const oldRightPanel = `<div className="relative w-[40%] h-full bg-neutral-950 border-l-4 border-red-600 overflow-hidden flex flex-col justify-between p-2 sm:p-6 z-20">`;
const newRightPanel = `<div className="relative w-[40%] h-full bg-neutral-950 border-l-4 border-red-600 flex flex-col justify-between p-2 sm:p-6 z-20">`;

// 3. Make sprites bigger and better positioned
// Player sprite was: bottom-8 sm:bottom-12 left-8 sm:left-12 w-32 h-32 sm:w-64 sm:h-64 md:w-80 md:h-80
// Enemy sprite was: top-12 sm:top-16 right-8 sm:right-12 w-28 h-28 sm:w-48 sm:h-48 md:w-64 md:h-64
const oldPlayerSprite = `className={\`absolute bottom-8 sm:bottom-12 left-8 sm:left-12 z-20 w-32 h-32 sm:w-64 sm:h-64 md:w-80 md:h-80 flex items-center justify-center \${myState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(myId, false)}\`}`;
const newPlayerSprite = `className={\`absolute bottom-0 left-[-5%] sm:left-[5%] z-20 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 flex items-center justify-center transform scale-125 origin-bottom \${myState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(myId, false)}\`}`;

const oldEnemySprite = `className={\`absolute top-12 sm:top-16 right-8 sm:right-12 z-10 w-28 h-28 sm:w-48 sm:h-48 md:w-64 md:h-64 flex items-center justify-center opacity-90 \${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(oppId, true)}\`}`;
const newEnemySprite = `className={\`absolute top-[10%] right-[5%] sm:right-[10%] z-10 w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 flex items-center justify-center transform scale-125 origin-center \${oppState.hp?.includes('fnt') ? 'opacity-0' : ''} \${getSpriteAnimClass(oppId, true)}\`}`;

let replaced = false;

if (content.includes(oldLog)) { content = content.replace(oldLog, newLog); replaced = true; }
if (content.includes(oldRightPanel)) { content = content.replace(oldRightPanel, newRightPanel); replaced = true; }
if (content.includes(oldPlayerSprite)) { content = content.replace(oldPlayerSprite, newPlayerSprite); replaced = true; }
if (content.includes(oldEnemySprite)) { content = content.replace(oldEnemySprite, newEnemySprite); replaced = true; }

if (!replaced) {
  console.log("Could not find the target blocks to replace.");
} else {
  fs.writeFileSync('src/pages/CombatPage.tsx', content);
  console.log("Successfully patched CombatPage UX issues!");
}
