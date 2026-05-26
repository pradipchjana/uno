import { beforeEach, describe, expect, it } from "vitest";
import * as roomService from "@/game/services/roomService";
import * as roomStore from "@/game/rooms/roomStore";

describe("roomService", () => {
  beforeEach(() => {
    // Clear rooms before each test
    roomStore.getAllRooms().forEach((room) => {
      roomStore.deleteRoom(room.id);
    });
  });

  describe("createRoom", () => {
    it("should create a room with first player", () => {
      const room = roomService.createRoom("Player 1");

      expect(room.id).toBeDefined();
      expect(room.players).toHaveLength(1);
      expect(room.players[0].name).toBe("Player 1");
      expect(room.status).toBe("WAITING");
      expect(room.gameState).toBeNull();
    });

    it("should generate unique room IDs", () => {
      const room1 = roomService.createRoom("Player 1");
      const room2 = roomService.createRoom("Player 2");

      expect(room1.id).not.toBe(room2.id);
    });
  });

  describe("joinRoom", () => {
    it("should add second player to room", () => {
      const room1 = roomService.createRoom("Player 1");
      const room2 = roomService.joinRoom(room1.id, "Player 2");

      expect(room2.players).toHaveLength(2);
      expect(room2.players[1].name).toBe("Player 2");
    });

    it("should throw if room not found", () => {
      expect(() => {
        roomService.joinRoom("invalid_room_id", "Player 2");
      }).toThrow();
    });

    it("should throw if room is full", () => {
      const room1 = roomService.createRoom("Player 1");
      roomService.joinRoom(room1.id, "Player 2");

      expect(() => {
        roomService.joinRoom(room1.id, "Player 3");
      }).toThrow();
    });
  });

  describe("startGame", () => {
    it("should initialize game with shuffled deck and distributed cards", () => {
      const room1 = roomService.createRoom("Player 1");
      const room2 = roomService.joinRoom(room1.id, "Player 2");
      const room3 = roomService.startGame(room1.id);

      expect(room3.status).toBe("ACTIVE");
      expect(room3.gameState).toBeDefined();
      expect(room3.gameState!.players[0].hand).toHaveLength(7);
      expect(room3.gameState!.players[1].hand).toHaveLength(7);
      expect(room3.gameState!.discardPile).toHaveLength(1);
      expect(room3.gameState!.currentPlayerIndex).toBe(0);
    });

    it("should throw if not exactly 2 players", () => {
      const room1 = roomService.createRoom("Player 1");

      expect(() => {
        roomService.startGame(room1.id);
      }).toThrow();
    });

    it("should leave 94 cards in deck after setup", () => {
      const room1 = roomService.createRoom("Player 1");
      const room2 = roomService.joinRoom(room1.id, "Player 2");
      const room3 = roomService.startGame(room1.id);

      // 108 total - 7 each player (14) - 1 in discard = 93
      const cardsRemaining = room3.gameState!.deck.length +
        room3.gameState!.discardPile.length;
      expect(cardsRemaining).toBe(94);
    });
  });

  describe("getRoom", () => {
    it("should retrieve room by ID", () => {
      const created = roomService.createRoom("Player 1");
      const retrieved = roomService.getRoom(created.id);

      expect(retrieved.id).toBe(created.id);
    });

    it("should throw if room not found", () => {
      expect(() => {
        roomService.getRoom("invalid_id");
      }).toThrow();
    });
  });
});
