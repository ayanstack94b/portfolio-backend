import { Router } from "express";

import {
  submitEnquiry,
  getEnquiries,
  markEnquiryAsRead,
  deleteEnquiry,
} from "../../controllers/enquiry.controller.js";

import { validateEnquiry } from "../../validators/enquiry.validator.js";
import protect from "../../middleware/auth.middleware.js";

const router = Router();

// Public: Submit enquiry
router.post("/", validateEnquiry, submitEnquiry);

// Protected: Retrieve enquiries
router.get("/", protect, getEnquiries);

// Protected: Mark enquiry as read
router.patch("/:id/read", protect, markEnquiryAsRead);

// Protected: Delete enquiry
router.delete("/:id", protect, deleteEnquiry);

export default router;
