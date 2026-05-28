import React from "react";
import "./DrawDiscard.css";

interface Props {
  count: number;
  disabled?: boolean;
  onDraw?: () => void;
}

export function DrawPile({ count, disabled = false, onDraw }: Props) {
  return (
    <button
      className={`card-pile draw-card ${disabled ? "disabled" : ""}`}
      onClick={onDraw}
      disabled={disabled}
      aria-label="Draw Card"
    >
      UNO
    </button>
  );
}

export default DrawPile;
