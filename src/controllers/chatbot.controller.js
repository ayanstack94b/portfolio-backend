import mongoose from "mongoose";

import {
  getPublicChatbot,
  matchChatbotMessage,
  getAllChatbotNodes,
  getChatbotNodeById,
  createChatbotNode,
  updateChatbotNode,
  deleteChatbotNode,
} from "../services/chatbot.service.js";

// Helper: Validate MongoDB node ID
const validateNodeId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    const error = new Error("Invalid chatbot node ID");
    error.status = 400;
    throw error;
  }
};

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

// Public: Match visitor message
export const sendChatbotMessage = async (req, res, next) => {
  try {
    const { message } = req.body;

    const result = await matchChatbotMessage(message.trim());

    res.status(200).json({
      success: true,
      message: result.matched
        ? "Chatbot response found"
        : "No matching chatbot response found",
      data: result,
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
    validateNodeId(req.params.id);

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
    validateNodeId(req.params.id);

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
    validateNodeId(req.params.id);

    await deleteChatbotNode(req.params.id);

    res.status(200).json({
      success: true,
      message: "Chatbot node deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Public: Process visitor chatbot message
export const postChatbotMessage = async (req, res, next) => {
  try {
    const result = await matchChatbotMessage(req.body.message);

    if (!result.matched) {
      return res.status(200).json({
        success: true,
        message: "No matching chatbot response found",
        data: {
          matched: false,
          response:
            "I could not find a matching answer. Try asking in a different way.",
          node: null,
        },
      });
    }

    res.status(200).json({
      success: true,
      message: "Chatbot response fetched successfully",
      data: {
        matched: true,
        node: result.node,
      },
    });
  } catch (error) {
    next(error);
  }
};