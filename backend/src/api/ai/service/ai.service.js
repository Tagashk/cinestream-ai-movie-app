import { GoogleGenAI, Type } from "@google/genai";

const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const MAX_PROMPT_LENGTH = 300;

const geminiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// Free Gemini keys have daily and per-minute limits; Google answers 429 / RESOURCE_EXHAUSTED when one is used up.
const isQuotaError = (error) =>
  error?.status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(error?.message || "");

// Gemini must answer in exactly this JSON shape.
const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      year: { type: Type.INTEGER },
      type: { type: Type.STRING, enum: ["movie", "tv"] },
      reason: { type: Type.STRING },
    },
    required: ["title", "year", "type", "reason"],
  },
};

// Step 1: ask Gemini for titles that match the user's mood.
async function askGemini(prompt) {
  const result = await geminiClient.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      systemInstruction:
        "You are a movie and TV recommendation assistant for a streaming site. " +
        "Recommend exactly 6 real, released titles that match the user's request. " +
        "For each give the exact original title, release year, whether it is a movie or tv show, " +
        "and a reason of at most 20 words written to the viewer. " +
        "If the request has nothing to do with movies or TV, return an empty array.",
      responseMimeType: "application/json",
      responseSchema,
      maxOutputTokens: 800,
    },
  });
  const picks = JSON.parse(result.text || "[]");
  return Array.isArray(picks) ? picks.slice(0, 8) : [];
}

// Step 2: find each title on TMDB to get its real poster, rating and genres.
async function findOnTmdb(pick) {
  const type = pick.type === "tv" ? "tv" : "movie";
  const yearParam = type === "tv" ? "first_air_date_year" : "primary_release_year";
  const url = new URL(`https://api.themoviedb.org/3/search/${type}`);
  url.search = new URLSearchParams({
    api_key: process.env.TMDB_API_KEY,
    query: pick.title,
    [yearParam]: String(pick.year || ""),
  }).toString();

  const response = await fetch(url, { signal: AbortSignal.timeout(6000) });
  if (!response.ok) return null;
  const { results = [] } = await response.json();
  const match = results.find((r) => r.poster_path);
  if (!match) return null;

  return {
    id: match.id,
    media_type: type,
    title: match.title || match.name,
    year: (match.release_date || match.first_air_date || "").slice(0, 4),
    poster_path: match.poster_path,
    vote_average: match.vote_average,
    genre_ids: match.genre_ids,
    overview: match.overview,
    reason: pick.reason,
  };
}

export async function recommendService(prompt) {
  if (typeof prompt !== "string" || prompt.trim().length < 3) {
    throw httpError(400, "Tell the AI what you’d like to watch.");
  }
  const cleanPrompt = prompt.trim();
  if (cleanPrompt.length > MAX_PROMPT_LENGTH) {
    throw httpError(400, `Please keep it under ${MAX_PROMPT_LENGTH} characters.`);
  }

  let picks;
  try {
    picks = await askGemini(cleanPrompt);
  } catch (error) {
    console.error("Gemini request failed:", error.message);
    if (isQuotaError(error)) {
      throw httpError(429, "The AI has reached its free usage limit for now. Please try again later.");
    }
    throw httpError(502, "The AI could not answer right now. Please try again.");
  }

  const found = await Promise.allSettled(picks.map(findOnTmdb));

  // Keep the titles TMDB found, without duplicates.
  const seen = new Set();
  return found
    .map((r) => (r.status === "fulfilled" ? r.value : null))
    .filter((movie) => {
      if (!movie) return false;
      const key = `${movie.media_type}-${movie.id}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}
