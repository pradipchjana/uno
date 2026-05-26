import { Card as CardType } from "../types/game";
import "./Card.css";

interface CardProps {
  card: CardType;
  onClick?: () => void;
  playable?: boolean;
  hidden?: boolean;
  selected?: boolean;
}

export function Card({ card, onClick, playable, hidden, selected }: CardProps) {
  if (hidden) {
    return (
      <div className="card card-hidden" onClick={onClick}>
        <div className="card-inner">UNO</div>
      </div>
    );
  }

  const isAction = typeof card.value !== "number";
  const valueText = typeof card.value === "number"
    ? card.value
    : card.value.replace(/_/g, " ");

  return (
    <div
      className={`card card-${card.color.toLowerCase()} ${
        isAction ? "card-action" : ""
      } ${playable ? "card-playable" : ""} ${selected ? "card-selected" : ""}`}
      onClick={onClick}
    >
      <div className="card-inner">
        <div className="card-value">{valueText}</div>
        {isAction && <div className="card-action-badge">{card.value}</div>}
      </div>
    </div>
  );
}

export default Card;
