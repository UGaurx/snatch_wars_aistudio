import type { GameItem } from './types';

export const GAME_DURATION_S = 40;
export const ITEM_REPLACE_DELAY_MS = 500;
export const ROTATION_SPEED_DEG_S = 70; // degrees per second

export const ITEMS: Omit<GameItem, 'id' | 'initialAngle'>[] = [
  { emoji: '🍕', points: 1, size: 4 },
  { emoji: '🍔', points: 1, size: 4 },
  { emoji: '🍟', points: 1, size: 4 },
  { emoji: '💎', points: 3, size: 3.5 },
  { emoji: '⭐', points: 5, size: 4 },
  { emoji: '🍬', points: 1, size: 3 },
  { emoji: '🍩', points: 2, size: 4 },
  { emoji: '💣', points: -1, size: 4 },
  { emoji: '🌶️', points: 0, size: 4, type: 'frenzy' },
];