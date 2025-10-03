import React from "react";
import cartoons from "../data/cartoons";
import MovieCard from "../shared/MovieCard";
import "./Cartoons.css";

export default function Cartoons({ favorites, toggleFavorite }) {
    const favCartoons = cartoons;

    return (
        <div className="cartoons">
            <h2>Multiklar</h2>
            <div className="m_div">

                <div className="movie-grid">
                    {favCartoons.map((cartoon) => (
                        <MovieCard
                            key={cartoon.id}
                            movie={cartoon}
                            isFavorite={favorites.includes(cartoon.id)}
                            toggleFavorite={() => toggleFavorite(cartoon.id, "cartoon")}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}


