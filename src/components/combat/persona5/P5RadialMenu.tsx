import React, { useState } from 'react';
import { playMenuBlip, playSelectSound, playAttackSound } from './p5Audio';

interface P5RadialMenuProps {
  battleRequest: any;
  selectedAction: string | null;
  forceSwitch: boolean;
  handleAction: (action: string) => void;
  onHoverMove?: (moveName: string) => void;
  onLeaveMove?: () => void;
}

const BUTTON_ICONS = ['✖', '▲', '■', '●'];

export const P5RadialMenu: React.FC<P5RadialMenuProps> = ({
  battleRequest,
  selectedAction,
  forceSwitch,
  handleAction,
  onHoverMove,
  onLeaveMove,
}) => {
  const [currentMenu, setCurrentMenu] = useState<'none' | 'ataque' | 'pokemon' | 'mecanicas'>(
    forceSwitch ? 'pokemon' : 'none'
  );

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

  const moves = battleRequest?.active?.[0]?.moves || [];
  const party = battleRequest?.side?.pokemon || [];

  return (
    <div className="p5-radial-wrapper">
      {/* CÍRCULO CENTRAL METAMÓRFICO */}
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
        {/* VISTA NEUTRA */}
        <div
          className="p5-view-split"
          style={{
            opacity: currentMenu === 'none' && !forceSwitch ? 1 : 0,
            pointerEvents: currentMenu === 'none' && !forceSwitch ? 'auto' : 'none',
          }}
        >
          <div className="p5-half-bg p5-top-half-bg" onClick={() => toggleMenu('ataque')} />
          <div className="p5-half-bg p5-bottom-half-bg" onClick={() => toggleMenu('pokemon')} />
          <div className="p5-split-text p5-top-text">ATAQUE</div>
          <div className="p5-split-text p5-bottom-text">EQUIPO</div>
        </div>

        {/* ESTRELLA CENTRAL DE MECÁNICAS */}
        {!forceSwitch && (
          <div
            className="p5-split-star"
            onClick={() => toggleMenu('mecanicas')}
            title="Mecánicas Especiales"
          >
            <svg viewBox="0 0 100 100">
              <polygon
                points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40"
                fill="#111"
                stroke="#fff"
                strokeWidth="8"
                strokeLinejoin="round"
              />
              <polygon points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40" fill="#fff" />
              <polygon
                points="50,20 55,45 80,50 55,55 50,80 45,55 20,50 45,45"
                fill="var(--p5-red)"
              />
            </svg>
          </div>
        )}

        {/* BADGES ACTIVAS */}
        <div
          className={`p5-view-full p5-ataque-full ${currentMenu === 'ataque' ? 'active' : ''}`}
          onClick={() => toggleMenu('ataque')}
        >
          <div className="p5-cutout-title">
            <span className="p5-cutout-box p5-box-black">ATAQUE</span>
            <span className="p5-cutout-box p5-box-red">ACTIVO</span>
          </div>
        </div>

        <div
          className={`p5-view-full p5-pokemon-full ${currentMenu === 'pokemon' ? 'active' : ''}`}
          onClick={() => !forceSwitch && toggleMenu('pokemon')}
        >
          <div className="p5-cutout-title">
            <span className="p5-cutout-box p5-box-black">EQUIPO</span>
            <span className="p5-cutout-box p5-box-cyan">BANCA</span>
          </div>
        </div>

        <div
          className={`p5-view-full p5-mecanicas-full ${currentMenu === 'mecanicas' ? 'active' : ''}`}
          onClick={() => toggleMenu('mecanicas')}
        >
          <div className="p5-cutout-title">
            <span className="p5-cutout-box p5-box-black">PODER</span>
            <span className="p5-cutout-box p5-box-gold">SPECIAL</span>
          </div>
        </div>
      </div>

      {/* SUBMENÚ DE ATAQUES */}
      {currentMenu === 'ataque' && !forceSwitch && (
        <div className="p5-sub-menu">
          {moves.map((move: any, idx: number) => {
            const actionName = `move ${idx + 1}`;
            const isSelected = selectedAction === actionName;
            const isDisabled = move.disabled;

            return (
              <div
                key={idx}
                className={`p5-menu-item ${isDisabled ? 'opacity-40 cursor-not-allowed' : ''}`}
                onClick={() => !isDisabled && handleMoveSelect(actionName)}
                onMouseEnter={() => onHoverMove && onHoverMove(move.move)}
                onMouseLeave={() => onLeaveMove && onLeaveMove()}
              >
                <div className="p5-dialogue-frame" />
                <div className="p5-atk-box-small">
                  <span className="font-black text-white text-base">
                    {BUTTON_ICONS[idx % BUTTON_ICONS.length]}
                  </span>
                </div>
                <div
                  className={`p5-atk-box-large ${
                    isSelected ? '!bg-amber-400 !border-white text-black' : ''
                  }`}
                >
                  <span className="p5-move-txt truncate">{move.move}</span>
                  <span className="p5-move-sub">
                    PP {move.pp ?? '--'}/{move.maxpp ?? move.pp ?? '--'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SUBMENÚ DE POKÉMON */}
      {currentMenu === 'pokemon' && (
        <div className="p5-sub-menu">
          {party.map((poke: any, idx: number) => {
            const actionName = `switch ${idx + 1}`;
            const isSelected = selectedAction === actionName;
            const isFainted = poke.condition === '0 fnt';
            const isCurrentActive = poke.active && !isFainted;
            const species = (poke.details || '').split(',')[0].toLowerCase().replace(/[^a-z0-9-]/g, '');

            return (
              <div
                key={idx}
                className={`p5-menu-item ${
                  isCurrentActive || isFainted ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                onClick={() => !isCurrentActive && !isFainted && handlePokeSelect(actionName)}
              >
                <div className="p5-dialogue-frame" />
                <div className="p5-atk-box-small">
                  <img
                    src={`https://play.pokemonshowdown.com/sprites/dex/${species}.png`}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                    }}
                    alt={species}
                    className="w-7 h-7 object-contain"
                  />
                </div>
                <div
                  className={`p5-atk-box-large ${
                    isSelected ? '!bg-amber-400 text-black' : ''
                  }`}
                >
                  <span className="p5-move-txt truncate">{poke.ident?.substring(4) || poke.name}</span>
                  <span className="p5-move-sub">{poke.condition}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SUBMENÚ DE MECÁNICAS */}
      {currentMenu === 'mecanicas' && (
        <div className="p5-sub-menu">
          {['MEGA EVOLUCIÓN', 'DYNAMAX', 'TERACRISTALIZACIÓN', 'MOVIMIENTO Z'].map((mec, idx) => (
            <div
              key={idx}
              className="p5-menu-item"
              onClick={() => {
                playSelectSound();
                toggleMenu('mecanicas');
              }}
            >
              <div className="p5-dialogue-frame" />
              <div className="p5-atk-box-small">
                <span className="text-amber-400 font-bold">★</span>
              </div>
              <div className="p5-atk-box-large">
                <span className="p5-move-txt">{mec}</span>
                <span className="p5-move-sub">POTENCIADOR</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
