import { useEffect, useState } from "react";
import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";
import { getEvents, addEvent, deleteEvent } from "../services/event.service.js";
import { getRegistrations } from "../services/registration.service.js";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [counts, setCounts] = useState({});
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const showError = (err) => setMessage({ type: "error", text: err.message });
  const showSuccess = (text) => setMessage({ type: "success", text });

  // hide the message after 3 seconds
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const loadData = async () => {
    try {
      const [eventData, registrations] = await Promise.all([getEvents(), getRegistrations()]);
      const totals = {};
      registrations.forEach((r) => {
        const id = r.eventId?._id;
        totals[id] = (totals[id] || 0) + 1;
      });
      setEvents(eventData);
      setCounts(totals);
    } catch (err) {
      showError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAdd = async (form) => {
    try {
      await addEvent(form);
      showSuccess("Event added successfully");
      setShowForm(false);
      loadData();
      return true;
    } catch (err) {
      showError(err);
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event and its registrations?")) return;
    try {
      await deleteEvent(id);
      showSuccess("Event deleted");
      loadData();
    } catch (err) {
      showError(err);
    }
  };

  const filtered = events
    .filter((e) => e.title.toLowerCase().includes(search.toLowerCase()))
    .filter((e) => category === "All" || e.category === category)
    .sort((a, b) =>
      sortBy === "title"
        ? a.title.localeCompare(b.title)
        : new Date(a.eventDate) - new Date(b.eventDate)
    );

  return (
    <>
      <h1>Manage Events</h1>
      {message && <p className={`message toast ${message.type}`}>{message.text}</p>}

      <button onClick={() => setShowForm(!showForm)}>
        {showForm ? "Close Form" : "+ New Event"}
      </button>
      {showForm && <EventForm onAdd={handleAdd} />}

      <div className="toolbar">
        <input placeholder="Search events by title" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Workshop</option>
          <option>Seminar</option>
          <option>Hackathon</option>
          <option>Competition</option>
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="date">Sort by date</option>
          <option value="title">Sort by title</option>
        </select>
      </div>

      {loading ? <p>Loading...</p> : <EventList events={filtered} counts={counts} onDelete={handleDelete} />}
    </>
  );
}
