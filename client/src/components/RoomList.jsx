import React, { useState, useEffect } from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import { Plus, Hash } from 'lucide-react';

function RoomList() {
  const { currentRoomId, joinRoom } = useSocket();
  const [rooms, setRooms] = useState([]);
  const [newRoomName, setNewRoomName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [createError, setCreateError] = useState('');

  const fetchRooms = async () => {
    try {
      const res = await fetch('/api/rooms');
      const data = await res.json();
      if (data.success) {
        setRooms(data.data);
        // Default join the General room or the first available room on load
        if (data.data.length > 0 && !currentRoomId) {
          // Look for 'General' room first, otherwise take first
          const generalRoom = data.data.find(r => r.name.toLowerCase() === 'general');
          if (generalRoom) {
            joinRoom(generalRoom._id);
          } else {
            joinRoom(data.data[0]._id);
          }
        }
      }
    } catch (err) {
      console.error('Error fetching rooms list:', err);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    const name = newRoomName.trim();
    if (!name) return;

    try {
      const res = await fetch('/api/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name })
      });
      const result = await res.json();
      if (result.success) {
        setNewRoomName('');
        setShowCreateForm(false);
        setCreateError('');
        setRooms((prev) => [...prev, result.data].sort((a, b) => a.name.localeCompare(b.name)));
        joinRoom(result.data._id);
      } else {
        setCreateError(result.error);
      }
    } catch (err) {
      setCreateError('Could not connect to service.');
    }
  };

  return (
    <div className="room-list-container">
      <div className="list-header">
        <span>Channels</span>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="add-room-btn"
          title="Create Channel"
        >
          <Plus size={16} />
        </button>
      </div>

      {showCreateForm && (
        <form onSubmit={handleCreateRoom} className="create-room-form animate-fade">
          <input
            type="text"
            placeholder="new-channel-name"
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            maxLength={30}
            pattern="^[a-zA-Z0-9-_]+$"
            title="Channel names can only contain letters, numbers, hyphens, and underscores"
            required
            autoFocus
          />
          {createError && <span className="error-text">{createError}</span>}
          <div className="form-actions">
            <button
              type="button"
              onClick={() => {
                setShowCreateForm(false);
                setCreateError('');
              }}
              className="cancel-btn"
            >
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Create
            </button>
          </div>
        </form>
      )}

      <div className="rooms-scroll">
        {rooms.length === 0 ? (
          <p className="empty-text">No active channels.</p>
        ) : (
          rooms.map((room) => (
            <button
              key={room._id}
              onClick={() => joinRoom(room._id)}
              className={`room-item ${currentRoomId === room._id ? 'active' : ''}`}
            >
              <Hash size={16} className="room-hash" />
              <span className="room-name">{room.name}</span>
            </button>
          ))
        )}
      </div>

      <style>{`
        .room-list-container {
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 100%;
        }
        .list-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-dim);
          font-weight: 700;
          padding: 8px 4px 4px;
        }
        .add-room-btn {
          background: transparent;
          color: var(--text-dim);
          padding: 4px;
          border-radius: 6px;
        }
        .add-room-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-main);
        }
        .create-room-form {
          display: flex;
          flex-direction: column;
          gap: 8px;
          background: rgba(0, 0, 0, 0.15);
          padding: 12px;
          border-radius: var(--border-radius);
          border: 1px solid var(--border-glass);
        }
        .create-room-form input {
          width: 100%;
          padding: 8px 12px;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-glass);
          border-radius: 6px;
          color: var(--text-main);
          font-size: 0.85rem;
        }
        .create-room-form input:focus {
          border-color: var(--border-focus);
        }
        .error-text {
          font-size: 0.75rem;
          color: var(--presence-offline);
        }
        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 8px;
        }
        .form-actions button {
          font-size: 0.8rem;
          padding: 6px 12px;
          border-radius: 6px;
          font-weight: 500;
        }
        .cancel-btn {
          background: transparent;
          color: var(--text-muted);
        }
        .submit-btn {
          background: var(--primary);
          color: white;
        }
        .submit-btn:hover {
          background: var(--primary-hover);
        }
        .rooms-scroll {
          display: flex;
          flex-direction: column;
          gap: 4px;
          overflow-y: auto;
        }
        .room-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 12px;
          background: transparent;
          border-radius: 8px;
          text-align: left;
          color: var(--text-muted);
        }
        .room-item:hover {
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-main);
        }
        .room-item.active {
          background: rgba(110, 89, 255, 0.08);
          border-left: 2px solid var(--primary);
          border-radius: 0 8px 8px 0;
          color: var(--text-main);
          padding-left: 10px;
        }
        .room-hash {
          color: var(--text-dim);
        }
        .room-item.active .room-hash {
          color: var(--primary);
        }
        .room-name {
          font-size: 0.9rem;
          font-weight: 500;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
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

export default RoomList;
