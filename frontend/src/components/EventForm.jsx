import { useState } from "react";

const empty = {
  title: "",
  description: "",
  category: "Workshop",
  venue: "",
  eventDate: "",
  maxParticipants: "",
};

export default function EventForm({ onAdd }) {
  const [form, setForm] = useState(empty);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await onAdd(form);
    if (ok) setForm(empty);
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Event</h2>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
      <select name="category" value={form.category} onChange={handleChange}>
        <option>Workshop</option>
        <option>Seminar</option>
        <option>Hackathon</option>
        <option>Competition</option>
      </select>
      <input name="venue" placeholder="Venue" value={form.venue} onChange={handleChange} required />
      <input type="date" name="eventDate" value={form.eventDate} onChange={handleChange} required />
      <input type="number" name="maxParticipants" min="1" placeholder="Max Participants" value={form.maxParticipants} onChange={handleChange} required />
      <button type="submit">Add Event</button>
    </form>
  );
}
