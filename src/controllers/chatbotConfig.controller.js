import {
  getChatbotConfig,
  updateChatbotConfig,
} from "../services/chatbotConfig.service.js";

// Public: Get chatbot configuration.
export const getPublicChatbotConfig = async (req, res, next) => {
  try {
    const config = await getChatbotConfig();

    res.status(200).json({
      success: true,
      message: "Chatbot configuration fetched successfully",
      data: {
        config: {
          welcomeNode: config.welcomeNode,
          isActive: config.isActive,
          fallback: config.fallback,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Update chatbot configuration.
export const updateChatbotConfigController = async (req, res, next) => {
  try {
    const config = await updateChatbotConfig(req.body);

    res.status(200).json({
      success: true,
      message: "Chatbot configuration updated successfully",
      data: { config },
    });
  } catch (error) {
    next(error);
  }
};
