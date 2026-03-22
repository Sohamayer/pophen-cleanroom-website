import React, { useState } from 'react';
import './Header.css';
import logo from '../../assets/pophen-logo.webp';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="main-header">
      <div className="header-container">
        {/* Logo Section */}
        <div className="logo-section">
          <img src={logo} loading="lazy" alt="Pophen Logo" className="header-logo" />
        </div>

        {/* Hamburger Toggle (Visible only on mobile) */}
        <button className={`menu-toggle ${isMenuOpen ? 'open' : ''}`} onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        {/* Navigation Section */}
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><a href="/" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            
            <li className="dropdown">
              <a href="/activities" className="drop-link">
                Activities
              </a>
            </li>

            <li className="dropdown"> 
              <a href="#products" className="drop-link"> 
                Products <span className="arrow"></span> 
              </a>
              <ul className="dropdown-menu">
                <li><a href="/cleanroomwalls" onClick={() => setIsMenuOpen(false)}>Cleanroom walls</a></li>
                <li><a href="/ceilings" onClick={() => setIsMenuOpen(false)}>Ceilings</a></li>
                <li><a href="/doors" onClick={() => setIsMenuOpen(false)}>Doors</a></li>
                <li><a href="/CleanroomWindows" onClick={() => setIsMenuOpen(false)}>Cleanroom windows</a></li>
                <li><a href="/mobilecleanairunit" onClick={() => setIsMenuOpen(false)}>Mobile Clean Air Unit</a></li> 
              </ul>
            </li>

            <li><a href="/about" onClick={() => setIsMenuOpen(false)}>About us</a></li>
            <li><a href="/contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  ); 
};

export default Header;