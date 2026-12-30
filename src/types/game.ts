export type CategoryId =
  | 'todas'
  | 'frutas'
  | 'animales'
  | 'paises'
  | 'tecnologia'
  | 'ciencia'
  | 'deportes';

export type Difficulty = 'facil' | 'normal' | 'dificil';

export type GameStatus = 'playing' | 'won' | 'lost';

export interface WordEntry {
  word: string;
  hint: string;
  category: Exclude<CategoryId, 'todas'>;
}

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  icon: string;
}

export interface DifficultyConfig {
  id: Difficulty;
  label: string;
  maxErrors: number;
  timeLimitSeconds: number;
  pointsMultiplier: number;
  hintsAvailable: number;
}

export interface GameStats {
  score: number;
  bestScore: number;
  streak: number;
  bestStreak: number;
  wins: number;
  gamesPlayed: number;
}
