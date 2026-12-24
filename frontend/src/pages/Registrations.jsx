import { useEffect, useState } from "react";
import RegistrationForm from "../components/RegistrationForm.jsx";
import { getEvents } from "../services/event.service.js";
import { getRegistrations, registerStudent } from "../services/registration.service.js";

export default function Registrations() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [search, setSearch] = useState("");
  const [eventFilter, setEventFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);

  const showError = (err) => setMessage({ type: "error", text: err.message });

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const loadRegistrations = () =>
    getRegistrations()
      .then(setRegistrations)
      .catch(showError)
      .finally(() => setLoading(false));

  useEffect(() => {
    getEvents().then(setEvents).catch(showError);
    loadRegistrations();
  }, []);

  const handleRegister = async (form) => {
    try {
      await registerStudent(form);
      setMessage({ type: "success", text: "Student registered successfully" });
      await loadRegistrations();
      return true;
    } catch (err) {
      showError(err);
      return false;
    }
  };

  const counts = {};
  registrations.forEach((r) => {
    const id = r.eventId?._id;
    counts[id] = (counts[id] || 0) + 1;
  });

  const text = search.toLowerCase();
  const filtered = registrations
    .filter((r) => `${r.studentName} ${r.rollNumber} ${r.department}`.toLowerCase().includes(text))
    .filter((r) => !eventFilter || r.eventId?._id === eventFilter);

  return (
    <>
      <h1>Registrations</h1>
      {message && <p className={`message toast ${message.type}`}>{message.text}</p>}
      <RegistrationForm events={events} counts={counts} onRegister={handleRegister} />

      <h2>Registered Students ({filtered.length})</h2>
      <div className="toolbar">
        <input placeholder="Search by name, roll number or department" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={eventFilter} onChange={(e) => setEventFilter(e.target.value)}>
          <option value="">All Events</option>
          {events.map((event) => (
            <option key={event._id} value={event._id}>{event.title}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filtered.length === 0 ? (
        <p>No registrations found.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th><th>Roll No</th><th>Email</th><th>Department</th>
                <th>Event</th><th>Category</th><th>Venue</th><th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={r._id}>
                  <td>{r.studentName}</td>
                  <td>{r.rollNumber}</td>
                  <td>{r.email}</td>
                  <td>{r.department}</td>
                  <td>{r.eventId?.title}</td>
                  <td>{r.eventId?.category}</td>
                  <td>{r.eventId?.venue}</td>
                  <td>{r.eventId && new Date(r.eventId.eventDate).toLocaleDateString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
