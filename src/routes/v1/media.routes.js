import { Router } from "express";

import protect from "../../middleware/auth.middleware.js";
import { uploadSingleImage } from "../../middleware/upload.middleware.js";

import {
  uploadMedia,
  deleteMedia,
} from "../../controllers/media.controller.js";

const router = Router();

// Protected: Upload image
router.post("/upload", protect, uploadSingleImage, uploadMedia);

// Protected: Delete image
router.delete("/", protect, deleteMedia);

export default router;
