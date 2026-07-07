'use client';

import { AppTheme } from '@/app/page';

interface GameHeaderProps {
  moves: number;
  time: number;
  matchedCount: number;
  totalPairs: number;
  appTheme: AppTheme;
  onMenu: () => void;
  onRestart: () => void;
  onToggleAppTheme: () => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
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

export default function GameHeader({
  moves, time, matchedCount, totalPairs,
  appTheme, onMenu, onRestart, onToggleAppTheme
}: GameHeaderProps) {
  const progress = totalPairs > 0 ? (matchedCount / totalPairs) * 100 : 0;

  return (
    <div className="game-header">
      <div className="header-top">
        <button onClick={onMenu} className="btn-icon" title="Main Menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="3" y1="6" x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        </button>

        <div className="header-title">
          <span className="header-logo">🃏</span>
          <span className="header-name">Memory Cards</span>
        </div>

        <div className="header-right-btns">
          <button onClick={onToggleAppTheme} className="btn-icon theme-toggle-btn" title={appTheme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}>
            {appTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button onClick={onRestart} className="btn-icon" title="Restart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M1 4v6h6"/>
              <path d="M3.51 15a9 9 0 1 0 .49-4.9L1 10"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <div>
            <div className="stat-value">{moves}</div>
            <div className="stat-label">Moves</div>
          </div>
        </div>
        <div className="stat-card stat-center">
          <div className="pairs-display">
            <span className="pairs-matched">{matchedCount}</span>
            <span className="pairs-sep">/</span>
            <span className="pairs-total">{totalPairs}</span>
          </div>
          <div className="stat-label">Pairs Found</div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⏱️</span>
          <div>
            <div className="stat-value">{formatTime(time)}</div>
            <div className="stat-label">Time</div>
          </div>
        </div>
      </div>

      <div className="progress-bar-wrap">
        <div className="progress-bar" style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
