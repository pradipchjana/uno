import { Action, Card, GameState } from "../types/game";

/**
 * Client-side validation for display purposes only.
 * Server validates all moves - this is just for UI.
 */
export function canPlayCard(state: GameState, card: Card): boolean {
  const top = state.discardPile[state.discardPile.length - 1];
  if (!top) return true;

  // Wilds always playable
  if (card.value === Action.WILD || card.value === Action.WILD_DRAW_4) {
    return true;
  }

  // If top is wild, only color match matters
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
