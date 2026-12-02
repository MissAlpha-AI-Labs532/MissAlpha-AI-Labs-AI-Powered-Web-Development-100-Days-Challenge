
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiShield,
  FiHeart,
  FiVideo,
  FiUsers,
  FiStar
} from "react-icons/fi";

import "../styles/Home.css";

const services = [
  {
    icon: <FiHeart />,
    title: "Healthcare",
    description: "Book appointments with professional healthcare providers.",
    color: "mint",
    duration: "30 Minutes",
    price: "$30"
  },
  {
    icon: <FiUsers />,
    title: "Consultation",
    description: "Get expert advice and personalized consultation.",
    color: "lavender",
    duration: "30 Minutes",
    price: "$25"
  },
  {
    icon: <FiVideo />,
    title: "Online Meeting",
    description: "Connect with experts from anywhere, anytime.",
    color: "peach",
    duration: "30 Minutes",
    price: "$20"
  }
];

const steps = [
  {
    number: "01",
    icon: <FiCalendar />,
    title: "Choose a Service",
    description: "Select the service that best matches your needs."
  },
  {
    number: "02",
    icon: <FiClock />,
    title: "Pick a Time",
    description: "Choose your preferred date and available time slot."
  },
  {
    number: "03",
    icon: <FiCheckCircle />,
    title: "Confirm Booking",
    description: "Enter your details and confirm your appointment."
  }
];

const benefits = [
  {
    icon: <FiClock />,
    title: "Save Your Time",
    description: "Book appointments without waiting in long queues."
  },
  {
    icon: <FiShield />,
    title: "Easy & Secure",
    description: "A simple and reliable appointment management experience."
  },
  {
    icon: <FiHeart />,
    title: "Personalized Care",
    description: "Choose services according to your individual needs."
  }
];

