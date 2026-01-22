import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

// Patient UI Components
import Home from "./components/Home";
import DoctorList from "./components/DoctorList";
import BookingForm from "./components/BookingForm";

// Admin UI Components
import AdminSidebar from "./components/admin/AdminSidebar";
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminDoctors from "./components/admin/AdminDoctors";
import AdminAppointments from "./components/admin/AdminAppointments";
import AdminRecords from "./components/admin/AdminRecords";
import AdminRoute from "./components/admin/AdminRoute";
import AdminLogin from "./components/admin/AdminLogin";
function App() {
  return (
    <Router>
      <Routes>
        {/* --- PATIENT UI ROUTES (No Sidebar) --- */}
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<DoctorList />} />
        <Route path="/book/:docName" element={<BookingForm />} />

        {/* Login Route (Publicly Accessible) */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* --- ADMIN UI ROUTES (With Sidebar Layout) --- */}
        <Route
          path="/admin/*"
          element={
            <AdminRoute>
              <div className="d-flex">
                <AdminSidebar />
                <div
                  className="flex-grow-1 bg-light"
                  style={{ marginLeft: "250px", minHeight: "100vh" }}
                >
                  <Routes>
                    <Route path="/" element={<AdminDashboard />} />
                    <Route path="doctors" element={<AdminDoctors />} />
                    <Route
                      path="appointments"
                      element={<AdminAppointments />}
                    />
                    <Route path="records" element={<AdminRecords />} />
                  </Routes>
                </div>
              </div>
            </AdminRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
