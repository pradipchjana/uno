import React from "react";
import { Player } from "../types/game";
import "./PlayerBadge.css";

interface Props {
  player: Player;
  isCurrent?: boolean;
}

export function PlayerBadge({ player, isCurrent = false }: Props) {
  const initials = player.name
    .split(" ")
    .map((s) => s[0]?.toUpperCase())
    .slice(0, 2)
    .join("");

  return (
    <div className={`player-badge ${isCurrent ? "current" : ""}`}>
      <div className="avatar">{initials}</div>
      <div className="meta">
        <div className="name">{player.name}</div>
        <div className="count">{player.hand.length} cards</div>
      </div>
      {player.hand.length === 1 && <div className="uno-badge">UNO</div>}
    </div>
  );
}

export default PlayerBadge;
