import { GameStatus } from '../types/game';

interface HangmanCanvasProps {
  errors: number;
  maxErrors: number;
  status: GameStatus;
}

export function HangmanCanvas({ errors, maxErrors, status }: HangmanCanvasProps) {
  // Map current errors (0..maxErrors) smoothly onto 9 visual drawing stages
  const stage =
    errors === 0
      ? 0
      : errors >= maxErrors
        ? 9
        : Math.min(9, Math.max(1, Math.round((errors / maxErrors) * 9)));

  const remaining = Math.max(0, maxErrors - errors);
  const ratio = remaining / maxErrors;
  const healthClass =
    ratio > 0.5 ? 'health-good' : ratio > 0.25 ? 'health-warn' : 'health-danger';

  return (
    <div className={`hangman-card ${status === 'lost' ? 'is-lost' : ''} ${status === 'won' ? 'is-won' : ''}`}>
      <div className="hangman-svg-wrap" aria-label={`Dibujo del ahorcado: ${errors} de ${maxErrors} errores`}>
        <svg viewBox="0 0 240 240" className="hangman-svg" role="img">
          {/* Subtle guide silhouette visible from 0 errors */}
          <g className="gallows-ghost" aria-hidden="true">
            <line x1="28" y1="216" x2="132" y2="216" />
            <line x1="64" y1="216" x2="64" y2="28" />
            <line x1="64" y1="28" x2="164" y2="28" />
            <line x1="64" y1="62" x2="98" y2="28" />
            <line x1="164" y1="28" x2="164" y2="56" />
          </g>

          {/* Base */}
          <line
            x1="28"
            y1="216"
            x2="132"
            y2="216"
            className={`draw-part gallows ${stage >= 1 ? 'visible' : ''}`}
          />
          {/* Vertical pole */}
          <line
            x1="64"
            y1="216"
            x2="64"
            y2="28"
            className={`draw-part gallows ${stage >= 2 ? 'visible' : ''}`}
          />
          {/* Top beam */}
          <line
            x1="64"
            y1="28"
            x2="164"
            y2="28"
            className={`draw-part gallows ${stage >= 3 ? 'visible' : ''}`}
          />
          {/* Corner brace */}
          <line
            x1="64"
            y1="62"
            x2="98"
            y2="28"
            className={`draw-part gallows ${stage >= 3 ? 'visible' : ''}`}
          />
          {/* Rope */}
          <line
            x1="164"
            y1="28"
            x2="164"
            y2="56"
            className={`draw-part rope ${stage >= 4 ? 'visible' : ''}`}
          />

          {/* Head */}
          <circle
            cx="164"
            cy="76"
            r="20"
            className={`draw-part figure ${stage >= 5 ? 'visible' : ''}`}
          />

          {/* Face expressions */}
          {status === 'lost' && stage >= 5 && (
            <g className="face-lost">
              <line x1="155" y1="70" x2="160" y2="75" />
              <line x1="160" y1="70" x2="155" y2="75" />
              <line x1="168" y1="70" x2="173" y2="75" />
              <line x1="173" y1="70" x2="168" y2="75" />
              <path d="M 156 86 Q 164 80 172 86" fill="none" />
            </g>
          )}
          {status === 'won' && stage >= 5 && (
            <g className="face-won">
              <circle cx="157" cy="73" r="2" />
              <circle cx="171" cy="73" r="2" />
              <path d="M 156 82 Q 164 89 172 82" fill="none" />
            </g>
          )}

          {/* Body */}
          <line
            x1="164"
            y1="96"
            x2="164"
            y2="150"
            className={`draw-part figure ${stage >= 6 ? 'visible' : ''}`}
          />

          {/* Left arm */}
          <line
            x1="164"
            y1="110"
            x2="138"
            y2="134"
            className={`draw-part figure ${stage >= 7 ? 'visible' : ''}`}
          />

          {/* Right arm */}
          <line
            x1="164"
            y1="110"
            x2="190"
            y2="134"
            className={`draw-part figure ${stage >= 8 ? 'visible' : ''}`}
          />

          {/* Legs */}
          <line
            x1="164"
            y1="150"
            x2="142"
            y2="186"
            className={`draw-part figure ${stage >= 9 ? 'visible' : ''}`}
          />
          <line
            x1="164"
            y1="150"
            x2="186"
            y2="186"
            className={`draw-part figure ${stage >= 9 ? 'visible' : ''}`}
          />
        </svg>
      </div>

      <div className="attempts-meter">
        <div className="attempts-header">
          <span className="attempts-label">Vidas restantes</span>
          <span className={`attempts-count ${healthClass}`}>
            {remaining} / {maxErrors}
          </span>
        </div>
        <div className="attempts-bar-track" role="progressbar" aria-valuenow={remaining} aria-valuemin={0} aria-valuemax={maxErrors}>
          <div
            className={`attempts-bar-fill ${healthClass}`}
            style={{ width: `${(remaining / maxErrors) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
