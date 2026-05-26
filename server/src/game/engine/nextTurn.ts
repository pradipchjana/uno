import { GameState } from "../models/GameState";

/**
 * Returns a new GameState with advanced currentPlayerIndex and optionally reversed direction.
 * This function is pure and returns a shallow-copied GameState.
 */
export function nextTurn(state: GameState, steps = 1): GameState {
  const playersCount = state.players.length;
  if (playersCount === 0) return state;

  const dir = state.direction;
  const nextIndex = (state.currentPlayerIndex + dir * steps + playersCount) %
    playersCount;

  return {
    ...state,
    currentPlayerIndex: nextIndex,
  };
}

export default nextTurn;
