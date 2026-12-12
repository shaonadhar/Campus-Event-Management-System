
import React, { useState, useEffect } from "react";
import "./MyRegistrations.css";

function MyRegistrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );
    setRegistrations(data);
  }, []);

  const cancelRegistration = (id) => {
    const updated = registrations.filter((item) => item.id !== id);

    localStorage.setItem("registrations", JSON.stringify(updated));
    setRegistrations(updated);
  };

  return (
    <div className="my-registrations">
      <h1>My Registrations</h1>
      <p>View and manage your registered campus events.</p>

      {registrations.length === 0 ? (
        <div className="empty-message">
          <h3>No Registrations Yet</h3>
          <p>You have not registered for any events.</p>
        </div>
      ) : (
        <div className="my-registration-list">
          {registrations.map((item) => (
            <div className="my-registration-card" key={item.id}>
              <h2>{item.event}</h2>
              <p><strong>Name:</strong> {item.name}</p>
              <p><strong>Email:</strong> {item.email}</p>
              <p><strong>Student ID:</strong> {item.studentId}</p>
              <p><strong>Registration Date:</strong> {item.registrationDate}</p>

              <button onClick={() => cancelRegistration(item.id)}>
                Cancel Registration
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRegistrations;
