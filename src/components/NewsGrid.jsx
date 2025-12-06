import React from "react";
import NewsCard from "./NewsCard";
import "../styles/grid.css";

export default function NewsGrid({ articles = [], onToggleSave, savedList = [] }) {
  if (!articles || articles.length === 0) {
    return <div className="empty">No articles found.</div>;
  }

  return (
    <section className="news-grid">
      {articles.map((article, i) => (
        <NewsCard
          key={article.url || i}
          article={article}
          onToggleSave={onToggleSave}
          isSaved={savedList.some((s) => s.url === article.url)}
        />
      ))}
    </section>
  );
}
