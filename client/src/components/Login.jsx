import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) {
      onLogin(username.trim());
    }
  };

  return (
    <div className="login-container">
      <h1>Welcome</h1>
      <p>Enter your username to join the chat</p>
      <form onSubmit={handleSubmit} className="input-group">
        <input 
          type="text" 
          placeholder="Username..." 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoFocus
        />
        <button type="submit">Join Chat</button>
      </form>
    </div>
  );
};

export default Login;
