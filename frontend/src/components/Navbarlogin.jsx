import React from 'react';
import { Link } from 'react-router-dom';
import './Styles/Navbar.css';
import bookIcon from '../assets/book-icon.png'; // Assuming your book icon image is stored in the same directory as this component

const NavbarLogin = () => (
  <nav className="navbar">
    <div className="navbar-container">
      <div className="navbar-title-container">
        <img src={bookIcon} alt="Book Icon" className="navbar-icon" />
        <h1 className="navbar-title">E-Books</h1>
      </div>
      <ul className="navbar-nav">
        <li className="nav-item"><Link to="/register" className="nav-link">Register</Link></li>
        <li className="nav-item"><Link to="/login" className="nav-link">Login</Link></li>
        {/* Add more navigation links as needed */}
      </ul>
    </div>
  </nav>
);

export default NavbarLogin;
