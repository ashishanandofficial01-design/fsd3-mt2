export default function EventList({ events, counts, onDelete }) {
  if (events.length === 0) return <p>No events found.</p>;

  return (
    <div className="grid">
      {events.map((event) => {
        const registered = counts[event._id] || 0;
        const left = Math.max(event.maxParticipants - registered, 0);

        return (
          <div key={event._id} className="card event">
            <span className="badge">{event.category}</span>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <p><b>Venue:</b> {event.venue}</p>
            <p><b>Date:</b> {new Date(event.eventDate).toLocaleDateString("en-IN")}</p>
            <progress value={registered} max={event.maxParticipants} />
            <p>{left === 0 ? "Event Full" : `${left} of ${event.maxParticipants} seats left`}</p>
            <button className="danger" onClick={() => onDelete(event._id)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
}
