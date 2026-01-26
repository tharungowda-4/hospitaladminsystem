import React, { useState, useEffect } from "react";
import axios from "axios";
import { getAuthHeader } from "../../services/AuthService";

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/api/v1/appointment/appointmentlist",{
        headers:getAuthHeader()
      })
      .then((res) => setAppointments(res.data))
      .catch(err=>console.error("Unauthorized access:",err));
  }, []);

  return (
    <div className="container-fluid p-4">
      <h2 className="mb-4">Appointment Ledger</h2>
      <div className="table-responsive">
        <table className="table table-hover bg-white shadow-sm rounded">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Patient</th>
              <th>Doctor</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt.id}>
                <td>{apt.id}</td>
                <td>{apt.pat_name}</td>
                <td>{apt.doc_name}</td>
                <td>{apt.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminAppointments;
