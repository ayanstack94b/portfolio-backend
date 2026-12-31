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

    nextNode: {
      type: String,
      trim: true,
      lowercase: true,
      default: "",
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
        "Let us bring Ayon into the conversation.",
        "You can share your question or project requirements through the enquiry form. Ayon will personally review your message and get back to you.",
        "Meanwhile, you can also explore project pricing or available add-on services.",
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

    ctas: {
      type: [fallbackCtaSchema],
      default: [
        {
          label: "Talk to Ayon",
          url: "",
          nextNode: "",
        },
        {
          label: "Explore project pricing",
          url: "",
          nextNode: "pricing",
        },
        {
          label: "Explore add-on services",
          url: "",
          nextNode: "add-on-services",
        },
      ],
      validate: {
        validator: (ctas) => ctas.length >= 1 && ctas.length <= 10,
        message: "Fallback CTAs must contain between 1 and 10 items",
      },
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
