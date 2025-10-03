import React, { useState } from "react";
import movies from "../data/movies";
import "./SearchBar.css";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    setQuery(e.target.value);
    const results = movies.filter((m) =>
      m.title.toLowerCase().includes(e.target.value.toLowerCase())
    );
    onSearch(results);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Film qidirish..."
        value={query}
        onChange={handleSearch}
      />
    </div>
  );
};

export default SearchBar;
