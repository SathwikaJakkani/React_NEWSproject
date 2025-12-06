// NOTE: For production, DO NOT keep your API key in front-end code.
// Move this request to a server endpoint or use environment variables and a proxy.
const API_KEY = "2220042c196e49708bea4d099c76353b";
const BASE = "https://newsapi.org/v2";

async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}

export async function getTopHeadlinesByCategory(category = "general", pageSize = 20) {
  const q = category === "general" ? "" : `&category=${encodeURIComponent(category)}`;
  const url = `${BASE}/top-headlines?language=en&pageSize=${pageSize}${q}&apiKey=${API_KEY}`;
  const data = await fetchJSON(url);
  return data.articles || [];
}

export async function getEverythingByQuery(query = "latest", pageSize = 20, sortBy = "publishedAt") {
  const url = `${BASE}/everything?q=${encodeURIComponent(query)}&pageSize=${pageSize}&sortBy=${sortBy}&apiKey=${API_KEY}`;
  const data = await fetchJSON(url);
  return data.articles || [];
}

export async function getTrendingNews(pageSize = 20) {
  // 'trending' as a query; you can change to 'top' or any other query term
  return getEverythingByQuery("trending", pageSize, "popularity");
}
