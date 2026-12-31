import mongoose from "mongoose";

const fallbackCtaSchema = new mongoose.Schema(
  {
    label: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },

    url: {
      type: String,
      trim: true,
      default: "",
      maxlength: 2048,
    },
  },
  { _id: false },
);

const fallbackSchema = new mongoose.Schema(
  {
    messages: {
      type: [String],
      required: true,
      default: [
        "I could not find an exact answer to that.",
        "You can contact me directly to discuss your requirements.",
      ],
      validate: {
        validator: (messages) =>
          messages.length >= 1 &&
          messages.length <= 10 &&
          messages.every(
            (message) =>
              typeof message === "string" && message.trim().length > 0,
          ),
        message:
          "Fallback messages must contain between 1 and 10 non-empty items",
      },
    },

    cta: {
      type: fallbackCtaSchema,
      default: () => ({
        label: "Contact me",
        url: "",
      }),
    },
  },
  { _id: false },
);

const chatbotConfigSchema = new mongoose.Schema(
  {
    welcomeNode: {
      type: String,
      required: [true, "Welcome node key is required"],
      trim: true,
      lowercase: true,
      default: "welcome",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

    fallback: {
      type: fallbackSchema,
      default: () => ({}),
    },
  },
  {
    timestamps: true,
  },
);

const ChatbotConfig = mongoose.model("ChatbotConfig", chatbotConfigSchema);

export default ChatbotConfig;
