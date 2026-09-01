import React from 'react';

interface P5BattlefieldProps {
  myState: any;
  oppState: any;
  myId: string;
  oppId: string;
  getSpriteAnimClass: (side: string, isBack: boolean) => string;
  isCrit?: boolean;
  damagePopupText?: string | null;
  shakeType?: 'screen' | 'critical' | null;
}

export const P5Battlefield: React.FC<P5BattlefieldProps> = ({
  myState,
  oppState,
  myId,
  oppId,
  getSpriteAnimClass,
  isCrit = false,
  damagePopupText = null,
  shakeType = null,
}) => {
  return (
    <div
      className={`w-full h-full absolute inset-0 overflow-hidden ${
        shakeType === 'critical'
          ? 'shake-critical'
          : shakeType === 'screen'
          ? 'shake-screen'
          : ''
      }`}
    >
      {/* Halftone Texture & Manga Speed Lines */}
      <div className="p5-halftone-overlay" />
      <div className="p5-speed-lines" />

      {/* Atmósfera 3D */}
      <div className="p5-battle-sun" />
      <div className="p5-sun-rays" />
      <div className="p5-battle-ground" />
      <div className="p5-battle-grid" />

      {/* 3D Pads */}
      <div className="p5-pad-enemy">
        <div className="p5-pad-inner-ring" />
      </div>
      <div className="p5-pad-player">
        <div className="p5-pad-inner-ring" />
        <div className="p5-pad-aura active" />
      </div>

      {/* Opponent Sprite (Top-Right) */}
      {oppState && (
        <div className="p5-char-enemy">
          <img
            src={`https://play.pokemonshowdown.com/sprites/ani/${oppState.species}.gif`}
            onError={(e) => {
              e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/gen5/${oppState.species}.png`;
            }}
            className={`p5-sprite-img ${
              oppState.hp?.includes('fnt') ? 'opacity-0' : ''
            } ${getSpriteAnimClass(oppId, true)}`}
            alt="Opponent"
          />
        </div>
      )}

      {/* Player Sprite (Bottom-Left) */}
      {myState && (
        <div className="p5-char-player">
          <img
            src={`https://play.pokemonshowdown.com/sprites/ani-back/${myState.species}.gif`}
            onError={(e) => {
              e.currentTarget.src = `https://play.pokemonshowdown.com/sprites/dex/${myState.species}.png`;
            }}
            className={`p5-sprite-img ${
              myState.hp?.includes('fnt') ? 'opacity-0' : ''
            } ${getSpriteAnimClass(myId, false)}`}
            alt="Player"
          />
        </div>
      )}

      {/* Critical Overlays */}
      <div className={`p5-critical-flash-overlay ${isCrit ? 'active' : ''}`} />
      <div className={`p5-critical-text-overlay ${isCrit ? 'active' : ''}`}>
        <span>CRITICAL!</span>
      </div>

      {/* Damage Popup */}
      {damagePopupText && (
        <div className="p5-damage-popup show">
          {damagePopupText}
        </div>
      )}
    </div>
  );
};
