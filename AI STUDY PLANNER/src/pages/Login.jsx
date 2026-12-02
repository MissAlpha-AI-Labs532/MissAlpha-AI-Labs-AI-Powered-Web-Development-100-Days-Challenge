
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiLogIn,
  FiBookOpen
} from "react-icons/fi";

import "../styles/Login.css";

function Login() {
  const navigate = useNavigate();

  // Show / Hide Password
  const [showPassword, setShowPassword] = useState(false);

  // Form Data
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // Error Message
  const [error, setError] = useState("");

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
  };

  // Handle Login
  const handleSubmit = (e) => {
    e.preventDefault();

    // Get Registered Users
    const existingUsers = JSON.parse(
      localStorage.getItem("studyUsers") || "[]"
    );

    // Find Matching Email and Password
    const user = existingUsers.find(
      (item) =>
        item.email.toLowerCase() ===
          formData.email.trim().toLowerCase() &&
        item.password === formData.password
    );

    // Check User Credentials
    if (!user) {
      setError("Invalid email or password. Please try again.");
      return;
    }

    // Save Logged-in User
    const loggedInUser = {
      id: user.id,
      name: user.name,
      email: user.email
    };

    sessionStorage.setItem(
      "currentUser",
      JSON.stringify(loggedInUser)
    );

    alert("Login Successful!");

    // Redirect to Dashboard
    navigate("/dashboard");
  };

  return (
    <div className="login-page">

      <div className="login-card">

        {/* Logo */}
        <div className="login-logo">
          <FiBookOpen />
        </div>

        {/* Heading */}
        <h1>Welcome Back!</h1>

        <p className="login-subtitle">
          Login to continue your learning journey.
        </p>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="login-input-group">

            <label>Email Address</label>

            <div className="login-input">
              <FiMail />

              <input
                type="email"
                name="email"
                placeholder="Enter your registered email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* Password */}
          <div className="login-input-group">

            <label>Password</label>

            <div className="login-input">
              <FiLock />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              {/* Show / Hide Password */}
              <span
                className="login-password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                role="button"
                tabIndex={0}
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    setShowPassword(!showPassword);
                  }
                }}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>

            </div>

          </div>

          {/* Error Message */}
          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            className="login-btn"
          >
            Login to Account
            <FiLogIn />
          </button>

        </form>

        {/* Register Link */}
        <div className="login-footer">
          Don't have an account?
          <Link to="/register"> Create Account</Link>
        </div>

        {/* Bottom Text */}
        <div className="login-bottom-text">
          Learn. Practice. Prepare. Grow.
        </div>

      </div>

    </div>
  );
}

export default Login;
