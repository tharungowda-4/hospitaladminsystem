import React, { useState, useEffect } from "react";
import axios from "axios";
import { getAuthHeader } from "../../services/AuthService";

const AdminRecords = () => {
  const [patients, setPatients] = useState([]);
  const [bills, setBills] = useState([]);

  useEffect(() => {
    const config = {headers:getAuthHeader()};
    axios
      .get("http://localhost:8080/api/v1/patient/getallpatients",config)
      .then((res) => setPatients(res.data));
    axios
      .get("http://localhost:8080/api/v1/billing/allbilling",config)
      .then((res) => setBills(res.data));
  }, []);

  return (
    <div className="container-fluid p-4">
      <div className="row g-4">
        <div className="col-lg-8">
          <h4>All Patient Records</h4>
          <table className="table table-bordered bg-white shadow-sm">
            <thead className="table-secondary">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Problem</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.illness}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="col-lg-4">
          <h4>Billing Details</h4>
          <table className="table table-striped bg-white shadow-sm border">
            <thead>
              <tr>
                <th>Pat. ID</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {bills.map((b) => (
                <tr key={b.id}>
                  <td>{b.patient_id}</td>
                  <td>${b.amount}</td>
                  <td>
                    <span
                      className={`badge ${
                        b.status === "Paid" ? "bg-success" : "bg-danger"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminRecords;
