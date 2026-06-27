import http from 'http';
import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/db.js';
import socketService from './services/socketService.js';
import presenceService from './services/presenceService.js';
import { registerChatHandlers } from './sockets/chatHandler.js';

// Initialize env configurations
dotenv.config();

// Connect to Database
connectDB();

// Reset presence details in DB on startup (cleans up stale connections)
presenceService.clearAllPresence();

// Wrap Express in HTTP Server for Socket.io integration
const server = http.createServer(app);

// Initialize Socket Service
const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  credentials: true
};
const io = socketService.init(server, corsOptions);

// Wire Socket.io event triggers
io.on('connection', (socket) => {
  registerChatHandlers(io, socket);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`[+] Server bootstrap complete. Listening on port ${PORT}`);
});
