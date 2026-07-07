'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Card, Difficulty, CardTheme, GameState, BestScore } from '@/types/game';
import { CARD_THEMES, DIFFICULTY_CONFIG } from '@/lib/cardData';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateCards(difficulty: Difficulty, theme: CardTheme): Card[] {
  const { pairs } = DIFFICULTY_CONFIG[difficulty];
  const emojis = CARD_THEMES[theme].slice(0, pairs);
  const cards: Card[] = [];
  emojis.forEach((emoji, idx) => {
    const pairId = `pair-${idx}`;
    cards.push({ id: `${pairId}-a`, emoji, pairId, isFlipped: false, isMatched: false });
    cards.push({ id: `${pairId}-b`, emoji, pairId, isFlipped: false, isMatched: false });
  });
  return shuffle(cards);
}

function getBestScoreKey(difficulty: Difficulty, theme: CardTheme) {
  return `memory-best-${difficulty}-${theme}`;
}

export function useMemoryGame() {
  const [gameState, setGameState] = useState<GameState>('menu');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [theme, setTheme] = useState<CardTheme>('animals');
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [bestScore, setBestScore] = useState<BestScore | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Load best score
  useEffect(() => {
    if (gameState === 'menu' || gameState === 'won') {
      const key = getBestScoreKey(difficulty, theme);
      const saved = localStorage.getItem(key);
      if (saved) setBestScore(JSON.parse(saved));
      else setBestScore(null);
    }
  }, [difficulty, theme, gameState]);

  // Timer
  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => setTime(t => t + 1), 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [gameState]);

  const startGame = useCallback(() => {
    setCards(generateCards(difficulty, theme));
    setFlippedIds([]);
    setMoves(0);
    setTime(0);
    setIsChecking(false);
    setGameState('playing');
  }, [difficulty, theme]);

  const goToMenu = useCallback(() => {
    setGameState('menu');
    setCards([]);
    setFlippedIds([]);
  }, []);

  const flipCard = useCallback((cardId: string) => {
    if (isChecking) return;
    if (flippedIds.includes(cardId)) return;
    if (flippedIds.length >= 2) return;

    const card = cards.find(c => c.id === cardId);
    if (!card || card.isMatched) return;

    const newFlipped = [...flippedIds, cardId];
    setFlippedIds(newFlipped);
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, isFlipped: true } : c));

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      setIsChecking(true);
      const [firstId, secondId] = newFlipped;
      const first = cards.find(c => c.id === firstId)!;
      const second = cards.find(c => c.id === secondId)!;

      if (first.pairId === second.pairId) {
        // Match!
        setTimeout(() => {
          setCards(prev => {
            const updated = prev.map(c =>
              c.id === firstId || c.id === secondId ? { ...c, isMatched: true, isFlipped: true } : c
            );
            const allMatched = updated.every(c => c.isMatched);
            if (allMatched) {
              setGameState('won');
              // Save best score
              const newMoves = moves + 1;
              const key = getBestScoreKey(difficulty, theme);
              const existing = localStorage.getItem(key);
              if (existing) {
                const parsed: BestScore = JSON.parse(existing);
                if (newMoves < parsed.moves || (newMoves === parsed.moves && time < parsed.time)) {
                  localStorage.setItem(key, JSON.stringify({ moves: newMoves, time }));
                }
              } else {
                localStorage.setItem(key, JSON.stringify({ moves: newMoves, time }));
              }
            }
            return updated;
          });
          setFlippedIds([]);
          setIsChecking(false);
        }, 600);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c
          ));
          setFlippedIds([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  }, [isChecking, flippedIds, cards, moves, time, difficulty, theme]);

  const matchedCount = cards.filter(c => c.isMatched).length / 2;
  const totalPairs = DIFFICULTY_CONFIG[difficulty].pairs;

  return {
    gameState, difficulty, theme, cards, moves, time,
    matchedCount, totalPairs, bestScore, isChecking,
    setDifficulty, setTheme,
    startGame, goToMenu, flipCard,
  };
}
