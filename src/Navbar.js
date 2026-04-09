import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h2>Service Portal</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/booking">Booking</Link>
        <Link to="/dashboard">Dashboard</Link>
      </div>
    </div>
  );
}

export default Navbar;