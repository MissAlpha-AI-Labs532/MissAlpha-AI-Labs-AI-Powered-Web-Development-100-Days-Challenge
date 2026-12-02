
import { useState } from "react";

import {
  FiCalendar,
  FiMenu,
  FiX,
  FiArrowUpRight
} from "react-icons/fi";

import { Link } from "react-router-dom";

import "../styles/Navbar.css";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">

      <div className="nav-container">

        {/* LOGO */}
        <Link
          to="/"
          className="nav-logo"
          onClick={closeMenu}
        >
          <span className="logo-icon">
            <FiCalendar />
          </span>

          <span>
            Appoint<span className="logo-highlight">Ease</span>
          </span>
        </Link>

        {/* NAV LINKS */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/services" onClick={closeMenu}>
            Services
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About
          </Link>

          <Link to="/my-bookings" onClick={closeMenu}>
            My Bookings
          </Link>

          {/* ADMIN LOGIN */}
          <Link to="/admin-login" onClick={closeMenu}>
  Admin
</Link>

{/* Admin Customers */}
          <Link to="/admin/customers" onClick={closeMenu}>
            Customers
          </Link> 

          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>

          <Link
            to="/services"
            className="mobile-book-btn"
            onClick={closeMenu}
          >
            Book Appointment <FiArrowUpRight />
          </Link>

        </nav>

        {/* DESKTOP BUTTON */}
        <Link
          to="/services"
          className="nav-book-btn"
        >
          Book Now <FiArrowUpRight />
        </Link>

        {/* MOBILE MENU */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>

    </header>
  );
}

export default Navbar;
