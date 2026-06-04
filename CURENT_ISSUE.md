Implement multiplayer room support and responsive multi-player UNO table layout.

IMPORTANT:
- keep existing architecture
- extend current implementation only
- do not rewrite completed phases
- keep frontend/backend synchronized
- fully runnable
- minimal focused changes only

New multiplayer requirements:

Room system:
- room creator can select max players
- supported player count:
  - minimum: 2
  - maximum: 6
- room waits until selected player count joins
- game starts automatically when room is full

Backend changes:
- update room model/types to support maxPlayers
- create_room event should accept maxPlayers
- validate:
  - min 2
  - max 6
- prevent joining full rooms
- emit proper room/player updates
- initialize game for all joined players
- update turn logic for multiplayer rotation

Frontend changes:
- create room UI should include player count selector
- show:
  - current players
  - max players
  - waiting players
- improve waiting room/lobby UI

Game UI requirements:
- support dynamic player layouts for:
  - 2 players
  - 3 players
  - 4 players
  - 5 players
  - 6 players

Layout expectations:
- current player hand always at bottom
- other players positioned around table dynamically
- cards should remain visually aligned
- no overlapping broken layouts
- responsive spacing
- centered game board maintained

Examples:
2 players:
- top + bottom

3 players:
- top + bottom + left/right

4 players:
- top + bottom + left + right

5-6 players:
- evenly distributed around board

Opponent UI:
- show hidden card backs only
- show player name
- show card count
- highlight current turn player

Current player UI:
- maintain playable card highlighting
- keep layout stable
- horizontal scrolling if needed

Ensure:
- multiplayer turn rotation works correctly
- special cards work in multiplayer
- room flow still works
- frontend updates after socket events
- no TypeScript errors
- no unnecessary package additions

Use existing:
- socket architecture
- room flow
- current game engine
- existing components/types

Also:
- improve responsive CSS/layout structure
- avoid hardcoded 2-player assumptions
- keep components modular and reusable

Explain:
- multiplayer layout strategy
- turn rotation logic
- room lifecycle changes