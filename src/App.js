import React from "react";
import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";


import Navbar from "./layout/Navbar";
import Sidebar from "./layout/Sidebar";

import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ResumeUpload from "./components/ResumeUpload";
import ScoreCard from "./components/ScoreCard";
import ChatBot from "./components/ChatBot";
import Analytics from "./components/Analytics";

function App() {
  const location = useLocation();

  // Check if login page
  const isLoginPage = location.pathname === "/";

  return (
    <div className="app">
      {/* Hide navbar & sidebar on login */}
      {!isLoginPage && <Navbar />}
      {!isLoginPage && <Sidebar />}
      
      <div className={isLoginPage ? "" : "main"}>
        <Routes>
        <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
  } />
          <Route path="/upload" element={
            <ProtectedRoute>
              <ResumeUpload />
            </ProtectedRoute>} />
          <Route path="/score" element={
    <ProtectedRoute>
      <ScoreCard />
    </ProtectedRoute>
  } />

  <Route path="/interview" element={
    <ProtectedRoute>
      <ChatBot />
    </ProtectedRoute>
  } />

  <Route path="/analytics" element={
    <ProtectedRoute>
      <Analytics />
    </ProtectedRoute>
  } />
        </Routes>
      </div>
    </div>
  );
}

export default App;
