import React from "react";
import NewsGrid from "../components/NewsGrid";

export default function Saved({ savedList = [], onToggleSave }) {
  return (
    <div className="page-container">
      <h2 className="page-title">Saved Articles</h2>
      {savedList.length === 0 ? (
        <div className="empty">You don't have any saved articles yet.</div>
      ) : (
        <NewsGrid articles={savedList} onToggleSave={onToggleSave} savedList={savedList} />
      )}
    </div>
  );
}
