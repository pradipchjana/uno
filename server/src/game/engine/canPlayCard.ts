import { Action, Card } from "../models/Card";
import { GameState } from "../models/GameState";

/**
 * Returns true if `card` can be played on the current discard top.
 * Rules implemented:
 * - Wild cards always playable
 * - Same color allowed
 * - Same number allowed
 * - Same action allowed
 */
export function canPlayCard(state: GameState, card: Card): boolean {
  const top = state.discardPile[state.discardPile.length - 1];
  if (!top) return true;

  // Wilds always playable
  if (card.value === Action.WILD || card.value === Action.WILD_DRAW_4) {
    return true;
  }

  // If top is wild, only color match matters (wilds in deck use a placeholder color)
  if (top.value === Action.WILD || top.value === Action.WILD_DRAW_4) {
    return card.color === top.color;
  }

  // Same color
  if (card.color === top.color) return true;

  // Same number
  if (typeof card.value === "number" && typeof top.value === "number") {
    if (card.value === top.value) return true;
  }

  // Same action
  if (typeof card.value !== "number" && typeof top.value !== "number") {
    if (card.value === top.value) return true;
  }

  return false;
}

export default canPlayCard;
