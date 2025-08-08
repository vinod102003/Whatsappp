import React from 'react';

function Sidebar({ conversations, selected, onSelect }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Conversations</h2>
      </div>
      <div className="conversations-list">
        {conversations.map((conv) => (
          <div
            key={conv.wa_id}
            className={`conversation-item ${selected?.wa_id === conv.wa_id ? 'selected' : ''}`}
            onClick={() => onSelect(conv)}
          >
            <div className="conversation-info">
              <h3>{conv.name}</h3>
              <p className="last-message">{conv.lastMessage.text}</p>
            </div>
            <div className="conversation-meta">
              <span className="timestamp">{new Date(conv.lastMessage.timestamp).toLocaleTimeString()}</span>
              <span className={`status-dot ${conv.lastMessage.status}`}></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;
