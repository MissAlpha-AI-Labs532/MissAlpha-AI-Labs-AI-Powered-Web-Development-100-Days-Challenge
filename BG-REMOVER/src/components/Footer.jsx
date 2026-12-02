
import {
  FiImage,
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiArrowUp,
  FiMail,
  FiShield,
  FiZap
} from "react-icons/fi";

import "../styles/Footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* BRAND */}
        <div className="footer-brand">
          <h2>
            <FiImage />
            BG<span>Studio</span>
          </h2>

          <p>
            Transform your images with the power of AI.
            Remove backgrounds instantly and create
            professional-quality images in seconds.
          </p>

          <div className="footer-socials">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <FiGithub />
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FiLinkedin />
            </a>

            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FiInstagram />
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          {/* <a href="/services">Services</a>
          <a href="/contact">Contact</a> */}
        </div>

        {/* SERVICES */}
        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="/remove-background">Background Remover</a>
          <a href="/image-editor">AI Image Editing</a>
          <a href="/features">Features</a>
          <a href="/how-it-works">How It Works</a>
        </div>

        {/* FEATURES */}
        <div className="footer-features">
          <h3>Why BG Studio?</h3>

          <p><FiZap /> AI Powered Technology</p>
          <p><FiShield /> Secure Image Processing</p>
          <p><FiImage /> High Quality Results</p>
          <p><FiMail /> Easy To Use</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} BG Studio.
          All Rights Reserved.
        </p>

        <p>Designed with ❤️ for creators</p>

        <button onClick={scrollToTop} className="back-top">
          <FiArrowUp />
        </button>
      </div>

    </footer>
  );
}

export default Footer;
