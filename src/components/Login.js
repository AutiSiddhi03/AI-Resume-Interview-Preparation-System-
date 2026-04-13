import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email !== "" && password !== "") {
      
      // ✅ Store user in localStorage
      localStorage.setItem("user", email);

      // ✅ Redirect to dashboard
      navigate("/dashboard");

    } else {
      alert("Please enter email and password");
    }
  };

  return (
    <div className="card login-card">
      <h2 style={{ textAlign: "center" }}>Login</h2>

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button 
        onClick={handleLogin} 
        style={{ width: "100%" }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
