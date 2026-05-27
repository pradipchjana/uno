import { GameState, Room } from "../types/game";
import GameBoard from "../components/GameBoard";
import Hand from "../components/Hand";
import PlayerPanel from "../components/PlayerPanel";
import Card from "../components/Card";
import canPlayCard from "./canPlayCard";
import "./Game.css";

interface GameProps {
  room: Room;
  playerId: string;
  onPlayCard: (cardId: string) => void;
  onDrawCard: () => void;
  onGameEnd: () => void;
  isLoading?: boolean;
  error?: string;
}

export function Game({
  room,
  playerId,
  onPlayCard,
  onDrawCard,
  onGameEnd,
  isLoading = false,
  error,
}: GameProps) {
  const gameState = room.gameState as GameState | null;
  const currentPlayerIndex = gameState?.players.findIndex(
    (p) => p.id === playerId,
  );
  const currentPlayer =
    currentPlayerIndex !== undefined && currentPlayerIndex >= 0
      ? gameState?.players[currentPlayerIndex]
      : null;
  const otherPlayers =
    gameState?.players.filter((p) => p.id !== playerId) || [];
  const isPlayerTurn = gameState?.currentPlayerIndex === currentPlayerIndex;

  const playableCardIds =
    gameState && currentPlayer
      ? currentPlayer.hand
          .filter((card) => canPlayCard(gameState, card))
          .map((card) => card.id)
      : [];

  if (
    !gameState ||
    !currentPlayer ||
    currentPlayerIndex === undefined ||
    currentPlayerIndex < 0
  ) {
    return <div className="game-container">Loading game...</div>;
  }

  if (gameState.winner) {
    const winner = gameState.players.find((p) => p.id === gameState.winner);
    return (
      <div className="game-container">
        <div className="winner-screen">
          <h1>
            {winner?.id === playerId ? "You Won!" : `${winner?.name} Won!`}
          </h1>
          <button onClick={onGameEnd}>Back to Lobby</button>
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      {/* Header with Room Info */}
      <div className="game-header">
        <div className="room-info">
          <span>Room: {room.id.substring(0, 8)}</span>
        </div>
        <h1>UNO - In Game</h1>
        <div className="game-status">
          {error && <div className="error-message">{error}</div>}
          {isLoading && <div className="loading-message">Processing...</div>}
        </div>
      </div>

      {/* Main Game Area */}
      <div className="game-main">
        <div className={`game-opponents players-${otherPlayers.length}`}>
          {otherPlayers.map((player) => {
            const isCurrentTurnOpponent =
              gameState.currentPlayerIndex ===
              gameState.players.findIndex((p) => p.id === player.id);

            return (
              <div key={player.id} className="opponent-slot">
                <PlayerPanel
                  player={player}
                  isCurrentTurn={isCurrentTurnOpponent}
                  isOpponent
                />
                <div className="opponent-hand-preview">
                  {Array.from({ length: player.hand.length }).map((_, i) => (
                    <Card
                      key={`${player.id}-hidden-${i}`}
                      card={{
                        id: `hidden-${player.id}-${i}`,
                        color: player.hand[i]?.color || "RED",
                        value: 0,
                      }}
                      hidden
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Center: Game Board */}
        <div className="game-board-area">
          <GameBoard
            gameState={gameState}
            isPlayerTurn={isPlayerTurn}
            onDrawCard={onDrawCard}
          />
        </div>

        {/* Bottom: Player Hand */}
        <div className="game-hand-area">
          <PlayerPanel player={currentPlayer} isCurrentTurn={isPlayerTurn} />
          <Hand
            cards={currentPlayer.hand}
            onCardClick={onPlayCard}
            playableCardIds={playableCardIds}
            disabled={!isPlayerTurn}
          />
        </div>
      </div>
    </div>
  );
}

export default Game;
