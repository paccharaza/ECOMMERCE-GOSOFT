import React from 'react';
import { Link } from 'react-router-dom';
import './Styles/Navbar.css';
import bookIcon from '../assets/book-icon.png';

const Navbar = () => (
  <nav className="navbar">
    <div className="navbar-container">
      <div className="navbar-title-container">
        <img src={bookIcon} alt="Book Icon" className="navbar-icon" />
        <h1 className="navbar-title">E-Books</h1>
      </div>
      <ul className="navbar-nav">
        <li className="nav-item"><Link to="/home" className="nav-link">Home</Link></li>
        <li className="nav-item"><Link to="/add" className="nav-link">Add Book</Link></li>
        <li className="nav-item"><Link to="/login" className="nav-link">Logout</Link></li>
        {/* Add more navigation links as needed */}
      </ul>
    </div>
  </nav>
);

export default Navbar;
