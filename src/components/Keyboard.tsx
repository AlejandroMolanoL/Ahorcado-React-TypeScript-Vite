import { KEYBOARD_ROWS } from '../helpers/letters';

interface KeyboardProps {
  word: string;
  guessedLetters: Set<string>;
  disabled: boolean;
  onSelectLetter: (letter: string) => void;
}

export function Keyboard({ word, guessedLetters, disabled, onSelectLetter }: KeyboardProps) {
  return (
    <div className="keyboard" role="group" aria-label="Teclado de letras">
      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="keyboard-row">
          {row.map((letter) => {
            const isUsed = guessedLetters.has(letter);
            const isCorrect = isUsed && word.includes(letter);
            const isWrong = isUsed && !word.includes(letter);

            let keyClass = 'key-btn';
            if (isCorrect) keyClass += ' key-correct';
            else if (isWrong) keyClass += ' key-wrong';

            return (
              <button
                key={letter}
                type="button"
                className={keyClass}
                disabled={disabled || isUsed}
                onClick={() => onSelectLetter(letter)}
                aria-label={`Letra ${letter}${isCorrect ? ', correcta' : isWrong ? ', incorrecta' : ''}`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
