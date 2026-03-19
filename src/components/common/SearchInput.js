import React, { useState } from 'react';
import './SearchInput.css';

function SearchInput({
  placeholder = 'SEARCH POKEDEX...',
  onSearch,
  onClear,
  loading = false,
}) {
  const [localValue, setLocalValue] = useState('');

  const handleChange = (e) => {
    const val = e.target.value;
    setLocalValue(val);
    onSearch(val);
  };

  const handleClear = () => {
    setLocalValue('');
    onClear();
  };

  return (
    <div className="search-input-wrapper">
      <form className="search-input" onSubmit={(e) => e.preventDefault()}>
        <svg 
          className="search-input__icon-svg" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>

        <input
          type="text"
          className="search-input__field"
          placeholder={placeholder}
          value={localValue}
          onChange={handleChange}
        />

        <div className="search-input__actions">
          {localValue && !loading && (
            <button type="button" className="search-input__clear" onClick={handleClear}>
              ✕
            </button>
          )}
          {loading && <div className="search-input__spinner" />}
        </div>
      </form>
    </div>
  );
}

export default SearchInput;