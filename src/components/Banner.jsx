import React, { useState, useEffect } from "react";
import axios from "axios";
import { requests } from "../api/tmdb";

function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchBannerMovie = async () => {
      try {
        const response = await axios.get(requests.fetchTrending);
        const movies = response.data.results;
        setMovie(movies[Math.floor(Math.random() * movies.length)]);
      } catch (error) {
        console.error("Error fetching banner movie:", error);
      }
    };

    fetchBannerMovie();
  }, []);

  if (!movie) return null;

  return (
    <header
      style={{
        color: "#fff",
        objectFit: "contain",
        height: "400px",
        backgroundSize: "cover",
        backgroundImage: `url("https://image.tmdb.org/t/p/original${movie.backdrop_path}")`,
        backgroundPosition: "center center",
        padding: "60px 30px",
      }}
    >
      <h1 style={{ fontSize: "3rem", fontWeight: "800" }}>
        {movie.title || movie.name || movie.original_name}
      </h1>
      <p style={{ maxWidth: "500px", lineHeight: "1.3", marginTop: "10px" }}>
        {movie.overview.length > 150
          ? movie.overview.slice(0, 150) + "..."
          : movie.overview}
      </p>
      <div style={{ marginTop: "20px" }}>
        <button
          style={{
            cursor: "pointer",
            color: "#fff",
            backgroundColor: "#e50914",
            border: "none",
            padding: "10px 20px",
            marginRight: "10px",
            fontWeight: "700",
          }}
        >
          Play
        </button>
        <button
          style={{
            cursor: "pointer",
            color: "#fff",
            backgroundColor: "rgba(109, 109, 110, 0.7)",
            border: "none",
            padding: "10px 20px",
            fontWeight: "700",
          }}
        >
          My List
        </button>
      </div>
    </header>
  );
}

export default Banner;
