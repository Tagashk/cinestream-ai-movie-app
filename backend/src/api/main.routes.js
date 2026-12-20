import express from "express";
import aiRouter from "./ai/ai.routes.js";
import moviesRouter from "./movies/movies.routes.js";

const mainRouter = express.Router();

mainRouter.use("/ai", aiRouter);
mainRouter.use("/movies", moviesRouter);

export default mainRouter;
