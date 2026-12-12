
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const registrationData = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    const eventData = JSON.parse(
      localStorage.getItem("managedEvents") || "[]"
    );

    setRegistrations(registrationData);
    setEvents(eventData);
  }, []);

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Manage campus events and monitor student registrations.</p>

      <div className="admin-stats">
        <div className="admin-card">
          <h2>6</h2>
          <p>Default Events</p>
        </div>

        <div className="admin-card">
          <h2>{events.length}</h2>
          <p>Added Events</p>
        </div>

        <div className="admin-card">
          <h2>{registrations.length}</h2>
          <p>Total Registrations</p>
        </div>
      </div>

      <div className="admin-actions">
        <Link to="/manage-events">Manage Events</Link>
        <Link to="/events">View All Events</Link>
        <Link to="/my-registrations">View Registrations</Link>
      </div>

      <div className="admin-registration-list">
        <h2>Recent Student Registrations</h2>

        {registrations.length === 0 ? (
          <p>No student registrations available.</p>
        ) : (
          registrations.map((item) => (
            <div className="admin-registration" key={item.id}>
              <h3>{item.name}</h3>
              <p>Email: {item.email}</p>
              <p>Event: {item.event}</p>
              <p>Student ID: {item.studentId}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
