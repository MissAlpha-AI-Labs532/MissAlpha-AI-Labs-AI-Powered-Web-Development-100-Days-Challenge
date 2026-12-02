
import { Link } from "react-router-dom";
import {
  FiCheckCircle,
  FiCalendar,
  FiClock,
  FiUser,
  FiHash
} from "react-icons/fi";

import "../styles/BookingConfirmation.css";

function BookingConfirmation() {

  const savedBooking = localStorage.getItem("latestBooking");

  const booking = savedBooking
    ? JSON.parse(savedBooking)
    : null;

  if (!booking) {
    return (
      <div className="confirmation-empty">
        <h2>No Booking Found</h2>
        <p>Please book an appointment first.</p>

        <Link to="/services">
          Browse Services
        </Link>
      </div>
    );
  }

  return (
    <section className="confirmation-page">

      <div className="confirmation-card">

        <div className="success-icon">
          <FiCheckCircle />
        </div>

        <span className="confirmation-label">
          APPOINTMENT SUCCESSFUL
        </span>

        <h1>Booking Confirmed!</h1>

        <p className="confirmation-description">
          Your appointment has been successfully booked.
          Thank you for choosing AppointEase.
        </p>

        <div className="booking-id">
          <FiHash />
          Booking ID: <strong>{booking.bookingId}</strong>
        </div>

        <div className="confirmation-details">

          <div className="confirmation-row">
            <FiCalendar />
            <div>
              <span>Appointment Date</span>
              <strong>{booking.date}</strong>
            </div>
          </div>

          <div className="confirmation-row">
            <FiClock />
            <div>
              <span>Appointment Time</span>
              <strong>{booking.time}</strong>
            </div>
          </div>

          <div className="confirmation-row">
            <FiUser />
            <div>
              <span>Customer Name</span>
              <strong>{booking.customerName}</strong>
            </div>
          </div>

        </div>

        <div className="confirmation-service">

          <h3>Appointment Details</h3>

          <p>
            <span>Service</span>
            <strong>{booking.serviceName}</strong>
          </p>

          <p>
            <span>Provider</span>
            <strong>{booking.provider}</strong>
          </p>

          <p>
            <span>Email</span>
            <strong>{booking.email}</strong>
          </p>

          <p>
            <span>Phone</span>
            <strong>{booking.phone}</strong>
          </p>

          <p>
            <span>Amount</span>
            <strong>₹{booking.price}</strong>
          </p>

          <p>
            <span>Status</span>
            <strong className="confirmed-status">
              {booking.status}
            </strong>
          </p>

        </div>

        <Link to="/" className="home-btn">
          Back to Home
        </Link>

      </div>

    </section>
  );
}

export default BookingConfirmation;
