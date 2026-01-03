function Card({ movie }) {
  return (
    <div style={{ minWidth: "150px", height: "200px", backgroundColor: "#333", color: "#fff", marginRight: "10px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px" }}>
      {movie.title}
    </div>
  );
}

export default Card;  // ✅ must be default export
