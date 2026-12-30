import { body, validationResult } from "express-validator";

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  next();
};

const validateFields = (isUpdate = false) => [
  body("key")
    .if((value) => !isUpdate || value !== undefined)
    .trim()
    .notEmpty()
    .withMessage("Chatbot node key is required")
    .isSlug()
    .withMessage("Chatbot node key must be a valid slug"),

  body("category")
    .if((value) => !isUpdate || value !== undefined)
    .trim()
    .notEmpty()
    .withMessage("Chatbot category is required"),

  body("messages")
    .if((value) => !isUpdate || value !== undefined)
    .isArray({ min: 1 })
    .withMessage("At least one message is required"),

  body("messages.*")
    .optional()
    .isString()
    .withMessage("Each message must be a string")
    .trim()
    .notEmpty()
    .withMessage("Messages cannot be empty"),

  body("options").optional().isArray().withMessage("Options must be an array"),

  body("options.*.label")
    .if(body("options").exists())
    .trim()
    .notEmpty()
    .withMessage("Option label is required"),

  body("options.*.nextNode")
    .if(body("options").exists())
    .trim()
    .notEmpty()
    .withMessage("Next node key is required"),

  body("links").optional().isArray().withMessage("Links must be an array"),

  body("links.*.label")
    .if(body("links").exists())
    .trim()
    .notEmpty()
    .withMessage("Link label is required"),

  body("links.*.url")
    .if(body("links").exists())
    .trim()
    .notEmpty()
    .withMessage("Link URL is required"),

  body("links.*.type")
    .optional()
    .isString()
    .withMessage("Link type must be a string")
    .trim(),

  body("status")
    .optional()
    .isIn(["draft", "published", "archived"])
    .withMessage("Invalid chatbot status"),

  body("displayOrder")
    .optional()
    .isInt()
    .withMessage("Display order must be an integer"),

  handleValidationErrors,
];

export const validateCreateChatbotNode = validateFields();

export const validateUpdateChatbotNode = validateFields(true);
