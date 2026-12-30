import { WORDS } from '../data/words';
import { CategoryId, Difficulty, WordEntry } from '../types/game';

export function getRandomWord(
  category: CategoryId = 'todas',
  difficulty: Difficulty = 'normal',
  excludeWord?: string
): WordEntry {
  let pool = category === 'todas'
    ? WORDS
    : WORDS.filter((entry) => entry.category === category);

  // Filter by word length preference for difficulty if enough words exist
  const lengthFiltered = pool.filter((entry) => {
    if (difficulty === 'facil') return entry.word.length <= 7;
    if (difficulty === 'dificil') return entry.word.length >= 7;
    return true;
  });

  if (lengthFiltered.length >= 3) {
    pool = lengthFiltered;
  }

  if (excludeWord && pool.length > 1) {
    pool = pool.filter((entry) => entry.word !== excludeWord);
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}