import ChatbotConfig from "../models/ChatbotConfig.js";
import ChatbotNode from "../models/ChatbotNode.js";

// Get chatbot configuration
export const getChatbotConfig = async () => {
  let config = await ChatbotConfig.findOne().lean();

  if (!config) {
    config = await ChatbotConfig.create({});
    config = config.toObject();
  }

  return config;
};

// Update chatbot configuration
export const updateChatbotConfig = async (configData) => {
  const existingConfig = await ChatbotConfig.findOne();

  const welcomeNode =
    configData.welcomeNode ?? existingConfig?.welcomeNode ?? "welcome";

  const welcomeNodeExists = await ChatbotNode.exists({
    key: welcomeNode,
    status: "published",
  });

  if (!welcomeNodeExists) {
    const error = new Error(`Published welcome node not found: ${welcomeNode}`);
    error.status = 400;
    throw error;
  }

  const config = await ChatbotConfig.findOneAndUpdate(
    {},
    { $set: configData },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  return config;
};
