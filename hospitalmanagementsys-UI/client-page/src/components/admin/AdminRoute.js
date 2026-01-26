// src/components/admin/AdminRoute.js
import { Navigate } from "react-router-dom";
// Use ../../ to go from src/components/admin/ back to src/services/
import { isAuthenticated } from "../../services/AuthService";

const AdminRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/admin/login" />;
};

export default AdminRoute;
