import { Router } from "express";

const router = Router();

// API health check
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio API is running",
    data: {
      environment: process.env.NODE_ENV || "development",
      version: "v1",
    },
  });
});

export default router;
