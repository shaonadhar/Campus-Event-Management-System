
import React, { useEffect, useState } from "react";
import "./ManageEvents.css";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    category: "",
    description: ""
  });

  useEffect(() => {
    const savedEvents = JSON.parse(
      localStorage.getItem("managedEvents") || "[]"
    );
    setEvents(savedEvents);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addEvent = (e) => {
    e.preventDefault();

    const newEvent = {
      ...formData,
      id: Date.now()
    };

    const updatedEvents = [...events, newEvent];

    setEvents(updatedEvents);
    localStorage.setItem(
      "managedEvents",
      JSON.stringify(updatedEvents)
    );

    setFormData({
      title: "",
      date: "",
      category: "",
      description: ""
    });

    alert("Event Added Successfully!");
  };

  const deleteEvent = (id) => {
    const updatedEvents = events.filter(
      (event) => event.id !== id
    );

    setEvents(updatedEvents);

    localStorage.setItem(
      "managedEvents",
      JSON.stringify(updatedEvents)
    );
  };

  return (
    <div className="manage-events">
      <h1>Manage Events</h1>
      <p>Add and manage campus events.</p>

      <form className="event-form" onSubmit={addEvent}>
        <input
          type="text"
          name="title"
          placeholder="Event Name"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Event Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Event Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Event</button>
      </form>

      <h2>Managed Events</h2>

      {events.length === 0 ? (
        <p>No events added yet.</p>
      ) : (
        <div className="managed-event-list">
          {events.map((event) => (
            <div className="managed-event-card" key={event.id}>
              <h3>{event.title}</h3>
              <p>Date: {event.date}</p>
              <p>Category: {event.category}</p>
              <p>{event.description}</p>

              <button onClick={() => deleteEvent(event.id)}>
                Delete Event
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ManageEvents;
