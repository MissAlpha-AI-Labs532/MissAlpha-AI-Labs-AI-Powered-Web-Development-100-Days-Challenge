
import { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiX,
  FiCheckCircle
} from "react-icons/fi";

import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setShowSuccess(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <section className="contact-page">

      <div className="contact-container">

        {/* Header */}
        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h1>Contact Us</h1>
          <p>
            Have questions or need assistance?
            We are always here to help you.
          </p>
        </div>

        <div className="contact-wrapper">

          {/* Contact Information */}
          <div className="contact-info">

            <h2>Let's Talk</h2>

            <p>
              Get in touch with us for any queries
              regarding your appointments.
            </p>

            <div className="contact-info-item">
              <div className="contact-icon">
                <FiMail />
              </div>
              <div>
                <h4>Email Address</h4>
                <p>email@example.com</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <FiPhone />
              </div>
              <div>
                <h4>Phone Number</h4>
                <p>+91 xxxxxxxxxx</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-icon">
                <FiMapPin />
              </div>
              <div>
                <h4>Our Location</h4>
                <p>India</p>
              </div>
            </div>

          </div>

          {/* Contact Form */}
          <div className="contact-form">

            <h2>Send Us a Message</h2>

            <form onSubmit={handleSubmit}>

              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Enter subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Your Message</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit-btn">
                Send Message <FiSend />
              </button>

            </form>

          </div>

        </div>
      </div>

      {/* Success Popup */}
      {showSuccess && (
        <div
          className="success-overlay"
          onClick={() => setShowSuccess(false)}
        >
          <div
            className="success-popup"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="success-close"
              onClick={() => setShowSuccess(false)}
              aria-label="Close popup"
            >
              <FiX />
            </button>

            <div className="success-icon">
              <FiCheckCircle />
            </div>

            <h2>Message Sent!</h2>

            <p>
              Thank you for contacting us.
              Your message has been submitted successfully.
              We will get back to you soon.
            </p>

            <button
              className="success-ok-btn"
              onClick={() => setShowSuccess(false)}
            >
              Okay, Got It!
            </button>

          </div>
        </div>
      )}

    </section>
  );
}
export default Contact;
