import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { getStoredUser, clearStoredAuth } from '../utils/auth';
import Alert from '../components/Alert';

const Dashboard = () => {
  const [changePasswordData, setChangePasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ type: '', message: '' });
  const navigate = useNavigate();
  const user = getStoredUser();

  const handleLogout = () => {
    clearStoredAuth();
    navigate('/login');
  };

  const handlePasswordChange = (e) => {
    setChangePasswordData({
      ...changePasswordData,
      [e.target.name]: e.target.value
    });
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert({ type: '', message: '' });

    if (changePasswordData.newPassword !== changePasswordData.confirmPassword) {
      setAlert({ type: 'error', message: 'New passwords do not match' });
      setLoading(false);
      return;
    }

    if (changePasswordData.newPassword.length < 6) {
      setAlert({ type: 'error', message: 'New password must be at least 6 characters' });
      setLoading(false);
      return;
    }

    try {
      await api.post('/auth/change-password', {
        currentPassword: changePasswordData.currentPassword,
        newPassword: changePasswordData.newPassword
      });

      setAlert({ type: 'success', message: 'Password changed successfully!' });
      setChangePasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      setAlert({
        type: 'error',
        message: error.response?.data?.error || 'Failed to change password'
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1 style={{ fontSize: '32px', marginBottom: '8px' }}>Dashboard</h1>
          <p style={{ color: '#718096' }}>Welcome back, {user.firstName}!</p>
        </div>

        <Alert type={alert.type} message={alert.message} />

        <div className="user-info">
          <h3 style={{ marginBottom: '16px' }}>User Information</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <strong>First Name:</strong> {user.firstName}
            </div>
            <div>
              <strong>Last Name:</strong> {user.lastName}
            </div>
            <div style={{ gridColumn: '1 / -1' }}>
              <strong>Email:</strong> {user.email}
            </div>
          </div>
        </div>

        <div className="password-form">
          <h3 style={{ marginBottom: '16px' }}>Change Password</h3>
          <form onSubmit={handlePasswordSubmit}>
            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                name="currentPassword"
                className="form-input"
                value={changePasswordData.currentPassword}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">New Password</label>
              <input
                type="password"
                name="newPassword"
                className="form-input"
                value={changePasswordData.newPassword}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-input"
                value={changePasswordData.confirmPassword}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
              style={{ marginBottom: '12px' }}
            >
              {loading ? <div className="loading"></div> : 'Change Password'}
            </button>
          </form>
        </div>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button 
            onClick={handleLogout}
            className="btn btn-secondary"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;