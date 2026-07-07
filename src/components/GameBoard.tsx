'use client';

import { Card as CardType, Difficulty } from '@/types/game';
import { DIFFICULTY_CONFIG } from '@/lib/cardData';
import Card from './Card';

interface GameBoardProps {
  cards: CardType[];
  difficulty: Difficulty;
  onCardClick: (id: string) => void;
  disabled: boolean;
}

export default function GameBoard({ cards, difficulty, onCardClick, disabled }: GameBoardProps) {
  const { cols } = DIFFICULTY_CONFIG[difficulty];

  return (
    <div
      className="game-board"
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}
    >
      {cards.map(card => (
        <Card
          key={card.id}
          card={card}
          onClick={onCardClick}
          disabled={disabled}
        />
      ))}
    </div>
  );
}
