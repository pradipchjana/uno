import express, { Request, Response } from "express";
import http from "http";
import * as roomService from "./game/services/roomService";
import setupSocketServer from "./socket/socketServer";

const app = express();
const httpServer = http.createServer(app);
const PORT = process.env.PORT || 4000;

app.use(express.json());

// Setup Socket.IO
setupSocketServer(httpServer);

/**
 * Health check endpoint
 */
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "ok" });
});

/**
 * Create room endpoint
 */
app.post("/room/create", (req: Request, res: Response) => {
  try {
    const { playerName } = req.body;

    if (!playerName) {
      res.status(400).json({ error: "playerName is required" });
      return;
    }

    const room = roomService.createRoom(playerName);
    res.status(201).json(room);
  } catch (error) {
    res.status(500).json({ error: "Failed to create room" });
  }
});

httpServer.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
