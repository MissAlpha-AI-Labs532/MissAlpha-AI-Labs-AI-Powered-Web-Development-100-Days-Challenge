
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  FiMenu,
  FiBell,
  FiSearch,
  FiUser,
  FiUserPlus
} from "react-icons/fi";

import "../styles/Navbar.css";

function Navbar({ toggleSidebar }) {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  return (
    <header className="navbar">

      <div className="navbar-left">

        <button
          className="menu-btn"
          onClick={toggleSidebar}
        >
          <FiMenu />
        </button>

        <div className="navbar-brand">
          <span className="brand-icon">✦</span>
          <h2>Study<span>Flow</span></h2>
        </div>

      </div>

      <div className="navbar-search">
        <FiSearch />

        <input
          type="text"
          placeholder="Search subjects, tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="navbar-right">

        {/* Registration Button */}
        <button
          className="register-nav-btn"
          onClick={() => navigate("/register")}
          title="Register"
        >
          <FiUserPlus />
          <span>Register</span>
        </button>

        {/* Notification Button */}
        <button
          className="notification-btn"
          onClick={() => navigate("/notifications")}
          title="View Notifications"
        >
          <FiBell />
          <span className="notification-dot"></span>
        </button>

        {/* Profile Button */}
        <button
          className="profile-btn"
          onClick={() => navigate("/profile")}
          title="View Profile"
        >
          <FiUser />
        </button>

      </div>

    </header>
  );
}

export default Navbar;
