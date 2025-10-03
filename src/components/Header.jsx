// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "./Header.css";

// export default function Header({ user, onLogout, theme, toggleTheme, onOpenAuth }) {
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <header className={`header ${scrolled ? "scrolled" : ""}`}>
//       <div className="logo">
//         <Link to="/" className="iTv">iTV.uz</Link>
//         <Link to="/" className="logo_it">⋡</Link>
//       </div>

//       <nav className="nav_flex">
//         <Link to="/" className="nav_a">Home</Link>
//         <Link to="/favorites" className="nav_a">Favorites</Link>
//         <Link to="/cartoons" className="nav_a">Cartoons</Link>
//         <Link to="/anime" className="nav_a">Anime</Link>
//         <Link to="/movies" className="nav_a">Movies</Link>
//       </nav>

//       <div className="right">
//         {/* Theme toggle */}
//         <button
//           className={`theme-toggle ${theme === "dark" ? "dark" : "light"}`}
//           onClick={toggleTheme}
//           aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
//           title={theme === "dark" ? "Light mode" : "Dark mode"}
//         >
//           <span className="tt-icon tt-sun" aria-hidden="true">☀︎</span>
//           <span className="tt-knob" />
//           <span className="tt-icon tt-moon" aria-hidden="true">🌙</span>
//         </button>

//         {/* Auth buttons */}
//         {user ? (
//           <>
//             <span className="username">{user.name}</span>
//             <button className="auth-btn" onClick={onLogout}>Log out</button>
//           </>
//         ) : (
//           <button className="auth-btn" onClick={onOpenAuth}>Sign In</button>
//         )}
//       </div>
//     </header>
//   );
// }









// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import "./Header.css";

// export default function Header({ user, onLogout, theme, toggleTheme, onOpenAuth }) {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const scrollToSection = (id) => {
//     const el = document.getElementById(id);
//     if (el) {
//       el.scrollIntoView({ behavior: "smooth" });
//       setMenuOpen(false); // menyu yopiladi
//     }
//   };

//   return (
//     <header className="header">
//       <div className="logo">
//         <Link to="/" className="iTv">iTV.uz</Link>
//         <Link to="/" className="logo_it">⋡</Link>
//       </div>

//       {/* Hamburger */}
//       <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
//         <span className={menuOpen ? "bar rotate1" : "bar"}></span>
//         <span className={menuOpen ? "bar fade" : "bar"}></span>
//         <span className={menuOpen ? "bar rotate2" : "bar"}></span>
//       </div>

//       <nav className={`nav_flex ${menuOpen ? "open" : ""}`}>
//         <Link to="/favorites" className="nav_a" onClick={() => setMenuOpen(false)}>Favorites</Link>
//         <button className="nav_a" onClick={() => scrollToSection("cartoons")}>Cartoons</button>
//         <button className="nav_a" onClick={() => scrollToSection("anime")}>Anime</button>
//         <button className="nav_a" onClick={() => scrollToSection("movies")}>Movies</button>
//       </nav>

//       <div className="right">
//         <button
//           className={`theme-toggle ${theme === "dark" ? "dark" : "light"}`}
//           onClick={toggleTheme}
//           aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
//           title={theme === "dark" ? "Light mode" : "Dark mode"}
//         >
//           <span className="tt-icon tt-sun">☀︎</span>
//           <span className="tt-knob"></span>
//           <span className="tt-icon tt-moon">🌙</span>
//         </button>

//         {user ? (
//           <>
//             <span className="username">{user.name}</span>
//             <button className="auth-btn" onClick={onLogout}>Log out</button>
//           </>
//         ) : (
//           <button className="auth-btn" onClick={onOpenAuth}>Sign In</button>
//         )}
//       </div>
//     </header>
//   );
// }


import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header({ user, onLogout, theme, toggleTheme, onOpenAuth }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false); // menyu yopiladi
    }
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/" className="iTv">iTV.uz</Link>
        <Link to="/" className="logo_it">⋡</Link>
      </div>

      {/* Hamburger */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span className={menuOpen ? "bar rotate1" : "bar"}></span>
        <span className={menuOpen ? "bar fade" : "bar"}></span>
        <span className={menuOpen ? "bar rotate2" : "bar"}></span>
      </div>

      <nav className={`nav_flex ${menuOpen ? "open" : ""}`}>
        <Link to="/favorites" className="nav_a" onClick={() => setMenuOpen(false)}>Favorites</Link>
        <Link to="/cartoons" className="nav_a" onClick={() => setMenuOpen(false)}>Cartoons</Link>
        <Link to="/news" className="nav_a" onClick={() => setMenuOpen(false)}>Kino yangiliklari</Link>
      </nav>

      <div className="right">
        <button
          className={`theme-toggle ${theme === "dark" ? "dark" : "light"}`}
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          title={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          <span className="tt-icon tt-sun">☀︎</span>
          <span className="tt-knob"></span>
          <span className="tt-icon tt-moon">🌙</span>
        </button>

        {user ? (
          <>
            <span className="username">{user.name}</span>
            <button className="auth-btn" onClick={onLogout}>Log out</button>
          </>
        ) : (
          <button className="auth-btn" onClick={onOpenAuth}>Sign In</button>
        )}
      </div>
    </header>
  );
}
