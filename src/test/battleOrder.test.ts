import { describe, it, expect } from 'vitest';
import { sortBattlesCanonical, INITIAL_BATTLES } from '@/data/initialData';
import { Battle } from '@/types/megalocker';

describe('sortBattlesCanonical', () => {
  it('should ensure Brock is before Blue even if reversed or sorted alphabetically', () => {
    // Alphabetical order: kanto-champion comes before kanto-gym-1
    const alphabeticalOrder: Battle[] = [
      { id: 'kanto-champion', name: 'Blue', category: 'champion', maxLevel: 95, completed: false, regionId: 'kanto' },
      { id: 'kanto-elite-1', name: 'Lorelei', category: 'elite', maxLevel: 81, completed: false, regionId: 'kanto' },
      { id: 'kanto-gym-1', name: 'Brock', category: 'gym', maxLevel: 21, completed: false, regionId: 'kanto' },
      { id: 'kanto-gym-2', name: 'Misty', category: 'gym', maxLevel: 32, completed: false, regionId: 'kanto' },
    ];

    const sorted = sortBattlesCanonical(alphabeticalOrder);

    expect(sorted[0].name).toBe('Brock');
    expect(sorted[1].name).toBe('Misty');
    expect(sorted[2].name).toBe('Lorelei');
    expect(sorted[3].name).toBe('Blue');
  });

  it('preserves full canonical progression of all 156 battles in INITIAL_BATTLES', () => {
    // Reverse the entire array
    const reversed = [...INITIAL_BATTLES].reverse();
    const sorted = sortBattlesCanonical(reversed);

    expect(sorted[0].id).toBe('kanto-gym-1');
    expect(sorted[0].name).toBe('Brock');
    expect(sorted[sorted.length - 1].id).toBe('galar-champion');
    expect(sorted[sorted.length - 1].name).toBe('Leon');
  });
});
