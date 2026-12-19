import { useEffect, useRef, useState } from "react";
import { Sparkles, X, Star, Search } from "lucide-react";
import { genreNames } from "../../Utility/Genres";
import styles from "./AiFinder.module.css";

const IMAGE_BASE = "https://image.tmdb.org/t/p/w342";
// The Express backend (see ../backend) keeps the Gemini key secret.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4001/api";
const EXAMPLES = [
  "A funny movie for family night",
  "Mind-bending sci-fi like Inception",
  "A scary movie that isn’t too gory",
  "A feel-good series to binge this weekend",
];

// "Ask AI" window: the user describes a mood, Gemini (via the Express backend) suggests titles.
function AiFinder({ onClose }) {
  const [prompt, setPrompt] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  // Focus the input, close on Escape, and stop the page behind from scrolling.
  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose]);

  const ask = async (text) => {
    const query = text.trim();
    if (query.length < 3 || status === "loading") return;
    setPrompt(query);
    setStatus("loading");
    setError("");
    try {
      const res = await fetch(`${API_BASE_URL}/ai/recommend`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: query }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Something went wrong.");
      setResults(data.data || []);
      setStatus("done");
    } catch (err) {
      // fetch throws a TypeError when the backend can't be reached at all.
      setError(err instanceof TypeError ? "Can’t reach the AI server. Please try again later." : err.message);
      setStatus("error");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    ask(prompt);
  };

  return (
    <div className={styles.overlay} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="ai-finder-title">
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          <X size={22} />
        </button>

        <h2 id="ai-finder-title" className={styles.title}>
          <Sparkles size={24} className={styles.sparkle} aria-hidden="true" /> Ask AI
        </h2>
        <p className={styles.subtitle}>Describe what you’re in the mood for and AI will pick something for you.</p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            className={styles.input}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            maxLength={300}
            placeholder="e.g. a cozy mystery set in a small town"
            aria-label="What do you want to watch?"
          />
          <button type="submit" className={styles.submit} disabled={status === "loading" || prompt.trim().length < 3}>
            <Search size={18} aria-hidden="true" />
            <span>{status === "loading" ? "Thinking…" : "Find"}</span>
          </button>
        </form>

        <div className={styles.examples}>
          {EXAMPLES.map((example) => (
            <button key={example} type="button" className={styles.chip} onClick={() => ask(example)} disabled={status === "loading"}>
              {example}
            </button>
          ))}
        </div>

        <div className={styles.results} aria-live="polite" aria-busy={status === "loading"}>
          {status === "loading" && (
            <div className={styles.grid}>
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className={styles.skeleton} />
              ))}
            </div>
          )}

          {status === "error" && <p className={styles.message}>{error}</p>}

          {status === "done" && results.length === 0 && (
            <p className={styles.message}>No matches found. Try describing a movie or show in a different way.</p>
          )}

          {status === "done" && results.length > 0 && (
            <ul className={styles.grid}>
              {results.map((movie) => (
                <li key={`${movie.media_type}-${movie.id}`} className={styles.card}>
                  <img src={`${IMAGE_BASE}${movie.poster_path}`} alt={`${movie.title} poster`} className={styles.poster} loading="lazy" />
                  <div className={styles.info}>
                    <h3 className={styles.movieTitle}>{movie.title}</h3>
                    <p className={styles.meta}>
                      {movie.year && <span>{movie.year}</span>}
                      <span className={styles.tag}>{movie.media_type === "tv" ? "TV" : "Movie"}</span>
                      {movie.vote_average > 0 && (
                        <span className={styles.rating}>
                          <Star size={12} fill="currentColor" aria-hidden="true" /> {movie.vote_average.toFixed(1)}
                        </span>
                      )}
                    </p>
                    {genreNames(movie.genre_ids, 2).length > 0 && (
                      <p className={styles.genres}>{genreNames(movie.genre_ids, 2).join(" · ")}</p>
                    )}
                    <p className={styles.reason}>
                      <Sparkles size={12} aria-hidden="true" /> {movie.reason}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className={styles.footnote}>Suggestions by Google Gemini · Movie data from TMDB</p>
      </div>
    </div>
  );
}

export default AiFinder;
