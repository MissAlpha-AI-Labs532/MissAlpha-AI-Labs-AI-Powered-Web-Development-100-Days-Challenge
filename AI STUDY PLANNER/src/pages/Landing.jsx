
import { Link } from "react-router-dom";

import {
  FiArrowRight,
  FiBookOpen,
  FiCalendar,
  FiClock,
  FiTarget,
  FiTrendingUp,
  FiCheckCircle,
  FiZap,
  FiBarChart2,
  FiMenu
} from "react-icons/fi";

import "../styles/Landing.css";

function Landing() {

  const features = [
    {
      icon: <FiCalendar />,
      title: "Smart Study Planning",
      description:
        "Create personalized daily and weekly study schedules based on your availability."
    },
    {
      icon: <FiBookOpen />,
      title: "Manage Subjects",
      description:
        "Organize subjects, chapters and topics in one simple workspace."
    },
    {
      icon: <FiTarget />,
      title: "Track Your Goals",
      description:
        "Set learning goals and track your academic progress every day."
    },
    {
      icon: <FiClock />,
      title: "Focus Timer",
      description:
        "Stay focused with productive study sessions and regular breaks."
    },
    {
      icon: <FiBarChart2 />,
      title: "Progress Analytics",
      description:
        "Understand your study habits through simple progress charts."
    },
    {
      icon: <FiZap />,
      title: "AI Recommendations",
      description:
        "Get personalized study suggestions based on your learning priorities."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Add Your Subjects",
      description:
        "Enter your subjects, chapters, exams and academic goals."
    },
    {
      number: "02",
      title: "Create Your Plan",
      description:
        "Generate a balanced timetable based on your available study hours."
    },
    {
      number: "03",
      title: "Track Your Progress",
      description:
        "Complete study sessions and monitor your learning journey."
    }
  ];

  return (
    <div className="landing-page">

      {/* Navbar */}

      <header className="landing-navbar">

        <Link to="/" className="landing-logo">
          <span>✦</span>
          StudyFlow
        </Link>

        <nav className="landing-nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#about">About</a>
        </nav>

        <div className="landing-nav-buttons">

          <Link to="/dashboard" className="login-link">
            Demo Dashboard
          </Link>

          <Link to="/dashboard" className="nav-get-started">
            Get Started <FiArrowRight />
          </Link>

        </div>

      </header>


      {/* Hero Section */}

      <section className="hero-section" id="home">

        <div className="hero-content">

          <div className="hero-badge">
            <FiZap />
            Your Personal Study Companion
          </div>

          <h1>
            Study Smarter.
            <br />
            <span>Achieve More.</span>
          </h1>

          <p className="hero-description">
            Take control of your learning journey.
            Organize subjects, create smart study schedules,
            manage deadlines and track your progress
            — all in one place.
          </p>

          <div className="hero-buttons">

            <Link to="/dashboard" className="primary-btn">
              Get Started <FiArrowRight />
            </Link>

            <a href="#features" className="secondary-btn">
              Explore Features
            </a>

          </div>

          <div className="hero-trust">

            <div className="trust-icons">
              <span>📚</span>
              <span>🎯</span>
              <span>✨</span>
            </div>

            <p>Plan better. Learn consistently. Grow daily.</p>

          </div>

        </div>


        {/* Dashboard Preview */}

        <div className="hero-visual">

          <div className="preview-card">

            <div className="preview-header">
              <div>
                <span>YOUR DASHBOARD</span>
                <h3>Good Morning, Student! 👋</h3>
              </div>

              <div className="preview-avatar">S</div>
            </div>

            <div className="preview-stats">

              <div className="preview-stat">
                <span>Study Hours</span>
                <h2>4.5h</h2>
                <small>Today's goal: 6h</small>
              </div>

              <div className="preview-stat">
                <span>Completed</span>
                <h2>75%</h2>
                <small>Great progress!</small>
              </div>

            </div>

            <div className="preview-progress">

              <div className="progress-heading">
                <strong>Weekly Progress</strong>
                <span>75%</span>
              </div>

              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>

            </div>

            <div className="preview-tasks">

              <h4>Today's Study Plan</h4>

              <div className="preview-task">
                <span className="task-dot purple"></span>
                <div>
                  <strong>Mathematics</strong>
                  <small>09:00 AM - 10:00 AM</small>
                </div>
                <FiCheckCircle />
              </div>

              <div className="preview-task">
                <span className="task-dot blue"></span>
                <div>
                  <strong>Computer Science</strong>
                  <small>11:00 AM - 12:00 PM</small>
                </div>
                <FiClock />
              </div>

              <div className="preview-task">
                <span className="task-dot pink"></span>
                <div>
                  <strong>English Revision</strong>
                  <small>02:00 PM - 03:00 PM</small>
                </div>
                <FiClock />
              </div>

            </div>

          </div>

          <div className="floating-note">
            <FiTrendingUp />
            <div>
              <strong>You're improving!</strong>
              <small>Keep your study streak alive.</small>
            </div>
          </div>

        </div>

      </section>


      {/* Features Section */}

      <section className="features-section" id="features">

        <div className="section-heading">
          <span>OUR FEATURES</span>
          <h2>Everything You Need to Study Better</h2>
          <p>
            Simple and powerful tools to make your learning
            organized, productive and consistent.
          </p>
        </div>

        <div className="features-grid">

          {features.map((feature, index) => (

            <div className="feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

              <FiArrowRight className="feature-arrow" />

            </div>

          ))}

        </div>

      </section>


      {/* How It Works */}

      <section className="how-section" id="how-it-works">

        <div className="section-heading">
          <span>HOW IT WORKS</span>
          <h2>Start Your Learning Journey in 3 Steps</h2>
          <p>
            Getting organized has never been easier.
          </p>
        </div>

        <div className="steps-grid">

          {steps.map((step) => (

            <div className="step-card" key={step.number}>

              <span className="step-number">
                {step.number}
              </span>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>

          ))}

        </div>

      </section>


      {/* About Section */}

      <section className="about-section" id="about">

        <div className="about-content">

          <span>YOUR SUCCESS STARTS HERE</span>

          <h2>
            Make Every Study Hour
            <br />
            <span>Count.</span>
          </h2>

          <p>
            StudyFlow helps you turn academic goals into
            manageable daily actions. Plan your time,
            stay consistent and celebrate every achievement.
          </p>

          <Link to="/dashboard" className="primary-btn">
            Start Planning <FiArrowRight />
          </Link>

        </div>

        <div className="about-icon">
          <FiBookOpen />
          <FiTarget />
          <FiTrendingUp />
        </div>

      </section>


      {/* Footer */}

      <footer className="landing-footer">

        <Link to="/" className="landing-logo">
          <span>✦</span>
          StudyFlow
        </Link>

        <p>
          Plan Smart. Study Better. Achieve More.
        </p>

        <div>
          © 2026 StudyFlow. All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default Landing;
