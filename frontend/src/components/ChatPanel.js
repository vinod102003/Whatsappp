import React from 'react';

function ChatPanel({ messages, onSend }) {
  return (
    <div className="chat-panel">
      <div className="messages-container">
        {messages.map((msg, index) => (
          <div
            key={msg.id || msg.wa_id + index}
            className={`message ${msg.from_me ? 'sent' : 'received'}`}
          >
            <div className="message-content">
              <p>{msg.text}</p>
              <div className="message-meta">
                <span className="timestamp">
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </span>
                {msg.from_me && (
                  <span className={`status-dot ${msg.status}`}>
                    {msg.status === 'sent' && '✓'}
                    {msg.status === 'delivered' && '✓✓'}
                    {msg.status === 'read' && '✓✓✓'}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={(el) => el?.scrollIntoView({ behavior: "smooth" })} />
      </div>
      <div className="input-container">
        <form onSubmit={onSend} className="message-form">
          <input
            type="text"
            placeholder="Type a message"
            required
          />
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default ChatPanel;
