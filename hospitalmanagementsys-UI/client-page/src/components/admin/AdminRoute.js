// src/components/admin/AdminRoute.js
import { Navigate } from "react-router-dom";
import { isAuthenticated } from "src/components/services/AuthService";

const AdminRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/admin/login" />;
};

export default AdminRoute;
