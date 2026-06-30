import React, { useState, useEffect, useRef } from 'react';
import { SearchIcon, TrashIcon, ClockIcon } from './WeatherIcons';

const Search = ({ onSearch, history, onClearHistory, onDeleteHistoryItem }) => {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if user clicks outside of search container
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setShowDropdown(false);
    }
  };

  const handleHistoryClick = (item) => {
    onSearch(item);
    setQuery('');
    setShowDropdown(false);
  };

  return (
    <div className="search-container" ref={dropdownRef}>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <div className="search-icon-inside">
            <SearchIcon className="text-slate-400" />
          </div>
          <input
            type="text"
            className="search-input"
            placeholder="Search city (e.g. New York, Paris, Tokyo)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setShowDropdown(true)}
          />
        </div>
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {showDropdown && history && history.length > 0 && (
        <div className="search-history-dropdown">
          <div className="dropdown-header">
            <span>Recent Searches</span>
            <button 
              type="button" 
              className="clear-history-btn" 
              onClick={onClearHistory}
            >
              Clear All
            </button>
          </div>
          {history.map((item, idx) => (
            <div key={idx} className="history-item">
              <button
                type="button"
                className="history-item-left"
                style={{ background: 'none', border: 'none', color: 'inherit', font: 'inherit', cursor: 'pointer', flex: 1, textAlign: 'left', display: 'flex', alignItems: 'center' }}
                onClick={() => handleHistoryClick(item)}
              >
                <ClockIcon style={{ marginRight: '8px', opacity: 0.6 }} />
                <span>{item}</span>
              </button>
              <button
                type="button"
                className="delete-history-item"
                onClick={(e) => {
                  e.stopPropagation(); // prevent searching the item
                  onDeleteHistoryItem(item);
                }}
                title="Remove from history"
              >
                <TrashIcon />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
