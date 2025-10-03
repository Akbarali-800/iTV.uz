import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import MoviePage from "./pages/MoviePage";
import Favorites from "./pages/Favorites";
import Cartoons from "./pages/Cartoons";
import CartoonPage from "./pages/CartoonPage"; // Multik alohida sahifa
import Auth from "./pages/Auth";
import NewsPage from "./pages/NewsPage";
import ChatBox from "./components/ChatBox";

import movies from "./data/movies";
import cartoons from "./data/cartoons";

import "./styles/App.css";
import "./styles/global.css";

export default function App() {
  const [movieFavorites, setMovieFavorites] = useState(
    JSON.parse(localStorage.getItem("movieFavorites")) || []
  );
  const [cartoonFavorites, setCartoonFavorites] = useState(
    JSON.parse(localStorage.getItem("cartoonFavorites")) || []
  );
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("movieFavorites", JSON.stringify(movieFavorites));
  }, [movieFavorites]);

  useEffect(() => {
    localStorage.setItem("cartoonFavorites", JSON.stringify(cartoonFavorites));
  }, [cartoonFavorites]);

  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.className = theme === "dark" ? "dark" : "";
  }, [theme]);

  const toggleFavorite = (id, type) => {
    if (!user) {
      setAuthOpen(true);
      return;
    }

    if (type === "movie") {
      if (movieFavorites.includes(id)) {
        setMovieFavorites(movieFavorites.filter((f) => f !== id));
      } else {
        setMovieFavorites([...movieFavorites, id]);
      }
    } else if (type === "cartoon") {
      if (cartoonFavorites.includes(id)) {
        setCartoonFavorites(cartoonFavorites.filter((f) => f !== id));
      } else {
        setCartoonFavorites([...cartoonFavorites, id]);
      }
    }
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <div className="app">
      <Header
        user={user}
        onLogout={handleLogout}
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenAuth={() => setAuthOpen(true)}
      />

      <main>
        <Routes>
          {/* Home Page (kino favorites bilan) */}
          <Route
            path="/"
            element={<Home favorites={movieFavorites} toggleFavorite={(id) => toggleFavorite(id, "movie")} />}
          />

          {/* Kino Page */}
          <Route
            path="/movie/:id"
            element={<MoviePage favorites={movieFavorites} toggleFavorite={(id) => toggleFavorite(id, "movie")} />}
          />

          {/* Favorites sahifasi */}
          <Route
            path="/favorites"
            element={
              <Favorites
                movieFavorites={movieFavorites}
                cartoonFavorites={cartoonFavorites}
                toggleFavorite={toggleFavorite}
              />
            }
          />

          {/* Cartoons page */}
          <Route
            path="/cartoons"
            element={<Cartoons favorites={cartoonFavorites} toggleFavorite={(id) => toggleFavorite(id, "cartoon")} />}
          />

          {/* Har bir cartoon alohida sahifa */}
          <Route
            path="/cartoon/:id"
            element={<CartoonPage />}
          />

          {/* Yangiliklar */}
          <Route path="/news" element={<NewsPage />} />
        </Routes>
      </main>

      <Auth
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onLogin={(newUser) => {
          setUser(newUser);
          setAuthOpen(false);
        }}
      />

      <footer>
        <p>© 2025 iTV.uz — Barcha huquqlar himoyalangan</p>
      </footer>

      <ChatBox />
    </div>
  );
}
