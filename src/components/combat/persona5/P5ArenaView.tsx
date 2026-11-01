import React, { useState, useRef } from 'react';
import './p5-combat.css';
import { P5Battlefield } from './P5Battlefield';
import { P5LifeBar } from './P5LifeBar';
import { P5RadialMenu, CombatMechanicType } from './P5RadialMenu';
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
  armedMechanic?: CombatMechanicType | null;
  usedMechanics?: Record<CombatMechanicType, boolean>;
  activeMonHasMechanic?: boolean;
  onToggleArmedMechanic?: (mechanic: CombatMechanicType) => void;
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
  armedMechanic = null,
  usedMechanics = { mega: false, terastallize: false, zmove: false, dynamax: false },
  activeMonHasMechanic = false,
  onToggleArmedMechanic,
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

  const [activeMechanicBanner, setActiveMechanicBanner] = useState<string | null>(null);
  const bannerTimeoutRef = useRef<any>(null);

  const handleActivateMechanicBanner = (mechanicName: string) => {
    setActiveMechanicBanner(mechanicName);
    if (bannerTimeoutRef.current) clearTimeout(bannerTimeoutRef.current);
    bannerTimeoutRef.current = setTimeout(() => {
      setActiveMechanicBanner(null);
    }, 2800);
  };

  const handleToggleMechanic = (mechanic: CombatMechanicType) => {
    if (onToggleArmedMechanic) onToggleArmedMechanic(mechanic);
    const labelMap: Record<CombatMechanicType, string> = {
      mega: 'MEGA EVOLUCIÓN',
      terastallize: 'TERACRISTALIZACIÓN',
      zmove: 'MOVIMIENTO Z',
      dynamax: 'DYNAMAX',
    };
    handleActivateMechanicBanner(`${labelMap[mechanic]} ARMADA`);
  };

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
    <div className="p5-screen-container relative min-h-0 flex-1 overflow-hidden">
      {/* Banner de Notificación de Mecánica Activa */}
      <div className={`p5-mechanic-banner ${activeMechanicBanner ? 'active' : ''}`}>
        <div className="p5-banner-cutout">
          <span className="p5-banner-icon">★</span>
          <span className="p5-banner-text">{activeMechanicBanner}!</span>
        </div>
      </div>

      {/* Waiting overlay */}
      {(isWait || isBusy) && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-40 px-4 py-1.5 bg-black/85 border-2 border-amber-400 rounded-full shadow-[0_0_15px_rgba(251,191,36,0.6)] flex items-center gap-2 pointer-events-none backdrop-blur-md">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs sm:text-sm font-black italic tracking-wider text-amber-300 drop-shadow">
            {isBusy ? 'RESOLVIENDO TURNO...' : 'ESPERANDO AL RIVAL...'}
          </span>
        </div>
      )}

      {/* 70% ESCENARIO & CAMPO DE BATALLA 3D */}
      <div className="p5-split-left min-h-0">
        <P5Battlefield
          myState={myState}
          oppState={oppState}
          myId={myId}
          oppId={oppId}
          getSpriteAnimClass={getSpriteAnimClass}
        />

        {/* HUD Rival */}
        {oppState && (
          <P5LifeBar
            name={oppName}
            level={oppState.level || 50}
            hp={oppState.hp || '100/100'}
            status={oppState.status}
            isOpponent={true}
          />
        )}

        {/* HUD Jugador */}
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

      {/* 30% ZONA DERECHA & PHANTOM PANEL */}
      <div className="p5-split-right min-h-0">
        <div className="p5-pattern-background" />

        {/* Phantom Banner */}
        <div className="p5-right-banner">
          <span className="p5-phantom-text">PHANTOM THIEVES</span>
        </div>

        {/* Mini Log at Bottom of Right Panel */}
        <div className="mt-auto z-30 p-2">
          <div className="text-[10px] uppercase font-bold text-red-500 tracking-wider mb-1 flex justify-between items-center">
            <span>Registro de Batalla</span>
            {armedMechanic && (
              <span className="text-amber-400 font-black animate-pulse">
                ★ {armedMechanic.toUpperCase()}
              </span>
            )}
          </div>
          <div
            ref={logRef}
            className="h-28 sm:h-32 border-2 border-red-700/60 bg-black/85 p-2 overflow-y-auto font-mono text-xs text-gray-300 shadow-inner rounded"
            style={{ overscrollBehavior: 'contain' }}
          >
            {actionLog.split('\n').slice(-20).map((l: string, i: number) => (
              <div key={i} className="leading-tight mb-1 truncate text-[11px]">
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* MENÚ RADIAL EN LA COSTURA 70/30 (ABSOLUTE 1:1 POSITIONING) */}
      <div className="p5-battle-ui-wrapper">
        <P5RadialMenu
          battleRequest={battleRequest}
          selectedAction={selectedAction}
          forceSwitch={forceSwitch}
          handleAction={handleAction}
          onHoverMove={handleHoverMove}
          onLeaveMove={handleLeaveMove}
          armedMechanic={armedMechanic}
          usedMechanics={usedMechanics}
          activeMonHasMechanic={activeMonHasMechanic}
          onToggleArmedMechanic={handleToggleMechanic}
        />
      </div>
    </div>
  );
};
