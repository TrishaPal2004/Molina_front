import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/Auth.css';

export const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = login(username, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const demoCredentials = [
    { username: 'admin', password: 'admin123', role: 'Administrator' },
    { username: 'dispatcher', password: 'dispatcher123', role: 'Dispatcher' },
    { username: 'supervisor', password: 'supervisor123', role: 'Supervisor' }
  ];

  const handleDemoLogin = (creds) => {
    setUsername(creds.username);
    setPassword(creds.password);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1 className="auth-title">Molina TMS</h1>
        <p className="auth-subtitle">Transportation Management System</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>

          <button type="submit" disabled={loading} className="auth-button">
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="demo-section">
          <p className="demo-title">Demo Credentials</p>
          <div className="demo-buttons">
            {demoCredentials.map((cred) => (
              <button
                key={cred.username}
                type="button"
                className="demo-button"
                onClick={() => handleDemoLogin(cred)}
              >
                <strong>{cred.role}</strong>
                <small>{cred.username}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="auth-info">
          <p>This is a demonstration system. Use the demo credentials above to login.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
