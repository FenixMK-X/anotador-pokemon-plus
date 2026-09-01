import React from 'react';
import { CombatThemeId } from '../themeRegistry';
import { P5LifeBar } from '../../persona5/P5LifeBar';
import { SunMoonLifeBar } from './SunMoonLifeBar';
import { XYLifeBar } from './XYLifeBar';
import { BWLifeBar } from './BWLifeBar';
import { HGSSLifeBar } from './HGSSLifeBar';
import { TerastalLifeBar } from './TerastalLifeBar';
import { CyberpunkLifeBar } from './CyberpunkLifeBar';

export const TERA_ICONS: Record<string, { icon: string; bg: string; text: string }> = {
  Water: { icon: '💧', bg: 'bg-blue-600', text: 'Tera Agua' },
  Fire: { icon: '🔥', bg: 'bg-red-600', text: 'Tera Fuego' },
  Grass: { icon: '🌿', bg: 'bg-emerald-600', text: 'Tera Planta' },
  Electric: { icon: '⚡', bg: 'bg-yellow-500 text-black', text: 'Tera Eléctrico' },
  Ice: { icon: '❄️', bg: 'bg-cyan-400 text-black', text: 'Tera Hielo' },
  Fighting: { icon: '🥊', bg: 'bg-amber-700', text: 'Tera Lucha' },
  Poison: { icon: '☠️', bg: 'bg-purple-700', text: 'Tera Veneno' },
  Ground: { icon: '🏜️', bg: 'bg-amber-600', text: 'Tera Tierra' },
  Flying: { icon: '🦅', bg: 'bg-indigo-400', text: 'Tera Volador' },
  Psychic: { icon: '🔮', bg: 'bg-pink-600', text: 'Tera Psíquico' },
  Bug: { icon: '🐛', bg: 'bg-lime-600', text: 'Tera Bicho' },
  Rock: { icon: '🪨', bg: 'bg-amber-800', text: 'Tera Roca' },
  Ghost: { icon: '👻', bg: 'bg-purple-900', text: 'Tera Fantasma' },
  Dragon: { icon: '🐉', bg: 'bg-indigo-700', text: 'Tera Dragón' },
  Dark: { icon: '🌑', bg: 'bg-neutral-800', text: 'Tera Siniestro' },
  Steel: { icon: '⚙️', bg: 'bg-slate-500 text-black', text: 'Tera Acero' },
  Fairy: { icon: '✨', bg: 'bg-pink-400 text-black', text: 'Tera Hada' },
  Stellar: { icon: '🌟', bg: 'bg-gradient-to-r from-red-500 via-green-500 to-blue-500', text: 'Tera Estelar' },
};

interface UniversalLifeBarProps {
  theme?: CombatThemeId;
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
  teraType,
  isMega,
  isGmax,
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
        <div className="flex justify-between items-center font-bold mb-1 gap-1">
          <div className="flex items-center gap-1 truncate max-w-[150px]">
            <span className="truncate text-xs sm:text-sm">{name}</span>
            <span className="text-gray-400 text-[10px] sm:text-xs font-normal">Lv{level}</span>
            {isMega && <span className="text-[9px] px-1 py-0.2 bg-amber-500 text-black font-black rounded">MEGA</span>}
            {isGmax && <span className="text-[9px] px-1 py-0.2 bg-red-600 text-white font-black rounded animate-pulse">G-MAX</span>}
            {teraType && TERA_ICONS[teraType] && (
              <span className={`text-[9px] px-1.5 py-0.2 rounded font-black flex items-center gap-0.5 shadow ${TERA_ICONS[teraType].bg}`} title={`Teratipo ${teraType}`}>
                <span>{TERA_ICONS[teraType].icon}</span>
                <span className="hidden sm:inline">{TERA_ICONS[teraType].text}</span>
              </span>
            )}
          </div>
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
