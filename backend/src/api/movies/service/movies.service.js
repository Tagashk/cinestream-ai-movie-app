// Loads the movie rows for the home page from TMDB.
// The TMDB key stays here on the server, so the browser never sees it.

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const CACHE_TIME_MS = 10 * 60 * 1000; // TMDB lists change slowly, so keep each one for 10 minutes.

// The only lists the frontend may ask for: visitors cannot send their own TMDB paths.
const CATEGORIES = {
  trending: { path: "/trending/all/week", params: { language: "en-US" } },
  originals: { path: "/discover/tv", params: { with_networks: "213" } },
  "top-rated": { path: "/movie/top_rated", params: { language: "en-US" } },
  action: { path: "/discover/movie", params: { with_genres: "28" } },
  comedy: { path: "/discover/movie", params: { with_genres: "35" } },
  horror: { path: "/discover/movie", params: { with_genres: "27" } },
  romance: { path: "/discover/movie", params: { with_genres: "10749" } },
  documentaries: { path: "/discover/movie", params: { with_genres: "99" } },
};

const cache = new Map(); // category -> { results, savedAt }

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

export async function getCategoryService(category) {
  // Object.hasOwn so names like "constructor" are not mistaken for a category.
  if (!Object.hasOwn(CATEGORIES, category)) throw httpError(404, "Unknown movie category.");
  const config = CATEGORIES[category];

  const cached = cache.get(category);
  if (cached && Date.now() - cached.savedAt < CACHE_TIME_MS) return cached.results;

  const params = new URLSearchParams({ api_key: process.env.TMDB_API_KEY, ...config.params });
  let response;
  try {
    response = await fetch(`${TMDB_BASE_URL}${config.path}?${params}`, {
      signal: AbortSignal.timeout(8000),
    });
  } catch {
    throw httpError(502, "The movie service is not responding. Please try again later.");
  }
  if (!response.ok) {
    console.error(`TMDB ${category} request failed with status ${response.status}`);
    throw httpError(502, "Movies could not be loaded. Please try again later.");
  }

  const data = await response.json();
  const results = data.results ?? [];
  cache.set(category, { results, savedAt: Date.now() });
  return results;
}
