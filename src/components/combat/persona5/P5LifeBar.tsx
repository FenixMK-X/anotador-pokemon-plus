import React from 'react';

interface P5LifeBarProps {
  name: string;
  level: number;
  hp: string;
  status?: string;
  isOpponent?: boolean;
}

const getHpPercent = (hpStr: string) => {
  if (!hpStr) return 100;
  if (hpStr.includes('fnt')) return 0;
  const m = hpStr.match(/^(\d+)\/(\d+)/);
  if (m) return (parseInt(m[1]) / parseInt(m[2])) * 100;
  return 100;
};

const getStatusBadge = (status?: string) => {
  if (!status) return null;
  const statusMap: Record<string, { bg: string, label: string }> = {
    brn: { bg: 'bg-red-600', label: 'FUEGO' },
    par: { bg: 'bg-yellow-500 text-black', label: 'PAR' },
    slp: { bg: 'bg-purple-600', label: 'SUEÑO' },
    frz: { bg: 'bg-cyan-400 text-black', label: 'HIELO' },
    psn: { bg: 'bg-purple-700', label: 'VENENO' },
    tox: { bg: 'bg-purple-900', label: 'TÓXICO' },
    fnt: { bg: 'bg-red-950', label: 'K.O.' },
  };
  const s = statusMap[status.toLowerCase()] || { bg: 'bg-gray-700', label: status.toUpperCase() };
  return (
    <span className={`text-[9px] font-black italic px-1.5 py-0.5 rounded shadow ${s.bg}`}>
      {s.label}
    </span>
  );
};

export const P5LifeBar: React.FC<P5LifeBarProps> = ({
  name,
  level = 50,
  hp = '100/100',
  status,
  isOpponent = false,
}) => {
  const pct = getHpPercent(hp);
  const hpParts = hp?.includes('/') ? hp.split('/') : [hp?.includes('fnt') ? '0' : '100', '100'];

  return (
    <div className={`p5-life-bar-container ${isOpponent ? 'p5-enemy-life-bar' : 'p5-user-life-bar'}`}>
      <div className="p5-life-bar-frame">
        <div className="p5-life-bar-bg">
          <div className="p5-life-bar-content">
            <div className="p5-name-lvl">
              <div className="flex items-center gap-2">
                <span className="p5-char-name-txt">{name || 'POKÉMON'}</span>
                {getStatusBadge(status)}
              </div>
              <div className="p5-lvl-star">
                <svg viewBox="0 0 100 100">
                  <polygon
                    points="50,5 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35"
                    fill="var(--p5-yellow)"
                    stroke="#000"
                    strokeWidth="6"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{level}</span>
              </div>
            </div>

            <div className="p5-hp-track-wrapper">
              <div className="p5-hp-track">
                <div
                  className={`p5-hp-fill ${isOpponent ? 'p5-hp-enemy-fill' : 'p5-hp-user-fill'}`}
                  style={{
                    width: `${pct}%`,
                    backgroundColor: pct < 20 ? '#df0011' : pct < 50 ? '#ffe600' : undefined,
                  }}
                />
              </div>
            </div>

            <div className="p5-hp-numbers">
              <span>{hpParts[0]}</span> / <span>{hpParts[1]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
