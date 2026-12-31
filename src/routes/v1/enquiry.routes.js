import { Router } from "express";

import { submitEnquiry } from "../../controllers/enquiry.controller.js";
import { validateEnquiry } from "../../validators/enquiry.validator.js";

const router = Router();

// Public: Submit a portfolio enquiry
router.post("/", validateEnquiry, submitEnquiry);

export default router;
