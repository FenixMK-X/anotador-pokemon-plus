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
  if (p > 50) return 'bg-[#48d0b0]';
  if (p > 20) return 'bg-[#f8d030]';
  return 'bg-[#f85888]';
};

export const BWLifeBar: React.FC<LifeBarProps> = ({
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
      {/* Gen 5 DS Pixel Box */}
      <div className="relative min-w-[200px] sm:min-w-[260px] max-w-[300px] p-2 sm:p-2.5 bg-[#181820] border-2 border-[#505060] rounded-none shadow-[4px_4px_0_rgba(0,0,0,0.8)] font-mono">
        {/* Name and Level */}
        <div className="flex justify-between items-center mb-1 pb-1 border-b border-[#303040]">
          <span className="font-bold text-xs sm:text-sm text-white tracking-wide truncate max-w-[140px] sm:max-w-[170px]">
            {name}
          </span>
          <div className="flex items-center gap-1">
            {status && (
              <span className="text-[9px] font-bold px-1 py-0.2 bg-[#f85888] text-white">
                {status}
              </span>
            )}
            <span className="text-xs text-[#f8d030] font-bold">
              :L{level}
            </span>
          </div>
        </div>

        {/* HP Label & Bar */}
        <div className="flex items-center gap-1.5 my-1">
          <span className="text-[10px] font-black text-[#f8d030] bg-[#303040] px-1 rounded-none">
            HP
          </span>
          <div className="flex-1 h-2 sm:h-2.5 bg-[#303040] border border-[#202028] p-0.5">
            <div
              className={`h-full transition-all duration-300 ${getHpColor(hp)}`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Mini EXP Bar (Gen 5 style) & Numbers */}
        <div className="flex justify-between items-center text-[10px] text-gray-300 pt-0.5">
          <div className="flex items-center gap-1">
            <span className="text-[8px] text-cyan-400 font-bold">EXP</span>
            <div className="w-16 h-1 bg-[#202030] overflow-hidden">
              <div className="w-3/4 h-full bg-cyan-400" />
            </div>
          </div>
          <span className="font-bold text-[11px]">
            {hp.includes('fnt') ? '0' : hp.split('/')[0]} / {hp.split('/')[1] || '100'}
          </span>
        </div>
      </div>
    </div>
  );
};
