import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [credentials, setCredentials] = useState({
    name: '',
    username: '',
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        'http://localhost:3000/api/auth/createuser',
        credentials
      );

      localStorage.setItem('token', response.data.token);
      alert('Account created successfully!');
      navigate('/');
    } catch (error) {
      alert(
        error.response?.data?.error ||
        error.response?.data?.errors?.[0]?.msg ||
        'Signup failed. Please try again.'
      );
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: '500px' }}>
      <h2>Create your Memoora account</h2>

      <form onSubmit={handleSubmit}>
        <input
          className="form-control my-3"
          type="text"
          name="name"
          placeholder="Full Name"
          value={credentials.name}
          onChange={handleChange}
          required
        />

        <input
          className="form-control my-3"
          type="text"
          name="username"
          placeholder="Username"
          value={credentials.username}
          onChange={handleChange}
          required
        />

        <input
          className="form-control my-3"
          type="email"
          name="email"
          placeholder="Email"
          value={credentials.email}
          onChange={handleChange}
          required
        />

        <div className="position-relative my-3">
          <input
            className="form-control"
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
            required
            style={{ paddingRight: '45px' }}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: '#865a70'
            }}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>

        <button className="btn btn-primary w-100" type="submit">
          Sign Up
        </button>
      </form>
    </div>
  );
}