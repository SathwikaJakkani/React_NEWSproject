import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";   // <-- ADD THIS

import Home from "./pages/Home";
import Trending from "./pages/Trending";
import Saved from "./pages/Saved";

export default function App() {
  const [savedList, setSavedList] = useState([]);

  const toggleSave = (article) => {
    if (!article?.url) return;
    setSavedList((prev) => {
      const exists = prev.find((a) => a.url === article.url);
      if (exists) return prev.filter((a) => a.url !== article.url);
      return [article, ...prev];
    });
  };

  return (
    <Router>
      <Navbar savedCount={savedList.length} />

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={<Home onToggleSave={toggleSave} savedList={savedList} />}
          />
          <Route
            path="/trending"
            element={<Trending onToggleSave={toggleSave} savedList={savedList} />}
          />
          <Route
            path="/saved"
            element={<Saved savedList={savedList} onToggleSave={toggleSave} />}
          />
        </Routes>
      </main>

      <Footer />   {/* Footer Now Works */}
    </Router>
  );
}
