import React from "react";
import Card from "./Card";
import { Card as CardType } from "../types/game";
import "./DrawDiscard.css";

interface Props {
  top?: CardType | null;
}

export function DiscardPile({ top }: Props) {
  if (!top) {
    return (
      <div className="card-pile discard-card">
        ?
      </div>
    );
  }
  return <Card card={top} />;
}

export default DiscardPile;
