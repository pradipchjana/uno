import { io, Socket } from "socket.io-client";

const SOCKET_URL = (import.meta.env as any).VITE_SOCKET_URL ||
  "http://localhost:4000";

export interface SocketEvents {
  // Outgoing
  create_room: (data: { playerName: string; maxPlayers: number }) => void;
  join_room: (data: { roomId: string; playerName: string }) => void;
  play_card: (data: { cardId: string; chosenColor?: string }) => void;
  draw_card: () => void;
  end_turn: () => void;

  // Incoming
  room_created: (data: { roomId: string; player: any }) => void;
  player_joined: (data: { room: any }) => void;
  game_started: (data: { gameState: any }) => void;
  game_updated: (data: { gameState: any }) => void;
  invalid_move: (data: { reason: string }) => void;
  player_won: (data: { playerId: string; playerName: string }) => void;
  error: (data: { message: string }) => void;
  connect: () => void;
  disconnect: () => void;
}

let socket: Socket<any, SocketEvents> | null = null;

export function connectSocket(): Promise<Socket<any, SocketEvents>> {
  return new Promise((resolve, reject) => {
    if (socket && socket.connected) {
      resolve(socket);
      return;
    }

    socket = io(SOCKET_URL, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    socket.on("connect", () => {
      console.log("Connected to server");
      resolve(socket!);
    });

    socket.on("connect_error", (error) => {
      console.error("Connection error:", error);
      reject(error);
    });
  });
}

export function getSocket(): Socket<any, SocketEvents> | null {
  return socket;
}

export function disconnectSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

export default socket;
