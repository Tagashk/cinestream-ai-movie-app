import "dotenv/config";

import express from "express";
import cors from "cors";

import mainRouter from "./src/api/main.routes.js";
import { errorHandler } from "./src/middleware/error-handler.js";

const PORT = Number(process.env.PORT) || 4001;
// Comma-separated list of frontend URLs allowed to call the API.
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (!process.env.GEMINI_API_KEY || !process.env.TMDB_API_KEY) {
  console.error("Missing GEMINI_API_KEY or TMDB_API_KEY in .env");
  process.exit(1);
}

const app = express();

// Needed behind a hosting proxy so rate limiting sees the real visitor IP.
app.set("trust proxy", 1);
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "OK" });
});
app.use("/api", mainRouter);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
});
