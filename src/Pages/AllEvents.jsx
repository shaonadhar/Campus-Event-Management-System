
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AllEvents.css";

const events = [
  {
    id: 1,
    title: "Tech Fest 2026",
    category: "Technology",
    date: "20 December 2026",
    description: "Explore technology, coding competitions and innovation."
  },
  {
    id: 2,
    title: "Cultural Fest",
    category: "Cultural",
    date: "22 December 2026",
    description: "Enjoy music, dance and exciting cultural performances."
  },
  {
    id: 3,
    title: "Sports Meet",
    category: "Sports",
    date: "25 December 2026",
    description: "Participate in exciting indoor and outdoor sports."
  },
  {
    id: 4,
    title: "Coding Competition",
    category: "Technical",
    date: "28 December 2026",
    description: "Show your programming skills and compete with others."
  },
  {
    id: 5,
    title: "Photography Contest",
    category: "Creative",
    date: "30 December 2026",
    description: "Capture beautiful moments and showcase your creativity."
  },
  {
    id: 6,
    title: "Business Seminar",
    category: "Seminar",
    date: "2 January 2027",
    description: "Learn about entrepreneurship and business opportunities."
  }
];

function AllEvents() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="events-container">

      <h1>Upcoming Campus Events</h1>

      <p className="events-subtitle">
        Discover and participate in exciting college activities.
      </p>

      {/* Search and Filter */}
      <div className="event-filters">

        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="category-filter"
        >
          <option value="All">All Categories</option>
          <option value="Technology">Technology</option>
          <option value="Cultural">Cultural</option>
          <option value="Sports">Sports</option>
          <option value="Technical">Technical</option>
          <option value="Creative">Creative</option>
          <option value="Seminar">Seminar</option>
        </select>

      </div>

      {/* Event Cards */}
      <div className="events-grid">

        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (

            <div className="event-card" key={event.id}>

              <span className="event-category">
                {event.category}
              </span>

              <h2>{event.title}</h2>

              <p>
                <strong>Date:</strong> {event.date}
              </p>

              <p>{event.description}</p>

              <div className="event-buttons">

                <Link
                  to={`/events/${event.id}`}
                  className="details-btn"
                >
                  View Details
                </Link>

                <Link
                  to="/register"
                  className="register-btn"
                >
                  Register
                </Link>

              </div>
            </div>

          ))
        ) : (
          <p className="no-events">
            No events found!
          </p>
        )}

      </div>
    </div>
  );
}

export default AllEvents;
