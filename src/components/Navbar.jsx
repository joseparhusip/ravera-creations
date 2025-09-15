import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import '../css/NavbarFooter.css'; // Using the same CSS

const Navbar = () => {
  // State to manage the click event of the hamburger menu
  const [click, setClick] = useState(false);

  // Function to toggle the menu
  const handleClick = () => setClick(!click);

  // Function to close the mobile menu (used when a link is clicked)
  const closeMobileMenu = () => setClick(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo on the left */}
        <Link to="/" className="navbar-logo" onClick={closeMobileMenu}>
          RAVERA
        </Link>

        {/* Hamburger Menu Icon */}
        <div className="menu-icon" onClick={handleClick}>
          {/* Shows hamburger or 'X' icon based on the 'click' state */}
          <i className={click ? 'fas fa-times' : 'fas fa-bars'} />
        </div>
        
        {/* Navigation Menu */}
        {/* Applies the 'active' class when 'click' is true to show the menu */}
        <ul className={click ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <NavLink to="/" className="nav-links" onClick={closeMobileMenu} end>
              UTAMA
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/tentang" className="nav-links" onClick={closeMobileMenu}>
              TENTANG
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/layanan" className="nav-links" onClick={closeMobileMenu}>
              LAYANAN
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/portfolio" className="nav-links" onClick={closeMobileMenu}>
              PORTFOLIO
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/kontak" className="nav-links" onClick={closeMobileMenu}>
              KONTAK
            </NavLink>
          </li>
        </ul>

        {/* Profile Icon on the right (remains visible) */}
        <div className="navbar-profile-icon">
          <Link to="/profile" className="nav-links-icon">
            <i className="fas fa-user-circle"></i>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;