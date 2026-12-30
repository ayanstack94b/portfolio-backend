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
  body().custom((value) => {
    if (isUpdate && (!value || Object.keys(value).length === 0)) {
      throw new Error("At least one field is required for update");
    }

    return true;
  }),
  body("key")
    .if((value) => !isUpdate || value !== undefined)
    .isString()
    .withMessage("Chatbot node key must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Chatbot node key is required")
    .isSlug()
    .withMessage("Chatbot node key must be a valid slug")
    .isLength({ max: 100 })
    .withMessage("Chatbot node key cannot exceed 100 characters"),

  body("category")
    .if((value) => !isUpdate || value !== undefined)
    .isString()
    .withMessage("Category must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Chatbot category is required")
    .isLength({ max: 100 })
    .withMessage("Category cannot exceed 100 characters"),

  body("messages")
    .if((value) => !isUpdate || value !== undefined)
    .isArray({ min: 1, max: 10 })
    .withMessage("Messages must contain between 1 and 10 items"),

  body("messages.*")
    .if(body("messages").exists())
    .isString()
    .withMessage("Each message must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Messages cannot be empty"),

  body("options")
    .optional()
    .isArray({ max: 10 })
    .withMessage("Options cannot contain more than 10 items"),

  body("options.*.label")
    .if(body("options").exists())
    .isString()
    .withMessage("Option label must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Option label is required")
    .isLength({ max: 100 })
    .withMessage("Option label cannot exceed 100 characters"),

  body("options.*.nextNode")
    .if(body("options").exists())
    .isString()
    .withMessage("Next node key must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Next node key is required")
    .isSlug()
    .withMessage("Next node key must be a valid slug"),

  body("links")
    .optional()
    .isArray({ max: 10 })
    .withMessage("Links cannot contain more than 10 items"),

  body("links.*.label")
    .if(body("links").exists())
    .isString()
    .withMessage("Link label must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Link label is required")
    .isLength({ max: 100 })
    .withMessage("Link label cannot exceed 100 characters"),

  body("links.*.url")
    .if(body("links").exists())
    .isString()
    .withMessage("Link URL must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Link URL is required")
    .isLength({ max: 2048 })
    .withMessage("Link URL cannot exceed 2048 characters")
    .isURL({
      require_protocol: true,
      protocols: ["http", "https"],
    })
    .withMessage("Link URL must be a valid HTTP or HTTPS URL"),

  body("links.*.type")
    .optional()
    .isString()
    .withMessage("Link type must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Link type cannot be empty"),

  body("status")
    .optional()
    .isIn(["draft", "published", "archived"])
    .withMessage("Invalid chatbot status"),

  body("displayOrder")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Display order must be a non-negative integer"),

  handleValidationErrors,
];

export const validateCreateChatbotNode = validateFields();

export const validateUpdateChatbotNode = validateFields(true);
