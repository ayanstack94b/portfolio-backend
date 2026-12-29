import { Router } from "express";

import { login, logout, getMe } from "../../controllers/auth.controller.js";

import protect from "../../middleware/auth.middleware.js";

const router = Router();

// Public routes
router.post("/login", login);
router.post("/logout", logout);

// Protected routes
router.get("/me", protect, getMe);

export default router;
