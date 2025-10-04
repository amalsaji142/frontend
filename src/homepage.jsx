// pages/index.js
import { useState, useEffect } from "react";
import Navbar from "../components/navbar";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Fake loading effect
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
      }, 300);
    }
  }, [loading]);

  if (loading) {
    // LOADING SCREEN
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-200 dark:bg-gray-900 text-center">
        <h1 className="text-3xl font-bold text-green-600">BloomWatch 🌸</h1>
        <p className="mt-2">Loading Earth’s flowering data... {progress}% Complete</p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Initializing... NASA Earth Data</p>
      </div>
    );
  }

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white" : "bg-white text-black"}>
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />

      {/* HERO SECTION */}
      <main className="flex flex-col items-center justify-center text-center py-20 px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-green-600">
          BloomWatch
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl">
          Tracking Global Flowering Phenology with Maps, Data & Insights
        </p>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <a
            href="/dashboard"
            className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
          >
            Enter Dashboard
          </a>
          <a
            href="/about"
            className="px-6 py-3 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 dark:hover:bg-gray-800 transition"
          >
            Learn More
          </a>
        </div>
      </main>
    </div>
  );
}
