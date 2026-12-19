import { rateLimit } from "express-rate-limit";

// Protects the Gemini API key from abuse: each visitor gets a limited number of AI searches.
export const aiLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: Number(process.env.AI_RATE_LIMIT) || 15,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { success: false, message: "Too many AI searches. Please wait a few minutes and try again." },
});
