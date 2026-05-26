import { Action, Card, Color } from "../models/Card";
import { GameState } from "../models/GameState";
import { drawFromDeck } from "./deck/drawFromDeck";

interface ApplyOptions {
  chosenColor?: Color;
}

export function applyCardEffect(
  state: GameState,
  playedCard: Card,
  options: ApplyOptions = {},
): GameState {
  const { chosenColor } = options;
  const players = state.players.map((p) => ({ ...p, hand: [...p.hand] }));
  const currentPlayer = players[state.currentPlayerIndex];

  // Remove card from current player's hand (by id)
  const cardIndex = currentPlayer.hand.findIndex((c) => c.id === playedCard.id);
  if (cardIndex === -1) {
    throw new Error("Played card not found in player's hand");
  }
  currentPlayer.hand.splice(cardIndex, 1);

  // Prepare the card that'll go on discard (apply chosen color if wild)
  const discardCard: Card = {
    ...playedCard,
    color:
      (playedCard.value === Action.WILD ||
          playedCard.value === Action.WILD_DRAW_4) && options.chosenColor
        ? options.chosenColor
        : playedCard.color,
  };

  let deck = [...state.deck];
  let discardPile = [...state.discardPile, discardCard];
  let direction = state.direction;
  let currentIndex = state.currentPlayerIndex;

  const playersCount = players.length;

  const advance = (by = 1) => {
    currentIndex = (currentIndex + direction * by + playersCount) %
      playersCount;
  };

  // Apply effects
  switch (playedCard.value) {
    case Action.SKIP: {
      // Skip next player
      advance(1); // move to next
      advance(1); // skip them -> move again
      break;
    }

    case Action.REVERSE: {
      if (playersCount === 2) {
        // In 2-player game, reverse acts like skip
        advance(1);
        advance(1);
      } else {
        direction = (direction === 1 ? -1 : 1) as 1 | -1;
        // After reversing, move to the next player in new direction
        advance(1);
      }
      break;
    }

    case Action.DRAW_2: {
      // Next player draws 2 and is skipped
      advance(1);
      const draw = drawFromDeck(deck, 2);
      deck = draw.remaining;
      players[currentIndex].hand.push(...draw.drawn);
      // Skip that player
      advance(1);
      break;
    }

    case Action.WILD_DRAW_4: {
      // Next player draws 4 and is skipped
      advance(1);
      const draw = drawFromDeck(deck, 4);
      deck = draw.remaining;
      players[currentIndex].hand.push(...draw.drawn);
      advance(1);
      break;
    }

    case Action.WILD: {
      // Choose color already applied to discardCard
      advance(1);
      break;
    }

    default: {
      // Number card or other non-effect -> advance one
      advance(1);
      break;
    }
  }

  const newState: GameState = {
    ...state,
    players,
    deck,
    discardPile,
    direction,
    currentPlayerIndex: currentIndex,
  };

  return newState;
}

export default applyCardEffect;
