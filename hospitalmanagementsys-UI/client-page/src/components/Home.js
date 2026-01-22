import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5">Hospital Management System</h1>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-3">
            <h3>Doctors</h3>
            <p>View specialists and book appointments.</p>
            <Link to="/doctors" className="btn btn-primary">
              Go to Doctors
            </Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-3">
            <h3>Appointments</h3>
            <p>Check scheduled patient visits.</p>
            <Link to="/appointments" className="btn btn-info text-white">
              View List
            </Link>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow border-0 text-center p-3">
            <h3>Billing</h3>
            <p>Manage patient invoices and payments.</p>
            <Link to="/billing" className="btn btn-secondary">
              View Billing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
