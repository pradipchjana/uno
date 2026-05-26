import { describe, it, expect } from "vitest";
import { generateDeck } from "../../src/game/engine/deck/generateDeck";
import { Color, Action } from "../../src/game/models/Card";

describe("generateDeck", () => {
  it("should generate exactly 108 cards", () => {
    const deck = generateDeck();
    expect(deck).toHaveLength(108);
  });

  it("should generate unique card IDs", () => {
    const deck = generateDeck();
    const ids = new Set(deck.map((card) => card.id));
    expect(ids.size).toBe(108);
  });

  it("should have correct number of number cards", () => {
    const deck = generateDeck();
    const numberCards = deck.filter((card) => typeof card.value === "number");
    // 4 colors × (1 zero + 2×9 ones through nines) = 4 × (1 + 18) = 76
    expect(numberCards).toHaveLength(76);
  });

  it("should have correct number of action cards", () => {
    const deck = generateDeck();
    const actionCards = deck.filter(
      (card) =>
        card.value === Action.SKIP ||
        card.value === Action.REVERSE ||
        card.value === Action.DRAW_2
    );
    // 4 colors × 3 actions × 2 each = 24
    expect(actionCards).toHaveLength(24);
  });

  it("should have correct number of wild cards", () => {
    const deck = generateDeck();
    const wildCards = deck.filter(
      (card) => card.value === Action.WILD || card.value === Action.WILD_DRAW_4
    );
    // 4 WILD + 4 WILD_DRAW_4 = 8
    expect(wildCards).toHaveLength(8);
  });

  it("should have 4 cards of each number per color", () => {
    const deck = generateDeck();
    for (const color of [Color.RED, Color.BLUE, Color.GREEN, Color.YELLOW]) {
      for (let num = 1; num <= 9; num++) {
        const cardsWithNumber = deck.filter(
          (card) => card.color === color && card.value === num
        );
        expect(cardsWithNumber).toHaveLength(2);
      }
    }
  });

  it("should have 1 zero card per color", () => {
    const deck = generateDeck();
    for (const color of [Color.RED, Color.BLUE, Color.GREEN, Color.YELLOW]) {
      const zeroCards = deck.filter(
        (card) => card.color === color && card.value === 0
      );
      expect(zeroCards).toHaveLength(1);
    }
  });

  it("should have 2 of each action card per color", () => {
    const deck = generateDeck();
    for (const color of [Color.RED, Color.BLUE, Color.GREEN, Color.YELLOW]) {
      for (const action of [Action.SKIP, Action.REVERSE, Action.DRAW_2]) {
        const actionCardsOfType = deck.filter(
          (card) => card.color === color && card.value === action
        );
        expect(actionCardsOfType).toHaveLength(2);
      }
    }
  });

  it("should contain all four colors in number and action cards", () => {
    const deck = generateDeck();
    const colors = new Set(
      deck
        .filter((card) => typeof card.value === "number")
        .map((card) => card.color)
    );
    expect(colors.size).toBe(4);
    expect(colors).toContain(Color.RED);
    expect(colors).toContain(Color.BLUE);
    expect(colors).toContain(Color.GREEN);
    expect(colors).toContain(Color.YELLOW);
  });
});
