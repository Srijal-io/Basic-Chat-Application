import React from 'react';
import Sidebar from './Sidebar.jsx';
import ChatWindow from './ChatWindow.jsx';

function ChatContainer() {
  return (
    <div className="chat-container glass-panel animate-fade">
      <Sidebar />
      <ChatWindow />

      <style>{`
        .chat-container {
          display: flex;
          width: 95vw;
          max-width: 1200px;
          height: 88vh;
          max-height: 800px;
          overflow: hidden;
        }
        @media (max-width: 768px) {
          .chat-container {
            width: 100vw;
            height: 100vh;
            max-height: none;
            border-radius: 0;
            border: none;
          }
        }
      `}</style>
    </div>
  );
}

export default ChatContainer;
