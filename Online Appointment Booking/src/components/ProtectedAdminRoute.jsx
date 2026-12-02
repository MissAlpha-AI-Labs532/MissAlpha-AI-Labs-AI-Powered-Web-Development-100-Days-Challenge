
// Ye component check karega ki admin login hai ya nahi
import { Navigate } from "react-router-dom";

function ProtectedAdminRoute({ children }) {

  const isLoggedIn =
    localStorage.getItem("adminLoggedIn") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/admin-login" replace />;
  }

  return children;
}

export default ProtectedAdminRoute;
