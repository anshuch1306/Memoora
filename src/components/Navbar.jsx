
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar(props) {
  const location = useLocation();
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem('token');

  const linkStyle = (path) => ({
    color: location.pathname === path ? '#9b647b' : '#776a72',
    fontWeight: location.pathname === path ? '700' : '500',
    backgroundColor: location.pathname === path ? '#f8e7ec' : 'transparent',
    borderRadius: '12px',
    padding: '9px 15px',
    transition: 'all 0.2s ease'
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    window.location.reload();
  };

  return (
    <nav
      style={{
        backgroundColor: '#fffaf7',
        borderBottom: '1px solid #eadfe3',
        padding: '14px 0'
      }}
    >
      <div className="container d-flex align-items-center justify-content-between flex-wrap gap-3">
        <Link
          to="/"
          style={{
            color: '#775267',
            fontFamily: "'Playfair Display', serif",
            fontSize: '27px',
            fontWeight: '700'
          }}
        >
          {props.title || 'Memoora'} <span>✿</span>
        </Link>

        <div className="d-flex align-items-center gap-2">
          <Link to="/" style={linkStyle('/')}>Home</Link>
          <Link to="/about" style={linkStyle('/about')}>About</Link>
        </div>

        <div className="d-flex align-items-center gap-2">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="btn"
                style={{
                  border: '1px solid #d9bac8',
                  color: '#865a70',
                  borderRadius: '12px',
                  padding: '9px 17px'
                }}
              >
                Log in
              </Link>

              <Link
                to="/signup"
                className="btn"
                style={{
                  backgroundColor: '#e9d4df',
                  color: '#65465a',
                  borderRadius: '12px',
                  padding: '9px 17px'
                }}
              >
                Sign up
              </Link>
            </>
          ) : (
            <button
              className="btn"
              onClick={handleLogout}
              style={{
                backgroundColor: '#f3dce5',
                color: '#65465a',
                borderRadius: '12px',
                padding: '9px 17px'
              }}
            >
              Log out
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
