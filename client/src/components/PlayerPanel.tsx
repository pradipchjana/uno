import { Player } from "../types/game";
import "./PlayerPanel.css";

interface PlayerPanelProps {
  player: Player;
  isCurrentTurn: boolean;
  isOpponent?: boolean;
  roomId?: string;
}

export function PlayerPanel({
  player,
  isCurrentTurn,
  isOpponent = false,
  roomId,
}: PlayerPanelProps) {
  return (
    <div
      className={`player-panel ${isOpponent ? "opponent" : "me"} ${
        isCurrentTurn ? "active-turn" : ""
      }`}
    >
      <div className="player-name">{player.name}</div>
      <div className="player-details">
        <div className="player-stat">
          <span className="stat-label">Cards:</span>
          <span className="stat-value">{player.hand.length}</span>
        </div>
        <div className="player-stat">
          <span className="stat-label">ID:</span>
          <span className="stat-value-id">{player.id.substring(0, 8)}</span>
        </div>
      </div>
      {isCurrentTurn && <div className="active-indicator">Active</div>}
    </div>
  );
}

export default PlayerPanel;
