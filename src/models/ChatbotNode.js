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
      validate: [
        {
          validator: (messages) =>
            messages.length >= 1 && messages.length <= 10,
          message: "Messages must contain between 1 and 10 items",
        },
        {
          validator: (messages) =>
            messages.every(
              (message) =>
                typeof message === "string" && message.trim().length > 0,
            ),
          message: "Messages cannot be empty",
        },
      ],
    },

    // Keywords used for rule-based visitor message matching
    keywords: {
      type: [
        {
          type: String,
          trim: true,
          lowercase: true,
          maxlength: 100,
        },
      ],
      default: [],
      validate: {
        validator: (keywords) => keywords.length <= 30,
        message: "Cannot have more than 30 keywords",
      },
    },

    options: {
      type: [optionSchema],
      default: [],
      validate: {
        validator: (options) => options.length <= 10,
        message: "Cannot have more than 10 options",
      },
    },

    links: {
      type: [linkSchema],
      default: [],
      validate: {
        validator: (links) => links.length <= 10,
        message: "Cannot have more than 10 links",
      },
    },

    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft",
    },

    displayOrder: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
);

const ChatbotNode = mongoose.model("ChatbotNode", chatbotNodeSchema);

export default ChatbotNode;
