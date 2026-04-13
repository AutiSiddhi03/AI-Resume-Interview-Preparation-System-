import React from "react";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>Menu</h3>
      <ul>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/upload">Upload Resume</Link></li>
        <li><Link to="/score">ATS Score</Link></li>
        <li><Link to="/interview">Interview</Link></li>
        <li><Link to="/analytics">Analytics</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
