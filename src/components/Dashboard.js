import React from "react";
import "./Dashboard.css";

function Dashboard({ setActiveChannel }) {
  return (
    <div className="dashboard">
      <div className="profile">
        <div className="avatar">R</div>
        <div className="info">
          <div className="name">Rolande Raimondi</div>
          <div className="role">Research Nurse</div>
        </div>
      </div>
      <h2>Team Channels</h2>
      <ul>
        {["Poland Office", "Introductions", "India Office"].map((channel) => (
          <li key={channel} onClick={() => setActiveChannel(channel)}>
            {channel}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
