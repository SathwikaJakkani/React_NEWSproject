import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/navbar.css";

export default function Navbar({ savedCount = 0 }) {
  const loc = useLocation();
  return (
    <header className="news-header">
      <div className="nav-inner">
        <div className="brand">
          <Link to="/">Daily<span className="accent">News</span></Link>
        </div>

        <nav className="nav-links">
          <Link className={loc.pathname === "/" ? "active" : ""} to="/">Latest</Link>
          <Link className={loc.pathname === "/trending" ? "active" : ""} to="/trending">Trending</Link>
          <Link className={loc.pathname === "/saved" ? "active" : ""} to="/saved">Saved {savedCount > 0 ? `(${savedCount})` : ""}</Link>
        </nav>
      </div>
    </header>
  );
}
