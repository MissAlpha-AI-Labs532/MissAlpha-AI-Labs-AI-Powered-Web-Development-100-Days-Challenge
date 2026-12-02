
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiCalendar,
  FiClock,
  FiUser,
  FiXCircle,
  FiCheckCircle,
  FiArrowLeft
} from "react-icons/fi";

import "../styles/MyBookings.css";

function MyBookings() {

  const [bookings, setBookings] = useState([]);

  // Load bookings from LocalStorage
  useEffect(() => {
    const savedBookings =
      JSON.parse(localStorage.getItem("appointments")) || [];

    setBookings(savedBookings);
  }, []);

  // Cancel appointment
  const handleCancel = (bookingId) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) return;

    const updatedBookings = bookings.map((booking) =>
      booking.id === bookingId
        ? { ...booking, status: "Cancelled" }
        : booking
    );

    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);

    alert("Appointment cancelled successfully!");
  };

  return (
    <section className="my-bookings-page">

      <div className="my-bookings-container">

        {/* HEADER */}

        <div className="my-bookings-header">

          <span>YOUR APPOINTMENTS</span>

          <h1>My Bookings</h1>

          <p>
            Manage and track all your appointments in one place.
          </p>

        </div>

        {/* BOOKING LIST */}

        {bookings.length === 0 ? (

          <div className="no-bookings">

            <FiCalendar />

            <h2>No Appointments Yet</h2>

            <p>
              You haven't booked any appointments yet.
              Explore our services and book your first appointment.
            </p>

            <Link to="/services">
              Explore Services
            </Link>

          </div>

        ) : (

          <div className="bookings-list">

            {bookings.slice().reverse().map((booking) => (

              <div className="my-booking-card" key={booking.id}>

                <div className="booking-card-top">

                  <div>
                    <span className="booking-id">
                      BOOKING ID: {booking.id}
                    </span>

                    <h2>{booking.serviceName}</h2>
                  </div>

                  <span
                    className={`booking-status ${
                      booking.status === "Cancelled"
                        ? "cancelled"
                        : "confirmed"
                    }`}
                  >
                    {booking.status === "Cancelled" ? (
                      <FiXCircle />
                    ) : (
                      <FiCheckCircle />
                    )}

                    {booking.status || "Confirmed"}
                  </span>

                </div>

                <div className="booking-card-info">

                  <div>
                    <FiCalendar />
                    <span>Date</span>
                    <strong>{booking.date}</strong>
                  </div>

                  <div>
                    <FiClock />
                    <span>Time</span>
                    <strong>{booking.time}</strong>
                  </div>

                  <div>
                    <FiUser />
                    <span>Provider</span>
                    <strong>{booking.provider}</strong>
                  </div>

                  <div>
                    <span>Price</span>
                    <strong>₹{booking.price}</strong>
                  </div>

                </div>

                <div className="booking-card-footer">

                  <span>
                    Duration: {booking.duration}
                  </span>

                  {booking.status !== "Cancelled" && (

                    <button
                      type="button"
                      className="cancel-booking-btn"
                      onClick={() => handleCancel(booking.id)}
                    >
                      <FiXCircle />
                      Cancel Appointment
                    </button>

                  )}

                </div>

              </div>

            ))}

          </div>

        )}

        <Link to="/" className="bookings-back-link">
          <FiArrowLeft /> Back to Home
        </Link>

      </div>

    </section>
  );
}

export default MyBookings;
