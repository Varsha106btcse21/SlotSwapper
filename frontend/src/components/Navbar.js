import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import React from 'react';
import '../styles/Navbar.css';


export default function Navbar() {
  const { user, logout } = React.useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return null;
  }

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Brand Logo */}
        <div className="nav-brand">
          <Link to="/dashboard" className="brand-link">
            <span className="brand-icon">🔄</span>
            <span className="brand-text">SlotSwapper</span>
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="nav-links">
          <Link 
            to="/dashboard" 
            className={`nav-link ${isActiveRoute('/dashboard') ? 'active' : ''}`}
          >
            <span className="nav-icon">📊</span>
            Dashboard
          </Link>
          <Link 
            to="/marketplace" 
            className={`nav-link ${isActiveRoute('/marketplace') ? 'active' : ''}`}
          >
            <span className="nav-icon">🛒</span>
            Marketplace
          </Link>
          <Link 
            to="/requests" 
            className={`nav-link ${isActiveRoute('/requests') ? 'active' : ''}`}
          >
            <span className="nav-icon">🔔</span>
            Requests
            <span className="notification-badge">3</span>
          </Link>
        </div>

        {/* User Section */}
        <div className="user-section">
          <div className="user-info">
            <div className="user-avatar">
              {user.email.charAt(0).toUpperCase()}
            </div>
            <div className="user-details">
              <span className="user-name">Demo User</span>
              <span className="user-email">{user.email}</span>
            </div>
          </div>
          
          <div className="dropdown-menu">
            <button className="dropdown-toggle">
              <span>▼</span>
            </button>
            <div className="dropdown-content">
              <button onClick={handleLogout} className="logout-dropdown-btn">
                <span className="dropdown-icon">🚪</span>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
