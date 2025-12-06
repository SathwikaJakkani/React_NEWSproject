import React from "react";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>NewsPortal</h2>
          <p>Your trusted source for real-time latest updates.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/trending">Trending</a></li>
            <li><a href="/saved">Saved</a></li>
          </ul>
        </div>

        <div className="footer-categories">
          <h3>Categories</h3>
          <ul>
            <li>Business</li>
            <li>Technology</li>
            <li>Science</li>
            <li>Health</li>
            <li>Sports</li>
          </ul>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>
        </div>

      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} NewsPortal. All Rights Reserved.
      </p>
    </footer>
  );
}
