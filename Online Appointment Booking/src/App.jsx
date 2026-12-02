
import { Routes, Route, useLocation } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedAdminRoute";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import About from "./pages/About";
import ServiceDetails from "./pages/ServiceDetails";
import Booking from "./pages/Booking";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";
import AdminCustomers from "./pages/AdminCustomers";
import AdminBookings from "./pages/AdminBookings";
import Contact from "./pages/Contact";

// 404 Page
function NotFound() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "grid",
        placeItems: "center"
      }}
    >
      <h1>404 - Page Not Found</h1>
    </div>
  );
}

function App() {

  const location = useLocation();

  // Hide Navbar and Footer on Admin Pages
  const isAdminPage =
    location.pathname.startsWith("/admin");

  return (
    <>

      {/* Navbar */}
      {!isAdminPage && <Navbar />}

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Services */}
        <Route
          path="/services"
          element={<Services />}
        />

        {/* Service Details */}
        <Route
          path="/services/:id"
          element={<ServiceDetails />}
        />

{/* About Page   */}
        <Route path="/about" element={<About />} />

        {/* Booking Page */}
        <Route
          path="/book/:serviceId"
          element={<Booking />}
        />

        {/* Booking Confirmation */}
        <Route
          path="/booking-confirmation"
          element={<BookingConfirmation />}
        />

        {/* My Bookings */}
        <Route
          path="/my-bookings"
          element={<MyBookings />}
        />

      {/* Admin Login */}
<Route
  path="/admin-login"
  element={<AdminLogin />}
/>

       {/* Admin Dashboard */}
<Route
  path="/admin"
  element={
    <ProtectedRoute>
      <AdminDashboard />
    </ProtectedRoute>
  }
/>

        {/* Admin Customers */} 
        <Route path="/admin/customers" element={<AdminCustomers />} />

        {/* Admin Bookings */}
        <Route path="/admin/bookings" element={<AdminBookings />} />

        
{/* Contact Page */}
        <Route
          path="/contact"
          element={<Contact />}
        />
        

        {/* 404 Page */}
        <Route
          path="*"
          element={<NotFound />}
        />


      </Routes>

      {/* Footer */}
      {!isAdminPage && <Footer />}

    </>
  );
}

export default App;
