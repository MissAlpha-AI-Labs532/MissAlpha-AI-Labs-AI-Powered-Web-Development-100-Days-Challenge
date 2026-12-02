
import { useState } from "react";
import { useParams, Link } from "react-router-dom";

import {
  FiCalendar,
  FiClock,
  FiArrowLeft,
  FiCheckCircle,
  FiUser,
  FiMail,
  FiPhone
} from "react-icons/fi";

import { services } from "../data/services";
import "../styles/Booking.css";

function Booking() {
  const { serviceId } = useParams();

  const service = services.find(
    (item) => String(item.id) === String(serviceId)
  );

  // Customer Details
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Appointment Details
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  // Get today's local date
  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");

  const timeSlots = [
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM"
  ];

  // SAVE BOOKING DATA
  const handleBooking = () => {
    if (!customerName.trim() || !email.trim() || !phone.trim()) {
      alert("Please fill all customer details!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      alert("Please enter a valid email address!");
      return;
    }

    if (!/^\d{10}$/.test(phone.trim())) {
      alert("Please enter a valid 10-digit phone number!");
      return;
    }

    if (!selectedDate || !selectedTime) {
      alert("Please select appointment date and time!");
      return;
    }

    const newBooking = {
      id: Date.now(),

      // Customer Details
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),

      // Service Details
      serviceId: service.id,
      serviceName: service.name,
      description: service.description,
      provider: service.provider,
      duration: service.duration,
      price: service.price,

      // Appointment Details
      date: selectedDate,
      time: selectedTime,
      status: "Confirmed",

      createdAt: new Date().toISOString()
    };

    try {
      const existingBookings =
        JSON.parse(localStorage.getItem("appointments")) || [];

      const updatedBookings = [
        ...existingBookings,
        newBooking
      ];

      localStorage.setItem(
        "appointments",
        JSON.stringify(updatedBookings)
      );

      alert("Appointment booked successfully!");

      console.log("Saved Booking:", newBooking);

      // Reset Customer Details
      setCustomerName("");
      setEmail("");
      setPhone("");

      // Reset Appointment Details
      setSelectedDate("");
      setSelectedTime("");

    } catch (error) {
      console.error("Booking Error:", error);
      alert("Unable to save booking. Please try again.");
    }
  };

  if (!service) {
    return (
      <section className="booking-not-found">
        <h2>Service Not Found</h2>
        <Link to="/services">Back to Services</Link>
      </section>
    );
  }

  return (
    <section className="booking-page">

      <div className="booking-container">

        <Link
          to={`/services/${service.id}`}
          className="back-link"
        >
          <FiArrowLeft /> Back to Service
        </Link>

        <div className="booking-heading">
          <span>BOOK YOUR APPOINTMENT</span>
          <h1>Schedule Your Visit</h1>
          <p>
            Enter your details and choose your preferred appointment date and time.
          </p>
        </div>

        <div className="booking-layout">

          {/* LEFT SIDE */}

          <div className="booking-form-card">

            {/* CUSTOMER DETAILS */}

            <div className="customer-form-section">

              <h2>
                <FiUser /> Customer Information
              </h2>

              <div className="customer-input-group">
                <label>Full Name</label>
                <div className="customer-input-wrapper">
                  <FiUser />
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                </div>
              </div>

              <div className="customer-input-group">
                <label>Email Address</label>
                <div className="customer-input-wrapper">
                  <FiMail />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="customer-input-group">
                <label>Phone Number</label>
                <div className="customer-input-wrapper">
                  <FiPhone />
                  <input
                    type="tel"
                    placeholder="Enter 10-digit phone number"
                    maxLength="10"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, ""));
                    }}
                  />
                </div>
              </div>

            </div>

            {/* APPOINTMENT DATE */}

            <h2>
              <FiCalendar /> Select Appointment Date
            </h2>

            <input
              type="date"
              min={today}
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedTime("");
              }}
              className="booking-date-input"
            />

            {/* TIME SLOTS */}

            <div className="time-section">

              <h2>
                <FiClock /> Available Time Slots
              </h2>

              <div className="time-slots">

                {timeSlots.map((time) => (
                  <button
                    type="button"
                    key={time}
                    className={`time-slot ${
                      selectedTime === time ? "selected" : ""
                    }`}
                    disabled={!selectedDate}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}

              </div>

              {!selectedDate && (
                <p className="slot-message">
                  Please select a date first.
                </p>
              )}

            </div>

            {/* SELECTION SUMMARY */}

            <div className="booking-selection">

              <p>
                <strong>Selected Date:</strong>{" "}
                {selectedDate || "Not selected"}
              </p>

              <p>
                <strong>Selected Time:</strong>{" "}
                {selectedTime || "Not selected"}
              </p>

            </div>

          </div>

          {/* RIGHT SIDE */}

          <div className="booking-summary-card">

            <span className="summary-label">
              YOUR APPOINTMENT
            </span>

            <h2>{service.name}</h2>

            <p>{service.description}</p>

            <div className="summary-info">
              <span>Provider</span>
              <strong>{service.provider}</strong>
            </div>

            <div className="summary-info">
              <span>Duration</span>
              <strong>{service.duration}</strong>
            </div>

            <div className="summary-info">
              <span>Price</span>
              <strong>₹{service.price}</strong>
            </div>

            <button
              className="continue-booking-btn"
              disabled={
                !customerName.trim() ||
                !email.trim() ||
                !phone.trim() ||
                !selectedDate ||
                !selectedTime
              }
              onClick={handleBooking}
            >
              <FiCheckCircle />
              Confirm Appointment
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Booking;
