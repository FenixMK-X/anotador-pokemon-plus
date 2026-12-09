import React from 'react';
import { TERA_ICONS } from '@/lib/showdown/mechanicsHelper';

export interface TeamBallInfo {
  fainted?: boolean;
  status?: string;
  active?: boolean;
}

interface ShowdownLifeBarProps {
  name: string;
  level: number;
  hp: string;
  status?: string;
  gender?: 'M' | 'F' | 'N';
  isOpponent?: boolean;
  teraType?: string;
  isMega?: boolean;
  isGmax?: boolean;
  teamBalls?: TeamBallInfo[];
  statBoosts?: Record<string, number>;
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

const STAT_LABELS: Record<string, string> = {
  atk: 'Atq',
  def: 'Def',
  spa: 'At.Esp',
  spd: 'Df.Esp',
  spe: 'Vel',
  accuracy: 'Prec',
  evasion: 'Eva',
};

export const ShowdownLifeBar: React.FC<ShowdownLifeBarProps> = ({
  name,
  level = 50,
  hp = '100/100',
  status,
  gender = 'N',
  isOpponent = false,
  teraType,
  isMega,
  isGmax,
  teamBalls = [],
  statBoosts = {},
}) => {
  const pct = getHpPercent(hp);
  const hpParts = hp?.includes('/') ? hp.split('/') : [hp?.includes('fnt') ? '0' : '100', '100'];

  const normalizedBalls: TeamBallInfo[] = teamBalls.length > 0
    ? teamBalls.slice(0, 6)
    : Array.from({ length: 6 }, (_, i) => ({ fainted: false, active: i === 0 }));

  // Filter non-zero stat boosts
  const activeBoosts = Object.entries(statBoosts).filter(([, val]) => val !== 0);

  return (
    <div
      className={`absolute z-20 pointer-events-none select-none ${
        isOpponent
          ? 'top-2 left-2 sm:top-3 sm:left-3'
          : 'bottom-2 right-2 sm:bottom-3 sm:right-3'
      }`}
    >
      <div className="bg-slate-950/92 text-white p-2 sm:p-2.5 rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.8)] border border-slate-700/80 min-w-[190px] sm:min-w-[230px] max-w-[290px] backdrop-blur-md transition-all">
        {/* Row 1: Name, Gender, Level, Mechanics & Status */}
        <div className="flex items-center justify-between gap-1 mb-1">
          <div className="flex items-center gap-1.5 truncate max-w-[170px]">
            <span className="font-black text-xs sm:text-sm text-white truncate drop-shadow-sm">
              {name || 'Pokémon'}
            </span>
            {gender === 'M' && (
              <span className="text-blue-400 font-bold text-xs" title="Macho">♂</span>
            )}
            {gender === 'F' && (
              <span className="text-pink-400 font-bold text-xs" title="Hembra">♀</span>
            )}
            <span className="text-slate-400 text-[10px] sm:text-xs font-mono">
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

        {/* Row 2: Showdown 6-Pokéballs Team Tracker */}
        <div className="flex items-center gap-1 mb-1.5">
          {normalizedBalls.map((b, idx) => {
            if (b.fainted) {
              return (
                <div
                  key={idx}
                  className="w-2.5 h-2.5 rounded-full bg-zinc-800 border border-zinc-600 flex items-center justify-center opacity-40 shadow-inner"
                  title={`Slot ${idx + 1}: Debilitado`}
                >
                  <div className="w-1 h-0.5 bg-zinc-400 rounded-full" />
                </div>
              );
            }
            if (b.status) {
              return (
                <div
                  key={idx}
                  className="w-2.5 h-2.5 rounded-full bg-amber-400 border border-amber-600 shadow-[0_0_4px_rgba(251,191,36,0.9)]"
                  title={`Slot ${idx + 1}: Estado alterado`}
                />
              );
            }
            return (
              <div
                key={idx}
                className={`w-2.5 h-2.5 rounded-full border shadow-sm relative overflow-hidden flex flex-col ${
                  b.active
                    ? 'border-yellow-300 ring-1 ring-yellow-400/80'
                    : 'border-zinc-500'
                }`}
                title={`Slot ${idx + 1}: ${b.active ? 'En combate' : 'Listo'}`}
              >
                <div className="w-full h-1/2 bg-red-600" />
                <div className="w-full h-1/2 bg-white" />
                <div className="absolute inset-0 m-auto w-1 h-1 rounded-full bg-white border border-zinc-950" />
              </div>
            );
          })}
        </div>

        {/* Row 3: Health Bar Track */}
        <div className="w-full h-2 sm:h-2.5 bg-slate-900 rounded-full overflow-hidden border border-black/80 shadow-inner mb-1">
          <div
            className={`h-full transition-all duration-500 ease-out ${getHpColor(hp)}`}
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Row 4: Exact Health Numbers / Percentage */}
        <div className="flex items-center justify-between text-[10px] sm:text-xs font-mono font-bold text-slate-300">
          {/* Stat Boosts Pills */}
          <div className="flex items-center gap-1">
            {activeBoosts.map(([stat, val]) => {
              const isPositive = val > 0;
              return (
                <span
                  key={stat}
                  className={`text-[8px] font-black px-1 rounded ${
                    isPositive
                      ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                      : 'bg-rose-950 text-rose-300 border border-rose-500/50'
                  }`}
                >
                  {isPositive ? `+${val}` : val} {STAT_LABELS[stat] || stat}
                </span>
              );
            })}
          </div>

          <div>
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
    </div>
  );
};
