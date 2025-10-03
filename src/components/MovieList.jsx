import React from "react";

// Oddiy test uchun kinolar
const movies = [
  { title: "It", category: "Horror" },
  { title: "Scary Movie", category: "Comedy" },
  { title: "Harry Potter", category: "Fantasy" },
  { title: "The Godfather", category: "Drama" },
  { title: "Conjuring", category: "Horror" },
  { title: "Jumanji", category: "Comedy" },
  { title: "Lord of the Rings", category: "Fantasy" },
  { title: "Joker", category: "Drama" },
];

export default function MovieList({ category }) {
  // Agar kategoriya tanlansa filter qilamiz
  const filtered =
    category && category !== "All"
      ? movies.filter((m) => m.category === category)
      : movies;

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ marginBottom: "15px" }}>
        {category ? `${category} Filmlar` : "Barcha Filmlar"}
      </h2>
      <ul>
        {filtered.map((movie, i) => (
          <li key={i}>{movie.title}</li>
        ))}
      </ul>
    </div>
  );
}
