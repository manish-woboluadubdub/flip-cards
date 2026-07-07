'use client';

import { useEffect, useState } from 'react';

interface WinModalProps {
  moves: number;
  time: number;
  totalPairs: number;
  onPlayAgain: () => void;
  onMenu: () => void;
}

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0');
  const sec = (s % 60).toString().padStart(2, '0');
  return `${m}:${sec}`;
}

const CONFETTI_COLORS = ['#a78bfa', '#f472b6', '#34d399', '#fbbf24', '#60a5fa', '#fb7185'];

interface Particle {
  id: number;
  x: number;
  color: string;
  duration: number;
  delay: number;
  size: number;
  rotation: number;
}

export default function WinModal({ moves, time, totalPairs, onPlayAgain, onMenu }: WinModalProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 50);
    const ps: Particle[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      duration: 2 + Math.random() * 2,
      delay: Math.random() * 1.5,
      size: 6 + Math.random() * 8,
      rotation: Math.random() * 360,
    }));
    setParticles(ps);
  }, []);

  const getRating = () => {
    const ratio = moves / totalPairs;
    if (ratio <= 1.5) return { stars: '⭐⭐⭐', label: 'Perfect!' };
    if (ratio <= 2.5) return { stars: '⭐⭐', label: 'Great job!' };
    return { stars: '⭐', label: 'Well done!' };
  };

  const { stars, label } = getRating();

  return (
    <div className={`win-overlay ${visible ? 'visible' : ''}`}>
      {/* Confetti */}
      <div className="confetti-wrap" aria-hidden>
        {particles.map(p => (
          <div
            key={p.id}
            className="confetti-particle"
            style={{
              left: `${p.x}%`,
              backgroundColor: p.color,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              transform: `rotate(${p.rotation}deg)`,
            }}
          />
        ))}
      </div>

      <div className={`win-modal ${visible ? 'visible' : ''}`}>
        <div className="win-icon">🎉</div>
        <h2 className="win-title">You Won!</h2>
        <div className="win-stars">{stars}</div>
        <div className="win-rating">{label}</div>

        <div className="win-stats">
          <div className="win-stat">
            <span className="win-stat-icon">🎯</span>
            <span className="win-stat-value">{moves}</span>
            <span className="win-stat-label">Moves</span>
          </div>
          <div className="win-stat-divider" />
          <div className="win-stat">
            <span className="win-stat-icon">⏱️</span>
            <span className="win-stat-value">{formatTime(time)}</span>
            <span className="win-stat-label">Time</span>
          </div>
          <div className="win-stat-divider" />
          <div className="win-stat">
            <span className="win-stat-icon">🃏</span>
            <span className="win-stat-value">{totalPairs}</span>
            <span className="win-stat-label">Pairs</span>
          </div>
        </div>

        <div className="win-actions">
          <button onClick={onPlayAgain} className="btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M1 4v6h6"/>
              <path d="M3.51 15a9 9 0 1 0 .49-4.9L1 10"/>
            </svg>
            Play Again
          </button>
          <button onClick={onMenu} className="btn-secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
}
