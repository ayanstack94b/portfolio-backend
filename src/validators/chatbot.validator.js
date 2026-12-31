import { body, validationResult } from "express-validator";

// Handle validation errors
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

// Validate chatbot fields
const validateFields = (isUpdate = false) => [
  // Prevent empty update requests
  body().custom((value) => {
    if (isUpdate && (!value || Object.keys(value).length === 0)) {
      throw new Error("At least one field is required for update");
    }

    return true;
  }),

  // Reject unknown top-level fields
  body().custom((value) => {
    const allowedFields = [
      "key",
      "category",
      "messages",
      "options",
      "links",
      "keywords",
      "status",
      "displayOrder",
    ];

    const unknownFields = Object.keys(value || {}).filter(
      (field) => !allowedFields.includes(field),
    );

    if (unknownFields.length > 0) {
      throw new Error(
        `Unknown field(s) are not allowed: ${unknownFields.join(", ")}`,
      );
    }

    return true;
  }),

  // Reject unknown nested fields in options and links
  body().custom((value) => {
    const errors = [];

    if (Array.isArray(value?.options)) {
      value.options.forEach((option, index) => {
        if (option && typeof option === "object" && !Array.isArray(option)) {
          const allowedOptionFields = ["label", "nextNode"];

          const unknownFields = Object.keys(option).filter(
            (field) => !allowedOptionFields.includes(field),
          );

          if (unknownFields.length > 0) {
            errors.push(
              `options[${index}]: unknown field(s): ${unknownFields.join(", ")}`,
            );
          }
        }
      });
    }

    if (Array.isArray(value?.links)) {
      value.links.forEach((link, index) => {
        if (link && typeof link === "object" && !Array.isArray(link)) {
          const allowedLinkFields = ["label", "url", "type"];

          const unknownFields = Object.keys(link).filter(
            (field) => !allowedLinkFields.includes(field),
          );

          if (unknownFields.length > 0) {
            errors.push(
              `links[${index}]: unknown field(s): ${unknownFields.join(", ")}`,
            );
          }
        }
      });
    }

    if (errors.length > 0) {
      throw new Error(errors.join("; "));
    }

    return true;
  }),

  // Validate node key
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

  // Validate category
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

  // Validate messages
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

  // Validate keywords
  body("keywords")
    .optional()
    .isArray({ max: 30 })
    .withMessage("Keywords cannot contain more than 30 items"),

  body("keywords.*")
    .if(body("keywords").exists())
    .isString()
    .withMessage("Each keyword must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Keywords cannot be empty")
    .isLength({ max: 100 })
    .withMessage("Keywords cannot exceed 100 characters"),

  // Validate options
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

  // Validate links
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

  // Validate status
  body("status")
    .optional()
    .isIn(["draft", "published", "archived"])
    .withMessage("Invalid chatbot status"),

  // Validate display order
  body("displayOrder")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Display order must be a non-negative integer"),

  handleValidationErrors,
];

export const validateCreateChatbotNode = validateFields();

export const validateUpdateChatbotNode = validateFields(true);


// Validate public chatbot message
export const validateChatbotMessage = [
  body("message")
    .isString()
    .withMessage("Message must be a string")
    .bail()
    .trim()
    .notEmpty()
    .withMessage("Message cannot be empty")
    .isLength({ max: 500 })
    .withMessage("Message cannot exceed 500 characters"),

  handleValidationErrors,
];
