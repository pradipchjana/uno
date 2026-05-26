import { describe, expect, it } from "vitest";
import { GameState } from "../../src/game/models/GameState";
import { Player } from "../../src/game/models/Player";
import { Action, Card, Color } from "../../src/game/models/Card";
import canPlayCard from "../../src/game/engine/canPlayCard";
import { drawCard, playCard } from "../../src/game/engine/gameEngine";

function makeCard(id: string, color: Color, value: number | Action): Card {
  return { id, color, value };
}

function makePlayer(id: string, name: string, hand: Card[]): Player {
  return { id, name, hand };
}

describe("Game engine basics", () => {
  it("canPlayCard rules", () => {
    const p1 = makePlayer("p1", "A", []);
    const p2 = makePlayer("p2", "B", []);
    const state: GameState = {
      players: [p1, p2],
      currentPlayerIndex: 0,
      deck: [],
      discardPile: [makeCard("top", Color.RED, 5)],
      direction: 1,
      winner: null,
    };

    expect(canPlayCard(state, makeCard("c1", Color.RED, 3))).toBe(true); // same color
    expect(canPlayCard(state, makeCard("c2", Color.BLUE, 5))).toBe(true); // same number
    expect(canPlayCard(state, makeCard("c3", Color.BLUE, Action.SKIP))).toBe(
      false,
    );
    expect(canPlayCard(state, makeCard("wild", Color.RED, Action.WILD))).toBe(
      true,
    );
  });

  it("playCard enforces turn and advances on number play", () => {
    const card = makeCard("card1", Color.RED, 7);
    const p1 = makePlayer("p1", "A", [card]);
    const p2 = makePlayer("p2", "B", []);
    const state: GameState = {
      players: [p1, p2],
      currentPlayerIndex: 0,
      deck: [],
      discardPile: [makeCard("top", Color.RED, 9)],
      direction: 1,
      winner: null,
    };

    // wrong player
    expect(() => playCard(state, "p2", "card1")).toThrow();

    const after = playCard(state, "p1", "card1");
    expect(after.players[0].hand.length).toBe(0);
    expect(after.currentPlayerIndex).toBe(1);
  });

  it("skip card skips next player", () => {
    const skip = makeCard("s1", Color.RED, Action.SKIP);
    const p1 = makePlayer("p1", "A", [skip]);
    const p2 = makePlayer("p2", "B", []);
    const state: GameState = {
      players: [p1, p2],
      currentPlayerIndex: 0,
      deck: [],
      discardPile: [makeCard("top", Color.RED, 3)],
      direction: 1,
      winner: null,
    };

    const after = playCard(state, "p1", "s1");
    // in 2-player skip will move past the other player back to p1
    expect(after.currentPlayerIndex).toBe(0);
  });

  it("draw2 makes next player draw and skip", () => {
    const d2 = makeCard("d2", Color.RED, Action.DRAW_2);
    const p1 = makePlayer("p1", "A", [d2]);
    const drawn1 = makeCard("x1", Color.BLUE, 1);
    const drawn2 = makeCard("x2", Color.GREEN, 2);
    const p2 = makePlayer("p2", "B", []);
    const state: GameState = {
      players: [p1, p2],
      currentPlayerIndex: 0,
      deck: [drawn1, drawn2],
      discardPile: [makeCard("top", Color.RED, 3)],
      direction: 1,
      winner: null,
    };

    const after = playCard(state, "p1", "d2");
    // p2 should have drawn 2
    expect(after.players[1].hand.length).toBe(2);
    // turn should be back to p1 (skipped)
    expect(after.currentPlayerIndex).toBe(0);
    // deck should be empty
    expect(after.deck.length).toBe(0);
  });

  it("reverse in 2-player acts like skip (player plays again)", () => {
    const rev = makeCard("r1", Color.RED, Action.REVERSE);
    const p1 = makePlayer("p1", "A", [rev]);
    const p2 = makePlayer("p2", "B", []);
    const state: GameState = {
      players: [p1, p2],
      currentPlayerIndex: 0,
      deck: [],
      discardPile: [makeCard("top", Color.RED, 3)],
      direction: 1,
      winner: null,
    };

    const after = playCard(state, "p1", "r1");
    expect(after.currentPlayerIndex).toBe(0);
  });

  it("detects winner when hand empty", () => {
    const c = makeCard("c1", Color.RED, 1);
    const p1 = makePlayer("p1", "A", [c]);
    const p2 = makePlayer("p2", "B", []);
    const state: GameState = {
      players: [p1, p2],
      currentPlayerIndex: 0,
      deck: [],
      discardPile: [makeCard("top", Color.RED, 9)],
      direction: 1,
      winner: null,
    };

    const after = playCard(state, "p1", "c1");
    expect(after.winner).toBe("p1");
  });
});
