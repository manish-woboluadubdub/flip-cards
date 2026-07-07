'use client';

import { Card as CardType } from '@/types/game';

interface CardProps {
  card: CardType;
  onClick: (id: string) => void;
  disabled: boolean;
}

export default function Card({ card, onClick, disabled }: CardProps) {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card.id);
    }
  };

  return (
    <div
      className="card-container"
      onClick={handleClick}
      style={{ cursor: disabled || card.isFlipped || card.isMatched ? 'default' : 'pointer' }}
    >
      <div className={`card-inner ${card.isFlipped || card.isMatched ? 'flipped' : ''}`}>
        {/* Back face (hidden state) */}
        <div className={`card-face card-back ${card.isMatched ? 'matched' : ''}`}>
          <div className="card-back-pattern">
            <span className="card-back-icon">?</span>
          </div>
        </div>
        {/* Front face (emoji revealed) */}
        <div className={`card-face card-front ${card.isMatched ? 'matched' : ''}`}>
          <span className="card-emoji">{card.emoji}</span>
        </div>
      </div>
    </div>
  );
}
