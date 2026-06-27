import React, { useState } from 'react';
import { useSocket } from './context/SocketContext.jsx';
import ChatContainer from './components/ChatContainer.jsx';
import { MessageSquare, ShieldAlert } from 'lucide-react';

function App() {
  const { isRegistered, registerUser, error, isConnected } = useSocket();
  const [usernameInput, setUsernameInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = usernameInput.trim();
    if (trimmed.length >= 2 && trimmed.length <= 20) {
      registerUser(trimmed);
    }
  };

  if (isRegistered) {
    return <ChatContainer />;
  }

  return (
    <div className="login-wrapper">
      <div className="glass-panel login-card animate-fade">
        <div className="logo-section">
          <div className="logo-glow">
            <MessageSquare size={36} className="logo-icon" />
          </div>
          <h1>Antigravity Chat</h1>
          <p className="subtitle">Real-Time Systems Engineering Sandbox</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <label htmlFor="username">Choose a Username</label>
            <input
              type="text"
              id="username"
              placeholder="e.g., Alice, Bob"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              maxLength={20}
              required
              autoFocus
            />
            <span className="input-hint">2-20 characters, alphanumeric</span>
          </div>

          {error && (
            <div className="error-banner">
              <ShieldAlert size={16} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="login-btn">
            Connect Session
          </button>
        </form>
      </div>

      <style>{`
        .login-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
          padding: 20px;
        }
        .login-card {
          width: 100%;
          max-width: 420px;
          padding: 40px;
          text-align: center;
        }
        .logo-section {
          margin-bottom: 30px;
        }
        .logo-glow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 72px;
          height: 72px;
          border-radius: 20px;
          background: rgba(110, 89, 255, 0.1);
          border: 1px solid rgba(110, 89, 255, 0.25);
          box-shadow: 0 0 20px var(--primary-glow);
          margin-bottom: 16px;
        }
        .logo-icon {
          color: var(--primary);
        }
        .login-card h1 {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 6px;
        }
        .subtitle {
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .input-group {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .input-group label {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-muted);
        }
        .input-group input {
          width: 100%;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-glass);
          border-radius: var(--border-radius);
          color: var(--text-main);
          font-size: 1rem;
        }
        .input-group input:focus {
          border-color: var(--border-focus);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 0 12px var(--primary-glow);
        }
        .input-hint {
          font-size: 0.75rem;
          color: var(--text-dim);
        }
        .error-banner {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.2);
          border-radius: 8px;
          color: var(--presence-offline);
          font-size: 0.8rem;
          text-align: left;
        }
        .login-btn {
          width: 100%;
          padding: 12px;
          background: var(--primary);
          color: white;
          font-weight: 600;
          border-radius: var(--border-radius);
          box-shadow: 0 4px 14px var(--primary-glow);
        }
        .login-btn:hover {
          background: var(--primary-hover);
          transform: translateY(-1px);
        }
        .login-btn:active {
          transform: translateY(1px);
        }
      `}</style>
    </div>
  );
}

export default App;
