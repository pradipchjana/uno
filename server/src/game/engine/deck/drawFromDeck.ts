import { Card } from "../../models/Card";

export interface DrawResult {
  drawn: Card[];
  remaining: Card[];
}

/**
 * Draws cards from the top of the deck.
 * Returns the drawn cards and the remaining deck without mutating the input.
 *
 * @param deck - The deck to draw from
 * @param count - Number of cards to draw
 * @returns Object with drawn cards and remaining deck
 */
export function drawFromDeck(deck: Card[], count: number): DrawResult {
  const drawn = deck.slice(0, count);
  const remaining = deck.slice(count);

  return {
    drawn,
    remaining,
  };
}
