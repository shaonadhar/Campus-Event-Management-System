
import React, { useEffect, useState } from "react";
import "./ManageEvents.css";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [editingId, setEditingId] = useState(null);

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

  const saveEvents = (updatedEvents) => {
    setEvents(updatedEvents);
    localStorage.setItem(
      "managedEvents",
      JSON.stringify(updatedEvents)
    );
  };

  const addEvent = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      const updatedEvents = events.map((event) =>
        event.id === editingId
          ? { ...formData, id: editingId }
          : event
      );

      saveEvents(updatedEvents);
      setEditingId(null);
      alert("Event Updated Successfully!");
    } else {
      const newEvent = {
        ...formData,
        id: Date.now()
      };

      saveEvents([...events, newEvent]);
      alert("Event Added Successfully!");
    }

    setFormData({
      title: "",
      date: "",
      category: "",
      description: ""
    });
  };

  const editEvent = (event) => {
    setFormData({
      title: event.title,
      date: event.date,
      category: event.category,
      description: event.description
    });

    setEditingId(event.id);
  };

  const deleteEvent = (id) => {
    const updatedEvents = events.filter(
      (event) => event.id !== id
    );

    saveEvents(updatedEvents);

    if (editingId === id) {
      cancelEdit();
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({
      title: "",
      date: "",
      category: "",
      description: ""
    });
  };

  return (
    <div className="manage-events">
      <h1>Manage Events</h1>
      <p>Add, edit and manage campus events.</p>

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

        <button type="submit">
          {editingId !== null ? "Update Event" : "Add Event"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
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

              <button onClick={() => editEvent(event)}>
                Edit Event
              </button>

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
