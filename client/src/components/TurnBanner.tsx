import React from "react";
import "./TurnBanner.css";

interface Props {
  isYourTurn: boolean;
  playerName?: string;
}

export function TurnBanner({ isYourTurn, playerName }: Props) {
  return (
    <div className="turn-box">
      <h1>{isYourTurn ? "YOUR TURN" : "WAITING FOR PLAYER"}</h1>
      <p>
        {isYourTurn
          ? "Play a card or draw"
          : playerName
          ? `Waiting for ${playerName}`
          : "Waiting..."}
      </p>
    </div>
  );
}

export default TurnBanner;
