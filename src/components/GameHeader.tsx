import { DIFFICULTY_CONFIGS } from '../data/words';
import { Difficulty, GameStats } from '../types/game';

interface GameHeaderProps {
  difficulty: Difficulty;
  timedMode: boolean;
  stats: GameStats;
  onChangeDifficulty: (diff: Difficulty) => void;
  onToggleTimedMode: () => void;
}

export function GameHeader({
  difficulty,
  timedMode,
  stats,
  onChangeDifficulty,
  onToggleTimedMode,
}: GameHeaderProps) {
  return (
    <header className="game-header">
      <div className="brand-block">
        <div className="brand-title-row">
          <h1 className="brand-title">Ahorcado</h1>
          <span className="brand-badge">ES</span>
        </div>
        <p className="brand-subtitle">Adivina la palabra antes de quedarte sin vidas</p>
      </div>

      <div className="stats-bar" aria-label="Estadísticas de juego">
        <div className="stat-pill">
          <span className="stat-label">Puntos</span>
          <span className="stat-value">{stats.score}</span>
        </div>
        <div className="stat-pill">
          <span className="stat-label">Racha</span>
          <span className="stat-value accent-amber">🔥 {stats.streak}</span>
        </div>
        <div className="stat-pill">
          <span className="stat-label">Récord</span>
          <span className="stat-value accent-emerald">{stats.bestStreak}</span>
        </div>
        <div className="stat-pill">
          <span className="stat-label">Victorias</span>
          <span className="stat-value">{stats.wins}</span>
        </div>
      </div>

      <div className="controls-bar">
        <div className="difficulty-group" role="radiogroup" aria-label="Nivel de dificultad">
          {(Object.keys(DIFFICULTY_CONFIGS) as Difficulty[]).map((diffKey) => {
            const cfg = DIFFICULTY_CONFIGS[diffKey];
            const isActive = difficulty === diffKey;
            return (
              <button
                key={diffKey}
                type="button"
                role="radio"
                aria-checked={isActive}
                className={`diff-btn ${isActive ? 'active' : ''}`}
                onClick={() => onChangeDifficulty(diffKey)}
              >
                {cfg.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={`timer-toggle ${timedMode ? 'active' : ''}`}
          onClick={onToggleTimedMode}
          aria-pressed={timedMode}
          title="Activar o desactivar modo contrarreloj"
        >
          <span>⏱️</span>
          <span>Contrarreloj</span>
          <span className="toggle-pill">{timedMode ? 'ON' : 'OFF'}</span>
        </button>
      </div>
    </header>
  );
}
