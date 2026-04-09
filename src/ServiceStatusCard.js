import { Component } from "react";

class ServiceStatusCard extends Component {
  constructor(props) {
    super(props);
    this.state = {
      status: "Pending"
    };
  }

  toggleStatus = () => {
    this.setState({
      status: this.state.status === "Pending" ? "Completed" : "Pending"
    });
  };

  render() {
    const color = this.state.status === "Pending" ? "#facc15" : "#22c55e";

    return (
        <div className="card">
        <h3>Service Status</h3>
        <p style={{ color, fontWeight: "500" }}>{this.state.status}</p>
        <button onClick={this.toggleStatus}>Toggle Status</button>
        </div>
    );
  }
}

export default ServiceStatusCard;