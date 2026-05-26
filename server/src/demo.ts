import { initializeGame } from "./game/services/initializeGame";
import { Player } from "./game/models/Player";
import { drawCard, playCard } from "./game/engine/gameEngine";
import { GameState } from "./game/models/GameState";

function makePlayer(id: string, name: string): Player {
  return { id, name, hand: [] };
}

function logState(state: GameState) {
  const cur = state.players[state.currentPlayerIndex];
  console.log(
    `Current: ${cur.name} (${cur.id}) - hand sizes: ${
      state.players.map((p) => p.hand.length).join(",")
    }`,
  );
}

async function runDemo() {
  const p1 = makePlayer("p1", "Alice");
  const p2 = makePlayer("p2", "Bob");

  let state = initializeGame([p1, p2]);
  console.log("Game started");
  logState(state);

  let turns = 0;
  while (!state.winner && turns < 200) {
    const current = state.players[state.currentPlayerIndex];
    // find playable card
    const card = current.hand.find((c) => {
      try {
        return require("./game/engine/canPlayCard").canPlayCard(state, c);
      } catch {
        return false;
      }
    });

    if (card) {
      console.log(`${current.name} plays ${card.id} (${card.value})`);
      state = playCard(state, current.id, card.id);
    } else {
      console.log(`${current.name} draws a card`);
      state = drawCard(state, current.id, 1);
      state = {
        ...state,
        currentPlayerIndex: (state.currentPlayerIndex + 1) %
          state.players.length,
      } as GameState;
    }

    logState(state);
    turns++;
  }

  if (state.winner) {
    console.log(`Winner: ${state.winner}`);
  } else {
    console.log("No winner in demo");
  }
}

runDemo().catch((err) => console.error(err));
