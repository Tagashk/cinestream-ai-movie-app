import express from "express";
import { recommendController } from "./controller/ai.controller.js";
import { aiLimiter } from "../../middleware/rate-limit.js";

const aiRouter = express.Router();

// POST /api/ai/recommend  { "prompt": "a funny movie for family night" }
aiRouter.post("/recommend", aiLimiter, recommendController);

export default aiRouter;
