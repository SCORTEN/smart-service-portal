import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Booking() {
  const [name, setName] = useState("");
  const [service, setService] = useState("Medical Assistance");
  const [priority, setPriority] = useState("Normal");

  const navigate = useNavigate();

  useEffect(() => {
    console.log("Booking page loaded");
  }, []);

  const handleSubmit = () => {
    if (name === "") {
      alert("Please enter your name");
      return;
    }

    const data = { name, service, priority };
    localStorage.setItem("bookingData", JSON.stringify(data));
    navigate("/dashboard");
  };

  return (
    <div className="container">
      <h2>Book a Service</h2>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="card">
          <input
            placeholder="Enter your name"
            onChange={(e) => setName(e.target.value)}
          />

          <br />

          <select onChange={(e) => setService(e.target.value)}>
            <option>Medical Assistance</option>
            <option>Ride Assistance</option>
            <option>Report Issue</option>
            <option>Emergency Support</option>
          </select>

          <br />

          <div style={{ marginTop: "10px" }}>
            <label style={{ marginRight: "15px" }}>
              <input
                type="radio"
                value="Normal"
                name="priority"
                onChange={(e) => setPriority(e.target.value)}
              />
              Normal
            </label>

            <label>
              <input
                type="radio"
                value="Urgent"
                name="priority"
                onChange={(e) => setPriority(e.target.value)}
              />
              Urgent
            </label>
          </div>

          <button onClick={handleSubmit}>Submit</button>
        </div>
      </div>
    </div>
  );
}

export default Booking;