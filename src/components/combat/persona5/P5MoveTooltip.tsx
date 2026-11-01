import React from 'react';

interface P5MoveTooltipProps {
  title: string;
  type: string;
  power?: number | string;
  accuracy?: number | string;
  description?: string;
  visible: boolean;
}

export const P5MoveTooltip: React.FC<P5MoveTooltipProps> = ({
  title,
  type,
  power = '--',
  accuracy = '--',
  description = 'Movimiento de combate Pokémon.',
  visible,
}) => {
  if (!visible || !title) return null;

  return (
    <div className="p5-move-tooltip">
      <div className="p5-tt-watermark">TAKE YOUR TIME</div>
      <div className="p5-tt-header">
        <span className="p5-tt-title">{title}</span>
        <span className="p5-tt-type">{type.toUpperCase()}</span>
      </div>
      <div className="p5-tt-body">
        <div className="flex gap-3 mb-1 font-bold">
          <span>PODER: <span className="p5-tt-highlight">{power || '--'}</span></span>
          <span>PRECISIÓN: <span className="p5-tt-highlight">{accuracy ? `${accuracy}%` : '--'}</span></span>
        </div>
        <div className="text-white/80 leading-tight">{description}</div>
      </div>
    </div>
  );
};
