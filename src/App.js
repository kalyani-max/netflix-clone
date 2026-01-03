import React, { useState, useEffect, Suspense } from "react";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import axios from "axios";
import { requests } from "./api/tmdb";

// Lazy loaded components
const Banner = React.lazy(() => import("./components/Banner"));
const Row = React.lazy(() => import("./components/Row"));

function App() {
  const [user, setUser] = useState(null);
  const [moviesData, setMoviesData] = useState({
    trending: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [
          trendingRes,
          actionRes,
          comedyRes,
          horrorRes,
          romanceRes,
          docRes,
        ] = await Promise.all([
          axios.get(requests.fetchTrending),
          axios.get(requests.fetchAction),
          axios.get(requests.fetchComedy),
          axios.get(requests.fetchHorror),
          axios.get(requests.fetchRomance),
          axios.get(requests.fetchDocumentaries),
        ]);

        setMoviesData({
          trending: trendingRes.data.results,
          action: actionRes.data.results,
          comedy: comedyRes.data.results,
          horror: horrorRes.data.results,
          romance: romanceRes.data.results,
          documentaries: docRes.data.results,
        });
      } catch (error) {
        console.error("Error fetching movies:", error);
      }
    };

    if (user) fetchMovies();
  }, [user]);

  // Show login if not logged in
  if (!user) return <Login onLogin={setUser} />;

  return (
    <div style={{ backgroundColor: "#111", minHeight: "100vh" }}>
      <Navbar />

      <Suspense
        fallback={
          <div style={{ color: "#fff", padding: "50px", textAlign: "center" }}>
            Loading...
          </div>
        }
      >
        <Banner />

        <Row title="Trending Now" movies={moviesData.trending} />
        <Row title="Action" movies={moviesData.action} />
        <Row title="Comedy" movies={moviesData.comedy} />
        <Row title="Horror" movies={moviesData.horror} />
        <Row title="Romance" movies={moviesData.romance} />
        <Row title="Documentaries" movies={moviesData.documentaries} />
      </Suspense>
    </div>
  );
}

export default App;
