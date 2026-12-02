
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


import {
  FiCalendar,
  FiCheckCircle,
  FiXCircle,
  FiDollarSign,
  FiClock,
  FiUser,
  FiRefreshCw,
  FiLogOut,
  FiSearch,
  FiFilter,
  FiX,
  FiEye,
  FiTrash2,
  FiMail,
  FiPhone,
  FiBriefcase
} from "react-icons/fi";

import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedBooking, setSelectedBooking] = useState(null);

  // LOAD BOOKINGS
  const loadBookings = () => {
    try {
      const savedBookings =
        JSON.parse(localStorage.getItem("appointments")) || [];

      setBookings(savedBookings);
    } catch (error) {
      console.error("Unable to load bookings:", error);
      setBookings([]);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  // BOOKING STATISTICS
  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => (booking.status || "Confirmed") === "Confirmed"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  const totalRevenue = bookings
    .filter(
      (booking) => (booking.status || "Confirmed") === "Confirmed"
    )
    .reduce(
      (total, booking) => total + Number(booking.price || 0),
      0
    );

  // SEARCH AND FILTER
  const filteredBookings = bookings
    .filter((booking) => {
      const search = searchTerm.toLowerCase().trim();

      const searchableData = [
        booking.id,
        booking.serviceName,
        booking.provider,
        booking.customerName,
        booking.name,
        booking.fullName,
        booking.userName,
        booking.email,
        booking.customerEmail,
        booking.date,
        booking.time
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableData.includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        (booking.status || "Confirmed") === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .slice()
    .reverse();

  // UPDATE BOOKING STATUS
  const updateStatus = (bookingId, newStatus) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === bookingId
        ? { ...booking, status: newStatus }
        : booking
    );

    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);

    if (selectedBooking?.id === bookingId) {
      setSelectedBooking({
        ...selectedBooking,
        status: newStatus
      });
    }
  };

  // VIEW BOOKING DETAILS
  const viewBookingDetails = (booking) => {
    setSelectedBooking(booking);
  };

  // CLOSE MODAL
  const closeDetailsModal = () => {
    setSelectedBooking(null);
  };

  // DELETE BOOKING
  const deleteBooking = (bookingId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (!confirmDelete) return;

    const updatedBookings = bookings.filter(
      (booking) => booking.id !== bookingId
    );

    localStorage.setItem(
      "appointments",
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);
    setSelectedBooking(null);

    alert("Booking deleted successfully!");
  };

  // CLEAR FILTERS
  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
  };

  // ADMIN LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/admin-login", { replace: true });
  };

  return (
    <section className="admin-dashboard">

      <div className="admin-container">

        {/* HEADER */}

        <div className="admin-header">

          <div>
            <span className="admin-subtitle">
              ADMINISTRATION
            </span>

            <h1>Admin Dashboard</h1>

            <p>
              Manage appointments and monitor your business.
            </p>
          </div>

          <div className="admin-header-actions">

            {/* ADMIN BOOKINGS BUTTON */}
            <button
              className="admin-bookings-btn"
              onClick={() => navigate("/admin/bookings")}
            >
              <FiCalendar />
              Admin Bookings
            </button>

            {/* REFRESH BUTTON */}
            <button
              className="admin-refresh-btn"
              onClick={loadBookings}
            >
              <FiRefreshCw />
              Refresh Data
            </button>

            {/* LOGOUT BUTTON */}
            <button
              className="admin-logout-btn"
              onClick={handleLogout}
            >
              <FiLogOut />
              Logout
            </button>

          </div>

        </div>

        {/* STATISTICS */}

        <div className="admin-stats">

          <div className="admin-stat-card">
            <div className="stat-icon blue">
              <FiCalendar />
            </div>
            <span>Total Bookings</span>
            <h2>{totalBookings}</h2>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon green">
              <FiCheckCircle />
            </div>
            <span>Confirmed</span>
            <h2>{confirmedBookings}</h2>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon red">
              <FiXCircle />
            </div>
            <span>Cancelled</span>
            <h2>{cancelledBookings}</h2>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon purple">
              <FiClock />
            </div>
            <span>Pending</span>
            <h2>{pendingBookings}</h2>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon purple">
              <FiDollarSign />
            </div>
            <span>Total Revenue</span>
            <h2>₹{totalRevenue}</h2>
          </div>

        </div>

        {/* BOOKINGS TABLE */}

        <div className="admin-bookings-section">

          <div className="admin-section-heading">

            <div>
              <h2>All Appointments</h2>
              <p>
                View and manage customer bookings.
              </p>
            </div>

            <span className="admin-total-count">
              {totalBookings} Bookings
            </span>

          </div>

          {/* SEARCH AND FILTER */}

          <div className="admin-filter-section">

            <div className="admin-search-box">
              <FiSearch />

              <input
                type="text"
                placeholder="Search by ID, service, provider, name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />

              {searchTerm && (
                <button
                  className="admin-clear-search"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  <FiX />
                </button>
              )}
            </div>

            <div className="admin-status-filter">
              <FiFilter />

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Confirmed">Confirmed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>

            {(searchTerm || statusFilter !== "All") && (
              <button
                className="admin-reset-filter"
                onClick={clearFilters}
              >
                <FiX />
                Clear Filters
              </button>
            )}

          </div>

          {/* RESULT COUNT */}

          <div className="admin-search-result">
            Showing <strong>{filteredBookings.length}</strong> of{" "}
            <strong>{totalBookings}</strong> bookings
          </div>

          {bookings.length === 0 ? (

            <div className="admin-empty">
              <FiCalendar />
              <h3>No Bookings Available</h3>
              <p>Customer appointments will appear here.</p>
            </div>

          ) : filteredBookings.length === 0 ? (

            <div className="admin-empty">
              <FiSearch />
              <h3>No Matching Bookings</h3>
              <p>
                Try another search term or change the status filter.
              </p>

              <button
                className="admin-reset-filter"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>

          ) : (

            <div className="admin-table-wrapper">

              <table className="admin-table">

                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Service</th>
                    <th>Provider</th>
                    <th>Date & Time</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredBookings.map((booking) => (

                    <tr key={booking.id}>

                      <td>#{booking.id}</td>

                      <td>
                        <strong>{booking.serviceName}</strong>
                      </td>

                      <td>
                        <FiUser className="table-icon" />
                        {booking.provider}
                      </td>

                      <td>
                        <div className="admin-date">

                          <span>
                            <FiCalendar />
                            {booking.date}
                          </span>

                          <span>
                            <FiClock />
                            {booking.time}
                          </span>

                        </div>
                      </td>

                      <td>
                        <strong>₹{booking.price}</strong>
                      </td>

                      <td>
                        <span
                          className={`admin-status ${
                            booking.status === "Cancelled"
                              ? "status-cancelled"
                              : booking.status === "Pending"
                              ? "status-pending"
                              : "status-confirmed"
                          }`}
                        >
                          {booking.status || "Confirmed"}
                        </span>
                      </td>

                      <td>

                        <div className="admin-action-buttons">

                          <button
                            className="admin-view-btn"
                            onClick={() => viewBookingDetails(booking)}
                            title="View Booking Details"
                          >
                            <FiEye />
                          </button>

                          <button
                            className="admin-delete-btn"
                            onClick={() => deleteBooking(booking.id)}
                            title="Delete Booking"
                          >
                            <FiTrash2 />
                          </button>

                        </div>

                        <select
                          className="admin-status-select"
                          value={booking.status || "Confirmed"}
                          onChange={(e) =>
                            updateStatus(booking.id, e.target.value)
                          }
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </div>

      </div>

      {/* BOOKING DETAILS MODAL */}

      {selectedBooking && (

        <div
          className="booking-modal-overlay"
          onClick={closeDetailsModal}
        >

          <div
            className="booking-details-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="booking-modal-header">

              <div>
                <span>BOOKING INFORMATION</span>
                <h2>Booking Details</h2>
                <p>Booking ID: #{selectedBooking.id}</p>
              </div>

              <button
                className="booking-modal-close"
                onClick={closeDetailsModal}
                aria-label="Close modal"
              >
                <FiX />
              </button>

            </div>

            <div className="booking-details-content">

              <div className="booking-detail-item">
                <FiUser />
                <div>
                  <span>Customer Name</span>
                  <strong>
                    {selectedBooking.customerName ||
                     selectedBooking.fullName ||
                     selectedBooking.name ||
                     selectedBooking.userName ||
                     "Not Provided"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiMail />
                <div>
                  <span>Email Address</span>
                  <strong>
                    {selectedBooking.customerEmail ||
                     selectedBooking.email ||
                     "Not Provided"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiPhone />
                <div>
                  <span>Phone Number</span>
                  <strong>
                    {selectedBooking.phone ||
                     selectedBooking.phoneNumber ||
                     selectedBooking.mobile ||
                     "Not Provided"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiBriefcase />
                <div>
                  <span>Service Name</span>
                  <strong>
                    {selectedBooking.serviceName || "Not Provided"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiUser />
                <div>
                  <span>Service Provider</span>
                  <strong>
                    {selectedBooking.provider || "Not Provided"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiCalendar />
                <div>
                  <span>Appointment Date</span>
                  <strong>
                    {selectedBooking.date || "Not Provided"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiClock />
                <div>
                  <span>Appointment Time</span>
                  <strong>
                    {selectedBooking.time || "Not Provided"}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiDollarSign />
                <div>
                  <span>Price</span>
                  <strong>
                    ₹{selectedBooking.price || 0}
                  </strong>
                </div>
              </div>

              <div className="booking-detail-item">
                <FiCheckCircle />
                <div>
                  <span>Booking Status</span>
                  <strong>
                    {selectedBooking.status || "Confirmed"}
                  </strong>
                </div>
              </div>

            </div>

            <div className="booking-modal-footer">

              <button
                className="booking-modal-delete"
                onClick={() => deleteBooking(selectedBooking.id)}
              >
                <FiTrash2 />
                Delete Booking
              </button>

              <button
                className="booking-modal-done"
                onClick={closeDetailsModal}
              >
                Close
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default AdminDashboard;
