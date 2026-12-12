
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <section className="hero">
        <h1>Welcome to CampusConnect</h1>
        <h2>Your Campus, Your Events, Your Experience!</h2>
        <p>
          Discover exciting campus events, register for activities,
          and stay connected with your college community.
        </p>

        <div className="hero-buttons">
          <Link to="/events" className="home-btn">
            Explore Events
          </Link>

          <Link to="/register" className="home-btn secondary-btn">
            Register Now
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>What You Can Do</h2>

        <div className="feature-cards">
          <div className="feature-card">
            <h3>Explore Events</h3>
            <p>Discover upcoming college events and activities.</p>
          </div>

          <div className="feature-card">
            <h3>Easy Registration</h3>
            <p>Register for your favourite campus events.</p>
          </div>

          <div className="feature-card">
            <h3>Student Dashboard</h3>
            <p>Manage your registrations in one place.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
