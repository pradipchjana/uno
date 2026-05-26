import { Card } from "./Card";
import { Player } from "./Player";

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  deck: Card[];
  discardPile: Card[];
  direction: 1 | -1; // 1 = clockwise, -1 = counterclockwise
  winner: string | null; // player id
}
