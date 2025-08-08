import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "./App.css";

const API_BASE_URL = "http://localhost:5000/api";

const getContactInitials = (name) => {
  if (!name) return "?";
  return name
    .split(" ")
    .map(word => word.charAt(0))
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

const formatMessageTime = (timestamp) => {
  if (!timestamp) return "";
  const messageDate = new Date(timestamp);
  const now = new Date();
  const hoursDifference = (now - messageDate) / (1000 * 60 * 60);
  
  if (hoursDifference < 24) {
    return messageDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else if (hoursDifference < 48) {
    return "Yesterday";
  } else {
    return messageDate.toLocaleDateString();
  }
};

export default function App() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const messagesEndRef = useRef();
  const inputRef = useRef();

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      loadMessages();
    }
  }, [selectedConversation]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadConversations = async () => {
    try {
      setIsLoading(true);
      setErrorMessage(null);
      const response = await axios.get(`${API_BASE_URL}/conversations`);
      setConversations(response.data);
      if (response.data.length && !selectedConversation) {
        setSelectedConversation(response.data[0]);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
      setErrorMessage('Failed to load conversations');
    } finally {
      setIsLoading(false);
    }
  };

  const loadMessages = async () => {
    if (!selectedConversation) return;
    try {
      setIsLoading(true);
      setErrorMessage(null);
      const response = await axios.get(`${API_BASE_URL}/messages/${selectedConversation.wa_id}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error loading messages:', error);
      setErrorMessage('Failed to load messages');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (event) => {
    event.preventDefault();
    if (!messageInput.trim() || !selectedConversation) return;
    
    const messageText = messageInput.trim();
    setMessageInput("");
    
    const optimisticMessage = {
      wa_id: selectedConversation.wa_id,
      name: "Me",
      text: messageText,
      status: "sent",
      timestamp: new Date().getTime(),
      type: "message",
      from_me: true,
      id: Date.now().toString()
    };

    setMessages(prev => [...prev, optimisticMessage]);

    try {
      const response = await axios.post(`${API_BASE_URL}/messages`, {
        wa_id: selectedConversation.wa_id,
        name: "Me",
        text: messageText
      });
      
      setMessages(prev => 
        prev.map(msg => 
          msg.id === optimisticMessage.id ? { ...msg, id: response.data._id || response.data.id } : msg
        )
      );

      setConversations(prev => 
        prev.map(conv => 
          conv.wa_id === selectedConversation.wa_id 
            ? { ...conv, lastMessage: { text: messageText, timestamp: optimisticMessage.timestamp, status: 'sent' } }
            : conv
        )
      );
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages(prev => prev.filter(msg => msg.id !== optimisticMessage.id));
      setErrorMessage('Failed to send message');
    }
  };

  const handleInputKeyPress = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage(event);
    }
  };

  if (isLoading && conversations.length === 0) {
    return (
      <div className="app-wrapper">
        <div className="loading-screen">
          <div className="loading-spinner"></div>
          <p>Loading WhatsApp Clone...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <div className="sidebar">
        <h2>Chats</h2>
        {errorMessage && <div className="error-message">{errorMessage}</div>}
        <div className="chat-list">
          {conversations.map((conversation) => (
            <div
              key={conversation._id || conversation.wa_id}
              className={`chat-list-item${
                selectedConversation?._id === conversation._id || selectedConversation?.wa_id === conversation.wa_id ? " selected" : ""
              }`}
              onClick={() => setSelectedConversation(conversation)}
              tabIndex={0}
            >
              <div className="avatar">
                {getContactInitials(conversation.name || conversation.wa_id)}
              </div>
              <div className="conversation-info">
                <strong>{conversation.name || conversation.wa_id}</strong>
                <div className="last-message">
                  {conversation.lastMessage?.text || conversation.lastMessage || "No messages"}
                </div>
              </div>
              <div className="conversation-meta">
                {conversation.lastTimestamp && formatMessageTime(conversation.lastTimestamp)}
                <span className={`status-dot ${conversation.lastMessage?.status || 'sent'}`}>
                  {conversation.lastMessage?.status === 'sent' && '✓'}
                  {conversation.lastMessage?.status === 'delivered' && '✓✓'}
                  {conversation.lastMessage?.status === 'read' && '✓✓✓'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="main">
        {selectedConversation ? (
          <>
            <header className="main-header">
              <div className="avatar">
                {getContactInitials(selectedConversation.name || selectedConversation.wa_id)}
              </div>
              <div className="header-info">
                <div className="contact-name">{selectedConversation.name || selectedConversation.wa_id}</div>
                <div className="contact-status">online</div>
              </div>
            </header>
            
            <main className="chat-area">
              {isLoading && messages.length === 0 && (
                <div className="loading-messages">
                  <div className="loading-spinner"></div>
                  <p>Loading messages...</p>
                </div>
              )}
              
              {messages.map((message) => (
                <div key={message.id || Math.random()} className={`message ${message.from_me ? 'sent' : 'received'}`}>
                  <div className="message-content">
                    <p>{message.text}</p>
                    <div className="message-meta">
                      <span className="timestamp">
                        {formatMessageTime(message.timestamp)}
                      </span>
                      {message.from_me && (
                        <span className={`status-dot ${message.status}`}>
                          {message.status === 'sent' && '✓'}
                          {message.status === 'delivered' && '✓✓'}
                          {message.status === 'read' && '✓✓✓'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </main>
            
            <form className="input-bar" onSubmit={handleSendMessage}>
              <input
                ref={inputRef}
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                onKeyPress={handleInputKeyPress}
                placeholder="Type a message..."
                disabled={isLoading}
              />
              <button 
                type="submit" 
                disabled={!messageInput.trim() || isLoading}
                className={!messageInput.trim() ? 'disabled' : ''}
              >
                ➤
              </button>
            </form>
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">💬</div>
            <h3>Welcome to WhatsApp Clone</h3>
            <p>Select a conversation to start messaging</p>
          </div>
        )}
      </div>
    </div>
  );
}
