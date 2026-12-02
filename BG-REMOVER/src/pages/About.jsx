
import React from "react";
import {
  FiImage,
  FiZap,
  FiShield,
  FiDownload,
  FiLayers,
  FiCpu
} from "react-icons/fi";

import "../styles/About.css";

function About() {
  const features = [
    {
      icon: <FiZap />,
      title: "Fast Processing",
      description:
        "Remove image backgrounds in seconds with a simple and smooth process."
    },
    {
      icon: <FiImage />,
      title: "High Quality",
      description:
        "Get clean and professional images with accurate background removal."
    },
    {
      icon: <FiShield />,
      title: "Easy to Use",
      description:
        "A simple interface that makes background removal easy for everyone."
    },
    {
      icon: <FiDownload />,
      title: "Instant Download",
      description:
        "Download your background-free images whenever processing is complete."
    },
    {
      icon: <FiLayers />,
      title: "Multiple Uses",
      description:
        "Perfect for product photos, social media, portfolios and creative projects."
    },
    {
      icon: <FiCpu />,
      title: "AI Powered",
      description:
        "Uses intelligent image processing to separate subjects from backgrounds."
    }
  ];

  return (
    <div className="about-page" id="about">

      {/* HERO SECTION */}
      <section className="about-hero">
        <span className="about-tag">ABOUT OUR PROJECT</span>

        <h1>
          Make Your Images
          <span> Background Free</span>
        </h1>

        <p>
          Transform ordinary images into clean, professional visuals
          with the power of AI. Upload, remove backgrounds and
          download your images in just a few clicks.
        </p>

        <a href="/remove-bg" className="about-btn">
          Try It Now →
        </a>
      </section>

      {/* PROJECT INTRO */}
      <section className="about-intro">
        <div className="about-intro-content">
          <span className="section-label">WHO WE ARE</span>

          <h2>
            Smart Image Editing.
            <span> Made Simple.</span>
          </h2>

          <p>
            AI Image Background Remover is a web-based tool designed
            to make image editing faster and easier. It helps users
            remove unwanted backgrounds from images without requiring
            advanced editing skills.
          </p>

          <p>
            Whether you are a student, designer, content creator or
            business owner, our platform helps you create clean images
            for your personal and professional needs.
          </p>
        </div>

        <div className="about-visual">
          <div className="visual-icon">
            <FiImage />
          </div>
          <h3>Remove Background</h3>
          <p>Upload. Process. Download.</p>
          <div className="visual-line"></div>
          <span>Powered by AI Technology</span>
        </div>
      </section>

      {/* FEATURES */}
      <section className="about-features">
        <div className="about-heading">
          <span className="section-label">WHAT WE OFFER</span>
          <h2>Powerful Features</h2>
          <p>Everything you need for easy image background removal.</p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="about-process">
        <span className="section-label">SIMPLE PROCESS</span>
        <h2>How It Works</h2>

        <div className="process-grid">
          <div className="process-card">
            <span>01</span>
            <h3>Upload Image</h3>
            <p>Select an image from your device.</p>
          </div>

          <div className="process-card">
            <span>02</span>
            <h3>Remove Background</h3>
            <p>Let the image processing service remove the background.</p>
          </div>

          <div className="process-card">
            <span>03</span>
            <h3>Download Result</h3>
            <p>Download your processed image and use it anywhere.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>Ready to Transform Your Images?</h2>
        <p>
          Experience simple and powerful background removal.
        </p>
        <a href="/" className="about-btn">
          Start Removing Background →
        </a>
      </section>

    </div>
  );
}

export default About;
