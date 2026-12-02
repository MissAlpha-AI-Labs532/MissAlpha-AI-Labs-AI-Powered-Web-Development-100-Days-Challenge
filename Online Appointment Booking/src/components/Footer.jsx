
import {
  FiCalendar,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiArrowUpRight
} from "react-icons/fi";

import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">

          <a href="/" className="footer-logo">
            <FiCalendar />
            Appoint<span>Ease</span>
          </a>

          <p>
            Making appointment booking simple,
            convenient and stress-free.
            Your time matters to us.
          </p>

          <div className="footer-socials">
            <a href="https://facebook.com" aria-label="Facebook"><FiFacebook /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FiInstagram /></a>
            <a href="https://linkedin.com" aria-label="LinkedIn"><FiLinkedin /></a>
          </div>

        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#services">Healthcare</a>
          <a href="#services">Consultation</a>
          <a href="#services">Online Meeting</a>
        </div>

        <div className="footer-newsletter">
          <h3>Stay Connected</h3>
          <p>Get updates about our latest services.</p>

          <a href="#contact" className="footer-contact-btn">
            Get In Touch <FiArrowUpRight />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 AppointEase. All rights reserved.</p>
        <p>Made with care for your time.</p>
      </div>

    </footer>
  );
}

export default Footer;
