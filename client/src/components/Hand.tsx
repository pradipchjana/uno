import { useState } from "react";
import { Card as CardType } from "../types/game";
import Card from "./Card";
import "./Hand.css";

interface HandProps {
  cards: CardType[];
  onCardClick: (cardId: string) => void;
  playableCardIds?: string[];
  disabled?: boolean;
}

export function Hand({
  cards,
  onCardClick,
  playableCardIds = [],
  disabled = false,
}: HandProps) {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  const handleCardClick = (cardId: string) => {
    if (disabled) return;
    setSelectedCardId(selectedCardId === cardId ? null : cardId);
    onCardClick(cardId);
  };

  return (
    <div className="hand">
      <div className="hand-label">Your Hand</div>
      <div className={`hand-cards ${disabled ? "hand-disabled" : ""}`}>
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onClick={() => handleCardClick(card.id)}
            playable={playableCardIds.includes(card.id)}
            selected={selectedCardId === card.id}
          />
        ))}
      </div>
    </div>
  );
}

export default Hand;
