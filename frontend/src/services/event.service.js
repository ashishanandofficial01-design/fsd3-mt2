const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function request(path, options) {
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const getEvents = () => request("/events");
export const addEvent = (event) =>
  request("/events", { method: "POST", body: JSON.stringify(event) });
export const deleteEvent = (id) => request(`/events/${id}`, { method: "DELETE" });
