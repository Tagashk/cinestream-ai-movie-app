# Deploying to Hostinger

For the Hostinger **Business Web Hosting** plan (Node.js apps). The app runs as two websites:

| Website | What runs there | Folder in this repo |
|---|---|---|
| `movies.tagashk.de` | Frontend (React, static) | `vite-project` |
| `api-movies.tagashk.de` | Backend (Node/Express, AI finder) | `backend` |

Both deploy from GitHub and redeploy on every push to `main`. No database is needed.

## 1. Backend (`api-movies.tagashk.de`)

1. hPanel → add a website for `api-movies.tagashk.de` → **Node.js web app → Import from GitHub** → repo `cinestream-ai-movie-app`, branch `main`.
2. Build settings:

   | Setting | Value |
   |---|---|
   | Root directory | `backend` |
   | Framework preset | Express (or Other) |
   | Node version | 22.x or newer |
   | Build command | none |
   | Entry file | `index.js` |

3. Environment variables:

   ```
   NODE_ENV=production
   CORS_ORIGIN=https://movies.tagashk.de
   GEMINI_API_KEY=your-gemini-key
   GEMINI_MODEL=gemini-3.5-flash-lite
   TMDB_API_KEY=your-tmdb-key
   AI_RATE_LIMIT=15
   ```

4. Deploy, then open `https://api-movies.tagashk.de/api/health`. It should show `{"success":true,"message":"OK"}`.

## 2. Frontend (`movies.tagashk.de`)

1. hPanel → add a website for `movies.tagashk.de` → **Node.js web app → Import from GitHub**, same repo and branch.
2. Build settings:

   | Setting | Value |
   |---|---|
   | Root directory | `vite-project` |
   | Framework preset | Vite |
   | Node version | 22.x or newer |
   | Build command | `npm run build` |
   | Output directory | `dist` |
   | Entry file | **leave empty** |

3. Environment variable (no trailing slash; redeploy after changing it). No API keys go in the frontend:

   ```
   VITE_API_BASE_URL=https://api-movies.tagashk.de/api
   ```

4. Deploy, then open `https://movies.tagashk.de` and try **Ask AI**.

> Leave **Entry file** empty for the frontend. With an entry file, Hostinger treats it as a Node server and the site returns 403.

## Troubleshooting

| Problem | Fix |
|---|---|
| `/api/health` doesn't load | Check the backend's deployment log in hPanel; the server stops at start if `GEMINI_API_KEY` or `TMDB_API_KEY` is missing. |
| Browser shows a CORS error | `CORS_ORIGIN` must be exactly `https://movies.tagashk.de` (no trailing slash). |
| Ask AI says "Can't reach the AI server" | `VITE_API_BASE_URL` is wrong; fix it and redeploy the frontend. |
| Movie rows are empty | Open `https://api-movies.tagashk.de/api/movies/trending`. If it fails, check `TMDB_API_KEY` in the backend; if it works, check `VITE_API_BASE_URL` in the frontend. |
| Site shows 403 | The frontend has an **Entry file** set; clear it and redeploy. |
| "The AI has reached its free usage limit" | The free Gemini quota is used up; it resets later. |
