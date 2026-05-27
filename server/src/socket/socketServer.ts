import { Server as HTTPServer } from "http";
import { Server, Socket } from "socket.io";
import { CustomSocket, SocketData } from "../types/socket";
import * as roomService from "../game/services/roomService";
import { drawCard, playCard } from "../game/engine/gameEngine";
import { Room, RoomStatus } from "../game/models/Room";

export function setupSocketServer(httpServer: HTTPServer): Server {
  const clientOrigin = process.env.CLIENT_URL || "http://localhost:3000";
  const io = new Server(httpServer, {
    cors: {
      origin: [clientOrigin],
      methods: ["GET", "POST"],
    },
  });

  // Track player sockets
  const playerSockets: Map<string, string> = new Map(); // playerId -> socketId
  const roomSockets: Map<string, Set<string>> = new Map(); // roomId -> Set of socketIds

  io.on("connection", (socket: CustomSocket) => {
    console.log("Client connected:", socket.id);

    // Create room
    socket.on(
      "create_room",
      (
        { playerName, maxPlayers }: { playerName: string; maxPlayers?: number },
      ) => {
        try {
          const room = roomService.createRoom(playerName, maxPlayers ?? 2);
          const playerId = room.players[0].id;

          socket.data.playerId = playerId;
          socket.data.roomId = room.id;

          playerSockets.set(playerId, socket.id);
          socket.join(room.id);

          if (!roomSockets.has(room.id)) {
            roomSockets.set(room.id, new Set());
          }
          roomSockets.get(room.id)!.add(socket.id);

          socket.emit("room_created", {
            room,
            player: room.players[0],
            playerId,
          });

          console.log(`Room created: ${room.id}, Player: ${playerId}`);
        } catch (error: any) {
          socket.emit("error", {
            message: error.message || "Failed to create room",
          });
        }
      },
    );

    // Join room
    socket.on(
      "join_room",
      ({ roomId, playerName }: { roomId: string; playerName: string }) => {
        try {
          const room = roomService.joinRoom(roomId, playerName);
          const playerId = room.players[room.players.length - 1].id;

          socket.data.playerId = playerId;
          socket.data.roomId = roomId;

          playerSockets.set(playerId, socket.id);
          socket.join(roomId);

          if (!roomSockets.has(roomId)) {
            roomSockets.set(roomId, new Set());
          }
          roomSockets.get(roomId)!.add(socket.id);

          // Notify the joining player directly with their playerId,
          // and broadcast room updates to the other players.
          socket.emit("player_joined", { room, playerId });
          socket.to(roomId).emit("player_joined", { room });

          if (room.players.length === room.maxPlayers) {
            const activeRoom = roomService.startGame(roomId);
            io.to(roomId).emit("game_started", {
              gameState: activeRoom.gameState,
            });
          }

          console.log(`Room joined: ${roomId}, Player: ${playerId}`);
        } catch (error: any) {
          socket.emit("error", {
            message: error.message || "Failed to join room",
          });
        }
      },
    );

    // Play card
    socket.on(
      "play_card",
      ({
        cardId,
        chosenColor,
      }: {
        cardId: string;
        chosenColor?: string;
      }) => {
        try {
          const roomId = socket.data.roomId;
          const playerId = socket.data.playerId;

          if (!roomId || !playerId) {
            socket.emit("error", { message: "Not in a room" });
            return;
          }

          const room = roomService.getRoom(roomId);
          if (!room.gameState) {
            socket.emit("error", { message: "Game not started" });
            return;
          }

          const newGameState = playCard(room.gameState, playerId, cardId, {
            chosenColor,
          });

          // Update room with new game state
          roomService.updateRoom({
            ...room,
            gameState: newGameState,
          });

          io.to(roomId).emit("game_updated", { gameState: newGameState });

          // Check and broadcast winner
          if (newGameState.winner) {
            const winner = newGameState.players.find((p) =>
              p.id === newGameState.winner
            );
            io.to(roomId).emit("player_won", {
              playerId: newGameState.winner,
              playerName: winner?.name,
            });
          }
        } catch (error: any) {
          socket.emit("invalid_move", { reason: error.message });
        }
      },
    );

    // Draw card
    socket.on("draw_card", () => {
      try {
        const roomId = socket.data.roomId;
        const playerId = socket.data.playerId;

        if (!roomId || !playerId) {
          socket.emit("error", { message: "Not in a room" });
          return;
        }

        const room = roomService.getRoom(roomId);
        if (!room.gameState) {
          socket.emit("error", { message: "Game not started" });
          return;
        }

        const newGameState = drawCard(room.gameState, playerId);

        // Update room with new game state
        roomService.updateRoom({
          ...room,
          gameState: newGameState,
        });

        io.to(roomId).emit("game_updated", { gameState: newGameState });
      } catch (error: any) {
        socket.emit("invalid_move", { reason: error.message });
      }
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);

      if (socket.data.playerId) {
        playerSockets.delete(socket.data.playerId);
      }

      if (socket.data.roomId) {
        const sockets = roomSockets.get(socket.data.roomId);
        if (sockets) {
          sockets.delete(socket.id);
        }
      }
    });
  });

  return io;
}

export default setupSocketServer;
