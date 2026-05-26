import { GameState } from "../types/game";
import Card from "./Card";
import "./GameBoard.css";

interface GameBoardProps {
  gameState: GameState;
  isPlayerTurn: boolean;
  onDrawCard: () => void;
}

export function GameBoard({
  gameState,
  isPlayerTurn,
  onDrawCard,
}: GameBoardProps) {
  const topCard = gameState.discardPile[gameState.discardPile.length - 1];
  const deckSize = gameState.deck.length;
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  return (
    <div className="game-board">
      <div className="game-board-top">
        <h2>Game Board</h2>
      </div>

      <div className="game-piles">
        {/* Draw Pile */}
        <div className="pile draw-pile">
          <button
            className={`draw-button ${isPlayerTurn ? "active" : "disabled"}`}
            onClick={onDrawCard}
            disabled={!isPlayerTurn}
          >
            <div className="draw-pile-stack">
              {Array.from({ length: Math.min(3, deckSize) }).map((_, i) => (
                <div key={i} className="draw-pile-card"></div>
              ))}
            </div>
            <div className="draw-pile-count">{deckSize}</div>
          </button>
        </div>

        {/* Current/Discard Pile */}
        <div className="pile discard-pile">
          <div className="discard-label">Discard</div>
          {topCard
            ? <Card card={topCard} />
            : <div className="empty-pile">Empty</div>}
        </div>
      </div>

      {/* Turn Indicator */}
      <div className="turn-indicator">
        <div className="turn-label">Current Turn:</div>
        <div
          className={`turn-player ${
            isPlayerTurn ? "my-turn" : "opponent-turn"
          }`}
        >
          {currentPlayer?.name || "..."}
          {isPlayerTurn && <span className="turn-badge">Your Turn</span>}
        </div>
      </div>
    </div>
  );
}

export default GameBoard;
