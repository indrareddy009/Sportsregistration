import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../services/api';
import './Admin.css';

function Admin() {
  const [form, setForm] = useState({ name: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(''); // Clear error when user starts typing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await loginAdmin(form);

      if (response.success) {
        navigate('/AdminPanel');
      } else {
        setError(response.message || 'Login failed');
      }
    } catch (err) {
      console.error('Admin login error:', err);
      alert('Error: ' + (err.response?.data || err.message || 'Login failed. Please try again.'));
      setError(err.response?.data || err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-box">
        <h2 className="admin-title">Login</h2>
        <form onSubmit={handleSubmit}>
          <label className="admin-label">Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={form.name}
            onChange={handleChange}
            className="admin-input"
            required
          />
          <label className="admin-label">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            className="admin-input"
            required
          />
          <button type="submit" className="admin-button" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Admin;
