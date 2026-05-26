import { Card } from "../../models/Card";

/**
 * Shuffles a deck using Fisher-Yates algorithm.
 * Returns a new shuffled array without mutating the input.
 *
 * @param deck - The deck to shuffle
 * @returns A new shuffled deck
 */
export function shuffleDeck(deck: Card[]): Card[] {
  const shuffled = [...deck];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }

  return shuffled;
}
