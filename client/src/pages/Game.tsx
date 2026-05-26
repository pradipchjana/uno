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
  const currentPlayer = gameState?.players.find((p) => p.id === playerId);
  const opponent = gameState?.players.find((p) => p.id !== playerId);
  const isPlayerTurn =
    gameState?.currentPlayerIndex ===
      gameState?.players.findIndex((p) => p.id === playerId);

  const playableCardIds = gameState && currentPlayer
    ? currentPlayer.hand
      .filter((card) => canPlayCard(gameState, card))
      .map((card) => card.id)
    : [];

  if (!gameState || !currentPlayer || !opponent) {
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
        {/* Top: Opponent */}
        <div className="game-opponent-area">
          <PlayerPanel
            player={opponent}
            isCurrentTurn={gameState.currentPlayerIndex !==
              gameState.players.indexOf(currentPlayer)}
            isOpponent
            roomId={room.id}
          />
          <div className="opponent-hand-preview">
            {Array.from({ length: opponent.hand.length }).map((_, i) => (
              <Card
                key={i}
                card={{
                  id: `hidden-${i}`,
                  color: opponent.hand[i]?.color || "RED",
                  value: 0,
                }}
                hidden
              />
            ))}
          </div>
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
          <PlayerPanel
            player={currentPlayer}
            isCurrentTurn={isPlayerTurn}
            roomId={room.id}
          />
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
