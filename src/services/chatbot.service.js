import ChatbotNode from "../models/ChatbotNode.js";

// Helper: Create service errors
const createError = (message, status) => {
  const error = new Error(message);
  error.status = status;
  return error;
};

// Helper: Validate node references
const validateNodeReferences = async (options, status = "draft") => {
  if (!options?.length) return;

  const nextNodeKeys = [...new Set(options.map((option) => option.nextNode))];

  const existingNodes = await ChatbotNode.find({
    key: { $in: nextNodeKeys },
  }).select("key status");

  const nodeMap = new Map(existingNodes.map((node) => [node.key, node.status]));

  const missingKeys = nextNodeKeys.filter((key) => !nodeMap.has(key));

  if (missingKeys.length > 0) {
    throw createError(
      `Referenced chatbot node(s) not found: ${missingKeys.join(", ")}`,
      400,
    );
  }

  if (status === "published") {
    const unpublishedKeys = nextNodeKeys.filter(
      (key) => nodeMap.get(key) !== "published",
    );

    if (unpublishedKeys.length > 0) {
      throw createError(
        `Cannot publish this node because these referenced nodes are not published: ${unpublishedKeys.join(", ")}`,
        400,
      );
    }
  }
};

// Public: Get published chatbot nodes
export const getPublicChatbot = async () => {
  const nodes = await ChatbotNode.find({
    status: "published",
  })
    .select("-__v")
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  return { nodes };
};

// Admin: Get all chatbot nodes
export const getAllChatbotNodes = async () => {
  return await ChatbotNode.find()
    .select("-__v")
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();
};

// Admin: Get a single chatbot node
export const getChatbotNodeById = async (id) => {
  const node = await ChatbotNode.findById(id).select("-__v");

  if (!node) {
    throw createError("Chatbot node not found", 404);
  }

  return node;
};

// Admin: Create a chatbot node
export const createChatbotNode = async (nodeData) => {
  await validateNodeReferences(nodeData.options, nodeData.status);

  try {
    return await ChatbotNode.create(nodeData);
  } catch (error) {
    if (error.code === 11000) {
      throw createError("Chatbot node key already exists", 409);
    }

    throw error;
  }
};

// Admin: Update a chatbot node

export const updateChatbotNode = async (id, nodeData) => {
  const currentNode = await ChatbotNode.findById(id);

  if (!currentNode) {
    throw createError("Chatbot node not found", 404);
  }
  // Prevent changing a node key when other nodes reference it
  if (nodeData.key !== undefined && nodeData.key !== currentNode.key) {
    const isReferenced = await ChatbotNode.exists({
      "options.nextNode": currentNode.key,
      _id: { $ne: currentNode._id },
    });

    if (isReferenced) {
      throw createError(
        "Cannot change this node key because other chatbot nodes reference it",
        409,
      );
    }
  }
  const updatedOptions =
    nodeData.options !== undefined ? nodeData.options : currentNode.options;

  const updatedStatus =
    nodeData.status !== undefined ? nodeData.status : currentNode.status;

  if (currentNode.status === "published" && updatedStatus !== "published") {
    const isReferencedByPublishedNode = await ChatbotNode.exists({
      "options.nextNode": currentNode.key,
      status: "published",
      _id: { $ne: currentNode._id },
    });

    if (isReferencedByPublishedNode) {
      throw createError(
        "Cannot unpublish this node because a published node references it",
        409,
      );
    }
  }

  await validateNodeReferences(updatedOptions, updatedStatus);

  try {
    return await ChatbotNode.findByIdAndUpdate(id, nodeData, {
      new: true,
      runValidators: true,
    }).select("-__v");
  } catch (error) {
    if (error.code === 11000) {
      throw createError("Chatbot node key already exists", 409);
    }

    throw error;
  }
};;


// Admin: Delete a chatbot node
export const deleteChatbotNode = async (id) => {
  const node = await ChatbotNode.findById(id);

  if (!node) {
    throw createError("Chatbot node not found", 404);
  }

  const isReferenced = await ChatbotNode.exists({
    "options.nextNode": node.key,
  });

  if (isReferenced) {
    throw createError(
      "Cannot delete this node because other chatbot nodes reference it",
      409,
    );
  }

  await ChatbotNode.findByIdAndDelete(id);

  return node;
};
