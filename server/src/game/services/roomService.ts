import { Room, RoomStatus } from "../models/Room";
import { Player } from "../models/Player";
import * as roomStore from "../rooms/roomStore";
import { initializeGame } from "./initializeGame";

/**
 * Generates a unique room ID
 */
function generateRoomId(): string {
  return `room_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Generates a unique player ID
 */
function generatePlayerId(): string {
  return `player_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Creates a new room with the first player.
 * Returns the created Room.
 */
export function createRoom(playerName: string, maxPlayers = 2): Room {
  if (maxPlayers < 2 || maxPlayers > 6) {
    throw new Error("maxPlayers must be between 2 and 6");
  }

  const playerId = generatePlayerId();
  const player: Player = {
    id: playerId,
    name: playerName,
    hand: [],
  };

  const room: Room = {
    id: generateRoomId(),
    players: [player],
    maxPlayers,
    gameState: null,
    status: RoomStatus.WAITING,
    createdAt: Date.now(),
  };

  roomStore.createRoom(room);
  return room;
}

/**
 * Gets a room by ID.
 * Throws if room not found.
 */
export function getRoom(roomId: string): Room {
  const room = roomStore.getRoom(roomId);
  if (!room) {
    throw new Error(`Room ${roomId} not found`);
  }
  return room;
}

/**
 * Joins a player to an existing room.
 * Throws if room not found or room is full (2 players max).
 * Returns updated Room.
 */
export function joinRoom(roomId: string, playerName: string): Room {
  const room = getRoom(roomId);

  if (room.status !== RoomStatus.WAITING) {
    throw new Error("Room is not accepting new players");
  }

  if (room.players.length >= room.maxPlayers) {
    throw new Error("Room is full");
  }

  const playerId = generatePlayerId();
  const newPlayer: Player = {
    id: playerId,
    name: playerName,
    hand: [],
  };

  const updatedRoom: Room = {
    ...room,
    players: [...room.players, newPlayer],
  };

  roomStore.updateRoom(updatedRoom);
  return updatedRoom;
}

/**
 * Starts the game for a room.
 * Requires exactly 2 players.
 * Initializes game state, shuffles deck, deals cards.
 * Returns updated Room with active game.
 */
export function startGame(roomId: string): Room {
  const room = getRoom(roomId);

  if (room.players.length !== room.maxPlayers) {
    throw new Error("Room is not full yet");
  }

  if (room.status !== RoomStatus.WAITING) {
    throw new Error("Game already started or finished");
  }

  const gameState = initializeGame(room.players);

  const updatedRoom: Room = {
    ...room,
    gameState,
    status: RoomStatus.ACTIVE,
  };

  roomStore.updateRoom(updatedRoom);
  return updatedRoom;
}

/**
 * Updates a room's state.
 */
export function updateRoom(room: Room): void {
  roomStore.updateRoom(room);
}

/**
 * Deletes a room (cleanup).
 */
export function deleteRoom(roomId: string): void {
  roomStore.deleteRoom(roomId);
}
