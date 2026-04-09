import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <div className="container">
      <h2>Available Services</h2>

      <div className="grid">
        <ServiceCard title="Medical Assistance" description="Instant healthcare support" />
        <ServiceCard title="Ride Assistance" description="Book transport easily" />
        <ServiceCard title="Report Issue" description="Register complaints quickly" />
        <ServiceCard title="Emergency Support" description="Fast emergency response" />
      </div>
    </div>
  );
}

export default Services;