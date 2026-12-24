import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <strong>Campus Events</strong>
      <div>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/events">Manage Events</NavLink>
        <NavLink to="/registrations">Registrations</NavLink>
      </div>
    </nav>
  );
}
