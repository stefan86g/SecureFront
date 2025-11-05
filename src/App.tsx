import { useState, useEffect } from 'react';
import { register, login } from './services/auth';
import { sendMessage, subscribeMessages } from './services/messages';
import './App.css';

export default function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    if (!isLoggedIn) return;

    const evt = subscribeMessages((msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => evt.close();
  }, [isLoggedIn]);

  const handleRegister = async () => {
    try {
      const res = await register(username, password);
      alert(res.message);
    } catch(e:any) {
      alert(e.response?.data?.error || e.message);
    }
  };

  const handleLogin = async () => {
    try {
      await login(username, password);
      setIsLoggedIn(true);
    } catch(e:any) {
      alert(e.response?.data?.error || e.message);
    }
  };

  const handleSend = async () => {
    if (!message) return;
    await sendMessage(message); 
    setMessage('');
  };

return (
  <div className="app-container">
    {!isLoggedIn ? (
      <div className="auth-container">
        <h2>Register / Login</h2>
        <input 
          className="auth-input"
          placeholder="Username" 
          value={username} 
          onChange={e => setUsername(e.target.value)} 
        />
        <input 
          className="auth-input"
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
        />
        <button className="auth-button" onClick={handleRegister}>Register</button>
        <button className="auth-button" onClick={handleLogin}>Login</button>
      </div>
    ) : (
      <div className="chat-container">
        <h2>Chat</h2>
        <div className="messages-box">
          {messages.map((m, i) => (
            <div key={i} className="message">
              <b>{m.sender}:</b> {m.text}
            </div>
          ))}
        </div>
        <input 
          className="chat-input"
          value={message} 
          onChange={e => setMessage(e.target.value)} 
          placeholder="Type a message" 
        />
        <button className="chat-button" onClick={handleSend}>Send</button>
      </div>
    )}
  </div>
);
}
