import mongoose from "mongoose";

const optionSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: [true, "Option label is required"],
      trim: true,
      maxlength: 100,
    },

    nextNode: {
      type: String,
      required: [true, "Next node key is required"],
      trim: true,
    },
  },
  { _id: false },
);

const linkSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    url: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      trim: true,
      default: "internal",
    },
  },
  { _id: false },
);

const chatbotNodeSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: [true, "Chatbot node key is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },

    category: {
      type: String,
      required: [true, "Chatbot category is required"],
      trim: true,
    },

    messages: {
      type: [String],
      required: [true, "At least one message is required"],
      validate: {
        validator: (messages) =>
          messages.length > 0 &&
          messages.every(
            (message) =>
              typeof message === "string" && message.trim().length > 0,
          ),
        message: "Messages cannot be empty",
      },
    },

    options: {
      type: [optionSchema],
      default: [],
    },

    links: {
      type: [linkSchema],
      default: [],
    },

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },

    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const ChatbotNode = mongoose.model("ChatbotNode", chatbotNodeSchema);

export default ChatbotNode;
