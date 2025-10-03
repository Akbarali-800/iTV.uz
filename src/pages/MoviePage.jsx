import React, { useState } from "react";
import { useParams } from "react-router-dom";
import movies from "../data/movies";
import ShareButtons from "../shared/ShareButtons";
import "./MoviePage.css";

export default function MoviePage({ favorites, toggleFavorite }) {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));

  const [comments, setComments] = useState(
    JSON.parse(localStorage.getItem(`comments-${id}`)) || []
  );
  const [text, setText] = useState("");
  const [rating, setRating] = useState(
    JSON.parse(localStorage.getItem(`rating-${id}`)) || 0
  );
  const [hover, setHover] = useState(0);

  const fakeUsers = [
    { name: "Ali", avatar: "/images/user1.jpg", stars: 4 },
    { name: "Laylo", avatar: "/images/user2.jpg", stars: 5 },
    { name: "John", avatar: "/images/user3.jpg", stars: 3 },
  ];

  const addComment = () => {
    if (!text.trim()) return;
    const newComments = [...comments, text];
    setComments(newComments);
    localStorage.setItem(`comments-${id}`, JSON.stringify(newComments));
    setText("");
  };

  const handleRating = (star) => {
    setRating(star);
    localStorage.setItem(`rating-${id}`, JSON.stringify(star));
  };

  if (!movie) return <h2>Kino topilmadi!</h2>;

  return (
    <div className="movie-page">
      {/* 🔥 Orqa fon video (mp4 trailer) */}
      {movie.trailer && (
        <video
          className="bg-video"
          src={movie.trailer}
          autoPlay
          loop
          muted
          playsInline
        />
      )}

      <div className="movie_flex">
        <div className="movie_flex2">
          <img src={movie.image} alt={movie.title} className="movie-img" />
          <div className="info">
            <h2 className="title">{movie.title}</h2>
            <p className="green_t">
              Yili: <span className="white_t">{movie.year}</span>
            </p>
            <p className="green_t">
              Reyting: <span className="white_t">{movie.rating}</span>
            </p>
            <p className="green_t">
              Kategoriya: <span className="white_t">{movie.kategoriya}</span>
            </p>
            <p className="green_t">
              Mamlakatlar: <span className="white_t">{movie.Mamlakatlar}</span>
            </p>
            <p className="green_t">
              Davomiyligi: <span className="white_t">{movie.Davomiyligi}</span>
            </p>
            <button
              className={`fav-btn ${favorites.includes(movie.id) ? "active" : ""
                }`}
              onClick={() => toggleFavorite(movie.id)}
            >
              ❤️ Sevimlilarga qo‘shish
            </button>
            <ShareButtons movie={movie} />
          </div>
        </div>

        {/* ⭐ Yulduzlar baholash */}
        <div className="rating-box">
          <h3>Baholash</h3>
          <div className="stars">
            {[...Array(5)].map((_, i) => {
              const starValue = i + 1;
              return (
                <span
                  key={i}
                  className={`star ${starValue <= (hover || rating) ? "active" : ""
                    }`}
                  onClick={() => handleRating(starValue)}
                  onMouseEnter={() => setHover(starValue)}
                  onMouseLeave={() => setHover(0)}
                >
                  ★
                </span>
              );
            })}
          </div>
          <p className="your-rate">
            Sizning bahoingiz: {rating > 0 ? `${rating} / 5` : "Yo‘q"}
          </p>

          <div className="user-ratings">
            {fakeUsers.map((u, i) => (
              <div key={i} className="user">
                <div className="avatar">👤</div>
                <span className="uname">{u.name}</span>
                <span className="user-stars">
                  {"★".repeat(u.stars)}{"☆".repeat(5 - u.stars)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 🎬 YouTube Trailer */}
      {movie.trailerId && (
        <div className="trailer-box">
          <h3>🎬 Trailer</h3>
          <iframe
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${movie.trailerId}`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {/* 📝 Summary */}
      <div className="dcp">
        <h3 className="dcp_h3">
          <span className="green_t">S</span>ummry
        </h3>
        <p className="dcp_text ">{movie.description}</p>
      </div>

      {/* 💬 Kommentlar */}
      <div className="comments">
        <h3>Kommentlar</h3>
        <ul>
          {comments.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Fikringizni yozing..."
        />
        <button onClick={addComment}>Qo‘shish</button>
      </div>

      
    </div>
  );
}
