import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';
import Alert from '../components/Alert';

const VerifyEmail = () => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: '', message: '' });

    try {
      await api.post('/auth/verify-email', {
        email,
        code
      });

      setAlert({ type: 'success', message: 'Email verified successfully!' });
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.response?.data?.error || 'Verification failed. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    navigate('/register');
    return null;
  }

  return (
    <div className="container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Verify Email</h1>
          <p className="auth-subtitle">
            Enter the 6-digit code sent to {email}
          </p>
        </div>

        <Alert type={alert.type} message={alert.message} />

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="code" className="form-label">Verification Code</label>
            <input
              type="text"
              id="code"
              className="form-input"
              placeholder="Enter 6-digit code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              maxLength={6}
              required
              style={{ 
                textAlign: 'center', 
                fontSize: '18px',
                letterSpacing: '3px',
                fontWeight: '600'
              }}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? <div className="loading"></div> : 'Verify Email'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Didn't receive the code?{' '}
            <button 
              className="auth-link" 
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={() => navigate('/register')}
            >
              Register again
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;