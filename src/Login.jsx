import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from './services/api';
import './AuthForm.css';

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginUser({ username: form.username, password: form.password });
      // If backend returns token, it's stored by loginUser
      alert("Login successful");
      navigate("/SportsPage"); // change to dashboard route if you have one
    } catch (err) {
      console.error(err);
      alert(err.response?.data || err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <h2>Hello, Friend!</h2>
        <p>Enter your personal details and start your journey with us</p>
        <button onClick={() => navigate('/')}>REGISTER</button>
      </div>
      <div className="auth-right">
        <div className="form-wrapper">
          <h2>Login</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={form.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={form.password}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <center>
              <button type="submit" disabled={loading}>{loading ? "Logging in..." : "Login"}</button>
            </center>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
