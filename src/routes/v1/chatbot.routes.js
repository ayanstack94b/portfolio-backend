import { Router } from "express";

import {
  getChatbot,
  sendChatbotMessage,
  getAllNodes,
  getNodeById,
  createNode,
  updateNode,
  deleteNode,
} from "../../controllers/chatbot.controller.js";

import protect from "../../middleware/auth.middleware.js";

import {
  validateCreateChatbotNode,
  validateUpdateChatbotNode,
  validateChatbotMessage,
} from "../../validators/chatbot.validator.js";

const router = Router();

// Public routes
router.get("/", getChatbot);
router.post("/message", validateChatbotMessage, sendChatbotMessage);

// Protected admin routes
router.get("/admin", protect, getAllNodes);
router.get("/admin/:id", protect, getNodeById);
router.post("/admin", protect, validateCreateChatbotNode, createNode);
router.patch("/admin/:id", protect, validateUpdateChatbotNode, updateNode);
router.delete("/admin/:id", protect, deleteNode);

export default router;
