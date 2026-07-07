export type CardTheme = 'animals' | 'space' | 'food';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Card {
  id: string;
  emoji: string;
  pairId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface DifficultyConfig {
  label: string;
  pairs: number;
  cols: number;
  description: string;
  color: string;
}

export interface GameStats {
  moves: number;
  time: number;
  difficulty: Difficulty;
  theme: CardTheme;
}

export interface BestScore {
  moves: number;
  time: number;
}

export type GameState = 'menu' | 'playing' | 'won';
