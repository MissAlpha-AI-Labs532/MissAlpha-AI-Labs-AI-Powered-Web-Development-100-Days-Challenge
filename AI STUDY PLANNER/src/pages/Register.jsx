
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiUserPlus
} from "react-icons/fi";

import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    const existingUsers = JSON.parse(
      localStorage.getItem("studyUsers") || "[]"
    );

    const userExists = existingUsers.find(
      (user) => user.email === formData.email
    );

    if (userExists) {
      alert("Email already registered!");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      password: formData.password
    };

    localStorage.setItem(
      "studyUsers",
      JSON.stringify([...existingUsers, newUser])
    );

    alert("Registration Successful!");

    navigate("/login");
  };

  return (
    <div className="register-page">

      <div className="register-card">

        <div className="register-icon">
          <FiUserPlus />
        </div>

        <h1>Create Account</h1>

        <p className="register-subtitle">
          Join AI Study Planner and organize your learning.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="register-input-group">
            <label>Full Name</label>
            <div className="register-input">
              <FiUser />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="register-input-group">
            <label>Email Address</label>
            <div className="register-input">
              <FiMail />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="register-input-group">
            <label>Password</label>
            <div className="register-input">
              <FiLock />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
              <span
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>
            </div>
          </div>

          <div className="register-input-group">
            <label>Confirm Password</label>
            <div className="register-input">
              <FiLock />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className="register-btn">
            Create Account
            <FiUserPlus />
          </button>

        </form>

        <div className="register-footer">
          Already have an account?
          <Link to="/login"> Login</Link>
        </div>

      </div>

    </div>
  );
}

export default Register;
