
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiLock,
  FiUser,
  FiLogIn
} from "react-icons/fi";

import "../styles/AdminLogin.css";

function AdminLogin() {

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ADMIN LOGIN FUNCTION
  const handleLogin = (e) => {

    e.preventDefault();

    if (
      username.trim() === "manu" &&
      password === "manu1234"
    ) {

      localStorage.setItem("adminLoggedIn", "true");

      setError("");

      // Open Admin Dashboard
      navigate("/admin", { replace: true });

    } else {

      setError("Invalid username or password!");

    }
  };

  return (

    <section className="admin-login-page">

      <div className="admin-login-card">

        {/* LOGIN ICON */}
        <div className="admin-login-icon">
          <FiLock />
        </div>

        <span>ADMIN PANEL</span>

        <h1>Welcome Back!</h1>

        <p>
          Login to manage your appointments.
        </p>

        {/* LOGIN FORM */}
        <form onSubmit={handleLogin}>

          {/* USERNAME */}
          <label>Username</label>

          <div className="admin-input-group">

            <FiUser />

            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              required
            />

          </div>

          {/* PASSWORD */}
          <label>Password</label>

          <div className="admin-input-group">

            <FiLock />

            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
            />

          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="admin-login-error">
              {error}
            </p>
          )}

          {/* LOGIN BUTTON */}
          <button type="submit">

            <FiLogIn />

            Login to Dashboard

          </button>

        </form>

        {/* DEMO CREDENTIALS */}
        {/* <div className="admin-demo-credentials">

          <strong>Admin Login Credentials</strong>

          <p>Username: manu</p>

          <p>Password: manu1234</p>

        </div> */}

      </div>

    </section>

  );
}

export default AdminLogin;
