// import React, { useEffect, useState } from "react";

// export default function NewsPage() {
//   const [articles, setArticles] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // 🔑 Sen bergan API key
//   const API_KEY = "a224d14dd5c043988d2077e7c0f429dc";

//   useEffect(() => {
//     const fetchNews = async () => {
//       try {
//         const res = await fetch(
//           `https://newsapi.org/v2/everything?q=movies&language=ru&sortBy=publishedAt&apiKey=${API_KEY}`
//         );
//         const data = await res.json();
//         setArticles(data.articles || []);
//       } catch (err) {
//         console.error("Xatolik:", err);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchNews();
//   }, []);

//   if (loading) return <h2>⏳ Yangiliklar yuklanmoqda...</h2>;

//   return (
//     <div className="news-page">
//       <h2>📰 Kino yangiliklari</h2>
//       <div className="news-list">
//         {articles.length === 0 ? (
//           <p>Yangiliklar topilmadi.</p>
//         ) : (
//           articles.map((article, i) => (
//             <div key={i} className="news-card">
//               {article.urlToImage && (
//                 <img src={article.urlToImage} alt={article.title} className="news-img" />
//               )}
//               <h3>{article.title}</h3>
//               <p>{article.description}</p>
//               <a href={article.url} target="_blank" rel="noopener noreferrer">
//                 Batafsil →
//               </a>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }




import React, { useState, useEffect } from "react";
import "./NewsPage.css";

export default function NewsPage() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://newsapi.org/v2/everything?q=movies&language=ru&pageSize=12&apiKey=a224d14dd5c043988d2077e7c0f429dc`
        );
        const data = await res.json();
        setArticles(data.articles || []);
      } catch (err) {
        console.error("Xatolik:", err);
      }
    };
    fetchNews();
  }, []);

  return (
    <div className="news-container">
      <h2 className="news-title">🎬 Kino yangiliklari</h2>
      <div className="news-grid">
        {articles.map((a, idx) => (
          <div key={idx} className="news-card">
            {a.urlToImage && (
              <img src={a.urlToImage} alt={a.title} className="news-img" />
            )}
            <div className="news-content">
              <h3>{a.title}</h3>
              <p>{a.description || "Batafsil ma'lumot sahifada..."}</p>
              <a href={a.url} target="_blank" rel="noopener noreferrer">
                Batafsil →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
