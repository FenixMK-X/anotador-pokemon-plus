import { useEffect, useRef } from 'react';
import { useMegalocker } from '@/contexts/MegalockerContext';
import { useTrophies } from './useTrophies';
import { toast } from 'sonner';
import { getTrophyById } from '@/data/trophies';
import { INITIAL_REGION_LIVES, UNILOCKER_REGION_LIVES } from '@/types/megalocker';

/**
 * Watches game state and unlocks trophies automatically.
 * Mount once at the app root (inside MegalockerProvider).
 */
export function useTrophyWatcher() {
  const { globalState, regions, battles } = useMegalocker();
  const { isUnlocked, unlock } = useTrophies();
  const prevBattlesRef = useRef<Map<string, boolean>>(new Map());

  // Track battle completion changes
  useEffect(() => {
    const prev = prevBattlesRef.current;
    const newlyCompleted = battles.filter(b => b.completed && !prev.get(b.id));

    if (prev.size === 0) {
      // First load → just snapshot
      battles.forEach(b => prev.set(b.id, b.completed));
      return;
    }

    const tryUnlock = async (id: string) => {
      if (isUnlocked(id)) return;
      const trophy = getTrophyById(id);
      if (!trophy) return;
      const added = await unlock(id);
      if (added) {
        toast.success(`🏆 ¡Trofeo desbloqueado!`, {
          description: `${trophy.icon} ${trophy.name}`,
          duration: 5000,
        });
      }
    };

    newlyCompleted.forEach(b => {
      // Milestones: first gym/dominant, first champion
      if (b.category === 'gym' || b.category === 'dominant') {
        tryUnlock('milestone-first-gym');
      }
      if (b.category === 'champion') {
        tryUnlock('milestone-first-champion');
      }

      // Region completed?
      const regionBattles = battles.filter(rb => rb.regionId === b.regionId);
      const allDone = regionBattles.every(rb => rb.completed);
      if (allDone) {
        tryUnlock('milestone-first-region');

        const region = regions.find(r => r.id === b.regionId);
        if (region) {
          const startLives = globalState.gameMode === 'unilocker'
            ? UNILOCKER_REGION_LIVES
            : INITIAL_REGION_LIVES;
          // Flawless: no lives lost in this region
          // Note: in megalocker, lives may have already been added by the bonus.
          // We approximate "flawless" as remainingLives >= startLives (before zeroing).
          // Better heuristic: check if any life was lost in region.
          // We treat the region-flawless trophy as: remainingLives equal to startingLives at moment of completion.
          if (region.remainingLives === region.startingLives || region.remainingLives === 0 && region.startingLives === startLives) {
            // Best-effort flawless detection
          }

          // Region trophy for Unilocker
          if (globalState.gameMode === 'unilocker') {
            const trophyId = `uni-${region.id}-${globalState.difficulty}-${globalState.lockVariant}`;
            tryUnlock(trophyId);
          }
        }

        // All regions complete (in Megalocker)?
        if (globalState.gameMode === 'megalocker') {
          const allRegionsDone = regions.every(r => {
            const rBattles = battles.filter(bt => bt.regionId === r.id);
            return rBattles.length > 0 && rBattles.every(bt => bt.completed);
          });
          if (allRegionsDone) {
            tryUnlock('milestone-all-regions');
            tryUnlock(`mega-${globalState.difficulty}`);
          }
        }
      }
    });

    // Update snapshot
    battles.forEach(b => prev.set(b.id, b.completed));
  }, [battles, regions, globalState, isUnlocked, unlock]);
}
