import { GameState, Room } from "../types/game";
import GameTable from "../components/GameTable";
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
  const playableCardIds = [];

  if (
    !gameState || currentPlayerIndex === undefined || currentPlayerIndex < 0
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
      <GameTable
        room={room}
        playerId={playerId}
        onPlayCard={onPlayCard}
        onDrawCard={onDrawCard}
      />
    </div>
  );
}

export default Game;
