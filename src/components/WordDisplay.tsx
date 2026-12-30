import { GameStatus } from '../types/game';

interface WordDisplayProps {
  word: string;
  guessedLetters: Set<string>;
  status: GameStatus;
}

export function WordDisplay({ word, guessedLetters, status }: WordDisplayProps) {
  return (
    <div className="word-display" aria-label="Palabra a adivinar">
      {word.split('').map((char, index) => {
        const isGuessed = guessedLetters.has(char);
        const isMissedReveal = status === 'lost' && !isGuessed;
        const showChar = isGuessed || isMissedReveal;

        let slotClass = 'letter-slot';
        if (status === 'won') {
          slotClass += ' slot-won';
        } else if (isMissedReveal) {
          slotClass += ' slot-missed';
        } else if (isGuessed) {
          slotClass += ' slot-revealed';
        }

        return (
          <span key={`${index}-${char}`} className={slotClass}>
            <span className={`letter-char ${showChar ? 'visible' : ''}`}>
              {showChar ? char : ''}
            </span>
          </span>
        );
      })}
    </div>
  );
}
