import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Services from "./Services";
import Booking from "./Booking";
import Dashboard from "./Dashboard";
import Navbar from "./Navbar";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;