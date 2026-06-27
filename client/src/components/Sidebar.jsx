import React, { useState } from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import RoomList from './RoomList.jsx';
import UserPresenceList from './UserPresenceList.jsx';
import { LogOut, Hash, Users, User } from 'lucide-react';

function Sidebar() {
  const { username, onlineUsers, socket } = useSocket();
  const [activeTab, setActiveTab] = useState('rooms'); // 'rooms' or 'users'

  const handleDisconnect = () => {
    if (socket) {
      socket.disconnect();
    }
  };

  return (
    <div className="sidebar">
      {/* Current User Header */}
      <div className="sidebar-profile">
        <div className="avatar">
          <User size={18} />
        </div>
        <div className="profile-info">
          <span className="profile-name">{username}</span>
          <span className="profile-status">Connected</span>
        </div>
        <button onClick={handleDisconnect} className="logout-btn" title="Disconnect Session">
          <LogOut size={16} />
        </button>
      </div>

      {/* Tabs Selection */}
      <div className="tabs">
        <button
          className={`tab-item ${activeTab === 'rooms' ? 'active' : ''}`}
          onClick={() => setActiveTab('rooms')}
        >
          <Hash size={16} />
          Rooms
        </button>
        <button
          className={`tab-item ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <Users size={16} />
          Online ({onlineUsers.length})
        </button>
      </div>

      {/* Tab Contents */}
      <div className="tab-content">
        {activeTab === 'rooms' ? <RoomList /> : <UserPresenceList />}
      </div>

      <style>{`
        .sidebar {
          width: 320px;
          display: flex;
          flex-direction: column;
          border-right: 1px solid var(--border-glass);
          background: rgba(15, 15, 25, 0.25);
        }
        .sidebar-profile {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px;
          border-bottom: 1px solid var(--border-glass);
        }
        .avatar {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: rgba(110, 89, 255, 0.15);
          border: 1px solid rgba(110, 89, 255, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }
        .profile-info {
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .profile-name {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 0.95rem;
          color: var(--text-main);
        }
        .profile-status {
          font-size: 0.75rem;
          color: var(--presence-online);
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .profile-status::before {
          content: '';
          display: inline-block;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--presence-online);
          box-shadow: 0 0 8px var(--presence-online);
        }
        .logout-btn {
          background: transparent;
          color: var(--text-dim);
          padding: 8px;
          border-radius: 8px;
        }
        .logout-btn:hover {
          color: var(--presence-offline);
          background: rgba(255, 255, 255, 0.05);
        }
        .tabs {
          display: flex;
          padding: 8px;
          background: rgba(0, 0, 0, 0.2);
          margin: 12px 16px;
          border-radius: 10px;
        }
        .tab-item {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 8px;
          font-size: 0.85rem;
          color: var(--text-muted);
          background: transparent;
          border-radius: 8px;
          font-weight: 500;
        }
        .tab-item.active {
          color: var(--text-main);
          background: var(--bg-surface-active);
          border: 1px solid var(--border-glass);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
        .tab-content {
          flex: 1;
          overflow-y: auto;
          padding: 0 16px 16px;
        }
      `}</style>
    </div>
  );
}

export default Sidebar;
