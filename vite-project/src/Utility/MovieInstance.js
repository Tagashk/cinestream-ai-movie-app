import axios from "axios";

// All movie data comes from our own Express backend, which calls TMDB with the hidden key.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4001/api";

const movieInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

export { movieInstance };
