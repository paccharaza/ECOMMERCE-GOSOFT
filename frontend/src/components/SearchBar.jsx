import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa'; // Import search icon from react-icons
import './Styles/SearchBar.css';

const SearchBar = ({ books, onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for books..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
      <button onClick={handleSearch} className="search-button">
        <FaSearch className="search-icon" /> {/* Search icon */}
      </button>

      {/* Ensure books is defined before mapping */}
      {books && books.map(book => (
        <div key={book._id} className="book-item">
          {/* Render book details here */}
        </div>
      ))}
    </div>
  );
};

export default SearchBar;
