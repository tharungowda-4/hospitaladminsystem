import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const AppointmentList = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    // Fetches data from AppointmentController @GetMapping("/appointmentlist")
    axios
      .get("http://localhost:8080/api/v1/Appointment/appointmentlist")
      .then((res) => setAppointments(res.data))
      .catch((err) => console.error("Error fetching appointments:", err));
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Scheduled Appointments</h2>
        <Link
          translate="no"
          to="/"
          className="btn btn-outline-secondary btn-sm"
        >
          Back to Dashboard
        </Link>
      </div>
      <div className="table-responsive shadow-sm">
        <table className="table table-hover table-bordered bg-white">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Patient Name</th>
              <th>Doctor Name</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length > 0 ? (
              appointments.map((apt) => (
                <tr key={apt.id}>
                  <td>{apt.id}</td>
                  <td>{apt.pat_name}</td>
                  <td>{apt.doc_name}</td>
                  <td>{apt.date}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-3">
                  No appointments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentList;
