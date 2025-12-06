import React, { useEffect, useState } from "react";
import NewsGrid from "../components/NewsGrid";
import Loader from "../components/Loader";
import { getTrendingNews } from "../utils/api";

export default function Trending({ onToggleSave, savedList }) {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    setLoading(true);
    getTrendingNews(30)
      .then((list) => setArticles(list))
      .catch((e) => setErr(e.message || "Failed to fetch"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page-container">
      <h2 className="page-title">Trending News</h2>
      {loading ? <Loader /> : err ? <div className="error">{err}</div> : <NewsGrid articles={articles} onToggleSave={onToggleSave} savedList={savedList} />}
    </div>
  );
}
