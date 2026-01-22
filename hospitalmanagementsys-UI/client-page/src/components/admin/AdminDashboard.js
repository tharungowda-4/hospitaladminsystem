import React from "react";

const AdminDashboard = () => {
  return (
    <div className="container-fluid p-4">
      <h2 className="mb-4">Admin Home</h2>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 bg-white text-center">
            <h5 className="text-muted">Active Doctors</h5>
            <h2 className="text-primary">Ready</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 p-3 bg-white text-center">
            <h5 className="text-muted">Total Patients</h5>
            <h2 className="text-success">System Online</h2>
          </div>
        </div>
      </div>
      <div className="card mt-5 shadow-sm border-0">
        <div className="card-header bg-white">
          <strong>Recent Activities</strong>
        </div>
        <div className="card-body">
          <p className="text-muted">
            Admin logged in at {new Date().toLocaleTimeString()}
          </p>
          <p className="text-muted">
            Checking database connectivity to Port 8080...
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
