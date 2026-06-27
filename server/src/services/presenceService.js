import User from '../models/User.js';

class PresenceService {
  constructor() {
    // In-memory mapping of socketId -> username for rapid access during socket cycles
    this.socketToUserMap = new Map();
  }

  async userConnected(username, socketId) {
    this.socketToUserMap.set(socketId, username);
    try {
      // Find user, update active socketId and set status to online
      const user = await User.findOneAndUpdate(
        { username },
        { status: 'online', socketId, lastActiveAt: new Date() },
        { new: true, upsert: true }
      );
      return user;
    } catch (error) {
      console.error(`Error registering user connection: ${error.message}`);
      return null;
    }
  }

  async userDisconnected(socketId) {
    const username = this.socketToUserMap.get(socketId);
    if (!username) return null;

    this.socketToUserMap.delete(socketId);
    try {
      // Update DB to mark user offline
      const user = await User.findOneAndUpdate(
        { socketId },
        { status: 'offline', socketId: null, lastActiveAt: new Date() },
        { new: true }
      );
      return user;
    } catch (error) {
      console.error(`Error marking user disconnected: ${error.message}`);
      return null;
    }
  }

  getUsername(socketId) {
    return this.socketToUserMap.get(socketId);
  }

  async getOnlineUsers() {
    try {
      return await User.find({ status: 'online' }).select('username status lastActiveAt');
    } catch (error) {
      console.error(`Error fetching online users: ${error.message}`);
      return [];
    }
  }

  async clearAllPresence() {
    // On server start, reset any lingering active sockets
    try {
      await User.updateMany({}, { status: 'offline', socketId: null });
      this.socketToUserMap.clear();
      console.log('[+] Reset all user presence states in database');
    } catch (error) {
      console.error(`Error clearing presence states: ${error.message}`);
    }
  }
}

export default new PresenceService();
