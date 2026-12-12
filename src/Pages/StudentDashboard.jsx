
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );
    setRegistrations(data);
  }, []);

  const student = registrations[0];

  return (
    <div className="student-dashboard">
      <h1>Student Dashboard</h1>
      <p>Welcome to your CampusConnect student portal.</p>

      <div className="student-profile">
        <h2>Student Profile</h2>
        <p><strong>Name:</strong> {student?.name || "Not Available"}</p>
        <p><strong>Email:</strong> {student?.email || "Not Available"}</p>
        <p><strong>Student ID:</strong> {student?.studentId || "Not Available"}</p>
      </div>

      <div className="student-stats">
        <div className="student-stat-card">
          <h2>{registrations.length}</h2>
          <p>Total Registrations</p>
        </div>

        <div className="student-stat-card">
          <h2>6</h2>
          <p>Available Events</p>
        </div>
      </div>

      <div className="student-actions">
        <Link to="/events">Explore Events</Link>
        <Link to="/register">Register for Event</Link>
        <Link to="/my-registrations">My Registrations</Link>
      </div>
    </div>
  );
}

export default StudentDashboard;
