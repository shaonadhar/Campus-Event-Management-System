
import "./EventCard.css";

function EventCard({ event }) {
  return (
    <div className="event-card">
      <div className="event-card-top">
        <span>{event.category}</span>
      </div>

      <div className="event-card-content">
        <p className="event-date">{event.date}</p>
        <h3>{event.title}</h3>
        <p>{event.description}</p>
        <button onClick={() => alert("Event details: " + event.title)}>
          View Details
        </button>
      </div>
    </div>
  );
}

export default EventCard;

