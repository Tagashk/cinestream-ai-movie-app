import { getCategoryService } from "../service/movies.service.js";

// Express 5 forwards errors from async handlers to the error handler automatically.
export async function getCategoryController(req, res) {
  const movies = await getCategoryService(req.params.category);
  res.status(200).json({
    success: true,
    message: "Movies fetched successfully.",
    data: movies,
  });
}
