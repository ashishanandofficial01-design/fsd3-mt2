import { useState } from "react";

const empty = { studentName: "", rollNumber: "", email: "", department: "", eventId: "" };

export default function RegistrationForm({ events, counts, onRegister }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const ok = await onRegister(form);
    if (ok) setForm(empty);
    setSaving(false);
  };

  const seatsLeft = (event) => Math.max(event.maxParticipants - (counts[event._id] || 0), 0);
  const selected = events.find((event) => event._id === form.eventId);

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Student Registration</h2>
      <input name="studentName" placeholder="Student Name" value={form.studentName} onChange={handleChange} required />
      <input name="rollNumber" placeholder="Roll Number" value={form.rollNumber} onChange={handleChange} required />
      <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
      <select name="eventId" value={form.eventId} onChange={handleChange} required>
        <option value="">Select Event</option>
        {events.map((event) => (
          <option key={event._id} value={event._id} disabled={seatsLeft(event) === 0}>
            {event.title} ({seatsLeft(event) === 0 ? "Full" : `${seatsLeft(event)} seats left`})
          </option>
        ))}
      </select>
      {selected && (
        <p className="message">
          {selected.category} at {selected.venue} on {new Date(selected.eventDate).toLocaleDateString("en-IN")}
        </p>
      )}
      <button type="submit" disabled={saving}>{saving ? "Registering..." : "Register"}</button>{" "}
      <button type="button" className="secondary" onClick={() => setForm(empty)}>Clear</button>
    </form>
  );
}
