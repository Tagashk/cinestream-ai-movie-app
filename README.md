# CINESTREAM: AI-Powered Netflix Clone

A Netflix-style movie browsing app built with React, with an **AI movie finder** powered by Google Gemini through an Express backend. Movie and TV data comes from the [TMDB API](https://www.themoviedb.org/documentation/api).

> Built for learning. Not affiliated with Netflix.
>
> This product uses the TMDB API but is not endorsed or certified by TMDB.

## Features

- **Ask AI ✨**: describe what you're in the mood for ("a scary movie that isn't too gory") and Gemini picks 6 titles, shown as real TMDB cards with poster, rating, genres and a reason for each pick
- Random featured movie banner
- Eight scrollable rows: Trending, Originals, Top Rated, Action, Comedy, Horror, Romance and Documentaries
- Hover cards with real genres for each title
- Header that darkens when you scroll
- Responsive layout for phones, tablets and desktops

## Tech stack

- **Frontend** (`vite-project`): React, Vite, React Router, Axios, Swiper, CSS Modules, lucide-react, react-icons
- **Backend** (`../backend`): Node.js, Express 5, Google Gemini API (`@google/genai`), express-rate-limit

## How the AI works

1. The frontend sends the user's request to `POST /api/ai/recommend` on the Express backend.
2. The backend asks Gemini for 6 matching titles in a strict JSON format (title, year, movie/TV, reason).
3. It looks each title up on TMDB to get the real poster, rating and genres, and returns the matches.

The Gemini and TMDB keys stay on the server; they are never sent to the browser. The movie rows on the home page also come from the backend (`GET /api/movies/:category`), which caches each TMDB list for 10 minutes. Each visitor is limited to 15 AI searches per 10 minutes.

## Run it locally

You need two free API keys: [TMDB](https://www.themoviedb.org/settings/api) and [Google Gemini](https://aistudio.google.com/apikey).

**1. Backend**

```bash
cd backend
cp .env.example .env      # add your Gemini and TMDB keys
npm install
npm run dev               # http://localhost:4001
```

**2. Frontend** (in a second terminal)

```bash
cd vite-project
cp .env.example .env      # VITE_API_BASE_URL points to the backend (no keys needed)
npm install
npm run dev               # http://localhost:5173
```

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/movies/:category` | Movie row: `trending`, `originals`, `top-rated`, `action`, `comedy`, `horror`, `romance`, `documentaries` |
| POST | `/api/ai/recommend` | Body `{ "prompt": "..." }`, returns `{ success, data: [movies] }` |

## Build and deploy

```bash
npm run build             # frontend: the finished site is in dist/
```

- **Frontend** (e.g. Vercel or Netlify): set only `VITE_API_BASE_URL` (your backend URL + `/api`).
- **Backend** (any Node.js host, e.g. Render): set `GEMINI_API_KEY`, `TMDB_API_KEY` and `CORS_ORIGIN` (your frontend URL). Start command: `npm start`.
