function Home() {
  return (
    <div className="container">
      
      <div style={{ position: "relative" }}>
        <div style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(167,139,250,0.15), transparent)",
          top: "-50px",
          left: "50%",
          transform: "translateX(-50%)",
          filter: "blur(60px)"
        }} />

        <h1>Smart Service Portal</h1>
        <p>Access essential services quickly and efficiently</p>
      </div>

      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        marginTop: "80px"
      }}>

        <div className="card">
          <h3>Fast Booking</h3>
          <p>Quick and easy service requests</p>
        </div>

        <div className="card">
          <h3>Live Status</h3>
          <p>Track your service in real time</p>
        </div>

        <div className="card">
          <h3>Multiple Services</h3>
          <p>Access all services in one place</p>
        </div>

      </div>
    </div>
  );
}

export default Home;