const fs = require('fs');

let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const replacement = `
                    <div className="split-right"></div>
                    
                    {/* UI DEL MENÚ RADIAL */}
                    <div className="battle-ui-wrapper">
                      <div className="battle-ui">
                        
                        {/* CÍRCULO CENTRAL */}
                        <div className="main-circle" id="mainCircle" style={{ transform: uiMenu === 'ataque' ? 'rotate(360deg)' : uiMenu === 'pokemon' ? 'rotate(-360deg)' : uiMenu === 'mecanicas' ? 'rotate(720deg)' : 'rotate(0deg)' }}>
                          <div className="view-split" id="viewSplit" style={{ opacity: uiMenu === 'none' ? '1' : '0', pointerEvents: uiMenu === 'none' ? 'auto' : 'none' }}>
                            <div className="half-bg top-half-bg"></div>
                            <div className="half-bg bottom-half-bg"></div>
                            <div className="split-text top-text">ATAQUE</div>
                            <div className="split-text bottom-text">EQUIPO</div>
                            <div className="click-zone click-top" onClick={() => !forceSwitch && setMenuLevel(uiMenu === 'ataque' ? 'none' : 'root')}></div>
                            <div className="click-zone click-bottom" onClick={() => !forceSwitch && setMenuLevel(uiMenu === 'pokemon' ? 'none' : 'pokemon')}></div>
                          </div>
                          
                          <div className="split-star" id="toggleStar" onClick={() => !forceSwitch && setMenuLevel(uiMenu === 'mecanicas' ? 'none' : 'mecanicas')}>
                            <svg viewBox="0 0 100 100">
                              <polygon points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40" fill="#111" stroke="#fff" strokeWidth="8" strokeLinejoin="round"/>
                              <polygon points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40" fill="#fff"/>
                              <polygon points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45" fill="#df0011"/>
                            </svg>
                          </div>

                          <div className={\`view-full ataque-full \${uiMenu === 'ataque' ? 'active' : ''}\`} id="viewAtaqueFull" onClick={() => setMenuLevel('none')}>
                            <svg className="circle-bg-svg" viewBox="0 0 210 210">
                              <circle cx="105" cy="105" r="85" fill="#df0011" />
                              <path d="M 30 145 A 85 85 0 1 1 185 135" fill="none" stroke="#000" strokeWidth="14" strokeLinecap="butt" />
                              <path d="M 20 155 A 95 95 0 1 1 198 125" fill="none" stroke="#fff" strokeWidth="3" />
                              <path d="M 20 135 Q 35 185 90 200 L 80 180 Q 40 165 33 140 Z" fill="#111" stroke="#fff" strokeWidth="2" />
                            </svg>
                            <div className="text-wrapper">
                              <div className="main-title">ATAQUE</div>
                              <div className="sub-title"><span className="btn-icon">✖</span> ACTIVO</div>
                            </div>
                          </div>

                          <div className={\`view-full pokemon-full \${uiMenu === 'pokemon' ? 'active' : ''}\`} id="viewPokemonFull" onClick={() => !forceSwitch && setMenuLevel('none')}>
                            <svg className="circle-bg-svg" viewBox="0 0 210 210">
                              <circle cx="105" cy="105" r="85" fill="#111" />
                              <path d="M 30 145 A 85 85 0 1 1 185 135" fill="none" stroke="#df0011" strokeWidth="14" />
                              <path d="M 20 155 A 95 95 0 1 1 198 125" fill="none" stroke="#fff" strokeWidth="3" />
                              <path d="M 20 135 Q 35 185 90 200 L 80 180 Q 40 165 33 140 Z" fill="#df0011" stroke="#fff" strokeWidth="2" />
                            </svg>
                            <div className="text-wrapper">
                              <div className="main-title" style={{fontSize: '38px'}}>SELECCIÓN</div>
                              <div className="sub-title"><span className="btn-icon">✖</span> EQUIPO</div>
                            </div>
                          </div>
                          
                          <div className={\`view-full mecanicas-full \${uiMenu === 'mecanicas' ? 'active' : ''}\`} id="viewMecanicasFull" onClick={() => setMenuLevel('none')}>
                            <svg className="circle-bg-svg" viewBox="0 0 210 210">
                              <circle cx="105" cy="105" r="85" fill="#111" />
                              <path d="M 30 145 A 85 85 0 1 1 185 135" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="butt" />
                            </svg>
                            <div className="text-wrapper">
                              <div className="main-title" style={{fontSize: '36px'}}>MECÁNICAS</div>
                              <div className="sub-title"><span className="btn-icon">✖</span> PODER</div>
                            </div>
                          </div>
                        </div>

                        {/* MENÚS DYNAMIC */}
                        <div className={\`ataque-menu \${uiMenu === 'ataque' ? 'active' : ''}\`} id="menuAtaque">
                          {battleRequest?.active?.[0]?.moves?.map((move: any, idx: number) => {
                            const actionName = \`move \${idx + 1}\`;
                            const isSelected = selectedAction === actionName;
                            
                            // Map Showdown type to our icons
                            let tIcon = 'icon-normal';
                            if (move.type === 'Fire') tIcon = 'icon-fire';
                            else if (move.type === 'Electric') tIcon = 'icon-electric';
                            else if (move.type === 'Rock') tIcon = 'icon-rock';
                            else if (move.type === 'Dragon') tIcon = 'icon-dragon';

                            return (
                              <div key={actionName} className={\`menu-item item-\${idx + 1}\`}>
                                <div className={\`attack-wrapper \${isSelected ? 'selected' : ''}\`} onClick={() => handleAction(actionName)}>
                                  <div className="atk-box-small">
                                    <div className="icon-unskew"><div className={\`type-icon \${tIcon}\`}></div></div>
                                  </div>
                                  <div className="atk-box-large">
                                    <div className="text-unskew"><span className="move-text">{move.move}</span></div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        <div className={\`pokemon-menu \${uiMenu === 'pokemon' ? 'active' : ''}\`} id="menuPokemon">
                          {battleRequest?.side?.pokemon?.map((poke: any, idx: number) => {
                              const actionName = \`switch \${idx + 1}\`;
                              const isSelected = selectedAction === actionName;
                              const isCurrentActive = poke.active;
                              const isFainted = poke.condition === '0 fnt';
                              const pSpecies = (poke.details || '').split(',')[0].toUpperCase();
                              
                              let hpStr = "HP 100";
                              if (poke.condition) {
                                const m = poke.condition.match(/^(\\d+)\\//);
                                if (m) hpStr = \`HP \${m[1]}\`;
                                if (isFainted) hpStr = "FAINTED";
                              }

                              return (
                                <div key={idx} className={\`menu-item poke-\${idx+1}\`}>
                                  <div className={\`poke-slot \${isSelected ? 'selected' : ''}\`} onClick={() => !isCurrentActive && !isFainted && handleAction(actionName)}>
                                    <div className="poke-num">{idx + 1}</div>
                                    <div className="poke-info">
                                      <span>{pSpecies}</span>
                                      <span style={{fontSize: '16px', opacity: 0.8}}>{hpStr}</span>
                                    </div>
                                  </div>
                                </div>
                              );
                          })}
                        </div>
                        
                        <div className={\`mecanicas-menu \${uiMenu === 'mecanicas' ? 'active' : ''}\`} id="menuMecanicas">
                          <div className="menu-item mec-1"><div className="mec-wrapper"><div className="mec-box-small"></div><div className="mec-box-large"><div className="mec-text-unskew"><span className="mec-text">MEGA EVOLUCIÓN</span></div></div></div></div>
                          <div className="menu-item mec-2"><div className="mec-wrapper"><div className="mec-box-small"></div><div className="mec-box-large"><div className="mec-text-unskew"><span className="mec-text">DYNAMAX / GIGAMAX</span></div></div></div></div>
                          <div className="menu-item mec-3"><div className="mec-wrapper"><div className="mec-box-small"></div><div className="mec-box-large"><div className="mec-text-unskew"><span className="mec-text">TERACRISTALIZACIÓN</span></div></div></div></div>
                          <div className="menu-item mec-4"><div className="mec-wrapper"><div className="mec-box-small"></div><div className="mec-box-large"><div className="mec-text-unskew"><span className="mec-text">MOVIMIENTO Z</span></div></div></div></div>
                        </div>

                      </div>
                    </div>
                  </div>
`;

