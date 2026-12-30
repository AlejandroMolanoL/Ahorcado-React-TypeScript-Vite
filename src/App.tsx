import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import { GameHeader } from './components/GameHeader';
import { HangmanCanvas } from './components/HangmanCanvas';
import { Keyboard } from './components/Keyboard';
import { WordDisplay } from './components/WordDisplay';
import { CATEGORIES, DIFFICULTY_CONFIGS } from './data/words';
import { getRandomWord } from './helpers/getRandomWord';
import { letters } from './helpers/letters';
import { loadStats, saveStats } from './helpers/storage';
import { CategoryId, Difficulty, GameStats, GameStatus, WordEntry } from './types/game';

const VALID_LETTERS = new Set(letters);

function App() {
  const [category, setCategory] = useState<CategoryId>('todas');
  const [difficulty, setDifficulty] = useState<Difficulty>('normal');
  const [timedMode, setTimedMode] = useState<boolean>(false);

  const [currentEntry, setCurrentEntry] = useState<WordEntry>(() =>
    getRandomWord('todas', 'normal')
  );
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(() => new Set());
  const [showTextHint, setShowTextHint] = useState<boolean>(false);
  const [letterHintsUsed, setLetterHintsUsed] = useState<number>(0);

  const diffConfig = DIFFICULTY_CONFIGS[difficulty];

  const [timeLeft, setTimeLeft] = useState<number>(diffConfig.timeLimitSeconds);
  const [timedOut, setTimedOut] = useState<boolean>(false);

  const [stats, setStats] = useState<GameStats>(() => loadStats());
  const [lastRoundPoints, setLastRoundPoints] = useState<number>(0);
  const roundRecordedRef = useRef<boolean>(false);

  const word = currentEntry.word;

  const errors = useMemo(() => {
    let count = 0;
    guessedLetters.forEach((letter) => {
      if (!word.includes(letter)) count += 1;
    });
    return count;
  }, [guessedLetters, word]);

  const isWon = useMemo(() => {
    return word.split('').every((char) => guessedLetters.has(char));
  }, [guessedLetters, word]);

  const isLost = errors >= diffConfig.maxErrors || timedOut;

  const status: GameStatus = isWon ? 'won' : isLost ? 'lost' : 'playing';

  const startNewGame = useCallback(
    (nextCategory: CategoryId = category, nextDifficulty: Difficulty = difficulty) => {
      const nextWord = getRandomWord(nextCategory, nextDifficulty, currentEntry.word);
      const nextConfig = DIFFICULTY_CONFIGS[nextDifficulty];
      setCurrentEntry(nextWord);
      setGuessedLetters(new Set());
      setShowTextHint(false);
      setLetterHintsUsed(0);
      setTimeLeft(nextConfig.timeLimitSeconds);
      setTimedOut(false);
      setLastRoundPoints(0);
      roundRecordedRef.current = false;
    },
    [category, difficulty, currentEntry.word]
  );

  // Countdown timer when timedMode is active
  useEffect(() => {
    if (!timedMode || status !== 'playing') return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setTimedOut(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timedMode, status]);

  // Persist stats once per finished round
  useEffect(() => {
    if (status === 'playing' || roundRecordedRef.current) return;
    roundRecordedRef.current = true;

    setStats((prev) => {
      let next: GameStats;
      if (status === 'won') {
        const remainingLives = Math.max(0, diffConfig.maxErrors - errors);
        const rawPoints =
          100 +
          remainingLives * 15 +
          (timedMode ? timeLeft * 2 : 0) -
          letterHintsUsed * 20 -
          (showTextHint ? 15 : 0);
        const earned = Math.max(25, Math.round(rawPoints * diffConfig.pointsMultiplier));
        setLastRoundPoints(earned);

        const nextScore = prev.score + earned;
        const nextStreak = prev.streak + 1;
        next = {
          score: nextScore,
          bestScore: Math.max(prev.bestScore, nextScore),
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
          wins: prev.wins + 1,
          gamesPlayed: prev.gamesPlayed + 1,
        };
      } else {
        setLastRoundPoints(0);
        next = {
          ...prev,
          streak: 0,
          gamesPlayed: prev.gamesPlayed + 1,
        };
      }
      saveStats(next);
      return next;
    });
  }, [status, diffConfig, errors, timedMode, timeLeft, letterHintsUsed, showTextHint]);

  const checkLetter = useCallback(
    (letter: string) => {
      if (status !== 'playing') return;
      const upper = letter.toUpperCase();
      if (!VALID_LETTERS.has(upper)) return;

      setGuessedLetters((prev) => {
        if (prev.has(upper)) return prev;
        const next = new Set(prev);
        next.add(upper);
        return next;
      });
    },
    [status]
  );

  // Physical keyboard support (A-Z, Ñ, Enter for new game)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      if (event.key === 'Enter' && status !== 'playing') {
        event.preventDefault();
        startNewGame();
        return;
      }

      const key = event.key.toUpperCase();
      if (VALID_LETTERS.has(key) && status === 'playing') {
        event.preventDefault();
        checkLetter(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [checkLetter, startNewGame, status]);

  const handleRevealLetterHint = () => {
    if (status !== 'playing') return;
    if (letterHintsUsed >= diffConfig.hintsAvailable) return;

    const unguessedChars = Array.from(
      new Set(word.split('').filter((ch) => !guessedLetters.has(ch)))
    );
    if (unguessedChars.length === 0) return;

    const randomChar = unguessedChars[Math.floor(Math.random() * unguessedChars.length)];
    setLetterHintsUsed((prev) => prev + 1);
    checkLetter(randomChar);
  };

  const handleCategoryChange = (nextCategory: CategoryId) => {
    setCategory(nextCategory);
    startNewGame(nextCategory, difficulty);
  };

  const handleDifficultyChange = (nextDifficulty: Difficulty) => {
    setDifficulty(nextDifficulty);
    startNewGame(category, nextDifficulty);
  };

  const handleToggleTimedMode = () => {
    const nextTimed = !timedMode;
    setTimedMode(nextTimed);
    setTimeLeft(diffConfig.timeLimitSeconds);
    setTimedOut(false);
  };

  const currentCategoryMeta = CATEGORIES.find((c) => c.id === currentEntry.category);
  const hintsRemaining = Math.max(0, diffConfig.hintsAvailable - letterHintsUsed);
  const timerUrgent = timedMode && timeLeft <= 10 && status === 'playing';

  return (
    <div className="app-shell">
      <div className="app-container">
        <GameHeader
          difficulty={difficulty}
          timedMode={timedMode}
          stats={stats}
          onChangeDifficulty={handleDifficultyChange}
          onToggleTimedMode={handleToggleTimedMode}
        />

        {/* Category selector */}
        <nav className="category-bar" aria-label="Categorías de palabras">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-pill ${category === cat.id ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat.id)}
            >
              <span aria-hidden="true">{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </nav>

        {/* Main game stage */}
        <main className="game-stage">
          <section className="stage-left">
            <HangmanCanvas
              errors={errors}
              maxErrors={diffConfig.maxErrors}
              status={status}
            />
          </section>

          <section className="stage-right">
            <div className="round-meta">
              <span className="round-category-tag">
                {currentCategoryMeta?.icon} {currentCategoryMeta?.label}
              </span>

              {timedMode && (
                <span className={`timer-badge ${timerUrgent ? 'urgent' : ''}`}>
                  ⏱️ {timeLeft}s
                </span>
              )}
            </div>

            <WordDisplay
              word={word}
              guessedLetters={guessedLetters}
              status={status}
            />

            {/* Hints panel */}
            <div className="hints-panel">
              {showTextHint ? (
                <div className="hint-banner">
                  <span className="hint-icon">💡</span>
                  <p>{currentEntry.hint}</p>
                </div>
              ) : (
                <div className="hint-actions">
                  <button
                    type="button"
                    className="hint-btn"
                    disabled={status !== 'playing'}
                    onClick={() => setShowTextHint(true)}
                  >
                    💡 Ver pista
                  </button>
                  <button
                    type="button"
                    className="hint-btn"
                    disabled={status !== 'playing' || hintsRemaining === 0}
                    onClick={handleRevealLetterHint}
                  >
                    ✨ Revelar letra ({hintsRemaining})
                  </button>
                </div>
              )}

              {showTextHint && status === 'playing' && (
                <div className="hint-actions compact">
                  <button
                    type="button"
                    className="hint-btn"
                    disabled={hintsRemaining === 0}
                    onClick={handleRevealLetterHint}
                  >
                    ✨ Revelar letra ({hintsRemaining})
                  </button>
                </div>
              )}
            </div>

            {/* Result banner */}
            {status !== 'playing' && (
              <div className={`result-banner ${status === 'won' ? 'result-won' : 'result-lost'}`} role="status">
                <div className="result-text">
                  {status === 'won' ? (
                    <>
                      <strong>¡Excelente! Adivinaste la palabra</strong>
                      <span>+{lastRoundPoints} puntos • Presiona Enter para continuar</span>
                    </>
                  ) : (
                    <>
                      <strong>
                        {timedOut ? '¡Se acabó el tiempo!' : '¡Te quedaste sin vidas!'}
                      </strong>
                      <span>La palabra era <b>{word}</b> • Presiona Enter para reintentar</span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  className="play-again-btn"
                  onClick={() => startNewGame()}
                >
                  Nueva partida
                </button>
              </div>
            )}

            <Keyboard
              word={word}
              guessedLetters={guessedLetters}
              disabled={status !== 'playing'}
              onSelectLetter={checkLetter}
            />

            <div className="stage-footer">
              <span className="keyboard-tip">
                ⌨️ Puedes usar tu teclado físico (A–Z, Ñ)
              </span>
              {status === 'playing' && (
                <button
                  type="button"
                  className="skip-btn"
                  onClick={() => startNewGame()}
                >
                  ↻ Cambiar palabra
                </button>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
