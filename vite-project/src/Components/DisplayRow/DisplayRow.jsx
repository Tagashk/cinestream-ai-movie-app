import { useEffect, useState } from "react";
import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/RequestUrls";

// Each row: its title on the page and the TMDB request that fills it.
const ROWS = [
  { key: "trending", title: "Trending Now", url: requests.fetchTrending },
  { key: "originals", title: "Streaming Originals", url: requests.fetchNetflixOriginals },
  { key: "topRated", title: "Top Rated", url: requests.fetchTopRatedMovies },
  { key: "action", title: "Action Movies", url: requests.fetchActionMovies },
  { key: "comedy", title: "Comedy Movies", url: requests.fetchComedyMovies },
  { key: "horror", title: "Horror Movies", url: requests.fetchHorrorMovies },
  { key: "romance", title: "Romance Movies", url: requests.fetchRomanceMovies },
  { key: "documentaries", title: "Documentaries", url: requests.fetchDocumentaries },
];

function DisplayRow() {
  const [movies, setMovies] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMovies = async () => {
      // allSettled: one failed request empties only its own row, not every row.
      const results = await Promise.allSettled(
        ROWS.map((row) => movieInstance.get(row.url)),
      );

      const next = {};
      results.forEach((result, index) => {
        if (result.status === "fulfilled") {
          next[ROWS[index].key] = result.value.data?.results ?? [];
        } else {
          console.error(`Could not load ${ROWS[index].title}:`, result.reason?.message);
        }
      });

      setMovies(next);
      if (Object.keys(next).length === 0) {
        setError("Movies could not be loaded. Please try again later.");
      }
    };

    fetchMovies();
  }, []);

  return (
    <div className={styles["main-wrapper"]}>
      {error && <p className={styles["error"]}>{error}</p>}
      {ROWS.map((row) =>
        movies[row.key]?.length ? (
          <SlideShow key={row.key} title={row.title} movies={movies[row.key]} />
        ) : null,
      )}
    </div>
  );
}

export default DisplayRow;
