import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const DoctorDetail = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/v1/doctor/getdoctor/${id}`)
      .then((res) => setDoctor(res.data));
  }, [id]);

  if (!doctor) return <div>Loading...</div>;

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h2>Dr. {doctor.name}</h2>
        <p>
          <strong>Specialization:</strong> {doctor.Specialist}
        </p>
        <p>
          <strong>Experience:</strong> {doctor.experience} Years
        </p>
        <hr />
        <button
          className="btn btn-primary"
          onClick={() => navigate(`/book/${doctor.id}/${doctor.name}`)}
        >
          Proceed to Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DoctorDetail;
