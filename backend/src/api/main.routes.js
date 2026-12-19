import express from "express";
import aiRouter from "./ai/ai.routes.js";

const mainRouter = express.Router();

mainRouter.use("/ai", aiRouter);

export default mainRouter;
