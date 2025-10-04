import { useState, useEffect } from "react";
import Navbar from "./components/navbar.jsx";
import "./app.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  useEffect(() => {
    if (loading) {
      let i = 0;
      const interval = setInterval(() => {
        i += 10;
        setProgress(i);
        if (i >= 100) {
          clearInterval(interval);
          setLoading(false);
        }
      }, 200);
    }
  }, [loading]);

  if (loading) {
    return (
      <div className={`app ${darkMode ? "dark" : ""}`}>
        <h1>BloomWatch 🌸</h1>
        <p>Loading Earth’s flowering data... {progress}% Complete</p>
      </div>
    );
  }

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <main className="hero">
        <h1 className="hero-title">BloomWatch</h1>
        <p className="hero-subtitle">
          Tracking Global Flowering Phenology with Maps, Data & Insights
        </p>
        <div className="hero-buttons">
          <a href="/dashboard" className="primary">Enter Dashboard</a>
          <a href="/about" className="secondary">Learn More</a>
        </div>
      </main>
    </div>
  );
}

export default App;
