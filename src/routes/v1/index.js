import { Router } from "express";

import authRoutes from "./auth.routes.js";

const router = Router();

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

router.use("/auth", authRoutes);

export default router;
