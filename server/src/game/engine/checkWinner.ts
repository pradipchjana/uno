import { GameState } from "../models/GameState";

export function checkWinner(state: GameState): GameState {
  const winnerPlayer = state.players.find((p) => p.hand.length === 0) || null;
  if (!winnerPlayer) return { ...state };

  return {
    ...state,
    winner: winnerPlayer.id,
  };
}

export default checkWinner;
