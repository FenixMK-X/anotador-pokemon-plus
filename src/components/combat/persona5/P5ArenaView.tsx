import React, { useState } from 'react';
import './p5-combat.css';
import { P5Battlefield } from './P5Battlefield';
import { P5LifeBar } from './P5LifeBar';
import { P5RadialMenu } from './P5RadialMenu';
import { P5MoveTooltip } from './P5MoveTooltip';
import { MOVES } from '@/data/moves';
import { EN_MOVES } from '@/data/englishNames';

interface P5ArenaViewProps {
  actionLog: string;
  logRef: React.RefObject<HTMLDivElement>;
  battleRequest: any;
  battleState: { p1: any; p2: any };
  isWait: boolean;
  isBusy: boolean;
  selectedAction: string | null;
  forceSwitch: boolean;
  handleAction: (action: string) => void;
  getSpriteAnimClass: (side: string, isBack: boolean) => string;
}

export const P5ArenaView: React.FC<P5ArenaViewProps> = ({
  actionLog,
  logRef,
  battleRequest,
  battleState,
  isWait,
  isBusy,
  selectedAction,
  forceSwitch,
  handleAction,
  getSpriteAnimClass,
}) => {
  const [tooltipData, setTooltipData] = useState<{
    visible: boolean;
    title: string;
    type: string;
    power?: number | string;
    accuracy?: number | string;
    description?: string;
  }>({
    visible: false,
    title: '',
    type: '',
  });

  const myId = battleRequest?.side?.id || 'p1';
  const oppId = myId === 'p1' ? 'p2' : 'p1';

  const myState = battleState[myId as 'p1' | 'p2'];
  const oppState = battleState[oppId as 'p1' | 'p2'];

  const oppName = oppState?.name || 'Opponent';
  const myName = myState?.name || 'Player';

  const handleHoverMove = (moveName: string) => {
    const moveKey = moveName.toLowerCase().replace(/[^a-z0-9]/g, '');
    let matchedMove: any = null;
    for (const [id, en] of Object.entries(EN_MOVES)) {
      if (en.toLowerCase().replace(/[^a-z0-9]/g, '') === moveKey) {
        matchedMove = MOVES[Number(id)];
        break;
      }
    }

    setTooltipData({
      visible: true,
      title: moveName,
      type: matchedMove?.type || 'Normal',
      power: matchedMove?.power ?? '--',
      accuracy: matchedMove?.accuracy ?? '--',
      description: matchedMove?.description || 'Ataque Pokémon en combate.',
    });
  };

  const handleLeaveMove = () => {
    setTooltipData(prev => ({ ...prev, visible: false }));
  };

  return (
    <div className="p5-screen-container relative min-h-0 flex-1">
      {/* Waiting overlay */}
      {(isWait || isBusy) && !selectedAction && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm">
          <span className="text-2xl font-black italic tracking-widest animate-pulse text-amber-400 drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]">
            TAKE YOUR TIME...
          </span>
        </div>
      )}

      {/* 65% STAGE & BATTLEFIELD */}
      <div className="p5-split-left min-h-0">
        <P5Battlefield
          myState={myState}
          oppState={oppState}
          myId={myId}
          oppId={oppId}
          getSpriteAnimClass={getSpriteAnimClass}
        />

        {/* Rival HUD */}
        {oppState && (
          <P5LifeBar
            name={oppName}
            level={oppState.level || 50}
            hp={oppState.hp || '100/100'}
            status={oppState.status}
            isOpponent={true}
          />
        )}

        {/* Player HUD */}
        {myState && (
          <P5LifeBar
            name={myName}
            level={myState.level || 50}
            hp={myState.hp || '100/100'}
            status={myState.status}
            isOpponent={false}
          />
        )}

        {/* Move Tooltip */}
        <P5MoveTooltip
          title={tooltipData.title}
          type={tooltipData.type}
          power={tooltipData.power}
          accuracy={tooltipData.accuracy}
          description={tooltipData.description}
          visible={tooltipData.visible}
        />
      </div>

      {/* 35% RADIAL & ACTION PANEL */}
      <div className="p5-split-right min-h-0">
        <div className="p5-pattern-background" />

        {/* Phantom Banner */}
        <div className="p5-right-banner">
          <span className="p5-phantom-text">PHANTOM ARENA</span>
        </div>

        {/* Radial Action Menu */}
        <div className="flex-1 flex items-center justify-center relative min-h-0">
          <P5RadialMenu
            battleRequest={battleRequest}
            selectedAction={selectedAction}
            forceSwitch={forceSwitch}
            handleAction={handleAction}
            onHoverMove={handleHoverMove}
            onLeaveMove={handleLeaveMove}
          />
        </div>

        {/* Mini Log at Bottom of Right Panel */}
        <div
          ref={logRef}
          className="h-28 border-t-2 border-red-700/60 bg-black/80 p-2 overflow-y-auto font-mono text-xs text-gray-300 z-30 shadow-inner"
          style={{ overscrollBehavior: 'contain' }}
        >
          {actionLog.split('\n').slice(-15).map((l: string, i: number) => (
            <div key={i} className="leading-tight mb-1 truncate text-[11px]">
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
