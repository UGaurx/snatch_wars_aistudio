export enum GameState {
  Start,
  Instructions,
  Playing,
  GameOver,
}

export interface GameItem {
  id: number;
  emoji: string;
  points: number;
  size: number; // size in rem (for font-size)
  initialAngle: number;
  type?: 'frenzy';
}

export interface ScoreAnimation {
  id: number;
  text: string;
  player: 1 | 2;
}

export interface MissAnimation {
  id: number;
  player: 1 | 2;
}

export interface SnatchFeedback {
  id: number;
  player: 1 | 2;
  result: 'hit' | 'miss';
}