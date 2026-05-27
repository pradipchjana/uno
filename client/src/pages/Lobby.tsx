import React, { useState } from "react";
import "./Lobby.css";

interface LobbyProps {
  onCreateRoom: (playerName: string, maxPlayers: number) => void;
  onJoinRoom: (roomId: string, playerName: string) => void;
  isLoading?: boolean;
}

export function Lobby({
  onCreateRoom,
  onJoinRoom,
  isLoading = false,
}: LobbyProps) {
  const [mode, setMode] = useState<"menu" | "create" | "join">("menu");
  const [playerName, setPlayerName] = useState("");
  const [roomId, setRoomId] = useState("");
  const [maxPlayers, setMaxPlayers] = useState(2);

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim()) {
      onCreateRoom(playerName.trim(), maxPlayers);
    }
  };

  const handleJoinRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerName.trim() && roomId.trim()) {
      onJoinRoom(roomId.trim(), playerName.trim());
    }
  };

  if (mode === "menu") {
    return (
      <div className="lobby-container">
        <div className="lobby-header">
          <h1 className="game-title">UNO Multiplayer</h1>
          <p className="game-subtitle">Create or join a room for 2–6 players</p>
        </div>

        <div className="lobby-buttons">
          <button
            className="lobby-button primary"
            onClick={() => setMode("create")}
            disabled={isLoading}
          >
            Create Room
          </button>
          <button
            className="lobby-button secondary"
            onClick={() => setMode("join")}
            disabled={isLoading}
          >
            Join Room
          </button>
        </div>
      </div>
    );
  }

  if (mode === "create") {
    return (
      <div className="lobby-container">
        <h2>Create Room</h2>
        <form onSubmit={handleCreateRoom} className="lobby-form">
          <input
            type="text"
            placeholder="Your Name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            disabled={isLoading}
            autoFocus
          />
          <label className="room-select-label">
            Max players
            <select
              value={maxPlayers}
              onChange={(e) => setMaxPlayers(Number(e.target.value))}
              disabled={isLoading}
            >
              {[2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={count}>
                  {count}
                </option>
              ))}
            </select>
          </label>
          <button type="submit" disabled={isLoading || !playerName.trim()}>
            {isLoading ? "Creating..." : "Create Room"}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("menu");
              setPlayerName("");
              setMaxPlayers(2);
            }}
            disabled={isLoading}
          >
            Back
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="lobby-container">
      <h2>Join Room</h2>
      <form onSubmit={handleJoinRoom} className="lobby-form">
        <input
          type="text"
          placeholder="Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          disabled={isLoading}
          autoFocus
        />
        <input
          type="text"
          placeholder="Your Name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !playerName.trim() || !roomId.trim()}
        >
          {isLoading ? "Joining..." : "Join Room"}
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("menu");
            setPlayerName("");
            setRoomId("");
          }}
          disabled={isLoading}
        >
          Back
        </button>
      </form>
    </div>
  );
}

export default Lobby;
