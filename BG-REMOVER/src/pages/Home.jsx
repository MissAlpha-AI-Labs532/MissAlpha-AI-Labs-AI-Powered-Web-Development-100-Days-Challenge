
import {
  FiUploadCloud,
  FiImage,
  FiZap,
  FiShield,
  FiDownload
} from "react-icons/fi";

import "../styles/Home.css";

function Home() {
  return (
    <>
      <section className="hero-section" id="home">

        <div className="hero-content">

          <div className="hero-badge" >
            <FiZap />
            AI POWERED IMAGE EDITING
          </div>

          <h1>
            Remove Backgrounds.
            <span> Keep The Magic.</span>
          </h1>

          <p className="hero-description">
            Transform your images in seconds with AI.
            Remove unwanted backgrounds and create
            beautiful transparent images effortlessly.
          </p>

          <div className="hero-buttons">
            <a href="#remove-bg" className="hero-primary-btn">
              <FiUploadCloud />
              Remove Background
            </a>

            <a href="#features" className="hero-secondary-btn">
              Explore Features
            </a>
          </div>

          <div className="hero-stats">

            <div>
              <FiZap />
              <span>AI Powered</span>
            </div>

            <div>
              <FiShield />
              <span>Easy to Use</span>
            </div>

            <div>
              <FiDownload />
              <span>PNG Download</span>
            </div>

          </div>

        </div>

        {/* HERO IMAGE CARD */}

        <div className="hero-visual">

          <div className="floating-card card-one">
            <FiZap />
            <span>AI Magic</span>
          </div>

          <div className="image-demo-card">

            <div className="demo-header">
              <span className="demo-dot"></span>
              <span className="demo-dot"></span>
              <span className="demo-dot"></span>
              <p>BG Studio AI</p>
            </div>

            <div className="demo-image">

              <img
                src="/bg-img.jpg"
                alt="BG Studio AI Background Removal"
                className="hero-demo-image"
              />

            </div>

            <div className="demo-footer">
              <span>✓ Transparent PNG</span>
              <span>HD Quality</span>
            </div>

          </div>

          <div className="floating-card card-two">
            <FiShield />
            <span>Clean Results</span>
          </div>

        </div>

      </section>

      {/* FEATURES INTRODUCTION */}

      <section className="features-intro" id="features">

        <div className="features-heading">
          <span>WHY BG STUDIO AI?</span>

          <h2>
            Background Removal
            <span> Made Simple.</span>
          </h2>

          <p>
            Everything you need to make your images
            look clean, professional and beautiful.
          </p>
        </div>

        <div className="feature-cards">

          <div className="feature-card">
            <FiZap />
            <h3>AI Technology</h3>
            <p>
              Smart background detection with AI-powered processing.
            </p>
          </div>

          <div className="feature-card">
            <FiImage />
            <h3>High Quality</h3>
            <p>
              Get clean and transparent image results.
            </p>
          </div>

          <div className="feature-card">
            <FiDownload />
            <h3>Easy Download</h3>
            <p>
              Download your processed images in PNG format.
            </p>
          </div>

        </div>

      </section>
    </>
  );
}

export default Home;
