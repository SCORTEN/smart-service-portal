import ServiceStatusCard from "./ServiceStatusCard";

function Dashboard() {
  const data = JSON.parse(localStorage.getItem("bookingData"));

  return (
    <div className="container">
      <h2>Dashboard</h2>

      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center"
      }}>

        {data && (
          <div className="card">
            <p><b>Name:</b> {data.name}</p>
            <p><b>Service:</b> {data.service}</p>
            <p><b>Priority:</b> {data.priority}</p>
          </div>
        )}

        <ServiceStatusCard />

      </div>
    </div>
  );
}

export default Dashboard;