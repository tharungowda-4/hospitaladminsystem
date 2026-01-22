import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    // Fetches all doctors including their unique descriptions and experience
    axios
      .get("http://localhost:8080/api/v1/doctor/alldoctors")
      .then((res) => setDoctors(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container-fluid p-4">
      <h2 className="mb-4">Internal Doctor Records</h2>
      {doctors.map((doc) => (
        <div
          key={doc.id}
          className="card mb-4 shadow-sm border-0 border-start border-primary border-5"
        >
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Dr. {doc.name}</h4>
              <span className="badge bg-info text-dark">{doc.Specialist}</span>
            </div>
            {/* Dynamically displays the unique experience level */}
            <h6 className="text-muted mt-2">
              Experience: {doc.experience} Years
            </h6>

            {/* Dynamically displays the unique description from the database */}
            <p className="mt-3 text-secondary" style={{ fontStyle: "italic" }}>
              {doc.description
                ? doc.description
                : "No description available for this specialist."}
            </p>

            <div className="mt-3">
              <button className="btn btn-sm btn-outline-primary me-2">
                Edit Details
              </button>
              <button className="btn btn-sm btn-outline-danger">
                Remove Doctor
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AdminDoctors;
