import React from "react";
import movies from "../data/movies";
import cartoons from "../data/cartoons"; // cartoonsni alohida import qilamiz
import MovieCard from "../shared/MovieCard";
import "./Favorites.css";

export default function Favorites({ movieFavorites, cartoonFavorites, toggleFavorite }) {
  const favMovies = movies.filter((m) => movieFavorites.includes(m.id));
  const favCartoons = cartoons.filter((c) => cartoonFavorites.includes(c.id));

  return (
    <div className="favorites">
      <h2>Sevimli Kinolar</h2>
      {favMovies.length === 0 ? (
        <p>Sevimli kinolar yo‘q</p>
      ) : (
        <div className="movie-grid">
          {favMovies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFavorite={true}
              toggleFavorite={() => toggleFavorite(movie.id, "movie")}
            />
          ))}
        </div>
      )}

      <h2>Sevimli Multiklar</h2>
      {favCartoons.length === 0 ? (
        <p>Sevimli multiklar yo‘q</p>
      ) : (
        <div className="movie-grid">
          {favCartoons.map((cartoon) => (
            <MovieCard
              key={cartoon.id}
              movie={cartoon}
              isFavorite={true}
              toggleFavorite={() => toggleFavorite(cartoon.id, "cartoon")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
