import React from "react";
import "./navbar.css";

export default function Navbar({ darkMode, toggleDarkMode }) {
  return (
    <nav className={`navbar ${darkMode ? "dark" : ""}`}>
      <div className="logo">BloomWatch</div>
      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/explorer">Explorer</a>
        <a href="/timeline">Timeline</a>
        <a href="/about">About</a>
      </div>
      <button
        className={`toggle-btn ${darkMode ? "dark" : ""}`}
        onClick={toggleDarkMode}
      >
        {darkMode ? "🌙" : "☀️"}
      </button>
    </nav>
  );
}

