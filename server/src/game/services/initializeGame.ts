import { GameState } from "../models/GameState";
import { Player } from "../models/Player";
import { Card } from "../models/Card";
import { generateDeck } from "../engine/deck/generateDeck";
import { shuffleDeck } from "../engine/deck/shuffleDeck";
import { drawFromDeck } from "../engine/deck/drawFromDeck";

const CARDS_PER_PLAYER = 7;

/**
 * Initializes a new game with shuffled deck and distributed cards.
 * Returns GameState ready for play.
 */
export function initializeGame(players: Player[]): GameState {
  // Generate and shuffle deck
  let deck = generateDeck();
  deck = shuffleDeck(deck);

  // Draw starting card for discard pile
  const discardResult = drawFromDeck(deck, 1);
  deck = discardResult.remaining;
  const discardPile: Card[] = discardResult.drawn;

  // Distribute cards to each player
  const playersWithCards = players.map((player) => {
    const drawResult = drawFromDeck(deck, CARDS_PER_PLAYER);
    deck = drawResult.remaining;
    return {
      ...player,
      hand: drawResult.drawn,
    };
  });

  return {
    players: playersWithCards,
    currentPlayerIndex: 0,
    deck,
    discardPile,
    direction: 1,
    winner: null,
  };
}
