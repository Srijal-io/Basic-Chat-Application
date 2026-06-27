import { Server } from 'socket.io';

class SocketService {
  constructor() {
    this.io = null;
  }

  init(httpServer, corsOptions) {
    this.io = new Server(httpServer, {
      cors: corsOptions
    });
    console.log('[+] Socket.io server instance initialized');
    return this.io;
  }

  getIO() {
    if (!this.io) {
      throw new Error('Socket.io has not been initialized yet. Run init(server) first.');
    }
    return this.io;
  }

  // Emits real-time event to a specific room, allowing decoupling from controller context
  emitToRoom(roomId, event, data) {
    if (this.io) {
      this.io.to(roomId.toString()).emit(event, data);
    }
  }

  // Broadcasts event to all connected clients
  emitToAll(event, data) {
    if (this.io) {
      this.io.emit(event, data);
    }
  }
}

export default new SocketService();
