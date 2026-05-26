import { describe, it, expect } from "vitest";
import { drawFromDeck } from "../../src/game/engine/deck/drawFromDeck";
import { generateDeck } from "../../src/game/engine/deck/generateDeck";

describe("drawFromDeck", () => {
  it("should draw correct number of cards", () => {
    const deck = generateDeck();
    const result = drawFromDeck(deck, 7);
    expect(result.drawn).toHaveLength(7);
  });

  it("should return remaining deck with correct count", () => {
    const deck = generateDeck();
    const result = drawFromDeck(deck, 7);
    expect(result.remaining).toHaveLength(101);
  });

  it("should not mutate original deck", () => {
    const deck = generateDeck();
    const originalLength = deck.length;
    const originalFirstCard = deck[0];

    drawFromDeck(deck, 5);

    expect(deck).toHaveLength(originalLength);
    expect(deck[0]).toEqual(originalFirstCard);
  });

  it("should draw from the top of the deck", () => {
    const deck = generateDeck();
    const result = drawFromDeck(deck, 3);

    expect(result.drawn[0]).toEqual(deck[0]);
    expect(result.drawn[1]).toEqual(deck[1]);
    expect(result.drawn[2]).toEqual(deck[2]);
  });

  it("should leave correct cards in remaining deck", () => {
    const deck = generateDeck();
    const result = drawFromDeck(deck, 3);

    expect(result.remaining[0]).toEqual(deck[3]);
    expect(result.remaining[1]).toEqual(deck[4]);
  });

  it("should handle drawing entire deck", () => {
    const deck = generateDeck();
    const result = drawFromDeck(deck, 108);

    expect(result.drawn).toHaveLength(108);
    expect(result.remaining).toHaveLength(0);
  });

  it("should handle drawing more cards than available", () => {
    const deck = generateDeck();
    const result = drawFromDeck(deck, 150);

    expect(result.drawn).toHaveLength(108);
    expect(result.remaining).toHaveLength(0);
  });

  it("should handle drawing zero cards", () => {
    const deck = generateDeck();
    const result = drawFromDeck(deck, 0);

    expect(result.drawn).toHaveLength(0);
    expect(result.remaining).toHaveLength(108);
  });
});
