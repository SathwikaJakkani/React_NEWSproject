import React from "react";
import "../styles/newscard.css";

export default function NewsCard({ article, onToggleSave, isSaved }) {
  const { urlToImage, title, description, url, source } = article;
  return (
    <article className="news-card">
      <div className="media">
        <img src={urlToImage || "/placeholder-rect.png"} alt={title} />
      </div>

      <div className="card-body">
        <h3 className="title">{title}</h3>
        <p className="desc">{description || "No description available."}</p>

        <div className="card-meta">
          <span className="source">{source?.name || "Unknown"}</span>
          <div className="card-actions">
            <a className="readmore" href={url} target="_blank" rel="noreferrer">Read More</a>
            <button className={`save-btn ${isSaved ? "saved" : ""}`} onClick={() => onToggleSave && onToggleSave(article)}>
              {isSaved ? "Saved ✓" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
