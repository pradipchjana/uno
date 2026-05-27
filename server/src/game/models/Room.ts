import { GameState } from "./GameState";
import { Player } from "./Player";

export enum RoomStatus {
  WAITING = "WAITING",
  ACTIVE = "ACTIVE",
  FINISHED = "FINISHED",
}

export interface Room {
  id: string;
  players: Player[];
  maxPlayers: number;
  gameState: GameState | null;
  status: RoomStatus;
  createdAt: number;
}
