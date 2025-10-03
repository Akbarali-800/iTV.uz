// import React, { useState, useRef } from "react";
// import movies from "../data/movies";
// import NavGrid from "../components/NavGrid";
// import MovieCard from "../shared/MovieCard";
// import Slider from "../components/Slider";
// import "./Home.css";

// export default function Home({ favorites, toggleFavorite }) {
//   const [category, setCategory] = useState("All");
//   const [search, setSearch] = useState("");
//   const movieSectionRef = useRef(null);

//   // Filtrlangan kinolar
//   const filteredMovies = movies.filter((m) => {
//     const matchCategory = category === "All" || m.category === category;
//     const matchQuery = m.title.toLowerCase().includes(search.toLowerCase());
//     return matchCategory && matchQuery;
//   });

//   return (
//     <div className="home">
//       {/* Slider */}
//       <Slider />

//       {/* Kategoriyalar */}
//       <NavGrid onSelectCategory={setCategory} />

//       {/* Qidiruv paneli */}
//       <div className="search-box">
//         <input
//           type="text"
//           placeholder="Kinoni qidiring..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />
//       </div>

//       {/* Tanlangan kategoriya nomi */}
//       <h2>{category === "All" ? "Barcha Kinolar" : category}</h2>

//       {/* Kinolar bo‘limi */}
//       <div className="home_pading" ref={movieSectionRef}>
//         <div className="movie-grid">
//           {filteredMovies.map((movie) => (
//             <MovieCard
//               key={movie.id}
//               movie={movie}
//               isFavorite={favorites.includes(movie.id)}
//               toggleFavorite={toggleFavorite}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }




import React, { useState, useRef, useEffect } from "react";
import movies from "../data/movies";
import NavGrid from "../components/NavGrid";
import MovieCard from "../shared/MovieCard";
import Slider from "../components/Slider";
import SkeletonCard from "../components/SkeletonCard"; // ✅ Skeleton import
import "./Home.css";

export default function Home({ favorites, toggleFavorite }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true); // ✅ loading state
  const movieSectionRef = useRef(null);

  // Fake loading simulation (real API bo‘lsa fetch qilardik)
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500); // 1.5 soniya skeleton ko‘rinadi
    return () => clearTimeout(timer);
  }, []);

  // Filtrlangan kinolar
  const filteredMovies = movies.filter((m) => {
    const matchCategory = category === "All" || m.category === category;
    const matchQuery = m.title.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchQuery;
  });

  return (
    <div className="home">
      {/* Slider */}
      <Slider />

      {/* Kategoriyalar */}
      <NavGrid onSelectCategory={setCategory} />

      {/* Qidiruv paneli */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Kinoni qidiring..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Tanlangan kategoriya nomi */}
      <h2>{category === "All" ? "Barcha Kinolar" : category}</h2>

      {/* Kinolar bo‘limi */}
      <div className="home_pading" ref={movieSectionRef}>
        <div className="movie-grid">
          {loading
            ? Array(8)
                .fill()
                .map((_, i) => <SkeletonCard key={i} />) // ✅ Skeleton chiqadi
            : filteredMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  isFavorite={favorites.includes(movie.id)}
                  toggleFavorite={toggleFavorite}
                />
              ))}
        </div>
      </div>
    </div>
  );
}
