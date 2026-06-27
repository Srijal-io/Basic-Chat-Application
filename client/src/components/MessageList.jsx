import React, { useEffect, useRef } from 'react';
import { useSocket } from '../context/SocketContext.jsx';

function MessageList() {
  const { roomMessages, username } = useSocket();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [roomMessages]);

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch (err) {
      return '';
    }
  };

  return (
    <div className="message-list">
      {roomMessages.length === 0 ? (
        <div className="empty-chat animate-fade">
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        roomMessages.map((msg) => {
          if (msg.isNotice) {
            return (
              <div key={msg._id} className="system-notice animate-fade">
                <span>{msg.content}</span>
              </div>
            );
          }

          const isSelf = msg.sender === username;

          return (
            <div key={msg._id} className={`message-item ${isSelf ? 'self' : 'other'} animate-fade`}>
              {!isSelf && <span className="message-sender">{msg.sender}</span>}
              <div className="message-bubble-wrapper">
                <div className="message-bubble">
                  <p className="message-text">{msg.content}</p>
                  <span className="message-time">{formatTime(msg.createdAt)}</span>
                </div>
              </div>
            </div>
          );
        })
      )}
      <div ref={messagesEndRef} />

      <style>{`
        .message-list {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .empty-chat {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: var(--text-dim);
          font-size: 0.9rem;
          text-align: center;
        }
        .system-notice {
          align-self: center;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          padding: 4px 12px;
          border-radius: 12px;
          font-size: 0.75rem;
          color: var(--text-dim);
          margin: 4px 0;
        }
        .message-item {
          display: flex;
          flex-direction: column;
          max-width: 70%;
        }
        .message-item.self {
          align-self: flex-end;
          align-items: flex-end;
        }
        .message-item.other {
          align-self: flex-start;
          align-items: flex-start;
        }
        .message-sender {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 4px;
          padding-left: 4px;
        }
        .message-bubble-wrapper {
          display: flex;
          gap: 8px;
          align-items: flex-end;
        }
        .message-bubble {
          padding: 10px 14px;
          border-radius: 16px;
          position: relative;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
        .self .message-bubble {
          background: var(--bubble-user);
          color: white;
          border-bottom-right-radius: 4px;
        }
        .other .message-bubble {
          background: var(--bubble-other);
          color: var(--text-main);
          border: 1px solid var(--border-glass);
          border-bottom-left-radius: 4px;
        }
        .message-text {
          font-size: 0.92rem;
          line-height: 1.45;
          word-break: break-word;
          white-space: pre-wrap;
        }
        .message-time {
          font-size: 0.65rem;
          display: block;
          text-align: right;
          margin-top: 4px;
          opacity: 0.6;
        }
        .self .message-time {
          color: hsl(240, 20%, 95%);
        }
        .other .message-time {
          color: var(--text-dim);
        }
      `}</style>
    </div>
  );
}

export default MessageList;
