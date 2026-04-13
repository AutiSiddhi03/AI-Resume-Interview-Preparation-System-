import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = localStorage.getItem("user");
  const username = user ? user.split("@")[0] : "User";

  const handleLogout = () => {
    // ❌ Remove user
    localStorage.removeItem("user");

    // 🔄 Redirect to login
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2>AI Resume System</h2>

      <div>
        👤 {username}
        <button 
          onClick={handleLogout} 
          style={{ marginLeft: "10px" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Navbar;
