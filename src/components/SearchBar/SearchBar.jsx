import React from 'react';
import './SearchBar.css';

const SearchBar = ({ searchTerm, onSearchChange, onClearSearch }) => {
  return (
    <div className="search-container">
      <div className="search-bar">
        <div className="search-input-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search books by title or author..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={onClearSearch}
              title="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>
      {searchTerm && (
        <div className="search-info">
          <span>Searching for: "{searchTerm}"</span>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
