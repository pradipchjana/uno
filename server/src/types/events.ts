import { Card } from "../game/models/Card";
import { GameState } from "../game/models/GameState";
import { Room } from "../game/models/Room";

/**
 * Client → Server Event Payloads
 */

export interface CreateRoomPayload {
  playerName: string;
}

export interface JoinRoomPayload {
  roomId: string;
  playerName: string;
}

export interface PlayCardPayload {
  cardId: string;
}

export interface DrawCardPayload {}

export interface EndTurnPayload {}

/**
 * Discriminated union for all Client → Server events
 */
export type ClientEvent =
  | { type: "CREATE_ROOM"; payload: CreateRoomPayload }
  | { type: "JOIN_ROOM"; payload: JoinRoomPayload }
  | { type: "PLAY_CARD"; payload: PlayCardPayload }
  | { type: "DRAW_CARD"; payload: DrawCardPayload }
  | { type: "END_TURN"; payload: EndTurnPayload };

/**
 * Server → Client Event Payloads
 */

export interface RoomCreatedPayload {
  room: Room;
}

export interface PlayerJoinedPayload {
  room: Room;
}

export interface GameStartedPayload {
  gameState: GameState;
}

export interface GameUpdatedPayload {
  gameState: GameState;
}

export interface InvalidMovePayload {
  reason: string;
}

export interface PlayerWonPayload {
  playerId: string;
  playerName: string;
}

export interface ErrorPayload {
  message: string;
}

/**
 * Discriminated union for all Server → Client events
 */
export type ServerEvent =
  | { type: "ROOM_CREATED"; payload: RoomCreatedPayload }
  | { type: "PLAYER_JOINED"; payload: PlayerJoinedPayload }
  | { type: "GAME_STARTED"; payload: GameStartedPayload }
  | { type: "GAME_UPDATED"; payload: GameUpdatedPayload }
  | { type: "INVALID_MOVE"; payload: InvalidMovePayload }
  | { type: "PLAYER_WON"; payload: PlayerWonPayload }
  | { type: "ERROR"; payload: ErrorPayload };
