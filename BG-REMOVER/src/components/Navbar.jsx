
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  // FiImage,
  FiMenu,
  FiX,
  FiHome,
  FiInfo,
  FiZap
} from "react-icons/fi";

import "../styles/Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      {/* <Link to="" className="navbar-logo" onClick={closeMenu}>
        <div className="logo-icon">
          <FiImage />
        </div>

        <span>
          Removix<span className="logo-ai"> AI</span>
        </span>
      </Link> */}
      <div>
       <img
                src="/public/r.png"
                alt="Removix AI Background Removal"
                className="r-logo"
              />
              <span>Removix<span className="logo-ai"> AI</span>
        </span>
        </div>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>

        <Link to="/" onClick={closeMenu}>
          <FiHome /> Home
        </Link>

        <Link to="/about" onClick={closeMenu}>
          <FiInfo /> About
        </Link>

        <Link to="/remove-bg" onClick={closeMenu}>
          <FiZap /> Remove Background
        </Link>

      </div>

      <Link to="/remove-bg" className="navbar-btn">
        Get Started <FiZap />
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

    </nav>
  );
}

export default Navbar;
