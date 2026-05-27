import { useCallback, useEffect, useState } from "react";
import { Socket } from "socket.io-client";
import Lobby from "./pages/Lobby";
import Game from "./pages/Game";
import { connectSocket, disconnectSocket } from "./socket/socket";
import { Room } from "./types/game";
import "./App.css";

type AppState = "connecting" | "lobby" | "waiting" | "game" | "error";

interface AppError {
  message: string;
  code?: string;
}

export function App() {
  const [appState, setAppState] = useState<AppState>("connecting");
  const [socket, setSocket] = useState<Socket | null>(null);
  const [room, setRoom] = useState<Room | null>(null);
  const [playerId, setPlayerId] = useState<string>("");
  const [error, setError] = useState<AppError | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [gameError, setGameError] = useState<string>("");

  // Initialize socket connection
  useEffect(() => {
    const initSocket = async () => {
      try {
        const s = await connectSocket();
        setSocket(s);
        setAppState("lobby");
        setError(null);

        // Socket event listeners
        s.on("room_created", (data: any) => {
          setRoom(data.room || { ...data, gameState: null });
          setPlayerId(data.player?.id || data.playerId);
          setAppState("waiting");
          setError(null);
          setIsLoading(false);
        });

        s.on("player_joined", (data: any) => {
          setRoom(data.room);
          if (data.playerId) {
            setPlayerId(data.playerId);
          }
          setAppState("waiting");
          setError(null);
          setIsLoading(false);
        });

        s.on("game_started", (data: any) => {
          setRoom((prev) =>
            prev ? { ...prev, gameState: data.gameState } : null,
          );
          setAppState("game");
          setError(null);
          setIsLoading(false);
        });

        s.on("game_updated", (data: any) => {
          setRoom((prev) =>
            prev ? { ...prev, gameState: data.gameState } : null,
          );
          setGameError("");
        });

        s.on("invalid_move", (data: any) => {
          setGameError(data.reason);
          setTimeout(() => setGameError(""), 3000);
        });

        s.on("player_won", (data: any) => {
          setRoom((prev) =>
            prev && prev.gameState
              ? {
                  ...prev,
                  gameState: { ...prev.gameState, winner: data.playerId },
                }
              : null,
          );
        });

        s.on("error", (data: any) => {
          setError({ message: data.message });
          setIsLoading(false);
          setAppState("lobby");
        });

        s.on("connect_error", () => {
          setError({ message: "Connection failed", code: "CONNECT_ERROR" });
          setAppState("lobby");
        });
      } catch (err) {
        setError({ message: "Failed to connect to server" });
        setAppState("lobby");
      }
    };

    initSocket();

    return () => {
      disconnectSocket();
    };
  }, []);

  const handleCreateRoom = useCallback(
    (playerName: string, maxPlayers: number) => {
      if (!socket) return;
      setIsLoading(true);
      socket.emit("create_room", { playerName, maxPlayers });
    },
    [socket],
  );

  const handleJoinRoom = useCallback(
    (roomId: string, playerName: string) => {
      if (!socket) return;
      setIsLoading(true);
      socket.emit("join_room", { roomId, playerName });
    },
    [socket],
  );

  const handlePlayCard = useCallback(
    (cardId: string) => {
      if (!socket) return;
      setGameError("");
      socket.emit("play_card", { cardId });
    },
    [socket],
  );

  const handleDrawCard = useCallback(() => {
    if (!socket) return;
    setGameError("");
    socket.emit("draw_card");
  }, [socket]);

  const handleGameEnd = useCallback(() => {
    setRoom(null);
    setPlayerId("");
    setAppState("lobby");
    setGameError("");
  }, []);

  // Render based on app state
  if (appState === "connecting") {
    return (
      <div className="app-container">
        <div className="connecting-screen">
          <h1>Connecting...</h1>
        </div>
      </div>
    );
  }

  if (error && appState === "error") {
    return (
      <div className="app-container">
        <div className="error-screen">
          <h1>Error</h1>
          <p>{error.message}</p>
          <button onClick={() => setError(null)}>Retry</button>
        </div>
      </div>
    );
  }

  if (appState === "lobby" || appState === "error") {
    return (
      <div className="app-container">
        {error && (
          <div className="error-banner">
            <p>{error.message}</p>
          </div>
        )}
        <Lobby
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          isLoading={isLoading}
        />
      </div>
    );
  }

  if (appState === "waiting" && room) {
    return (
      <div className="app-container">
        <div className="waiting-screen">
          <h1>Waiting for players...</h1>
          <p className="room-detail">
            Room ID: <strong>{room.id}</strong>
          </p>
          <p className="room-detail">
            Players: {room.players.length}/{room.maxPlayers}
          </p>
          <div className="player-list">
            {room.players.map((player) => (
              <div key={player.id} className="player-list-item">
                {player.name}
              </div>
            ))}
          </div>
          <p>Share this room ID and wait until the lobby fills to start.</p>
        </div>
      </div>
    );
  }

  if (appState === "game" && room && socket) {
    return (
      <div className="app-container">
        <Game
          room={room}
          playerId={playerId}
          onPlayCard={handlePlayCard}
          onDrawCard={handleDrawCard}
          onGameEnd={handleGameEnd}
          isLoading={isLoading}
          error={gameError}
        />
      </div>
    );
  }

  return (
    <div className="app-container">
      <div>Loading...</div>
    </div>
  );
}

export default App;
