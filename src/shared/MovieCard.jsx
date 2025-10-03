import React from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

export default function MovieCard({ movie, isFavorite, toggleFavorite }) {
  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`}>
        <img src={movie.image} alt={movie.title} />
        <div className="overlay">
          <h3 className="movie_h3">{movie.title}</h3>
          <p className="movie_p">{movie.year}</p>
        </div>
      </Link>
      <button
        className={`heart-btn ${isFavorite ? "active" : ""}`}
        onClick={() => toggleFavorite(movie.id)}
      >
        <span className="heart"></span>
      </button>
    </div>
  );
}


