'use client';

import { useState, useEffect, useCallback } from 'react';
import { useMemoryGame } from '@/hooks/useMemoryGame';
import DifficultySelector from '@/components/DifficultySelector';
import GameHeader from '@/components/GameHeader';
import GameBoard from '@/components/GameBoard';
import WinModal from '@/components/WinModal';

export type AppTheme = 'dark' | 'light';

export default function Home() {
  const {
    gameState, difficulty, theme, cards, moves, time,
    matchedCount, totalPairs, bestScore, isChecking,
    setDifficulty, setTheme,
    startGame, goToMenu, flipCard,
  } = useMemoryGame();

  const [appTheme, setAppTheme] = useState<AppTheme>('dark');

  // Load persisted theme on mount
  useEffect(() => {
    const saved = localStorage.getItem('memory-app-theme') as AppTheme | null;
    const initial = saved ?? 'dark';
    setAppTheme(initial);
    document.documentElement.setAttribute('data-theme', initial);
  }, []);

  const toggleTheme = useCallback(() => {
    setAppTheme(prev => {
      const next: AppTheme = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('memory-app-theme', next);
      return next;
    });
  }, []);

  return (
    <main className="app-root">
      {/* Ambient background blobs */}
      <div className="bg-blob blob-1" />
      <div className="bg-blob blob-2" />
      <div className="bg-blob blob-3" />

      <div className="app-container">
        {gameState === 'menu' && (
          <DifficultySelector
            difficulty={difficulty}
            theme={theme}
            bestScore={bestScore}
            appTheme={appTheme}
            onDifficultyChange={setDifficulty}
            onThemeChange={setTheme}
            onStart={startGame}
            onToggleAppTheme={toggleTheme}
          />
        )}

        {(gameState === 'playing' || gameState === 'won') && (
          <div className="game-screen">
            <GameHeader
              moves={moves}
              time={time}
              matchedCount={matchedCount}
              totalPairs={totalPairs}
              appTheme={appTheme}
              onMenu={goToMenu}
              onRestart={startGame}
              onToggleAppTheme={toggleTheme}
            />
            <GameBoard
              cards={cards}
              difficulty={difficulty}
              onCardClick={flipCard}
              disabled={isChecking}
            />
          </div>
        )}

        {gameState === 'won' && (
          <WinModal
            moves={moves}
            time={time}
            totalPairs={totalPairs}
            onPlayAgain={startGame}
            onMenu={goToMenu}
          />
        )}
      </div>
    </main>
  );
}
