'use client';

import { Difficulty, CardTheme, BestScore } from '@/types/game';
import { DIFFICULTY_CONFIG, THEME_LABELS } from '@/lib/cardData';
import { AppTheme } from '@/app/page';

interface DifficultySelectorProps {
  difficulty: Difficulty;
  theme: CardTheme;
  bestScore: BestScore | null;
  appTheme: AppTheme;
  onDifficultyChange: (d: Difficulty) => void;
  onThemeChange: (t: CardTheme) => void;
  onStart: () => void;
  onToggleAppTheme: () => void;
}

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

function SunIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  );
}

export default function DifficultySelector({
  difficulty, theme, bestScore, appTheme,
  onDifficultyChange, onThemeChange, onStart, onToggleAppTheme
}: DifficultySelectorProps) {
  const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];
  const themes: CardTheme[] = ['animals', 'space', 'food'];

  return (
    <div className="menu-screen">
      <div className="menu-header">
        {/* Theme toggle in top-right corner */}
        <button
          onClick={onToggleAppTheme}
          className="btn-icon theme-toggle-btn menu-theme-toggle"
          title={appTheme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
        >
          {appTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>

        <div className="menu-logo">🃏</div>
        <h1 className="menu-title">Memory Cards</h1>
        <p className="menu-subtitle">Test your memory. Beat your best score.</p>
      </div>

      {/* Difficulty */}
      <div className="section">
        <h2 className="section-title">Difficulty</h2>
        <div className="difficulty-grid">
          {difficulties.map(d => {
            const cfg = DIFFICULTY_CONFIG[d];
            const active = d === difficulty;
            return (
              <button
                key={d}
                onClick={() => onDifficultyChange(d)}
                className={`difficulty-btn ${active ? 'active' : ''} diff-${d}`}
              >
                <span className="diff-label">{cfg.label}</span>
                <span className="diff-desc">{cfg.description}</span>
                {active && <span className="diff-check">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Card Theme */}
      <div className="section">
        <h2 className="section-title">Card Theme</h2>
        <div className="theme-grid">
          {themes.map(t => {
            const { label, icon } = THEME_LABELS[t];
            const active = t === theme;
            return (
              <button
                key={t}
                onClick={() => onThemeChange(t)}
                className={`theme-btn ${active ? 'active' : ''}`}
              >
                <span className="theme-icon">{icon}</span>
                <span className="theme-label">{label}</span>
                {active && <span className="theme-check">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Best Score */}
      {bestScore && (
        <div className="best-score-card">
          <span className="best-icon">🏆</span>
          <div>
            <div className="best-title">Best Score</div>
            <div className="best-stats">{bestScore.moves} moves · {formatTime(bestScore.time)}</div>
          </div>
        </div>
      )}

      <button onClick={onStart} className="start-btn">
        <span>Play Now</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5,3 19,12 5,21"/>
        </svg>
      </button>
    </div>
  );
}
