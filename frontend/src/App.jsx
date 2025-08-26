import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import LoginNavbar from './components/Navbarlogin';
import Home from './pages/Home';
import AddBookPage from './pages/AddBookPage';
import DetailPage from './pages/DetailPage';
import EditBookPage from './pages/EditBookPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Logout from './components/Logout';

import './App.css';

const App = () => (
  <Router>
    <div className="app">
      <NavbarOrLoginNavbar />

      <Routes>
        <Route path="/home" exact element={<Home />} />
        <Route path="/add" element={<AddBookPage />} />
        <Route path="/books/:id" element={<DetailPage />} />
        <Route path="/books/:id/edit" element={<EditBookPage />} />
        <Route path="/logout" element={<Logout />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </div>
  </Router>
);





const NavbarOrLoginNavbar = () => {
  const location = useLocation();

  // เช็คเงื่อนไขเพื่อตัดสินใจว่าจะแสดง Navbar หรือ LoginNavbar
  if (location.pathname.startsWith('/login') || location.pathname.startsWith('/register')) {
    return <LoginNavbar />;
  } else {
    return <Navbar />;
  }
};

export default App;
