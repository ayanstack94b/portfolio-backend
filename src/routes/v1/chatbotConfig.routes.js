import { Router } from "express";

import {
  getPublicChatbotConfig,
  updateChatbotConfigController,
} from "../../controllers/chatbotConfig.controller.js";

import protect from "../../middleware/auth.middleware.js";

const router = Router();

// Public: Get chatbot configuration
router.get("/", getPublicChatbotConfig);

// Admin: Update chatbot configuration
router.patch("/admin", protect, updateChatbotConfigController);

export default router;
