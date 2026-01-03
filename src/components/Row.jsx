import React from "react";

function Row({ title, movies = [] }) {
  if (!movies || movies.length === 0) return null;

  return (
    <div style={{ margin: "20px 0" }}>
      <h2 style={{ color: "#fff", marginLeft: "20px" }}>{title}</h2>
      <div
        style={{
          display: "flex",
          overflowX: "scroll",
          padding: "20px",
          scrollbarWidth: "none", // Firefox
        }}
      >
        {movies.map((movie) => (
          <img
            key={movie.id}
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title || movie.name || movie.original_name}
            style={{
              maxHeight: "200px",
              objectFit: "contain",
              marginRight: "10px",
              transition: "transform 0.2s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          />
        ))}
      </div>
    </div>
  );
}

export default Row;
