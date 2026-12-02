
import { Link } from "react-router-dom";

import {
  FiCalendar,
  FiClock,
  FiShield,
  FiUsers,
  FiCheckCircle,
  FiArrowRight,
  FiHeart
} from "react-icons/fi";

import "../styles/About.css";

function About() {
  return (
    <section className="about-page">

      {/* HERO SECTION */}
      <div className="about-hero">

        <div className="about-hero-content">
          <span className="about-tag">ABOUT OUR PLATFORM</span>

          <h1>
            Making Appointments
            <span> Simple & Easy</span>
          </h1>

          <p>
            We make appointment booking easier, faster
            and more convenient. Our platform helps you
            book your appointments anytime, anywhere.
          </p>

          <Link to="/services" className="about-btn">
            Explore Services <FiArrowRight />
          </Link>
        </div>

        <div className="about-hero-card">
          <div className="about-card-icon">
            <FiCalendar />
          </div>

          <h3>Smart Appointment Booking</h3>

          <p>
            Book your appointments in just a few clicks.
            Save your time and enjoy a simple experience.
          </p>

          <div className="about-card-bottom">
            <FiCheckCircle />
            Easy & Convenient Booking
          </div>
        </div>

      </div>

      {/* ABOUT US SECTION */}
      <div className="about-intro">

        <div className="about-intro-content">
          <span className="about-subtitle">WHO WE ARE</span>

          <h2>
            Your Time Matters.
            <span> We Make It Easier.</span>
          </h2>

          <p>
            Our Online Appointment Booking System is
            designed to simplify the way people schedule
            appointments.
          </p>

          <p>
            Instead of waiting in long queues or making
            phone calls, users can explore available
            services, select their preferred date and
            time, and book appointments online.
          </p>

          <p>
            Our goal is to provide a smooth, reliable
            and user-friendly booking experience.
          </p>
        </div>

        <div className="about-intro-visual">
          <div className="about-visual-box">
            <FiCalendar />
            <h3>Book Anytime</h3>
            <p>Your appointment, your schedule.</p>
          </div>
        </div>

      </div>

      {/* WHY CHOOSE US */}
      <div className="about-why">

        <div className="about-section-heading">
          <span>WHY CHOOSE US</span>
          <h2>Everything Made Simple</h2>
          <p>
            We focus on making your appointment
            booking experience better.
          </p>
        </div>

        <div className="about-features">

          <div className="about-feature-card">
            <div className="feature-icon">
              <FiCalendar />
            </div>
            <h3>Easy Booking</h3>
            <p>
              Book your appointments with a simple
              and user-friendly process.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="feature-icon">
              <FiClock />
            </div>
            <h3>Save Time</h3>
            <p>
              Avoid long queues and book your
              appointment from anywhere.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="feature-icon">
              <FiShield />
            </div>
            <h3>Secure Experience</h3>
            <p>
              Enjoy a reliable booking experience
              with a focus on user convenience.
            </p>
          </div>

          <div className="about-feature-card">
            <div className="feature-icon">
              <FiUsers />
            </div>
            <h3>User Friendly</h3>
            <p>
              Simple navigation and easy access
              make booking convenient for everyone.
            </p>
          </div>

        </div>
      </div>

      {/* STATS SECTION */}
      <div className="about-stats">

        <div className="about-stat-item">
          <FiUsers />
          <h2>100%</h2>
          <p>User Focused</p>
        </div>

        <div className="about-stat-item">
          <FiCalendar />
          <h2>24/7</h2>
          <p>Online Access</p>
        </div>

        <div className="about-stat-item">
          <FiClock />
          <h2>Easy</h2>
          <p>Time Management</p>
        </div>

        <div className="about-stat-item">
          <FiHeart />
          <h2>Simple</h2>
          <p>Booking Experience</p>
        </div>

      </div>

      {/* CTA SECTION */}
      <div className="about-cta">

        <h2>Ready to Book Your Appointment?</h2>

        <p>
          Experience a smarter and easier way
          to manage your appointments.
        </p>

        <Link to="/services" className="about-cta-btn">
          Book Your Appointment <FiArrowRight />
        </Link>

      </div>

    </section>
  );
}

export default About;
