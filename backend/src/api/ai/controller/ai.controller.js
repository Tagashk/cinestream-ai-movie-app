import { recommendService } from "../service/ai.service.js";

// Express 5 forwards errors from async handlers to the error handler automatically.
export async function recommendController(req, res) {
  const results = await recommendService(req.body?.prompt);
  res.status(200).json({
    success: true,
    message: "Recommendations generated successfully.",
    data: results,
  });
}
