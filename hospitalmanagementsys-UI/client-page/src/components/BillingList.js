import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { getAuthHeader } from "../services/AuthService";

const BillingList = () => {
  const [bills, setBills] = useState([]);

  useEffect(() => {
    // Fetches data from BillController @GetMapping("/allbilling")
    axios
      .get("http://localhost:8080/api/v1/billing/allbilling",{
        headers:getAuthHeader()
      })
      .then((res) => setBills(res.data))
      .catch((err) => console.error("Error fetching bills:", err));
  }, []);

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Billing Records</h2>
        <Link to="/" className="btn btn-outline-secondary btn-sm">
          Back to Dashboard
        </Link>
      </div>
      <div className="table-responsive shadow-sm">
        <table className="table table-striped table-bordered bg-white">
          <thead className="table-primary">
            <tr>
              <th>Bill ID</th>
              <th>Patient ID</th>
              <th>Amount ($)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {bills.length > 0 ? (
              bills.map((bill) => (
                <tr key={bill.id}>
                  <td>{bill.id}</td>
                  <td>{bill.patient_id}</td>
                  <td className="fw-bold">{bill.amount.toFixed(2)}</td>
                  <td>
                    <span
                      className={`badge ${
                        bill.status === "Paid"
                          ? "bg-success"
                          : "bg-warning text-dark"
                      }`}
                    >
                      {bill.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-3 text-muted">
                  No billing history available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BillingList;
