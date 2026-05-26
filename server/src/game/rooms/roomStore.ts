import { Room } from "../models/Room";

/**
 * In-memory room storage using Map.
 * Key: roomId, Value: Room
 */
const roomStore = new Map<string, Room>();

export function createRoom(room: Room): void {
  roomStore.set(room.id, room);
}

export function getRoom(roomId: string): Room | undefined {
  return roomStore.get(roomId);
}

export function updateRoom(room: Room): void {
  roomStore.set(room.id, room);
}

export function deleteRoom(roomId: string): void {
  roomStore.delete(roomId);
}

export function getAllRooms(): Room[] {
  return Array.from(roomStore.values());
}

export function roomExists(roomId: string): boolean {
  return roomStore.has(roomId);
}
