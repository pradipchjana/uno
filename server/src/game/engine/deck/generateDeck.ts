import { Card, Color, Action } from "../../models/Card";

/**
 * Generates a standard UNO deck with 108 cards.
 * Each card has a unique ID.
 *
 * Distribution:
 * - Number cards: 0 once per color (4), 1-9 twice per color (72)
 * - Action cards: SKIP, REVERSE, DRAW_2 twice per color (24)
 * - Wild cards: WILD (4), WILD_DRAW_4 (4)
 * Total: 108 cards
 */
export function generateDeck(): Card[] {
  const cards: Card[] = [];
  let cardId = 0;

  const colors = [Color.RED, Color.BLUE, Color.GREEN, Color.YELLOW];
  const actionCards = [Action.SKIP, Action.REVERSE, Action.DRAW_2];

  // Generate number cards (0-9)
  for (const color of colors) {
    // 0 appears once per color
    cards.push({
      id: `card_${cardId++}`,
      color,
      value: 0,
    });

    // 1-9 appear twice per color
    for (let num = 1; num <= 9; num++) {
      for (let i = 0; i < 2; i++) {
        cards.push({
          id: `card_${cardId++}`,
          color,
          value: num,
        });
      }
    }
  }

  // Generate action cards (each appears twice per color)
  for (const color of colors) {
    for (const action of actionCards) {
      for (let i = 0; i < 2; i++) {
        cards.push({
          id: `card_${cardId++}`,
          color,
          value: action,
        });
      }
    }
  }

  // Generate wild cards (4 WILD, 4 WILD_DRAW_4)
  // Wild cards use Color.RED as placeholder (they're actually colorless)
  for (let i = 0; i < 4; i++) {
    cards.push({
      id: `card_${cardId++}`,
      color: Color.RED,
      value: Action.WILD,
    });
  }

  for (let i = 0; i < 4; i++) {
    cards.push({
      id: `card_${cardId++}`,
      color: Color.RED,
      value: Action.WILD_DRAW_4,
    });
  }

  return cards;
}
