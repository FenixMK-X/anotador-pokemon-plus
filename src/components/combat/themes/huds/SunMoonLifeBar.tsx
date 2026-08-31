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
  if (p > 50) return 'from-emerald-400 to-teal-500';
  if (p > 20) return 'from-amber-400 to-orange-500';
  return 'from-rose-500 to-red-600';
};

export const SunMoonLifeBar: React.FC<LifeBarProps> = ({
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
      <div className="relative min-w-[210px] sm:min-w-[270px] max-w-[320px] rounded-3xl p-3 bg-gradient-to-r from-orange-950/90 via-amber-900/85 to-teal-950/90 border-2 border-amber-400/80 shadow-[0_8px_25px_rgba(249,115,22,0.4)] backdrop-blur-md">
        {/* Z-Ring Motif Ring */}
        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-amber-400/20 border-2 border-amber-300 flex items-center justify-center shadow-lg">
          <span className="text-amber-300 text-xs font-black">⚡</span>
        </div>

        {/* Name and Level */}
        <div className="flex justify-between items-center mb-1.5 px-1">
          <span className="font-black italic text-sm sm:text-base text-amber-100 tracking-wide truncate max-w-[150px] sm:max-w-[180px] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {name}
          </span>
          <div className="flex items-center gap-1.5">
            {status && (
              <span className="text-[9px] uppercase font-black px-1.5 py-0.5 rounded-full bg-orange-600 text-white shadow">
                {status}
              </span>
            )}
            <span className="text-xs font-black text-amber-300 bg-black/50 px-2 py-0.5 rounded-full border border-amber-500/40 font-mono">
              Lv.{level}
            </span>
          </div>
        </div>

        {/* HP Bar Track */}
        <div className="w-full h-3 sm:h-3.5 bg-black/70 rounded-full p-0.5 border border-amber-400/40 shadow-inner overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r transition-all duration-400 ${getHpColor(hp)} shadow-[0_0_10px_rgba(255,255,255,0.4)]`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Numbers & Ratio */}
        <div className="flex justify-between items-center mt-1 px-1 text-[10px] sm:text-xs font-mono font-bold text-amber-200/90">
          <span className="text-[9px] text-teal-300 font-sans uppercase tracking-wider">ALOLA HUD</span>
          <span>{hp.includes('fnt') ? '0' : hp.split('/')[0]} / {hp.split('/')[1] || '100'}</span>
        </div>
      </div>
    </div>
  );
};
