import React from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import MessageList from './MessageList.jsx';
import MessageInput from './MessageInput.jsx';
import { Hash, MessageSquare, Terminal } from 'lucide-react';

function ChatWindow() {
  const { currentRoomId, typingUsers, isConnected } = useSocket();

  const getTypingText = () => {
    const users = Object.keys(typingUsers);
    if (users.length === 0) return '';
    if (users.length === 1) return `${users[0]} is typing...`;
    if (users.length === 2) return `${users[0]} and ${users[1]} are typing...`;
    return 'Multiple users are typing...';
  };

  if (!currentRoomId) {
    return (
      <div className="welcome-screen animate-fade">
        <div className="welcome-content">
          <div className="welcome-icon-glow">
            <MessageSquare size={48} className="welcome-icon" />
          </div>
          <h2>Join a Channel</h2>
          <p>
            Select a channel from the sidebar or click the "+" icon to create a new channel. 
            Experience real-time bi-directional messaging powered by Socket.io.
          </p>
          <div className="system-pill">
            <Terminal size={14} />
            <span>Systems Status: {isConnected ? 'ONLINE' : 'OFFLINE'}</span>
          </div>
        </div>
        <style>{`
          .welcome-screen {
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 40px;
            background: rgba(10, 10, 15, 0.1);
          }
          .welcome-content {
            text-align: center;
            max-width: 440px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
          }
          .welcome-icon-glow {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 96px;
            height: 96px;
            border-radius: 28px;
            background: rgba(110, 89, 255, 0.08);
            border: 1px solid rgba(110, 89, 255, 0.15);
            box-shadow: 0 0 30px var(--primary-glow);
            margin-bottom: 8px;
          }
          .welcome-icon {
            color: var(--primary);
          }
          .welcome-content h2 {
            font-size: 1.6rem;
            color: var(--text-main);
            font-weight: 700;
          }
          .welcome-content p {
            font-size: 0.9rem;
            color: var(--text-muted);
            line-height: 1.6;
          }
          .system-pill {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 6px 12px;
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid var(--border-glass);
            border-radius: 20px;
            font-size: 0.75rem;
            color: var(--text-dim);
            font-family: monospace;
          }
        `}</style>
      </div>
    );
  }

  const typingText = getTypingText();

  return (
    <div className="chat-window">
      {/* Active Room Header */}
      <div className="chat-header">
        <Hash size={18} className="header-hash" />
        <span className="header-title">Active Channel</span>
        <span className="connection-badge online">Socket Secure</span>
      </div>

      {/* Messages */}
      <MessageList />

      {/* Typing Indicator */}
      <div className={`typing-indicator-wrapper ${typingText ? 'visible' : ''}`}>
        {typingText && <span className="typing-text">{typingText}</span>}
      </div>

      {/* Input */}
      <MessageInput />

      <style>{`
        .chat-window {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: rgba(10, 10, 15, 0.1);
          position: relative;
        }
        .chat-header {
          height: 64px;
          border-bottom: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          padding: 0 24px;
          gap: 8px;
          background: rgba(15, 15, 25, 0.15);
        }
        .header-hash {
          color: var(--primary);
        }
        .header-title {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 1rem;
          color: var(--text-main);
          flex: 1;
        }
        .connection-badge {
          font-size: 0.7rem;
          padding: 4px 10px;
          border-radius: 12px;
          background: rgba(145, 80, 48, 0.08);
          border: 1px solid rgba(145, 80, 48, 0.15);
          font-weight: 500;
        }
        .connection-badge.online {
          color: var(--presence-online);
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          box-shadow: 0 0 10px rgba(16, 185, 129, 0.15);
        }
        .typing-indicator-wrapper {
          height: 20px;
          padding: 0 24px;
          display: flex;
          align-items: center;
          visibility: hidden;
          opacity: 0;
          transition: var(--transition-smooth);
        }
        .typing-indicator-wrapper.visible {
          visibility: visible;
          opacity: 1;
        }
        .typing-text {
          font-size: 0.75rem;
          color: var(--text-dim);
          font-style: italic;
        }
      `}</style>
    </div>
  );
}

export default ChatWindow;
