import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { FiSend } from 'react-icons/fi';
import '../../styles/Communication.css';

export const Communication = () => {
  const { messages, addMessage, markMessageAsRead, employees } = useApp();
  const { user } = useAuth();
  const [messageBody, setMessageBody] = useState('');
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [selectedMessage, setSelectedMessage] = useState(null);

  const userMessages = useMemo(() => {
    return messages.filter(m => m.to === user?.email || m.from === user?.email);
  }, [messages, user?.email]);

  const unreadMessages = userMessages.filter(m => !m.read && m.to === user?.email);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!recipient || !messageBody.trim()) return;

    const newMessage = {
      from: user?.email,
      to: recipient,
      subject: subject || 'No Subject',
      body: messageBody
    };

    addMessage(newMessage);
    setMessageBody('');
    setRecipient('');
    setSubject('');
  };

  const handleSelectMessage = (message) => {
    setSelectedMessage(message);
    if (!message.read) {
      markMessageAsRead(message.id);
    }
  };

  const activeEmployees = employees.filter(e => e.status === 'Active' && e.email !== user?.email);

  return (
    <div className="communication-page">
      <div className="communication-container">
        {/* Messages List */}
        <div className="messages-list">
          <div className="list-header">
            <h2>Messages</h2>
            {unreadMessages.length > 0 && (
              <span className="unread-badge">{unreadMessages.length} Unread</span>
            )}
          </div>

          <div className="messages-scroll">
            {userMessages.length > 0 ? (
              userMessages.map(msg => (
                <div
                  key={msg.id}
                  className={`message-item ${selectedMessage?.id === msg.id ? 'active' : ''} ${!msg.read && msg.to === user?.email ? 'unread' : ''}`}
                  onClick={() => handleSelectMessage(msg)}
                >
                  <div className="message-preview">
                    <p className="message-sender">{msg.from === user?.email ? 'To: ' : 'From: '}{msg.from === user?.email ? msg.to : msg.from}</p>
                    <p className="message-subject">{msg.subject}</p>
                    <p className="message-snippet">{msg.body.substring(0, 50)}...</p>
                  </div>
                  <div className="message-meta">
                    {!msg.read && msg.to === user?.email && <div className="read-indicator"></div>}
                    <small>{new Date(msg.timestamp).toLocaleDateString()}</small>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ padding: '1rem', textAlign: 'center', color: '#7f8c8d' }}>
                No messages yet
              </div>
            )}
          </div>
        </div>

        {/* Message Detail and Compose */}
        <div className="message-content">
          {selectedMessage ? (
            <div className="message-detail">
              <div className="detail-header">
                <h3>{selectedMessage.subject}</h3>
                <small>{new Date(selectedMessage.timestamp).toLocaleString()}</small>
              </div>
              <div className="detail-meta">
                <p><strong>From:</strong> {selectedMessage.from}</p>
                <p><strong>To:</strong> {selectedMessage.to}</p>
              </div>
              <div className="detail-body">
                <p>{selectedMessage.body}</p>
              </div>
              <div className="detail-actions">
                <button className="btn btn-primary" onClick={() => {
                  setRecipient(selectedMessage.from);
                  setMessageBody('Re: ' + selectedMessage.subject + '\n\n');
                  setSubject('RE: ' + selectedMessage.subject);
                  setSelectedMessage(null);
                }}>
                  Reply
                </button>
              </div>
            </div>
          ) : (
            <div className="compose-form">
              <h3>Send New Message</h3>
              <form onSubmit={handleSendMessage}>
                <div className="form-group">
                  <label htmlFor="recipient">To *</label>
                  <select
                    id="recipient"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    required
                  >
                    <option value="">Select recipient</option>
                    {activeEmployees.map(emp => (
                      <option key={emp.id} value={emp.email}>
                        {emp.fullName} ({emp.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Message subject"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="messageBody">Message *</label>
                  <textarea
                    id="messageBody"
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Type your message here..."
                    required
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    <FiSend size={18} /> Send Message
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Communication;
