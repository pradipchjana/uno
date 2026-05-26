# UNO Multiplayer Game - Phase 4 Complete

A real-time 2-player UNO game with a React frontend and Node.js/Socket.IO
backend.

## Project Structure

```
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/    # Game UI components
│   │   ├── pages/         # Lobby and Game pages
│   │   ├── socket/        # Socket.IO integration
│   │   ├── types/         # TypeScript types
│   │   └── App.tsx        # Main app component
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
└── server/                # Node.js backend (Express + Socket.IO)
    ├── src/
    │   ├── socket/        # Socket.IO server setup
    │   ├── game/          # Game engine & services
    │   │   ├── engine/    # Card play rules, turn logic
    │   │   ├── models/    # Game data structures
    │   │   ├── services/  # Room & game management
    │   │   └── rooms/     # In-memory room storage
    │   ├── types/         # TypeScript types
    │   └── server.ts      # Express + Socket.IO server
    ├── package.json
    ├── tsconfig.json
    └── tests/             # Unit tests
```

## Features

- ✅ 2-player real-time gameplay
- ✅ Card play validation (color, number, action matching)
- ✅ Special cards (Skip, Reverse, Draw 2, Wild, Wild+Draw4)
- ✅ Turn management with direction changes
- ✅ Winner detection
- ✅ Real-time synchronization via Socket.IO
- ✅ Modern dark-themed UNO-inspired UI
- ✅ Fully typed TypeScript
- ✅ Pure business logic isolated from transport

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Backend Setup

```bash
cd server
npm install
npm run dev
```

The server will start on `http://localhost:4000`

### Frontend Setup (in a new terminal)

```bash
cd client
npm install
npm run dev
```

The client will start on `http://localhost:3000` and open in your browser.

## How to Play

1. **Create Room**: Click "Create Room" and enter your name
2. **Join Room**: Share the Room ID with a friend, they click "Join Room" and
   enter the Room ID + their name
3. **Play**: Once both players join, the game starts automatically
4. **Your Turn**: Click playable cards (highlighted with a glow) to play them,
   or click "Draw" to draw a card
5. **Win**: First player to empty their hand wins!

## Available Commands

### Server

- `npm run dev` - Build and start the server with hot reload
- `npm run build` - Compile TypeScript
- `npm test` - Run tests
- `npm run test:run` - Run tests once
- `npm run lint` - Check TypeScript

### Client

- `npm run dev` - Start Vite dev server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Check TypeScript

## Architecture

### Backend (Game Authority)

- Server-authoritative: all game logic runs on the server
- Socket.IO for real-time communication
- Pure functions for card validation and game rules
- In-memory room storage

### Frontend (Presentation Layer)

- React + TypeScript for UI
- Client-side validation for UX (server is authoritative)
- Socket.IO client for real-time updates
- Dark UNO-themed styling

## Game Rules Implemented

- **Play valid cards**: Must match color, number, or action
- **Skip**: Skips next player
- **Reverse**: In 2-player mode, acts like skip
- **Draw 2**: Next player draws 2 cards and is skipped
- **Wild**: Can be played anytime, player chooses color
- **Wild+Draw 4**: Next player draws 4 cards and is skipped
- **Winner**: First player with empty hand

## Technology Stack

**Frontend**

- React 18
- TypeScript 5
- Vite
- Socket.IO Client 4
- CSS Modules

**Backend**

- Node.js 18+
- Express 4
- Socket.IO 4
- TypeScript 5
- Vitest (tests)

## Next Steps (Future Enhancements)

- [ ] Reconnection support with resume
- [ ] Database persistence (MongoDB)
- [ ] Player stats and rankings
- [ ] Matchmaking service
- [ ] 3-4 player support
- [ ] AI opponent
- [ ] Chat functionality
- [ ] Game replay/spectating
- [ ] Mobile optimization
- [ ] Dark/Light theme toggle

## Testing

Run the test suite to verify game logic:

```bash
cd server
npm test
```

Expected: 33+ tests passing (deck generation, card drawing, game rules, room
management, etc.)

## Troubleshooting

### Cannot connect to server

- Verify server is running on port 4000: `lsof -i :4000`
- Check console for errors
- Try restarting both server and client

### Card won't play

- The server validates all moves
- Check if the card matches color, number, or action
- Wild cards can always be played
- If getting error, check the server console for details

### Game seems stuck

- Refresh the page to reconnect
- Or start a new room

## License

MIT
