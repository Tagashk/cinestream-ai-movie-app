import express from "express";
import { getCategoryController } from "./controller/movies.controller.js";
import { moviesLimiter } from "../../middleware/rate-limit.js";

const moviesRouter = express.Router();

// GET /api/movies/trending, /api/movies/action, ... (see CATEGORIES in the service)
moviesRouter.get("/:category", moviesLimiter, getCategoryController);

export default moviesRouter;
