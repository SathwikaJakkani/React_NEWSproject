import React from "react";
import "../styles/categories.css";

const categories = ["general", "business", "science", "technology", "health", "entertainment", "sports"];

export default function Categories({ current, onChange }) {
  return (
    <div className="categories-wrap">
      {categories.map((c) => (
        <button
          className={`cat-btn ${current === c ? "active" : ""}`}
          key={c}
          onClick={() => onChange(c)}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
