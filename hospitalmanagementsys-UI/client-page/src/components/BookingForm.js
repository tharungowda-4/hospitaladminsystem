import React, { useState} from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  createPatient,
  verifyPatient,
  createAppointment,
} from "../services/ApiService";

const BookingForm = () => {
  const {docName } = useParams();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: Info, 2: OTP, 3: Success
  const [patientData, setPatientData] = useState({
    name: "",
    age: "",
    gender: "",
    illness: "",
    phoneNumber: "",
  });
  const [savedPatient, setSavedPatient] = useState(null);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  const handlePatientSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await createPatient(patientData);
      setSavedPatient(response.data); // Store patient with ID
      setStep(2); // Move to verification
    } catch (err) {
      setError("Failed to register patient details.");
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await verifyPatient(savedPatient.id, otp);
      if (res.data === "Verified Successfully") {
        // Create the Appointment record after verification
        const appointment = {
          pat_name: savedPatient.name,
          doc_name: docName,
          date: new Date().toISOString().split("T")[0],
        };
        await createAppointment(appointment);
        setStep(3); // Success page
      } else {
        setError("Invalid verification code. Try '1234'.");
      }
    } catch (err) {
      setError("Verification error.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          {error && <div className="alert alert-danger">{error}</div>}

          {/* STEP 1: Patient Details */}
          {step === 1 && (
            <div className="card p-4 shadow-sm">
              <h3>Booking for Dr. {docName}</h3>
              <form onSubmit={handlePatientSubmit}>
                <div className="mb-3">
                  <label>Patient Name</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    onChange={(e) =>
                      setPatientData({ ...patientData, name: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label>Age</label>
                  <input
                    type="number"
                    className="form-control"
                    required
                    onChange={(e) =>
                      setPatientData({ ...patientData, age: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label>Gender</label>
                  <select
                    className="form-select"
                    onChange={(e) =>
                      setPatientData({ ...patientData, gender: e.target.value })
                    }
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label>Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    required
                    onChange={(e) =>
                      setPatientData({
                        ...patientData,
                        phoneNumber: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label>Problem Description</label>
                  <textarea
                    className="form-control"
                    onChange={(e) =>
                      setPatientData({
                        ...patientData,
                        illness: e.target.value,
                      })
                    }
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Get Verification Code
                </button>
              </form>
            </div>
          )}

          {/* STEP 2: Phone Verification */}
          {step === 2 && (
            <div className="card p-4 text-center shadow-sm">
              <h3>Phone Verification</h3>
              <p>
                Enter the code sent to {patientData.phoneNumber}{" "}
                <strong>(Code: 1234)</strong>
              </p>
              <input
                type="text"
                className="form-control mb-3 text-center"
                placeholder="Enter Code"
                onChange={(e) => setOtp(e.target.value)}
              />
              <button
                className="btn btn-success w-100"
                onClick={handleVerifyOtp}
              >
                Verify & Book
              </button>
            </div>
          )}

          {/* STEP 3: Success Message */}
          {step === 3 && (
            <div className="alert alert-success text-center shadow">
              <h2 className="display-6">Success!</h2>
              <p className="lead">Booked the appointment successfully.</p>
              <div className="bg-white p-3 rounded mb-3 border">
                <p className="mb-1 text-muted">Unique Patient ID</p>
                <h3 className="text-primary font-monospace">
                  {savedPatient.id}
                </h3>
              </div>
              <p>
                <strong>Doctor:</strong> Dr. {docName}
              </p>
              <button className="btn btn-primary" onClick={() => navigate("/")}>
                Return to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
