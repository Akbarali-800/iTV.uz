// src/pages/MovieNews.jsx
import React, { useEffect, useState } from "react";
import "./MovieNews.css";

export default function MovieNews() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/everything?q=movies&language=ru&apiKey=a224d14dd5c043988d2077e7c0f429dc`
        );
        const data = await res.json();
        setArticles(data.articles || []);
      } catch (err) {
        console.error("Xatolik:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  if (loading) return <h2>Kino yangiliklari yuklanmoqda...</h2>;

  return (
    <div className="news-page">
      <h2>🎬 Kino Yangiliklari</h2>
      <div className="news-grid">
        {articles.map((a, i) => (
          <div key={i} className="news-card">
            {a.urlToImage && <img src={a.urlToImage} alt={a.title} />}
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            <a href={a.url} target="_blank" rel="noreferrer">
              Batafsil o‘qish →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
