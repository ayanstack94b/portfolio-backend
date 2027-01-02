import { body, param, validationResult } from "express-validator";

const SECTION_TYPES = [
  "introduction",
  "business-context",
  "audience",
  "design-decisions",
  "experience-planning",
  "features",
  "development",
  "showcase",
  "reflection",
];

const CASE_STUDY_STATUSES = ["draft", "published"];

const isPlainObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);

const validateCaseStudyBody = (req, res, next) => {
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

const validateSections = (sections) => {
  if (!Array.isArray(sections)) {
    throw new Error("Sections must be an array");
  }

  const sectionIds = new Set();

  sections.forEach((section, index) => {
    const field = `sections[${index}]`;

    if (!isPlainObject(section)) {
      throw new Error(`${field} must be an object`);
    }

    if (typeof section.id !== "string" || !section.id.trim()) {
      throw new Error(`${field}.id is required`);
    }

    if (sectionIds.has(section.id)) {
      throw new Error(`Duplicate section id: ${section.id}`);
    }

    sectionIds.add(section.id);

    if (!SECTION_TYPES.includes(section.type)) {
      throw new Error(
        `${field}.type must be one of: ${SECTION_TYPES.join(", ")}`,
      );
    }

    if (typeof section.enabled !== "boolean") {
      throw new Error(`${field}.enabled must be a boolean`);
    }

    if (typeof section.title !== "string") {
      throw new Error(`${field}.title must be a string`);
    }

    if (typeof section.description !== "string") {
      throw new Error(`${field}.description must be a string`);
    }

    if (!Array.isArray(section.blocks)) {
      throw new Error(`${field}.blocks must be an array`);
    }
  });

  return true;
};

export const validateCaseStudyId = [
  param("id").isMongoId().withMessage("Invalid case study ID"),

  validateCaseStudyBody,
];

export const validateCreateCaseStudy = [
  body().custom((value) => {
    if (!isPlainObject(value)) {
      throw new Error("Request body must be an object");
    }

    return true;
  }),

  body("slug")
    .trim()
    .notEmpty()
    .withMessage("Slug is required")
    .isSlug()
    .withMessage(
      "Slug must contain only lowercase letters, numbers and hyphens",
    ),

  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required")
    .isLength({ max: 150 })
    .withMessage("Title cannot exceed 150 characters"),

  body("status")
    .optional()
    .isIn(CASE_STUDY_STATUSES)
    .withMessage("Invalid case study status"),

  body("metadata").custom((value) => {
    if (!isPlainObject(value)) {
      throw new Error("Metadata must be an object");
    }

    return true;
  }),

  body("metadata.category")
    .isArray()
    .withMessage("Metadata category must be an array"),

  body("metadata.technologies")
    .isArray()
    .withMessage("Metadata technologies must be an array"),

  body("hero").custom((value) => {
    if (!isPlainObject(value)) {
      throw new Error("Hero must be an object");
    }

    return true;
  }),

  body("hero.eyebrow")
    .optional()
    .isString()
    .withMessage("Hero eyebrow must be a string"),

  body("hero.title").trim().notEmpty().withMessage("Hero title is required"),

  body("hero.description")
    .trim()
    .notEmpty()
    .withMessage("Hero description is required"),

  body("sections").custom(validateSections),

  body("navigation")
    .optional()
    .custom((value) => {
      if (!isPlainObject(value)) {
        throw new Error("Navigation must be an object");
      }

      return true;
    }),

  body("seo")
    .optional()
    .custom((value) => {
      if (!isPlainObject(value)) {
        throw new Error("SEO must be an object");
      }

      return true;
    }),

  validateCaseStudyBody,
];

export const validateUpdateCaseStudy = [
  param("id").isMongoId().withMessage("Invalid case study ID"),

  body().custom((value) => {
    if (!isPlainObject(value) || Object.keys(value).length === 0) {
      throw new Error("Update body cannot be empty");
    }

    return true;
  }),

  body("slug")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Slug cannot be empty")
    .isSlug()
    .withMessage("Invalid slug format"),

  body("title")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Title cannot be empty")
    .isLength({ max: 150 })
    .withMessage("Title cannot exceed 150 characters"),

  body("status")
    .optional()
    .isIn(CASE_STUDY_STATUSES)
    .withMessage("Invalid case study status"),

  body("metadata")
    .optional()
    .custom((value) => {
      if (!isPlainObject(value)) {
        throw new Error("Metadata must be an object");
      }

      return true;
    }),

  body("hero")
    .optional()
    .custom((value) => {
      if (!isPlainObject(value)) {
        throw new Error("Hero must be an object");
      }

      return true;
    }),

  body("sections").optional().custom(validateSections),

  body("navigation")
    .optional()
    .custom((value) => {
      if (!isPlainObject(value)) {
        throw new Error("Navigation must be an object");
      }

      return true;
    }),

  body("seo")
    .optional()
    .custom((value) => {
      if (!isPlainObject(value)) {
        throw new Error("SEO must be an object");
      }

      return true;
    }),

  validateCaseStudyBody,
];

export const validatePublishCaseStudy = [
  param("id").isMongoId().withMessage("Invalid case study ID"),

  validateCaseStudyBody,
];
