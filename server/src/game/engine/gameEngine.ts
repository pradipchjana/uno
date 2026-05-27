import { GameState } from "../models/GameState";
import { Player } from "../models/Player";
import { Card } from "../models/Card";
import canPlayCard from "./canPlayCard";
import applyCardEffect from "./applyCardEffect";
import checkWinner from "./checkWinner";
import { drawFromDeck } from "./deck/drawFromDeck";
import nextTurn from "./nextTurn";

export interface PlayOptions {
  chosenColor?: string;
}

export function playCard(
  state: GameState,
  playerId: string,
  cardId: string,
  options: PlayOptions = {},
): GameState {
  // Validate turn
  const current = state.players[state.currentPlayerIndex];
  if (current.id !== playerId) throw new Error("Not player's turn");

  const card = current.hand.find((c) => c.id === cardId);
  if (!card) throw new Error("Card not in player's hand");

  if (!canPlayCard(state, card)) {
    throw new Error("Card cannot be played");
  }

  // Apply card effect and update state
  const newState = applyCardEffect(state, card as Card, {
    chosenColor: options.chosenColor as any,
  });

  // Check winner
  const after = checkWinner(newState);

  return after;
}

export function drawCard(
  state: GameState,
  playerId: string,
  count = 1,
): GameState {
  const current = state.players[state.currentPlayerIndex];
  if (current.id !== playerId) throw new Error("Not player's turn");

  const draw = drawFromDeck(state.deck, count);
  const players = state.players.map((p) => ({ ...p, hand: [...p.hand] }));
  players[state.currentPlayerIndex].hand.push(...draw.drawn);

  const drawnState: GameState = {
    ...state,
    players,
    deck: draw.remaining,
  };

  // Advance turn after drawing (draw-then-pass behavior)
  const advanced = nextTurn(drawnState, 1);
  return advanced;
}

export default { playCard, drawCard };
