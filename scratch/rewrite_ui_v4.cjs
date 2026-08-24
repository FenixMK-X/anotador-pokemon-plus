const fs = require('fs');

let content = fs.readFileSync('src/pages/CombatPage.tsx', 'utf8');

const replacement = `
                        {/* Zona de Interfaz (30%) */}
                        <div className="split-right"></div>

                        {/* UI DEL MENÚ RADIAL */}
                        <div className="battle-ui-wrapper">
                          <div className="battle-ui">
                            
                            {/* CÍRCULO CENTRAL */}
                            <div className="main-circle" id="mainCircle" style={{ transform: uiMenu === 'ataque' ? 'rotate(360deg)' : uiMenu === 'pokemon' ? 'rotate(-360deg)' : uiMenu === 'mecanicas' ? 'rotate(720deg)' : 'rotate(0deg)' }}>
                              <div className="view-split" id="viewSplit" style={{ opacity: uiMenu === 'none' ? '1' : '0', pointerEvents: uiMenu === 'none' ? 'auto' : 'none' }}>
                                <div className="half-bg top-half-bg" onClick={() => !forceSwitch && setMenuLevel(uiMenu === 'ataque' ? 'none' : 'root')}></div>
                                <div className="half-bg bottom-half-bg" onClick={() => !forceSwitch && setMenuLevel(uiMenu === 'pokemon' ? 'none' : 'pokemon')}></div>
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
                                const isDisabled = move.disabled;
                                
                                let tIcon = 'icon-normal';
                                if (move.type === 'Fire') tIcon = 'icon-fire';
                                else if (move.type === 'Electric') tIcon = 'icon-electric';
                                else if (move.type === 'Rock') tIcon = 'icon-rock';
                                else if (move.type === 'Dragon') tIcon = 'icon-dragon';

                                return (
                                  <div key={actionName} className={\`menu-item item-\${idx + 1}\`}>
                                    <div className={\`attack-wrapper \${isSelected ? 'selected' : ''}\`} onClick={() => !isDisabled && handleAction(actionName)}>
                                      <div className="atk-box-small">
                                        <div className="icon-unskew"><div className={\`type-icon \${tIcon}\`}></div></div>
                                      </div>
                                      <div className="atk-box-large">
                                        <div className="text-unskew"><span className="move-text" style={{color: idx === 3 ? '#7ab3ff' : 'white'}}>{isSelected ? 'ESPERANDO...' : move.move?.toUpperCase() || '???'}</span></div>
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
                                          <span>{isSelected ? 'ESPERANDO...' : pSpecies}</span>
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
                    </div>
                  );
                };`;

const uiStartIdx = content.indexOf('{/* Zona de Interfaz (30%) */}');
const uiEndIdx = content.indexOf('};\n\nexport default function CombatPage() {');

if (uiStartIdx !== -1 && uiEndIdx !== -1) {
  content = content.substring(0, uiStartIdx) + replacement + content.substring(uiEndIdx);
  
  // Replace useState in CombatPage
  content = content.replace(/useState<'none'\|'root'\|'moves'\|'pokemon'>\('none'\);/g, "useState<'none'|'root'|'moves'|'pokemon'|'mecanicas'>('none');");
  
  // Replace uiMenu logic
  const oldUiMenuLogic = "let uiMenu = 'none';\n                if (!isWait && !isBusy && !selectedAction) {\n                  if (menuLevel === 'root') uiMenu = forceSwitch ? 'pokemon' : 'ataque';\n                  else if (menuLevel === 'pokemon') uiMenu = 'pokemon';\n                }";
  
  const uiMenuLogic = "let uiMenu = 'none';\n                if (!isWait && !isBusy && !selectedAction) {\n                  if (menuLevel === 'root') uiMenu = forceSwitch ? 'pokemon' : 'ataque';\n                  else if (menuLevel === 'pokemon') uiMenu = 'pokemon';\n                  else if (menuLevel === 'mecanicas') uiMenu = 'mecanicas';\n                }";
  
  content = content.replace(oldUiMenuLogic, uiMenuLogic);
  
  fs.writeFileSync('src/pages/CombatPage.tsx', content);
  console.log("Replaced UI successfully.");
} else {
  console.log("Could not find", uiStartIdx, uiEndIdx);
}
