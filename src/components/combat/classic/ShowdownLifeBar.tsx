import React from 'react';
import { TERA_ICONS } from '@/lib/showdown/mechanicsHelper';

interface ShowdownLifeBarProps {
  name: string;
  level: number;
  hp: string;
  status?: string;
  isOpponent?: boolean;
  teraType?: string;
  isMega?: boolean;
  isGmax?: boolean;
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
  if (p > 20) return 'bg-amber-400';
  return 'bg-red-500';
};

const getStatusBadge = (status?: string) => {
  if (!status) return null;
  const s = status.toLowerCase();
  const badges: Record<string, { label: string; bg: string }> = {
    brn: { label: 'QUE', bg: 'bg-red-600 text-white' },
    par: { label: 'PAR', bg: 'bg-yellow-400 text-slate-950 font-black' },
    slp: { label: 'DOR', bg: 'bg-zinc-500 text-white' },
    frz: { label: 'CON', bg: 'bg-cyan-300 text-slate-950 font-black' },
    psn: { label: 'ENV', bg: 'bg-purple-600 text-white' },
    tox: { label: 'TOX', bg: 'bg-purple-800 text-white font-black' },
    fnt: { label: 'DEB', bg: 'bg-red-950 text-red-200 border border-red-500' },
  };
  const b = badges[s] || { label: status.toUpperCase(), bg: 'bg-zinc-700 text-white' };
  return (
    <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded shadow tracking-wider ${b.bg}`}>
      {b.label}
    </span>
  );
};

export const ShowdownLifeBar: React.FC<ShowdownLifeBarProps> = ({
  name,
  level = 50,
  hp = '100/100',
  status,
  isOpponent = false,
  teraType,
  isMega,
  isGmax,
}) => {
  const pct = getHpPercent(hp);
  const hpParts = hp?.includes('/') ? hp.split('/') : [hp?.includes('fnt') ? '0' : '100', '100'];

  return (
    <div
      className={`absolute z-20 pointer-events-none select-none ${
        isOpponent
          ? 'top-[4%] left-[3%] sm:top-[6%] sm:left-[5%]'
          : 'bottom-[4%] right-[3%] sm:bottom-[6%] sm:right-[5%]'
      }`}
    >
      <div className="bg-slate-950/90 text-white p-2.5 sm:p-3 rounded-xl shadow-[0_8px_20px_rgba(0,0,0,0.7)] border border-slate-700/80 min-w-[180px] sm:min-w-[220px] max-w-[280px] backdrop-blur-md">
        {/* Name, Level, Status & Mechanics */}
        <div className="flex items-center justify-between gap-1 mb-1">
          <div className="flex items-center gap-1.5 truncate max-w-[160px]">
            <span className="font-black text-xs sm:text-sm text-white truncate drop-shadow-sm">
              {name || 'Pokémon'}
            </span>
            <span className="text-slate-400 text-[10px] sm:text-xs font-mono font-normal">
              Nv.{level}
            </span>
            {isMega && (
              <span className="text-[8px] sm:text-[9px] px-1 py-0.2 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-950 font-black rounded shadow">
                ★ MEGA
              </span>
            )}
            {isGmax && (
              <span className="text-[8px] sm:text-[9px] px-1 py-0.2 bg-gradient-to-r from-red-600 to-rose-600 text-white font-black rounded shadow animate-pulse">
                ♦ G-MAX
              </span>
            )}
            {teraType && TERA_ICONS[teraType] && (
              <span
                className={`text-[8px] sm:text-[9px] px-1.5 py-0.2 rounded font-black flex items-center gap-0.5 shadow ${TERA_ICONS[teraType].bg}`}
                title={`Teratipo ${teraType}`}
              >
                <span>{TERA_ICONS[teraType].icon}</span>
                <span className="hidden sm:inline">{TERA_ICONS[teraType].text}</span>
              </span>
            )}
          </div>
          {getStatusBadge(status)}
        </div>

        {/* Health Bar Track */}
        <div className="w-full h-2 sm:h-2.5 bg-slate-900 rounded-full overflow-hidden border border-black/80 shadow-inner mb-1">
          <div
            className={`h-full transition-all duration-300 ${getHpColor(hp)}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Exact Health Numbers / Percentage */}
        <div className="text-right text-[10px] sm:text-xs font-mono font-bold text-slate-300">
          {isOpponent ? (
            <span>{pct.toFixed(1)}%</span>
          ) : (
            <span>
              {hpParts[0]} / {hpParts[1]} ({pct.toFixed(0)}%)
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
