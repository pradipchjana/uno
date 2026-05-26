import { Socket } from "socket.io";

export interface SocketData {
  playerId?: string;
  roomId?: string;
}

export interface CustomSocket extends Socket<any, any, any, SocketData> {
  data: SocketData;
}
