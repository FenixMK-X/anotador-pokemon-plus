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
  if (p > 50) return 'from-cyan-400 to-blue-500';
  if (p > 20) return 'from-yellow-400 to-amber-500';
  return 'from-red-500 to-rose-600';
};

export const XYLifeBar: React.FC<LifeBarProps> = ({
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
      <div className="relative min-w-[210px] sm:min-w-[280px] max-w-[320px] p-3 bg-gradient-to-br from-slate-900/90 via-cyan-950/80 to-blue-950/90 border border-cyan-400/80 shadow-[0_0_20px_rgba(6,182,212,0.4)] backdrop-blur-md clip-hex">
        {/* Mega DNA Helix Badge */}
        <div className="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full bg-cyan-500/20 border border-cyan-300 flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.8)]">
          <span className="text-cyan-300 text-xs font-black">🧬</span>
        </div>

        {/* Name and Level */}
        <div className="flex justify-between items-center mb-1.5 pl-3 pr-1">
          <span className="font-extrabold text-sm sm:text-base text-cyan-100 uppercase tracking-wider truncate max-w-[150px] sm:max-w-[180px] drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">
            {name}
          </span>
          <div className="flex items-center gap-1.5">
            {status && (
              <span className="text-[9px] uppercase font-black px-1.5 py-0.5 rounded bg-cyan-600 text-white shadow">
                {status}
              </span>
            )}
            <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/40">
              Lv.{level}
            </span>
          </div>
        </div>

        {/* HP Bar */}
        <div className="w-full h-3 sm:h-3.5 bg-slate-950/90 rounded-sm p-0.5 border border-cyan-500/30 overflow-hidden">
          <div
            className={`h-full rounded-sm bg-gradient-to-r transition-all duration-400 ${getHpColor(hp)} shadow-[0_0_12px_rgba(6,182,212,0.7)]`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-1 px-1 text-[10px] sm:text-xs font-mono text-cyan-200/90">
          <span className="text-[9px] text-cyan-400/80 uppercase font-sans tracking-widest">KALOS PSS</span>
          <span>{hp.includes('fnt') ? '0' : hp.split('/')[0]} / {hp.split('/')[1] || '100'}</span>
        </div>
      </div>
    </div>
  );
};
