import express from "express";

import { protect } from "../../middleware/auth.middleware.js";

import {
  validateCaseStudyId,
  validateCreateCaseStudy,
  validateUpdateCaseStudy,
  validatePublishCaseStudy,
} from "../../validators/caseStudy.validator.js";

import {
  getPublicCaseStudies,
  getPublicCaseStudy,
  getAdminCaseStudies,
  getAdminCaseStudy,
  createCaseStudyHandler,
  updateCaseStudyHandler,
  deleteCaseStudyHandler,
  publishCaseStudyHandler,
  unpublishCaseStudyHandler,
} from "../../controllers/caseStudy.controller.js";

const router = express.Router();

// Admin routes
router.get("/admin", protect, getAdminCaseStudies);

router.get("/admin/:id", protect, validateCaseStudyId, getAdminCaseStudy);

router.post("/admin", protect, validateCreateCaseStudy, createCaseStudyHandler);

router.patch(
  "/admin/:id",
  protect,
  validateUpdateCaseStudy,
  updateCaseStudyHandler,
);

router.delete(
  "/admin/:id",
  protect,
  validateCaseStudyId,
  deleteCaseStudyHandler,
);

router.patch(
  "/admin/:id/publish",
  protect,
  validatePublishCaseStudy,
  publishCaseStudyHandler,
);

router.patch(
  "/admin/:id/unpublish",
  protect,
  validateCaseStudyId,
  unpublishCaseStudyHandler,
);

// Public routes
router.get("/", getPublicCaseStudies);
router.get("/:slug", getPublicCaseStudy);

export default router;
