import React from "react";
import { Link, useLocation } from "react-router-dom";

const AdminSidebar = () => {
  const location = useLocation();
  const isActive = (path) => (location.pathname === path ? "bg-primary" : "");

  return (
    <div
      className="bg-dark text-white p-3 shadow"
      style={{ width: "250px", position: "fixed", height: "100vh" }}
    >
      <h3 className="text-center mb-4 border-bottom pb-3">HMS Admin</h3>
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item mb-2">
          <Link
            to="/admin"
            className={`nav-link text-white ${isActive("/admin")}`}
          >
            Home
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link
            to="/admin/doctors"
            className={`nav-link text-white ${isActive("/admin/doctors")}`}
          >
            Doctor Details
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link
            to="/admin/appointments"
            className={`nav-link text-white ${isActive("/admin/appointments")}`}
          >
            Appointments
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link
            to="/admin/records"
            className={`nav-link text-white ${isActive("/admin/records")}`}
          >
            Patient & Billing
          </Link>
        </li>
      </ul>
      <div className="mt-5 border-top pt-3">
        <Link to="/" className="btn btn-outline-warning w-100">
          Exit Admin
        </Link>
      </div>
    </div>
  );
};

export default AdminSidebar;
