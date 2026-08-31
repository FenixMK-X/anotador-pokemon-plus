import React from 'react';
import { CombatThemeId } from '../themeRegistry';
import { P5LifeBar } from '../../persona5/P5LifeBar';
import { SunMoonLifeBar } from './SunMoonLifeBar';
import { XYLifeBar } from './XYLifeBar';
import { BWLifeBar } from './BWLifeBar';
import { HGSSLifeBar } from './HGSSLifeBar';
import { TerastalLifeBar } from './TerastalLifeBar';
import { CyberpunkLifeBar } from './CyberpunkLifeBar';

interface UniversalLifeBarProps {
  theme?: CombatThemeId;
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
  if (p > 50) return 'bg-green-500';
  if (p > 20) return 'bg-yellow-400';
  return 'bg-red-500';
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'brn': return 'bg-red-500 text-white';
    case 'par': return 'bg-yellow-400 text-black';
    case 'slp': return 'bg-gray-400 text-white';
    case 'frz': return 'bg-blue-300 text-black';
    case 'psn':
    case 'tox': return 'bg-purple-500 text-white';
    case 'fnt': return 'bg-red-900 text-white';
    default: return 'bg-gray-700 text-white';
  }
};

export const UniversalLifeBar: React.FC<UniversalLifeBarProps> = ({
  theme = 'classic',
  name,
  level,
  hp,
  status,
  isOpponent = false,
}) => {
  if (theme === 'persona5') {
    return (
      <P5LifeBar
        name={name}
        level={level}
        hp={hp}
        status={status}
        isOpponent={isOpponent}
      />
    );
  }

  if (theme === 'sunmoon') {
    return (
      <SunMoonLifeBar
        name={name}
        level={level}
        hp={hp}
        status={status}
        isOpponent={isOpponent}
      />
    );
  }

  if (theme === 'xy') {
    return (
      <XYLifeBar
        name={name}
        level={level}
        hp={hp}
        status={status}
        isOpponent={isOpponent}
      />
    );
  }

  if (theme === 'blackwhite') {
    return (
      <BWLifeBar
        name={name}
        level={level}
        hp={hp}
        status={status}
        isOpponent={isOpponent}
      />
    );
  }

  if (theme === 'heartgold') {
    return (
      <HGSSLifeBar
        name={name}
        level={level}
        hp={hp}
        status={status}
        isOpponent={isOpponent}
      />
    );
  }

  if (theme === 'terastal') {
    return (
      <TerastalLifeBar
        name={name}
        level={level}
        hp={hp}
        status={status}
        isOpponent={isOpponent}
      />
    );
  }

  if (theme === 'cyberpunk') {
    return (
      <CyberpunkLifeBar
        name={name}
        level={level}
        hp={hp}
        status={status}
        isOpponent={isOpponent}
      />
    );
  }

  // Classic Showdown standard LifeBar
  return (
    <div
      className={`absolute z-20 pointer-events-none select-none ${
        isOpponent
          ? 'top-[8%] right-[6%] sm:top-[10%] sm:right-[10%]'
          : 'bottom-[14%] right-[45%] sm:bottom-[20%] sm:right-[55%]'
      }`}
    >
      <div className="bg-black/75 text-white p-2 sm:p-2.5 rounded-lg shadow-lg border border-gray-700 min-w-[170px] sm:min-w-[200px] backdrop-blur-sm">
        <div className="flex justify-between items-center font-bold mb-1">
          <span className="truncate max-w-[120px] sm:max-w-[140px] text-xs sm:text-sm">
            {name} <span className="text-gray-400 text-[10px] sm:text-xs font-normal">Lv{level}</span>
          </span>
          {status && (
            <span
              className={`text-[9px] sm:text-[10px] uppercase px-1.5 py-0.5 rounded font-black shadow-sm tracking-wider ${getStatusColor(
                status
              )}`}
            >
              {status}
            </span>
          )}
        </div>
        <div className="w-full h-2 sm:h-2.5 bg-gray-800 rounded-full overflow-hidden border border-black mb-1">
          <div
            className={`h-full transition-all duration-300 ${getHpColor(hp)}`}
            style={{ width: `${getHpPercent(hp)}%` }}
          />
        </div>
        <div className="text-right text-[10px] sm:text-xs font-mono">
          {hp.includes('fnt') ? '0' : hp.split('/')[0] || '100'} / {hp.split('/')[1] || '100'}
        </div>
      </div>
    </div>
  );
};
