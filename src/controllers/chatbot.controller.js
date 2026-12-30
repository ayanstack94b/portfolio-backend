import {
  getPublicChatbot,
  getAllChatbotNodes,
  getChatbotNodeById,
  createChatbotNode,
  updateChatbotNode,
  deleteChatbotNode,
} from "../services/chatbot.service.js";

// Public: Get chatbot data
export const getChatbot = async (req, res, next) => {
  try {
    const chatbot = await getPublicChatbot();

    res.status(200).json({
      success: true,
      message: "Chatbot data fetched successfully",
      data: chatbot,
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get all chatbot nodes
export const getAllNodes = async (req, res, next) => {
  try {
    const nodes = await getAllChatbotNodes();

    res.status(200).json({
      success: true,
      message: "Chatbot nodes fetched successfully",
      data: { nodes },
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Get a single chatbot node
export const getNodeById = async (req, res, next) => {
  try {
    const node = await getChatbotNodeById(req.params.id);

    res.status(200).json({
      success: true,
      message: "Chatbot node fetched successfully",
      data: { node },
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Create a chatbot node
export const createNode = async (req, res, next) => {
  try {
    const node = await createChatbotNode(req.body);

    res.status(201).json({
      success: true,
      message: "Chatbot node created successfully",
      data: { node },
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Update a chatbot node
export const updateNode = async (req, res, next) => {
  try {
    const node = await updateChatbotNode(req.params.id, req.body);

    res.status(200).json({
      success: true,
      message: "Chatbot node updated successfully",
      data: { node },
    });
  } catch (error) {
    next(error);
  }
};

// Admin: Delete a chatbot node
export const deleteNode = async (req, res, next) => {
  try {
    await deleteChatbotNode(req.params.id);

    res.status(200).json({
      success: true,
      message: "Chatbot node deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
