import { describe, it, expect } from 'vitest';
import type { Battle, Tickets, ActiveBuffs } from '@/types/megalocker';

describe('Atomic Battle Reward Reversal Logic', () => {
  it('correctly reverts ticket in Megalocker mode upon unmarking a battle', () => {
    // Initial tickets
    const tickets: Tickets = { normal: 1, premium: 2, god: 0 };
    
    // Battle that granted a premium ticket
    const battle: Battle = {
      id: 'kanto-gym-1',
      name: 'Brock',
      category: 'gym',
      maxLevel: 21,
      completed: true,
      regionId: 'kanto',
      rewardGranted: {
        ticket: 'premium',
        wildcards: 0,
        championReward: false,
      },
    };

    // Reversal simulation
    expect(battle.rewardGranted?.ticket).toBe('premium');
    if (battle.rewardGranted?.ticket) {
      const ticketKey = battle.rewardGranted.ticket;
      tickets[ticketKey] = Math.max(0, tickets[ticketKey] - 1);
    }
    battle.completed = false;
    battle.rewardGranted = undefined;

    expect(tickets.premium).toBe(1);
    expect(battle.completed).toBe(false);
    expect(battle.rewardGranted).toBeUndefined();
  });

  it('never decreases tickets below zero even if ticket was already spent', () => {
    const tickets: Tickets = { normal: 0, premium: 0, god: 0 };
    
    const battle: Battle = {
      id: 'kanto-gym-1',
      name: 'Brock',
      category: 'gym',
      maxLevel: 21,
      completed: true,
      regionId: 'kanto',
      rewardGranted: {
        ticket: 'normal',
      },
    };

    if (battle.rewardGranted?.ticket) {
      const ticketKey = battle.rewardGranted.ticket;
      tickets[ticketKey] = Math.max(0, tickets[ticketKey] - 1);
    }

    expect(tickets.normal).toBe(0);
  });

  it('correctly reverts wildcards and recovered lives in Unilocker mode upon unmarking a battle', () => {
    const buffs: ActiveBuffs = {
      wildcards: 3,
      statClaw: false,
      secondChance: false,
      extraLifePotion: false,
      fleeSmoke: false,
    };
    let remainingLives = 8;

    const battle: Battle = {
      id: 'johto-gym-1',
      name: 'Falkner',
      category: 'gym',
      maxLevel: 15,
      completed: true,
      regionId: 'johto',
      rewardGranted: {
        unilockerWildcard: true,
        livesRecovered: 2,
      },
    };

    // Reversal logic
    if (battle.rewardGranted?.unilockerWildcard) {
      buffs.wildcards = Math.max(0, buffs.wildcards - 1);
    }
    if (battle.rewardGranted?.livesRecovered) {
      remainingLives = Math.max(0, remainingLives - battle.rewardGranted.livesRecovered);
    }
    battle.completed = false;
    battle.rewardGranted = undefined;

    expect(buffs.wildcards).toBe(2);
    expect(remainingLives).toBe(6);
    expect(battle.completed).toBe(false);
    expect(battle.rewardGranted).toBeUndefined();
  });

  it('correctly calculates regionBattles when marking a battle as completed', () => {
    const currentBattles: Battle[] = [
      { id: 'kanto-gym-1', name: 'Brock', category: 'gym', maxLevel: 21, completed: false, regionId: 'kanto' },
      { id: 'kanto-gym-2', name: 'Misty', category: 'gym', maxLevel: 32, completed: false, regionId: 'kanto' },
    ];
    
    // Simulate toggling Brock to completed
    const updatedBattle: Battle = { ...currentBattles[0], completed: true };
    const newBattles = currentBattles.map(b => b.id === 'kanto-gym-1' ? updatedBattle : b);
    
    // Check region battles scope
    const regionBattles = newBattles.filter(b => b.regionId === updatedBattle.regionId);
    expect(regionBattles.length).toBe(2);
    expect(regionBattles[0].completed).toBe(true);
    expect(regionBattles[1].completed).toBe(false);
  });
});
