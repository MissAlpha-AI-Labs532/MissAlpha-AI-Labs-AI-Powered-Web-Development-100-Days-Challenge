
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  FiCalendar,
  FiClock,
  FiUser,
  FiSearch,
  FiArrowLeft,
  FiEye,
  FiEdit,
  FiTrash2,
  FiX,
  FiCheckCircle
} from "react-icons/fi";

import "../styles/AdminBookings.css";

function AdminBookings() {

  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("appointments")) || [];
    } catch {
      return [];
    }
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);

  // SAVE BOOKINGS
  const saveBookings = (updatedBookings) => {
    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);
  };

  // UPDATE STATUS
  const handleStatusChange = (bookingId, newStatus) => {
    const updatedBookings = bookings.map((booking) =>
      String(booking.id) === String(bookingId)
        ? { ...booking, status: newStatus }
        : booking
    );

    saveBookings(updatedBookings);
  };

  // DELETE BOOKING
  const handleDelete = (bookingId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmDelete) return;

    const updatedBookings = bookings.filter(
      (booking) =>
        String(booking.id) !== String(bookingId)
    );

    saveBookings(updatedBookings);

    setSelectedBooking(null);
    setEditingBooking(null);

    alert("Appointment deleted successfully!");
  };

  // EDIT BOOKING
  const handleEditSubmit = (e) => {
    e.preventDefault();

    const updatedBookings = bookings.map((booking) =>
      String(booking.id) === String(editingBooking.id)
        ? editingBooking
        : booking
    );

    saveBookings(updatedBookings);

    setEditingBooking(null);

    alert("Appointment updated successfully!");
  };

  // SEARCH
  const filteredBookings = bookings.filter((booking) => {
    const search = searchTerm.toLowerCase();

    const customerName =
      booking.customerName ||
      booking.fullName ||
      booking.name ||
      booking.userName ||
      "";

    return (
      String(booking.id).toLowerCase().includes(search) ||
      customerName.toLowerCase().includes(search) ||
      (booking.serviceName || "").toLowerCase().includes(search) ||
      (booking.status || "").toLowerCase().includes(search)
    );
  });

  // STATUS CLASS
  const getStatusClass = (status) => {
    return (status || "Confirmed").toLowerCase();
  };

  return (
    <div className="admin-bookings-page">

      <div className="admin-bookings-container">

        {/* HEADER */}
        <div className="admin-bookings-header">

          <div>
            <Link to="/admin" className="admin-bookings-back">
              <FiArrowLeft /> Back to Dashboard
            </Link>

            <h1>Booking Management</h1>

            <p>
              Manage, edit and track all customer appointments.
            </p>
          </div>

          <div className="admin-bookings-icon">
            <FiCalendar />
          </div>

        </div>

        {/* STATISTICS */}
        <div className="admin-bookings-stats">

          <div className="admin-booking-stat">
            <FiCalendar />
            <div>
              <h2>{bookings.length}</h2>
              <p>Total Bookings</p>
            </div>
          </div>

          <div className="admin-booking-stat">
            <FiCheckCircle />
            <div>
              <h2>
                {bookings.filter(
                  (b) => getStatusClass(b.status) === "confirmed"
                ).length}
              </h2>
              <p>Confirmed</p>
            </div>
          </div>

          <div className="admin-booking-stat">
            <FiClock />
            <div>
              <h2>
                {bookings.filter(
                  (b) => getStatusClass(b.status) === "pending"
                ).length}
              </h2>
              <p>Pending</p>
            </div>
          </div>

          <div className="admin-booking-stat">
            <FiX />
            <div>
              <h2>
                {bookings.filter(
                  (b) => getStatusClass(b.status) === "cancelled"
                ).length}
              </h2>
              <p>Cancelled</p>
            </div>
          </div>

        </div>

        {/* BOOKING TABLE */}
        <div className="admin-bookings-section">

          <div className="admin-bookings-section-header">

            <div>
              <h2>All Appointments</h2>
              <p>View and manage customer bookings</p>
            </div>

            <div className="admin-booking-search">
              <FiSearch />

              <input
                type="text"
                placeholder="Search booking, customer..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

          </div>

          <div className="admin-bookings-table-wrapper">

            <table className="admin-bookings-table">

              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredBookings.length > 0 ? (

                  filteredBookings.slice().reverse().map((booking) => (

                    <tr key={booking.id}>

                      <td>
                        <strong className="admin-booking-id">
                          #{booking.id}
                        </strong>
                      </td>

                      <td>
                        <div className="admin-booking-customer">
                          <div className="admin-booking-avatar">
                            {(booking.customerName ||
                              booking.fullName ||
                              booking.name ||
                              booking.userName ||
                              "C").charAt(0).toUpperCase()}
                          </div>

                          <span>
                            {booking.customerName ||
                              booking.fullName ||
                              booking.name ||
                              booking.userName ||
                              "Customer"}
                          </span>
                        </div>
                      </td>

                      <td>
                        {booking.serviceName || "Appointment"}
                      </td>

                      <td>
                        <div className="admin-booking-date">
                          <strong>{booking.date || "N/A"}</strong>
                          <span>{booking.time || "N/A"}</span>
                        </div>
                      </td>

                      <td>
                        <select
                          className={`admin-booking-status ${getStatusClass(booking.status)}`}
                          value={booking.status || "Confirmed"}
                          onChange={(e) =>
                            handleStatusChange(
                              booking.id,
                              e.target.value
                            )
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>

                      <td>
                        <div className="admin-booking-actions">

                          <button
                            title="View Details"
                            className="booking-view-action"
                            onClick={() => setSelectedBooking(booking)}
                          >
                            <FiEye />
                          </button>

                          <button
                            title="Edit Booking"
                            className="booking-edit-action"
                            onClick={() => setEditingBooking({ ...booking })}
                          >
                            <FiEdit />
                          </button>

                          <button
                            title="Delete Booking"
                            className="booking-delete-action"
                            onClick={() => handleDelete(booking.id)}
                          >
                            <FiTrash2 />
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="6" className="admin-no-bookings">
                      No appointments found.
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

        {/* VIEW BOOKING MODAL */}
        {selectedBooking && (

          <div
            className="admin-booking-modal-overlay"
            onClick={() => setSelectedBooking(null)}
          >

            <div
              className="admin-booking-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="admin-booking-modal-header">
                <div>
                  <h2>Appointment Details</h2>
                  <p>Booking ID: #{selectedBooking.id}</p>
                </div>

                <button
                  onClick={() => setSelectedBooking(null)}
                  className="admin-booking-modal-close"
                >
                  <FiX />
                </button>
              </div>

              <div className="admin-booking-detail-list">

                <div>
                  <FiUser />
                  <span>Customer</span>
                  <strong>
                    {selectedBooking.customerName ||
                      selectedBooking.fullName ||
                      selectedBooking.name ||
                      selectedBooking.userName ||
                      "Customer"}
                  </strong>
                </div>

                <div>
                  <FiCalendar />
                  <span>Service</span>
                  <strong>{selectedBooking.serviceName}</strong>
                </div>

                <div>
                  <FiCalendar />
                  <span>Appointment Date</span>
                  <strong>{selectedBooking.date}</strong>
                </div>

                <div>
                  <FiClock />
                  <span>Appointment Time</span>
                  <strong>{selectedBooking.time}</strong>
                </div>

                <div>
                  <FiUser />
                  <span>Provider</span>
                  <strong>{selectedBooking.provider || "N/A"}</strong>
                </div>

                <div>
                  <FiClock />
                  <span>Duration</span>
                  <strong>{selectedBooking.duration || "N/A"}</strong>
                </div>

                <div>
                  <FiCheckCircle />
                  <span>Price</span>
                  <strong>₹{selectedBooking.price ?? "N/A"}</strong>
                </div>

                <div>
                  <FiCheckCircle />
                  <span>Status</span>
                  <strong>{selectedBooking.status || "Confirmed"}</strong>
                </div>

              </div>

              <button
                className="admin-booking-done-btn"
                onClick={() => setSelectedBooking(null)}
              >
                Close Details
              </button>

            </div>

          </div>

        )}

        {/* EDIT BOOKING MODAL */}
        {editingBooking && (

          <div
            className="admin-booking-modal-overlay"
            onClick={() => setEditingBooking(null)}
          >

            <div
              className="admin-booking-modal"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="admin-booking-modal-header">

                <div>
                  <h2>Edit Appointment</h2>
                  <p>Update booking information</p>
                </div>

                <button
                  onClick={() => setEditingBooking(null)}
                  className="admin-booking-modal-close"
                >
                  <FiX />
                </button>

              </div>

              <form
                className="admin-booking-edit-form"
                onSubmit={handleEditSubmit}
              >

                <label>Service Name</label>
                <input
                  type="text"
                  value={editingBooking.serviceName || ""}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      serviceName: e.target.value
                    })
                  }
                  required
                />

                <label>Appointment Date</label>
                <input
                  type="date"
                  value={editingBooking.date || ""}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      date: e.target.value
                    })
                  }
                  required
                />

                <label>Appointment Time</label>
                <input
                  type="time"
                  value={editingBooking.time || ""}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      time: e.target.value
                    })
                  }
                  required
                />

                <label>Provider</label>
                <input
                  type="text"
                  value={editingBooking.provider || ""}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      provider: e.target.value
                    })
                  }
                />

                <label>Price (₹)</label>
                <input
                  type="number"
                  min="0"
                  value={editingBooking.price ?? ""}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      price: e.target.value
                    })
                  }
                />

                <label>Duration</label>
                <input
                  type="text"
                  value={editingBooking.duration || ""}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      duration: e.target.value
                    })
                  }
                />

                <label>Booking Status</label>
                <select
                  value={editingBooking.status || "Confirmed"}
                  onChange={(e) =>
                    setEditingBooking({
                      ...editingBooking,
                      status: e.target.value
                    })
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <button type="submit" className="admin-booking-save-btn">
                  Save Changes
                </button>

              </form>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}

export default AdminBookings;
