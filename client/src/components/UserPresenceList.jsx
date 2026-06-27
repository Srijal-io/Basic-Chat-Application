import React from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import { User } from 'lucide-react';

function UserPresenceList() {
  const { onlineUsers, username } = useSocket();

  return (
    <div className="users-list-container">
      <div className="list-header">
        <span>Active Users</span>
      </div>

      <div className="users-scroll">
        {onlineUsers.length === 0 ? (
          <p className="empty-text">No active users.</p>
        ) : (
          onlineUsers.map((user) => (
            <div key={user._id || user.username} className="user-item">
              <div className="user-avatar-container">
                <div className="user-avatar">
                  <User size={14} />
                </div>
                <span className="presence-dot online"></span>
              </div>
              <span className="user-name">
                {user.username}
                {user.username === username && <span className="self-tag"> (you)</span>}
              </span>
            </div>
          ))
        )}
      </div>

      <style>{`
        .users-list-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 100%;
        }
        .list-header {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-dim);
          font-weight: 700;
          padding: 8px 4px 4px;
        }
        .users-scroll {
          display: flex;
          flex-direction: column;
          gap: 6px;
          overflow-y: auto;
        }
        .user-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.01);
        }
        .user-avatar-container {
          position: relative;
          display: inline-block;
        }
        .user-avatar {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
        }
        .presence-dot {
          position: absolute;
          bottom: -2px;
          right: -2px;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          border: 1.5px solid var(--bg-deep);
        }
        .presence-dot.online {
          background: var(--presence-online);
          box-shadow: 0 0 6px var(--presence-online);
        }
        .user-name {
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-main);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .self-tag {
          font-size: 0.75rem;
          color: var(--text-dim);
          font-weight: 400;
        }
        .empty-text {
          font-size: 0.8rem;
          color: var(--text-dim);
          text-align: center;
          padding: 20px 0;
        }
      `}</style>
    </div>
  );
}

export default UserPresenceList;
