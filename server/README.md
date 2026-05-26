# UNO Game Server - Phase 2

## Setup

```bash
cd server
npm install
```

## Development

```bash
npm run dev
```

Starts the server on http://localhost:3000

## Testing

```bash
npm test              # Watch mode
npm run test:run      # Single run
```

## API Endpoints (Phase 2)

### Health Check
```
GET /health
```

Response:
```json
{ "status": "ok" }
```

### Create Room
```
POST /room/create
Content-Type: application/json

{
  "playerName": "Alice"
}
```

Response:
```json
{
  "id": "room_1234567890_abc123",
  "players": [
    {
      "id": "player_1234567890_xyz789",
      "name": "Alice",
      "hand": []
    }
  ],
  "gameState": null,
  "status": "WAITING",
  "createdAt": 1234567890000
}
```

## Architecture

- `src/game/models/` — Data structures (Card, Player, GameState, Room)
- `src/game/engine/deck/` — Pure deck functions (generate, shuffle, draw)
- `src/game/services/` — Business logic (roomService, initializeGame)
- `src/game/rooms/` — In-memory storage (roomStore)
- `src/server.ts` — Express server entry point
- `tests/` — Unit tests with Vitest

## Phase 2 Scope

✅ Room management (create, join, get)
✅ In-memory storage with Map<string, Room>
✅ Game initialization (shuffle deck, deal cards)
✅ Basic REST API (health, create room)
❌ Socket.IO (comes in Phase 3)
❌ Frontend (comes in Phase 4)

## Phase 3 Preview

Socket.IO handlers will be thin and delegate to existing services:
- Socket handlers in `src/socket/handlers/`
- Socket server in `src/socket/socketServer.ts`
- All game logic stays in services
