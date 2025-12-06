import React, { useEffect, useState } from "react";
import Categories from "../components/Categories";
import NewsGrid from "../components/NewsGrid";
import Loader from "../components/Loader";
import { getTopHeadlinesByCategory } from "../utils/api";

export default function Home({ onToggleSave, savedList }) {
  const [category, setCategory] = useState("general");
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    setErr("");
    getTopHeadlinesByCategory(category, 24)
      .then((list) => setArticles(list))
      .catch((e) => setErr(e.message || "Failed to fetch"))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="page-container">
      <div className="hero">
        <h1>Top {category.toUpperCase()} News</h1>
        <p className="subtitle">Daily curated headlines — click a category to filter</p>
        <Categories current={category} onChange={setCategory} />
      </div>

      {loading ? <Loader /> : err ? <div className="error">{err}</div> : (
        <NewsGrid articles={articles} onToggleSave={onToggleSave} savedList={savedList} />
      )}
    </div>
  );
}
