/**
 * Frontend game types
 * Reuses backend models to keep types in sync
 */

export enum Color {
  RED = "RED",
  BLUE = "BLUE",
  GREEN = "GREEN",
  YELLOW = "YELLOW",
}

export enum Action {
  SKIP = "SKIP",
  REVERSE = "REVERSE",
  DRAW_2 = "DRAW_2",
  WILD = "WILD",
  WILD_DRAW_4 = "WILD_DRAW_4",
}

export interface Card {
  id: string;
  color: Color;
  value: number | Action;
}

export interface Player {
  id: string;
  name: string;
  hand: Card[];
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  deck: Card[];
  discardPile: Card[];
  direction: 1 | -1;
  winner: string | null;
}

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
