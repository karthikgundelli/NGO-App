import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './style.css';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <img
            src="https://logos.textgiraffe.com/logos/logo-name/Basti-designstyle-cartoon-m.png"
            alt="Logo"
          />
        </div>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/about us" onClick={() => setIsOpen(false)}>About</Link></li>
          <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
          <li><Link to="/volunteer" onClick={() => setIsOpen(false)}>Volunteer</Link></li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