function Home() {
  return (
    <main>

      {/* HERO SECTION */}

      <section className="hero-section" id="home">

        <div className="hero-container">

          <div className="hero-content animate-up">

            <span className="hero-label">
              <FiStar /> YOUR TIME, YOUR CHOICE
            </span>

            <h1>
              Book Your Next
              <span> Appointment </span>
              With Ease.
            </h1>

            <p>
              Discover a smarter way to manage your appointments.
              Choose your service, select your time and book
              everything in just a few clicks.
            </p>

            <div className="hero-buttons">
              <a href="#services" className="primary-btn">
                Book Appointment <FiArrowUpRight />
              </a>

              <a href="#about" className="secondary-btn">
                Explore More <FiArrowRight />
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <h3>Easy</h3>
                <p>Quick Booking</p>
              </div>

              <div>
                <h3>24/7</h3>
                <p>Online Access</p>
              </div>

              <div>
                <h3>100%</h3>
                <p>Convenient</p>
              </div>
            </div>

          </div>

          {/* HERO VISUAL */}

          <div className="hero-visual">

            <div className="hero-circle circle-one"></div>
            <div className="hero-circle circle-two"></div>

            <div className="booking-preview floating">

              <div className="preview-top">
                <div>
                  <span>YOUR APPOINTMENT</span>
                  <h3>Schedule Overview</h3>
                </div>

                <span className="preview-icon">
                  <FiCalendar />
                </span>
              </div>

              <div className="preview-date">
                <div>
                  <span>MON</span>
                  <h3>16</h3>
                </div>

                <div>
                  <span>TUE</span>
                  <h3>17</h3>
                </div>

                <div className="selected-date">
                  <span>WED</span>
                  <h3>18</h3>
                </div>

                <div>
                  <span>THU</span>
                  <h3>19</h3>
                </div>
              </div>

              <div className="preview-divider"></div>

              <div className="preview-service">
                <div className="preview-service-icon">
                  <FiHeart />
                </div>

                <div>
                  <h4>Healthcare Visit</h4>
                  <p>30 Minutes Session</p>
                </div>
              </div>

              <div className="preview-time">
                <FiClock />
                <span>10:30 AM - 11:00 AM</span>
                <span className="available-tag">Available</span>
              </div>

              <div className="preview-confirm">
                <FiCheckCircle /> Appointment Ready
              </div>

            </div>

            <div className="floating-note note-one">
              <FiCheckCircle />
              <div>
                <strong>Easy Booking</strong>
                <span>Just a few clicks</span>
              </div>
            </div>

            <div className="floating-note note-two">
              <FiStar />
              <div>
                <strong>Smart Scheduling</strong>
                <span>Choose your time</span>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* SERVICES SECTION */}

      <section className="services-section" id="services">

        <div className="section-heading">
          <span className="section-label">OUR SERVICES</span>

          <h2>
            Explore Our Popular
            <span> Services</span>
          </h2>

          <p>
            Find the right service and book your appointment
            at a time that works for you.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service, index) => (
            <div
              className="service-card"
              key={service.title}
              style={{ animationDelay: `${index * 0.15}s` }}
            >

              <div className={`service-icon ${service.color}`}>
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-info">
                <span><FiClock /> {service.duration}</span>
                <strong>{service.price}</strong>
              </div>

              <a href="#contact" className="service-link">
                Book Service <FiArrowUpRight />
              </a>

            </div>
          ))}

        </div>

      </section>


      {/* HOW IT WORKS */}

      <section className="steps-section" id="about">

        <div className="section-heading">
          <span className="section-label">SIMPLE PROCESS</span>

          <h2>
            How It <span>Works</span>
          </h2>

          <p>
            Booking your next appointment is easier than ever.
            Just follow these three simple steps.
          </p>
        </div>

        <div className="steps-grid">

          {steps.map((step) => (
            <div className="step-card" key={step.number}>

              <span className="step-number">
                {step.number}
              </span>

              <div className="step-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}

        </div>

      </section>


      {/* BENEFITS SECTION */}

      <section className="benefits-section">

        <div className="benefits-container">

          <div className="benefits-content">

            <span className="section-label">
              WHY CHOOSE US
            </span>

            <h2>
              Make Your Scheduling
              <span> Simple & Smart.</span>
            </h2>

            <p>
              We make appointment management simple,
              convenient and accessible. Spend less time
              scheduling and more time doing what matters.
            </p>

            <a href="#services" className="primary-btn">
              Get Started <FiArrowUpRight />
            </a>

          </div>

          <div className="benefits-grid">

            {benefits.map((benefit, index) => (
              <div className="benefit-card" key={benefit.title}>

                <div className={`benefit-icon benefit-${index}`}>
                  {benefit.icon}
                </div>

                <h3>{benefit.title}</h3>

                <p>{benefit.description}</p>

              </div>
            ))}

          </div>

        </div>

      </section>


      {/* FAQ SECTION */}

      <section className="faq-section">

        <div className="section-heading">
          <span className="section-label">HAVE QUESTIONS?</span>

          <h2>
            Frequently Asked <span>Questions</span>
          </h2>
        </div>

        <div className="faq-container">

          <details className="faq-item">
            <summary>How can I book an appointment?</summary>
            <p>
              Simply select a service, choose an available date
              and time, enter your details and confirm your booking.
            </p>
          </details>

          <details className="faq-item">
            <summary>Can I cancel my appointment?</summary>
            <p>
              Yes. You can manage and cancel eligible future
              appointments from your My Appointments page.
            </p>
          </details>

          <details className="faq-item">
            <summary>Can I change my appointment time?</summary>
            <p>
              Yes. You can reschedule your appointment to
              another available time slot.
            </p>
          </details>

        </div>

      </section>


      {/* CTA SECTION */}

      <section className="cta-section" id="contact">

        <div className="cta-content">
          <span>READY TO GET STARTED?</span>

          <h2>
            Your Next Appointment
            Starts Right Here.
          </h2>

          <p>
            Make your schedule easier with AppointEase.
            Book your appointment today.
          </p>

          <a href="#services" className="cta-button">
            Book Your Appointment <FiArrowUpRight />
          </a>
        </div>

      </section>

    </main>
  );
}

export default Home;