// Also need to add mecanicas to uiMenu logic
let uiMenuLogic = \`
                let uiMenu = 'none';
                if (!isWait && !isBusy && !selectedAction) {
                  if (menuLevel === 'root') uiMenu = forceSwitch ? 'pokemon' : 'ataque';
                  else if (menuLevel === 'pokemon') uiMenu = 'pokemon';
                  else if (menuLevel === 'mecanicas') uiMenu = 'mecanicas';
                }
\`;

// Also need to add mecanicas to useState
let useStateReplacement = "const [menuLevel, setMenuLevel] = useState<'none'|'root'|'moves'|'pokemon'|'mecanicas'>('none');";

// Now apply these replacements
const startIndex = code.indexOf('<div className="split-right"></div>');
const endIndex = code.lastIndexOf('</div>\n                );\n              })()}\n            </div>\n          </BattleArenaViewErrorBoundary>');
// wait, the component has an ErrorBoundary around it now? No, inside BattleArenaView we have:
//                return (
//                  <div className="w-full h-full relative overflow-hidden bg-[#111] font-['Anton'] select-none">
//                    {/* ACTION LOG TOAST */}

// Let's use precise markers
const splitRightStart = code.indexOf('<div className="split-right"></div>');
// We need to replace everything from split-right to the end of the w-full div
const componentEnd = code.indexOf(';\n              })()}\n            </div>\n          </div>\n        );\n      }\n    }\n  }');
// That's too dangerous.

// I will just use regex or split to replace the battle-ui wrapper.
let newCode = code;

// 1. useState
newCode = newCode.replace(/useState<'none'\|'root'\|'moves'\|'pokemon'>\('none'\);/g, useStateReplacement);

// 2. uiMenu logic
const oldUiMenuLogic = \`                let uiMenu = 'none';
                if (!isWait && !isBusy && !selectedAction) {
                  if (menuLevel === 'root') uiMenu = forceSwitch ? 'pokemon' : 'ataque';
                  else if (menuLevel === 'pokemon') uiMenu = 'pokemon';
                }\`;
newCode = newCode.replace(oldUiMenuLogic, uiMenuLogic.trim());

// 3. battle-ui-wrapper replacement
const battleUiStart = newCode.indexOf('<div className="split-right"></div>');
const battleUiEndStr = '</div>\n                  </div>\n                );\n              })()}';
const battleUiEnd = newCode.indexOf(battleUiEndStr);

if (battleUiStart !== -1 && battleUiEnd !== -1) {
  newCode = newCode.substring(0, battleUiStart) + replacement.trim() + '\n                );\n              })()}';
  fs.writeFileSync('src/pages/CombatPage.tsx', newCode);
  console.log("Successfully replaced the entire battle UI with the exact HTML adaptation.");
} else {
  console.log("Could not find replacement boundaries.");
}
