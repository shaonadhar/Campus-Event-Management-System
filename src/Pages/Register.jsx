
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    studentId: "",
    event: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingRegistrations = JSON.parse(
      localStorage.getItem("registrations") || "[]"
    );

    const newRegistration = {
      ...formData,
      id: Date.now(),
      registrationDate: new Date().toLocaleDateString()
    };

    localStorage.setItem(
      "registrations",
      JSON.stringify([...existingRegistrations, newRegistration])
    );

    alert("Registration Successful!");

    setFormData({
      name: "",
      email: "",
      studentId: "",
      event: ""
    });

    navigate("/my-registrations");
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h1>Event Registration</h1>
        <p>Fill in your details to register for an event.</p>

        <form onSubmit={handleSubmit}>
          <label>Student Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Student ID</label>
          <input
            type="text"
            name="studentId"
            placeholder="Enter your student ID"
            value={formData.studentId}
            onChange={handleChange}
            required
          />

          <label>Select Event</label>
          <select
            name="event"
            value={formData.event}
            onChange={handleChange}
            required
          >
            <option value="">Choose an event</option>
            <option value="Tech Fest 2026">Tech Fest 2026</option>
            <option value="Cultural Fest">Cultural Fest</option>
            <option value="Sports Meet">Sports Meet</option>
            <option value="Coding Competition">Coding Competition</option>
            <option value="Photography Contest">Photography Contest</option>
            <option value="Business Seminar">Business Seminar</option>
          </select>

          <button type="submit">Register Now</button>
        </form>
      </div>
    </div>
  );
}

export default Register;
