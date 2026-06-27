import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';

const SocketContext = createContext(null);

// In development, Vite proxy handles REST api, but socket needs direct connection or proxy configuration.
// We point it to http://localhost:5000 in dev.
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [username, setUsername] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [currentRoomId, setCurrentRoomId] = useState(null);
  const [roomMessages, setRoomMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState({});
  const [error, setError] = useState('');

  // Keep a mutable ref of currentRoomId for socket closure listeners
  const currentRoomIdRef = useRef(null);
  useEffect(() => {
    currentRoomIdRef.current = currentRoomId;
  }, [currentRoomId]);

  useEffect(() => {
    // Instantiate Socket connection with credentials enabled
    const socketInstance = io(SOCKET_URL, {
      autoConnect: false,
      withCredentials: true
    });

    setSocket(socketInstance);

    socketInstance.on('connect', () => {
      setIsConnected(true);
      setError('');
    });

    socketInstance.on('disconnect', () => {
      setIsConnected(false);
      setIsRegistered(false);
    });

    socketInstance.on('connect_error', (err) => {
      console.error('[Socket Error]: Connection failed', err.message);
      setError('Server disconnected. Attempting to reconnect...');
    });

    socketInstance.on('registration_success', ({ username }) => {
      setUsername(username);
      setIsRegistered(true);
      setError('');
    });

    socketInstance.on('user_presence_change', (users) => {
      setOnlineUsers(users);
    });

    socketInstance.on('room_joined', ({ roomId }) => {
      setCurrentRoomId(roomId);
      setTypingUsers({});
      fetchHistory(roomId);
    });

    socketInstance.on('receive_message', (message) => {
      // Append only if the message is for the current active room
      if (message.roomId === currentRoomIdRef.current) {
        setRoomMessages((prev) => [...prev, message]);
      }
    });

    socketInstance.on('user_typing', ({ username: typingUser, isTyping, roomId }) => {
      if (roomId === currentRoomIdRef.current) {
        setTypingUsers((prev) => {
          const updated = { ...prev };
          if (isTyping) {
            updated[typingUser] = true;
          } else {
            delete updated[typingUser];
          }
          return updated;
        });
      }
    });

    socketInstance.on('user_joined_room', ({ username: joinedUser, roomId }) => {
      if (roomId === currentRoomIdRef.current) {
        setRoomMessages((prev) => [
          ...prev,
          {
            _id: `notice-${Date.now()}-${Math.random()}`,
            roomId,
            sender: 'System',
            content: `${joinedUser} joined the room`,
            isNotice: true,
            createdAt: new Date().toISOString()
          }
        ]);
      }
    });

    socketInstance.on('user_left_room', ({ username: leftUser, roomId }) => {
      if (roomId === currentRoomIdRef.current) {
        setRoomMessages((prev) => [
          ...prev,
          {
            _id: `notice-${Date.now()}-${Math.random()}`,
            roomId,
            sender: 'System',
            content: `${leftUser} left the room`,
            isNotice: true,
            createdAt: new Date().toISOString()
          }
        ]);
        setTypingUsers((prev) => {
          const updated = { ...prev };
          delete updated[leftUser];
          return updated;
        });
      }
    });

    socketInstance.on('error_message', (msg) => {
      setError(msg);
    });

    return () => {
      socketInstance.disconnect();
    };
  }, []);

  const registerUser = (chosenUsername) => {
    if (socket && chosenUsername) {
      if (!socket.connected) {
        socket.connect();
      }
      socket.emit('register_user', { username: chosenUsername });
    }
  };

  const joinRoom = (roomId) => {
    if (socket && roomId) {
      socket.emit('join_room', { roomId });
    }
  };

  const leaveRoom = (roomId) => {
    if (socket && roomId) {
      socket.emit('leave_room', { roomId });
      setCurrentRoomId(null);
      setRoomMessages([]);
    }
  };

  const sendMessage = (content) => {
    if (socket && currentRoomId && content) {
      socket.emit('send_message', { roomId: currentRoomId, content });
    }
  };

  const sendTypingStatus = (isTyping) => {
    if (socket && currentRoomId) {
      socket.emit('typing', { roomId: currentRoomId, isTyping });
    }
  };

  const fetchHistory = async (roomId) => {
    try {
      const res = await fetch(`/api/messages/${roomId}`);
      const result = await res.json();
      if (result.success) {
        setRoomMessages(result.data);
      } else {
        console.error('Failed to load message history:', result.error);
      }
    } catch (err) {
      console.error('REST API error retrieving chat history:', err);
    }
  };

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
        username,
        isRegistered,
        onlineUsers,
        currentRoomId,
        roomMessages,
        typingUsers,
        error,
        setError,
        registerUser,
        joinRoom,
        leaveRoom,
        sendMessage,
        sendTypingStatus
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
