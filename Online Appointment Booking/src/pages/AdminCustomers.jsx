
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiUsers,
  FiSearch,
  FiArrowLeft,
  FiMail,
  FiPhone,
  FiCalendar,
  FiEye,
  FiX,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiUser
} from "react-icons/fi";

import "../styles/AdminCustomers.css";

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // LOAD CUSTOMER DATA
  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem("appointments")
    ) || [];

    const customerMap = {};

    savedBookings.forEach((booking) => {
      const name =
        booking.customerName ||
        booking.fullName ||
        booking.name ||
        booking.userName;

      const email =
        booking.email || booking.customerEmail;

      const phone =
        booking.phone || booking.customerPhone;

      if (!name && !email && !phone) return;

      const key = (
        email || phone || name
      ).toLowerCase();

      if (!customerMap[key]) {
        customerMap[key] = {
          id: key,
          name: name || "Not Provided",
          email: email || "Not Provided",
          phone: phone || "Not Provided",
          totalBookings: 0,
          bookings: []
        };
      }

      customerMap[key].totalBookings += 1;
      customerMap[key].bookings.push(booking);
    });

    setCustomers(Object.values(customerMap));
  }, []);

  // SEARCH CUSTOMERS
  const filteredCustomers = customers.filter((customer) => {
    const search = searchTerm.toLowerCase();

    return (
      customer.name.toLowerCase().includes(search) ||
      customer.email.toLowerCase().includes(search) ||
      customer.phone.toLowerCase().includes(search)
    );
  });

  // APPOINTMENT STATUS
  const getStatus = (booking) => {
    return (booking.status || "Pending").toLowerCase();
  };

  const getStatusCount = (customer, status) => {
    return customer.bookings.filter(
      (booking) => getStatus(booking) === status
    ).length;
  };

  // CLOSE CUSTOMER DETAILS
  const closeDetails = () => {
    setSelectedCustomer(null);
  };

  return (
    <div className="customers-page">
      <div className="customers-container">

        {/* HEADER */}
        <div className="customers-header">
          <div>
            <Link to="/admin" className="back-admin-btn">
              <FiArrowLeft /> Back to Dashboard
            </Link>

            <h1>Customer Management</h1>
            <p>Manage and view all your customers</p>
          </div>

          <div className="customers-icon">
            <FiUsers />
          </div>
        </div>

        {/* STATS */}
        <div className="customers-stats">

          <div className="customer-stat-card">
            <FiUsers />
            <div>
              <h2>{customers.length}</h2>
              <p>Total Customers</p>
            </div>
          </div>

          <div className="customer-stat-card">
            <FiCalendar />
            <div>
              <h2>
                {customers.reduce(
                  (total, customer) =>
                    total + customer.totalBookings,
                  0
                )}
              </h2>
              <p>Total Appointments</p>
            </div>
          </div>

        </div>

        {/* CUSTOMER TABLE */}
        <div className="customers-table-section">

          <div className="customers-table-header">
            <div>
              <h2>All Customers</h2>
              <p>Customer information and booking history</p>
            </div>

            <div className="customer-search">
              <FiSearch />

              <input
                type="text"
                placeholder="Search customers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="customers-table-wrapper">
            <table className="customers-table">

              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Total Bookings</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (

                    <tr key={customer.id}>

                      <td>
                        <div className="customer-name-cell">
                          <div className="customer-avatar">
                            {customer.name.charAt(0).toUpperCase()}
                          </div>

                          <strong>{customer.name}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="customer-contact">
                          <FiMail />
                          {customer.email}
                        </span>
                      </td>

                      <td>
                        <span className="customer-contact">
                          <FiPhone />
                          {customer.phone}
                        </span>
                      </td>

                      <td>
                        <span className="booking-count">
                          {customer.totalBookings}
                        </span>
                      </td>

                      <td>
                        <button
                          className="view-customer-btn"
                          onClick={() =>
                            setSelectedCustomer(customer)
                          }
                        >
                          <FiEye /> View Details
                        </button>
                      </td>

                    </tr>

                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-customers">
                      No customers found.
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </div>

        {/* CUSTOMER DETAILS MODAL */}
        {selectedCustomer && (
          <div
            className="customer-modal-overlay"
            onClick={closeDetails}
          >
            <div
              className="customer-details-modal"
              onClick={(e) => e.stopPropagation()}
            >

              {/* MODAL HEADER */}
              <div className="customer-modal-header">
                <div>
                  <h2>Customer Details</h2>
                  <p>Complete customer information</p>
                </div>

                <button
                  className="customer-modal-close"
                  onClick={closeDetails}
                >
                  <FiX />
                </button>
              </div>

              {/* CUSTOMER PROFILE */}
              <div className="customer-profile">
                <div className="customer-profile-avatar">
                  {selectedCustomer.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h2>{selectedCustomer.name}</h2>
                  <p>Customer Profile</p>
                </div>
              </div>

              {/* PERSONAL INFORMATION */}
              <div className="customer-info-section">

                <h3>
                  <FiUser /> Personal Information
                </h3>

                <div className="customer-info-grid">

                  <div className="customer-info-item">
                    <FiMail />
                    <div>
                      <span>Email Address</span>
                      <strong>{selectedCustomer.email}</strong>
                    </div>
                  </div>

                  <div className="customer-info-item">
                    <FiPhone />
                    <div>
                      <span>Phone Number</span>
                      <strong>{selectedCustomer.phone}</strong>
                    </div>
                  </div>

                  <div className="customer-info-item">
                    <FiUsers />
                    <div>
                      <span>Customer ID</span>
                      <strong>{selectedCustomer.id}</strong>
                    </div>
                  </div>

                  <div className="customer-info-item">
                    <FiCalendar />
                    <div>
                      <span>Total Appointments</span>
                      <strong>{selectedCustomer.totalBookings}</strong>
                    </div>
                  </div>

                </div>

              </div>

              {/* APPOINTMENT STATISTICS */}
              <div className="customer-info-section">

                <h3>
                  <FiCalendar /> Appointment Summary
                </h3>

                <div className="customer-booking-stats">

                  <div className="booking-summary-card">
                    <FiCheckCircle />
                    <h2>
                      {getStatusCount(selectedCustomer, "confirmed")}
                    </h2>
                    <p>Confirmed</p>
                  </div>

                  <div className="booking-summary-card">
                    <FiClock />
                    <h2>
                      {getStatusCount(selectedCustomer, "pending")}
                    </h2>
                    <p>Pending</p>
                  </div>

                  <div className="booking-summary-card">
                    <FiXCircle />
                    <h2>
                      {getStatusCount(selectedCustomer, "cancelled")}
                    </h2>
                    <p>Cancelled</p>
                  </div>

                </div>

              </div>

              {/* APPOINTMENT HISTORY */}
              <div className="customer-info-section">

                <h3>
                  <FiClock /> Appointment History
                </h3>

                <div className="customer-history-list">

                  {selectedCustomer.bookings.map((booking, index) => (

                    <div
                      className="customer-history-card"
                      key={booking.id || index}
                    >

                      <div>
                        <h4>
                          {booking.serviceName ||
                            booking.service ||
                            booking.title ||
                            "Appointment"}
                        </h4>

                        <p>
                          <FiCalendar />
                          {booking.date || "Date not available"}
                        </p>

                        <p>
                          <FiClock />
                          {booking.time || "Time not available"}
                        </p>
                      </div>

                      <span
                        className={`customer-status ${getStatus(booking)}`}
                      >
                        {booking.status || "Pending"}
                      </span>

                    </div>

                  ))}

                </div>

              </div>

              <button
                className="customer-modal-done"
                onClick={closeDetails}
              >
                Close Details
              </button>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminCustomers;
