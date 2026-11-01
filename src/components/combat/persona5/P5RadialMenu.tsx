import React, { useState, useEffect } from 'react';
import { Dex } from '@pkmn/dex';
import { p5Audio } from '@/lib/audio/p5Audio';
import { MOVES } from '@/data/moves';
import { getZMoveName, getMaxMoveName, loadTeamMechanicsConfig, isMoveCompatibleWithZCrystal, isMoveMatchingTeraType } from '@/lib/showdown/mechanicsHelper';
import { playMenuBlip, playSelectSound, playAttackSound } from './p5Audio';

export type CombatMechanicType = 'mega' | 'terastallize' | 'zmove' | 'dynamax';

interface P5RadialMenuProps {
  battleRequest: any;
  selectedAction: string | null;
  forceSwitch: boolean;
  handleAction: (action: string) => void;
  onHoverMove?: (moveName: string) => void;
  onLeaveMove?: () => void;
  armedMechanic?: CombatMechanicType | null;
  usedMechanics?: Record<CombatMechanicType, boolean>;
  activeMonHasMechanic?: boolean;
  onToggleArmedMechanic?: (mechanic: CombatMechanicType) => void;
}

const BTN_CONFIG = [
  { icon: '✖', cls: 'p5-ctrl-cross' },
  { icon: '▲', cls: 'p5-ctrl-triangle' },
  { icon: '■', cls: 'p5-ctrl-square' },
  { icon: '●', cls: 'p5-ctrl-circle' },
];

const MECHANICS_CONFIG: { key: CombatMechanicType; name: string; icon: string }[] = [
  { key: 'mega', name: 'MEGA EVOLUCIÓN', icon: '★' },
  { key: 'dynamax', name: 'DYNAMAX / GIGAMAX', icon: '♦' },
  { key: 'terastallize', name: 'TERACRISTALIZACIÓN', icon: '✦' },
  { key: 'zmove', name: 'MOVIMIENTO Z', icon: '⚡' },
];

