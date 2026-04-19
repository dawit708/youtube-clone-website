import React, { useState } from 'react';
import './Navbar.css';
import { Menu, Search, Video, Bell, User, Mic } from 'lucide-react';

const Navbar = ({ onSearch, toggleSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Calls the search function passed from App.js
      onSearch(searchQuery); 
    }
  };

  const handleIconClick = (iconName) => {
    // Logic for other icons can go here
    console.log(`${iconName} clicked`);
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        {/* The Menu icon now triggers the sidebar toggle */}
        <Menu 
          className="icon-btn" 
          onClick={toggleSidebar} 
          style={{ cursor: 'pointer' }} 
        />
        <div className="logo-container">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg" 
            alt="YouTube Logo" 
            className="yt-logo"
            style={{ cursor: 'pointer' }}
            onClick={() => window.location.reload()}
          />
        </div>
      </div>

      <div className="navbar-middle">
        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-input-wrapper">
            <input 
              type="text" 
              placeholder="Search" 
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button type="submit" className="search-btn">
            <Search size={20} />
          </button>
        </form>
        <div className="mic-container" onClick={() => handleIconClick('Voice Search')}>
          <Mic size={20} />
        </div>
      </div>

      <div className="navbar-right">
        <Video className="icon-btn" onClick={() => handleIconClick('Create')} />
        <Bell className="icon-btn" onClick={() => handleIconClick('Notifications')} />
        <div className="user-profile" onClick={() => handleIconClick('Profile')}>
          <User size={24} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;