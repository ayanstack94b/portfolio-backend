import ChatbotConfig from "../models/ChatbotConfig.js";
import ChatbotNode from "../models/ChatbotNode.js";

const normalizeFallback = (fallback = {}) => {
  const legacyCta = fallback.cta;

  let ctas = [];

  if (Array.isArray(fallback.ctas)) {
    ctas = fallback.ctas;
  } else if (Array.isArray(legacyCta)) {
    ctas = legacyCta;
  } else if (legacyCta && typeof legacyCta === "object") {
    ctas = [legacyCta];
  }

  return {
    messages: Array.isArray(fallback.messages) ? fallback.messages : [],
    ctas,
  };
};

export const getChatbotConfig = async () => {
  let config = await ChatbotConfig.findOne().lean();

  if (!config) {
    const createdConfig = await ChatbotConfig.create({});
    config = createdConfig.toObject();
  }

  return {
    ...config,
    fallback: normalizeFallback(config.fallback),
  };
};

export const updateChatbotConfig = async (configData) => {
  const existingConfig = await ChatbotConfig.findOne().lean();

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

  const updateData = { ...configData };

  if (configData.fallback) {
    const existingFallback = normalizeFallback(existingConfig?.fallback);
    const incomingFallback = configData.fallback;

    const normalizedIncoming = normalizeFallback(incomingFallback);

    updateData.fallback = {
      messages: Object.hasOwn(incomingFallback, "messages")
        ? normalizedIncoming.messages
        : existingFallback.messages,
      ctas:
        Object.hasOwn(incomingFallback, "ctas") ||
        Object.hasOwn(incomingFallback, "cta")
          ? normalizedIncoming.ctas
          : existingFallback.ctas,
    };
  }

  const config = await ChatbotConfig.findOneAndUpdate(
    {},
    { $set: updateData },
    {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    },
  );

  const result = config.toObject();

  return {
    ...result,
    fallback: normalizeFallback(result.fallback),
  };
};
