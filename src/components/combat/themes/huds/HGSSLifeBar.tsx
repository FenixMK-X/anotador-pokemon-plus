import React from 'react';

interface LifeBarProps {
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

const getHpColor = (hpStr: string) => {
  const p = getHpPercent(hpStr);
  if (p > 50) return 'bg-emerald-500';
  if (p > 20) return 'bg-yellow-400';
  return 'bg-red-500';
};

export const HGSSLifeBar: React.FC<LifeBarProps> = ({
  name,
  level,
  hp,
  status,
  isOpponent = false,
}) => {
  const percent = getHpPercent(hp);

  return (
    <div
      className={`absolute z-30 transition-all duration-300 pointer-events-none select-none ${
        isOpponent
          ? 'top-[6%] right-[5%] sm:top-[8%] sm:right-[8%]'
          : 'bottom-[12%] left-[4%] sm:bottom-[16%] sm:left-[8%]'
      }`}
    >
      {/* Johto Antique Gold / Wood Frame */}
      <div className="relative min-w-[210px] sm:min-w-[270px] max-w-[310px] p-2.5 sm:p-3 bg-gradient-to-r from-[#2c1d11] via-[#3a2817] to-[#2c1d11] border-2 border-[#d4af37] rounded-xl shadow-[0_6px_20px_rgba(0,0,0,0.8)] font-sans">
        {/* Vintage Corner Accents */}
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#d4af37] rotate-45" />
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#d4af37] rotate-45" />

        {/* Name and Level */}
        <div className="flex justify-between items-center mb-1">
          <span className="font-black text-sm sm:text-base text-[#f5ecd5] tracking-wide truncate max-w-[150px] sm:max-w-[180px] drop-shadow-[0_1px_2px_rgba(0,0,0,1)]">
            {name}
          </span>
          <div className="flex items-center gap-1">
            {status && (
              <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-amber-700 text-white border border-[#d4af37]/60">
                {status}
              </span>
            )}
            <span className="text-xs font-serif font-black text-[#d4af37]">
              Lv.{level}
            </span>
          </div>
        </div>

        {/* 6 Team Poké Balls Display */}
        <div className="flex items-center gap-1 mb-1.5">
          {[1, 2, 3, 4, 5, 6].map((_, i) => (
            <div
              key={i}
              className="w-2.5 h-2.5 rounded-full border border-[#d4af37]/80 bg-red-600 shadow-sm"
              title="Pokémon listo"
            />
          ))}
        </div>

        {/* HP Bar */}
        <div className="w-full h-2.5 sm:h-3 bg-[#180f08] rounded-full p-0.5 border border-[#8c6d23] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${getHpColor(hp)} shadow-[0_0_8px_rgba(212,175,55,0.4)]`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Ratio Text */}
        <div className="flex justify-between items-center mt-1 text-[10px] sm:text-xs font-mono text-[#dcd2ba]">
          <span className="text-[9px] text-[#d4af37] font-serif uppercase">JOHTO HUD</span>
          <span className="font-bold">{hp.includes('fnt') ? '0' : hp.split('/')[0]} / {hp.split('/')[1] || '100'}</span>
        </div>
      </div>
    </div>
  );
};
