import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";

// CHANGE THESE TWO LINES
const STUDENT_NAME = "Ashish Anand";
const ROLL_NUMBER = "2500320100322";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/registrations" element={<Registrations />} />
        </Routes>
      </main>
      <footer>
        {STUDENT_NAME} | {ROLL_NUMBER}
      </footer>
    </>
  );
}
