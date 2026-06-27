import React, { useState, useRef, useEffect } from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import { Send } from 'lucide-react';

function MessageInput() {
  const { sendMessage, sendTypingStatus } = useSocket();
  const [messageText, setMessageText] = useState('');
  const isTypingRef = useRef(false);
  const typingTimeoutRef = useRef(null);

  const handleInputChange = (e) => {
    setMessageText(e.target.value);

    if (!isTypingRef.current) {
      isTypingRef.current = true;
      sendTypingStatus(true);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      isTypingRef.current = false;
      sendTypingStatus(false);
    }, 1500);
  };

  const handleSend = (e) => {
    e.preventDefault();
    const content = messageText.trim();
    if (!content) return;

    sendMessage(content);
    setMessageText('');

    // Cancel active typing state immediately on send
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    isTypingRef.current = false;
    sendTypingStatus(false);
  };

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  return (
    <form onSubmit={handleSend} className="message-input-form">
      <input
        type="text"
        placeholder="Send a message..."
        value={messageText}
        onChange={handleInputChange}
        maxLength={2000}
        required
      />
      <button type="submit" className="send-btn" title="Send message">
        <Send size={18} />
      </button>

      <style>{`
        .message-input-form {
          height: 72px;
          border-top: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          padding: 0 24px;
          gap: 12px;
          background: rgba(15, 15, 25, 0.15);
        }
        .message-input-form input {
          flex: 1;
          padding: 12px 18px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-glass);
          border-radius: var(--border-radius);
          color: var(--text-main);
          font-size: 0.95rem;
        }
        .message-input-form input:focus {
          border-color: var(--border-focus);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 0 12px var(--primary-glow);
        }
        .send-btn {
          width: 44px;
          height: 44px;
          border-radius: var(--border-radius);
          background: var(--primary);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 10px var(--primary-glow);
        }
        .send-btn:hover {
          background: var(--primary-hover);
          transform: scale(1.02);
        }
        .send-btn:active {
          transform: scale(0.98);
        }
      `}</style>
    </form>
  );
}

export default MessageInput;
