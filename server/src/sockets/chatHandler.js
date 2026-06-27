import presenceService from '../services/presenceService.js';
import Message from '../models/Message.js';

export const registerChatHandlers = (io, socket) => {
  console.log(`[i] Socket connected: ${socket.id}`);

  // 1. User Registration / Presence Lifecycle
  socket.on('register_user', async ({ username }) => {
    if (!username) return;

    // Register user connection mapping
    const user = await presenceService.userConnected(username, socket.id);
    if (user) {
      socket.emit('registration_success', { username: user.username });

      // Get all online users and broadcast updated list to everyone
      const onlineUsers = await presenceService.getOnlineUsers();
      io.emit('user_presence_change', onlineUsers);
      console.log(`[+] User registered: ${username} (${socket.id})`);
    } else {
      socket.emit('error_message', 'Could not register user. Please choose another username.');
    }
  });

  // 2. Room Joining Lifecycle
  socket.on('join_room', async ({ roomId }) => {
    const username = presenceService.getUsername(socket.id);
    if (!username || !roomId) return;

    try {
      // Leave all other rooms first (excluding the user's socket ID room)
      const currentRooms = Array.from(socket.rooms);
      currentRooms.forEach((room) => {
        if (room !== socket.id) {
          socket.leave(room);
          socket.to(room).emit('user_left_room', { username, roomId: room });
        }
      });

      // Join the new room
      socket.join(roomId);
      console.log(`[+] User "${username}" joined room ${roomId}`);

      // Confirm join back to the user
      socket.emit('room_joined', { roomId });

      // Notify other members of the room
      socket.to(roomId).emit('user_joined_room', { username, roomId });
    } catch (error) {
      console.error(`Error joining room: ${error.message}`);
    }
  });

  // 3. Room Leaving Lifecycle
  socket.on('leave_room', async ({ roomId }) => {
    const username = presenceService.getUsername(socket.id);
    if (!username || !roomId) return;

    socket.leave(roomId);
    socket.to(roomId).emit('user_left_room', { username, roomId });
    console.log(`[-] User "${username}" left room ${roomId}`);
  });

  // 4. Message Transmission and Persistence
  socket.on('send_message', async ({ roomId, content }) => {
    const username = presenceService.getUsername(socket.id);
    if (!username || !roomId || !content) return;

    try {
      // Save message to MongoDB
      const newMessage = new Message({
        roomId,
        sender: username,
        content
      });
      await newMessage.save();

      // Emit structured message to everyone in the room (including sender)
      io.to(roomId).emit('receive_message', newMessage);
    } catch (error) {
      console.error(`Error saving or emitting message: ${error.message}`);
      socket.emit('error_message', 'Failed to persist/send message.');
    }
  });

  // 5. Typing Indicators
  socket.on('typing', ({ roomId, isTyping }) => {
    const username = presenceService.getUsername(socket.id);
    if (!username || !roomId) return;

    // Send typing notification to everyone else in the room
    socket.to(roomId).emit('user_typing', { username, isTyping, roomId });
  });

  // 6. Socket Disconnection Lifecycle
  socket.on('disconnect', () => {
    const username = presenceService.getUsername(socket.id);
    console.log(`[i] Socket disconnected: ${socket.id}`);

    if (username) {
      // 3-second debounce delay to accommodate quick refreshes or spotty connections
      setTimeout(async () => {
        // Run disconnection cleanup
        const activeUserRecord = await presenceService.userDisconnected(socket.id);

        if (activeUserRecord) {
          console.log(`[-] User offline: ${username}`);
          const onlineUsers = await presenceService.getOnlineUsers();
          io.emit('user_presence_change', onlineUsers);
        }
      }, 3000);
    }
  });
};
