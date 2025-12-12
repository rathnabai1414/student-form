import React from 'react';
import { Users, LogOut } from 'lucide-react';
import '../styles/Navbar.css';

const Navbar = ({ currentUser, currentView, onViewChange, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Users />
          <span>Student Enquiry System</span>
        </div>
        <div className="navbar-menu">
          <span className="navbar-user">Welcome, {currentUser?.name}</span>
          <button
            onClick={() => onViewChange('dashboard')}
            className={`navbar-button nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
          >
            Dashboard
          </button>
          <button
            onClick={() => onViewChange('newEnquiry')}
            className={`navbar-button nav-link ${currentView === 'newEnquiry' ? 'active' : ''}`}
          >
            New Enquiry
          </button>
          <button
            onClick={onLogout}
            className="navbar-button logout-btn"
          >
            <LogOut />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;