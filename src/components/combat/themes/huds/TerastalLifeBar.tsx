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
  if (p > 50) return 'from-teal-300 via-emerald-400 to-cyan-500';
  if (p > 20) return 'from-amber-300 via-yellow-400 to-orange-500';
  return 'from-rose-400 via-red-500 to-pink-600';
};

export const TerastalLifeBar: React.FC<LifeBarProps> = ({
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
      {/* Faceted Gemstone Crystal Box */}
      <div className="relative min-w-[210px] sm:min-w-[280px] max-w-[320px] p-3 bg-gradient-to-r from-purple-950/85 via-slate-900/90 to-fuchsia-950/85 border-2 border-fuchsia-400/70 rounded-2xl shadow-[0_0_25px_rgba(192,132,252,0.45)] backdrop-blur-md">
        {/* Crystal Crown Star Icon */}
        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-400 to-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(232,121,249,0.9)] animate-pulse">
          <span className="text-white text-xs font-black">✦</span>
        </div>

        {/* Name and Level */}
        <div className="flex justify-between items-center mb-1.5 px-1">
          <span className="font-black text-sm sm:text-base text-fuchsia-100 uppercase tracking-widest truncate max-w-[150px] sm:max-w-[180px] drop-shadow-[0_0_10px_rgba(192,132,252,0.8)]">
            {name}
          </span>
          <div className="flex items-center gap-1.5">
            {status && (
              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-md">
                {status}
              </span>
            )}
            <span className="text-xs font-mono font-bold text-cyan-200 bg-purple-950/80 px-2 py-0.5 rounded-lg border border-fuchsia-400/40">
              Lv.{level}
            </span>
          </div>
        </div>

        {/* Crystal HP Bar */}
        <div className="w-full h-3 sm:h-3.5 bg-black/80 rounded-lg p-0.5 border border-cyan-400/40 shadow-inner overflow-hidden">
          <div
            className={`h-full rounded-md bg-gradient-to-r transition-all duration-400 ${getHpColor(hp)} shadow-[0_0_14px_rgba(168,85,247,0.8)]`}
            style={{ width: `${percent}%` }}
          />
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-1 px-1 text-[10px] sm:text-xs font-mono text-purple-200">
          <span className="text-[9px] text-fuchsia-400 uppercase tracking-widest font-bold">TERASTAL HUD</span>
          <span className="font-bold">{hp.includes('fnt') ? '0' : hp.split('/')[0]} / {hp.split('/')[1] || '100'}</span>
        </div>
      </div>
    </div>
  );
};
