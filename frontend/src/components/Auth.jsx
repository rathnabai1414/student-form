import React, { useState } from 'react';
import { Users, LogIn, UserPlus } from 'lucide-react';
import { authAPI } from '../utils/api';
import '../styles/Auth.css';

const Auth = ({ onLoginSuccess }) => {
  const [currentView, setCurrentView] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleRegister = async () => {
    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }
    
    try {
      setLoading(true);
      setError('');
      await authAPI.register(registerForm);
      alert('Registration successful! Please login.');
      setCurrentView('login');
      setRegisterForm({ name: '', email: '', password: '', confirmPassword: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      const user = await authAPI.login(loginForm);
      onLoginSuccess(user);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <Users />
          <h1>Student Enquiry System</h1>
          <p>Manage student enquiries efficiently</p>
        </div>
        
        <div className="auth-body">
          {error && <div className="error-message">{error}</div>}

          <div className="auth-tabs">
            <button
              onClick={() => { setCurrentView('login'); setError(''); }}
              className={`auth-tab ${currentView === 'login' ? 'active' : ''}`}
            >
              <LogIn />
              Login
            </button>
            <button
              onClick={() => { setCurrentView('register'); setError(''); }}
              className={`auth-tab ${currentView === 'register' ? 'active' : ''}`}
            >
              <UserPlus />
              Register
            </button>
          </div>

          {currentView === 'login' ? (
            <div className="auth-form">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                  placeholder="••••••••"
                />
              </div>
              <button
                onClick={handleLogin}
                disabled={loading}
                className="auth-button"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>
          ) : (
            <div className="auth-form">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  placeholder="your@email.com"
                />
              </div>
              <div className="form-group">
                <label>Password</label>
                <input
                  type="password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  placeholder="••••••••"
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={registerForm.confirmPassword}
                  onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                  onKeyPress={(e) => e.key === 'Enter' && handleRegister()}
                  placeholder="••••••••"
                />
              </div>
              <button
                onClick={handleRegister}
                disabled={loading}
                className="auth-button"
              >
                {loading ? 'Registering...' : 'Register'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;