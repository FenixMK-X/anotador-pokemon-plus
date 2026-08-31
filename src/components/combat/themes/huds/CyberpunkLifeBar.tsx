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
  if (p > 50) return 'from-[#00ffcc] to-[#00b386]';
  if (p > 20) return 'from-[#ffe600] to-[#ff9900]';
  return 'from-[#ff0055] to-[#cc0044]';
};

export const CyberpunkLifeBar: React.FC<LifeBarProps> = ({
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
      {/* Synthwave 80s Grid Frame */}
      <div className="relative min-w-[210px] sm:min-w-[280px] max-w-[320px] p-3 bg-black/90 border-2 border-pink-500 rounded-none shadow-[0_0_20px_rgba(236,72,153,0.6)] font-mono">
        {/* Top Scanline effect bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-cyan-400 to-pink-500" />

        {/* Name and Level */}
        <div className="flex justify-between items-center mb-1.5 px-1">
          <span className="font-black italic text-sm sm:text-base text-pink-400 uppercase tracking-widest truncate max-w-[150px] sm:max-w-[180px] drop-shadow-[0_0_8px_rgba(244,114,182,0.9)]">
            {name}
          </span>
          <div className="flex items-center gap-1.5">
            {status && (
              <span className="text-[9px] font-black uppercase px-1.5 py-0.2 bg-pink-600 text-white shadow-[0_0_6px_rgba(219,39,119,0.8)]">
                {status}
              </span>
            )}
            <span className="text-xs font-black text-cyan-300 bg-cyan-950/80 px-2 py-0.5 border border-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.8)]">
              Lv{level}
            </span>
          </div>
        </div>

        {/* HP Bar */}
        <div className="w-full h-3 sm:h-3.5 bg-neutral-950 p-0.5 border border-pink-500/60 shadow-inner">
          <div
            className={`h-full bg-gradient-to-r transition-all duration-400 ${getHpColor(hp)} shadow-[0_0_12px_rgba(0,255,204,0.9)]`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Ratio Text */}
        <div className="flex justify-between items-center mt-1 px-1 text-[10px] sm:text-xs text-pink-300 font-bold">
          <span className="text-[9px] text-cyan-400 tracking-widest">NEO-KANTO // 84</span>
          <span>{hp.includes('fnt') ? '0' : hp.split('/')[0]} / {hp.split('/')[1] || '100'}</span>
        </div>
      </div>
    </div>
  );
};
