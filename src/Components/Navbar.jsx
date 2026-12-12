
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        Campus<span>Connect</span>
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/events">All Events</NavLink>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/my-registrations">My Registrations</NavLink>
        <NavLink to="/student-dashboard">Student</NavLink>
        <NavLink to="/admin-dashboard">Admin</NavLink>
        <NavLink to="/manage-events">Manage Events</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;