export const P5RadialMenu: React.FC<P5RadialMenuProps> = ({
  battleRequest,
  selectedAction,
  forceSwitch,
  handleAction,
  onHoverMove,
  onLeaveMove,
  armedMechanic = null,
  usedMechanics = { mega: false, terastallize: false, zmove: false, dynamax: false },
  activeMonHasMechanic = false,
  onToggleArmedMechanic,
}) => {
  const [currentMenu, setCurrentMenu] = useState<'none' | 'ataque' | 'pokemon' | 'mecanicas'>(
    forceSwitch ? 'pokemon' : 'none'
  );

  useEffect(() => {
    if (forceSwitch) {
      setCurrentMenu('pokemon');
    }
  }, [forceSwitch]);

  const toggleMenu = (menu: 'ataque' | 'pokemon' | 'mecanicas') => {
    playMenuBlip();
    if (currentMenu === menu && !forceSwitch) {
      setCurrentMenu('none');
      if (onLeaveMove) onLeaveMove();
    } else {
      setCurrentMenu(menu);
    }
  };

  const handleMoveSelect = (actionName: string) => {
    playAttackSound();
    handleAction(actionName);
    if (onLeaveMove) onLeaveMove();
  };

  const handlePokeSelect = (actionName: string) => {
    playSelectSound();
    handleAction(actionName);
  };

  const handleMecSelect = (mecKey: CombatMechanicType) => {
    if (usedMechanics[mecKey] || activeMonHasMechanic) return;
    playSelectSound();
    if (onToggleArmedMechanic) onToggleArmedMechanic(mecKey);
    // Switch to ataque menu automatically to pick the move!
    setCurrentMenu('ataque');
  };

  const moves = battleRequest?.active?.[0]?.moves || [];
  const party = battleRequest?.side?.pokemon || [];

  return (
    <div className="p5-battle-ui">
      {/* CÍRCULO CENTRAL DE MORFOSIS */}
      <div
        className={`p5-main-circle ${
          currentMenu === 'ataque'
            ? 'spiky-ataque'
            : currentMenu === 'pokemon'
            ? 'shape-pokemon'
            : currentMenu === 'mecanicas'
            ? 'shape-mecanicas'
            : ''
        }`}
        style={{
          transform:
            currentMenu === 'ataque'
              ? 'rotate(360deg)'
              : currentMenu === 'pokemon'
              ? 'rotate(-360deg)'
              : currentMenu === 'mecanicas'
              ? 'rotate(720deg)'
              : 'rotate(0deg)',
        }}
      >
        {/* VISTA NEUTRA ESTÁNDAR */}
        <div
          className="p5-view-split"
          style={{
            opacity: currentMenu === 'none' && !forceSwitch ? 1 : 0,
            pointerEvents: currentMenu === 'none' && !forceSwitch ? 'auto' : 'none',
          }}
        >
          <div className="p5-half-bg p5-top-half-bg" />
          <div className="p5-half-bg p5-bottom-half-bg" />
          <div className="p5-split-text p5-top-text">ATAQUE</div>
          <div className="p5-split-text p5-bottom-text">POKÉMON</div>
          <div className="p5-click-zone p5-click-top" onClick={() => toggleMenu('ataque')} />
          <div className="p5-click-zone p5-click-bottom" onClick={() => toggleMenu('pokemon')} />
        </div>

        {/* ESTRELLA CENTRAL DE MECÁNICAS */}
        {!forceSwitch && (
          <div
            className={`p5-split-star ${armedMechanic ? 'animate-pulse scale-110' : ''}`}
            onClick={() => toggleMenu('mecanicas')}
            title={armedMechanic ? `Mecánica armada: ${armedMechanic.toUpperCase()}` : "Ver Mecánicas"}
          >
            <svg viewBox="0 0 100 100">
              <polygon
                points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40"
                fill="#111"
                stroke={armedMechanic ? "var(--p5-yellow)" : "#fff"}
                strokeWidth="8"
                strokeLinejoin="round"
              />
              <polygon points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40" fill="#fff" />
              <polygon
                points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45"
                fill={armedMechanic ? "var(--p5-yellow)" : "var(--p5-red)"}
              />
            </svg>
          </div>
        )}

        {/* PLACA BADGE ACTIVA: ATAQUE */}
        <div
          className={`p5-view-full p5-ataque-full ${currentMenu === 'ataque' ? 'active' : ''}`}
          onClick={() => toggleMenu('ataque')}
        >
          <div className="p5-cutout-title">
            <span className="p5-cutout-box p5-box-black">ATAQUE</span>
            <span className="p5-cutout-box p5-box-red">
              {armedMechanic ? armedMechanic.toUpperCase() : 'ACTIVO'}
            </span>
          </div>
        </div>

        {/* PLACA BADGE ACTIVA: POKÉMON */}
        <div
          className={`p5-view-full p5-pokemon-full ${currentMenu === 'pokemon' ? 'active' : ''}`}
          onClick={() => !forceSwitch && toggleMenu('pokemon')}
        >
          <div className="p5-cutout-title">
            <span className="p5-cutout-box p5-box-black">EQUIPO</span>
            <span className="p5-cutout-box p5-box-cyan">BANCA</span>
          </div>
        </div>

        {/* PLACA BADGE ACTIVA: MECÁNICAS */}
        <div
          className={`p5-view-full p5-mecanicas-full ${currentMenu === 'mecanicas' ? 'active' : ''}`}
          onClick={() => toggleMenu('mecanicas')}
        >
          <div className="p5-cutout-title">
            <span className="p5-cutout-box p5-box-black">MECÁNICAS</span>
            <span className="p5-cutout-box p5-box-gold">PODER</span>
          </div>
        </div>
      </div>

      {/* SUBMENÚ DE ATAQUES (FANNED ROTATION) */}
      <div className={`p5-ataque-menu ${currentMenu === 'ataque' && !forceSwitch ? 'active' : ''}`}>
        {moves.map((move: any, idx: number) => {
          const actionName = `move ${idx + 1}`;
          const isSelected = selectedAction === actionName;
          const isDisabled = move.disabled;
          const btn = BTN_CONFIG[idx % BTN_CONFIG.length];
          const itemCls = `p5-item-${idx + 1}`;

          return (
            <div
              key={idx}
              className={`p5-menu-item-fanned ${itemCls} ${isDisabled ? 'opacity-40 cursor-not-allowed' : ''}`}
              onClick={() => !isDisabled && handleMoveSelect(actionName)}
              onMouseEnter={() => onHoverMove && onHoverMove(move.move)}
              onMouseLeave={() => onLeaveMove && onLeaveMove()}
            >
              <div className="p5-attack-wrapper">
                <div className="p5-dialogue-frame" />
                <div className="p5-atk-box-small">
                  <div className="p5-icon-unskew">
                    <span className={`p5-ctrl-badge ${btn.cls}`}>{btn.icon}</span>
                  </div>
                </div>
                <div
                  className={`p5-atk-box-large ${
                    isSelected ? '!bg-amber-400 !border-white text-black' : ''
                  }`}
                >
                  <div className="p5-text-unskew">
                    {(() => {
                      const dexMove = Dex.moves.get(move.move || '');
                      const moveType = dexMove?.type || Object.values(MOVES).find((m) => m.name.toLowerCase() === (move.move || '').toLowerCase())?.type || 'Normal';
                      
                      const rawIdx = party.findIndex((p: any) => p.active);
                      const activeSlotIdx = rawIdx >= 0 ? rawIdx : 0;
                      const teamMechanics = loadTeamMechanicsConfig();
                      const currentMonMech = teamMechanics[activeSlotIdx];
                      const activeReq = battleRequest?.active?.[0];
                      const zCrystal = currentMonMech?.zCrystal;
                      const teraType = activeReq?.canTerastallize || currentMonMech?.teraType;
                      const isZCompatible = isMoveCompatibleWithZCrystal(moveType, zCrystal, activeReq?.canZMove);
                      const isTeraMatch = isMoveMatchingTeraType(moveType, teraType);

                      let displayName = move.move;
                      let subtext = `PP ${move.pp ?? '--'}/${move.maxpp ?? move.pp ?? '--'}`;
                      let isHighlighted = false;

                      if (armedMechanic === 'zmove') {
                        if (isZCompatible) {
                          displayName = `⚡ ${getZMoveName(moveType)}`;
                          subtext = '+ PODER Z';
                          isHighlighted = true;
                        } else {
                          displayName = move.move;
                          subtext = `(Requiere tipo ${getZCrystalType(zCrystal) || 'compatible'})`;
                        }
                      } else if (armedMechanic === 'dynamax') {
                        displayName = `♦ ${getMaxMoveName(moveType)}`;
                        subtext = '+ MAXI-MOVIMIENTO';
                        isHighlighted = true;
                      } else if (armedMechanic === 'mega') {
                        displayName = `★ ${move.move}`;
                        subtext = '+ MEGA EVOLUCIÓN';
                        isHighlighted = true;
                      } else if (armedMechanic === 'terastallize') {
                        displayName = isTeraMatch ? `✦ ${move.move} (TERA)` : `✦ ${move.move}`;
                        subtext = isTeraMatch ? `+ BOOST TERA (${teraType})` : `+ TERACRISTALIZAR`;
                        isHighlighted = true;
                      }

                      return (
                        <>
                          <span className={`p5-move-text truncate ${isHighlighted ? 'text-amber-300 font-black' : ''}`}>
                            {displayName}
                          </span>
                          <span className="p5-move-subtext">
                            {subtext}
                          </span>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SUBMENÚ DE POKÉMON BANCA (FANNED & HOVER EXPANSION) */}
      <div className={`p5-pokemon-menu ${currentMenu === 'pokemon' ? 'active' : ''}`}>
        {party.map((poke: any, idx: number) => {
          const actionName = `switch ${idx + 1}`;
          const isSelected = selectedAction === actionName;
          const isFainted = poke.condition === '0 fnt';
          const isCurrentActive = poke.active && !isFainted;
          const itemCls = `p5-poke-${idx + 1}`;
          const pokeName = poke.ident?.substring(4) || poke.name || `P${idx + 1}`;
          const pokeHp = poke.condition || '100/100';

          return (
            <div
              key={idx}
              className={`p5-menu-item-fanned ${itemCls} ${
                isCurrentActive || isFainted ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              onClick={() => !isCurrentActive && !isFainted && handlePokeSelect(actionName)}
            >
              <div className={`p5-poke-slot ${isSelected ? '!bg-amber-400 !border-white' : ''}`}>
                <div className="p5-dialogue-frame" />
                <div className="p5-poke-num">{idx + 1}</div>
                <div className="p5-poke-info">
                  <span className="truncate max-w-[130px]">{pokeName}</span>
                  <span className="p5-poke-hp">{pokeHp}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* SUBMENÚ DE MECÁNICAS (FANNED) */}
      <div className={`p5-mecanicas-menu ${currentMenu === 'mecanicas' ? 'active' : ''}`}>
        {(() => {
          const activeReq = battleRequest?.active?.[0];
          const rawIdx = party.findIndex((p: any) => p.active);
          const activeSlotIdx = rawIdx >= 0 ? rawIdx : 0;
          const teamMechanics = loadTeamMechanicsConfig();
          const currentMonMech = teamMechanics[activeSlotIdx];

          // Determinar qué mecánicas están habilitadas para el Pokémon activo
          const availableKeys = new Set<CombatMechanicType>();
          if (activeReq?.canMegaEvo || currentMonMech?.mechanic === 'mega') availableKeys.add('mega');
          if (activeReq?.canTerastallize || currentMonMech?.mechanic === 'terastallize') availableKeys.add('terastallize');
          if (activeReq?.canZMove || currentMonMech?.mechanic === 'zmove') availableKeys.add('zmove');
          if (activeReq?.canDynamax || currentMonMech?.mechanic === 'dynamax') availableKeys.add('dynamax');
          if (currentMonMech && currentMonMech.mechanic !== 'none') availableKeys.add(currentMonMech.mechanic);

          const filteredMecs = MECHANICS_CONFIG.filter((m) => availableKeys.has(m.key));

          if (filteredMecs.length === 0) {
            return (
              <div className="p5-menu-item-fanned p5-mec-1 opacity-70">
                <div className="p5-mec-wrapper">
                  <div className="p5-dialogue-frame" />
                  <div className="p5-mec-box-large bg-black/80 text-gray-400 p-2">
                    <span className="p5-mec-text text-xs">Sin mecánica especial asignada</span>
                  </div>
                </div>
              </div>
            );
          }

          return filteredMecs.map((mec, idx) => {
            const itemCls = `p5-mec-${idx + 1}`;
            const isUsed = usedMechanics[mec.key];
            const isArmed = armedMechanic === mec.key;
            const isDisabled = isUsed || (activeMonHasMechanic && !isArmed);

            return (
              <div
                key={idx}
                className={`p5-menu-item-fanned ${itemCls} ${isDisabled ? 'opacity-35 cursor-not-allowed' : ''}`}
                onClick={() => !isDisabled && handleMecSelect(mec.key)}
              >
                <div className={`p5-mec-wrapper ${isArmed ? 'scale-110' : ''}`}>
                  <div className="p5-dialogue-frame" />
                  <div className={`p5-mec-box-small ${isArmed ? '!bg-amber-400 !border-white text-black' : ''}`}>
                    <span className={`p5-ctrl-badge ${isArmed ? 'text-black bg-amber-400' : 'text-amber-400'}`}>
                      {mec.icon}
                    </span>
                  </div>
                  <div className={`p5-mec-box-large ${isArmed ? '!bg-amber-400 !border-white text-black' : ''}`}>
                    <div className="p5-mec-text-unskew">
                      <span className={`p5-mec-text ${isArmed ? '!text-black' : ''}`}>{mec.name}</span>
                      {isUsed && <span className="text-[10px] text-red-400 font-bold block">(AGOTADA)</span>}
                      {activeMonHasMechanic && !isArmed && <span className="text-[10px] text-gray-400 font-bold block">(MECÁNICA EN CURSO)</span>}
                      {isArmed && <span className="text-[10px] text-black font-black block">¡ARMADA! SELECCIONÁ ATAQUE</span>}
                    </div>
                  </div>
                </div>
              </div>
            );
          });
        })()}
      </div>
    </div>
  );
};
