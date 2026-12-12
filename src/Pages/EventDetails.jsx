
import React from "react";
import { useParams, Link } from "react-router-dom";
import "./EventDetails.css";

const events = [
  {
    id: 1,
    title: "Tech Fest 2026",
    date: "20 December 2026",
    category: "Technology",
    description: "Explore technology, coding competitions and innovation.",
    venue: "Main Auditorium"
  },
  {
    id: 2,
    title: "Cultural Fest",
    date: "22 December 2026",
    category: "Cultural",
    description: "Enjoy music, dance and exciting cultural performances.",
    venue: "College Campus"
  },
  {
    id: 3,
    title: "Sports Meet",
    date: "25 December 2026",
    category: "Sports",
    description: "Participate in exciting indoor and outdoor sports.",
    venue: "College Ground"
  },
  {
    id: 4,
    title: "Coding Competition",
    date: "28 December 2026",
    category: "Technical",
    description: "Show your programming skills and compete with others.",
    venue: "Computer Lab"
  },
  {
    id: 5,
    title: "Photography Contest",
    date: "30 December 2026",
    category: "Creative",
    description: "Capture beautiful moments and showcase your creativity.",
    venue: "Seminar Hall"
  },
  {
    id: 6,
    title: "Business Seminar",
    date: "2 January 2027",
    category: "Seminar",
    description: "Learn about entrepreneurship and business opportunities.",
    venue: "Conference Room"
  }
];

function EventDetails() {
  const { id } = useParams();

  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    return <h2 className="not-found">Event Not Found</h2>;
  }

  return (
    <div className="details-container">
      <div className="details-card">
        <h1>{event.title}</h1>

        <p><strong>Category:</strong> {event.category}</p>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Venue:</strong> {event.venue}</p>

        <h3>About This Event</h3>
        <p>{event.description}</p>

        <Link to="/register" className="details-register-btn">
          Register for Event
        </Link>

        <Link to="/events" className="back-btn">
          Back to Events
        </Link>
      </div>
    </div>
  );
}

export default EventDetails;
