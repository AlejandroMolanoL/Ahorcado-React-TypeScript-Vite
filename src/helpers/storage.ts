import { GameStats } from '../types/game';

const STORAGE_KEY = 'ahorcado_stats_v1';

export const DEFAULT_STATS: GameStats = {
  score: 0,
  bestScore: 0,
  streak: 0,
  bestStreak: 0,
  wins: 0,
  gamesPlayed: 0,
};

export function loadStats(): GameStats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATS;
    const parsed = JSON.parse(raw) as Partial<GameStats>;
    return {
      score: typeof parsed.score === 'number' ? parsed.score : 0,
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      wins: typeof parsed.wins === 'number' ? parsed.wins : 0,
      gamesPlayed: typeof parsed.gamesPlayed === 'number' ? parsed.gamesPlayed : 0,
    };
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveStats(stats: GameStats): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota or private mode errors
  }
}
