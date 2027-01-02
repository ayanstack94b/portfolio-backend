import { Router } from "express";

import chatbotRoutes from "./chatbot.routes.js";
import chatbotConfigRoutes from "./chatbotConfig.routes.js";
import authRoutes from "./auth.routes.js";
import enquiryRoutes from "./enquiry.routes.js";
import mediaRoutes from "./media.routes.js";
import caseStudyRoutes from "./caseStudy.routes.js";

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
router.use("/chatbot", chatbotRoutes);
router.use("/chatbot-config", chatbotConfigRoutes);
router.use("/enquiries", enquiryRoutes);
router.use("/media", mediaRoutes);
router.use("/case-studies", caseStudyRoutes);

export default router;
