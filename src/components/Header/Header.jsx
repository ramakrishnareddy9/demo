import React, { useState } from 'react';
import './Header.css';

const Header = ({ toggleTheme, isDarkMode, onProfileClick }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleProfileClick = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const handleHistoryClick = () => {
    onProfileClick();
    setShowProfileMenu(false);
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>📚 Library Management</h1>
        </div>
        
        <div className="header-actions">
          <button 
            className="theme-toggle"
            onClick={toggleTheme}
            title={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          
          <div className="profile-container">
            <div 
              className="profile-avatar"
              onClick={handleProfileClick}
              title="Profile Menu"
            >
              <span>👤</span>
            </div>
            
            {showProfileMenu && (
              <div className="profile-menu">
                <div className="profile-info">
                  <h3>John Doe</h3>
                  <p>Library Member</p>
                </div>
                <hr />
                <button 
                  className="menu-item"
                  onClick={handleHistoryClick}
                >
                  📖 Borrowing History
                </button>
                <button className="menu-item">
                  ⚙️ Settings
                </button>
                <button className="menu-item">
                  🚪 Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
