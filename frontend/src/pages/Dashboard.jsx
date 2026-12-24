import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents } from "../services/event.service.js";
import { getRegistrations } from "../services/registration.service.js";

const categories = ["Workshop", "Seminar", "Hackathon", "Competition"];

export default function Dashboard() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([e, r]) => {
        setEvents(e);
        setRegistrations(r);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  const today = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD
  const upcoming = events.filter((e) => e.eventDate.slice(0, 10) >= today).slice(0, 3);

  return (
    <>
      <h1>Dashboard</h1>
      {error && <p className="message error">{error}</p>}

      <div className="grid">
        <Link to="/events" className="card stat">
          <h2>{events.length}</h2>
          <p>Total Events</p>
        </Link>
        <Link to="/registrations" className="card stat">
          <h2>{registrations.length}</h2>
          <p>Total Registrations</p>
        </Link>
      </div>

      <div className="card">
        <h2>Events by Category</h2>
        {categories.map((category) => {
          const count = events.filter((e) => e.category === category).length;
          return (
            <div key={category} className="bar-row">
              <span>{category}</span>
              <progress value={count} max={events.length || 1} />
              <b>{count}</b>
            </div>
          );
        })}
      </div>

      <div className="card">
        <h2>Upcoming Events</h2>
        {upcoming.length === 0 && <p>No upcoming events.</p>}
        {upcoming.map((e) => (
          <p key={e._id}>
            <b>{e.title}</b> at {e.venue} on {new Date(e.eventDate).toLocaleDateString("en-IN")}
          </p>
        ))}
      </div>
    </>
  );
}
