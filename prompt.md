# UNO Multiplayer Game — Copilot Boilerplate

## Project Goal

Build a real-time 2-player UNO game using a clean, extensible, and testable architecture.

The game should support:
- Room creation
- Joining rooms
- Turn-based gameplay
- Drawing cards
- Playing valid cards
- Win detection
- Real-time synchronization

The architecture must allow easy addition of future features such as:
- More UNO rules
- AI players
- Matchmaking
- Spectators
- Reconnect support
- Persistence
- Rankings
- Multiplayer scaling

---

# Tech Stack

## Frontend
- React
- TypeScript
- Vite
- Socket.IO Client
- React state hooks (`useState`, `useEffect`)

## Backend
- Node.js
- TypeScript
- Express
- Socket.IO

## Testing
- Vitest

---

# Architecture Principles

- Server authoritative architecture
- Frontend should NEVER validate game rules
- Frontend only renders state and sends actions
- Backend validates and applies all game logic
- Keep game engine independent from Socket.IO
- Keep business logic independent from transport layer
- Use service-oriented architecture
- Use modular and extensible folder structure
- Prefer pure functions for rules and engine logic
- Avoid tight coupling
- Keep socket handlers thin
- Use TypeScript everywhere
- Strong typing is required
- Keep functions small and focused
- Avoid giant files
- Avoid over engineering

---

# System Architecture

```txt
Frontend (React)
      |
 Socket.IO
      |
Backend Server
      |
Socket Handlers
      |
Game Services
      |
Game Engine
      |
Room State Store
```

---

# Backend Folder Structure

```txt
server/
├── src/
│
├── socket/
│   ├── handlers/
│   │   ├── createRoom.ts
│   │   ├── joinRoom.ts
│   │   ├── playCard.ts
│   │   ├── drawCard.ts
│   │   └── endTurn.ts
│   │
│   └── socketServer.ts
│
├── game/
│   ├── engine/
│   │   ├── rules/
│   │   │   ├── canPlayCard.ts
│   │   │   ├── applyCardEffect.ts
│   │   │   ├── validateMove.ts
│   │   │   └── checkWinner.ts
│   │   │
│   │   ├── deck/
│   │   │   ├── generateDeck.ts
│   │   │   ├── shuffleDeck.ts
│   │   │   └── drawFromDeck.ts
│   │   │
│   │   ├── turns/
│   │   │   ├── nextTurn.ts
│   │   │   └── reverseDirection.ts
│   │   │
│   │   └── gameEngine.ts
│   │
│   ├── services/
│   │   ├── gameService.ts
│   │   └── roomService.ts
│   │
│   ├── models/
│   │   ├── Card.ts
│   │   ├── Player.ts
│   │   ├── Room.ts
│   │   └── GameState.ts
│   │
│   └── rooms/
│       └── roomStore.ts
│
├── types/
│   ├── events.ts
│   └── socket.ts
│
├── tests/
│   ├── rules/
│   ├── engine/
│   └── services/
│
└── server.ts
```

---

# Frontend Folder Structure

```txt
client/
├── src/
│
├── components/
│   ├── Card.tsx
│   ├── Hand.tsx
│   ├── GameBoard.tsx
│   ├── DrawPile.tsx
│   ├── TurnIndicator.tsx
│   └── PlayerInfo.tsx
│
├── pages/
│   ├── Lobby.tsx
│   └── Game.tsx
│
├── socket/
│   └── socket.ts
│
├── hooks/
│   └── useSocketEvents.ts
│
├── services/
│   └── gameApi.ts
│
├── types/
│   └── game.ts
│
└── App.tsx
```

---

# Game Rules (Initial Version)

Implement only:

- Number cards
- Skip cards
- Reverse cards
- Draw 2 cards

Skip:
- Stacking rules
- Wild cards
- UNO penalty
- Challenge draw 4
- Advanced house rules

---

# Core Game Flow

1. Player creates room
2. Second player joins room
3. Server generates deck
4. Server distributes 7 cards each
5. Server selects starting card
6. Current player plays or draws
7. Server validates move
8. Server updates game state
9. Server broadcasts updated state
10. Turn shifts
11. Repeat until winner detected

---

# Important Rules

- Match by color
- Match by number
- Match by action type
- Wild cards always playable
- Server validates all moves
- Invalid moves should return error events

---

# State Management Rules

- Keep all active game state in memory
- Use `Map<string, GameState>` for room storage
- Do not use database initially
- Centralize state updates
- Avoid mutating state everywhere
- Frontend state should stay minimal
- Frontend mainly mirrors server state

---

# Event-Driven Design

Use action-based flow.

GOOD:

```ts
handlePlayerAction({
  type: "PLAY_CARD",
  payload: {}
});
```

BAD:

```ts
playCard();
nextTurn();
broadcast();
```

---

# Socket Events

## Client → Server

```txt
create_room
join_room
play_card
draw_card
end_turn
```

## Server → Client

```txt
room_created
player_joined
game_started
game_updated
invalid_move
player_won
error
```

---

# API Requirements

Minimal REST API only.

Endpoints:

```txt
GET /health
POST /room/create
```

Everything else should use Socket.IO.

---

# Game Engine Requirements

The game engine must:
- Be independent from Socket.IO
- Be independent from React
- Be reusable
- Be testable
- Use pure functions where possible

Preferred style:

```ts
const updatedState = playCard(
  gameState,
  playerId,
  cardId
);
```

NOT:

```ts
socket.emit(...);
```

inside engine logic.

---

# Frontend State Rules

Use:
- `useState`
- `useEffect`

Avoid introducing complex frontend state libraries initially.

Frontend responsibility:
- render state
- send socket events
- listen for server updates

Example flow:

```txt
socket event
    ↓
setGameState(updatedState)
    ↓
React re-render
```

---

# Testing Requirements

Write unit tests for:
- canPlayCard()
- drawCard()
- nextTurn()
- applyCardEffect()
- checkWinner()

Do NOT focus heavily on:
- frontend tests
- socket tests
- e2e tests

Prefer:
- pure function testing
- isolated engine testing

---

# Code Quality Rules

- Single responsibility principle
- Small focused functions
- Avoid giant files
- Avoid deeply nested logic
- Prefer composition over inheritance
- Keep business logic outside socket handlers
- Strong typing required
- Keep naming clear and consistent
- Avoid magic values
- Use enums/constants where appropriate

---

# Copilot Instructions

When generating code:
- Follow modular architecture
- Keep files small
- Use TypeScript interfaces
- Prefer readability over cleverness
- Avoid unnecessary abstractions
- Avoid premature optimization
- Write reusable logic
- Keep engine functions pure where possible
- Explain important logic with comments

---

# Development Order

## Phase 1
- Types
- Deck generation
- Shuffle logic
- Draw logic

## Phase 2
- Room management
- Socket connection
- Join room flow

## Phase 3
- Play card validation
- Turn system
- Win detection

## Phase 4
- Frontend rendering
- Real-time updates
- UX improvements

## Phase 5
- Tests
- Refactoring
- Feature extensions

---

# Initial Goal

Complete a playable version with:
- 2 players
- Real-time sync
- Card draw
- Card play
- Turn switching
- Winner detection

Do not optimize prematurely.
Focus on correctness, modularity, and clean architecture first.